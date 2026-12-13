"""Kenney Racing Kit red open-wheel chassis converted to a hillclimb toy.
The driver, wing, pods, suspension and exhausts are independent, three-dimensional parts.
"""
from pathlib import Path
from form import *

ASSETS = Path(__file__).resolve().parent/'assets'
RUBBER='19181c'
CARBON='222128'
SHELL='efe8da'
PAINT='d51232'
FLARE='e8ad29'


def cowl(form,sign):
    # Full shoulders, a high flat deck, inset waist, then a soft folded return.
    stations=np.array([[-.359,.178,.0001,.154,.0001],[-.356,.178,.052,.154,.087],
                       [-.338,.179,.064,.159,.108],[-.282,.179,.071,.164,.112],
                       [-.219,.178,.076,.164,.114],[-.162,.177,.080,.164,.114],
                       [-.123,.177,.081,.161,.113],[-.079,.176,.080,.154,.103],
                       [-.042,.174,.078,.149,.092],[.001,.163,.074,.137,.079],
                       [.045,.143,.062,.122,.071],[.092,.122,.050,.101,.056],
                       [.114,.105,.022,.09,.022],[.12,.105,.0001,.092,.0001]])
    s,cx,rx,cz,rz=stations.T
    a,b=np.meshgrid(np.linspace(-np.pi,np.pi,65),s)
    outward=np.sign(np.sin(a))*np.abs(np.sin(a))**.63
    top=np.sign(np.cos(a))*np.abs(np.cos(a))**.63
    p=np.stack((sign*(.949*cx[:,None]+.982*rx[:,None]*outward),b,cz[:,None]+rz[:,None]*top),axis=2)
    n=unit(sign*np.cross(np.gradient(p,axis=1),np.gradient(p,axis=0)))
    uv=np.stack((outward,top,b),axis=2)
    form.surface(p,n,PAINT,MARKS,uv)
    form.oval((sign*.151,.045,.108),(.059,.07,.044),'381019',GRAPHITE,24)


def exhaust(form,sign):
    # A pair of polished risers and two smaller manifolds. Their upper elbows
    # are visible directly below the wing when the tyre line drops out of shot.
    for dx,dz,r in [(.058,.238,.020),(.087,.218,.009)]:
        path=bezier([[sign*(dx-.023),-.154,.232],[sign*(dx-.053),-.170,.335],
                     [sign*(dx+.054),-.226,.334],[sign*(dx+.02),-.245,dz],
                     [sign*(dx-.014),-.287,dz-.021]],27)
        form.pipe(path,r*.93,'56535a',STEEL,24,.72)
        # Cast clamp and retaining clip on each riser.
        for i in (10,18):
            axis=unit(path[i+1]-path[i-1]);o=path[i]
            form.cylinder(o-.004*axis,o+.004*axis,r*1.11,'39383f',STEEL,18,.63)
        tip=path[-1];axis=unit(tip-path[-2])
        form.lathe(tip,[(r,-.012),(r*1.21,-.007),(r*1.21,.008),
                        (r*1.14,.01),(r*.9,.01),(r*.87,.004)],'bfc0bc',STEEL,22,axis,.86)
        form.cylinder(tip-axis*.005,tip+axis*.006,r*.9,'0d0a0d',GRIP,16)


def driver():
    pilot=Form()
    # Neck pivot, stripe projected over the shell, dark wraparound face shield.
    pilot.oval((0,0,.002),(.092,.100,.098),SHELL,HEAD,80,e=.942)
    pilot.oval((0,.043,.004),(.094,.071,.047),'232330',GLASS,48,e=.67)
    pilot.oval((0,.069,-.029),(.081,.051,.049),SHELL,CERAMIC,40,e=.81)
    for d in [-1,1]:
        pilot.cylinder((d*.084,.001,-.002),(d*.095,.001,-.002),.016,'282735',STEEL,24,.63)
        pilot.cylinder((d*.095,.001,-.002),(d*.096,.001,-.002),.008,'9e8f84',STEEL,24,.68)
    pilot.lathe((0,0,-.066),[(.044,-.014),(.062,-.003),(.064,.003),(.059,.004)],'38333a',GRAPHITE,40)
    return pilot


