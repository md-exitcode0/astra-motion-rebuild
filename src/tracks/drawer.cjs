// BL 07:01–14:16 and last ten frames | the editor, modal opening and hand-off.
const {Q,W,H,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,glow,image,icon,brand,pen,width,text,title,wave,cursor,art}=require('../lib/paint.cjs');
const {pill,shine,toolbar}=require('../lib/chrome.cjs');
const {min,max,PI,cos}=Math;
const dark='#181818';
function tabs(c,x,y,w,k=1){
  const gap=31*k;
  clip(c,x,y,w,gap,0,()=>{
    rect(c,x,y,w,gap,dark);line(c,x,y+gap-1,x+w,y+gap-1,.82,'#292929');
    xf(c,x,y,k,()=>{
      const names=['Chat','Share','Publish','Versions','Secrets','Integrations'];
      rect(c,84.5,5.7,58.9,19,'#2c2c2c',13);dot(c,94.5,15,2.6,'#f8f8f8');
      for(let [i,name]of names.entries())text(c,name,[10,47,102,155,215,268][i],18.8,10.45,i===2?'#fefefe':'#d4d4d4',{face:'GS500'});
    });
    let x2=x+w-49*k;rect(c,x2-4*k,y+.4,54*k,gap-2,linear(c,x2-5*k,y,x2+18*k,y,'#18181800',dark));
    icon(c,'chevron_right',x+w-31*k,y+15*k,13*k,'#eee');icon(c,'close',x+w-11*k,y+15*k,13*k,'#eee');
  });
}
function menu(c,x,y,w,k=1){
  // Full-height preview page, controls remain live even while the drawer occludes them.
  rect(c,x,y,w,680,'#fff');
  xf(c,x+w,y,k,()=>{
    rect(c,-960,0,960,60,'#f5f5f5');line(c,-960,60,0,60,1,'#e8e7e4');
    smallLabel(c,'Meditation Buddy Styles',-448,36,136,13.7,'#2d2d2c');
    rect(c,-244,12,96,34,'#ffffff',8,'#e8e7e6',.91);icon(c,'remove',-230,29,12,'#333');title(c,'100%',-196,33.2,12,36,'#1f1e20',{face:'GS600'});icon(c,'add',-162,29,14,'#222');
    rect(c,-136,12,118,34,'#fffefb',7,'#d6d5d4',1);icon(c,'print',-118,29,14,'#2c2c2b');text(c,'Print / PDF',-103,33.2,12.2,'#292929',{w:67,face:'GS500'});
    rect(c,-1200,60,1200,899,'#e7e1d8');rect(c,-478,89,404,815,'#fffdf9',1,'#e6e4de',.9);
    title(c,'Les Entrées',-279,136,27.5,141,'#39362e',{face:'CrimsonI'});
    line(c,-466,148,-92,148,.8,'#bbb6a5');
    let list=[['Burrata d’Andria','Confit tomatoes, basil oil, aged balsamic','18'],['Truffle Beef Carpaccio','Parmesan, wild rocket and black summer truffle','26'],['Scallops','Lemon, fennel, hazelnut and beurre blanc','24'],['Garden Greens','Radish, pear and mustard vinaigrette','16']];
    for(let [i,[label,note,n]]of list.entries()){
      let y=182+65*i;smallLabel(c,label,-460,y,0,15.5,'#282726');smallLabel(c,note,-460,y+17,0,11.6,'#827d70');text(c,n,-100,y,15,'#4f493a',{align:'right'});
    }
  });
}
function smallLabel(c,str,x,y,w,h,col){text(c,str,x,y,h,col,{w,face:'GS450'})}
function editor(c,f){
  const right=K(f,210,575,215,550,223,530,240,524,256,523,266,520,281,501,294,482),bottom=K(f,211,562,215,435,219,341,223,311,229,288,241,270,248,268,252,267,258,261,264,247,271,215,275,168,281,91,287,19);
  const k=K(f,212,1.19,223,1.13,238,1.07,252,1.05,271,.97,282,.84),pitch=K(f,211,-.071,215,-.027,222,-.006,230,-.002,244,0);
  const draw=K(f,253,0,256,36,258,87,261,247,264,373,268,443,271,462,275,463,279,442,285,379,295,344);
  const edge=right-draw;
  const header=bottom-124*k;
  if(f<287)xf(c,right,bottom,k,()=>{
    clip(c,-1680,-124,1680,733,16,()=>{
      rect(c,-1680,-124,1680,732,'#1f1f1f');
      icon(c,'fork_right',-399,-91,19,'#f0f0f0',PI/2);text(c,'Remix',-385,-86,16.2,'#f3f2f5',{w:47,face:'GS500'});
      pill(c,-326, -110,77,37,'Share','#232323','#ededed','#454545',15.65,{w:43});
      pill(c,-243,-110,91,37,'Publish',f>=247?'#404040':'#2c2c2e','#fafafa','#49494a',15.65,{w:55});
      icon(c,'history',-133,-92,19,'#eee');icon(c,'bug_report',-86,-92,19,'#eee');icon(c,'settings',-30,-92,22,'#eee');
      line(c,-1600,-62,0,-62,.8,'#393938');rect(c,-47,-49,35,33,'#232323',7,'#444');icon(c,'draw',-30,-33,17,'#eee');
      menu(c,-1280,0,1280,1);
    });
    rect(c,-1680,-124,1680,733,null,16,'#434343',.93);
  },pitch);
  if(f>=253&&draw>0){
    clip(c,edge,header,draw,790,13,()=>{
      rect(c,edge,header,draw,730,dark);tabs(c,edge,header,draw,K(f,255,1.44,264,1.32,275,1.22,288,1));
    });
  }
  if(f>266&&f<288)fill(c,hexAlpha('#000',K(f,266,0,269,.54,273,.74,277,.926,281,.973,286,1)));
  if(f>=274)rect(c,0,0,176,360,hexAlpha('#181818',K(f,274,0,281,.61,284,.57,287,.38,294,.12,299,0)));
}
function intro(c,y,k,f){
  xf(c,0,y,k,()=>{
    title(c,'What does publishing look like?',0,0,12.45,182,'#f0f0f0',{face:'GS500'});
    const x=-98,top=18;
    shine(c,x,top,196,110,9.4,.25+(f-286)*.006,.61,{span:1.94,stroke:.89,fill:'#191919',angle:-1.13+(f-294)*.025});
    rect(c,x+8.7,top+8.8,178.6,19,'#2a2a2a',4);title(c,'Your app',0,top+22,10.6,42,'#e8e8e8',{face:'GS450'});
    icon(c,'language',0,top+54,24,'#777');rect(c,-54,top+73,108,4.1,'#4a4a4a',3);rect(c,-39,top+84,78,4.1,'#414141',3);
    for(let [dy,name,str,w] of [[158,'lock','Chat history & code will stay private',169],[188,'link','Your app will be accessible via a',153]]){
      icon(c,name,-91,dy-4.8,13.25,'#c4c4c4');text(c,str,-79,dy,10.65,'#c5c5c5',{face:'GS400',w});
    }
    text(c,'public URL',-79,203,10.65,'#c5c5c5',{w:49});
    const press=K(f,340,1,345,.97,348,1);
    pill(c,-99*press,225,198*press,24.3,'Get started','#fff','#151515',null,10.6,{w:54});
  });
}
function form(c,f,off){
  const x=K(f,341,179,406,179,420,178,425,174,430,162,434,142,436,135);
  xf(c,x,off,1,()=>{
    for(let [label,y]of [['App name',51],['Description',106],['App URL',211]])text(c,label,0,y,10.7,'#e3e3e3',{face:'GS450'});
    for(let [y,h,w]of [[59,25,280],[115,73,280],[219,25,214]])rect(c,0,y,w,h,'#171717',5.9,'#383838',.9);
    text(c,'Atelier Menu Studio',7.4,75.4,10.35,'#d0d0d0',{w:88});
    const rows=['Effortlessly manage your restaurant with our smart menu','management app. Create and update menus in seconds,','organize categories with ease, and deliver a seamless dining','experience for your customers!'];
    rows.forEach((t,i)=>text(c,t,7.5,131+i*14,10.25,'#c5c5c5',{w:[250,248,266,136][i]}));
    text(c,'atelier-menu-studio',7.5,235.2,10.45,'#d7d7d7',{w:92});text(c,'.ai.studio',223,235.2,10.3,'#969696',{w:44});
    pill(c,0,267,280,26,'Publish your app','#323232','#f4f4f4',null,10.85,{w:86});
  });
}
function drawer(c,f){
  if(f<288)editor(c,f);
  if(f>=288&&f<300)rect(c,0,0,176,360,hexAlpha('#181818',K(f,287,.38,294,.12,300,0)));
  const x=K(f,265,56,271,54,275,51,281,65,285,109,294,136,304,148,316,153,341,155,352,154,355,148,364,67,371,18,378,0);
  const right=K(f,265,521,271,516,275,510,281,500,285,490,294,482,314,482,338,482,352,483,355,491,364,573,371,622,378,640);
  const top=K(f,265,116,271,98,275,60,278,35,281,-10,285,-61,293,-134);
  if(f>309&&f<380){
    const a=K(f,308,0,317,.11,328,.76,343,1,357,.8,366,.29,376,0);
    glow(c,x+11,146+74*cos(f*.04),103,402,tint(f,312,'#2d7ac2',329,'#8aa822',344,'#aa9c16',354,'#ab4215'),a*.49);
    glow(c,right-3,214+86*cos(f*.05),107,359,tint(f,312,'#e3af08',328,'#cc8714',341,'#9c3420',355,'#896211'),a*.52);
  }
  if(f>=270)clip(c,x,top,right-x,895,10,()=>{
    rect(c,x,top,right-x,895,dark);if(f<285)tabs(c,x,top,right-x,K(f,270,1.27,277,1.14,285,1.07));
    const cy=K(f,271,565,275,412,278,317,281,242,287,167,293,117,298,99,306,84,318,64,327,42,345,20,352,9,358,-25,364,-145,370,-226,375,-284);
    const k=K(f,273,1.4,287,1.15,298,1.052,307,1.025,318,1);
    const cx=K(f,275,273,281,295,287,304,299,313,318,318);
    if(f<377)xf(c,cx,0,1,()=>intro(c,cy,k,f));
    const off=K(f,352,399,358,345,364,210,370,97,374,42,380,15,386,3,390,0);
    if(f>=353)form(c,f,off);
  });
  if(f>=221&&f<279){
    let cx=K(f,221,416,225,365,229,351,239,339,249,334,258,335,264,329,271,310,275,282,278,253),cy=K(f,221,382,225,292,229,244,239,189,249,173,258,166,264,142,271,86,275,22,278,-45);
    cursor(c,cx,cy,K(f,224,1.46,244,1.39,248,1.11,252,1.36,262,1.33,277,1.27),'#3b88ef',-.265);
  }
  if(f>=313){
    const x=K(f,313,380,318,359,325,346,338,333,349,338,362,339,373,348,382,366,391,381,401,377,411,330,422,318,428,312,435,324,436,327);
    const y=K(f,313,393,318,338,325,281,333,245,344,242,357,242,373,249,390,268,401,270,411,237,418,230,431,231,436,246);
    cursor(c,x,y,K(f,316,1.29,339,1.32,344,1.06,348,1.28,400,1.32,432,1.15,436,1.28),'#388dfa',-.20);
  }
}
module.exports={drawer,tabs,menu};
