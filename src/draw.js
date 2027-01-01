// 平面图：题面、选项、打印共用。单位＝厘米，y 向下。figs(q) 给出每张图的大小、画法和原点，三维那边按同一个原点“立起来”
import * as G from './geo.js';import {TP} from './gen.js';import {SOL,HOL} from './solids.js';
export const INK='#1c1b1a',RED='#c8321f',W=17.4,H=4.75;const LW=.028;
export const SERIF='"QSerif","Songti SC","SimSun",serif',HAND='"QHand","Kaiti SC",cursive';
export function txt(c,s,x,y,size,o={}){c.save();c.translate(x,y);c.scale(.01,.01);c.font=`${o.w||400} ${size*100}px ${o.f||SERIF}`;c.fillStyle=o.c||INK;c.textAlign=o.a||'left';c.textBaseline=o.b||'alphabetic';c.fillText(s,0,0);c.restore()}
export const tw=(c,s,size,f=SERIF,w=400)=>{c.save();c.font=`${w} ${size*100}px ${f}`;const n=c.measureText(s).width/100;c.restore();return n};
export function wrap(c,s,size,w,first=0){const no='，。？、）：；”',out=[];let l='',x=first;for(const ch of s){const cw=tw(c,ch,size);if(x+cw>w&&!no.includes(ch)){out.push(l);l='';x=0}l+=ch;x+=cw}if(l)out.push(l);return out}
const path=(c,p,close=1)=>{p.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));close&&c.closePath()};
const line=(c,...p)=>{c.beginPath();path(c,p,0);c.stroke()};
const pen=(c,w=LW,col=INK)=>{c.lineWidth=w;c.strokeStyle=col;c.fillStyle=col;c.lineJoin='round';c.lineCap='round'};
// 图案：在 1×1 的格子里（中心为原点，y 向下）
export function sym(c,s,rot=0,lw=.034,col=INK,base){c.save();c.rotate(rot*Math.PI/2);pen(c,lw,col);const st=()=>{if(!base)return c.stroke();c.save();c.setTransform(base);c.lineWidth=LW;c.stroke();c.restore()},line=(c,...p)=>{c.beginPath();path(c,p,0);st()};const f=(...p)=>{c.beginPath();path(c,p);c.fill()};
 if(s==='tri')f([-.5,-.5],[.5,-.5],[-.5,.5]);if(s==='dia')line(c,[-.5,.5],[.5,-.5]);if(s==='dot'){c.beginPath();c.arc(-.25,-.25,.115,0,7);c.fill()}if(s==='cir'){c.beginPath();c.arc(0,0,.25,0,7);st()}if(s==='plus'){line(c,[0,-.5],[0,.5]);line(c,[-.5,0],[.5,0])}
 if(s==='bars'){line(c,[-.5,-.16],[.5,-.16]);line(c,[-.5,.16],[.5,.16])}if(s==='half')f([-.5,-.5],[.5,-.5],[.5,0],[-.5,0]);if(s==='arrow'){line(c,[0,.32],[0,-.1]);f([0,-.36],[.17,-.05],[-.17,-.05])}if(s==='tee'){line(c,[-.5,-.12],[.5,-.12]);line(c,[0,-.12],[0,.5])}if(s==='sq')f([-.17,-.17],[.17,-.17],[.17,.17],[-.17,.17]);if(s==='ell'){line(c,[-.17,-.5],[-.17,.17],[.5,.17])}
 if(s==='?')txt(c,'?',0,.2,.6,{a:'center',c:RED,w:600});c.restore()}
