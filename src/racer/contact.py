"""Numerical sanity checks on the submitted model. No footage or comparison images."""
from pathlib import Path
import numpy as np
from vehicle import garage, ASSETS
from bearings import Suspension
from chase import camera, project, view_matrix, vehicle, bearing, distance, road
from circuit import STATIONS, route
from workshop import studio
import json,sys

def validate():
    body,head,tires=garage();full=route().mesh();room=studio().mesh()
    transit=Suspension(tires,STATIONS)
    track=full[full[:,12]==6,:3].reshape(-1,3,3)
    assert np.array_equal(track,transit.tri)
    # Independent check of wheel vertices against the submitted lane using
    # plane equations and edge signs, not the contact solver's barycentrics.
    left=track[:,0]
    delta=np.roll(track,-1,axis=1)-track
    normals=np.cross(delta[:,0],delta[:,1]);normals/=np.linalg.norm(normals,axis=1,keepdims=True)
    assert np.min(abs(normals[:,2]))>.46
    def headroom(s,V):
        i=STATIONS.searchsorted(s);ii=slice((i-14)*2,(i+14)*2)
        d=V[:,None,None,:]-track[None,ii]
        ori=delta[None,ii,:,0]*d[...,1]-delta[None,ii,:,1]*d[...,0]
        hit=(ori>=-1.e-7).all(2)|(ori<=1.e-7).all(2)
        assert hit.any(1).all()
        return np.min(np.einsum('ijkl,jl->ijk',d[:,:,:1],normals[ii])[:,:,0][hit]*np.sign(normals[ii,2])[None,:].repeat(len(V),0)[hit])
    def bounds():
        b=body.mesh();yield b[:,:3];yield head.mesh()[:,:3]+[0,.005,.348]
        for _,(p,t) in tires.items():yield t.mesh()[:,:3]+p
    outline=np.concatenate(list(bounds()))
    bb=(outline.max(0)-outline.min(0))*100.
    assert np.all(bb>[57,72,40]) and np.all(bb<[73,93,52]),bb
    table=[];apex=[];mats=[];steps=[]
    for f in range(230,340):
        pose=vehicle(f);s,p,t,yaw,g=pose;view=camera(f);mat=view_matrix(view)
        probe=p+t@[0,.005,.448];a=project(view,probe)
        b=mat@np.r_[probe,1];b=b[:2]/b[3]*[288,-162]+[288,162]
        assert np.allclose(a,b,atol=1e-6) and abs(np.linalg.det(t)-1.)<1.e-7
        apex.append(a);mats.append(yaw);steps.append(s)
        for n,(hub,wheel) in tires.items():
            center,r,lift=transit.rolling(f,n,pose)
            tyre=transit.tread[n]@r.T+center
            gap=headroom(s,tyre)
            table.append([f,gap*100,lift*100])
    table=np.asarray(table);apex=np.asarray(apex);rate=np.diff(steps)
    assert np.max(abs(table[:,1]))<.005 and np.max(abs(table[:,2]))<2.2
    assert np.min(rate)>.15 and np.max(rate)<.80
    assert np.max(np.linalg.norm(np.diff(apex,axis=0),axis=1))<8.
    assert np.max(abs(np.diff(mats)))<.16
    def rounded(x):return np.asarray(x).round(5).tolist()
    def limits(x):return rounded([np.min(x,axis=0),np.max(x,axis=0)])
    out={'scope':'offline clean-plate render, 230–339 inclusive','shellProofSizeMmXYZ':rounded(bb),
         'baseParts':sorted(p.name for p in ASSETS.glob('*.glb')),
         'submittedTriangles':int((len(outline)+len(full)+len(room))//3),
         'wheelPositionsChecked':len(table),'groundGapMmRange':limits(table[:,1]),
         'suspensionTravelMmRange':limits(table[:,2]),'nominalCrownPxAt576x324':limits(apex),
         'maxCrownSpeedPxPerFrame':rounded(np.max(np.linalg.norm(np.diff(apex,axis=0),axis=1))),
         'tableTravelMmPerFrame':limits(rate*100), 'cameraYawDegreesPerFrame':limits(np.degrees(np.diff(mats))),
         'contactNote':'Minimum signed distance at outer tread vertices to the swept lane triangles. No claim about real vehicle dynamics or the interior.'}
    return out

if __name__=='__main__':
    report=validate();print(json.dumps(report,indent=2))
    if len(sys.argv)>1:Path(sys.argv[1]).write_text(json.dumps(report,indent=2)+'\n')
