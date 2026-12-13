// Motion source: Google/MarkKnd 00:00.4–04.2 and 14.7–21.9. One deformed
// bundle of meridians. At low amplitude the rear ribs float up through the throat.
const {W,H,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,projectPoint,particles,alpha,xf,plate,rect,clip,fill,dot,line,linear,grad,glow,energy}=require('./paint.cjs');
const {sin,cos,exp,abs,sqrt,max,min,PI}=Math;
function ripple(c,f){
  const head=K(f,12,396,17,309,21,243,24,217,30,201,34,183,38,95);
  let radius=K(f,15,119,21,138,27,154,31,177,37,330);let cx=K(f,16,329,25,314,33,309,38,315);
  glow(c,cx,head+110,1.37*radius,194,'#0476ff',.6);
  for(let j=-9;j<=9;j++){
    let az=j*.166+f*.010,ofs=sin(az);
    for(let i=0;i<16;i++){
      let el=(i-2)*.137+.29+f*.029,xx=cx+radius*ofs*(1+.08*cos(el)), yy=head+222*(1-cos(az))+(1-sin(el))*207+24*ofs;
      if(yy>383)continue;
      let v=1-abs(ofs)*.57;
      dot(c,xx+11*cos(el),yy,(4.2+3.7*sin(el))*v,hexAlpha(blend('#3477f8','#67e2ff',.45+.45*sin(el*2+az)),v*(.66-.25*cos(el))));
    }
  }
}
// Folded meridian cage. A shallow shadow passes under the front ribs;
// it isn't an empty hole through a flat ring. The intro is independent.
function readingOrb(c,f,x,y,r,type){
  const e=.54*energy(f)+.3*energy(f-2)+.16*energy(f+1),t=f/30;
  const spin=t*.58+type*1.31,air=energy(f-1,4),bass=energy(f,1);
  const accent=K(f,450,0,456,1,461,.39,465,0,511,0,521,.81,527,0,538,0,545,.74,553,.12,580,0,591,1,595,.44,602,0,633,0,643,.92,651,0);
  const pressure=.38*e+.62*accent,lean=.10+.054*cos(.07*f+type);
  const steps=33,slices=46; // denser vertically so glints can join along the ribs
  xf(c,x,y,1,()=>{
    for(let rear of [true,false]){
      for(let j=0;j<slices;j++){
        const a=TAU*j/slices+spin;
        if((cos(a)<0)!==rear)continue;
        for(let n=0;n<=steps;n++){
          const v=2*n/steps-1,lat=1.36*v,band=cos(lat);
          // Vary spacing along each rib, then lift the two shoulders.
          const twist=a+.12*sin(3*lat+spin)+.09*v+.044*air*sin(4*a+v*5+t*6);
          const fold=cos(2*a+lat*3.2+1.57+.32*sin(.145*f));
          const beta=lat+.079*band*sin(2.4*lat+2*a+t*5.3)+.063*pressure*sin(3*a+4*lat+t*6);
          const ripple=.019*air+.079*pressure;
          const radius=cos(beta)*(1+.026*fold+ripple*cos(5*a-.21*f+2*lat));
          const arch=.056+.128*pressure+.033*bass;
          const h=sin(beta)*(.93+arch*sin(a*3+t*2.4)*sin(PI*abs(v)))+.096*fold*band+.049*pressure*sin(4*a-.14*f)*band;
          const pos=projectPoint({x:sin(twist)*radius,y:h,z:cos(twist)*radius,s:1,j:.22,ph:a+v},0,0,r,.047*sin(t*3),lean,t*1000);
          const u=pos.x/r,up=-pos.y/r,face=pos.z;
          const rim=ease(abs(u),.36,.79),ridge=.438-.122*sin(4*u+1.13+.55*sin(t*3))+.11*fold+.1*pressure*cos(4*a+lat+t*8.1);
          const lip=ease(up,ridge-.21,ridge+.08)*U(up,1.057,.65);
          const side=rim*ease(up,-.61,-.04)*U(abs(u),1.082,.82);
          const shine=max(side,lip)*(.92+.15*fold+.28*pressure);
          const feather=U(up,1.09,.91)*U(up,-1.08,-.90);
          const shade=.5+.5*sin(2*a+1.5*lat+.094*f);
          const shadeEdge=ease(Math.hypot(u-.045*cos(spin),(up+.07+.08*fold)*1.49),.21,.59);
          const intensity=C(.088+.137*shade+.86*shine)*(.23+.77*shadeEdge);
          const weight=rear?.112:.39+.61*ease(face,-.06,.33);
          const size=r/50*((rear?.44:.658)+.169*shade+.147*e+shine*(.668+.459*pressure));
          dot(c,pos.x,pos.y,size,hexAlpha('#fbfcff',C(intensity*weight*feather)));
        }
      }
    }
  },.065*sin(spin));
}
function orb(c,f,x,y,r,mono=false,type=0){
  if(mono)return readingOrb(c,f,x,y,r,type);
  const time=f/30,level=energy(f)*.62+energy(f-2)*.38,delta=level*(mono?.94:.84),spin=.023*f+type*2.04;
  const colors=mono?['#fff','#eff3f8','#a1a8b1']:[tint(f,51,'#1c68ff',78,'#1b92ff',93,'#08d987',115,'#deea26'),tint(f,55,'#04dce5',84,'#0fe889',107,'#dfff03',123,'#e0ed05'),tint(f,62,'#06c39e',78,'#08df9e',87,'#53ff35',111,'#74df01')];
  const k=mono?1:K(f,43,1.6,49,1.12,55,1,90,1,119,1.05,131,1.5);
  xf(c,x,y,k,()=>{
    if(!mono){glow(c,0,0,r*1.74,r*1.7,colors[0],.12);glow(c,0,.45*r,r*1.45,r*.99,colors[2],.16)}
    const columns=mono?53:42,rows=mono?19:16,twist=.074*sin(.044*f+type),tilt=.065*cos(.042*f+type)+.073;
    const step=TAU/columns;
    for(let j=0;j<columns;j++){
      const a=j*step+spin;let front=cos(a);let amp=.37+.13*delta+.073*sin(.17*f+3*a+type)+.051*sin(.141*f-2*a);
      let wave=.32*front+.14*cos(2*a+spin)+.067*cos(a*3+1.3*time);
      let open=.012+.025*delta+.01*sin(time*5);
      for(let i=0;i<=rows;i++){
        const p=i/rows,u=2*p-1,az=a+twist*u+.08*sin(spin*4+2*u+3*a);
        const slant=.17*sin(2.2*a+3.8*time+u)*delta;
        let v=(u*amp+wave+slant)*.96;
        const rad=(1-.245*abs(u)**2.1)*(1+.041*cos(3*a+2*spin)*delta)+open*(.25+.67*abs(u));
        let rxy=rad*(1+.021*cos(8*a-6*u+.16*f)*level);
        let px=sin(az)*rxy,pz=cos(az)*rxy,py=v;
        const q=projectPoint({x:px,y:py,z:pz,s:.0175*r,j:.74,ph:a+u},0,0,r,0,tilt,1000*time);
        const amount=C(.12+.92*(q.z*.5+.5))*(.86+.14*cos(u*2.8))*(.91+.09*sin(a*4+u+spin));
        const light=mono?blend('#989898','#ffffff',.4+.6*amount):p<.45?blend(colors[2],colors[1],p/.45):blend(colors[1],colors[0],(p-.45)/.55);
        const size=r*(.018+.013*(.5+front*.5))*(.78+.22*cos(u*1.88))*(mono?.91:.98);
        const streak=(.5+.5*cos(a*7.8+spin))**3*level*r*.09;
        rect(c,q.x-size,q.y-size-streak/2,size*2,2*size+streak,hexAlpha(light,amount),size);
      }
    }
  });
}
module.exports={orb,ripple};
