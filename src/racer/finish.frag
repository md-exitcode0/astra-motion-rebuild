#version 330
// Paint is stored with the mesh in sRGB. The area lights, metal reflections,
// edge spill and key occlusion are evaluated in the moving shot, not a picture.
in vec3 P, N, base, uv;
flat in int tag;
flat in float spec, isCar;
uniform vec3 eye, bulb, car;
uniform mat3 axes;
uniform float station, proof;
out vec4 fragment;

float sat(float x){return clamp(x,0.,1.);}
float sq(float x){return x*x;}
float gauss(float x){return exp(-x*x);}
float band(float x, float a, float b, float feather){return smoothstep(a-feather,a+feather,x)*(1.-smoothstep(b-feather,b+feather,x));}
float hash(vec2 p){vec3 r=fract(p.xyx*vec3(.1031,.103,.0973));r+=dot(r,r.yzx+33.33);return fract((r.x+r.y)*r.z);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}
float periodic(float x){float w=min(.49,max(.001,fwidth(x)));float g=abs(fract(.5*x)*2.-1.);return smoothstep(.5-w*.52,.5+w*.52,g);}
float checker(vec2 p){float a=periodic(p.x),b=periodic(p.y);return a+b-2.*a*b;}
vec3 footprint(vec3 c){
    vec3 delta=(P-car)*axes;
    vec2 q=abs(delta.xy)-vec2(.208,.253);
    float oc=clamp(.22+.7*smoothstep(-.09,.13,length(max(q,vec2(0)))+min(max(q.x,q.y),0.)),.19,1.);
    float wheel=1.-.59*gauss((abs(delta.x)-.277)/.055)*gauss((abs(delta.y+.054)-.227)/.092);
    return c*mix(vec3(1),vec3(oc*wheel),1.-smoothstep(.48,.65,length(delta.xy)));
}

