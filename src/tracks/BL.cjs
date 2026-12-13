// BL | Custom URLs and publication. Keep the last browser zoom running over the cut.
const {W,H,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,projectPoint,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art,energy}=require('../lib/paint.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
function link(c,x,y,size=112){icon(c,'link',x,y,size,'#fff',-PI/4,size*.0072)}
function chain(c,f){
  const g=K(f,0,.836,9,.907,18,.967,30,1,40,1.005,46,1.03);
  if(f<=38){
    wave(c,'Introducing',320,154+45*g,76.7*g,400*g,K(f,0,.225,5,.291,9,.425,15,.706,22,1),{tint:'#c2d035',face:'GS450',blur:4.3,overlap:7,a:U(f,44,36),fade:.78});
    const shade=U(f,34,39);if(shade>0)fill(c,linear(c,108,0,530,0,[0,hexAlpha('#000',shade)],[.24,'#0000'],[.74,'#0000'],[1,hexAlpha('#000',shade)]));
  }else if(f<48){
    wave(c,'Introducing',320,199,76.8,402,1,{a:U(f,43,38),blur:4});
    const p=ease(f,38,48);
    for(let i=0;i<2;i++)xf(c,i?454:157,i?179-23*p:180+25*p,1,()=>title(c,'n',0,20,79,46,'#fff',{face:'GS450',a:U(f,49,46)}),i?-.69*p:2.58*p);
  }
  if(f>=47&&f<77){
    let sx=K(f,47,157,57,158,61,215,67,222,68,232,69,268,72,294,76,305),sy=K(f,47,204,49,227,53,263,57,272,67,278,68,271,69,228,72,204,76,195);
    let ex=K(f,47,453,57,454,61,423,67,422,68,398,69,346,72,338,76,335),ey=K(f,47,156,49,130,53,93,57,83,67,77,68,94,69,154,72,160,76,165);
    const r=K(f,46,-1.55,49,-1.16,56,-.94,66,-.70,72,-.77,76,-PI/4);
    alpha(c,U(f,47,49),()=>icon(c,'link1',320,179,95,'#fff',r,.93));
    alpha(c,U(f,46,48),()=>{icon(c,'link0',sx+14,sy-14,94,'#fff',L(-.43,-PI/4,ease(f,47,56)),.61);icon(c,'link2',ex-14,ey+14,94,'#fff',L(-1.17,-PI/4,ease(f,47,56)),.61)});
    if(f>60)glow(c,246,207,92,24,'#d3a531',U(f,60,72)*.09,-.26);
  }
  if(f>=75&&f<143){
    let k=K(f,73,.982,87,.985,99,1,108,.995,115,.98,122,.922,126,.793,130,.673,134,.485,138,.419,143,.35);
    camera(c,320,180,k,()=>{
      const x=K(f,75,320,80,325,90,350,99,357,108,361,120,362);
      if(f>=77)link(c,x,179,91.7);
      const shift=K(f,75,-52,83,-32,92,-11,99,-4,109,0);
      if(f>=78)wave(c,'custom',46+shift,209,80,267,U(f,77,93),{face:'GS450',tint:'#b3df3f',blur:4.8,overlap:4,align:'left',flip:f<93});
      wave(c,'URLs',411+shift*.55,209,80,180,U(f,84,108),{face:'GS450',tint:'#b3df3f',blur:4.8,overlap:4,align:'left'});
    });
    if(f>129)fill(c,hexAlpha('#000',U(f,129,140)));
  }
  if(f>=133&&f<222){
    const split=K(f,132,694,133,566,134,470,135,386,137,263,140,120,143,52,146,29,150,13,155,0);
    const sz=K(f,132,650,135,420,137,296,140,208,143,153,146,132,150,118,155,108,163,88,168,82,171,75,175,58,179,43,185,38,193,35,211,35);
    let x=K(f,134,320,157,320,163,319,168,309,171,290,175,237,179,188,185,171,193,164,203,152,209,134,216,97);
    let gate=K(f,132,0,133,.49,134,.77,135,.91,138,1)*U(f,215,209);if(f>149&&f<201)wave(c,'in',x-sz*1.64,175+sz*.37,sz*1.09,sz,U(f,150,165),{align:'center',tint:'#c8d94e',face:'GS450',a:U(f,200,192)});
    alpha(c,gate,()=>studio(c,x,K(f,150,181,171,180,191,174,209,172),sz,.98,split,-.075*U(f,148,135)));
    if(f>=169)wave(c,'Google AI Studio',x+sz*.85-4.2*max(0,f-211),193,46,329,min(U(f,170,188),U(f,221,212)),{tint:f>210?'#b4b8bd':'#c6d570',face:'GS450',align:'left',flip:f>210,overlap:7,a:U(f,222,214)});
  }
}
const {drawer}=require('./drawer.cjs');
const {vanity,deployment,launched}=require('./address.cjs');
module.exports=function BL(c,f){
  if(f<222)chain(c,f);
  if(f<211)return;
  if(f<437)return drawer(c,f);
  if(f<627)return vanity(c,f);
  if(f<777)return deployment(c,f);
  return launched(c,f);
};
module.exports.link=link;
