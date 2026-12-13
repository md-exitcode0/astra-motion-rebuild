"""Dusk in the modelmaker's room. Fixtures live in a single rigid world.
The amber reading light and the LED key tray light the miniature at different scales.
"""
from form import *

# The cabinet is backed up to the warm wall. Place the emitter with the prop,
# not at its pre-transform coordinates. Z is the luminous core, not the base.
BULB_LOCAL=np.array([-14.08,-19.44,3.57])
SCALE=np.diag([1.22,1.265,1.22])
SHIFT=np.array([-1.04,.22,-.46])
BULB=SCALE@BULB_LOCAL+SHIFT


def reading_light(scene):
    x,y,z=BULB_LOCAL
    stand=np.array([x,y,1.55])
    scene.lathe(stand,[(.0,0),(.72,0),(.8,.065),(.79,.152),(.73,.21),
                      (.43,.23),(.29,.29),(.25,.54),(.27,.95),(.34,1.14)],'52311d',STEEL,40,metal=.6)
    scene.lathe(stand,[(.33,.35),(.395,.4),(.352,.715),(.38,1.1),(.357,1.145)],'301714',STEEL,40,metal=.28)
    for i in range(5):
        scene.cylinder(stand+Z*(.52+i*.113),stand+Z*(.56+i*.113),.38,'94552e',STEEL,32,.49)
    # Oversized, low-watt pear bulb with a warm core and a narrow rib at the neck.
    section=[(.32,1.09),(.33,1.26),(.42,1.42),(.56,1.67),(.62,1.86),(.61,2.13),
             (.546,2.35),(.46,2.48),(.28,2.592),(.09,2.657),(.001,2.66)]
    scene.lathe(stand,section,'ffad38',AMBER,52,metal=.35)
    scene.box([x,y,2.77],(.38,.38,.11),'ffbe57',LIGHT,.024)
    for i in [-1,1]:
        scene.pipe(bezier([stand+[0,i*.2,1.2],stand+[.2,i*.47,1.97],
                          stand+[0,i*.11,2.6],stand+[0,-i*.3,1.18]]),.046,'ffd771',LIGHT,10)
    cable=bezier([stand+Y*.51+Z*.09,stand+[.9,1.95,.0],stand+[-1.,2.7,.04],stand+[-2.9,2.3,.06]])
    scene.pipe(cable,.039,'161414',GRIP,9,preferred=Z)


def planter(g,o):
    g.lathe(o,[(.55,.0),(.59,.05),(.72,.93),(.765,.96),(.778,1.1),
               (.711,1.16),(.66,1.13),(.615,1.01)],'b6ad9e',CERAMIC,34)
    g.cylinder(o+Z*.94,o+Z*1.05,.643,'372518',GRIP,20)
    for i in range(21):
        a=i*2.399;direction=(X*cos(a)+Y*sin(a));side=np.cross(Z,direction)
        foot=o+1.02*Z+direction*(.06+i*.016);reach=.32+i*.046;height=1.56-.043*i+.21*sin(5.9*i)
        tip=foot+direction*reach+Z*height
        stem=bezier([foot,foot+Z*(height+.15),tip+Z*.48,tip],12)
        width=.235*np.sin(np.linspace(.003,np.pi-.004,12))**.64
        verts=stem[:,None]+width[:,None,None]*(side[None,:]*np.array([-1.,0.,1.])[:,None]+Z[None,:]*np.array([0.,-.34,0.])[:,None])
        g.surface(verts,None,['34441f','485734','515632','374126'][i%4],MATTE)


def dresser(g):
    # Burled timber, inset drawers, flea-market hardbacks.
    g.box([-14.79,-21.16,-3.28],[5.1,15.28,9.16],'110c0b',WOOD,.112,steps=2)
    g.box([-14.74,-21.16,1.425],[5.36,15.54,.25],'1a1110',WOOD,.088,steps=3)
    for j in range(3):
        y=-26.03+j*4.88
        g.box([-12.21,y,-3.125],[.21,4.73,8.65],'100a0a',WOOD,.042)
        for i in [0,1]:
            base=np.array([-11.91,y+(1.72 if i else -1.72),-.89])
            g.cylinder(base,base+1.35*Z,.047,'946b4a',STEEL,12,.67)
            for h in [0.,1.35]:g.cylinder(base+h*Z,base+h*Z-X*.22,.062,'704931',STEEL,12)
    planter(g,np.array([-13.97,-26.9,1.553]))
    g.lathe([-13.51,-23.49,1.55],[(.41,0),(.465,.04),(.47,.89),(.446,.95),(.41,.96),(.4,.87)],'37251e',GLASS)
    g.cylinder([-13.51,-23.49,2.43],[-13.51,-23.49,2.51],.47,'72503c',STEEL,25,.54)
    h=1.559
    for i,(color,thick,skew) in enumerate([('60332b',.296,-.06),('263a3f',.224,.047),('46211d',.305,-.025)]):
        center=np.array([-13.89,-15.8,h+.5*thick]);r=turn(skew)
        g.box(center,[2.39,2.885,thick],'9d7450',MATTE,.023,r)
        for d in [-1,1]:g.box(center+d*Z*(thick*.45),[2.515,2.99,.055],color,CLOTH,.012,r)
        g.box(center+r@np.array([1.221,0,0]),[.11,2.996,thick],color,CLOTH,.04,r,steps=2)
        for dx in [-1,1]:g.box(center+r@np.array([1.281,dx*1.15,0]),[.009,.048,thick*.94],'bf8e4e',STEEL,.003,r,metal=.42)
        h+=thick+.018
    reading_light(g)


