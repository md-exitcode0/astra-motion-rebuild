// Shared Google AI Studio controls, including a canvas take on an aurora edge glow.
// The frame is the element, not the window.
const {Q,TAU,createCanvas,art,rgba,blend,hexAlpha,tint,scope,alpha,xf,rect,clip,line,dot,linear,glow,image,icon,text,title,width,brand,C,S,L,U,K,ease}=require('./paint.cjs');
const {abs,min,max,round,sin,cos,PI}=Math;
const inkCache=new Map();
function flatBrand(c,id,x,y,w,col='#fff',a=1,r=0){
  if(!a||w<.05)return;
  const key=id+col;let source=art[id],im=inkCache.get(key);
  if(!im){im=createCanvas(source.width,source.height);const ctx=im.getContext('2d');ctx.drawImage(source,0,0);ctx.globalCompositeOperation='source-in';ctx.fillStyle=col;ctx.fillRect(0,0,source.width,source.height);if(inkCache.size<72)inkCache.set(key,im)}
  let h=w*im.height/im.width;xf(c,x,y,1,()=>alpha(c,a,()=>image(c,im,-w/2,-h/2,w,h)),r);
}
const spec=['#347ffc','#00b5ff','#2fda62','#ffcd17','#ff6b02','#f33341','#426bf2'];
// Rotating gradient from the four-tint shader, extended for Google's 6 stops.
function spectrum(cols,t){const u=(t-Math.floor(t))*(cols.length-1),n=Math.floor(u);return blend(cols[n],cols[n+1],S(u-n))}
function shine(c,x,y,w,h,rad,phase,amount=1,opts={}){
  const {cols=spec,stroke=1.6,span=12,fill='#040404',alphaEdge=1,wash=0,angle=phase*.69}=opts;
  const spin=angle;const spinSin=sin(spin),spinCos=cos(spin);
  const diag=w*.47*abs(spinCos)+h*.53*abs(spinSin),dx=spinCos*diag,dy=spinSin*diag;
  const cx=x+w/2,cy=y+h/2;
  let gradient=c.createLinearGradient(cx-dx,cy-dy,cx+dx,cy+dy);
  for(let i=0;i<=24;i++){let u=i/24;gradient.addColorStop(u,spectrum(cols,phase+u*.63))}
  // The inner area stays punched out; soften the same edge twice at
  // independent radii. Clip at the panel, not at the shape bounding box.
  for(let [blur,lw,v] of [[span*.96,span*1.46,.42],[span*.375,span*.49,.55],[span*.13,stroke*1.21,.57]]){
    c.save();c.globalAlpha*=C(amount*v);c.filter=`blur(${Q*blur}px)`;
    rect(c,x,y,w,h,null,rad,gradient,lw);c.restore();
  }
  rect(c,x,y,w,h,fill,rad);if(wash)alpha(c,wash,()=>rect(c,x,y,w,h,gradient,rad));
  alpha(c,C(amount*alphaEdge),()=>rect(c,x,y,w,h,null,rad,gradient,stroke));
}
function pill(c,x,y,w,h,titleText,col,foreground,stroke,sz,opts={}){
  rect(c,x,y,w,h,col,h*.5,stroke,opts.lw||.8);
  if(opts.icon)icon(c,opts.icon,x+h*.57,y+h*.50,sz*1.3,foreground);
  title(c,titleText,x+w/2+(opts.icon?h*.21:0),y+h/2+sz*.34,sz,opts.w||0,foreground,{face:opts.face||'GS500',track:opts.track||0});
}
// One underlying editor bar appears in TR and BL at different focal lengths.
function toolbar(c,right,top,scale,selected=false){
  xf(c,right,top,scale,()=>{
    rect(c,-1800,0,1800,74,'#1e1f20',16);
    rect(c,-1800,49,1800,25,'#1e1f20');
    icon(c,'fork_right',-356,30,21,'#ebebee',Math.PI*.5);text(c,'Remix',-343,35.5,17,'#eee',{face:'GS500',w:48});
    pill(c,-273,10,73,39,'Share','#232425','#fbfcff','#474849',16.5,{w:44});
    pill(c,-190,10,85,39,'Publish',selected?'#fafafa':'#2b2c2d',selected?'#141519':'#f7f8fb','#464748',16.5,{w:55});
    icon(c,'bug_report',-78,30,21,'#e8eaf0');icon(c,'settings',-30,30,21,'#e8eaf0');
  });
}
// Material Symbols rocket: progressively reveal the actual outline, then
// animate the exhaust and the upward diagonal lift inside the square.
function badge(c,x,y,w,draw=1,fly=0,light=1){
  xf(c,x,y,w/128,()=>{
    rect(c,-64,-64,128,128,linear(c,0,-64,0,64,'#28292b','#151515'),26,'#323234',1.2);
    clip(c,-64,-64,128,128,26,()=>{
      const step=K(fly,0,0,.22,-4,.41,2,.65,15,.87,56,1,117);
      xf(c,step,-step,1,()=>{
        if(fly>.07){let intensity=U(fly,.07,.37)*U(fly,.99,.68);glow(c,-33,33,46,21,'#f45429',.81*intensity,-.78);glow(c,-26,26,29,12,'#fed680',.86*intensity,-.78)}
        clip(c,-47,47-94*draw,94,94*draw,0,()=>icon(c,'rocket_launch',0,0,78,blend('#424244','#fff',light)));
      });
    });
  });
}
function forkBadge(c,x,y,w,k=1){
  xf(c,x,y,w/128,()=>{
    rect(c,-64,-64,128,128,linear(c,0,-64,0,64,'#262729','#171719'),25,'#343436',1.1);
    dot(c,0,0,34*k,'#e54957');alpha(c,C(k),()=>icon(c,'fork_spoon',0,0,45*k,'#fff'));
  });
}
module.exports={flatBrand,shine,spectrum,pill,toolbar,badge,forkBadge};
