// BL: 14:17–30:09. Every state is on one input's path until frame 777.
const {W,H,Q,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,art}=require('../lib/paint.cjs');
const {flatBrand,shine,pill,toolbar,badge,forkBadge}=require('../lib/chrome.cjs');
const {tabs,menu}=require('./drawer.cjs');
const {min,max,round,abs,sin,cos,PI}=Math;
const tones=['#3783ff','#10c4db','#23c154','#f5ce03','#ff883d','#ed4543','#657cf4','#3783ff'];
function hand(c,f){
  if(f<620||f>=678)return;
  const x=K(f,621,452,625,421,631,368,638,352,649,349,655,354,661,346,664,334,667,306,670,238,675,158);
  const y=K(f,621,391,625,309,631,228,638,207,649,204,655,201,661,188,664,166,667,119,670,0,675,-144);
  const k=K(f,621,1.75,635,1.77,644,1.58,650,1.25,656,1.58,666,1.78,677,1.7);
  cursor(c,x,y,k,'#327ff4',K(f,624,-.3,636,-.15,652,-.15,663,.02,677,.16));
}
function vanity(c,f){
  // There are two more frames on the 1× field before the macro jump.
  if(f>=467&&f<470)f=466+(f-466)*.324;
  const x=K(f,437,222,441,199,447,181,453,174,462,166,466,154,467,148,468,222,470,195,473,187,479,181,487,177,496,169,502,153,508,122,515,101,526,98,531,98,535,127,540,132,545,122,551,84,558,60,571,56,598,56,605,58,612,62,620,76,625,100,627,110);
  const y=K(f,437,160,462,160,467,157,468,139,473,132,481,129,498,128,526,128,532,130,538,141,544,144,626,144);
  const h=K(f,437,38.5,460,38.5,467,46,468,91,474,107,481,113,495,115,530,115,535,96,541,82,545,79,626,79);
  const w=K(f,437,304,460,303,467,325,468,719,474,781,488,804,531,801,534,574,538,461,542,405,548,387,626,387);
  const size=K(f,437,18,464,18,467,22,468,54,474,60,481,61,517,63,531,61,539,48,544,44.6,626,44.5);
  const level=K(f,437,.37,465,.39,473,.53,489,.65,525,.71,538,.57,546,.52,567,.69,605,.66,626,.76);
  const rad=K(f,437,8,462,8,480,17,531,19,541,15,616,15,625,15,627,15);
  const p=K(f,437,.68,455,.91,470,.69,480,.81,495,.96,509,1.26,528,1.44,545,1.96,560,2.37,577,2.49,590,2.688,600,2.862,617,3.25,626,3.36);
  // Pull towards the left corner, not scale about the field centre. As
  // the validation mark arrives the rainbow contracts to a teal fringe.
  const settle=ease(f,533,552)*U(f,627,620);
  const sea=['#388dd2','#12b8bd','#21b76a','#8fcf29','#f9ad25','#ef7c63','#786cdc','#388dd2'];
  const green=['#249fa4','#32bc78','#51b642','#8aba45','#e1bf28','#ff7a36','#667dea','#249fa4'];
  const cols=tones.map((col,i)=>blend(col,blend(sea[i],green[i],U(f,557,611)),settle));
  const angle=L(.57*sin(.087*f)+.21,1.39+.25*sin(f*.044),settle);
  const phase=L(p,2.91+.11*U(f,540,619),settle);
  shine(c,x,y,w,h,rad,phase,level,{angle,cols,stroke:K(f,437,1,467,1,481,3.1,532,2.8,545,1.75),span:K(f,437,5,467,6,490,13,529,11,541,8,565,23,614,29,626,30),fill:'#010101'});
  const labelS=K(f,461,13.45,467,14.5,469,38,481,43.5,525,45.6,540,34,545,31);
  if(f<547)text(c,'App URL',x+labelS*.22,y-6*labelS/13.45-12.2*U(f,465,476),labelS,'#a5a5a8',{face:'GS450',w:4.26*labelS,a:U(f,547,545),blur:1.7*U(f,545,547)});
  let letters=f<475?'atelier-menu-studio':'atelier'.slice(0,+(f>=480)+(f>=486)+(f>=491)+(f>=496)+(f>=501)+(f>=507)+(f>=513));
  let start=K(f,437,9,462,9,468,28,503,31,530,34,542,20,590,18);
  if(f>=550&&f<623){
    const reveal=K(f,550,.74,552,.87,555,.32,561,0,611,0,619,.42,622,.91);
    const tone=blend('#636366','#a0a0a5',reveal);
    text(c,'.ai.studio',x+w+13,y+h*.625,30.6,tone,{face:'GS400',w:136,blur:.16+.63*reveal});
  }
  if(f>=533&&f<622)text(c,'Available',x+14,y+h+K(f,534,64,538,47,542,41,554,34,604,33,614,36,623,55),K(f,534,26,543,22.1),'#52cf74',{face:'GS450',w:K(f,534,116,546,96),a:U(f,532,534)});
  clip(c,x,y,w,h,rad,()=>{
    const len=letters.length?width(c,letters,size,'GS450')*(f<467?.978:.94):0;
    const tx=x+start,base=y+h/2+size*.334;
    text(c,letters,tx,base,size,'#ededed',{w:len,face:'GS450',a:f<475?U(f,475,470):1});
    if(f>=475&&f<=538)rect(c,tx+len+2,y+h*.195,2.8,h*.625,'#fff',1);
    if(f>=616)rect(c,x-2,y-2,(w+4)*K(f,616,0,620,.14,621,.23,622,.36,623,.489,625,.697,627,.83),h+4,'#fff',16.2);
  });
  hand(c,f);
}
function deployment(c,f){
  const bounce=K(f,627,1,638,1,641,.992,643,.961,644,.922,646,.904,649,.902,652,.914,654,.935,655,.971,657,.992,659,1,663,1.006,668,1);
  const w=386*bounce,h=77.8*bounce;let cx=K(f,627,300,631,310,640,317,657,318,667,320);
  const cy=K(f,627,183.3,755,183.3,759,180,764,175,769,168,774,152,776,140);
  const x=cx-w/2,y=cy-h/2;
  const outline=K(f,627,.57,632,.79,641,.62,650,.58,655,.68,663,.47,678,.285,689,.29,693,.335,718,.307,776,.42);
  const rad=K(f,627,15,639,17,656,18,675,21,691,22,708,22);
  const spread=K(f,627,35,640,37,655,39,670,33,695,29,729,31,774,32);
  // The field's fast colour roll decelerates and folds along the short
  // axis as the button turns black. The two rims drift independently.
  const halo=K(f,627,.031,641,-.011,656,.02,671,.013,690,-.003,716,.006,737,.022,762,.01,777,-.023);
  const turn=K(f,627,1.31,641,1.41,657,1.46,679,1.51,695,1.483,718,1.502,741,1.48,765,1.472,777,1.45);
  const warm=['#ff8729','#ffab2c','#99be52','#39ad69','#f96d33','#fa6341','#b14842','#438edd','#ff8729'];
  const press=['#e65636','#ce4544','#ddbb2e','#f9af33','#b14544','#a283ac','#39abbc','#218fc1','#e65636'];
  const release=['#386ddb','#327fbf','#147aa3','#e8bd41','#1c84ca','#19a5ac','#1dab56','#14aaa1','#386ddb'];
  const teal=['#13a473','#1bb797','#2689a2','#d59352','#19b952','#0fbc54','#ebc221','#16c255','#13a473'];
  const ready=['#6bb252','#42ba58','#10b68c','#2794cb','#68bd34','#afd924','#ec8b23','#369ece','#6bb252'];
  const cols=warm.map((v,i)=>tint(f,633,v,642,press[i],657,release[i],675,teal[i],693,teal[i],718,ready[i]));
  shine(c,x,y,w,h,rad,halo,outline*1.13,{cols,angle:turn,stroke:1.89,span:spread,fill:'#010101'});
  if(f>674){
    const a=U(f,674,684),drift=sin(f*.091)*34;
    glow(c,235+drift,cy-46,309,57,'#0bca74',a*.097);
    glow(c,295-drift,cy+46,218,48,'#a9bd32',a*.093);
    glow(c,502+drift*.4,cy+5,84,122,'#3490e4',a*.124);
    glow(c,489+drift*.18,cy+49,144,66,'#ed6929',a*U(f,679,698)*.118,0,'screen');
  }
  clip(c,x,y,w,h,rad,()=>{
    if(f>=679){let update=f>=735;const yy=K(f,679,113,685,62,689,3,691,-7,699,-2,705,0,734,0,735,-8,745,0,770,0);
      title(c,update?'Publishing your app':'Setting up domain',cx,cy+7.5+yy,31.9,update?296:270,'#fcfcfc',{face:'GS450'});
    }
    if(f<696){
      const bottom=K(f,627,1,678,1,682,.87,685,.67,687,.405,691,.072,695,0);
      rect(c,x,y,w*K(f,627,.83,631,.949,635,1),h*bottom,'#fff',f<636?11:0);
      const shift=K(f,627,42,631,30,635,2,639,0,676,0,682,-36,687,-68,692,-86);
      clip(c,x,y,w,h*bottom,0,()=>wave(c,'Publish your app',cx,cy+9*bounce+shift,32.8*bounce,240*bounce,U(f,630,635),{face:'GS500',tint:'#7283a1',col:'#0d0d0d',blur:2,overlap:11}));
    }
  });
  hand(c,f);
}
function flight(c,f){
  let y=K(f,777,201,782,194,793,188,815,184,828,181,835,180);
  glow(c,326,y+2,152,174,'#ef8419',K(f,777,.13,794,.31,811,.18,820,.44,831,.16));
  const s=K(f,777,117,787,127,803,128,831,128);
  xf(c,320,y,s/128,()=>{
    rect(c,-64,-64,128,128,linear(c,0,-64,0,64,'#090909','#030303'),26,'#2e2e2e',1.3);
    clip(c,-64,-64,128,128,26,()=>{
      const vx=K(f,777,0,785,-6,793,-15,802,-20,807,-20,812,-12,815,4,818,32,821,74,825,126);
      const t=U(f,777,789),ir=K(f,777,0,781,3,785,27,790,52,797,65,802,69,807,69,816,74,821,74);
      if(f>777&&f<784)dot(c,2,6,3,'#fafafa');
      if(f>=805&&f<834){
        const p=K(f,805,0,816,.42,822,1,826,.78,835,.52);let lx=vx-32;
        glow(c,lx,-lx,91,31,'#ff6c41',p,-.8);glow(c,lx,-lx,72,14,'#ffa760',p,-.81);
        const basis=K(f,806,-70,812,-61,819,-42,822,-14,825,-1,832,0);
        // The coral mark is born in the exhaust and rolls back to the centre.
        if(f>810&&f<823){
          const u=U(f,810,818)*U(f,823,820);
          scope(c,()=>{c.lineCap='round';line(c,basis,-basis,lx+4,-lx-4,12.8*u,linear(c,basis,-basis,lx+4,-lx-4,'#e64b5a','#ff804b','#ffdd8d'))});
        }
        let size=K(f,810,9,818,25,822,60,825,54,831,38,835,35);
        xf(c,basis,-basis,1,()=>{
          dot(c,0,0,size,'#e64b5a');
          for(let i=0;i<4;i++)dot(c,cos(f*.142+i*1.57)*size*.56,sin(i*1.57+f*.142)*size*.56,size*(.4+.23*U(f,833,825)),'#e64b5a');
        },-.71,1+.64*U(f,828,818));
      }
      if(f<=823&&ir>1)alpha(c,t,()=>icon(c,'rocket_launch',vx,-vx,ir,'#f9f9fa'));
      if(f>=830){const p=U(f,830,836);dot(c,0,0,35.2,'#de4657');alpha(c,p,()=>icon(c,'restaurant',0,0,47,'#fff'))}
    });
  });
}
function sky(c,f){
  const a=K(f,841,0,847,.01,850,.053,854,.21,859,.735,864,.981,870,1,909,1);
  const dx=K(f,838,-47,857,11,874,0,892,-21,909,-37);
  // A shallow, luminous atmosphere with red and gold above cool light.
  // Composite the full-width bands bottom to top, not a ring of light spots.
  alpha(c,a,()=>{
    rect(c,-410,-265,1480,600,linear(c,-12+dx,0,660+dx,0,[0,'#377bec'],[.225,'#8175de'],[.38,'#9c6ad7'],[.54,'#d74075'],[.651,'#eb5532'],[.781,'#f7ca21'],[.94,'#36bf5c'],[1,'#26876d']));
    rect(c,-410,-265,1480,490,linear(c,0,-60,0,219,[0,'#04060dff'],[.31,'#1114209d'],[.59,'#12141637'],[.84,'#160c0a04'],[1,'#00000000']));
    glow(c,118+dx,36,321,175,'#b22159',.76,-.11,'source-over');
    glow(c,311+dx,39,363,198,'#ff6616',.87,-.09,'source-over');
    glow(c,555+dx,44,304,158,'#80ce31',.62,-.20,'source-over');
    glow(c,455+dx,97,241,171,'#ffbb18',.31,-.03);
    glow(c,255+dx,139,208,202,'#f42487',.34,-.13,'source-over');
    glow(c,652+dx,91,184,200,'#378ace',.54,.37,'source-over');
    glow(c,75+dx,191,295,132,'#2e87ef',.73,-.077,'source-over');
    glow(c,191+dx,169,209,137,'#9565e2',.44,-.094,'source-over');
    rect(c,-410,-295,1480,470,linear(c,0,-67,0,166,[0,'#030408eb'],[.69,'#0804103a'],[1,'#08081700']));
  });
  const crest=K(f,823,375,826,244,828,205,831,192,837,182,845,184,863,185,890,181,909,177);
  dot(c,320,crest+1515,1515,'#181818');
}
function panel(c,f){
  sky(c,f);
  if(f<835)flight(c,f);else{
    const settle=K(f,834,.99,843,1.01,855,1,889,1,901,.993);
    xf(c,320,180,settle,()=>{
      rect(c,-64,-64,128,128,'#080808',25,'#303032',1.4);
      dot(c,0,0,35.1,'#e24857');icon(c,'restaurant',0,0,47,'#fff');
    });
  }
  wave(c,'Atelier Menu Studio is published',320,301,31.5,489,K(f,833,0,836,.048,842,.199,853,.568,857,.68,863,.836,867,.956,874,1),{face:'GS450',blur:4.1,tint:'#ffe4bc',overlap:9});
  if(f>=892){
    pill(c,77,373,229,52,'Visit','#353535','#efefef',null,21.4,{icon:'language',w:46});
    pill(c,321,373,240,52,'Republish','#202020','#eee','#494949',21.4,{icon:'refresh',w:96,lw:1.8});
    rect(c,77,459,485,370,'#1c1c1c',18,'#373737',1.6);
    for(let [i,name,value] of [[0,'Status','Ready'],[1,'App URL','atelier.ai.studio'],[2,'Access','Anyone with the link']]){
      let y=519+i*104;text(c,name,106,y,22.4,'#969696');text(c,value,i===0?130:106,y+40,23.2,i===1?'#93bcfc':'#eee',{face:'GS450'});
      if(i===0)dot(c,112,y+33,6,'#30b764');if(i===1)icon(c,'content_copy',298,y+33,21,'#bbb');
    }
  }
}
function launched(c,f){
  if(f<=891){panel(c,f);return}
  let k=K(f,891,1,898,.962,901,.928,903,.899,905,.796,906,.723,907,.615,908,.497,909,.407);
  let x=K(f,891,320,898,331,901,340,903,348,905,363,906,377,907,399,908,421,909,434);
  let y=K(f,891,180,898,175,901,172,903,169,905,163,907,151,909,138);
  let w=K(f,891,768,901,704,902,682,904,641,905,606,906,552,907,464,908,373,909,318),left=x-w/2,top=y-290*k;
  if(left>0){
    const landing=K(f,901,29,904,42,905,45,906,51,907,60,908,69,909,74);
    const scale=K(f,901,1.35,906,.835,908,.6,909,.474);
    // A different depth plane behind the drawer. As we back away, the
    // page overhangs the drawer and the left column comes into view.
    const page=K(f,901,-410,905,-86,906,-13,907,48,908,131,909,183);
    const rail=K(f,905,-262,907,-134,908,-31,909,47);
    clip(c,0,0,left,360,0,()=>{
      rect(c,0,0,left,360,'#1f1f1f');
      plate(c,z=>{
        rect(z,-10,-10,left+14,420,'#1f1f1f');
        xf(z,left,landing,scale*1.26,()=>{
          line(z,-552,-39,0,-39,.55,'#373737');
          text(z,'Meditation Buddy',-367,-70,16,'#f1f1f1',{face:'GS500'});
          text(z,'Code',-505,-19,15,'#ddd');
          rect(z,-150,-38,234,31,'#333436',16,'#454747',.6);
          icon(z,'language',-136,-22,14,'#939498');text(z,'/',-108,-16.2,14,'#aaa');
          icon(z,'refresh',-47,-23,15,'#bbb');icon(z,'draw',-15,-23,15,'#eee');
        });
        menu(z,-795,landing,page+478*scale+795,scale);
        rect(z,-12,landing+60*scale,rail+12,390,'#f8f8f8');
        if(rail>-7){
          for(const [j,t] of ['Entrées','Salades','Plats','Desserts'].entries())text(z,t,rail-77,landing+50+j*26,9,'#c1c1c1');
          rect(z,rail-93,landing+214,81,24,'#fbfbfb',5,'#dcdcdc',1);
        }
      },K(f,901,.62,906,.96,909,1.35));
    });
  }
  clip(c,left,-120,w,615,0,()=>{
    rect(c,left,-120,w,615,'#181818');
    clip(c,left,top+78*k,w,898,0,()=>camera(c,x,y,k,()=>panel(c,f)));
    tabs(c,left,top,w,2.48*k);
  });
  if(f===909){
    rect(c,0,0,left+w-5,11.2,'#fbfbfb');
    rect(c,-218,11,left+w+218,578,null,8,'#ffffffb0',1.4);
  }
}
module.exports={vanity,deployment,launched};
