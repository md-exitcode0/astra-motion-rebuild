"""A continuous two-level slot-car track, made from the Racing Kit cross sections."""
from form import *
from chase import road,bearing,side,LINE,height
from vehicle import ASSETS

W = 1.344
END = 1.557
DEPTH = .096
STATIONS = np.arange(-41.,38.001,.084)


def sections(a):
    # Sweep the kit section in small steps, preserving road and kerb charts.
    for obj,mat,org,p,n,c in read_parts(ASSETS/'roadStraight.glb',True):
        x,y,z=p.transpose(2,0,1)
        x=np.interp(x,[0.,.082,.155,.845,.918,1.],[-1.647,-END,-W,W,END,1.647])
        z=-z
        y=np.interp(y,[0.,.01,.02],[-.014,0.,.025])
        t=a[:-1,None,None]+np.diff(a)[:,None,None]*z
        u=np.broadcast_to(x,t.shape);v=np.broadcast_to(y,t.shape)
        path=road(t,u,v)
        yield mat,path,np.stack((u,t,v),axis=-1)

def lane_surface(a):
    return next(p for mat,p,_ in sections(a) if mat=='road')

def roadbed(geo):
    # Independent signed transverse & cumulative longitudinal parameters keep
    # the painted line, fluorescent inserts and reflective ink continuous.
    a=STATIONS
    for mat,path,pin in sections(a):
        col,kind={'road':('332e2e',TARMAC),'grey':('aea8aa',KERB),'grass':('585667',GRAPHITE)}[mat]
        geo.emit(path,None,col,kind,pin)
    def strip(l,r,zl,zr,color,paint):
        ss=np.stack((a,a),axis=-1);u=np.broadcast_to([l,r],ss.shape);v=np.broadcast_to([zl,zr],ss.shape)
        geo.surface(road(ss,u,v),None,color,paint,np.stack((u,ss,v),axis=-1))
    for q in [-1,1]:
        # Raised running rails with a lavender top return, a light pipe and a shadow seam.
        h=.114
        strip(1.648*q,1.648*q,-DEPTH,h,'443954',GRAPHITE)
        strip(1.648*q,1.577*q,h,h,'716977',STEEL)
        strip(1.577*q,1.577*q,h,-.014,'574662',GRAPHITE)
        strip(1.575*q,1.575*q,.043,.099,'eb8eca',STRIP)
        # A curved light guide faces outwards. The bevel retains the highlight
        # around the receding turn, including the dramatic return over the keys.
        arc=np.linspace(-pi*.49,pi*.49,9)[None,:]
        u=1.656+.049*np.cos(arc)
        # Deep outer profile on the upper return becomes a sliver at range.
        rise=np.clip((a[:,None]-13.)/7.,0.,1.)
        v=.012+.01*rise+(.115+.037*rise)*np.sin(arc)
        u,v,ss=np.broadcast_arrays(q*u,v,a[:,None])
        pos=road(ss,u,v)
        norm=unit(q*np.cross(np.gradient(pos,axis=0),np.gradient(pos,axis=1)))
        geo.surface(pos,norm,'fc99e9',STRIP,np.stack((u,ss,v),axis=-1))
        strip(1.648*q,1.633*q,h+.002,h+.002,'eac2df',STRIP)
    strip(-1.648,1.648,-DEPTH,-DEPTH,'262336',GRAPHITE)
    # Dark, ribbed section detail at the intervals of the kit's rail supports.
    for obj,mat,org,p,n,c in read_parts(ASSETS/'rail.glb',True):
        x,y,z=p.transpose(2,0,1)
        for q in [-1.,1.]:
            t=np.arange(-40.,37.,.91)[:,None,None]-.91*z
            u=q*(1.644+x*.88);v=.78*y-.026
            geo.emit(road(t,u,v),None,'6d6070',PYLON,metal=.34)