def room(g):
    # Wall opposite the launch. The door and pull register during the reveal.
    g.panel(np.array([-22.49,0.,4.]),Y*107.,Z*44.,'503330',WALL)
    g.panel(np.array([8.,-51.,4.]),X*65.,Z*44.,'311d1c',WALL)
    g.panel(np.array([8.,26.6,4.]),X*65.,Z*44.,'281e1c',WALL)
    g.panel(np.array([34.,-3.1,4.]),Y*100.,Z*44.,'1e2028',WALL)
    g.panel(np.array([8.,-6.,-12.]),X*67.,Y*98.,'252126',WOOD)
    g.panel(np.array([8.,-6.,22.]),X*67.,Y*98.,'44352e',MATTE)
    g.box([-22.21,-42.96,2.32],[.37,13.36,28.6],'964340',WOOD,.04)
    for d in [-1.,1.]:g.box([-22.01,-42.96+d*6.72,2.33],[.28,.44,28.9],'4c3028',WOOD,.05)
    center=np.array([-21.87,-43.96,5.6]);g.cylinder(center,center+X*.26,.41,'4b3535',STEEL,24,.55)
    g.box(center+[.28,-1.09,0],[.28,2.602,.30],'292327',STEEL,.095,metal=.5)
    g.box([-22.312,-34.03,7.65],[.24,1.49,1.74],'422523',STEEL,.082,metal=.18)
    for y in [-.313,.313]:g.box([-22.156,-34.03+y,7.65],[.1,.48,1.13],'201617',MATTE,.047)
    g.box([-22.38,-30.59,11.69],[.10,2.395,2.87],'f2b197',MATTE,.016,turn(.02)@pitch(-.105))
    # Deep, neutral alcove, above the far return. Keep the racing silhouette clear.
    for j in range(7):
        x=-14.+j*4.45
        g.box([x,25.44,24.94],[3.54,1.3,5.68],'241d1d',WOOD,.082)
    # Cool edge is a contiguous screen return behind the track. The dim
    # ribs are farther away than the articulated stand and key tray.
    g.box([22.14,24.94,7.94],[21.32,.28,16.28],'415791',MONITOR,.138,steps=3)
    for j in range(11):
        x=11.51+j*1.88
        g.box([x,24.73,6.55],[.111,.205,14.94],'40578e',MONITOR,.025,metal=.42)


def chaise(g):
    # A reading chair seen edge-on. Domed endpost and stitched honey canvas.
    o=np.array([-8.14,-11.42,-1.44]);r=turn(.161)@pitch(-.077)
    g.box(o,[4.19,11.71,7.31],'aa784d',CLOTH,1.77,r,steps=12)
    g.box(o+r@[.31,.185,.69],[3.64,11.24,6.48],'ac764b',CLOTH,1.785,r,steps=12)
    # Single seam following the corner of the convex cushion.
    arc=np.linspace(-.04,1.25,42)
    local=np.stack([np.full_like(arc,.69),-3.836-1.80*np.sin(arc),2.143+1.788*np.cos(arc)],axis=1)
    g.pipe(local@r.T+o,.019,'916648',CLOTH,12)
    foot=np.array([-7.12,-17.41,-7.99]);g.lathe(foot,[(.49,0),(.576,.08),(.58,9.66),(.53,9.88),
        (.42,10.032),(.225,10.12),(.003,10.16)],'2c1a18',STEEL,36,metal=.55)
    g.cylinder(foot+Z*9.04,foot+Z*9.10,.59,'74604b',STEEL,36,.68)


