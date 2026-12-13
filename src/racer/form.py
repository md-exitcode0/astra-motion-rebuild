"""Fabrication helpers for the Kenney conversion and desk set.
Positions in decimetres, RGB artist swatches in sRGB, plus a material selector,
UV and axial data. Layers are independent triangle meshes for offline drawing.
"""
from math import pi, cos, sin, radians
from functools import lru_cache
import numpy as np
from parts import read_parts, unit
from chase import X, Y, Z

# Recognized by finish.frag. Colours in the mesh inspector are the painted finish.
(MATTE, CERAMIC, ENAMEL, STEEL, GRAPHITE, MARKS, TARMAC, KERB, LED,
 GLASS, WALL, GRIP, CLOTH, KEY, CHECK, HEAD, WOOD, BUTTON, VENT,
 AMBER, PYLON, STRIP, DECK, WING, LIGHT, MONITOR, FLAG, DESKMAT, LABEL) = range(29)

@lru_cache(maxsize=256)
def rgb(hex_color):
    return np.array(tuple(bytes.fromhex(hex_color)),float)/255.


def turn(a):
    return np.array([[cos(a),-sin(a),0],[sin(a),cos(a),0],[0,0,1.]])


def pitch(a):
    return np.array([[1.,0,0],[0,cos(a),-sin(a)],[0,sin(a),cos(a)]])


def align(v,preferred=X):
    v=unit(np.asarray(v,float)); u=preferred if abs(v@preferred)<.99 else Y
    across=unit(np.cross(v,u));return np.stack([np.cross(across,v),across,v]).T


def bezier(points, steps=25):
    weights=np.asarray(points,float)
    t=np.linspace(0.,1.,steps)[:,None,None]
    a=weights[None]
    while a.shape[1]>1:
        a=(1.-t)*a[:,:-1]+t*a[:,1:]
    return a[:,0]


@lru_cache(maxsize=160)
def grid_indices(rows,cols):
    a=np.arange((rows-1)*cols).reshape(rows-1,cols)[:,:-1].ravel()
    return np.stack([a,a+1,a+cols+1,a,a+cols+1,a+cols],axis=1).reshape(-1,3)