// 四面体每面的图案：pts 三个角，k 指向第几个角
export function tpat(c,s,pts,k,lw=.03,col=INK){const m=[0,1].map(i=>(pts[0][i]+pts[1][i]+pts[2][i])/3),P=pts[k??0],A=pts[((k??0)+1)%3],B=pts[((k??0)+2)%3],L=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];pen(c,lw,col);if(s==='cor'){c.beginPath();path(c,[P,L(P,A,.46),L(P,B,.46)]);c.fill()}if(s==='hol'){const q=L(m,P,.38);const t=[P,A,B].map(p=>[q[0]+(p[0]-m[0])*.26,q[1]+(p[1]-m[1])*.26]);c.beginPath();path(c,t);c.stroke()}if(s==='mid')line(c,P,L(A,B,.5));const e=Math.hypot(P[0]-A[0],P[1]-A[1]);if(s==='dot'){const q=L(m,P,.5);c.beginPath();c.arc(q[0],q[1],e*.075,0,7);c.fill()}if(s==='ctr'){c.beginPath();c.arc(m[0],m[1],e*.13,0,7);c.stroke()}}
export const OBF=G.OB,OBR=[0,.34];
const pj=(ob,u)=>(x,y,z)=>[u*(x-ob[0]*z),-u*(y-ob[1]*z)];
// 积木线稿。o:{grey:Set, lab:Map, seam}
export function blocks(c,cells,u,o={}){const S=G.pset(cells),P=pj(OBF,u);const L=[...cells].sort((a,b)=>(a[0]*OBF[0]+a[1]*OBF[1]+a[2])-(b[0]*OBF[0]+b[1]*OBF[1]+b[2]));const has=p=>S.has(G.K(p));
 for(const p of L){const[x,y,z]=p;for(const v of G.VIEW){if(has(G.add(p,v.n)))continue;const o0=[x+.5,y+.5,z+.5],ct=G.add(o0,G.mul(v.n,.5));const cn=(a,b)=>P(...G.add(ct,G.add(G.mul(v.r,a/2),G.mul(v.u,b/2))));c.beginPath();path(c,[cn(-1,-1),cn(1,-1),cn(1,1),cn(-1,1)]);c.fillStyle=o.grey?.has(G.K(p))?'#8f8d89':'#fff';c.fill();pen(c,o.lw||LW);
  for(const[d,a,b]of[[v.r,[1,-1],[1,1]],[G.neg(v.r),[-1,-1],[-1,1]],[v.u,[-1,1],[1,1]],[G.neg(v.u),[-1,-1],[1,-1]]]){const q=G.add(p,d);if(o.seam===false&&has(q)&&!has(G.add(q,v.n)))continue;line(c,cn(...a),cn(...b))}
  if(o.lab?.has(G.K(p))&&v.n[2]===1){const m=P(...ct);txt(c,o.lab.get(G.K(p)),m[0],m[1]+u*.2,u*.6,{a:'center'})}}}
 if(o.lab)for(const[k,l]of o.lab){const p=k.split(',').map(Number);if(has(G.add(p,[0,0,1]))){const v=!has(G.add(p,[0,1,0]))?G.VIEW[1]:G.VIEW[2];const m=P(...G.add([p[0]+.5,p[1]+.5,p[2]+.5],G.mul(v.n,.5)));txt(c,l,m[0],m[1]+u*.13,u*.42,{a:'center'})}}}