def tabletop(g):
    g.box([11.975,-23.66,-4.717],[34.05,31.30,.515],'372052',DESKMAT,.087,steps=3)
    g.box([-4.855,-23.61,-4.36],[.19,31.07,.18],'8cebf2',LED,.032)
    # Short angled return comes in from the left as the toy crests.
    a=np.array([-4.86,-39.04,-4.35]);b=np.array([16.26,-35.47,-4.35])
    g.box((a+b)/2,[np.linalg.norm(b-a),.302,.226],'8cebf2',LED,.034,turn(.1675))
    g.box([-5.03,-23.65,-4.3],[.115,31.23,.354],'293846',GRAPHITE,.037)
    g.box([8.37,-7.686,-2.56],[27.47,.612,3.6],'342532',WOOD,.047)
    g.box([8.53,8.02,-.575],[27.85,32.05,.819],'544748',DECK,.077,steps=2)
    g.box([8.49,7.88,-1.03],[27.6,31.8,.15],'281f25',WOOD,.023)
    g.box([-.43,-9.45,-2.56],[6.53,3.04,3.84],'493644',DECK,.064)


def keyboard(g):
    # Six rows of double-shot keys. Common local mesh, staggered bottoms and
    # independent translucent stems. The long edge is parallel with the rails.
    count=27;step=.547
    center=np.array([4.086,1.73,0.]);length=step*count+.32;wide=step*6+.34
    g.box(center,[wide,length,.285],'151320',GRAPHITE,.064,steps=3)
    g.box(center+Z*.082,[wide+.006,length+.008,.027],'7a438a',STRIP,.01)
    g.box(center+Z*.148,[wide-.049,length-.04,.117],'221f31',STEEL,.03,steps=2,metal=.42)
    g.box(center+Z*.201,[wide-.19,length-.221,.025],'15354c',GRAPHITE,.006)
    ledge=np.array([4.815,-8.58,-.697]);tilt=turn(-.087)@pitch(.109)
    g.box(ledge,[3.00,5.69,.319],'211d26',GRAPHITE,.066,tilt,.13,3)
    g.box(ledge+tilt@[0,0,.007],[3.014,5.699,.037],'873d83',STRIP,.011,tilt)
    g.box(ledge+tilt@[-1.495,0,.114],[.03,5.55,.029],'58dcec',LED,.01,tilt)
    g.box(ledge+tilt@[0,0,-.273],[3.22,5.81,.244],'241d21',GRAPHITE,.055,tilt)
    # One solid tapered support under the black wrist extension and main tray.
    g.box([4.69,-6.47,-2.209],[5.07,1.422,3.985],'261c27',WOOD,.083,steps=3)
    for dx in (-1.44,1.44):
        for dy in (-2.43,2.43):
            end=ledge+tilt@[dx,dy,-.25]
            if dy>0:
                # Short brackets fasten to the front edge of the upper shelf.
                g.box(end+[0,.19,-.116],[.20,.52,.24],'342337',GRAPHITE,.026)
            else:
                g.cylinder([end[0],end[1],-4.0],end,.112,'342337',GRAPHITE,14)
    for i in range(6):
        h=.243+.046*i
        cap=Form()
        # Molded key, thin light well and a dished upper touch surface. The LED
        # is an individual insert, deliberately not one full-bright plane.
        cap.box([0.,0.,h*.132],[.375,.392,h*.25],'54f6f0',LED,.008)
        theta=np.linspace(0.,2*pi,25)[None,:]
        xx=np.sign(np.cos(theta))*abs(np.cos(theta))**.345
        yy=np.sign(np.sin(theta))*abs(np.sin(theta))**.345
        r,z=np.array([(.211,.175),(.241,.22),(.236,.44),(.207,.91),(.201,1.03),
                      (.183,1.051),(.134,1.023),(.064,1.006),(.0001,1.)]).T[:,:,None]
        p=np.stack([r*xx+.015*z,r*yy,h*(z-.039*r*xx)],axis=2)
        n=unit(np.cross(np.gradient(p,axis=1),np.gradient(p,axis=0)))
        uv=np.stack([r*xx,r*yy,np.broadcast_to(z,p.shape[:2])],axis=2)
        cap.surface(p,n,'232434',KEY,uv)
        # Light cuts into translucent top inserts, not printed words or UI.
        cap.box([.103,.054,h*1.036],[.047,.106,.009],'9fd9ef',LABEL,.003)
        cap.box([.064,.025,h*1.039],[.056,.024,.009],'83ccd3',LABEL,.002)
        shape=cap.mesh()
        for j in range(count):
            spot=center+[(i-2.5)*step,(j-(count-1)*.5)*step+.038*(i%3),.212]
            g.put(shape,spot)
        # Lower macro pad on the sloping wrist ledge. It carries the first
        # blue spill down to the lower tabletop before the main keyboard.
        if i<5:
            for j in range(10):
                dx=(i-2)*step
                pt=np.array([dx,j*step-2.46+.044*(i%2),.162])
                g.put(shape,ledge+tilt@pt,tilt)
    # Cable return, a high monitor mount and its backing ribs, behind the
    # climbing bridge so the luminous return isn't hidden by the screen.
    g.box([8.73,3.25,-.052],[5.95,12.,.226],'242035',GRAPHITE,.078)
    g.oval([7.91,1.89,.385],[.99,2.03,.55],'272747',MONITOR,44,e=.82)
    g.pipe(bezier([[7.92,2.7,.16],[8.1,6.11,.22],[9.15,8.31,2.1],[10.27,9.18,3.04]]),.15,'373655',STEEL,16,.44)
    g.box([14.37,10.74,3.18],[.74,.83,6.61],'273757',MONITOR,.121,turn(.21),steps=4)
    # Edge of the display rises above the bridge instead of blanking out the
    # entire ribbon from below. A soft rounded return takes the blue light.
    g.box([15.1,6.6,11.39],[.94,10.3,6.22],'23212e',MONITOR,.14,turn(.021),steps=3)
    g.box([14.62,6.6,11.39],[.042,9.97,5.73],'40579a',MONITOR,.011,turn(.021))
    g.box([14.5,10.6,7.45],[.82,1.32,3.05],'1a203f',MONITOR,.103,turn(.19),.24,3)
    for i in range(12):
        pos=[14.53,1.74+i*.89,9.16]
        g.box(pos,[.105,.08,1.59],'435fa8',MONITOR,.016)
    g.pipe(bezier([[8.41,2.54,.2],[7.89,2.56,2.61],[10.4,2.84,3.11],[10.67,4.3,6.24]]),.129,'141526',MATTE,18)
    # A coiled glossy cord rising out of the key tray, to break up the skyline.
    g.pipe(bezier([[5.9,1.,.22],[5.9,1.9,1.66],[6.82,3.81,2.18],[7.31,4.4,.29],
                   [7.95,7.18,.27]]),.088,'30436b',MONITOR,22,.63)
    # Table clamp and the two arms of a monitor stand. The swivel on this
    # side of the plate is the scale cue between the toy and the house keys.
    anchor=np.array([7.57,-4.69,.06]);pivot=anchor+Z*2.634
    g.box(anchor,[1.94,1.72,.214],'23233b',MONITOR,.093,turn(.13),.41,3)
    g.cylinder(anchor,pivot,.211,'191a27',STEEL,32,.63)
    points=[pivot,np.array([6.39,-1.59,1.82]),np.array([10.05,1.39,5.32]),np.array([14.62,4.18,8.79])]
    for j,(a,b) in enumerate(zip(points[:-1],points[1:])):
        joint=align(b-a,Z)
        g.box((a+b)*.5,[.51,.526,np.linalg.norm(b-a)],'171628',MONITOR,.094,joint,.59,4)
        g.box((a+b)*.5+.246*joint[:,0],[.05,.398,np.linalg.norm(b-a)*.86],'38374d',MONITOR,.012,joint,.3)
        g.oval(a,[.43,.418,.432],'1f203a',MONITOR,34,metal=.65)
        g.cylinder(a-.45*X,a-.38*X,.201,'3d4873',STEEL,32,.77)
    g.pipe(bezier([[7.6,-4.72,.4],[7.51,-5.253,2.33],[7.93,-4.4,4.29],
                   [6.44,-3.12,2.57],[5.92,-2.12,1.89],points[1]],50),.088,'202137',GRIP,17)
    g.pipe(bezier([points[1],[6.02,-.246,2.02],[6.31,1.44,3.22],
                   [7.74,1.83,2.37],[8.24,1.45,.31]],48),.147,'263972',MONITOR,28,.64)


def studio():
    g=Form();room(g)
    # Pull the upper half of the desk toward the inside lane. Keep all objects
    # proportional, moving them as one around the bulb's line of action.
    furniture=Form();dresser(furniture)
    g.put(furniture,at=SHIFT,matrix=SCALE)
    cushion=Form();chaise(cushion)
    g.put(cushion,at=[.03,-2.56,-.71],matrix=np.diag([.855,1.142,.86]))
    tabletop(g)
    keys=Form();keyboard(keys)
    g.put(keys,at=[.177,.07,-.007],matrix=np.diag([.958,1.11,1.112]))
    return g
