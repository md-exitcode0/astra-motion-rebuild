// TR: One expense dashboard in two camera positions plus the independent
// spreadsheet, then the type and publication sequence. f615..909.
const {W,H,Q,C,S,L,U,K,ease,rand,blend,hexAlpha,tint,scope,alpha,xf,camera,plate,rect,clip,fill,dot,line,linear,glow,image,cover,icon,brand,pen,width,text,title,wave,hot,cursor,art}=require('../lib/paint.cjs');
const {flatBrand,shine,pill,toolbar,badge}=require('../lib/chrome.cjs');
const {max,min,PI,sin,cos,abs,round}=Math;
const small=(c,s,x,y,h,w,col='#494846',align='left',face='GS600')=>text(c,s,x,y,h,col,{face,w,align,track:h*.055});
const accent='#9a3d30',paper='#f6f4f0',primary='#292927',ink='#494846',muted='#a49d91';
function avatar(c,x,y,w){
  // A tiny portrait from the same original outdoor still used in the storefront.
  clip(c,x-w/2,y-w/2,w,w,w/2,()=>{
    c.save();c.filter='grayscale(1)';cover(c,art.left,x-w/2,y-w/2,w,w,.51,.276,4.1);c.restore();
  });
}
function dashHeader(c,x,y,k){
  xf(c,x,y,k,()=>{
    rect(c,-1200,0,1200,76,'#faf9f6');line(c,-1200,75,-.5,75,1,'#e6e4df');
    small(c,'DASHBOARD',-339,41,11.5,82,'#292623');small(c,'HISTORY',-226,41,11.5,59,'#847e74');
    line(c,-339,74,-257,74,2.25,'#b65c50');avatar(c,-116,34,38);icon(c,'exit_to_app',-68,35,20,accent);
  });
}
function dashboardContents(c){
  rect(c,0,0,448,279,paper);
  dashHeader(c,448,0,.358);
  rect(c,18,8,11,11,accent,2.3);title(c,'C',23.5,16.2,7.4,0,'#fff',{face:'GS600'});
  small(c,'KØBENHAVN',34,15.1,5.05,34,primary);small(c,'/  EXPENSE TRACKER',71,15.1,4.85,48,muted);
  small(c,'HEJ,',20,53,12.8,26,primary);small(c,'CHANEL',49,53,12.8,51,'#978e82','left','GS400');
  rect(c,20,62,125,125,'#f4f0e6',7,'#e6e0d7',.5);
  dot(c,82.5,88,11,'#f7f4ef');icon(c,'cloud_upload',82.5,88,10,'#9b4633');
  small(c,'ADD NEW RECEIPT',82.5,114,6.15,57,ink,'center');
  small(c,'DRAG AND DROP IMAGE OR PDF',82,136.4,3.65,69,'#918a80','center');small(c,'AUTOMATICALLY SYNCS TO GOOGLE SHEETS',82,141.7,3.47,88,'#9f9584','center');
  pill(c,36,151,93,15.4,'BROWSE FILES',primary,'#fff',null,3.65,{track:.5,w:29,face:'GS600'});
  rect(c,20,198,125,49,'#fff',6.8,'#ece9e2',.45);dot(c,36,211,1.5,'#69ad70');
  small(c,'CONNECTED TO GOOGLE SHEETS',40,212.6,4,69,'#88847a');
  rect(c,32.6,215.5,100,15.3,'#fefefc',3,'#dfddd6',.5);brand(c,'sheets',47,222.6,8);
  small(c,'OPEN SPREADSHEET',56,224.4,4.48,59,'#343530');
  rect(c,156,45,270,63,'#fdfdfc',7,'#edeae5',.42);
  small(c,'TOTAL EXPENSES',169,61,4.8,46,muted);small(c,'DKK',169,83,8.6,19,'#695f55');small(c,'9,237.00',191,83,16.7,68,'#403e38','left','GS400');
  small(c,'MONTHLY BUDGET',294,61,4.8,51,muted);small(c,'62%',414,61,5.35,11,ink,'right');
  rect(c,294,71,120,2.55,'#eae8e3',2);rect(c,294,71,74,2.55,accent,2);small(c,'DKK 5,763.00 remaining',294,85,4.9,53,muted,'left','GS400');
  rect(c,156,117,270,133,'#fff',7,'#edeae3',.45);
  small(c,'RECENT ACTIVITY',169,136,6.3,59,primary);
  for(let [i,label] of ['ALL EXPENSES','APRIL'].entries())pill(c,330+i*43,126,39,13,label,i?'#faf9f6':'#f8f6f3',ink,'#ece9e5',4,{w:i?16:31,track:.15,lw:.4});
  for(let [j,label] of ['CATEGORY','MERCHANT','AMOUNT'].entries())small(c,label,[167,246,409][j],156.8,4.45,[25,29,22][j],muted,j===2?'right':'left');
  for(let [i,[category,merchant,amt,date]] of [['FOOD','Netto','345.00','23 APR 2026'],['FOOD','Joe & The Juice','82.00','12 APR 2026'],['TRANSPORT','København H','299.00','23 MAR 2026']].entries()){
    let y=178+i*26.5;line(c,166,y-13,414,y-13,.47,'#ecebe8');let w=i===2?35:23;
    rect(c,167,y-5,w,10,'#f4f3ef',4.7);small(c,category,167+w/2,y+1.5,4,w-9,ink,'center');
    text(c,merchant,246,y+1.5,5.3,'#56534f',{face:'GS500'});small(c,amt,410,y,6.8,21,primary,'right');small(c,date,410,y+6.4,3.5,23,muted,'right');
  }
}
const matrix=[
  ['Date','Merchant','Amount','Currency','Category','Description'],
  ['23/04/2026','Netto','345','DKK','Food','Flat white coffee'],
  ['12/04/2026','TAXA 4x35','83','DKK','Transport','Cab'],
  ['23/03/2026','Joe & The Juice','1250','DKK','Home Goods','Chair'],
  ['20/03/2026','Letz Sushi','72','DKK','Personal Care','Facewash'],
  ['19/03/2026','Plantorama','728','DKK','Electronics','Hairdryer'],
  ['17/03/2026','Bilka','135','DKK','Food','Pizza'],
  ['13/03/2026','Fisketorvet','200','DKK','Groceries','Fruits'],
  ['11/03/2026','Magasin','680','DKK','Clothing','Shorts and jeans'],
  ['06/03/2026','Krydstogtet','450','DKK','Entertainment','Movie']
];
function sheet(c){
  c.save();c.shadowColor='#26221e44';c.shadowBlur=15*Q;c.shadowOffsetY=6*Q;rect(c,0,0,816,450,'#fff',11);c.restore();
  clip(c,0,0,816,450,11,()=>{
    rect(c,0,0,816,23,'#2e8f43');
    for(let [i,color] of ['#fc6058','#ffc64f','#31bb6d'].entries())dot(c,11+i*7,11,2.5,color);
    rect(c,32,4,133,20,'#36a24a',5);brand(c,'sheets',43,13,9);text(c,'Copenhagen Expenses',51,15.1,6.2,'#f2fcf2',{face:'Medium'});icon(c,'close',155,13,7,'#fff');icon(c,'add',175,12,10,'#fff');
    rect(c,0,22,816,21,'#36a24a');icon(c,'arrow_back',11,32,10,'#e1f8e5');icon(c,'arrow_forward',27,32,10,'#9bd79e');icon(c,'refresh',43,32,10,'#f7fff7');
    rect(c,55,25,696,14,'#2e8a40',7);icon(c,'tune',64,32,8,'#f0f7ef');text(c,'https://docs.google.com/spreadsheets/d/1iOKvJSn9j8mw3lhQITfNJeKdayxeFrB0w2NT/edit?gid=0#gid=0',73,34.5,6.75,'#eff6f1',{face:'System'});
    rect(c,0,43,816,81,'#f7f9fd');c.translate(0,10);
    brand(c,'sheets',17,59,17);text(c,'Copenhagen Expenses',32,56,10,'#343739',{face:'System'});
    for(let [i,t] of ['star','folder_open','cloud_done'].entries())icon(c,t,152+i*14,52,10,'#535857');
    let off=32;for(const name of ['File','Edit','View','Insert','Format','Data','Tools','Extensions','Help'])off+=text(c,name,off,68.4,7.6,'#24292b',{face:'System'})+9;
    rect(c,7,74,771,22,'#edf2fa',11);
    let start=17;for(const item of ['search','undo','redo','print','format_color_fill','100%','attach_money','%','0.0','123','System','remove','10','add','format_bold','format_italic','format_underlined','format_color_text','format_color_fill','border_all','format_align_left','link','filter_list','table_rows','grid_view','keyboard_arrow_down']){
      if(['100%','%','0.0','123','System','10'].includes(item)){text(c,item,start-4,87,7,'#252827',{face:'Medium'});start+=item.length*5.4+11}else{icon(c,item,start,85,10,'#33363a');start+=17.5}
    }
    text(c,'A1',7,105,6.6,'#444',{face:'System'});icon(c,'arrow_drop_down-fill',48,103,8,ink);text(c,'fx',57,105,7.8,'#909291',{face:'GS450'});text(c,'Date',74,105,6.7,'#434547',{face:'System'});
    rect(c,0,109,816,341,'#fff');rect(c,0,109,816,11.5,'#f7f8f8');rect(c,0,109,23,340,'#f7f8f8');
    const step=55.5,lh=11.7;
    rect(c,23,109,step,11.5,'#d2e3fc');rect(c,0,120,23,lh,'#d2e3fc');rect(c,23,120,step*6,lh,'#efce76');
    for(let j=0;j<16;j++){
      let x=23+j*step;line(c,x,109,x,452,.42,'#bec4c4');title(c,String.fromCharCode(65+j),x+step/2,117,6.45,0,'#45484b',{face:'System'});
    }
    for(let i=0;i<24;i++){
      let y=120+i*lh;line(c,0,y,816,y,.43,'#c3c6c7');title(c,String(i+1),11.5,y+7.64,6.6,0,'#626569',{face:'System'});
      const row=matrix[i];if(!row)continue;
      for(let [j,label] of row.entries()){
        let end=i>0&&(j===2||j===0),lx=23+j*step;
        text(c,label,lx+(end?step-1.51:1.6),y+7.6,6.7,'#131817',{align:end?'right':'left',face:i?'System':'Medium',w:label.length>14?49:0});
      }
    }
    rect(c,23,120,step,lh,null,0,'#3580ed',1.11);dot(c,23+step,120+lh,1.8,'#3580ed');
  });
}
function dashboard(c,f){
  if(f<656){
    let y=K(f,615,363,617,350,621,325,625,293,629,237,633,169,635,139,639,96,642,74,646,55,649,45,653,30,655,17);
    xf(c,97,y,1,()=>clip(c,0,0,448,279,11,()=>dashboardContents(c)));return;
  }
  const x=K(f,656,58,672,60,684,61,694,74,700,75,706,70,711,59,714,37,716,14);
  const by=K(f,656,84,660,62,668,43,674,38,681,36,689,41,696,44,710,44.2,716,44.7);
  const k=K(f,656,3.05,682,2.99,704,2.82,716,2.795);
  xf(c,x,by-158.6*k,k,()=>dashboardContents(c));
  if(f>=680){
    const sx=K(f,680,452,685,281,690,180,693,148,696,132,699,120,702,112,706,102,711,84,716,40);
    const sy=K(f,680,441,684,363,687,304,690,229,693,182,696,142,699,122,702,108,706,96,711,88,716,84);
    const rotation=K(f,680,-.159,685,-.146,690,-.114,693,-.072,696,-.034,699,-.024,702,-.018,706,-.006,714,0);
    xf(c,sx,sy,K(f,683,1.07,695,1.02,705,1,716,.996),z=>sheet(z),rotation);
  }
  if(f>=657){let x=K(f,657,489,662,434,668,403,674,393,680,391,686,398,696,435,707,448,716,430),y=K(f,657,382,662,274,668,238,674,218,682,209,695,219,706,232,716,237);
    cursor(c,x-4,y+6*U(f,687,677),K(f,657,1.39,677,1.29,682,1.07,686,1.36,716,1.46),'#42a46d',-.18)}
}
function publish(c,f){
  let px=K(f,717,320,726,322,734,329,741,320,748,302,753,294,762,289,766,279,769,243,774,233,782,224,792,221);
  let py=K(f,717,203,732,202,741,201,751,194,777,193,788,191,793,180,800,172,808,175,817,185,822,179,824,169,826,148);
  let w=K(f,717,269,727,232,734,235,741,218,746,171,751,129,758,121,765,117);
  const label=w/3.05;
  if(f<735){
    // Blue letters are already readable before the pale front overtakes them.
    const span=width(c,'Publish',label,'GS500'),edge=K(f,717,-.91,721,-.55,724,.043,727,.421,732,.98,735,1.47);
    const col=linear(c,(edge-.38)*span,0,(edge+.42)*span,0,'#f6f9ff','#eff5ff','#92b8fa','#4285f6','#3d79ed');
    title(c,'Publish',px,py,label,w,col,{face:'GS500',blur:K(f,717,6.7,721,.88,725,.43,734,.24),a:U(f,717,721)});
  }else title(c,'Publish',px,py,label,w,'#fafbff',{face:f<744?'GS500':'GS450',blur:.18});
  const bx=K(f,744,397,751,391,758,385,765,375,769,337,779,317,792,312),by=K(f,746,177,775,180,786,177,794,166,800,159,807,162,817,168,822,165,826,144);
  if(f>=765){const lx=K(f,765,306,770,322,778,344,783,347,826,347),y=K(f,766,197,785,190,793,179,800,172,808,173,817,179,822,177,826,163);
    clip(c,bx+14,61,292,175,0,()=>wave(c,'without',lx,y,37.6,129,U(f,764,783),{face:'GS450',align:'left',overlap:9,tint:'#558af9',blur:1.6}));
  }
  if(f>=743){let size=K(f,743,0,750,36,754,43,779,42,819,43,826,42);glow(c,bx-10,by+1,size*1.4,size*1.2,'#4b81df',.39);glow(c,bx+12,by-5,size*1.21,size*1.1,'#ea7347',.31);badge(c,bx,by,size)}
  if(f>=789)wave(c,'a credit card',324,K(f,789,250,795,235,803,229,808,228,817,234,822,235,826,229),37.25,205,U(f,790,805),{tint:'#6e9eff',blur:2.24,overlap:10,face:'GS450',fade:1});
}
function appZoom(c,f){
  let k=K(f,827,1,858,1,870,1,874,.968,878,.886,880,.824),right=K(f,827,590,847,591,870,591,874,582,878,547,880,524);
  let y=K(f,827,266,828,243,831,220,836,211,842,206,848,204,856,203,866,203,875,201,880,195);
  let b=K(f,827,10.25,830,2.12,834,.12,868,0,875,.6,878,3,880,9);
  // The arrow and the app are behind the same moving lens. Keep the
  // pointer in screen coordinates but defocus it with the dashboard.
  plate(c,z=>{
    xf(z,right,y,k,()=>{
    clip(z,-1200,-146,1200,696,21,()=>{
      rect(z,-1200,-146,1200,212,'#1e1f20');toolbar(z,0,-144,1.15,f>=857);
      line(z,-1200,-73,0,-73,1,'#353637');rect(z,-56,-56,39,38,'#222324',7,'#39393b');icon(z,'draw',-36,-37,19,'#e7e7e7');
      rect(z,-1200,0,1200,436,paper);dashHeader(z,0,0,1);rect(z,-988,125,922,375,'#fff',21);
    });rect(z,-1200,-146,1200,696,null,21,'#46474a',.82);
    });
    const x=K(f,827,426,831,412,842,408,850,410,856,418,861,413,870,414,875,429,880,498),v=K(f,827,247,831,164,842,128,850,119,856,102,857,95,862,95,869,103,875,119,880,179);
    cursor(z,x,v,K(f,827,1.45,852,1.52,857,1.09,861,1.51,880,1.4),'#43ac68',-.245);
  },b);
}
function tile(c,f){
  const x=K(f,881,272,887,309,895,319,902,321),y=K(f,881,216,888,194,895,183,902,181),w=K(f,881,44,889,74,901,84);
  let bloom=K(f,881,.01,892,.11,899,.44,909,.91);
  glow(c,271,205,217,198,'#4523a4',bloom*U(f,908,886));
  glow(c,260,119,269,233,'#ed3b07',bloom*.57);glow(c,410,184,231,213,'#daaf20',bloom*.42);glow(c,422,217,183,163,'#1aad34',bloom*.39);
  if(f>=898){let a=U(f,899,917);title(c,'Setting up domain',185,186,14,117,'#987d77',{a:a*.47});title(c,'Publishing your app',472,186,14,128,'#c3b598',{a:a*.59})}
  plate(c,z=>{rect(z,x-w/2,y-w/2,w,w,'#070707',w*.219,'#272727',1);icon(z,'rocket_launch',x,y,w*.61,'#f4f4f4')},K(f,881,8.2,885,3.43,892,.27,898,0),K(f,881,.32,883,.49,888,.84,893,1));
}
module.exports={dashboard,publish,appZoom,tile};
