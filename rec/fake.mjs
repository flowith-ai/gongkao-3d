// 没有配音时先按字数估一份 cue.json，试镜头用
import fs from 'fs';const {LINES,SHOTS,BIG,END}=await import('./script.mjs');const C={len:{},t0:{},order:[],subs:{},big:BIG,end:END};const real=process.argv[2]&&JSON.parse(fs.readFileSync(process.argv[2]));let T=0;
for(const[k,ids,pad=.25,lead=0]of SHOTS){let t=lead;C.t0[k]=T;C.order.push(k);C.subs[k]=[];for(const id of ids){const ch=LINES[id].split('|'),n=ch.map(x=>x.replace(/[，。？：、！\s]/g,'').length),d=real?real[id].d:n.reduce((a,b)=>a+b)/5.6;let p=real?real[id].p:(()=>{let s=0;return n.map(x=>{const v=s;s+=x/5.6;return v})})();C[id]={s:T+t,e:T+t+d,p:p.map(x=>T+t+x),shot:k};ch.forEach((x,i)=>C.subs[k].push([t+p[i],t+(p[i+1]??d+.18),x.replace(/[，。：]$/,'')]));t+=d+.14}C.len[k]=Math.round((t-.14+pad)*30)/30;T+=C.len[k]}
// 第二句三个词各配一个镜头
{const h=C.h2,k0=C.t0.s1b,L=C.len.s1b,b=[0,h.p[1]-k0-.06,h.p[2]-k0-.06,L].map(x=>Math.round(x*30)/30);['s1x','s1y','s1z'].forEach((k,i)=>{C.len[k]=b[i+1]-b[i];C.t0[k]=k0+b[i];C.subs[k]=[[0,9,C.subs.s1b[i][2]]]});C.order.splice(C.order.indexOf('s1b'),1,'s1x','s1y','s1z')}
fs.writeFileSync('rec/cue.json',JSON.stringify(C));console.log(T.toFixed(1)+'s',JSON.stringify(C.len));
