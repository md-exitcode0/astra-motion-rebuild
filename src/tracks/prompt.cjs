// MarkKnd • TR 10:07–20:03. The input is a single live line. The camera
// lingers on the mic, loses it, catches the caret and lands on Build.
const {W,H,Q,TAU,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,studio,art}=require('../lib/paint.cjs');
const {flatBrand,shine,pill}=require('../lib/chrome.cjs');
const {min,max,round,PI,abs,sin,cos}=Math;
const msg='Create an app that uses Google Sheets to help me track my Copenhagen vacation expenses';
function outline(c,f,x,y,w,h,z){
  let u=(f-315)*.0067;
  let top=tint(f,310,'#16dc59',339,'#06dfab',359,'#317cec',373,'#ef5448',389,'#ef6a1d',401,'#4485fb',425,'#3875f1',450,'#2368d6');
  let left=tint(f,310,'#367ddf',320,'#22b05d',339,'#147fc1',356,'#366fc8',366,'#ee343c',383,'#e85421',392,'#e4ca01',411,'#3dbd5e');
  let base=tint(f,310,'#185dd9',333,'#ef3e4d',362,'#ea3237',378,'#f7930d',389,'#d6b701',403,'#1aaa44',424,'#0cb485',452,'#337eeb');
  let right=tint(f,310,'#efb71c',340,'#f05132',368,'#ffa906',392,'#eed446',401,'#237ff3',439,'#3474d5');
  let rx=min(643,x+w),lx=max(-2,x);let m=K(f,308,0,312,.6,318,.82,333,1,455,1);
  let rad=15*z;
  let color=linear(c,lx,y,rx,y+h*.98,[0,top],[.28,left],[.73,base],[1,right]);
  if(f>=385&&f<=455)color=linear(c,lx,y+22,lx+29,y+h,[0,top],[.22,right],[.77,base],[1,base]);
  for(let [v,b,lw] of [[.23,11.8,14],[.39,6.7,7.1],[.57,2.7,2.7]]){c.save();c.globalAlpha*=v*m;c.filter=`blur(${b*Q}px)`;rect(c,x,y,w,h,null,rad,color,lw);c.restore()}
  glow(c,lx+.3*(rx-lx),y+h,256,54,base,m*.32);
  glow(c,lx+.42*(rx-lx),y,211,47,top,m*.28);
  rect(c,x,y,w,h,'#010101',rad,color,1.35);rect(c,x+.5,y+.5,w-1,h-1,null,rad,'#ffffff35',.61);
}
function input(c,f){
  let x=K(f,307,207,312,152,316,118,321,98,333,83,338,88,339,91,340,153,345,176,354,194,362,197,373,175,380,123,386,43,390,-38,393,-114,398,-278,402,-405,405,-493,410,-606,414,-660,419,-708,425,-750,431,-773,440,-783,450,-965,455,-1060);
  let side=K(f,308,417,312,501,320,543,331,575,339,655,340,1190,348,1397,360,1481,382,1399,395,1115,402,879,407,733,411,665,417,596,421,561,426,530,432,511,440,502,450,506,455,488);
  let y=K(f,306,155,311,134,329,132,339,126,340,92,345,74,350,67,358,62,383,61,428,61,435,61,440,52,444,35,450,-38,456,-76);
  let h=K(f,306,44,313,91,330,95,338,104,339,110,340,179,345,211,354,232,361,236,433,236,441,247,445,266,450,302,456,320);
  const z=h/94,bt=K(f,329,0,429,0,432,.31,435,.83,438,.98,442,1);
  const b=K(f,307,7,313,.7,319,0,339,0,340,.46,352,0,448,0,454,6,457,16);
  plate(c,b=>{
    outline(b,f,x,y,side-x,h,z);
    const tx=x+17*z,ty=y+27*z;
    if(f<356)text(b,'Describe an app and let Gemini do the rest',tx,ty,11.3*z,'#838589',{face:'GS400',w:215*z,a:U(f,356,352)});
    let n=round(K(f,354,0,356,2,361,7,370,17,375,22,385,31,392,38,399,45,407,53,416,62,428,73,436,82,440,86));
    if(n>0){
      let s=msg.slice(0,n);const natural=width(b,msg,11.1,'GS450'),tw=width(b,s,11.1,'GS450')/natural*(side-x-34*z);
      text(b,s,tx,ty,11.1*z,'#f3f3f3',{face:'GS450',w:tw});
      if(f<445)rect(b,tx+tw+2,ty-9.5*z,.89*z,11.6*z,'#bdbfc5',.29*z);
    }
    const cy=y+h-24.4*z;
    if(f<399)alpha(b,U(f,313,328),()=>{
      for(let i=0;i<2;i++){let cx=x+(27.6+31*i)*z;dot(b,cx,cy,12.5*z,'#060606');rect(b,cx-12.5*z,cy-12.5*z,25*z,25*z,null,12.5*z,'#353638',.48*z);icon(b,i?'add':'mic',cx,cy,15.35*z,'#f2f2f2')}
    });
    const bx=side-85.9*z,bw=74*z,bh=26*z;
    if(bt>0){glow(b,bx+bw*.5,cy,bw*1.17,bh*1.25,'#4385ff',.66*bt);glow(b,bx+bw*.45,cy,bw*1.45,bh*2.34,'#4682fe',.22*bt)}
    const ink=blend('#e4e5e9','#ffffff',bt);
    rect(b,bx,cy-bh/2,bw,bh,blend('#242424','#4580ef',bt),15*z,blend('#343435','#5599ff',bt),.55*z);
    text(b,'Build',bx+11*z,cy+3.95*z,11.15*z,ink,{w:25.4*z,face:'GS500'});
    icon(b,'keyboard_command_key',bx+46.5*z,cy,11.75*z,ink);icon(b,'keyboard_return',bx+60.2*z,cy,12.8*z,ink);
  },b,U(f,307,312)*K(f,452,1,453,.94,455,.61,457,.285,458,.105,459,0));
}
function star(c,f){
  if(f<459)input(c,f);
  if(f>=455){
    const y=K(f,455,551,457,368,459,290,461,258,465,220,469,207,472,202,475,196,478,174,479,163);
    const x=K(f,455,320,469,320,472,314,475,304,478,264,479,243);
    const size=K(f,455,441,457,367,459,254,464,201,472,163,476,151,479,135);
    const rot=K(f,455,-.77,457,-.62,459,-.43,465,-.21,471,-.075,476,-.02,479,.04);
    glow(c,x,y,size*.78,size*.77,'#4284ef',.087);
    flatBrand(c,'gemini',x,y,size,'#4682ed',1,rot);
  }
}
function glowFloor(c,f){
  let p=K(f,484,0,493,.20,497,.24,512,.71,526,.87,540,.8,556,.71,559,.32,579,.62,595,.67,603,.59);
  const y=K(f,490,408,508,366,521,363,544,388,560,406,580,403,603,405);
  const phase=.045*f;
  for(const [i,x] of [-51,150,303,450,674].entries()){
    const colors=f>=555?['#0f6ed9','#a51620','#4473f1','#229d54','#4984fa']:['#e91921','#467fea','#dd7c19','#12c952','#418af7'];
    glow(c,x+71*cos(phase+i),y+13*cos(phase*.7+i*2),226,133,colors[i],.91*p,.12*sin(i+phase),'source-over');
  }
}
function sheets(c,x,y,w,g=1){
  glow(c,x,y,w*1.47,w*1.28,'#00b753',.41*g);
  glow(c,x,y,w*.97,w*.96,'#36c36b',.32*g);
  brand(c,'sheets',x,y,w);
}
function intro(c,f){
  const x=K(f,480,175,484,139,489,126,497,113,506,110,523,108,532,114);
  const y=K(f,480,119,483,103,490,88,500,82,514,82,525,79,533,72);
  const scale=K(f,480,1.08,497,1,532,.98);
  alpha(c,U(f,535,525),()=>xf(c,x,y,scale,()=>{
    glow(c,0,-7,47,39,'#3885f9',.20);flatBrand(c,'gemini',0,-7,20,'#4b8cf7');text(c,'Gemini',26,0,16.9,'#aaa',{face:'GS500',w:71});
    let line="I've initiated the Google Sheets setup.";
    wave(c,line,25,40,20.35,352,K(f,489,0,493,.147,503,.462,510,.702,519,.94,525,1),{face:'GS450',align:'left',overlap:9,tint:'#8793a3',blur:2});
  }));
  const cx=K(f,480,451,486,392,490,363,501,326,514,320,526,320),cy=K(f,480,258,486,226,490,213,501,192,514,185,522,180,533,167,545,152,557,141);
  const size=K(f,480,54,501,41,521,39,540,24,552,24,559,32);
  if(f<536){let w=K(f,480,561,490,443,510,365,519,358,527,358,535,363),h=K(f,480,228,517,195,535,193);alpha(c,U(f,536,527),()=>rect(c,cx-w/2,cy-47,w,h,null,13,'#3a3a3d',1.05))}
  if(f>=528){
    const k=K(f,528,.81,539,.88,548,1,553,1.084,558,1.18),loc=K(f,528,207,541,195,548,187,558,169);
    alpha(c,U(f,528,543),()=>xf(c,320,loc,k,()=>{
      rect(c,-192,-122,384,244,'#11111191',14,'#3a3b3e',1);
      line(c,-191,-87,191,-87,.6,'#37383b');
      wave(c,'Use Google Sheets to track your expenses',-180,-100,10.3,195,U(f,531,544),{align:'left',col:'#d3d3d4',face:'GS450',overlap:7,blur:.85});
      alpha(c,U(f,535,545),()=>{icon(c,'close',171,-104,14,'#adadad');icon(c,'settings',-172,102,14,'#bbb')});
      wave(c,'Spreadsheets on autopilot',0,5,11.9,141,U(f,535,546),{face:'GS500',overlap:14});
      alpha(c,U(f,543,552),()=>{title(c,'Automatically turn messy data into neat rows',0,29,9.3,205,'#aaa');title(c,'and clear dashboards',0,42,9.3,97,'#aaa')});
      alpha(c,U(f,548,556),()=>pill(c,-31,59,62,24,"Let's do it",'#303030','#f4f4f4',null,10.4,{w:44}));
    }));
  }
  sheets(c,cx,cy,size);
  glowFloor(c,f);
}
function autopilot(c,f,sharp=false){
  if(!sharp){const focus=K(f,559,.92,561,.79,565,.39,573,.29,596,.27,599,.49,601,.82,603,1.54);plate(c,b=>autopilot(b,f,true),focus);return}
  const k=K(f,559,.896,564,.935,573,.971,590,1,603,1.004),cx=K(f,559,320,585,321,593,320,597,317,600,309,602,292,603,280),cy=K(f,559,161,565,156,582,149,593,148,603,148);
  xf(c,cx,cy,k,()=>{
    sheets(c,0,-62,44);
    title(c,'Spreadsheets on autopilot',0,0,22.9,276,'#fafafa',{face:'GS500'});
    title(c,'Automatically turn messy data into neat rows',0,41,19.5,407,'#b7b7b9');
    title(c,'and clear dashboards',0,67,19.5,193,'#b7b7b9');
    const hit=ease(f,576,581);rect(c,-58,98,116,47,blend('#292929','#fcfcfc',hit),14.7);title(c,"Let's do it",0,128,19.2,81,blend('#fff','#121316',hit),{face:'GS500'});
  });
  glowFloor(c,f);
  if(f>=562){const x=K(f,562,460,571,406,579,366,586,348,590,342,596,336,599,328,601,319,603,304),y=K(f,562,386,570,354,578,305,586,281,591,278,603,277);cursor(c,x,y,K(f,570,1.39,587,1.29,590,1.04,594,1.18),'#47aa6b',-.18)}
}
function connected(c,f){
  const y=K(f,604,153,610,129,616,117,621,112,626,88,633,-7,640,-84,646,-164);
  if(y+134<0)return;
  let x=96;
  rect(c,x,y,448,133,'#010101',14,linear(c,96,y+1,543,y+124,'#2470e8','#31ab80','#272727','#373737','#e27c1b'),1.11);
  sheets(c,130,y+38,30,.19);
  text(c,'Google Sheets has been connected',166,y+36,17.45,'#f6f6f6',{face:'GS500',w:289});
  text(c,'Open integration panel to review settings and more',166,y+63,15.78,'#adb0b2',{face:'GS400',w:361});
  pill(c,166,y+78,139,34,'Review settings','#303030','#f2f2f2',null,15.5,{w:111});
}
module.exports={star,intro,autopilot,connected};
