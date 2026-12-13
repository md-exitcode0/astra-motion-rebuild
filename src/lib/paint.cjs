// 640 × 360 local stage, x right, y down. Every control is seekable in 30fps frames.
// This module has no video input. Its only raster reads are our own plates and brand art.
const {createCanvas,Path2D,GlobalFonts,loadImage}=require('@napi-rs/canvas');
const fs=require('node:fs'),path=require('node:path');
const {noise,clamp01:C,smoothstep:S,glyphProgress,colorWave,formatColor,mixColorChannels,projectPoint,particles}=require('./fx.cjs');
const assets=path.resolve(__dirname,'../assets'),work=process.env.STUDIO_WORK;
const Q=+(process.env.SCALE||2),TAU=Math.PI*2,W=640,H=360;
const {cos,sin,abs,min,max,pow,sqrt,exp,round,PI,floor}=Math;
const L=(a,b,u)=>a+(b-a)*u, U=(f,a,b)=>C((f-a)/(b-a));
const curves={linear:x=>x,s:S,a:x=>x*x,fast:x=>1-(1-x)**4,soft:x=>1-(1-x)**2.5,sharp:x=>1-(1-x)**6,out:x=>x**3.5,cos:x=>.5-.5*cos(PI*x)};
// Bounded cubic Hermite interpolation. Zero velocity on holds and extrema.
function K(f,...keys){
  if(f<=keys[0])return keys[1];let n=keys.length;if(f>=keys[n-2])return keys[n-1];
  let i=0;while(i<n-2&&f>keys[i+2])i+=2;
  let h=keys[i+2]-keys[i],u=(f-keys[i])/h,v=keys[i+1],w=keys[i+3];
  function slope(j){return (keys[j+3]-keys[j+1])/(keys[j+2]-keys[j])}
  function tan(j){if(j<=0)return slope(0); if(j>=n-2)return slope(n-4);let a=slope(j-2),b=slope(j);return a*b>0?2*a*b/(a+b):0;}
  return v+(w-v)*u*u*(3-2*u)+h*(u*(1-u)**2*tan(i)-u*u*(1-u)*tan(i+2));
}
const ease=(f,a,b,curve='s')=>curves[curve](U(f,a,b));
function seeded(n=1){return ()=>((n=Math.imul(n,1664525)+1013904223)|0)>>>0}
function rand(n=1){const fn=seeded(n);return ()=>fn()/4294967296}
const caches=new Map();
function rgba(x,a=1){if(typeof x==='object')return x;let k=x+':'+a;if(caches.has(k))return caches.get(k);if(!x.startsWith('#'))throw Error('Use a hex color: '+x);let s=x.slice(1);if(s.length===3)s=s.split('').map(v=>v+v).join('');let v=parseInt(s.slice(0,6),16),c={r:v>>16,g:v>>8&255,b:v&255,a:a*(s.length===8?parseInt(s.slice(6),16)/255:1)};if(caches.size<1800)caches.set(k,c);return c;}
function blend(a,b,t){a=rgba(a);b=rgba(b);const m=mixColorChannels(a,b,C(t));return '#'+[m.r,m.g,m.b].map(v=>round(v).toString(16).padStart(2,'0')).join('')}
function hexAlpha(c,a){return formatColor(rgba(c,a))}
function tint(f,...stops){if(f<stops[0])return stops[1];for(let i=2;i<stops.length;i+=2)if(f<=stops[i])return blend(stops[i-1],stops[i+1],U(f,stops[i-2],stops[i]));return stops.at(-1)}
const pool=[];let depth=0;
function stage(){const can=createCanvas(round(W*Q),round(H*Q));const c=can.getContext('2d');c.scale(Q,Q);c.imageSmoothingQuality='high';return c;}
function scope(c,fn){c.save();fn(c);c.restore()}
function alpha(c,a,fn){if(a<=0)return;c.save();c.globalAlpha*=C(a);fn(c);c.restore()}
function xf(c,x,y,k,fn,r=0,sy=k){if(abs(k)<.00001||abs(sy)<.00001)return;c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(k,sy);fn(c);c.restore()}
function camera(c,x,y,k,fn,r=0,sy=k){xf(c,x,y,k,z=>{z.translate(-320,-180);fn(z)},r,sy)}
function plate(c,draw,blur=0,a=1,op='source-over'){
  if(a<.001)return;
  const l=pool[depth]||(pool[depth]=stage());depth++;
  l.resetTransform();l.clearRect(0,0,W*Q,H*Q);l.save();l.scale(Q,Q);draw(l);l.restore();
  c.save();c.globalAlpha*=C(a);c.globalCompositeOperation=op;if(blur>.08)c.filter=`blur(${blur*Q}px)`;c.drawImage(l.canvas,0,0,W,H);c.restore();depth--;
}
function rect(c,x,y,w,h,col,r=0,stroke=null,lw=1){if(w<=0||h<=0)return;c.beginPath();if(r)c.roundRect(x,y,w,h,min(r,w/2,h/2));else c.rect(x,y,w,h);if(col){c.fillStyle=col;c.fill()}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke()}}
function clip(c,x,y,w,h,r,fn){if(w<=0||h<=0)return;c.save();c.beginPath();if(r)c.roundRect(x,y,w,h,min(r,w/2,h/2));else c.rect(x,y,w,h);c.clip();fn(c);c.restore()}
function fill(c,col){rect(c,0,0,W,H,col)}
function dot(c,x,y,r,col){if(r<=0)return;c.beginPath();c.arc(x,y,r,0,TAU);c.fillStyle=col;c.fill()}
function line(c,x,y,xx,yy,w,col){c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()}
function grad(g,stops){for(const [i,col] of stops.entries())if(Array.isArray(col))g.addColorStop(C(col[0]),col[1]);else g.addColorStop(i/(stops.length-1),col);return g}
function linear(c,x,y,xx,yy,...stops){return grad(c.createLinearGradient(x,y,xx,yy),stops)}
function glow(c,x,y,rx,ry,col,a=1,r=0,op='screen',power=1){
  if(a<=.0001||rx<=0||ry<=0)return;c.save();c.globalAlpha*=C(a);c.globalCompositeOperation=op;c.translate(x,y);if(r)c.rotate(r);c.scale(rx,ry);
  const g=c.createRadialGradient(0,0,0,0,0,1);for(let i=0;i<=10;i++){let k=i/10;g.addColorStop(k,hexAlpha(col,Math.pow(max(0,1-k*k),3*power)))}c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
}
function image(c,im,x,y,w,h){if(!im)throw Error('Missing plate '+im);c.drawImage(im,x,y,w,h)}
function cover(c,im,x,y,w,h,cx=.5,cy=.5,k=1){const f=max(w/im.width,h/im.height)*k;const iw=w/f,ih=h/f;c.drawImage(im,(im.width-iw)*cx,(im.height-ih)*cy,iw,ih,x,y,w,h)}
const fonts=['GS400','GS450','GS500','GS600','GS700','GF400-18','GF400-60','GF480-60','GF500-96','Mono','Racer','System','Medium','Crimson','CrimsonI'];
for(const name of fonts){if(!GlobalFonts.registerFromPath(path.join(assets,'type',name+'.ttf'),name))throw Error('Font '+name)}
const glyphs=Object.fromEntries(Object.entries(JSON.parse(fs.readFileSync(assets+'/icons/symbols.json'))).map(([k,d])=>[k,new Path2D(d)]));
const art={},bands=JSON.parse(fs.readFileSync(work+'/audio/envelope.json'));
async function init(){const items=Object.keys(JSON.parse(fs.readFileSync(assets+'/brands/sources.json'))).concat('studio1','studio2');await Promise.all(items.map(async n=>{art[n]=await loadImage(`${assets}/brands/${n}.png`)}));if(fs.existsSync(assets+'/plates'))await Promise.all(fs.readdirSync(assets+'/plates').filter(s=>/\.(png|jpg|webp)$/.test(s)).map(async name=>{art[name.split('.')[0]]=await loadImage(assets+'/plates/'+name)}));}
function icon(c,id,x,y,w,col='#fff',r=0,border=0,borderColor='#fff'){
  const g=glyphs[id];if(!g)throw Error('Unknown Material symbol: '+id);
  xf(c,x,y,w/960,z=>{z.translate(-480,480);z.lineJoin='round';if(border>0){z.strokeStyle=borderColor;z.lineWidth=1920*border/w;z.stroke(g)}z.fillStyle=col;z.fill(g)},r);
}
function brand(c,id,x,y,w,a=1,r=0){const im=art[id];if(!im)throw Error('Unknown brand: '+id);const h=w*im.height/im.width;xf(c,x,y,1,()=>alpha(c,a,()=>image(c,im,-w/2,-h/2,w,h)),r)}
function pen(c,size,face='GS400',track=0){c.font=`${size}px "${face}"`;c.textAlign='left';c.textBaseline='alphabetic';c.letterSpacing=track+'px';c.fontKerning='normal'}
function width(c,str,sz,face='GS400',track=0){pen(c,sz,face,track);return c.measureText(str).width}
// Baselines, not CSS line boxes: the small hardware UI must survive downsampling.
function text(c,str,x,y,sz,col='#fff',o={}){
  if(!str||sz<.1||o.a===0)return 0;
  const {face='GS400',align='left',track=0,a=1,blur=0,w=0}=o;c.save();pen(c,sz,face,track);let natural=c.measureText(str).width;const len=w||natural;
  c.translate(x-(align==='center'?len/2:align==='right'?len:0),y);if(w&&natural>0)c.scale(w/natural,1);c.globalAlpha*=C(a);if(blur>.07)c.filter=`blur(${blur*Q}px)`;c.fillStyle=col;c.fillText(str,0,0);c.restore();return len;
}
function title(c,str,x,y,sz,w=0,col='#fff',o={}){return text(c,str,x,y,sz,col,{align:'center',w,...o})}
function wave(c,str,x,y,sz,w,progress,o={}){
  if(progress<=0)return;
  const {col='#fff',tint='#b4d8ff',blur=4,face='GS400',align='center',a=1,overlap=5,track=0,flip=false,fade=.84}=o;
  if(progress>=1&&!flip){text(c,str,x,y,sz,col,{w,face,align,a,track});return}
  c.save();pen(c,sz,face,track);let nat=c.measureText(str).width,want=w||nat;const scale=want/nat;
  c.translate(x-(align==='center'?want/2:align==='right'?want:0),y);c.scale(scale,1);c.globalAlpha*=a;
  let chars=[],curr=0;for(const [i,char] of Array.from(str).entries()){
    const right=c.measureText(str.slice(0,i+1)).width;let cw=c.measureText(char).width;
    chars.push({character:char,x:right-cw,width:right-curr});curr=right;
  }
  if(flip)chars.reverse();
  const base=rgba('#fff',0),accent=rgba(tint,fade),final=rgba(col);
  glyphProgress(chars,C(progress),overlap,(ch,u,s,edge,feather)=>{
    if(ch.character===' ')return;
    c.save();const b=blur*(1-s)**1.35;
    if(b>.1)c.filter=`blur(${b*Q}px)`;c.fillStyle=colorWave(base,accent,final,u);c.fillText(ch.character,ch.x,0);c.restore();
  });c.restore();
}
function hot(c,str,x,y,sz,w,progress=1,col='#fff',dim='#454545',face='GS400',edge=23){
  let t=C(progress),k=t*(w+edge)-edge,g=linear(c,x+k,y,x+k+edge,y,col,dim);c.save();c.translate(x,y);const natural=width(c,str,sz,face);c.scale(w/natural,1);let b=linear(c,k*natural/w,0,(k+edge)*natural/w,0,col,dim);c.fillStyle=b;c.fillText(str,0,0);c.restore();
}
function cursor(c,x,y,scale=1,halo='#58b873',tilt=-.18,dark=false){
  xf(c,x,y,scale,()=>{
    c.shadowBlur=3.1*Q;c.shadowColor='#0006';c.shadowOffsetY=1.4*Q;
    if(dark)icon(c,'arrow_selector_tool-fill',9.4,14.2,38,'#151515',0,1.75,'#fff');
    else{
      const trim=['#58b873','#42a46d','#47aa6b','#43ac68'].includes(halo)?'#2ab25e':halo;
      xf(c,9.25,14.5,.894,()=>icon(c,'navigation-fill',0,0,37.8,'#fff',0,2.47,trim),-.12,1.02);
    }
    c.shadowBlur=0;c.shadowOffsetY=0;
  },tilt)
}
function studio(c,x,y,size,strength=.52,split=0,r=0){
  xf(c,x,y,1,()=>{
    glow(c,-split,-size*.26+split*.77,size*.95,size*.94,'#1979e6',strength*.36);
    glow(c,split,size*.26-split*.77,size*.95,size*.94,'#ff6818',strength*.27);
    brand(c,'studio1',-split,split*.77,size);brand(c,'studio2',split,-split*.77,size);
  },r)
}
function energy(f,band=0){return bands[band][max(0,min(909,round(f)))]}
module.exports={assets,work,Q,W,H,TAU,C,S,L,U,K,ease,rand,rgba,blend,hexAlpha,tint,noise,projectPoint,particles,createCanvas,Path2D,loadImage,init,stage,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art,energy};