const hull=p=>{p=[...p].sort((a,b)=>a[0]-b[0]||a[1]-b[1]);const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);const h=q=>{const o=[];for(const x of q){while(o.length>1&&cr(o.at(-2),o.at(-1),x)<=1e-9)o.pop();o.push(x)}o.pop();return o};return[...h(p),...h(p.reverse())]};
const dash=(c,on)=>c.setLineDash(on?[.07,.06]:[]);
const RG=(P,R,y,a=0,b=360,n=72)=>Array.from({length:n+1},(_,i)=>{const t=(a+(b-a)*i/n)*Math.PI/180;return P(R*Math.cos(t),y,R*Math.sin(t))});
export const isRound=k=>['cyl','cone','tube','funnel','bowl'].includes(k);
export function solid(c,k,u,o={}){const ob=isRound(k)?OBR:OBF,P=pj(ob,u),S=SOL[k]||HOL[k];pen(c,o.lw||LW);
 if(isRound(k)){const base=k==='cone'?[[1.1,0]]:[[1,0],[1,2]];const pts=base.flatMap(([R,y])=>RG(P,R,y));if(k==='cone')pts.push(P(0,2.2,0));c.beginPath();path(c,hull(pts));c.fillStyle='#fff';c.fill();c.stroke();if(k!=='cone'){c.beginPath();path(c,RG(P,1,2));c.stroke()}dash(c,1);line(c,...RG(P,base[0][0],0,180,360));
  if(k==='tube'){line(c,P(-.55,2,0),P(-.55,0,0));line(c,P(.55,2,0),P(.55,0,0));line(c,...RG(P,.55,0));dash(c);line(c,...RG(P,.55,2))}if(k==='funnel'){line(c,P(-.78,2,0),P(0,.6,0),P(.78,2,0));dash(c);line(c,...RG(P,.78,2))}if(k==='bowl'){line(c,...Array.from({length:41},(_,i)=>P(.75*Math.cos(Math.PI*(1+i/40)),2+.75*Math.sin(Math.PI*(1+i/40)),0)));dash(c);line(c,...RG(P,.75,2))}dash(c);return}
 const F=S.out,ed=new Map();const vd=[ob[0],ob[1],1];const ctr=[0,.8,0];for(const f of F){let n=G.cross(G.sub(f[1],f[0]),G.sub(f[2],f[0]));if(G.dot(n,G.sub(f[0],ctr))<0)n=G.neg(n);const vis=G.dot(n,vd)>1e-9;f.forEach((a,i)=>{const b=f[(i+1)%f.length],k=[a,b].map(p=>p.map(v=>v.toFixed(3)).join()).sort().join('|');const e=ed.get(k)||{a,b,v:0};e.v|=vis;ed.set(k,e)})}
 c.beginPath();path(c,hull(F.flat().map(p=>P(...p))));c.fillStyle='#fff';c.fill();for(const pass of[0,1])for(const e of ed.values())if(!!e.v===!!pass){dash(c,!pass);line(c,P(...e.a),P(...e.b))}dash(c);
 if(k==='block'){dash(c,1);line(c,...RG(P,.6,0));for(const t of[[-.6*Math.cos(.38),.6*Math.sin(.38)],[.6*Math.cos(.38),-.6*Math.sin(.38)]])line(c,P(t[0],2,t[1]),P(t[0],0,t[1]));dash(c);line(c,...RG(P,.6,2))}}