def garage():
    shell=Form();wheels={}
    for obj,mat,org,p,n,_ in read_parts(ASSETS/'raceCarRed.glb',True):
        # glTF to world: -X is driver's right, +Z forward, Y up.
        p=p[..., [0,2,1]]*[-1,1,1];n=n[..., [0,2,1]]*[-1,1,1]
        if obj=='body':
            # Retain the kit's front plane, monocoque, inner scoops, footwell,
            # tie rods, mirrors and chassis; trim the old wing and glass dome.
            t=p.mean(1);keep=~((t[:,1]<-.564)&(t[:,2]>.16))
            if mat=='glass':keep &= abs(t[:,0])>.112
            scl=np.array([.755,.54,.655]);col,kind={'red':(PAINT,ENAMEL),
                'carTire':(CARBON,GRAPHITE),'glass':('242530',GLASS)}[mat]
            if mat=='red':
                col=np.where((t[:,1:2]<-.13),rgb('201d26'),rgb(PAINT))
                col=np.repeat(col[keep,None,:],3,axis=1)
            shell.emit(p[keep]*scl+[0,.012,.014],unit(n[keep]/scl),col,kind)
        else:
            pivot=np.array([-org[0],org[2],org[1]])
            front='Front'in obj
            radius=.067 if front else .083
            d=np.sign(pivot[0]);x=.213 if front else .261
            center=np.array([d*x,pivot[1]*.50,radius])
            inner=radius/.14112
            scl=np.array([.343,inner,inner]);points=(p-pivot)*scl
            rim=mat=='grey';m=wheels.setdefault(obj,(center,Form()))[1]
            m.emit(points,unit(n/scl),FLARE if rim else RUBBER,STEEL if rim else GRIP,metal=.38 if rim else .02)
            if rim:
                m.cylinder(d*X*.045,d*X*.056,.012,'9e9d93',STEEL,15,.6)
                for i in range(5):
                    a=2*pi*i/5;mid=d*X*.053+.28*radius*(Y*cos(a)+Z*sin(a))
                    m.box(mid,(.005,.41*radius,.005),'edb438',ENAMEL,.001,pitch(a))
                # Captive wishbones and cross shafts instead of disconnected wheels.
                shell.cylinder([0.,*center[1:]],center+X*(.033*d),.014,CARBON,GRAPHITE)
                for sign in [-1,1]:
                    shell.cylinder(center+X*.005*d,[d*.055,center[1]+.072*sign,radius+.038],.009,'38343f',STEEL,12,.3)
    shell.box((0,-.077,.063),(.38,.486,.045),'18141b',GRAPHITE,.012)
    # Sink the engine casting between the two haunches. Route the pipes over
    # it to a vented recess instead of dropping them through a square back.
    shell.box((0,-.223,.137),(.203,.236,.122),'16151d',GRAPHITE,.025,steps=3)
    for j in range(6):
        shell.box([0,-.347,.089+.018*j],[.18-.004*j,.022,.007],'37343c',STEEL,.002,pitch(-.17),metal=.25)
    for d in [-1,1]:
        path=bezier([[d*.061,-.245,.228],[d*.068,-.316,.218],[d*.053,-.351,.159],[d*.05,-.397,.142]])
        shell.pipe(path,.018,'49474c',STEEL,18,.64)
        shell.cylinder(path[-1]+.024*Y,path[-1],.021,'969396',STEEL,20,.63)
        shell.cylinder(path[-1],path[-1]-.002*Y,.016,'09090d',GRIP,20)
    shell.oval((0,-.029,.229),(.13,.151,.046),'16151b',GRIP,40)
    shell.oval((0,.015,.231),(.129,.081,.049),'23222b',CLOTH,32)
    shell.cylinder((0,0,.22),(0,0,.316),.063,'19181c',GRAPHITE,32)
    shell.box((0,-.12,.267),(.191,.131,.075),'1e1d23',VENT,.021,steps=3)
    for l in range(4):
        shell.box((0,-.112-l*.021,.307),(.15+l*.005,.014,.013),'0b0b0e',GRIP,.002,pitch(.16))
        shell.box((0,-.119-l*.021,.312),(.145+l*.005,.005,.005),'5c5961',STEEL,.001,metal=.6)
    # Steering rim, brace, nose return.
    theta=np.linspace(0.,np.pi*2.,51)
    shell.pipe(np.stack((.064*np.cos(theta),.139+.018*np.sin(theta),.242+.044*np.sin(theta)),axis=1),.007,'25232a',GRIP,12,preferred=Y)
    shell.oval([0,.238,.104],[.059,.131,.057],PAINT,ENAMEL,40,e=.75)
    for d in [-1,1]:
        cowl(shell,d);exhaust(shell,d)
        shell.pipe(bezier([(d*.081,.007,.244),(d*.17,.036,.215),(d*.12,.135,.217),(d*.059,.143,.259)]),.019,'343039',CLOTH)
        shell.oval((d*.059,.144,.259),(.023,.028,.018),PAINT,ENAMEL,18)
        shell.box((d*.025,-.249,.30),(.018,.044,.128),CARBON,GRAPHITE,.003,pitch(.12))
    # Shallow, swept aerofoil. Two levels expose the trailing edge to the key.
    a=np.linspace(-1.,1.,67);u=abs(a)**15
    section=np.array([[-.044,.005],[-.037,.013],[-.027,.014],[.023,.007],
                      [.033,.003],[.033,-.014],[-.019,-.018],[-.039,-.015],[-.044,.005]])
    p=np.stack((a*.237,-.265-.008*u,.354-.015*u),axis=1)[None,:,:]+section[:,0,None,None]*.91*Y+section[:,1,None,None]*.80*Z
    n=unit(np.cross(np.gradient(p,axis=1),np.gradient(p,axis=0)))
    uv=np.zeros_like(p);uv[:,:,0]=a;uv[:,:,1]=section[:,0,None]
    shell.surface(p,n,'343039',WING,uv,.55)
    for end in [0,-1]:
        edge=p[:,end,:];mid=edge.mean(0)
        shell.emit(np.stack((np.broadcast_to(mid,edge[1:].shape),edge[:-1],edge[1:]),axis=1),None,'292832',WING,metal=.55)
    shell.pipe(p[0]+[0,-.0005,0],.0068,'e4e3e4',STEEL,16,.49,preferred=Y)
    return shell,driver(),wheels
