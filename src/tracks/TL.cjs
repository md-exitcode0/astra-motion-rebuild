// TL. Launch / voice design / the three performances / annotated read.
const {W,H,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,projectPoint,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art,energy}=require('../lib/paint.cjs');
const {orb,ripple}=require('../lib/voices.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
function question(c,f){
  if(f<46){
    const top=K(f,0,380,8,290,15,190,23,118,30,58,36,-29,42,-124,46,-217);
    const weight=K(f,0,0,6,.23,14,.61,20,.91,25,1,44,1),peak=K(f,0,450,18,412,30,402,36,342,40,224,44,98,46,35);
    let blue=linear(c,0,top,0,peak,[0,'#010101'],[.18,'#01030b'],[.47,'#051e46'],[.69,'#0b4492'],[.85,'#397eed'],[1,tint(f,15,'#4284fc',23,'#8bb7fa',34,'#c0deff',42,'#c0ddff')]);
    alpha(c,weight,()=>fill(c,blue));
    if(f>12&&f<40)plate(c,z=>ripple(z,f),K(f,12,7,22,2,25,1.5,32,4,39,14),K(f,12,.06,18,.74,25,.98,32,.91,39,0));
    for(let x of [-3,645])glow(c,x,410,303,210,'#6297e7',K(f,0,0,15,.55,26,.84,33,.97,39,.24,44,0));
    if(f>19)glow(c,316,peak+9,651,215,'#c6e3ff',ease(f,19,34)*K(f,19,.66,31,.84,40,.27),.105);
    if(f>=34){
      const off=peak-6;
      rect(c,0,0,640,371,linear(c,0,off-4,7,off+201,[0,'#afcff900'],[.23,'#3d75ca9e'],[.66,'#05254afc'],[1,'#000920']));
      glow(c,79,off-48,497,204,'#5680cf',.57,-.18);glow(c,663,off-30,377,233,'#6aa9ee',.53,.11);
    }
    if(f<39){
      const k=K(f,0,1.07,8,1.02,19,1,27,.948,31,.89,34,.77,38,.47),x=K(f,3,350,7,334,14,327,26,323,38,321),y=K(f,0,194,14,193,22,192,27,188,31,180,34,169,38,104);
      title(c,'Wait!',x,y,45*k,100*k,tint(f,2,'#165288',8,'#c9d9ff',15,'#ffffff'),{a:ease(f,2,7)*U(f,39,34),blur:K(f,0,2,6,0,31,0,35,2,39,8)});
    }
  }
  if(f>=42){
    alpha(c,ease(f,42,46),()=>{
      let green=ease(f,77,91),h=K(f,42,411,47,230,53,157,60,138,78,135,96,136,116,149,126,238);
      const base=blend('#010107','#020903',green);fill(c,base);
      const top=tint(f,42,'#d6eeff',48,'#9bc1f8',52,'#5890e1',58,'#173e77',65,'#0c2a5a',78,'#07254b',84,'#053938',95,'#07662f');
      rect(c,0,0,W,h,linear(c,0,0,0,h,[0,top],[.35,blend(top,base,f<53?.31:.56)],[.78,blend(top,base,.83)],[1,base]));
      let upper=tint(f,42,'#d9eeff',55,'#8ebafb',70,'#76a3e7',80,'#5e96df',93,'#12cf5c');
      glow(c,-25,-26,443,h*1.41,upper,.91);glow(c,658,-22,333,h*1.37,upper,.67-.55*green);
      let floor=tint(f,42,'#010206',55,'#040816',69,'#041226',84,'#031620',98,'#052e16',108,'#06431f',116,'#097433',123,'#38d878',131,'#affdd8');
      let fh=K(f,43,191,58,220,96,203,113,235,121,290,129,483);rect(c,0,360-fh,W,fh,linear(c,0,360-fh,0,360,[0,'#00000000'],[.56,hexAlpha(floor,.27)],[1,floor]));
      let lo=tint(f,46,'#154580',77,'#084293',89,'#058147',113,'#0df564',123,'#adffbc');
      let ea=K(f,42,0,60,.27,81,.38,100,.48,113,.84,125,.97);for(let x of [-21,659])glow(c,x,391,428,216,lo,ea);
    });
    if(f<130){
      const y=K(f,42,380,46,263,49,220,54,188,60,181,86,183,112,182,123,183,129,145);
      plate(c,b=>orb(b,f,320,y,84),K(f,42,9,49,3.7,53,1.4,60,.06,114,0,121,2,128,9),ease(f,42,48)*U(f,131,122));
    }
    if(f>=52&&f<125){
      const s='Wait! Did you hear the audio news from Google?',n=K(f,53,3,58,5,62,5,66,9,70,13,74,18,80,18,85,22,86,22,89,29,92,33,97,38,101,44,103,46),k=K(f,53,.82,72,.925,90,.946,103,1,115,1,124,1.14);
      const a=U(f,52,60)*U(f,124,115),x=K(f,53,319,60,311,66,293,70,284,74,270,80,260,86,235,91,207,97,185,103,156,110,144,116,141,124,120);
      const y=K(f,56,93,80,93,103,92,115,92,124,81);
      plate(c,b=>{
        wave(b,s,x,y,18.65*k,384*k,C((n+.42)/s.length),{tint:'#d2eee1',overlap:2.3,face:'GS450',align:'left',blur:2});
        if(f>=94){let g=ease(f,94,106);glow(b,x-15,y-7,19,19,'#4cf667',g*.53);dot(b,x-15,y-7,4.2*g,'#a7fc7b')}
      },K(f,54,4,61,.15,113,0,119,1.7,124,6.4),a);
    }
    if(f>=113){const y=K(f,113,498,118,491,123,459,127,391,130,281,132,136);glow(c,320,y,1080,301,'#75ff89',ease(f,116,130)*.81,-.08,'source-over');glow(c,308,y+9,980,227,'#daf7d7',ease(f,121,131)*.91,.03,'source-over');}
  }
}
const {ticker,action,giant}=require('./speech.cjs');
const {describe,choices,reading,finish}=require('./performance.cjs');
module.exports=function TL(c,f){
  if(f<133)return question(c,f);
  if(f<221)return ticker(c,f);
  if(f<295)return action(c,f);
  if(f<317)return giant(c,f);
  if(f<440)return describe(c,f);
  if(f<660)return choices(c,f);
  if(f<838)reading(c,f);
  if(f>=835)finish(c,f);
};