vec3 racer(vec3 n,vec3 v,vec3 k){
    vec3 d=(P-car)*axes;
    vec3 r=reflect(-v,n);
    float bright=mix(.80,.929,smoothstep(-17.,-9.,station))-.051*smoothstep(.2,4.,station);
    bright+=.018*gauss((station+1.9)*.29);
    vec3 sk=normalize(vec3(.82,-.42,.94));
    vec3 streak=normalize(vec3(-.07,.83,.54));
    if(proof>.5)bright=1.;
    float a=sat(.44+.5*n.z+.24*dot(n,k));
    float fres=pow(1.-sat(dot(n,v)),4.);
    vec3 tint=vec3(1.,.942,.911);
    vec3 color=base;
    if(tag==15){
        float ink=abs(uv.x+.018*uv.y);
        float w=max(.004,fwidth(ink)*.56);
        color=mix(vec3(.72,.034,.101),vec3(.98,.91,.819),smoothstep(.208-w,.208+w,ink));
        color*=mix(vec3(.82,.85,.93),vec3(1.,.969,.932),sat(.5+.7*dot(n,k)));
        a=.428+.369*dot(n,k)+.116*n.z+.08*bright;
        color*=.86+.14*smoothstep(-.45,.4,uv.z);
    }
    if(tag==5){
        float decal=-uv.x+.19*uv.z+.08*uv.y;
        float w=max(.016,.44*fwidth(decal));
        color=mix(color,vec3(.85,.62,.145),band(decal,.31,.59,w));
        color=mix(color,vec3(.88,.844,.775),band(decal,.59,1.42,w));
        a=.52+.19*max(0.,n.z)+.18*dot(n,k)+.08*dot(n,-axes[1]);
    }
    float metal=spec;
    float matte=tag==11||tag==12?1.:0.;
    float gloss=tag==15?.83:(tag==5||tag==2||tag==9?.95:metal);
    float oc=1.-.28*gauss((d.y+.17)*6.)*gauss(d.x*8.)*(1.-smoothstep(.12,.31,d.z));
    oc*=.44+.56*smoothstep(.047,.256,d.z);
    vec3 paint=color*max(.21,a)*mix(tint,vec3(1),.48)*oc;
    float bar=gauss((r.z-.77)*8.3)*gauss((r.x-.25)*1.5);
    float gleam=pow(sat(dot(n,normalize(k+v))),45.);
    float stripe=gauss((r.x+.65)*12.)*smoothstep(-.48,.8,r.z);
    float sky=.56+.44*r.z;
    vec3 highlight=vec3(1.,.95,.87)*(gleam*.24+bar*.22)+vec3(.66,.79,1.)*(stripe*.13+fres*.075);
    highlight+=vec3(.62,.30,1.)*.17*gauss((r.z+.21)*6.)*smoothstep(.35,1.,abs(r.x));
    paint+=highlight*(gloss+.11)*(1.-matte*.94);
    if(tag==15){
        // Cool enamel on the back of the helmet. The amber key on the right
        // shoulder only catches the shell as the car comes up over the ledge.
        float swing=smoothstep(-19.,-9.,station);
        float sideKey=smoothstep(-.08,.62,uv.x)*swing;
        float red=1.-smoothstep(.19,.223,abs(uv.x+.018*uv.y));
        float catchLight=pow(sat(dot(n,normalize(v+sk))),32.);
        vec3 neutral=vec3(.525,.517,.531)*(.87+.20*sat(uv.z+.2))+.08*fres;
        vec3 white=mix(neutral,vec3(.886,.774,.641)*(.66+.34*sat(.56+dot(n,k))),sideKey);
        white+=.084*swing+vec3(.133,.124,.129)*pow(sat(dot(n,normalize(v+sk))),13.);
        vec3 stripeInk=vec3(.554,.005,.088)+vec3(.145,.014,.018)*swing;
        vec3 enamel=mix(white,stripeInk,red);
        vec3 sheen=vec3(.24,.225,.193)*catchLight+vec3(.115,.127,.158)*pow(bar,1.36)*(.18+fres);
        paint=mix(paint,.95*enamel/bright,.83)+sheen*(1.-.6*red);
        paint*=.68+.32*smoothstep(-.77,-.14,uv.z);
    }
    if(tag==5){
        float glossline=pow(sat(dot(r,normalize(vec3(.13,.4,.69)))),18.);
        paint=paint*.922+vec3(.107,.006,.042)*(.2+sat(uv.x))+
              vec3(.225,.185,.228)*glossline*abs(uv.x);
        paint*=1.-.17*gauss((d.y+.249)*23.);
    }
    if(tag==3){paint*=.48;paint+=color*(.22*sky+.61*bar+.48*stripe+.23*gleam+.16*fres);}
    if(tag==23)paint=base*(.58+.3*sky)+.13*bar+.026*fres;
    if(tag==9)paint+=.24*vec3(.5,.69,1.)*bar;
    // The shot sits under the host's smoked-glass edge. A low white bounce
    // card catches the cowling and wing from below, without lifting the tyres.
    float lip=1.-smoothstep(.29,.44,d.z);
    vec3 kicker=vec3(.055,.044,.051)*lip*sat(.4+.6*sky);
    if(tag==5||tag==2)paint=paint*vec3(1.19,1.088,1.07)+kicker;
    if(tag==15)paint*=1.094+.1*lip;
    if(tag==3||tag==23)paint=paint*1.21+kicker*.77;
    if(tag==18||tag==4)paint+=kicker*.61;
    return (paint*bright+vec3(.012,.009,.014))*mix(1.,1.01,proof);
}

