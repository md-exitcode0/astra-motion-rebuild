// TR | Workspace, Sheets, publish. MarkKnd f0–96: text wipe and springing lockup.
const {W,H,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,projectPoint,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art,energy}=require('../lib/paint.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
function lockup(c,f){
  if(f<36){
    const p=K(f,0,0,4,.105,7,.335,11,.553,15,.757,20,1,25,1,29,.735,32,.331,35,0);
    wave(c,'Everything new in',K(f,0,403,6,384,13,344,22,320,26,317,32,292),184,32.3,256,p,{tint:f>27?'#c5c9dc':'#819df0',face:'GS450',blur:f>24?3.3:1.7,overlap:f>25?10:16,flip:f>25,fade:f>25?.31:.66});
    return;
  }
  if(f<53){const size=K(f,36,89,39,60,43,42,48,36,52,35);
    plate(c,z=>studio(z,K(f,35,320,43,320,51,310,52,305),178,size,U(f,37,47)*.73),K(f,35,3.8,40,.7,44,0),ease(f,34,40));return;
  }
  const x=K(f,52,305,53,241,54,210,56,188,60,180,70,171,75,169,80,161,85,137,90,80,96,-65);
  const edge=K(f,52,331,53,392,54,430,56,461,60,477,67,486,75,487,79,483,85,456,88,429,92,355,97,228);
  const y=194;let tx=edge-289;
  if(f<90)alpha(c,U(f,90,87),()=>studio(c,x,178,35,.58));
  let left=Math.max(x+17,tx);clip(c,left,115,550,130,0,()=>wave(c,'Google AI Studio',tx,193,43.8,290,U(f,96,87),{face:'GS450',tint:'#a4b5db',align:'left',blur:2,overlap:6,flip:f>87,fade:.48}));
}
// The blue pearls tumble from depth into two arcs. The apps then take their place.
function constellation(c,f){
  if(f<=155){
    const k=K(f,103,2.35,108,1.94,112,1.62,118,1.07,125,1,136,1,142,1.15,148,1.49,155,2.03);
    const roll=K(f,103,.51,109,.25,114,-.095,121,-.49,135,-.375,146,-.31,155,-.13);
    const radY=K(f,104,49,112,32,116,41,121,56,128,74,138,97,151,115);
    const opacity=U(f,103,107)*U(f,155,146);
    alpha(c,opacity,()=>{
      for(let j=0;j<13;j++){
        let a=j*TAU/13-(f-125)*.055-.78;
        const x=k*192*cos(a),y=k*radY*sin(a),z=(.5+.5*sin(a));
        const dx=320+x*cos(roll)-y*sin(roll)+U(f,116,106)*96,dy=185+y*cos(roll)+x*sin(roll)*U(f,106,118);
        const size=(7.8+z*9.7)*min(1.23,k)*(1+(j===4||j===6?1.36:0)*exp(-((f-113)**2)/9));
        let distance=Math.hypot((dx-320)/157,(dy-180)/42);
        alpha(c,min(C((distance-.69)/.33)+.12,1)*max(U(f,110,117),U(f,118,123),z>.6?1:.77),()=>{
          glow(c,dx,dy,size*2.48,size*2.48,'#2f75ff',.51);c.save();c.filter=`blur(${.5+1.1*z+2*U(f,118,112)}px)`;dot(c,dx,dy,size,blend('#3a70df','#619dff',z));c.restore();
        });
      }
    });
    let zoom=K(f,113,1.17,118,1,130,.983,140,.875,146,.699,152,.485);
    title(c,'Connect',K(f,112,338,120,321,130,320,142,317,152,279),K(f,111,265,116,235,120,216,128,204,138,199,151,188),70*zoom,269*zoom,'#fff',{face:'GS450',a:U(f,111,117)*U(f,152,148)});
  }
  if(f>=150&&f<241){
    // Phase is the green Sheets page. Back items are lower-contrast, not
    // merely smaller copies. The lower arc comes towards the camera first.
    // The tilt of the orbit changes sign on the way through. Its perspective
    // vanishing point rides up behind the type while the front arc is cropped.
    const phase=K(f,154,4.65,162,3.96,166,3.66,171,3.48,180,3.257,190,2.989,201,2.718,209,2.485,218,2.05,221,1.77,224,1.331,228,.70,231,.042,240,-1.79);
    const radius=K(f,154,395,162,325,171,291,180,274,190,259,201,248,209,238,218,208,224,164,229,139,231,103,233,61,234,54,235,57,236,59,238,42,239,26,241,0);
    const spread=K(f,155,140,164,104,171,111,180,127,190,136,201,143,209,137,218,119,224,84,229,34,231,28,233,17,236,12,240,2);
    // The orbit rolls through edge-on and turns vertical before it closes.
    const bank=K(f,157,.27,162,.24,171,.036,180,-.074,190,-.04,201,.005,209,.052,218,.141,224,.205,229,.032,231,-.19,232,-.45,233,-.96,234,-1.91,235,-2.52,236,-2.76,238,-3.02,240,-3.14);
    const perspective=K(f,155,.3,171,.41,180,.44,190,.407,201,.386,218,.357,224,.367,230,.23,240,.05);
    const font=K(f,151,32,163,28,177,24.8,203,24.1,217,23.4,222,22,226,17,229,13.7,238,5);
    const arrival=K(f,152,0,158,.43,163,.72,171,.883,176,.97,181,1);
    wave(c,'your favorite Google apps',320,181+font*.35,font,font*11.5,min(arrival,U(f,239,224)),{tint:'#b2bfd5',blur:1.95,overlap:20,face:'GS450',a:K(f,153,.33,163,.72,171,.978,176,1)});
    if(f<182){
      const right=K(f,153,.74,163,.47,171,.30,176,.12,182,0);
      rect(c,142,154,356,54,linear(c,151,0,486,0,'#00000000',[.23,'#00000000'],hexAlpha('#000000',right)));
    }
    const ids=['sheets','keep','tasks','meet','gmail','drive','slides','forms'],cls=['#40e970','#ffcd0d','#377bff','#fcd726','#ff554f','#1fd5a5','#ffc012','#8f76ff'];
    const items=ids.map((id,i)=>{
      let a=phase+i*PI/4,front=sin(a),depth=1/(1-perspective*front);
      const dx=radius*cos(a)*depth,dy=spread*front*depth;
      const x=K(f,154,391,164,348,175,323,187,320,203,320,218,315,224,318,229,309,231,302,233,314,235,326,240,321)+dx*cos(bank)-dy*sin(bank)*U(f,221,232);
      const y=K(f,154,118,163,134,180,137,190,141,201,146,209,153,218,160,224,165,229,168,233,190,238,179,240,180)+dy*cos(bank)+dx*sin(bank);
      const nominal=[80,59,71,73,76,74,74,74][i];
      const glide=K(f,154,.04,162,.532,171,.88,183,.97,209,.972,221,.903,226,.796,229,.658,233,.478,237,.294,239,.176,240,.079);
      let w=nominal*depth*glide;
      return {x,y,w,front,id,i,a};
    }).sort((a,b)=>a.front-b.front);
    for(const j of items){
      let {x,y,w,id,i,a,front}=j;if(w<.3)continue;
      const enter=[156,157,158,164,171,163,171.5,172][i];
      const opacity=U(f,enter,enter+8)*U(f,241,238);
      if(!opacity)continue;
      const amount=U(f,156,176)*K(f,176,1,185,.915,205,.904,222,.738,228,.72,234,.62,239,.21)*opacity;
      glow(c,x,y,w*2.49,w*2.33,cls[i],.169*amount);
      glow(c,x,y,w*1.29,w*1.16,cls[i],.257*amount);
      scope(c,()=>{
        const blur=.31+.55*abs(front)+.51*U(f,223,233)+1.16*U(f,173,161);
        c.filter=`blur(${blur*c.canvas.width/W}px)`;
        brand(c,id,x,y,w,opacity,-.075*cos(a)-.021+sin(f*.08+i)*.041);
      });
    }
  }
  if(f>=240&&f<295){
    let size=K(f,240,9,242,35,246,46,255,55,269,56,280,56,287,54,293,42);
    let dx=K(f,259,0,265,6,271,19,278,36,283,42,288,45,293,48),dy=K(f,259,0,265,3,271,13,277,47,281,78,286,138,292,210);
    let turn=K(f,258,0,266,-.061,273,-.521,283,-.86,293,-1.255);
    glow(c,320,180,83,81,'#3a76e9',.15*U(f,278,263));
    for(let s of [1,-1]){
      const X=320-dx*s,Y=180+dy*s;
      if(f>=270){line(c,X,179,X,Y,.43,hexAlpha('#90949c',U(f,270,280)*U(f,295,283)*.42));glow(c,X,Y,55,47,s>0?'#036ad9':'#ff5731',.16)}
      brand(c,s>0?'studio1':'studio2',X,Y,size,1,turn);
    }
  }
  if(f>291&&f<307){for(let k of [-1,1]){const x=320+k*K(f,292,50,300,120,306,159);line(c,x,0,x,360,.49,hexAlpha('#999',.33*U(f,307,296)))}}
}
const {star,intro,autopilot,connected}=require('./prompt.cjs');
const {dashboard,publish,appZoom,tile}=require('./sheets.cjs');
module.exports=function TR(c,f){
  if(f<104)return lockup(c,f);
  if(f<307)return constellation(c,f);
  if(f<480)return star(c,f);
  if(f<559)return intro(c,f);
  if(f<604)return autopilot(c,f);
  if(f<717){if(f<647)connected(c,f);if(f>=615)dashboard(c,f);return}
  if(f<827)return publish(c,f);
  if(f<881)return appZoom(c,f);
  return tile(c,f);
};
