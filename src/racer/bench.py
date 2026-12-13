"""Offline surfaceless GL draw. No network, clock, playback shell or reference files."""
from pathlib import Path
from math import sin, cos, radians
import numpy as np
from PIL import Image
import moderngl as gl
from chase import Z,unit,vehicle,camera,view_matrix,ease
from vehicle import garage,turn,pitch

ROOT = Path(__file__).resolve().parent


def uniform(prog, name, x):
    if name in prog:
        prog[name].write(np.asarray(x,dtype='f4').T.tobytes())


def transform(offset, basis=None):
    mat=np.eye(4)
    if basis is not None:mat[:3,:3]=basis
    mat[:3,3]=offset
    return mat


def look_at(eye, target, focal=385.):
    direction=unit(np.asarray(target)-eye)
    right=unit(np.cross(direction,Z))
    return eye, np.array([right,np.cross(right,direction),direction]), focal


class Stage:
    def __init__(self, width=576, aa=4, setup=True):
        ctx=gl.create_standalone_context(require=330,backend='egl')
        print('OpenGL:',ctx.info['GL_RENDERER'],ctx.info['GL_VERSION'], flush=True)
        self.ctx=ctx
        self.dims=(width,width*9//16)
        assert width%16==0 and self.dims[1]>0 and 0<=aa<=ctx.max_samples
        self.draw=ctx.program(vertex_shader=(ROOT/'bench.vert').read_text(),
                              fragment_shader=(ROOT/'finish.frag').read_text())
        self.buf=ctx.simple_framebuffer(self.dims,samples=aa,dtype='f1')
        self.final=ctx.simple_framebuffer(self.dims,dtype='f1')
        self.ctx.enable(gl.DEPTH_TEST)
        self.geo=[]
        shell,helm,rollers=garage()
        self.body=self.upload(shell)
        self.head=self.upload(helm)
        self.tires=[(name, hub, self.upload(part))for name,(hub,part) in rollers.items()]
        self.setup=setup
        if setup:
            from circuit import route, STATIONS
            from bearings import Suspension
            from workshop import studio, BULB
            self.suspension=Suspension(rollers,STATIONS)
            self.track=self.upload(route());self.room=self.upload(studio());self.lamp=BULB
        else:
            from form import Form,DECK
            plate=Form();plate.box([0,0,-.11],[16.,16.,.22],'41414e',DECK,.02)
            self.room=self.upload(plate);self.lamp=np.array([-4.,0.,4.])
        print('Triangles:',sum(t.vertices//3 for _,t in self.geo),flush=True)

    def upload(self,model):
        mesh=model.mesh();vbo=self.ctx.buffer(mesh.tobytes())
        draw=self.ctx.vertex_array(self.draw, [(vbo,'3f 3f 3f 3f 1f 1f',
                                            'pos','norm','ink','chart','kind','metal')])
        self.geo.append((vbo,draw))
        return draw

    def place(self,vao,mat,group):
        uniform(self.draw,'model',mat);uniform(self.draw,'group',group)
        vao.render(gl.TRIANGLES)

    def image(self,frame,view=None):
        pose=vehicle(frame)
        s,p,t,_,_=pose
        if not self.setup:p=np.zeros(3);t=np.eye(3)
        view=view or camera(frame)
        self.buf.use();self.buf.clear(.15,.113,.108,0.)
        prog=self.draw
        for name,value in [('projection',view_matrix(view)),('eye',view[0]),('bulb',self.lamp),
                           ('car',p),('axes',t),('station',s),('proof',float(not self.setup))]:
            uniform(prog,name,value)
        self.place(self.body,transform(p,t),1.)
        swivel=radians(16*ease(frame,241,258)*(1.-ease(frame,269,280))) if self.setup else 0.
        self.place(self.head,transform(p+t@np.array([0.,.005,.348]),t@turn(-swivel)@pitch(.016*sin(.56*frame))),1.)
        for name, hub, vao in self.tires:
            if self.setup:
                position,basis,_=self.suspension.rolling(frame,name,pose)
            else:
                position,basis=hub,np.eye(3)
            self.place(vao,transform(position,basis),1.)
        if self.setup:self.place(self.track,np.eye(4),0.)
        self.place(self.room,np.eye(4),0.)
        self.ctx.copy_framebuffer(self.final,self.buf)
        result=Image.frombytes('RGBA', self.dims, self.final.read(components=4,alignment=1))
        from lens import diffuse
        return diffuse(result.transpose(Image.Transpose.FLIP_TOP_BOTTOM),self.dims[0]/576.)

    def close(self):
        for vbo,vao in self.geo:vao.release();vbo.release()
        self.buf.release();self.final.release();self.draw.release();self.ctx.release()
