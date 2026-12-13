"""Suspension and wheel spin for the miniature, in decimetres.

The rendered lane is a strip of triangles, not a height-map texture. Evaluate
wheel contact against those same triangles and include the thickness of the
sidewalls. This avoids tyre float on the entrance and mid-corner grades.
"""
import numpy as np
from chase import vehicle, key, Z
from form import turn, pitch, GRIP


class Suspension:
    def __init__(self, wheels, stations):
        self.hubs = {name:hub for name,(hub,_) in wheels.items()}
        self.tread = {}
        for name,(_,form) in wheels.items():
            mesh = form.mesh()
            points = np.unique(mesh[mesh[:,12] == GRIP,:3], axis=0)
            radius = np.linalg.norm(points[:,1:3],axis=1)
            self.tread[name] = points[radius > radius.max()*.91]
        self.track = stations
        # Use the actual deformed strip in submission order, not a smooth
        # tangent approximation. Each longitudinal interval has two triangles.
        from circuit import lane_surface
        self.tri = lane_surface(stations).astype('f4').astype(float).reshape(-1,3,3)
        assert self.tri.shape[0]==2*(len(stations)-1)
        # Integrate the wheel paths over the whole pass, not incrementally as
        # frames arrive, so arbitrary frame order reproduces the same shot.
        self.times = np.arange(228.,342.001,.5)
        poses = [vehicle(f) for f in self.times]
        self.angle = {}
        for name,hub in self.hubs.items():
            side = 1 if hub[0] > 0 else -1
            center = hub + [side*.026,0.,0.]
            path = np.array([p+t@center for _,p,t,_,_ in poses])
            lengths = np.linalg.norm(np.diff(path,axis=0),axis=1)
            self.angle[name] = -np.r_[0.,np.cumsum(lengths)]/hub[2]

    def support(self,s,queries):
        # Barycentric interpolation, with a small local search inside the bend.
        i = np.searchsorted(self.track,s)
        triangles = self.tri[2*(i-14):2*(i+14)]
        a = triangles[:,0]
        r,h = triangles[:,1]-a,triangles[:,2]-a
        xy = queries[:,None,:2]-a[None,:,:2]
        inv = 1./(r[:,0]*h[:,1]-r[:,1]*h[:,0])
        u = (xy[:,:,0]*h[:,1]-xy[:,:,1]*h[:,0])*inv
        v = (xy[:,:,1]*r[:,0]-xy[:,:,0]*r[:,1])*inv
        hit = (u>=-1.e-6)&(v>=-1.e-6)&(u+v<=1.000001)
        ix = np.arange(len(queries)), hit.argmax(axis=1)
        if not hit.any(axis=1).all():
            raise ValueError('Tyre left swept lane at station %.3f' % s)
        return (a[:,2]+u*r[:,2]+v*h[:,2])[ix]

    def rolling(self,f,name,pose=None):
        s,p,t,_,_=vehicle(f) if pose is None else pose
        hub=self.hubs[name]
        steer=0.
        if 'Front' in name:
            steer=np.radians(key(f,[(225,0),(242,2),(252,10),(259,7),(267,13),
                                  (271,11),(276,3),(282,-2),(288,-1.6),(297,0),
                                  (318,0),(334,2),(342,5)]))
        angle=np.interp(f,self.times,self.angle[name])
        basis=t@turn(-steer)@pitch(angle)
        center=p+t@hub
        tread=self.tread[name]@basis.T+center
        amount=np.max(self.support(s,tread)-tread[:,2])
        return center+Z*amount,basis,amount
