// node tools/media.mjs：README 和分享用的图 → media/
import {serve,browser} from './lib.mjs';import fs from 'fs';fs.mkdirSync('media',{recursive:true});const{s,url}=await serve(),b=await browser();const C=JSON.parse(fs.readFileSync('rec/cue.json'));
const L=[['cover','s1',2.9,1280,640],['fold','s3',-.35,1280,720],['cut','s1y',-.03,1280,720],['pack','s7',-.3,1280,720]];
await Promise.all(L.map(async([n,k,t,w,h])=>{const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:1.25});p.setDefaultTimeout(120000);p.on('pageerror',e=>console.log(n,e.message));await p.addInitScript({path:'rec/clock.js'});await p.goto(url+'index.html?still=1');await p.waitForFunction('window.ok',null,{polling:50});await p.addScriptTag({path:'rec/shots.js'});
 await p.evaluate(([C,k])=>{Object.defineProperty(app.st,'nMove',{get:()=>window.NM||1,set(){}});for(let i=0;i<90;i++)__tick(33);app.S.touched=true;window.FM=film(C);FM.start(k)},[C,k]);const N=Math.round((t<0?C.len[k]+t:t)*30);
 await p.evaluate(N=>{for(let f=0;f<N-1;f++)FM.frame(1/30);window.NM=24;FM.frame(1/30);for(const q of['#sub','#big','#cur','#rip'])document.querySelector(q).style.display='none'},N);await p.screenshot({path:`media/${n}.jpg`,type:'jpeg',quality:86});await p.close()}));
await b.close();s.close();fs.copyFileSync('media/cover.jpg','web/cover.jpg')
