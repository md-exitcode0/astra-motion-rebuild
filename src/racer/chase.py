"""Camera, axle and course timing for the Desk Run shot.

Right-handed decimetres. X right, Y toward the checker, Z up. The car is about
80 mm nose to wing. Distances are signed from the gantry, increasing forward.
All motion is evaluated at the source frame (230..339), including subframes.
"""
from math import pi, atan, tan, sin, cos, radians
import numpy as np
from parts import unit

X, Y, Z = np.eye(3)
F = 258.                 # pixels in a 576 x 324 view
HORIZON = 112.
# The finish uprights stay remarkably vertical. A short shifted lens rather
# than a steep look-down preserves both the low vanishing point and the posts.
TILT = .043
CAMERA_HEIGHT = 1.018
CHASE = 1.227
LINE = 1.207


def ease(t, a, b):
    u = np.clip((t-a)/(b-a), 0., 1.)
    return u*u*(3.-2.*u)


def key(t, keys):
    # Non-overshooting Hermite. Small crossing changes on a vehicle read as
    # unintended fishtailing if collinear spans aren't held exactly.
    a, b = np.array(keys, float).T
    v = np.diff(b) / np.diff(a)
    slopes = np.r_[v[0], (v[1:]+v[:-1])*.5, v[-1]]
    slopes[1:-1][v[1:]*v[:-1] <= 0.] = 0.
    i = np.clip(a.searchsorted(t)-1, 0, len(a)-2)
    d = a[i+1]-a[i]
    u = np.clip((t-a[i])/d, 0., 1.)
    return (b[i]+(b[i+1]-b[i])*(3-2*u)*u*u +
            d*u*(1-u)*(slopes[i]*(1-u)-slopes[i+1]*u))


# Speed authored as distance per frame. Two accelerations lead into the
# chequers. The rear of the transfer gate passes the camera after the car.
RUN = [(220,-40.5),(239,-33.73),(248,-30.64),(258,-27.1),
       (265,-24.63),(273,-21.55),(281,-18.42),(291,-14.29),
       (296,-11.94),(301,-9.01),(306,-5.97),(310,-3.45),
       (312,-2.32),(313,-1.68),(314,-1.18),(315,-.63),
       (316,.036),(317,.70),(320,2.05),(328,5.25),(342,10.85)]


def distance(frame):
    return key(frame, RUN)


def bearing(s):
    # Degrees from +Y to +X. A tightening S entry, two apexes, late exit.
    return np.radians(key(s, [(-51,-124),(-33.7,-120),(-31.67,-115.5),(-30.3,-110),
                              (-28.5,-99),(-26.75,-86.9),(-25.35,-81.9),(-24.26,-77.6),
                              (-23.11,-61.),(-21.94,-43.),(-20.78,-32.),(-19.22,-22.8),
                              (-16.8,-13.6),(-14.29,-6.2),(-11.94,-2.3),(-9.61,-.6),
                              (-7.81,0),(8.7,0),(11.,9.),(14.,35.),(18.,76.),
                              (22.5,93.),(33,96.),(46,109.)]))


def height(s):
    # Carry the car *up* to the keyboard, not down from it. The tiny initial
    # dip moves the shelf horizon down as the graphic lifts into the frame.
    return key(s, [(-51,-2.24),(-35.8,-2.24),(-33.73,-2.33),(-31.67,-2.50),
                   (-30.29,-2.57),(-28.88,-2.595),(-27.1,-2.52),(-25.35,-2.35),
                   (-23.88,-2.15),(-22.33,-1.91),(-20.78,-1.61),(-19.22,-1.28),
                   (-17.21,-.906),(-14.29,-.496),(-11.94,-.26),(-9.01,-.08),
                   (-6.59,-.017),(-3.45,0.),(9.1,0.),(13.,.31),(17.,1.21),
                   (21.,2.53),(26.,5.34),(31.,7.19),(36.,7.68),(46.,7.87)])


# Integrate the course once at submillimetre precision; no frame-to-frame state.
LENGTHS = np.arange(-4800, 4401, dtype=float)*.01
HEAD = bearing(LENGTHS-.005)
PLAN = np.cumsum(np.array([np.sin(HEAD),np.cos(HEAD)]).T, axis=0)*.01
PLAN -= PLAN[4800].copy()


def axis(s):
    return np.stack((np.interp(s,LENGTHS,PLAN[:,0]),np.interp(s,LENGTHS,PLAN[:,1]),height(s)), axis=-1)


def side(phi):
    return np.stack((np.cos(phi),-np.sin(phi),np.zeros_like(phi)),axis=-1)


