// MarkKnd BR 20.13 s to the abrupt end. Independent horizontal pan and
// vertical substitution; the multicolor landing drifts under motionless type.
const {W,H,Q,TAU,C,S,L,U,K,ease,rgba,blend,hexAlpha,tint,noise,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,pen,width,text,title,wave,createCanvas}=require('../lib/paint.cjs');
const {min,max,abs,sin,cos,floor,PI,pow,round,exp}=Math;
// Text reveal: a 3x wide, 5-tint front with simultaneous defocus, in text-local coordinates.
function sweep(c,label,x,y,w,size,t,accent,dim='#444446',lit='#fff',blur=0,reverse=false){
  if(t<=0||t>=1)return text(c,label,x,y,size,t>=1?lit:dim,{face:'GS450',w,blur});
  xf(c,x,y,w/width(c,label,size,'GS450'),z=>{
    pen(z,size,'GS450');const ww=z.measureText(label).width,front=2*ww*(C(t)-1);
    const g=linear(z,reverse?ww-front:front,0,reverse?-front-2*ww:front+3*ww,0,[0,lit],[.3333,lit],[.4,blend(lit,accent,.59)],[.45,accent],[.5,accent],[.55,blend(accent,dim,.23)],[.6,blend(accent,dim,.53)],[.6667,dim],[1,dim]);
    const b=blur+.92*(1-t);if(b>.1)z.filter=`blur(${b*Q}px)`;z.fillStyle=g;z.fillText(label,0,0);
  },0,1);
}
function pick(c,f){
  if(f<635){
    const z=K(f,603,1.74,605,1.54,608,1.306,612,1.15,618,1.047,628,1,634,.999);
    const m=K(f,603,0,605,.23,607,.54,610,.765,615,.94,625,1,634,1);
    title(c,'Pick',320,181+49*z,135.5*z,232*z,'#fff',{face:'GS450',a:m,blur:K(f,604,3.3,608,.8,615,0)});return;
  }
  if(f===635){title(c,'Pick',320,214,93,161,'#fff',{face:'GS450'});return}
  const pos=K(f,635,246,638,250,641,246,644,233,647,180,650,119,655,87,657,78,659,55,662,-8,665,-76,668,-116,672,-142,674,-192,676,-252,679,-376,682,-407,686,-432,690,-439,694,-442);
  const scale=K(f,635,1.11,637,.96,643,1,660,1,682,1,691,.985,694,.911);
  const labels=[['Pick',0,146,'#4989fd',634,647,646,649],['your',151,171,'#0adc70',642,653,659,665],['dream',330,238,'#ffbb2a',659,671,675,682],['domain',630,264,'#f3424b',678,688,694,698]];
  camera(c,320,179,scale,()=>{
    for(const [str,x,len,col,start,on,off,end] of labels){
      const active=U(f,end,off);let left=pos+x;
      if(left>660||left+len<-25)continue;
      const dim=blend('#080808','#38383a',U(f,635,642));
      const lit=blend(dim,'#fff',active);
      // Here, unlike the closing invitation, the spectral edge catches
      // the final letter first and travels against the camera direction.
      const m=str==='Pick'?K(f,636,.18,638,.34,640,.534,642,.655,645,.778,648,.86,651,1):
        str==='your'?K(f,646,0,648,.25,650,.484,653,.64,656,.732,660,.812,664,1):
        str==='dream'?K(f,660,0,662,.22,664,.442,667,.616,670,.72,674,.78,679,.849,681,1):
        K(f,676,0,679,.253,682,.51,685,.696,689,.85,691,.95,694,1);
      sweep(c,str,left,210,len,83.8,m,blend(dim,col,active),dim,lit,.21,true);
    }
  });
}
function suffix(c,f){
  const k=K(f,695,1.24,696,1.13,699,1.074,705,1.028,718,.989,748,.97,762,.954,771,.91,776,.86,780,.70,784,.56);
  const left=K(f,695,30,696,46,699,71,704,83,709,88,720,95,748,102,765,109,771,117,776,130,780,166,784,213);
  const fullw=K(f,695,433,696,409,699,377,704,357,709,348,720,339,748,329,765,316,771,305,776,287,780,229,784,178);
  let amount=K(f,695,1,777,1,779,.64,781,.19,783,0);
  alpha(c,amount,()=>{
    const y=179+13*k;
    xf(c,left,y,fullw/width(c,'yourdreamdomain.',42.2*k,'GS450'),z=>{
      pen(z,42.2*k,'GS450');const w=z.measureText('yourdreamdomain.').width;
      const pos=K(f,695,.39,697,.17,700,-.16,703,-.47);
      z.fillStyle=linear(z,w*(pos-.38),0,w*(pos+.36),0,'#74adff','#9ac8fc','#fdfdff');z.fillText('yourdreamdomain.',0,0);
    },0,1);
    const x=left+fullw+K(f,695,54,698,35,704,24,711,17,738,16,771,13,780,12);
    const vals=['com','design','finance','beauty','tech','app'];
    const lengths=[82,124,133,132,85,75];
    // The jump at 748 is intentional: the last two extensions trade places
    // in a single ratchet, then drift a few pixels to a stop.
    let lift=K(f,710,0,712,-2,716,-34,722,-41,724,-47,728,-73,733,-82,736,-108,739,-121,742,-145,745,-162,747,-163,748,-183,750,-191,755,-197,764,-200,777,-201);
    for(const [i,label]of vals.entries()){
      const on=[690,711,724,732,740,746][i];if(f<on)continue;
      const inAt=U(f,on,on+(i===0?4:3));const exit=i===5?0:U(f,[711,723,732,739,746][i],[717,729,739,744,749][i]);
      let ypos=y+(lift+40*i)*k;
      const a=i===5?inAt:inAt*U(f,764+i*2.5,752+i*3.3);
      if(ypos<-4||ypos>255||a<=0)continue;
      const tone=blend('#21d95c','#373739',exit);
      alpha(c,a,()=>xf(c,x+lengths[i]*k,ypos,1,()=>{
        const n=i===0?K(f,694,.13,695,.285,699,.524,705,.675,710,.893,714,1):K(f,on,.06,on+2,.32,on+5,.61,on+8,.81,on+22,1);
        const w=lengths[i]*k,face='GS450',sz=42*k,native=width(c,label,sz,face);
        const bound=native*(1-n*1.42);
        c.scale(w/native,1);pen(c,sz,face);
        c.fillStyle=linear(c,-native+bound-native*.28,0,-native+bound+native*.23,0,blend('#4084dd',tone,exit),blend('#ff6833',tone,exit),tone);c.fillText(label,-native,0);
      }));
    }
  });
}
// The four circles are real solid shapes before the lens opens. Once their
// rims have overlapped, the same color families are the mesh control points.
function circles(c,f){
  if(f<769)return;
  const cyan='#21a8cc',green='#1fd261',red='#e63750',yellow='#e9d822';
  const draw=b=>{
    dot(b,K(f,769,-50,771,16,773,170,775,302,779,430,782,547,784,605,786,664,789,561,793,485,800,302),K(f,769,78,771,184,773,289,775,354,777,392,779,398,783,280,786,104,789,40,793,-28,800,-210),K(f,769,19,777,21,782,40,788,83,792,109,797,170),red);
    dot(b,K(f,774,6,777,104,780,209,782,315,785,469,789,607,793,646,797,593,802,490),K(f,774,-46,777,142,780,328,783,387,787,356,790,282,793,187,798,34,801,-11),K(f,774,18,779,22,783,31,788,56,791,71,793,91,795,124,798,205,801,321),cyan);
    dot(b,K(f,775,907,777,838,780,671,783,522,785,460,788,430,791,392,795,309,801,99),K(f,775,428,777,278,780,135,783,45,785,13,788,-6,791,-19,796,-67,801,-225),K(f,775,178,780,205,784,219,788,204,790,190,796,168,801,198),yellow);
    dot(b,K(f,780,173,781,150,783,109,785,56,789,65,794,145,799,235),K(f,780,-224,781,-161,783,45,785,163,788,221,793,269,799,338),K(f,781,194,783,199,785,260,789,337,795,406,800,494),green);
  };
  const blur=K(f,781,0,783,2.9,785,7.7,787,10.2,789,11,793,17,796,29,799,49);
  // Focus the individual discs, *then* crop. A blurred screen-sized
  // texture samples transparent pixels along the four edges of the pane.
  if(blur>.05){
    scope(c,()=>{c.filter=`blur(${blur*Q}px)`;draw(c)});
    if(f>=789){
      glow(c,420-16*(f-789),-3,254,226,yellow,.26,0,'source-over');
      glow(c,554-14*(f-789),-2,142,167,red,.77,0,'source-over');
    }
  }else draw(c);
}
// Wave gradient: aspect-correct wave warp plus a slowly rotating four-corner
// blend. A per-pixel pass on the CPU, seekable at 30fps.
const raster=createCanvas(384,216),ctx=raster.getContext('2d'),data=ctx.createImageData(384,216);
function finishField(c,f){
  const t=(f-793)/30, phase=1-exp(-max(0,t)*1.11);
  const top=rgba(tint(f,791,'#f0dd28',801,'#eab633',809,'#da8370',817,'#c466ab',834,'#ac5dda',853,'#8672ef',909,'#5785f0'));
  const lower=rgba(tint(f,791,'#15d468',804,'#69d952',814,'#c8d12a',825,'#ebb924',831,'#ef8c29',845,'#e5673c',871,'#df4558',909,'#db3a80'));
  const mid=rgba(tint(f,792,'#dec937',801,'#b9ac48',809,'#dd8e3d',821,'#e74b6a',839,'#c94b9b',858,'#b057bd',909,'#9167dd'));
  const right=rgba(tint(f,791,'#23a8c9',799,'#1ba7c9',806,'#1db6b0',817,'#1ac976',834,'#1ece69',868,'#21d16a',909,'#29d36e'));
  const blueX=K(f,790,1.34,796,.86,800,.65,808,.477,817,.398,831,.327,862,.27,909,.217);
  const heat=K(f,795,0,801,.09,808,.51,815,.903,826,1,909,1);
  const twirl=K(f,793,.43,806,.33,822,.17,855,.077,909,.042);
  const pp=data.data;
  const cols=[top,mid,lower,right,{r:31,g:210,b:98},{r:49,g:135,b:247}].map(q=>[q.r,q.g,q.b]);
  for(let y=0;y<216;y++){
    let v=y/215,yy=(v-.5)*.5625;
    for(let x=0;x<384;x++){
      let u=x/383,xx=u-.5;
      let a=.56*sin((xx+.8*yy)*2.9+t*.73+.38)+.1*sin(xx*6+yy*4-t*.47);
      a*=twirl;
      let px=cos(a)*xx-sin(a)*yy+.5,py=(cos(a)*yy+sin(a)*xx)*1.78+.5;
      let j=4*(x+384*y);
      let sx=S((px-(.125+(.071+.028*phase)*(1-v)))/.459);
      let transverse=S((py+.031)*1.46),lift=S((py-.453)/.642);
      let warm=heat+(1-heat)*(1-S((v-.149)/.54));
      let az=exp(-(((px-blueX+.091*py)/.276)**2)-((py+.05)/.483)**2)*S((f-797)/18)*.87;
      const front=S(U(f,794,799))*U(f,809,799),rain=exp(-(((u-.62)/.122)**2)-((v+.004)/.38)**2)*front;
      const tail=S(U(f,801,816)),gold=tail*exp(-(((u-(.29+.057*U(f,831,903)))/.145)**2)-((v-1.08)/.444)**2);
      const cool=S((u-.46)/.41)*U(v,.67,.23)*U(f,822,803);
      let g=S((u+v*.14-.62+phase*.11)/.53);
      let grain=(noise(x,y)-.5)*2.35;
      for(let m=0;m<3;m++){
        const base=L(L(cols[0][m],cols[1][m],transverse),cols[2][m],lift);
        const plane=L(cols[4][m],cols[3][m],S(.68+u*.44-py*1.1));
        let col=L(L(cols[4][m],base,warm),plane,sx);
        col=L(col,cols[5][m],az);
        col=L(col,cols[4][m],g*.19);
        col=L(col,[29,158,222][m],cool*.48);
        col=L(col,[209,104,84][m],rain*.89);
        col=L(col,[163,222,64][m],gold*.84);
        const wing=exp(-(((u-.55)/.19)**2)-((v-.06)/.32)**2);
        col+=wing*tail*[-12,-11,24][m];
        if(f>805)col+=S((f-805)/24)*S((u-.6)/.5)*v*[20,4,9][m];
        col+=tail*S((v-.34)/.67)*(1-S((u-.16)/.24))*[21,13,-10][m];
        pp[j+m]=col+grain;
      }
      pp[j+3]=255;
    }
  }
  ctx.putImageData(data,0,0);alpha(c,S(U(f,793,801)),()=>image(c,raster,0,0,640,360));
}
function invitation(c,f){
  if(f<784)return;
  const size=K(f,785,75,788,66,792,58,796,52,800,50.1,808,42.2,817,38.3,824,33.4,828,33,831,34.5,841,34.9);
  const total=K(f,785,354,789,301,792,265,797,232,804,213,815,198,824,164,828,165,833,187,841,214);
  const next='ai.studio/build';
  if(f<=830){
    const k=total/231,base=178+size*.34;
    xf(c,320-total/2,base,k,()=>{
      for(let [s,x,w,on,hit] of [['Try',0,59,782.2,787],['it',71,22,787.4,790],['today',105,126,794.8,795.7]]){
        const n=U(f,on,on+3.5);if(n<=0)continue;
        const a=U(f,on,on+(s==='today'?6.9:3.45));alpha(c,a,()=>sweep(c,s,x,-2+(1-n)*3,w,47.3,U(f,hit,hit+3.35),'#f68766','#ee5945','#fafdf7',.42+.63*(1-n)));
      }
    },0,size/47.3);return;
  }
  if(f>=846){
    title(c,next,320,192.5,34.6,218,'#fcfdfb',{face:'GS400',blur:.34});
    return;
  }
  // Clear the old line on the edit, then open slots in the new one.
  // Reserving the unlit advances avoids collisions during the reveal.
  const order=[830,836,844,837,834,832,831,830,830,838,834,836,841,832,840];
  const span=K(f,831,197,834,209,840,217,843,218),sz=34.6,face='GS400';
  const ratio=span/width(c,next,sz,face);
  for(const [i,ch]of [...next].entries()){
    const u=U(f,order[i],order[i]+1.24);if(!u)continue;
    const cw=width(c,ch,sz,face)*ratio;
    const tx=320-span*.5+width(c,next.slice(0,i+1),sz,face)*ratio-cw;
    text(c,ch,tx,192.5+2*(1-u),sz,'#fcfdfb',{face,a:u,w:cw,blur:.34+1.27*(1-u)});
  }
}
function choose(c,f){
  if(f<695){pick(c,f);return}
  if(f<784)suffix(c,f);
  if(f>=769&&f<800)circles(c,f);
  if(f>=792)finishField(c,f);
  if(f>=784)invitation(c,f);
}
module.exports={choose};
