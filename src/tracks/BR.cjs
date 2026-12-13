// BR | Browser, domain demos and held CTA. Inset at rest, x14 on the lunge.
const {W,H,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,projectPoint,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art,energy}=require('../lib/paint.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
const {link}=require('./BL.cjs');
function controls(c,f){
  c.save();c.translate(478,42);
  c.shadowBlur=12;c.shadowColor='#14233c40';c.shadowOffsetY=3;
  rect(c,0,0,101,254,'#35343fa8',6,'#ffffff55',.6);c.shadowBlur=0;c.shadowOffsetY=0;
  text(c,'Materials & Lighting',7,11,6.5,'#fff',{face:'GS600'});icon(c,'tune',90,9,6,'#ddd');
  for(let j=0;j<2;j++){rect(c,6+45*j,17,43,10,j?'#2c29384a':'#f4dfec',3);title(c,j?'Midnight Velvet':'Sakura Mochi',27.5+45*j,23.6,4.65,0,j?'#eee':'#202026',{face:'GS500'})}
  rect(c,6,31,89,12,'#ffd3ec',3);title(c,'WebGPU (Default)',50,39,5.1,0,'#2d2731',{face:'GS600'});
  for(let [j,t] of ['Fur Length','Fur Density','Curl / Waviness','Tuft Clumping','Roughness','Specular','Key Light Angle','Key Intensity','Rim Scatter','Wind Breeze'].entries()){
    const a=[.61,.86,.56,.69,.36,.78,.41,.74,.33,.35][j],y=54+j*14.5;
    text(c,t,7,y,4.9,'#faf9ff',{face:'GS500'});text(c,(a*100).toFixed(0),93,y,4.6,'#ede7ef',{align:'right',face:'Mono'});
    rect(c,8,y+4,84,1.2,'#a9a5ae',1);rect(c,8,y+4,84*a,1.2,'#efebf8',1);dot(c,8+84*a,y+4.5,1.85,'#f8f5f9');
  }
  line(c,6,195,95,195,.5,'#ffffff59');text(c,'Fur color',7,204,5.6,'#fff',{face:'GS600'});
  for(let [j,color] of ['#e9dada','#ef77ba','#d0449f','#793ef9','#1d48c2','#5c7ee9','#89f3fc','#ebd26e'].entries())dot(c,11+j*11,214,4.2,color);
  rect(c,7,222,86,11,'#1e20307d',3);rect(c,9,224,9,7,'#d42cd3',1);text(c,'#CD32D4',22,229,4.7,'#efebed',{face:'Mono'});icon(c,'keyboard_arrow_down',87,227,7);
  rect(c,6,238,89,11,'#28253294',3);title(c,'Reset settings',50,245.5,5.3);c.restore();
}
function viewport(c,f){
  const w=590;clip(c,0,0,w,364,8,()=>{
    rect(c,0,0,w,364,'#010101');rect(c,1,1,w-2,31,'#000',8);
    for(const [i,v] of ['#ff6059','#fcb93b','#2dcb47'].entries())dot(c,9.5+i*6.15,7.5,2.03,v);
    rect(c,34.2,2.25,71.4,17.4,'#272727',4.3);
    rect(c,0,16.7,w,19.5,'#272727');image(c,art.puff,38.6,5.2,7.9,6.4);
    text(c,'Mochie Puff',49.6,11.3,6.7,'#e9e9eb',{face:'Medium',w:34.9});icon(c,'close',98,9.1,5.6,'#eee');icon(c,'add',112,9.4,7.2,'#eee');
    icon(c,'arrow_back',9,26.5,8.1,'#efeff4');icon(c,'arrow_forward',21.6,26.5,8.1,'#898a8e');icon(c,'refresh',34.7,26.5,7.7,'#e0e1e4');
    rect(c,42,19.6,489,13.5,'#1f2023',8);dot(c,48.6,26.3,5,'#37383c');icon(c,'tune',48.6,26.3,6.8,'#e8e8ea');text(c,'3dfluffy.app',56.2,28.5,6.3,'#e9eaed',{w:33,face:'System'});
    icon(c,'star',523,26.6,7);icon(c,'apps',542,26.6,7);dot(c,565,26.5,4.3,'#e7b1d9');icon(c,'more_vert',581,26.6,7);
    clip(c,1.4,36.1,w-2.8,330,0,()=>{
      cover(c,art.sky,1,36,w-1,332,.31,.55,1.1);rect(c,0,36,w,333,linear(c,0,36,0,370,'#8fbfff72','#9dd3ff63','#b9d5f79d'));
      glow(c,440,84,139,137,'#ffffff',.92,-.7);glow(c,498,56,132,95,'#faffff',.8);
      glow(c,35,49,111,45,'#f8fcff',.68,.31);glow(c,173,54,142,54,'#f7fcff',.84,-.26);
      glow(c,119,179,284,189,'#bce4ff',.42);glow(c,42,198,147,93,'#ffffff',.59,-.63);
      if(f<50){
        const bob=1.08*sin(f*.104),wobble=.0104*sin(f*.116-.1);
        xf(c,299.2+.7*sin(.056*f),204-bob,1+wobble,z=>{image(z,art.puff,-136.6,-102.5,273.2,205)},.011*sin(.098*f),1-.65*wobble);
        controls(c,f);
      }
      rect(c,182,41,225,15,'#191f30ab',8);
      for(const [x,sz,label,bg,v] of [[184,31,'Studio',null,'widgets'],[216,40,'Cloud Sky','#efafda','cloud_done'],[258,39,'Cozy Desk',null,'computer'],[298,38,'AR View',null,'view_sidebar'],[338,67,'WebGPU Fur: ON','#99cffa','bolt']]){
        if(bg)rect(c,x,42,sz,12.8,bg,7);icon(c,v,x+6.3,48.45,6,bg?'#30283d':'#f7f8ff');text(c,label,x+11,50.3,5.35,bg?'#191425':'#f5faff',{face:'GS600'});
      }
      c.shadowColor='#0005';c.shadowOffsetY=1;c.shadowBlur=3;rect(c,7.75,42.1,43.4,13.5,'#f0a0bf',8,'#553844bd',.65);c.shadowBlur=0;c.shadowOffsetY=0;
      title(c,'Mochi-Puff Fur',29.5,50.9,5.6,36,'#1b1023',{face:'GS700'});
    });
  });rect(c,.4,.4,w-.8,363.2,null,8,'#ffffff18',.33);
}
function opening(c,f){
  if(f>=65){
    // The cool and warm boundaries run in opposite directions. One opens above the tab,
    // the other grazes the left border before turning the whole screen yellow.
    const p=K(f,65,252,75,179,81,137,87,86,92,25,98,11,110,-18,125,-46,132,-81,140,-164,143,-280,145,-398);
    const g=linear(c,0,p,34,p+197,[0,'#3885fc'],[.29,'#7369bc'],[.71,'#be416c'],[1,'#ea2c41']);
    alpha(c,K(f,65,0,71,.18,74,.72,80,.86,91,1),()=>{
      fill(c,g);glow(c,91,161,555,147,'#364fca',.39*U(f,91,76),.16,'source-over');
      const hotY=K(f,69,482,85,386,90,322,98,292,111,264,126,250,137,181,142,115,145,38);
      rect(c,0,0,W,H,linear(c,0,hotY-117,-26,hotY+31,[0,'#eb303b00'],[.24,'#ed382f97'],[.67,'#f4861bef'],[1,'#f6bc11']));
    });
    const dx=K(f,75,78,79,36,85,11,91,1,96,0,106,-1,115,-6,125,-28,133,-74,138,-127,142,-211,145,-368);
    const xx=K(f,85,143,90,42,92,28,97,12,106,5,114,1,123,-8,132,-30,138,-59,142,-90,145,-124);
    if(f>=77){
      title(c,'Custom',259+dx,134,122,420,'#fff',{face:'GS500',a:ease(f,77,81)});link(c,548+dx+15*U(f,91,81),90,141);
      if(f>=86)title(c,'Domains',281+xx,250,121,462,'#fff',{face:'GS500'});
    }
  }
  const x=K(f,0,91,2,67,7,42,14,27,24,18,33,15,40,14,46,15,48,18,61,19,95,19,145,19);
  const y=K(f,0,52,3,38,8,26,16,18,28,14,40,14,44,16,46,19,47,23,48,26,53,29,66,32,70,42,73,86,77,125,82,142,88,157,89,161,90,188,93,211,98,235,104,248,113,256,123,264,145,269);
  const z=K(f,0,.776,2,.852,6,.93,14,.99,28,1.027,34,1.056,38,1.127,40,1.185,43,1.322,45,1.477,46,1.656,47,2.34,48,2.76,50,3.01,54,3.16,60,3.24,68,3.26,110,3.26);
  const draw=b=>xf(b,x,y,z,z=>viewport(z,f));if(f<9)plate(c,draw,K(f,0,8.7,2,5.6,5,1.84,8,.24));else draw(c);
}
const {reel}=require('./domains.cjs');
const {choose}=require('./choose.cjs');
module.exports=function BR(c,f){
  if(f<146)return opening(c,f);
  if(f<604)return reel(c,f);
  choose(c,f);
};