class Form:
    def __init__(self):
        self.batches=[]

    def emit(self, points, normals, paint, kind=MATTE, pin=None, metal=0.):
        points=np.asarray(points,float).reshape(-1,3)
        if normals is None:
            tri=points.reshape(-1,3,3)
            n=unit(np.cross(tri[:,1]-tri[:,0],tri[:,2]-tri[:,0]))
            normals=np.repeat(n,3,axis=0)
        else:
            normals=np.asarray(normals,float).reshape(-1,3)
        ink=rgb(paint) if isinstance(paint,str) else np.asarray(paint,float).reshape(-1,3)
        if pin is None:pin=np.zeros(3)
        batch=np.empty((len(points),14),'f4')
        batch[:,:3]=points;batch[:,3:6]=normals;batch[:,6:9]=ink
        batch[:,9:12]=np.asarray(pin).reshape(-1,3);batch[:,12]=kind;batch[:,13]=metal
        self.batches.append(batch)

    def mesh(self):
        a=np.concatenate(self.batches)
        assert np.isfinite(a).all() and len(a)%3==0
        return a

    def surface(self, p, n, paint, kind=MATTE, pin=None, metal=0.):
        ix=grid_indices(*p.shape[:2]);b=p.reshape(-1,3)[ix]
        if n is not None:n=n.reshape(-1,3)[ix]
        if pin is not None:pin=pin.reshape(-1,3)[ix]
        if not isinstance(paint,str) and np.ndim(paint)>2:paint=paint.reshape(-1,3)[ix]
        self.emit(b,n,paint,kind,pin,metal)

    def panel(self,center,width,height,paint,kind=MATTE,metal=0.):
        u,v=np.meshgrid([-.5,.5],[-.5,.5]);p=center+u[...,None]*width+v[...,None]*height
        uv=np.stack((u+.5,v+.5,np.zeros_like(u)),axis=-1)
        self.surface(p,None,paint,kind,uv,metal)

    def put(self,other,at=(0,0,0),matrix=None):
        a=other.mesh() if isinstance(other,Form) else other
        a=a.copy()
        if matrix is not None:
            a[:,:3]=a[:,:3]@matrix.T;a[:,3:6]=unit(a[:,3:6]@np.linalg.inv(matrix))
        a[:,:3]+=at;self.batches.append(a)

    def box(self,at,dims,paint,kind=MATTE,fillet=0.,matrix=None,metal=0.,steps=1):
        half=np.asarray(dims,float)/2
        assert np.all(half>0)
        r=min(fillet,.98*min(half))
        grid=np.r_[np.linspace(-1.,0.,steps+1),np.linspace(0.,1.,steps+1)] if r else [-1,1]
        u,v=np.meshgrid(grid,grid)
        faces=[];norm=[];uv=[]
        for i in range(3):
            e=np.roll(np.eye(3),i,axis=0)
            for sign in [-1.,1.]:
                raw=sign*e[0]+u[...,None]*e[1]+v[...,None]*e[2]*sign
                if r:
                    n=unit(raw)
                    corners=np.sign(raw+np.zeros(3))
                    # Each plane terminates in tangent edge loops; shared corner
                    # normals keep the radius lit across the six grids.
                    sg=np.where(np.arange(len(grid))<steps+1,-1.,1.)
                    su,sv=np.meshgrid(sg,sg)
                    corners=sign*e[0]+su[...,None]*e[1]+sv[...,None]*e[2]*sign
                    p=corners*(half-r)+n*r
                else:
                    p=raw*half;n=np.broadcast_to(sign*e[0],p.shape)
                faces.append(p);norm.append(n);uv.append((p/half+1.)*.5)
        ix=grid_indices(len(grid),len(grid));p=np.array(faces).reshape(6,-1,3)[:,ix]
        n=np.array(norm).reshape(6,-1,3)[:,ix];pin=np.array(uv).reshape(6,-1,3)[:,ix]
        if matrix is not None:p=p@matrix.T;n=n@matrix.T
        self.emit(p+at,n,paint,kind,pin,metal)

    def oval(self,at,radii,paint,kind=MATTE,res=32,matrix=None,e=1.,metal=0.):
        u,v=np.meshgrid(np.linspace(0.,2*pi,res+1), np.linspace(-pi/2.,pi/2.,res//2+1))
        base=np.stack((np.cos(v)*np.cos(u),np.cos(v)*np.sin(u),np.sin(v)),axis=-1)
        local=np.copysign(np.abs(base)**e,base);p=local*radii
        n=unit(np.copysign(np.abs(base)**(2-e),base)/radii)
        if matrix is not None:p=p@matrix.T;n=n@matrix.T
        self.surface(p+at,n,paint,kind,local,metal)

    def lathe(self,at,section,paint,kind=MATTE,count=30,axis=Z,metal=0.):
        # Radius, axial height from lower edge to upper. Repeat for hard edges.
        rz=np.asarray(section,float);u=np.linspace(0,2*pi,count+1)[None,:]
        radial=np.stack((np.cos(u),np.sin(u),np.zeros_like(u)),axis=-1)
        p=radial*rz[:,0,None,None]+Z*rz[:,1,None,None]
        m=align(axis);a=unit(np.gradient(rz,axis=0));n=radial*a[:,1,None,None]-Z*a[:,0,None,None]
        self.surface(p@m.T+at,n@m.T,paint,kind,p,metal)

    def cylinder(self,a,b,r,paint,kind=MATTE,sides=16,metal=0.,rim=.03):
        v=np.asarray(b,float)-a;h=np.linalg.norm(v);d=min(h*.24,r*rim)
        self.lathe(a,[(0,0),(r-d,0),(r,0),(r,d),(r,h-d),(r,h),(r-d,h),(0,h)],
                   paint,kind,sides,v,metal)

    def pipe(self,path,r,paint,kind=MATTE,sides=14,metal=0.,preferred=X):
        path=np.asarray(path,float);t=unit(np.gradient(path,axis=0))
        nor=unit(np.cross(t,preferred))
        if np.min(np.linalg.norm(nor,axis=-1))<.2:nor=unit(np.cross(t,Y))
        binormal=np.cross(nor,t);q=np.linspace(0,2*pi,sides+1)[None,:,None]
        n=binormal[:,None]*np.cos(q)+nor[:,None]*np.sin(q)
        v=path[:,None,:]+np.broadcast_to(r,(len(t),))[:,None,None]*n
        self.surface(v,n,paint,kind,n,metal)
