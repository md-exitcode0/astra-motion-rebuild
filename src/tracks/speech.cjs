// MarkKnd • TL from 04:13 to the mid-sentence end. No pause at a join.
const {W,H,Q,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,icon,brand,pen,width,text,title,wave,hot,cursor,energy}=require('../lib/paint.cjs');
const {orb}=require('../lib/voices.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
const r=rand(61234), dust=Array.from({length:102},()=>({x:r()**.53,y:r(),g:r()>.54,r:.36+1.45*r()**2,a:.055+r()*.31,ph:r()*TAU}));
function greenRoom(c,f){
  const y=K(f,132,158,133,117,135,13,138,-147,142,-256,154,-386,160,-405),up=U(f,150,136);
  const incoming=K(f,148,625,155,505,158,453,161,354,164,234,166,106,168,-59,171,-219,177,-351);
  const base=tint(f,132,'#0b6d2f',139,'#073519',147,'#010702',153,'#000000',162,'#010301',165,'#027c30',168,'#04361b',174,'#010602',182,'#010101');
  fill(c,base);
  for(let x of [-120,743]){
    glow(c,x,0,448,445,'#139252',up*.99);glow(c,x,395,435,338,'#0bbb47',U(f,139,152)*U(f,168,158)*.97);
    glow(c,x,253,573,385,'#13bc64',U(f,141,152)*U(f,164,155)*.29);
    glow(c,x,0,280,176,'#10b77d',U(f,164,168)*U(f,179,168)*.55);
  }
  const wash=U(f,152,163)*U(f,171,168);
  for(let b of [y,incoming])if(b<630&&b>-370){
    const roll=b===y?-.051:.023+.159*wash;
    glow(c,260,b+12,1290,353,'#2af070',.78,roll,'source-over');
    glow(c,320,b,1070,255,'#c2ffd2',.89,roll+.026,'source-over');
    glow(c,55,b+3-31*wash,738,206,'#d7f4dd',.94,roll+.045,'source-over');
    glow(c,636,b-19+71*wash,417,289,'#f1ffde',.89,-.14,'source-over');
  }
  glow(c,65,119,342,377,'#18cb55',.32*wash,-.28);
  const vanish=U(f,165,167)*U(f,171,167);
  for(let x of [-34,670])glow(c,x,101,244,312,'#ceffce',.77*vanish,0,'source-over');
  glow(c,40,-38,231,234,'#7ee884',.27*U(f,144,136));
  return incoming;
}
function ticker(c,f){
  const incoming=greenRoom(c,f);
  if(f<165){
    const x=K(f,133,125,139,76,146,47,151,23,154,-3,157,-45,160,-106,164,-174),y=K(f,134,281,147,261,156,254,163,249);
    const b=K(f,134,12,141,5.25,146,3.8,151,1.23,156,1.38,158,3.55,161,6.66,164,17);
    plate(c,z=>{
      const head=tint(f,136,'#0b9543',142,'#24b759',147,'#dfffe4',150,'#ffffff');
      const tail=tint(f,138,'#054625',144,'#249752',149,'#74df8c',152,'#e3ffed',157,'#ffffff');
      text(z,'We',x,y,245,head,{face:'GS500',w:371});
      text(z,'launched',x+415,y,245,tail,{face:'GS450',w:998});
      glow(z,x+126,186,379,231,'#43e06c',U(f,137,142)*U(f,155,145)*.225);
    },b,U(f,133,140)*U(f,164,158));
    if(f>152)glow(c,302,incoming,1133,255,'#64ff91',ease(f,152,164)*.39,0,'source-over');return;
  }
  if(f<221){
    const pos=K(f,165,312,168,285,172,258,175,239,178,204,181,162,184,130,187,103,190,70,193,23,196,-54,199,-138,202,-227,205,-275,208,-293,211,-296,218,-296);
    const reveal=K(f,165,0,167,.46,168,.85,171,.93,174,1),k=K(f,165,1.085,168,1.022,172,1,201,1,206,1.03,210,1.06,213,1.204,216,1.48,218,1.669,220,1.846),amount=U(f,204,212);
    const entries=[['We',0,56,164],['launched',67,170,165],['two',264,71,175.5],['new',346,76,178],['text-to-speech',435,259,177],['models.',706,134,195]];
    plate(c,b=>camera(b,320,179,k,()=>{
      for(const [label,left,w,on] of entries){
        const x=pos+left; if(x+w<-65||x>680)continue;
        const drift=f<195?0:amount*(left-569)*.094;
        const lit=U(f,on,on+(label.length>9?10:5));
        if(!lit)continue;
        // Defocus follows each glyph across both sides of the lens. The
        // text-to-speech hyphens open independently during the plunge.
        const sz=39.8,weight='GS450';const mul=w/width(b,label,sz,weight);
        const kerning=K(f,210,0,214,1.4,217,6,219,16.7,220,26.2);
        let offset=0;
        for(let n=0;n<label.length;n++){
          offset=width(b,label.slice(0,n),sz,weight)*mul;
          let tx=x+drift+22*(1-lit)+offset+kerning*(n+(left<435?-8:left>435?8:-5.3));
          const screen=320+(tx+9-320)*k;
          if(screen<-66||screen>696)continue;
          const col=blend('#fff',blend('#1ed450','#ffdc16',screen/640),amount);
          const edge=max(U(screen,199,-56),U(screen,454,705)*U(f,188,195))*U(f,175,187);
          text(b,label[n],tx,194,sz,col,{face:weight,w:width(b,label[n],sz,weight)*mul,a:lit*(1-edge*.46),blur:3.5*edge+3.5*(1-lit)});
        }
      }
    }),K(f,165,13,167,7,168,3.65,169,2.12,171,1.06,174,0,207,0,216,.43,220,1.11),reveal);
    if(f>178){fill(c,linear(c,0,0,640,0,[0,'#000000ce'],[.134,'#00000056'],[.294,'#00000000'],[.78,'#00000000'],[1,hexAlpha('#000000',.59*max(U(f,186,181),U(f,189,195)))]));}
  }
  if(f>209)edgeLight(c,f,false);
}
// The two readings are related, but the camera, gap, pitches and front
// of the wave all differ. Energy is analysis of the selected original takes.
function edgeLight(c,f,spoken){
  const amt=spoken?1:K(f,209,0,217,.12,223,.52,230,.88,237,.97,252,.76,268,.88,277,.51,282,.42,294,.68);
  const left=spoken?ease(f,662,678):1,right=spoken?1:U(f,213,229);
  for(let i of [-1,1]){
    const x=i<0?-32:674,t=i<0?left:right,v=amt*t;
    const col=i<0?'#0fc251':'#f9c100';
    glow(c,x,180,201,759,col,v*(i<0?.55:.345),0,'source-over');
    glow(c,x,179,97,484,col,v*(i<0?.97:.62),0,'source-over');
    glow(c,x,186,443,206,col,.126*v);
    glow(c,x,157+168*sin(f*.027+i),101,318,i<0?'#8ffba5':'#ffcf54',v*(i<0?.18:.22));
    glow(c,x,182,397,141,col,.13*v);glow(c,x,187,325,68,col,.145*v);
    if(i<0)glow(c,6,-7,162,201,'#6cf593',v*.24);
  }
  if(amt>.13)alpha(c,amt,()=>particles(c,dust,f*48,640,360));
}
function waveform(c,f,spoken){
  let pitch=spoken?K(f,660,24,665,26,668,27,672,28,675,23.8,685,19.2,716,19.27,763,19.32,809,19.31,826,19.25):K(f,225,20.4,226,24.5,230,32.8,239,40.7,243,40.2,246,35,251,23.5,260,19.3,269,18.6,275,18.1,281,12.6);
  let h=spoken?K(f,660,0,666,0,669,20,673,31,677,36,683,45,689,43,699,56,705,51,711,26,715,10,718,10,721,37,726,95,732,86,742,58,751,105,761,60,772,67,777,44,781,51,787,69,798,75,804,61,815,112,823,98,829,67,833,54):K(f,225,0,229,97,233,79,237,115,242,89,245,52,249,74,253,56,257,88,261,85,265,62,269,97,273,83,277,63,281,10);
  const yc=spoken?K(f,660,166,663,171,668,176,683,180,819,180,823,169,827,139,831,53,835,-116):179;
  const w=spoken?K(f,660,11,683,10.18,807,10.23):K(f,226,16,233,14,241,13,246,11.3,267,10.5,281,6.8);
  const beam=spoken?U(f,665,684):U(f,224,249)*U(f,282,275);
  glow(c,186,yc,425,55,'#13ca64',beam*.148);
  glow(c,468,yc,413,54,'#f8c21a',beam*.139);
  const spread=spoken?327:K(f,225,180,229,269,235,337,269,331,277,247,282,68);
  const limit=Math.floor(spread/pitch),mid=spoken?321:320;
  for(let i=-limit;i<=limit;i++){
    const x=mid+pitch*i, rel=(x-320)/320,side=abs(rel);
    const col=tint(x,5,'#14b551',103,'#18ce48',223,'#58e064',330,'#a6d915',445,'#d4cf06',595,'#f4c106');
    const off=f-side*3+sin(i*1.6)*2.7;
    const e=energy(off,abs(i)%4+1),a=.565+.26*e+.223*cos(.99*i+f*.28)+.168*sin(i*1.6-f*.39)+.19*cos(i*.611-f*.62);
    const valley=spoken?max(exp(-(((f-712)/6)**2)),exp(-(((f-742)/5)**2)),exp(-(((f-804)/6.5)**2))):0;
    const notch=valley*exp(-(((rel-.04)/.328)**2));
    const rise=spoken?(max(exp(-(((f-725)/6)**2)),exp(-(((f-787)/4.6)**2)),exp(-(((f-815)/5)**2)))):0;
    const grow=spoken?ease(f,665+abs(i)*.39,668+abs(i)*.63):1;
    let hh=w+max(0,h-w)*C(a+rise*(.48-1.33*side))*(1-.39*side**1.64)*(1-notch)*grow;
    const b=max(0,side-.39)**1.9*(spoken?17:20)+(!spoken?U(f,273,281)*6.2:0);
    c.save();if(b>.1)c.filter=`blur(${b*Q}px)`;rect(c,x-w/2,yc-hh/2,w,hh,col,w*.5);c.restore();
    if(hh>20)glow(c,x,yc,2.6*w,hh*1.06,col,.098);
  }
}
function action(c,f){
  fill(c,'#010101');edgeLight(c,f,false);
  if(f===221){plate(c,b=>{for(const [i,s]of [...'-to-spe'].entries())text(b,s,51+i*91,204,76,blend('#26dd53','#e6c50b',i/6),{face:'GS450',w:40})},2.2,.51)}
  if(f>=222&&f<=224){let w=K(f,222,49,223,329,224,502);rect(c,320-w/2,169,w,20,linear(c,320-w/2,0,320+w/2,0,'#21d24e','#b9db08','#edbf0c'),12);}
  if(f>=224&&f<283)alpha(c,U(f,223,226)*U(f,283,277),()=>waveform(c,f,false));
  if(f<283){
    const lum=K(f,222,.01,228,.15,232,.23,238,.38,242,.46,250,.59,255,.72,261,.79,266,.96,271,1);
    plate(c,b=>hot(b,"Let's hear them in action.",234,256+14*ease(f,276,280),15.5,172,lum,'#fff','#595959','GS450',11),K(f,222,5,228,.8,233,0,275,0,281,6),U(f,221,233)*U(f,282,277));
  }
  if(f<278)return;
  const rad=K(f,277,2,281,32,283,65,285,108,287,119,289,96,292,79,294,67);
  const ring=K(f,281,9,285,99,287,147,289,211,291,296,294,421);
  const angle=K(f,281,0,285,.05,288,.216,294,.76);
  alpha(c,U(f,277,282),()=>{
    const flare=K(f,280,0,285,.56,288,.76,291,.35,294,.01);
    glow(c,337,183,451,428,'#6ee420',flare*.24);
    glow(c,626,323,331,409,'#f5da09',flare*.64,.24);
    glow(c,28,13,215,198,'#156deb',flare*.58);
    // Two different focus planes: a halo that travels through the crop,
    // and a soft centre button. No hard rays through the button.
    const rho=ring*K(f,282,.90,286,.93,290,.946,294,.962);
    if(f>283)plate(c,b=>{b.beginPath();b.ellipse(320,180,rho,rho*.974,angle*.29,0,TAU);b.lineWidth=K(f,284,18,286,54,289,74,292,84,294,97);b.strokeStyle=linear(b,130,32,483,293,'#02ad83','#15ce36','#b7d70b');b.stroke()},K(f,283,10,287,23,291,31,294,35),U(f,283,286)*U(f,295,291)*.87);
    glow(c,319,180,411,355,'#0eaf30',.184*U(f,280,287));
    plate(c,b=>dot(b,320,179,rad*.993,linear(b,320-rad*.72,179-rad,320+rad*.46,179+rad,'#08bbaa','#54d32b','#bfdd00')),K(f,280,7.8,286,10.1,293,9.3),.974);
    // Scatter the after-image between focus planes. Broad sources melt
    // into one another rather than making a spoked wheel.
    const travel=U(f,279,284)*U(f,291,285);
    for(let i=0;i<8;i++){
      const a=i*TAU/8+angle*.87+.31*sin(3*i+.26*f),gap=min(193,max(10,rho-rad));
      const d=rad+gap*(.39+.2*cos(2*i+.49*f));
      glow(c,320+d*cos(a),179+d*sin(a),gap*.71+45,27+11*cos(4*i+.4*f),sin(a)>.27?'#bcdf16':'#11d66c',flare*.29,a+.22*sin(i+f*.31));
      // A short curved caustic: bend the streak as it exits the glass,
      // with the same feather as the disc. No polygon silhouette.
      const sign=sin(i*1.2+f*.17),dist=rad*.94+.67*gap,turn=a+.27*sign;
      const start=rad*.77,reach=gap*.61+rad*.66;
      glow(c,320+start*cos(a),179+start*sin(a),34+rad*.32,28+sign*12,'#023f28',travel*(.26+.12*sign),a-.55,'source-over');
      for(let j=0;j<=5;j++){
        const u=j/5,r=start+(dist-start)*u,az=a+(turn-a)*(1-(1-u)**2);
        glow(c,320+r*cos(az),179+r*sin(az),reach*.35+9,11+6*(1-u),i%3===0?'#95e41c':'#2bdf65',travel*(.129+.069*sign),az+.5*sign*(1-u));
      }
    }
    const spark=K(f,282,0,285,.44,287,1,289,1,294,.73);
    glow(c,320,180,65,63,'#bbe459',.39);
    glow(c,320,179,27,8,'#f5ffd0',.63*spark,angle);glow(c,320,179,8,27,'#f5ffd0',.63*spark,angle);
    plate(c,b=>icon(b,'add',320,179,24+6*spark,'#f8ffe8',angle,1.2),2.7,spark*.94);
  });
}
function giant(c,f){
  fill(c,'#010101');
  const y=K(f,295,399,297,357,301,311,305,297,309,290,313,280,316,271);
  const b=K(f,295,16,298,7,303,3.1,310,1.7,316,.6);
  for(let i=1;i<3;i++)title(c,'Describe it',320,y-i*93,143,649,blend('#222222','#010101',i*.22),{face:'GS600',a:U(f,299,307)/Math.pow(i,1.65),blur:1.45});
  plate(c,z=>title(z,'Describe it',320,y,143,650,'#fcfeff',{face:'GS600'}),b);
  // Clear the bottoms of the glyphs into diffused light, keep sharp caps.
  rect(c,0,y-72,640,245,linear(c,0,y-72,0,y+29,'#00000000','#04050587','#010101'));
  plate(c,z=>title(z,'Describe it',320,y+6,143,650,'#edffdf',{face:'GS600'}),14,.16);
  let intensity=K(f,295,.72,299,.97,306,1,316,1);
  for(let [x,col,w,h] of [[34,'#b92720',222,121],[160,'#eb9b26',208,96],[366,'#18b941',357,118],[574,'#4eca14',259,110]])glow(c,x,371,w,h,col,intensity,-.09,'source-over');
}
module.exports={ticker,action,giant,edgeLight,waveform};