vec3 surface(vec3 n,vec3 v,vec3 k){
    float up=sat(n.z),hot=sat(dot(n,k));
    vec3 b=base;
    if(tag==22 && proof>.5) return footprint(b*(.70+.22*gauss(length(P.xy)*1.4)));
    vec3 l=bulb-P;
    float fall=1./(1.+.077*dot(l,l));
    float bulb_cos=max(0.,dot(n,normalize(l)));
    float bulb_gain=fall*(.31+1.35*bulb_cos);
    float desk=smoothstep(-16.,-8.,P.y);
    float into_gate=smoothstep(-20.,-4.,P.y);
    float key_blue=exp(-abs(P.x-3.38)*.75)*band(P.y,-6.,10.4,2.15);
    float fres=pow(1.-sat(dot(n,v)),4.0);
    vec3 r=reflect(-v,n);
    vec3 warm=vec3(1.,.43,.08);
    vec3 ice=vec3(.05,.37,.84);
    float distanceEye=length(eye-P);
    float ridge=sat(.70+.28*n.z+.34*dot(n,k));
    if(tag==10){
        // A broad reflected amber field under a smaller, dimmer direct core.
        vec3 ell=l*vec3(.89,mix(.754,.93,smoothstep(-.12,.27,l.y)),.823);
        float amber=dot(ell,ell);
        float light=smoothstep(-36.64,-36.24,P.y)*(1.-smoothstep(-9.,4.,P.y));
        float openShade=.145+.855*smoothstep(-32.35,-28.4,station)*(1.-smoothstep(-24.7,-21.91,station));
        vec3 wall=mix(vec3(.116,.076,.074),vec3(.153,.123,.117),smoothstep(-19.,4.,P.y));
        wall+=vec3(1.145,.718,.208)*exp(-amber*.00644)*(.199+.801*openShade)*light;
        wall+=vec3(.478,.128,.078)*exp(-amber*.00215)*(.43+.57*openShade)*light;
        wall+=vec3(.093,.032,.018)*gauss((P.x+21.)*.129)*gauss((P.y+22.6)*.044)*light;
        wall+=vec3(.214,.142,.04)*gauss((P.y+31.)*.135)*gauss((station+32.7)*.36)*light;
        wall*=1.-.096*gauss((P.z+1.)*.135)*smoothstep(14.,25.,P.y);
        wall+=vec3(.132,.235,.535)*smoothstep(9.8,19.,P.x)*smoothstep(4.,18.,P.y);
        wall+=vec3(.048,.019,.013)*gauss((P.x+15.)*.087);
        wall+=.008*(noise(P.yz*2.+P.xz)-.53);
        return wall;
    }
    if(tag==19){
        float core=gauss((P.z-bulb.z)*1.75)*(.22+.78*sat(dot(v,n)));
        float wire=pow(1.-sat(dot(v,n)),6.);
        vec3 glass=mix(vec3(.94,.403,.071),vec3(.997,.728,.245),core);
        return glass+vec3(.29,.175,.089)*wire;
    }
    if(tag==24)return base;
    if(tag==20){
        vec3 reflected=mix(vec3(.93,.73,.87),vec3(.84,.85,1.),desk);
        vec3 truss=b*(.16+.49*up+.56*hot)*(vec3(.47,.42,.39)+vec3(.56,.64,.84)*desk);
        truss+=reflected*(.035+.28*gauss((r.z-.59)*5.)+.16*fres);
        truss*=mix(.54,1.,smoothstep(.04,.62,P.z));
        // Polished timing arch: entries into the beam and the forward-facing
        // brushed sections become much brighter on the approach.
        float window=gauss(P.y*2.8)*smoothstep(-.12,.14,P.z);
        float spot=smoothstep(-13.,-7.6,station)*(1.-smoothstep(-3.72,-1.53,station));
        vec3 rim=vec3(.98,.961,.954)*(.13+.75*spot)*(.26+.74*sat(.4+dot(n,normalize(vec3(-.17,-1.,.55)))*.6));
        truss*=mix(1.,.73+.27*spot,window);
        truss+=rim*window;
        if(P.y>9.||P.z<0.)truss*=.55;
        return truss;
    }
    if(tag==6||tag==7){
        float x=uv.x,along=uv.y;
        float baseLight=.54+.45*smoothstep(-17.,-9.,along);
        float far=.65+.31*smoothstep(.07,.5,up);
        float line=1.-smoothstep(.018,.030+fwidth(x)*.54,abs(abs(x)-1.207));
        float emission=.4+.6*smoothstep(-17.,-7.,along);
        float railFalloff=exp(-4.5*(1.47-abs(x)));
        float mark=periodic(along*1.96);
        float oblique=(1.-up)*.27;
        vec3 bowl=vec3(.055,.035,.068)*railFalloff;
        vec3 path=vec3(.106,.085,.092)*baseLight+vec3(.087,.066,.054)*gauss(x*2.6)*baseLight;
        path+=vec3(.042,.03,.026)*gauss((x-.1)*.77)+vec3(.037,.033,.082)*smoothstep(.27,1.21,x)*desk;
        path+=vec3(.038,.015,.009)*gauss((along+20.)*.32)*gauss((x+.05)*1.3);
        path+=vec3(.034,.026,.019)*gauss(along*.41);
        path+=vec3(.017,.094,.239)*key_blue;
        // Brushed board with two long highlights at grazing angle. Key reflections
        // are staggered as on the actual keyboard, not locked to the camera.
        float sweep=gauss((x+.34)*1.54);
        float gloss=gauss((r.z-.46)*6.)*(.48+.52*gauss(r.x*.99));
        float nearEdge=gauss((abs(x)-1.12)*6.65);
        path+=vec3(.037,.032,.026)*sweep+vec3(.031,.021,.035)*gloss;
        path+=vec3(.067,.035,.094)*nearEdge*emission*gloss;
        path+=vec3(.041,.106,.145)*key_blue*smoothstep(.28,1.1,x)*(.5+.5*cos(10.27*along));
        path+=bowl+(.015*(noise(P.xy*96.)-.5)+.008*(noise(P.xy*6.5)-.5))*gauss(distanceEye*.16);
        path*=.83+.133*gauss((x-.01)*2.1)-.196*gauss((abs(x)-.71)*6.);
        path+=vec3(.043,.027,.016)*gauss((along+30.)*.46)*gauss(x*1.83);
        // Warm centre, dark tyre paths and broken glancing streaks from the
        // elongated side lamps. No overlay: all reflections are in lane space.
        float keyBounce=band(along,-13.9,11.6,2.5)*smoothstep(.46,1.20,x);
        float lightStripe=.55+.29*cos(10.354*along)+.16*cos(20.71*along);
        path+=vec3(.028,.125,.181)*keyBounce*lightStripe*gloss;
        path+=vec3(.13,.037,.114)*nearEdge*(1.-desk)*(.53+.47*gloss);
        path+=vec3(.064,.044,.029)*gauss((x+.15)*2.41)*gauss((along+23.)*.135);
        path+=vec3(.022,.008,.006)*gauss((x+.28)*2.35)*desk;
        path*=1.-.225*gauss((abs(x)-.802)*4.2)-.069*gauss((x+.45)*4.7);
        // Soft pool left by the gate strobe on the painted grid. The checker
        // paint is part of the roadbed, and never moves separately from it.
        float f=checker(vec2((x+1.207)*12.5/2.414+.48,(along+.804)*6./1.484+.46));
        float lamp=gauss((along+.03)*.75)*gauss((station+1.61)*1.22);
        vec3 finishing=mix(vec3(.064,.058,.063),vec3(.811,.796,.781),f);
        finishing+=vec3(.915,.827,.712)*(.318*lamp+.078*gauss(x*1.06))*(1.-.62*f);
        float on_grid=band(along,-.804,.68,.015)*(1.-smoothstep(1.197,1.212,abs(x)));
        path=mix(path,finishing,on_grid);
        path=mix(path,vec3(.946,.932,.912)*(.76+.19*baseLight),line);
        if(tag==7){
            path=mix(vec3(.788,.073,.133),vec3(.809,.776,.74),mark);
            path*=mix(.76,.963,baseLight)-oblique;
            path+=vec3(.11,.021,.084)*gauss((abs(x)-1.527)*31.);
            path+=vec3(.044,.161,.224)*keyBounce*(.28+.72*gloss)*(.63+.37*lightStripe);
            path+=vec3(.147,.063,.192)*gauss((along+23.)*.23)*smoothstep(.2,1.25,x);
            path+=vec3(.122,.096,.074)*gauss((r.z-.26)*7.1)*gauss((along+1.)*.106);
        }
        return footprint(path*far);
    }
    if(tag==26){
        float f=checker(vec2(uv.x*16.+.5,uv.y*3.+.5));
        float flash=gauss(P.x*.63);
        float power=smoothstep(-12.45,-8.55,station);
        // Grazing specular across vinyl; it rolls off as the camera dips
        // underneath. Keep all three rows of ink readable on the near side.
        float glint=power*(1.-smoothstep(-4.53,-1.51,station));
        glint*=.59+.41*flash;
        vec3 ink=mix(vec3(.047,.043,.045),vec3(.914,.897,.88),f);
        float mid=.86+.14*smoothstep(-5.3,-2.31,station);
        ink*=mix(.402,.884,power)*mid*(1.-smoothstep(-1.89,-.43,station));
        return ink+glint*vec3(.41,.394,.384)*(1.-.57*f);
    }
    if(tag==21){
        if(P.x>2.06&&P.y<10.5&&P.y>-6.5&&P.z<.18&&P.z>-.1)return vec3(.389,.132,.523);
        float near=1.-smoothstep(3.,6.,distanceEye);
        float glint=gauss((uv.y+22.)*.23)*smoothstep(.23,1.2,uv.x);
        float outside=smoothstep(1.64,1.65,abs(uv.x));
        float pipe=gauss(uv.z*14.)*outside;
        float high=smoothstep(9.,15.,uv.y);
        float lower=gauss((uv.y+23.)*.196);
        vec3 outer=mix(vec3(.519,.129,.499),vec3(.977,.55,.943),pipe);
        outer+=vec3(.023,.296,.187)*high;
        float haze=.22+.57*gauss((uv.y+20.6)*.27)+.11*high;
        vec3 inner=b*mix(.53,.205,near)+vec3(.029,.0,.046)+vec3(.36,.184,.314)*glint;
        inner+=vec3(.262,.134,.237)*haze*(1.-.78*near);
        outer+=vec3(.186,.089,.149)*haze;
        vec3 bend=mix(inner,outer,outside)*(.93+.18*high+.14*lower);
        float bridge=high*outside;
        float skyWindow=smoothstep(-22.,-16.,station)*(1.-smoothstep(-10.,-2.,station));
        // The same raised light guide curves above the back of the keys. At
        // long distance it reads lilac; close to the line it flares white.
        return mix(bend,mix(vec3(.922,.55,.798),vec3(.921,.846,.921),1.-skyWindow),bridge*.77);
    }
    if(tag==8){
        if(P.z<-3.)return vec3(.554,.861,.913);
        float rise=smoothstep(-21.35,-14.,station);
        float rear=smoothstep(-9.,-5.5,P.y);
        return mix(vec3(.096,.85,.792),vec3(.083,.457,.942),smoothstep(-1.,8.,P.y))
            *(.45+.55*rise)*(.72+.28*rear);
    }
    if(tag==13||tag==28){
        float fade=gauss((P.y-1.25)*.16);
        float reveal=.37+.63*smoothstep(-20.32,-13.82,station);
        vec3 blue=mix(vec3(.063,.482,1.),vec3(.116,.962,.91),fade);
        if(tag==28)return (vec3(.31,.691,.78)+.163*blue)*reveal;
        float edge=1.-smoothstep(.226,.478,uv.z);
        float bevel=sat(1.-abs(dot(n,vec3(0.,0.,1.))));
        float specular=pow(sat(dot(n,normalize(v+vec3(-.52,-.52,.73)))),31.);
        vec3 body=b*(.31+.62*up+.21*hot)+blue*(.051*bevel+.641*edge*reveal);
        body+=vec3(.287,.222,.174)*specular+blue*.07*gauss((r.x+.23)*5.);
        body+=vec3(.026,.125,.246)*fres+vec3(.114,.087,.073)*up*fade;
        return body;
    }
    if(tag==25){
        vec3 shape=b*(.6+.23*up+.29*hot);
        shape+=vec3(.085,.262,.549)*(fres+gauss((r.x+.38)*8.)*.74);
        shape+=vec3(.045,.175,.322)*pow(sat(dot(n,normalize(v+k))),16.);
        if(P.y>20.){
            // Keep a mixed blue bounce in shadow instead of a visible cut
            // down the left edge of the display as the lens clears the keys.
            float edge=smoothstep(11.4,15.7,P.x);
            vec3 bounce=vec3(.213,.232,.344)+vec3(.113,.163,.315)*gauss((P.x-18.)*.145);
            shape=mix(vec3(.175,.147,.157),.42*shape+.76*bounce,edge);
        }else if(P.x>11.) shape=shape*1.11+vec3(.057,.09,.187);
        return shape;
    }
    if(tag==22||tag==27){
        float roll=tag==27?1.:0.;
        vec3 albedo=mix(vec3(.327,.297,.318),vec3(.239,.10,.417),roll);
        float under=1.-smoothstep(1.59,1.95,abs(P.x));
        float deskShadow=(1.-smoothstep(-2.7,-1.54,P.x))*.36;
        if(P.y>-14.)albedo*=1.-.51*under;
        float beam=gauss((P.y+22.15)*.66)*smoothstep(-2.8,2.9,P.x);
        float led=gauss((P.x+4.855)*1.58)+gauss((P.y+39.04-(P.x+4.86)*.169)*1.64);
        albedo+=vec3(.057,.036,.116)*gauss((abs(P.x)-1.86)*5.2);
        albedo+=vec3(.123,.037,.156)*beam*roll;
        albedo+=vec3(.065,.167,.27)*led*roll;
        albedo*=1.-.26*roll*(1.-led*.68);
        albedo+=.009*(noise(P.xy*46.)-.5);
        float nearKeys=smoothstep(1.92,2.27,P.x)*band(P.y,-6.48,10.28,.53);
        albedo*=1.-.74*nearKeys;
        albedo+=vec3(.031,.096,.163)*key_blue*gauss((P.x-2.086)*5.3);
        albedo+=vec3(.034,.021,.011)*(1.-roll)*gauss((P.x+4.15)*.95);
        return albedo*(.44+.56*up)+.16*ice*key_blue;
    }
    if(tag==12){
        float nap=.945+.086*noise(P.xy*17.+P.yz*6.5);
        float shadowTurn=smoothstep(-20.76,-15.34,P.y);
        float weave=.967+.066*noise(P.zy*31.);
        float fleck=gauss((P.z+.036)*.544);
        vec3 cool=vec3(.171,.15,.165)*(.77+.5*up+.64*hot)+vec3(.057,.049,.046)*fleck;
        vec3 honey=b*(.65+.25*up+.32*hot+.10*max(0.,n.x)+.05*fres)+warm*.47*bulb_gain;
        return mix(cool,honey,shadowTurn)*nap*weave;
    }
    if(tag==16){
        float grain=noise(P.yz*vec2(2.,15.))-.5;
        return (b*(.49+.39*ridge+grain*.041)+b*warm*bulb_gain*.41)*(.79+.21*up);
    }
    float glint=pow(max(0.,dot(n,normalize(normalize(l)+v))),16.);
    vec3 finish=b*(.27+.57*ridge+.43*bulb_gain*warm+.37*ice*key_blue);
    if(tag==3||tag==9)finish+=.13*fres+spec*(vec3(.097,.09,.131)*gauss((r.z-.7)*7.)+warm*glint*fall);
    return finish;
}