def tower(g,origin,span,h,rotation,colour='685969',thick=.036,count=4):
    # Cross-braced extrusion with four columns, base sockets and diagonal tie bars.
    l=span*.5
    def pt(x,y,z):return origin+rotation@np.array([x,y,z])
    levels=np.linspace(0.,h,count+1)
    for d in [-1,1]:
        for e in [-1,1]:
            g.box(pt(d*l,e*l,.5*h),(thick,thick,h),colour,PYLON,.0,rotation,metal=.54)
        for a,b in zip(levels[:-1],levels[1:]):
            for k in [0,1]:
                ends=[(d*l,m*l) if k==1 else (m*l,d*l) for m in [-1,1]]
                for i in [0,1]:
                    x,y=pt(*ends[i],a),pt(*ends[1-i],b)
                    g.box((x+y)*.5,(thick*.56,thick*.56,np.linalg.norm(y-x)),colour,PYLON,0.,align(y-x),metal=.5)
    for z in levels:
        g.box(pt(0,0,z),(span+thick,span+thick,thick*.65),colour,PYLON,.0,rotation,metal=.4)


def trestles(g):
    for s in [-39.,-34.5,-31.,-28.,-24.75,-21.1,-18.5,-15.,-12.,-9.,-5.,
              11.25,15.,18.8,22.5,26.,29.2,33.1,37.]:
        for d in [-1.,1.]:
            a=road(s,d*1.4,-DEPTH)
            level=(-4.46 if s<-11. else (-.17 if s>-8.0 else -.64))
            if a[2]-level<.06:continue
            span=.219 if s<0 else .148
            tower(g,np.array([*a[:2],level]),span,a[2]-level,turn(-bearing(s)),
                  '605762',.027 if s<0 else .021,max(1,int((a[2]-level)*1.60)))
            if -24.8<s<-14.:
                # Pale cross ties flash under the purple rail on approach.
                for k in (-1.,1.):
                    u=side(bearing(s));v=np.cross(Z,u);c=a-Z*.165+u*.141*d
                    q0=c+v*.119*k+Z*.123;q1=c-v*.119*k-Z*.123
                    g.box(c,[.033,.031,np.linalg.norm(q1-q0)],'d8c8d3',LIGHT,0.,align(q1-q0))


def gate(g):
    width=3.33;bottom=1.809;top=2.52;mid=.5*(top+bottom)
    # The long through member of the CC0 overhead is set behind our visible
    # check fabric and scaled at the shoulder. The rounded corner feet survive.
    for obj,mat,org,p,n,c in read_parts(ASSETS/'overhead.glb',True):
        x,y,z=p.transpose(2,0,1)
        x=np.interp(x,[-.13,0.,1.,1.13],[-1.81,-1.62,1.62,1.81])
        y=np.interp(y,[0.,.538,.6682],[0.,bottom-.045,bottom+.085])
        g.emit(np.stack((x,z+.14,y),axis=-1),None,'45414d',PYLON,metal=.46)
    for d in [-1,1]:
        at=np.array([d*1.752,-.041,-.03]);tower(g,at,.212,top+.054,np.eye(3),'5d5962',.032,6)
        g.box([d*1.755,-.033,.021],(.375,.42,.124),'393344',GRAPHITE,.024)
        for i in [-1,1]:
            g.box([d*1.752+.116*i,-.169,1.16],(.017,.016,2.4),'c7b4d0',STEEL,.003,metal=.68)
        g.box([d*1.754,-.03,top+.002],(.282,.29,.047),'36343a',PYLON,.009)
    g.box([0.,-.008,mid],(width+.02,.22,top-bottom+.05),'302d31',GRAPHITE,.008)
    g.panel(np.array([0.,-.129,mid]),X*width,Z*(top-bottom),'e9ede8',FLAG)
    for y in [bottom-.033,top+.019]:
        g.box([0.,-.136,y],(width+.24,.056,.030),'665e63',PYLON,.006,metal=.65)
    for j in range(-2,3):
        x=.409*j
        g.box([x,-.092,bottom-.172],(.177,.136,.249),'221f23',GRAPHITE,.014)
        for d in (-1.,1.):
            g.box([x+d*.086,-.163,bottom-.168],(.009,.009,.238),'534f54',STEEL,.002,metal=.24)
        for k in range(2):
            z=bottom-.118-.105*k
            g.cylinder([x,-.153,z],[x,-.175,z],.043,'0e0c10',GRIP,16)
            g.cylinder([x,-.174,z],[x,-.179,z],.032,'171115',GLASS,18)


def route():
    g=Form();roadbed(g);trestles(g)
    check=Form();gate(check);g.put(check,at=[.004,-.18,0.])
    return g