def road(s, x=0., z=0.):
    # Slightly raised outer radius on the first, downhill side of the bend.
    s,x,z = np.broadcast_arrays(s,x,z)
    camber = -.018*ease(s,-28,-23)*(1.-ease(s,-19,-15))
    return axis(s) + side(bearing(s))*x[...,None] + Z*(z+camber*x)[...,None]


def vehicle(f):
    s = distance(f)
    line = key(f, [(224,-.1),(241,-.30),(249,-.53),(255,-.105),(261,.324),
                   (265,.122),(272,-.52),(276,-.287),(282,.363),(288,.613),
                   (293,.50),(300,.248),(307,.245),(328,.26),(341,.13)])
    yaw = key(f,[(220,0),(242,3.5),(249,6.45),(254,7.9),(260,5.86),(263,7.27),
                 (265,7.91),(267,6.56),(269,6.03),(271,7.44),(273,9.32),(275,10.45),
                 (282,7),(287,4),(295,2.7),(300,.65),(303,0),(334,0),(342,3)])
    phi = bearing(s)
    # Rear steps to camera right under power. Keep the lean and yaw distinct:
    # the driver's eye line catches up first and the tail follows it back.
    slip = radians(key(f,[(225,0),(241,-3),(249,-8),(254,-10.5),(260,-13.3),
                        (264,-14.4),(268,-17.8),(271,-17.45),(275,-4.6),(279,.4),
                        (284,1.6),(289,2.95),(295,.6),(301,0),(334,0),(342,-3.)]))
    # Drift within the actual tilted deck plane. Rotating just the horizontal
    # azimuth leaves the outside axle hanging above a rising bank.
    fw = unit(road(s+.34,line)-road(s-.34,line))
    grade = atan(fw[2]/max(1e-5,np.linalg.norm(fw[:2])))
    across = unit(road(s,1.)-road(s,-1.))
    up = unit(np.cross(across,fw))
    tangent = np.cross(up,across)
    a = slip - radians(yaw)
    right = across*cos(a)-tangent*sin(a)
    forward = across*sin(a)+tangent*cos(a)
    lean = radians(1.05*ease(f,243,256)*(1-ease(f,272,280))+.17*sin(.28*f))
    body = np.array([right*cos(lean)+up*sin(lean),forward,up*cos(lean)-right*sin(lean)]).T
    center = road(s,line)
    return s, center, body, float(phi-radians(yaw)), grade


def camera(f):
    s, center, body, azimuth, grade = vehicle(f)
    sway = key(f,[(220,0),(239,6),(249,14.),(256,20.4),(263,19.7),(270,19.5),
                  (275,16.3),(281,13.2),(289,9.4),(294,5.5),(299,0),(338,0),(342,2)])
    right = side(azimuth)
    approach = np.cross(Z,right)*cos(grade)+Z*sin(grade)
    normal = np.cross(right,approach)
    # Damped spring in the toy's chase mount, seeded by frame count.
    heave = (.0092*sin(2.14*(f-300)+1.2) + .0045*sin(.398*f-.51) + .0018*sin(.138*f))
    heave -= .0082*ease(f,236,250)*(1.-ease(f,272,282))
    bank = radians(key(f,[(225,1.),(244,2.35),(254,3.25),(262,5.1),(266,4.9),
                          (271,1.85),(276,.85),(282,1.35),(287,2.15),(294,.83),(300,0),(343,0)]))
    c = center - CHASE*approach + (CAMERA_HEIGHT+heave)*normal - right*(sway*.00482+.597*bank)
    direction = approach*cos(TILT) - normal*sin(TILT)
    up = np.cross(right,direction)
    axes = np.stack([right*cos(bank)+up*sin(bank),up*cos(bank)-right*sin(bank),direction])
    return c, axes, F, HORIZON+F*tan(TILT)


def project(view, point):
    eye, basis, focal = view[:3]
    cy = view[3] if len(view)>3 else 162.
    p = (np.asarray(point) - eye) @ basis.T
    return p[...,:2] * np.array([focal,-focal])/np.maximum(p[...,2:],1.e-6)+[288,cy]


def view_matrix(view):
    eye, basis, focal = view[:3]
    cy = view[3] if len(view)>3 else 162.
    # OpenGL clip coordinates: positive forward transformed to +w.
    near,far=.022,160.
    extrinsic=np.eye(4);extrinsic[:3,:3]=basis;extrinsic[:3,3]=-basis@eye
    intrinsic=np.array([[focal/288.,0,0,0],[0,focal/162.,1.-cy/162.,0],
                        [0,0,(far+near)/(far-near),-2*far*near/(far-near)],
                        [0,0,1,0]])
    return intrinsic @ extrinsic