void main(){
    vec3 v=normalize(eye-P), n=normalize(N);
    if(dot(n,v)<-.001)n=-n;
    vec3 key=normalize(vec3(.71,-.45,1.));
    vec3 c=isCar>.5?racer(n,v,key):surface(n,v,key);
    // Alpha is an internal emitter mask only, resolved before the RGB encode.
    float light=0.;
    if(isCar>.5){
        light=.075*smoothstep(.51,.81,max(max(c.r,c.b),c.g));
    }else{
        light=(tag==21?.64:tag==19?.56:tag==8?.74:tag==28?.825:tag==24?.49:0.);
        if(tag==21)light*=mix(.21+.39*gauss((uv.y+22.)*.205),1.,smoothstep(1.64,1.65,abs(uv.x)));
        if(tag==26){
            light=.11+.51*gauss((station+6.67)/3.24);
            c*=.98-.067*gauss((station+4.52)*1.16);
        }
        if(tag==8 && P.y>-15.) light=.67;
        if(tag==13)light=.54*(1.-smoothstep(.23,.54,uv.z));
        if(tag==7)light=.079+.077*smoothstep(0.,1.15,uv.x);
        if(tag==6){
            float grid=band(uv.y,-.82,.70,.02);
            c*=mix(vec3(1.),vec3(.973,.963,.941),grid);
            light=grid*(.074+.178*gauss((station+1.46)*1.37))+.045;
        }
        if(tag==20)light=.04+.404*gauss(P.y*2.3)*gauss((station+5.85)*.27);
        if(tag==10)light=.096*smoothstep(.21,.8,c.r)*smoothstep(-34.4,-28.1,station);
        if(tag==21 && uv.y>9.){
            float blendHigh=smoothstep(9.,14.,uv.y);
            float glance=gauss((station+14.)*.167);
            c*=mix(vec3(1),vec3(.902,.867,.925)+.084*glance,blendHigh);
            light=mix(light,.295+.41*glance,blendHigh);
        }
        float range=length(eye-P);
        float rim=1.-smoothstep(.64,1.,abs(dot(n,v)));
        if(tag==20||tag==3) c+=.058*rim*smoothstep(.26,.87,c.r);
        c=mix(c,vec3(.247,.175,.197),.074*smoothstep(7.,28.,range));
        c*=1.-.075*smoothstep(7.,31.,range);
    }
    fragment=vec4(c,clamp(light,0.,1.));
}