export function shape(c,g,s,o={}){pen(c,o.lw||LW,o.c||INK);c.beginPath();for(const poly of g)for(const r of poly)path(c,r.map(p=>[p[0]*s,-p[1]*s]));c.fillStyle=o.fill||'#e4e2dc';c.fill('evenodd');c.stroke()}
export const gbox=g=>{const p=g.flat(2);const x=p.map(q=>q[0]),y=p.map(q=>q[1]);return[Math.min(...x),Math.min(...y),Math.max(...x),Math.max(...y)]};
export function cubePic(c,o,u,q=-1){const P=pj(OBF,u);G.VIEW.forEach((v,k)=>{const ct=G.add([.5,.5,.5],G.mul(v.n,.5)),m=P(...ct),r=P(...v.r),up=P(...v.u),base=c.getTransform();c.save();c.transform(r[0],r[1],-up[0],-up[1],m[0],m[1]);c.fillStyle='#fff';c.fillRect(-.5,-.5,1,1);sym(c,o[k].s,o[k].rot,.03,INK,base);c.restore();const cn=(a,b)=>P(...G.add(ct,G.add(G.mul(v.r,a/2),G.mul(v.u,b/2))));pen(c);c.beginPath();path(c,[cn(-1,-1),cn(1,-1),cn(1,1),cn(-1,1)]);c.stroke()})}
export function netPic(c,net,u,o={}){net.cells.forEach(([x,y],i)=>{c.save();c.translate((x+.5)*u,(y+.5)*u);c.scale(u,u);if(!o.clear){c.fillStyle=o.fill?.(i)||'#fff';c.fillRect(-.5,-.5,1,1)}if(o.sym!==false){if(i===o.q){if(!o.noq)sym(c,'?')}else sym(c,net.sym[i],net.rot[i],.036/u)}pen(c,LW/u);c.strokeRect(-.5,-.5,1,1);c.restore()})}
export function viewPic(c,g,u,grid){pen(c,LW*1.1);const L=grid?[]:G.vlines(g);if(grid)g.forEach((r,y)=>r.forEach((v,x)=>{if(v!=null)c.strokeRect(x*u,y*u,u,u)}));for(const[a,b,d,e]of L)line(c,[a*u,b*u],[d*u,e*u])}
const hist=(h,H=3)=>Array.from({length:H},(_,r)=>h.map(n=>H-r<=n?1:null));
// 每张图：{id,w,h,org:[x,y]（图内原点）,draw(c)（已移到原点）,label,u,ob}
function box3(cells,u){const d=G.pdim(cells);return{w:u*(d[0]+OBF[0]*d[2]),h:u*(d[1]+OBF[1]*d[2]),org:[u*OBF[0]*d[2],u*d[1]]}}
function solidBox(k,u){const ob=isRound(k)?OBR:OBF,P=pj(ob,u),p=(SOL[k]||HOL[k]).out.flat().map(v=>P(...v)),x=p.map(q=>q[0]),y=p.map(q=>q[1]);return{w:Math.max(...x)-Math.min(...x),h:Math.max(...y)-Math.min(...y),org:[-Math.min(...x),-Math.min(...y)],ob}}
export function figs(q,big=1){const F=[],opt=(k,f)=>F.push({id:'o'+k,k,label:'ABCD'[k],...f}),stem=(id,f)=>F.push({id,...f});const T=q.type;
 if(T==='fold'||T==='turn'){const u=.82*big;stem('net',netBox(q.net,u,{}));q.opts.forEach((o,k)=>opt(k,cubeBox(o,1.08*big)))}
 if(T==='patch'){stem('net',netBox(q.net,.82*big,{q:q.miss}));stem('pic',{...cubeBox(q.pic,1.08*big)});q.opts.forEach((o,k)=>{const u=1.08*big;opt(k,{w:u,h:u,org:[u/2,u/2],u,draw:c=>{c.save();c.scale(u,u);c.fillStyle='#fff';c.fillRect(-.5,-.5,1,1);sym(c,o.s,o.rot,.036/u);pen(c,LW/u);c.strokeRect(-.5,-.5,1,1);c.restore()}})})}
 if(T==='tet')q.opts.forEach((n,k)=>{const u=1.42*big;opt(k,{w:n.w*u,h:n.h*u,org:[0,n.h*u],u,draw:c=>{for(const t of n.tris){const p=t.pts.map(([x,y])=>[x*u,-y*u]);c.beginPath();path(c,p);c.fillStyle='#fff';c.fill();const f=n.face[t.f];tpat(c,f.s,p,f.p==null?null:t.v.indexOf(f.p));pen(c);c.beginPath();path(c,p);c.stroke()}}})});
 if(T==='sect'||T==='hol'){const u=.92*big;stem('solid',{...solidBox(q.sol,u),u,draw:c=>solid(c,q.sol,u)});q.opts.forEach((o,k)=>{const b=gbox(o.g),w=b[2]-b[0],h=b[3]-b[1],s=Math.min(.9,2.15/w,2/h)*big;opt(k,{w:w*s,h:h*s,org:[-b[0]*s,b[3]*s],u:s,draw:c=>shape(c,o.g,s)})})}
 if(T==='view'){const u=.6*big,b=box3(q.c,u),pad=.98*big;stem('solid',{w:b.w+pad,h:b.h,org:[b.org[0]+pad,b.org[1]],ob:OBF,u,draw:c=>{blocks(c,q.c,u,{seam:false});const P=pj(OBF,u),a=P(-.15,.2,4.15),e=P(-.15,.2,3.1);pen(c,.035);const d=G.norm([e[0]-a[0],e[1]-a[1],0]);line(c,a,e);c.beginPath();path(c,[e,[e[0]-d[0]*.2-d[1]*.08,e[1]-d[1]*.2+d[0]*.08],[e[0]-d[0]*.2+d[1]*.08,e[1]-d[1]*.2-d[0]*.08]]);c.fill();txt(c,'正面',a[0]-.05,a[1]+.02,.26*big,{a:'right'})}});q.opts.forEach((o,k)=>{const v=.62*big;opt(k,{w:o.g[0].length*v,h:o.g.length*v,org:[0,0],u:v,draw:c=>viewPic(c,o.g,v)})})}
 if(T==='top'){const u=.66*big;[['main',q.F,'主视图'],['left',q.L,'左视图']].forEach(([id,h,l])=>stem(id,{w:3*u,h:3*u,org:[0,0],u,label:l,small:1,draw:c=>viewPic(c,hist(h),u,1)}));q.opts.forEach((o,k)=>opt(k,{w:3*u,h:3*u,org:[0,0],u,draw:c=>viewPic(c,o.o.map(r=>r.map(v=>v?1:null)),u,1)}))}
 if(T==='pack'){const u=.5*big;q.pic.forEach((p,i)=>stem('p'+i,{...box3(p,u),u,ob:OBF,label:'①②③'[i],draw:c=>blocks(c,p,u)}));q.opts.forEach((o,k)=>opt(k,{...box3(o.c,u),u,ob:OBF,draw:c=>blocks(c,o.c,u)}))}
 if(T==='grey'){const u=.62*big;stem('S',{...box3(q.S,u),u,ob:OBF,draw:c=>blocks(c,q.S,u,{grey:new Set([G.K(q.ga),G.K(q.gb)])})});stem('p0',{...box3(q.pa,u),u,ob:OBF,label:'①',draw:c=>blocks(c,q.pa,u,{grey:new Set([G.K(q.gpa)])})});stem('p1',{...box3(q.pb,u),u,ob:OBF,label:'②',draw:c=>blocks(c,q.pb,u,{lab:new Map(q.opts.map((p,k)=>[G.K(p),'ABCD'[k]]))})})}
 return F}
