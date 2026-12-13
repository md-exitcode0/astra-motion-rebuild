#!/usr/bin/env node
// Native per-frame stage. No access to study media or side-by-side here.
const fs=require('node:fs'),path=require('node:path');
const {init,createCanvas,stage,Q,work,loadImage,art,fill,scope}=require('./lib/paint.cjs');
const tracks=['TL','TR','BL','BR'].map(t=>require(`./tracks/${t}.cjs`));
const args=process.argv.slice(2);if(!args[0])throw Error('render.cjs DIRECTORY [FROM TO] or DIRECTORY 0,12,33,48');
const out=path.resolve(args[0]),begin=Number(args[1]??0),end=Number(args[2]??args[1]??909);
const frames=args[1]?.includes(',')?args[1].split(',').map(Number):Array.from({length:end-begin+1},(_,i)=>begin+i);
if(!frames.length||frames.some(f=>!Number.isInteger(f)||f<0||f>=910))throw Error('Expected an ordered range or a list of indices from 0 to 909.');
const nm=f=>('000'+f).slice(-4);
const can=createCanvas(Math.round(1280*Q),Math.round(720*Q)),z=can.getContext('2d');
const panels=tracks.map(stage);
(async()=>{
  fs.mkdirSync(out,{recursive:true});await init();let t=Date.now();
  for(const f of frames){
    if(!Number.isInteger(f)||f<0||f>909)throw Error('Frame outside film: '+f);
    if(f>=230&&f<340){let fname=path.resolve(work,'race',nm(f)+'.png');if(fs.existsSync(fname))art.race=await loadImage(fname);else if(process.env.ROUGH!=='1')throw Error('Missing rendered racing plate: '+fname)}
    for(let i=0;i<4;i++){
      const c=panels[i];c.resetTransform();c.scale(Q,Q);fill(c,'#000');scope(c,p=>tracks[i](p,f));
      z.drawImage(c.canvas,(i%2)*640*Q,(i>>1)*360*Q);
    }
    let file=path.join(out,nm(f)+'.png');
    fs.writeFileSync(file+'.tmp',can.toBuffer('image/png'));fs.renameSync(file+'.tmp',file);
    if(f%45===0||f===frames.at(-1))console.log(`f${f} ${(Date.now()-t)/1000}s, resident ${Math.ceil(process.memoryUsage().rss/1048576)}MB`);
  }
})().catch(e=>{console.error(e);process.exitCode=1});
