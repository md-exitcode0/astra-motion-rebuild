// TL at f317–909 | split heading, voice designer, three screen tests, two readings.
const {W,H,Q,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,noise,particles,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,icon,brand,pen,width,text,title,wave,hot,cursor,energy}=require('../lib/paint.cjs');
const {orb}=require('../lib/voices.cjs');
const {edgeLight,waveform}=require('./speech.cjs');
const {sin,cos,abs,min,max,PI,exp,round}=Math;
function describe(c,f){
  fill(c,'#010101');
  const a=K(f,317,0,339,0,348,.036,353,.09,359,.22,364,.371,372,.61,377,.92,400,1);
  if(a>0){
    const travel=K(f,337,326,356,308,371,260,380,0,400,6,436,24);
    const warm=K(f,357,0,369,.07,373,.25,378,.88,388,1,427,1,439,.91);
    alpha(c,a,()=>{
      glow(c,-42,travel*.67-53,545,499,'#1a5bd7',.96,0,'source-over');
      glow(c,151,-32,391,376,'#3b51b7',.77,-.24,'source-over');
      glow(c,625,46+travel*.36,389,412,'#63bb38',.95,0,'source-over');
      glow(c,547,66+travel*.21,165,344,'#58874b',.62,0,'source-over');
      glow(c,316+35*sin(.028*f),-44,317,397,'#bb822f',warm,.014,'source-over');
      glow(c,22,425,380,384,'#468afc',U(f,381,365)*.91);
      glow(c,186,384,498,239,'#396adc',U(f,375,365)*.64);
      glow(c,430,448,512,224,'#afa346',U(f,383,371)*.86);
      glow(c,-25,57,248,177,'#8b5094',warm*.47,.19,'source-over');
      if(f>385)fill(c,linear(c,0,20,0,360,'#00000000','#08070609','#03030366'));
    });
  }
  // At f317 the smaller headline comes from below; the snap left is f328.
  const x=K(f,317,208,321,207,325,201,327,192,328,129,329,116,331,111,336,108,348,104,355,103,359,94,365,76,371,66,381,61,395,59,428,58,436,54);
  const y=K(f,317,227,321,202,325,198,329,196,344,195,349,194,353,190,357,180,361,157,365,126,369,110,373,101,381,92,389,89,395,87,405,75,417,69,428,67,436,65);
  const s=K(f,317,1,345,1,352,.987,357,.957,361,.9,365,.79,371,.732,381,.70,395,.695,427,.695,436,.704);
  text(c,'Describe it',x,y,46*s,'#fff',{w:224*s,face:'GS450'});
  if(f>=331&&f<359){let a=U(f,331,332)*U(f,359,353);alpha(c,a,()=>{
    const x2=x+254*s;glow(c,x2,y-16*s,37*s,37*s,'#71ea22',.49);glow(c,x2,y-16*s,16*s,16*s,'#a0f92a',.73);dot(c,x2,y-16*s,5.3*s,'#d7fa5f');
    const rise=K(f,332,11,333,8,336,5,345,2,356,1);text(c,f<336?'Hear':'Hear it',x+289*s,y+rise,46*s,'#fff',{w:(f<336?102:138)*s,face:'GS450'});
  })}
  if(f<341)return;
  const bx=x+K(f,346,-10,370,-1,400,0),by=K(f,341,233,350,213,357,201,361,172,365,137,372,117,387,102,395,100,403,91,415,83,429,80,436,78);
  const bw=518*s/.695,bh=194*s/.695,k=bw/518;
  const screen=U(f,341,365);
  alpha(c,screen,()=>xf(c,bx,by,k,()=>{
    const focus=K(f,341,7.2,353,4,358,2.8,363,1.9,369,.85,373,0);
    if(focus>.08)c.filter=`blur(${focus*Q}px)`;
    rect(c,0,0,518,194,'#ffffff03',11,'#ffffff68',1.1);
    const x=17,sz=17.65;
    if(f<389)alpha(c,ease(f,353,363)*U(f,388,375)*.137,()=>{
      let hints=['A woman in her 70s. Smoky contralto, low pitch, phrasing','that slides in a soft New Orleans drawl, a knowing chuckle','and vowels she stretches like taffy.'];
      hints.forEach((h,i)=>text(c,h,x,32+i*23,sz,'#eee',{w:[452,459,283][i]}));
    });
    let sentence='A warm, low voice with a little rasp and a dry sense of',end='humor.';
    const t=round(K(f,369,0,373,1,377,7,380,9,389,20,395,25,404,36,417,46,420,52,421,53,427,59,430,61));
    let dim=U(f,369,374);if(t>0)alpha(c,dim,()=>{
      let tx=x,ty=31;
      for(const [str,n,weight,y,w] of [[sentence,t,'GS450',31,408],[end,t-sentence.length,'GS450',53,54]]){
        if(n<1)continue;
        let line=str.slice(0,n),len=w*width(c,line,sz,weight)/width(c,str,sz,weight);
        text(c,line,x,y,sz,'#fff',{face:weight,w:len});tx=x+len+2;ty=y;
      }
      if(t<59)rect(c,tx,ty-15,1.2,19,'#f9faff',.4);
    });
    const dy=K(f,384,301,404,282,410,255,417,219,428,207,433,207);
    const pressed=K(f,427,0,429,.05,432,.32,434,.52,436,.746,439,1);
    rect(c,0,dy,43,41,'#ffffff0a',12,'#656568',1.1);icon(c,'casino',21.5,dy+20.5,22,'#fff');
    rect(c,55,dy,216,41,'#ffffff05',21,'#707070',1.1);
    for(let [u,v,s] of [[77,21,14],[70,14,5.2],[70,27,5.3]]){c.save();c.filter='brightness(20)';brand(c,'gemini',u,dy+v,s);c.restore()}
    title(c,'Improve my prompt',174,dy+26.7,17.45,158,'#f4f4f4',{face:'GS450'});
    const xx=362;rect(c,xx,dy,156,41,blend('#101010','#c9c9c9',pressed),22,blend('#696969','#ccc',pressed),1.1);
    title(c,'Generate voice',440,dy+26.7,17.4,129,blend('#f7f7f7','#101012',pressed),{face:'GS450'});
  }));
  if(f>=391){
    const cx=K(f,391,532,395,509,405,478,413,464,417,465,424,483,430,496,435,499,439,504);
    const cy=K(f,391,372,395,334,405,225,413,199,417,203,424,243,428,267,435,283,439,288);
    cursor(c,cx-8,cy,K(f,393,1.21,420,1.29,429,1.38,432,1.14,436,1.36),'#357cf0',K(f,398,-.26,415,-.35,424,-.21,432,-.04));
  }
}
function testCard(c,f,i,y){
  if(y<-89||y>449)return;
  let strength=K(y,-90,0,-25,.12,0,.215,55,.415,111,.84,149,1,230,1,254,.88,303,.50,370,.27,405,0);
  if(i===0&&f<482)strength=1;
  const oy=y-79;
  alpha(c,Math.pow(strength,.82),()=>{
    rect(c,218,oy,501,158,linear(c,265,oy,265,oy+158,'#161616','#1f1f1f','#131313'),25,'#1f1f1f',.92);
    const emphasis=K(y,-60,.28,-12,.68,8,.77,59,.81,112,.87,155,1,242,1,280,.6,332,.33,430,.08);
    alpha(c,emphasis,()=>{
      let r=50.3;if((f>=449&&f<465)||(f>516&&f<528)||(f>580&&f<597))r+=2.35*energy(f);
      xf(c,305,y,1,()=>orb(c,f,0,0,r,true,i+1),0,.997+.032*cos(.28*f));
      text(c,'Option '+(1+i),385,y-12.5,34,'#f4f4f4',{w:i===0?129:138,face:'GS400'});
      const off=K(f,440,0,458,1,520,1);let a=U(f,439+i*65,458+i*65);
      wave(c,'Ready to play',383,y+33,27.15,161,.82+.18*a,{face:'GS400',tint:'#8e8e8e',col:'#a8a8a8',align:'left',blur:2.4,a:.7+.3*off});
    });
  });
}
// Shape the line at its final size. Vary the ink, not the advances, so
// the following words never twitch when a syllable opens.
function lightWords(c,line,x,y,size,span,f,keys,first=0,dim='#555555'){
  const face='GS450',ratio=span/width(c,line,size,face);
  let prefix='';
  for(const [j,word] of line.split(' ').entries()){
    const [on,off]=keys[first+j],tone=blend(dim,'#fafafa',U(f,on,off));
    text(c,word,x+width(c,prefix,size,face)*ratio,y,size,tone,{face,w:width(c,word,size,face)*ratio});
    prefix+=word+' ';
  }
}
function choices(c,f){
  fill(c,'#010101');
  // Motion is non-linear across the fold: the incoming option catches the old
  // one just off centre, then the gap closes to its resting height.
  const scroll1=K(f,440,248,443,220,448,185,451,175,456,169,460,176,477,176,490,176,496,172,501,158,504,139,508,92,512,39,517,14,522,6,529,1,545,0,555,-1,563,-19,569,-77,572,-145);
  const scroll2=K(f,440,482,479,458,494,435,501,412,504,375,508,287,511,239,515,202,519,183,525,170,532,176,544,176,556,175,563,157,566,138,570,92,573,38,577,16,588,-4,600,-6,653,-8,659,-20);
  const scroll3=K(f,545,433,555,406,563,377,568,329,570,294,573,243,575,217,580,187,587,170,592,176,615,176,649,176,653,174,659,161);
  for(const [i,h] of [scroll1,scroll2,scroll3].entries())if(i===0||f>465+i*10)testCard(c,f,i,h);
  const col=tint(f,439,'#0b5422',462,'#097139',493,'#0a6c32',508,'#058148',515,'#1c8391',526,'#2355a1',550,'#234b90',569,'#2555a4',579,'#443c36',589,'#694407',598,'#956d04',621,'#825f06',656,'#654907');
  const p=K(f,440,.33,453,.81,472,.96,510,1,548,.92,573,.72,600,.97,641,.91,659,.98);
  glow(c,673,178,172,244,col,p*.726,0,'source-over');glow(c,670,188,81,273,col,.67*p,0,'source-over');
  let n=f<514?0:f<577?1:2;
  // The first reader clips the pause, the second holds it, and the third
  // sustains the light on 'Well.' all the way through the long breath.
  const timing=[[[456,464],[463,471],[470,478],[477,484],[482,492]],
    [[515,535],[533,541],[540,549],[548,555],[552,565]],
    [[577,615],[613,624],[623,633],[633,642],[640,653]]][n];
  const opacity=min(U(f,440,452),K(f,511,1,514,.54,516,1,573,1,577,.48,580,1));
  plate(c,z=>{
    lightWords(z,'Well. This could',46,171.5,21,150,f,timing,0,'#343434');
    lightWords(z,'get interesting.',49,198.5,21,147,f,timing,3,'#343434');
  },K(f,440,8,454,.01,512,.01,514,2.5,518,0,572,.01,577,2.3,580,0),opacity);
}
function reading(c,f){
  fill(c,'#020202');const lift=K(f,660,18,666,11,674,2,688,0,819,0,822,-8,827,-41,831,-127,834,-251,836,-290,838,-340);
  alpha(c,U(f,837,827),()=>xf(c,0,lift*.50,1,()=>edgeLight(c,f,true)));
  waveform(c,f,true);
  xf(c,0,lift,1,()=>{
    for(let i=0;i<2;i++){
      const y=268+23*i,w=i===0?78:103;
      rect(c,275-w,y-13.8,w,19.3,'#191919',10,'#252525',.7);
      title(c,i?'<composed>':'<relaxed>',275-w*.5,y,13.5,w-16,'#656565',{face:'GS450'});
    }
    const r=[[661,665],[663,671],[669,678],[675,683],[680,689],[686,696]];
    const s=[[722,730],[728,740],[738,749],[749,761],[759,773],[773,781],[780,793],[799,817],[811,822]];
    lightWords(c,'I stepped into the living room.',289,268,14.45,193,f,r);
    lightWords(c,'Sunlight filled the space with a',288,291,14.45,200,f,s);
    lightWords(c,'warm, brilliant glow.',288,309,14.45,131,f,s,6);
  });
  if(f<668){const bx=K(f,660,161,661,141,663,87,665,32,667,-22);plate(c,z=>{
    rect(z,bx-320,-10,320,400,'#2d2d2d');
    for(let i=0;i<6;i++){const x=bx-35,y=30+i*62;dot(z,x,y,15,i===2?'#9f3134':'#585858');icon(z,i===2?'mic-fill':['chat','code','mic','smart_toy','tune','bookmark'][i],x,y,16,'#eee')}
  },3.8);if(f===660)cursor(c,618,272,1.28,'#4f8bf2')}
}
function finish(c,f){
  const m=U(f,835,843);
  // Carry the amber spill through the first beat of 'you' before the blue
  // corners take over. The next two words arrive in reverse screen order.
  glow(c,633,34,194,445,'#efb60a',.27*U(f,851,836),.04,'source-over');
  for(let i of [0,640]){
    glow(c,i,410,367,273,'#0a368a',m*.40);glow(c,i,-21,327,185,f<870?'#0c5090':'#0d3b8e',m*.335);
  }
  glow(c,338,381,302,109,'#86661c',.14*m);
  if(f<874){
    const y=K(f,835,230,839,220,841,197,844,130,849,112,864,112,871,114);
    const x=K(f,835,226,841,227,847,236,849,231,854,139,858,108,863,102);
    const xx=K(f,837,648,841,434,844,338,849,306,854,246,861,234,864,233,868,190,873,167);
    const xxx=K(f,838,263,841,265,844,268,849,320,854,362,858,366);
    const ink=K(f,835,0,836,.16,837,.295,839,.50,841,.63,844,.77,849,.97,852,1);
    if(f<=868){
      const t=f<862?'you':f<865?'yo':'y',s=K(f,835,1.34,837,1.26,839,1.16,841,1.068,844,1,849,.942);
      const lift=K(f,835,214,838,214,840,206,841,197,842,178,843,145,844,130,849,112);
      text(c,t,x-2-88*(s-1)*U(f,849,844),f<849?lift:y,112*s,'#fff',{face:'GS450',a:ink,w:t.length*59.8*s});
    }
    if(f>=841&&f<866)text(c,f<864?'can':'ca',xx-4,207,105,'#fff',{w:f<864?164:112,face:'GS450',a:ink});
    if(f>=840)text(c,f>871?'al':'also',xxx-3,K(f,840,361,841,352,842,329,844,310,849,303,865,303,867,298,871,266,874,230),106,'#fff',{w:f>871?85:181,face:'GS450',a:ink*U(f,874,871)});
    if(f>=865&&f<874){let label=f<866?'cr':f<869?'cre':f<871?'crea':'create';text(c,label,xx,K(f,865,207,869,205,874,172),K(f,865,104,870,95,874,69),'#fff',{face:'GS450',w:K(f,865,104,866,148,868,175,870,233,873,195)})}
  }else if(f<894){
    const y=K(f,874,183,877,175,883,161,887,155,890,149,893,139);
    const tone=tint(f,874,'#4287fa',880,'#5baef9',887,'#c3faff',892,'#fff');
    text(c,'create',197,y,68,tone,{face:'GS450',w:201});text(c,f===874?'al':'a',411,y,68,blend(tone,'#ffffff',U(f,875,882)),{face:'GS450',w:f===874?57:39});
    title(c,'voice',321,y+69,68,161,blend(tone,'#fff',U(f,874,880)),{face:'GS450'});
    glow(c,312,413,560,102,'#3c83f6',.41);
  }else{
    const y=K(f,894,254,895,243,897,232,900,224,905,215,909,199);
    glow(c,575,103,332,347,'#0c4984',.37);glow(c,330,318,351,255,'#2c1e05',.33);
    text(c,'from',81,y,109,'#fff',{w:235,face:'GS450'});
    if(f>895)text(c,'your',336,K(f,895,303,897,254,900,233,905,219,909,202),109,'#fff',{w:223,face:'GS450',a:U(f,895,897)});
  }
}
module.exports={describe,choices,reading,finish};