export function netBox(net,u,o){const w=Math.max(...net.cells.map(c=>c[0]))+1,h=Math.max(...net.cells.map(c=>c[1]))+1;return{w:w*u,h:h*u,org:[0,0],u,draw:c=>netPic(c,net,u,o)}}
function cubeBox(o,u){return{w:u*(1+OBF[0]),h:u*(1+OBF[1]),org:[u*OBF[0],u],u,ob:OBF,draw:c=>cubePic(c,o,u)}}
const ZT=1.5,ZB=4.02;
export function layout(q){const F=figs(q),st=F.filter(f=>f.k===undefined),op=F.filter(f=>f.k!==undefined);const put=(f,cx)=>{f.x=cx-f.w/2;f.y=(ZT+ZB)/2-f.h/2;if(['pack','grey','fold','turn','patch','view','sect','hol'].includes(q.type)&&f.ob)f.y=ZB-f.h;if(f.y+f.h>ZB)f.y=ZB-f.h;f.ox=f.x+f.org[0];f.oy=f.y+f.org[1]};
 const C={fold:[[3],[7.8,10.35,12.9,15.45]],turn:[[3],[7.8,10.35,12.9,15.45]],patch:[[2.7],[9.6,11.6,13.6,15.6]],tet:[[],[2.45,6.7,10.95,15.2]],sect:[[2.7],[6.9,9.8,12.7,15.6]],hol:[[2.7],[6.9,9.8,12.7,15.6]],view:[[2.9],[7.6,10.2,12.8,15.4]],top:[[1.95,4.7],[8.2,10.7,13.2,15.7]],pack:[[1.75,4.05,6.35],[9.2,11.45,13.7,15.95]],grey:[[2.9,8.4,13.6],[]]}[q.type];if(q.type==='patch')C[0].push(6.6);
 st.forEach((f,i)=>put(f,C[0][i]));op.forEach((f,i)=>put(f,C[1][i]));return F}
export function drawQ(c,q,n){const L=layout(q),fs=.4,ind=.78;txt(c,n+'．',0,.62,fs);wrap(c,q.stem,fs,W-ind-.1).forEach((l,i)=>txt(c,l,ind,.62+i*.6,fs));for(const f of L){c.save();c.translate(f.ox,f.oy);f.draw(c);c.restore();if(f.label)txt(c,f.label,f.x+f.w/2,ZB+.5,f.small?.3:.38,{a:'center'})}return L}
export {hist,path,line,pen};
