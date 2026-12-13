// BR, MarkKnd 00:04:26–00:20:04. Independently modelled desk and photography.
// Nothing in the browser or its overlay is an image of a browser.
const {W,H,Q,TAU,C,S,L,U,K,ease,blend,hexAlpha,tint,noise,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,grad,glow,image,cover,icon,brand,width,text,title,wave,cursor,studio,art}=require('../lib/paint.cjs');
const {pill}=require('../lib/chrome.cjs');
const {min,max,abs,cos,sin,PI,round,floor}=Math;
function now(c,f){
  if(f<=171){
    const edge=K(f,146,247,148,162,151,99,154,43,158,-9,162,-53,168,-111,171,-152),slope=K(f,146,.21,148,.043,151,-.114,155,-.138,164,-.16);
    fill(c,linear(c,320+258*slope,edge-258,320-64*slope,edge+64,[0,'#08d25a'],[.32,'#0acf5c'],[.81,'#3886fa'],[.9,'#163b74'],[1,'#010101']));
  }
  const x=K(f,146,521,148,441,151,372,154,330,159,286,166,254,175,221,182,159,187,53,190,-23,194,-133,199,-233,205,-303);
  if(f<200){
    const edge=K(f,146,536,150,539,159,489,167,482,172,469,180,415,190,246,198,24);
    clip(c,0,125,edge,106,0,()=>{
      text(c,'now',x-1,201.6,65.8,'#fff',{face:'GS450',w:126,a:U(f,196,184)});
      const dx=x+K(f,146,166,157,151,170,143,179,141,193,147);
      text(c,'in',dx,201.4,65.6,'#fff',{face:'GS450',w:46.9,a:U(f,199,191)*U(f,150,154),blur:2.3*U(f,155,151)});
    });
  }
  if(f<176||f>244)return;
  const left=K(f,176,628,182,552,186,424,190,312,194,254,198,211,207,164,216,143,222,136,231,131,238,131,244,130);
  const up=K(f,181,0,207,0,216,-3,222,-8,232,-26,237,-44,238,-52,239,-76,241,-129,244,-253);
  const logo=K(f,183,4,187,22,190,37,194,48,199,52.4,217,54,239,54);
  const opacity=U(f,239,238);
  if(f>=184)alpha(c,opacity*U(f,184,192),()=>studio(c,left-49,178.5+up,logo,.8));
  clip(c,0,0,K(f,181,599,188,605,197,606,219,601,236,598),328,0,()=>{
    wave(c,'Google AI Studio',left,201.5+up,65.6,453,U(f,179,197),{face:'GS450',align:'left',overlap:8,tint:'#c9d6ea',blur:1.86,a:opacity});
  });
}
function hud(c,f){
  c.save();c.shadowColor='#160d0b9c';c.shadowBlur=2*Q;c.shadowOffsetY=Q;
  text(c,'DESK RACER',26,25,17.3,'#f3dca4',{w:102,face:'Racer',track:.18});
  const time=round(10127+(f-241)*100/30),lap=f<316?1:2;
  icon(c,'sports_score',475,13,10,'#f6cf50');text(c,'LAP '+lap+'/3',482.5,16.4,9,'#f9d15d',{face:'Racer',w:31});
  text(c,`01:${floor(time/100)-60}.${String(time%100).padStart(2,'0')}`,540,30.5,16.7,'#fff',{face:'Racer',w:72,align:'right'});
  if(lap===2)text(c,'L1    01:43.77',540,42.5,8.6,'#9ce9d9',{face:'Racer',w:55,align:'right'});
  // Map and telemetry remain in screen space as the trailing camera banks.
  const map=t=>[71+33*cos(t)+8*cos(3*t)-6*sin(4*t)+3*sin(t*7),285+19*sin(t)-8*sin(2*t)+4*cos(5*t)+2*sin(8*t)];
  c.beginPath();for(let i=0;i<=200;i++){let xy=map(TAU*i/200);if(!i)c.moveTo(...xy);else c.lineTo(...xy)}
  c.lineJoin='round';c.strokeStyle='#13131789';c.lineWidth=4.7;c.stroke();c.strokeStyle='#fff9e9db';c.lineWidth=1.85;c.stroke();
  let xy=map((f-316)*.024-.36);dot(c,...xy,3.8,'#071522');dot(c,...xy,2.68,'#61f7ff');
  const km=round(K(f,236,66,248,68,261,74,271,79,278,78,285,78,291,79,295,94,301,113,305,117,310,121,314,105,318,88,321,83,330,81));
  const rev=linear(c,462,312,549,282,'#fff','#e0f9ff','#7aefff','#39d8ff');
  for(let j=0;j<30;j++){
    const v=km/4.25,t=j/29,bx=462+32*min(1,t/.43)+53*max(0,t-.43)/.57;
    const by=315-26*min(1,t/.43)-2*max(0,t-.43)/.57;
    line(c,bx,by,bx+2.2,by-(j%5===0?6.9:5.4),1.84,j<v?rev:'#fff4');
  }
  text(c,'KM/H',546,299.7,7.5,'#c6dcf0',{face:'Mono',align:'right',w:21});
  text(c,''+km,546,318.1,20.2,'#fff',{face:'GS700',w:km>=100?43:32,align:'right'});
  c.restore();
}
function desk(c,f){
  const w=K(f,239,581,250,578,260,576,270,574,292,565,311,556,329,550,335,546);
  const y=K(f,239,269,241,211,245,140,250,88,255,56,260,34,265,21,270,15,277,12.5,285,14,312,17,334,21);
  const a=K(f,238,0,239,.82,241,1,325,1,329,.84,331,.58,333,.22,335,0);
  if(!a||!art.race)return;
  const k=w/576;
  alpha(c,a,()=>{
    glow(c,342,y+170,534,362,tint(f,241,'#6d2f0b',288,'#844132',324,'#3a3c69'),.19);
    xf(c,320-w/2,y,k,()=>{
      clip(c,0,0,576,324,7,()=>{
        image(c,art.race,0,0,576,324);
        // Practical lamp parallax and the coloured bounce off the laptop.
        const pass=K(f,239,.21,257,.31,274,.035,291,.38,309,.13,320,.02,331,0);
        glow(c,66+47*sin(f*.19),89,209,193,'#ff6420',pass*.43,.22);
        glow(c,486+98*cos(f*.14),123,221,125,'#ea3216',.19*U(f,282,261),.38);
        glow(c,531,207,212,131,'#ce4196',.071*U(f,282,293)*U(f,315,309),-.28);
        const neon=K(f,278,0,292,.21,301,.33,310,.26,317,.06,323,0);
        glow(c,523,69,192,111,'#4f9cfa',neon*.64,.29);
        glow(c,304,72,209,52,'#fff3e6',.21*U(f,298,311)*U(f,316,312),-.03);
        rect(c,0,0,576,324,linear(c,0,0,0,324,[0,'#08061147'],[.23,'#0000'],[.67,'#0000'],[1,'#00000757']));
        hud(c,f);
      });
      rect(c,0,0,576,324,null,7,'#faf1e32a',.5);
    });
  });
}
function tickr(c,f){
  const w=K(f,335,550,350,542,379,532,417,514,426,511), k=w/540, a=K(f,336,0,338,.1,342,.63,347,1,411,1,417,.86,421,.34,424,0);
  if(!a)return;
  alpha(c,a,()=>{
    glow(c,261,185,776,491,'#080706',1);
    xf(c,320-w/2,180-157.4*k,k,()=>{
      clip(c,0,0,540,315,8,()=>{
        rect(c,0,0,540,315,'#181614');
        rect(c,0,0,540,26,'#191716');line(c,0,26,540,26,.65,'#2d2c28');
        icon(c,'hub',140,13.3,6.2,'#e7e3da');text(c,'Gemini Managed Agents',147,15.4,5.5,'#c2bfbc',{w:59});
        dot(c,406,13.5,4.3,'#55443e');icon(c,'person',406,13.4,6.2,'#eee5e1');
        if(f<381){
          text(c,'Tickr, your intelligent',166.5,88.8,15.2,'#edf0e9',{face:'Crimson',w:103});
          text(c,'financial document',273.2,88.8,15.1,'#f4eee9',{face:'CrimsonI',w:100});
          title(c,'analyzer',270,104.7,15.6,49,'#eeeae2',{face:'CrimsonI'});
          title(c,'Automatically finds and synthesizes recent SEC filings and public disclosures',270,121,6.3,220,'#98928d');
          const cols=[['Comprehensive coverage',['Form 10-K and Form 10-Q','Form 8-K','Forms 3, 4, 5 & 13F']],['Intelligent synthesis',['Identify key takeaways and risks','Extract management commentary','Synthesize multiple filings into one report']]];
          for(const [i,[t,items]] of cols.entries()){
            const x=135+i*140;rect(c,x,134,130,94,'#1e1c1a',4.7,'#34312c',.6);icon(c,i?'table_rows':'file_open',x+11.4,144,8.3,'#dfd8d1');text(c,t,x+20,146,7.2,'#f1eee8',{face:'GS500'});
            for(const [j,label]of items.entries()){
              const y=171+15.8*j;icon(c,'check',x+10,y-2,6.9,'#c9c6bf');text(c,label,x+17,y,5.62,'#cac8c1');
            }
          }
        }else{
          const y=54+K(f,381,0,392,-4,415,-1);text(c,'XAU',384,42,5.6,'#a49f9a');
          icon(c,'progress_activity',144,y-1.5,7.2,'#b8afa7',(f-381)*.27);text(c,'Still working...',152,y,5.9,'#9a928e');
          for(let i=0;i<3;i++)dot(c,196+3*i,y-.8,.8,hexAlpha('#bebbb4',.5+.45*sin(f*.25-i)));
        }
        rect(c,135,261,280,22.3,'#22201e',5,'#4b4846',.67);
        icon(c,'search',144,272.5,8.5,'#b2aea7');text(c,'XAU',152,275,7.1,'#eae8e1',{face:'Medium'});
        rect(c,371,264.5,39.6,15.4,f>=381?'#363431':'#f4f3eb',3);
        title(c,'Analyze',390.6,274.7,6.4,23.1,f>=381?'#8b8883':'#181614',{face:'GS500'});
        title(c,'Verify information before making financial decisions.',274,295,4.6,124,'#73716d');
      });
    });
  });
  if(f>352&&f<423){
    const x=K(f,352,539,357,454,373,443,381,442,392,433,401,413,411,361,423,283),y=K(f,352,380,357,317,369,298,378,295,381,294,393,287,407,251,422,182);
    alpha(c,a,()=>cursor(c,x,y,K(f,359,.48,378,.45,381,.34,384,.45,418,.48),'#4b4844',-.09));
  }
}
// Sweep the flash exposure off the back shot on a staggered dot screen.
// The 8x8 dither again, now driving a print mask.
function shirt(c,f,w,h){
  const z=K(f,427,1.07,436,1.028,440,1.015);
  if(f<443){
    scope(c,()=>{c.filter='brightness(1.067) saturate(.85)';cover(c,art.cream,0,0,w,h,.5,.12,z)});
    glow(c,w-29,112,189,281,'#fff9e8',.34,.19);
  }
  if(f<434)return;
  const draw=()=>{scope(c,()=>{c.filter='contrast(1.16) brightness(1.035)';cover(c,art.back,0,0,w,h,.5,.38,K(f,433,1.36,441,1.28,455,1.204,469,1.182))});rect(c,0,0,w,h,'#0c12351a')};
  if(f>=443){draw();return}
  const leading=K(f,434,.07,435,.225,437,.523,439,.881,441,1.18,443,1.38);scope(c,()=>{
    c.beginPath();const step=5.35;
    for(let i=0;i<w+step;i+=step)for(let j=0;j<h+step;j+=step){const u=C((leading-.73*i/w-.27*j/h+noise(i|0,j|0)*.047)*3.2);if(!u)continue;const r=step*.738*S(u);c.moveTo(i+r,j);c.arc(i,j,r,0,TAU)}
    c.clip();draw();
  });
}
function shop(c,f){
  const w=K(f,426,513,433,511,453,503,478,493,503,482,514,474),k=w/510,h=296*k;
  const a=K(f,426,0,427,.095,430,.502,434,1,503,1,507,.84,510,.56,512,.27,514,.033,515,0);
  if(!a)return;
  plate(c,c=>{
    glow(c,190,180,840,691,'#0f1327',.64,.1,'source-over');
    xf(c,320-w/2,180-h/2,k,()=>{
      clip(c,0,0,510,296,6,()=>{
        rect(c,0,0,510,296,'#040207');
        const top=K(f,454,323,456,322,457,308,459,274,462,241,465,219,468,204,471,188,474,170,477,144,480,105,483,80,486,61,489,45,492,38,495,27,498,8,501,-12,504,-42,507,-75,510,-103,515,-114);
        const bottom=top-26.6;
        if(bottom>0){
          xf(c,0,bottom-296,1,()=>shirt(c,f,510,296));
          // An always legible shop control over the photograph.
          text(c,'Bag [ 00 ]',486,17.6,6.1,'#f8f8fc',{align:'right',face:'Mono'});
        }
        if(f>=455){
          rect(c,0,bottom,510,27,'#08070b');line(c,0,bottom,510,bottom,.55,'#fff6');
          text(c,'Nano Banana T-Shirt',11,top-9.4,8,'#fff',{face:'GS500',w:79});
          text(c,'GBP £45.00',442,top-9.1,6.8,'#fff',{align:'right',face:'Mono'});
          rect(c,451,top-21.1,48.5,15.4,'#f5f5f7',2);icon(c,'add',461,top-13,7.6,'#1b191c');text(c,'Bag',471,top-10.7,7,'#121214',{face:'GS600'});
          const blue='#2418eb',span=K(f,456,11,460,23,465,49,471,100,474,145,477,225,480,309,483,374,486,419,492,463,498,508,501,510);
          rect(c,255-span/2,top,span,198,blue);
          title(c,'[ Apparel ]',255,top+K(f,461,91,476,87,489,79,499,82,507,92),21.3,128,'#fff',{face:'GS400'});
          const ty=top+179;
          rect(c,0,ty,510,410,blue);
          for(let i=0;i<2;i++){
            const x=6+i*252;clip(c,x,ty+6,247,302,1,()=>{
              cover(c,i?art.right:art.left,x,ty+6,247,302,.53,.26,K(f,477,1.115,510,1.03));
              if(i===0){glow(c,192,ty+85,54,50,'#fff6dc',.71);glow(c,192,ty+85,101,11,'#fbf3cd',.3,-.41)}
            });
          }
        }
      });
    });
  },.001,a);
}
function cutroom(c,f){
  const k=K(f,514,1.037,527,1.016,545,1,564,.974,582,.936,592,.88,599,.731,605,.495);
  const a=K(f,516,0,519,.37,523,.89,527,.955,565,.967,585,.81,597,.48,603,0);
  const b=K(f,516,3.5,523,0,588,0,598,.82,605,6);
  if(!a)return;
  plate(c,z=>xf(z,320-k*232,180-134*k,k,()=>{
    const col='#d7d7d9',dim='#868789',dark='#111113';
    clip(z,0,0,464,268,4.9,()=>{
      rect(z,0,0,464,268,'#0d0d0e');rect(z,0,0,464,16,'#050506');
      icon(z,'grid_view',9,8,7,'#fff');text(z,'TRANSITION STUDIO',16,10,5.5,'#fff',{face:'Mono'});
      for(let [i,name] of ['Create','Library','Projects'].entries())text(z,name,136+i*36,10,4.7,i===0?col:dim);
      rect(z,403,3,52,10,'#eee',2);title(z,'EXPORT',429,9.5,4.4,23,'#111',{face:'Mono'});
      rect(z,9,20,97,239,'#09090a',3);
      for(let [i,s] of ['HEAD FRAME (IN)','TAIL FRAME (OUT)'].entries()){
        const y=87+i*70; text(z,s,16,y,4.85,col,{face:'Mono'});
        clip(z,16,y+5,79,44.4,1.2,()=>{cover(z,i?art.sky:art.moon,16,y+5,79,44.4,.5,.6,1.05);rect(z,75,y+40,18,7,'#000b',1);title(z,i?'OUT':'IN',84,y+45.4,4,10,'#fff')});
      }
      rect(z,130,21,314,173,'#070709',2);
      clip(z,130,21,314,173,2,()=>{
        cover(z,art.moon,130,21,314,173,.46,.5,1.01+U(f,521,593)*.028);
        rect(z,130,21,314,173,'#05060b25');
        rect(z,130,151,314,45,linear(z,0,151,0,195,'#00000000','#000000cc'));
        icon(z,'play_arrow-fill',141,181,7.5,'#fff');text(z,'00:0'+floor((f-510)/30)+' / 00:10',151,183,4.3,'#f1f1f2',{face:'Mono'});
        icon(z,'open_in_full',432,180,6,'#fff');
      });
      rect(z,130,197,314,15.4,'#181819',2.5,'#262626',.5);text(z,'Continue the scene',136,206.7,4.7,dim);
      rect(z,389,199,51,11,'#fff',2);title(z,'EXTEND +10S',414,206.2,4.9,36,'#101011',{face:'Mono'});
      text(z,'TRANSITION TECHNIQUE',130,222,4.7,dim,{face:'Mono'});
      let tx=130;for(const [i,choice]of ['Object Portal','Whip Pan','Match Morph','Sky Drop','Foreground Wipe','Time Machine'].entries()){
        let w=width(z,choice,5.3)+13;rect(z,tx,226,w,10.2,i===2?'#eee':'#212123',2,'#3a3a3d',.4);title(z,choice,tx+w/2,233,5.3,w-13,i===2?'#101010':col);tx+=w+4;
      }
      text(z,'DIRECTION NOTE',130,244,4.6,dim,{face:'Mono'});
      rect(z,130,247,239,9.4,dark,1.4,'#414142',.5);rect(z,375,246,69,11.4,'#f3f3f4',2);title(z,'RENDER TRANSITION',409,253.5,4.8,56,'#111',{face:'Mono'});
      rect(z,130,261,313,2.2,'#3d3d3e',1);rect(z,130,261,36+U(f,520,594)*212,2.1,'#9d9d9e',1);rect(z,166+U(f,520,594)*212,258,1.5,7,'#fff');
    });
    rect(z,0,0,464,268,null,4.9,'#2f2f32',.6);
  }),b,a);
}
// Roll timing from components/wrapped-study/Roll. Keep the delimiter fixed
// and scroll just the right-hand labels through a shared aperture.
function address(c,f){
  if(f<251||f>603)return;
  const w=K(f,252,0,254,22,258,36,262,40,266,43,269,61,273,121,277,169,281,195,289,211,296,214,576,214,589,203,595,190,599,160,603,130);
  const h=K(f,252,0,254,22,258,36,262,40,267,42.6,282,44,292,44.3,576,44.3,596,38,603,26);
  if(w<=0||h<=0)return;
  const exit=U(f,603,595),size=h/44.3;
  const draw=b=>xf(b,320,180,size,()=>{
    const aw=w/size, x=-aw/2, on=U(f,265,281);
    b.save();b.shadowBlur=9.4*Q;b.shadowColor='#05050966';b.shadowOffsetY=2*Q;
    rect(b,x,-22.15,aw,44.3,'#fff',22.1);b.restore();
    clip(b,x+2,-21.7,aw-4,43.4,21.7,()=>{
      const gx=x+22.15+on*2.4;
      icon(b,'language',gx,0,21.7,'#121214',K(f,251,-.49,265,0,284,.028,300,0));
      if(f<272)return;
      const prefix='yourdomain.', sw=98;
      // The lettering slides towards the globe from beyond the aperture;
      // the moving end of the capsule cuts through the incoming suffix.
      const bx=gx+17.3+K(f,271,80,273,62,278,40,281,32,285,23,291,13,298,3,304,0);
      clip(b,bx-2,-19.5,aw-40,39,0,()=>{
        wave(b,prefix,bx,6.5,18.1,sw,U(f,271,279),{face:'GS450',col:'#070707',tint:'#6f7174',align:'left',blur:1.7,overlap:3.9});
        const tx=bx+sw+.25+6.1*U(f,302,284);
        const list=[['media',280,327,50],['finance',336,416,55],['store',425,507.5,40.8],['studio',514.5,608,48]];
        for(let [name,from,to,width] of list){
          const up=ease(f,from,from+(from===280?10:12),'soft'),away=ease(f,to,to+10,'s');
          const progress=min(up,1-away);if(!progress)continue;
          const y=6.4+(from===280?0:24)*(1-up)-24*away;
          const col=blend('#ceced1','#060607',progress);
          if(from===280&&f<291)wave(b,name,tx,y,18.4,width,up,{face:'GS450',align:'left',col,tint:'#ababaf',blur:.7,overlap:2});
          else text(b,name,tx,y,18.4,col,{w:width,face:'GS450',a:progress});
        }
      });
    });
  });
  if(f>593)plate(c,draw,2.3*ease(f,594,603),exit);else draw(c);
  if(f>=426&&f<=513)alpha(c,U(f,426,431)*U(f,513,508),()=>cursor(c,357+1.1*sin(f*.058),197.3,.51,'#fff',-.08,true));
}
function reel(c,f){
  if(f<245)now(c,f);
  if(f>=239&&f<335)desk(c,f);
  if(f>=336&&f<424)tickr(c,f);
  if(f>=426&&f<515)shop(c,f);
  if(f>=516&&f<604)cutroom(c,f);
  address(c,f);
}
module.exports={reel};
