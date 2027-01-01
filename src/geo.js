// Geometry core: rotations, nets, tetrahedra, blocks and sections. Drawing, explaining and checking all use this file.
import pc from 'polygon-clipping';
export const rng=s=>{let a=s>>>0;const r=()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 r.get=()=>a>>>0;r.i=n=>Math.floor(r()*n);r.pick=a=>a[r.i(a.length)];r.shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=r.i(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};return r};
export const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,k)=>a.map(v=>v*k),neg=a=>a.map(v=>-v||0),dot=(a,b)=>a.reduce((s,v,i)=>s+v*b[i],0),
 cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],len=a=>Math.hypot(...a),norm=a=>mul(a,1/len(a)),eq=(a,b)=>a.every((v,i)=>v===b[i]);
export const K=a=>a.join();
// ── The 24 rotations (integer matrices, as rows: R[i]·v)
export const ROT=(()=>{const ax=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],o=[];for(const x of ax)for(const y of ax)if(!dot(x,y)){const z=cross(x,y).map(v=>v||0);o.push([[x[0],y[0],z[0]],[x[1],y[1],z[1]],[x[2],y[2],z[2]]])}return o})();
export const app=(R,v)=>[0,1,2].map(i=>R[i][0]*v[0]+R[i][1]*v[1]+R[i][2]*v[2]||0);
export const matMul=(A,B)=>A.map(r=>[0,1,2].map(j=>r[0]*B[0][j]+r[1]*B[1][j]+r[2]*B[2][j]||0));
export const inv=R=>[0,1,2].map(i=>[0,1,2].map(j=>R[j][i]));
// ── Patterns: ord is the rotational symmetry (1: all four directions differ; 2: same after a half turn; 4: same every way)
export const SYM={tri:{n:'黑三角',o:1},dia:{n:'斜线',o:2},dot:{n:'角上黑点',o:1},cir:{n:'圆圈',o:4},plus:{n:'十字',o:4},bars:{n:'双横线',o:2},half:{n:'半边黑',o:1},arrow:{n:'箭头',o:1},tee:{n:'T 字',o:1},sq:{n:'黑方块',o:4},blank:{n:'空白面',o:4},ell:{n:'折角',o:1}};
const rk=(s,r)=>s+(((r%4)+4)%4)%({1:4,2:2,4:1}[SYM[s].o]);
// ── The 11 nets of a cube (x right, y down)
export const NETS=[
 [[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[0,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[1,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[2,2]],[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]],[[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]],
 [[0,0],[1,0],[1,1],[2,1],[3,1],[1,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[2,2]],[[0,0],[1,0],[1,1],[2,1],[3,1],[3,2]],
 [[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]],[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]]];
export const NETK=['1-4-1','1-4-1','1-4-1','1-4-1','1-4-1','1-4-1','2-3-1','2-3-1','2-3-1','2-2-2','3-3'];
export function varNet(cells,q,flip){let c=cells.map(([x,y])=>{if(flip)x=-x;for(let i=0;i<q;i++)[x,y]=[-y,x];return[x,y]});const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(([x,y])=>[x-mx,y-my])}
// Fold it: printed side out, folding down. Each cell gets its outward normal n, right r and up u; parent is the cell across the crease
export function fold(cells){const at=new Map(cells.map((c,i)=>[K(c),i]));const base=cells.map((c,i)=>[i,[[1,0],[-1,0],[0,1],[0,-1]].filter(d=>at.has(K(add(c,d)))).length]).sort((a,b)=>b[1]-a[1])[0][0];
 const f=Array(6),par=Array(6).fill(-1),dir=Array(6);f[base]={n:[0,1,0],r:[1,0,0],u:[0,0,-1]};const q=[base],ord=[base];
 while(q.length){const i=q.shift(),{n,r,u}=f[i];for(const[d,g]of[[[1,0],{n:r,r:neg(n),u}],[[-1,0],{n:neg(r),r:n,u}],[[0,-1],{n:u,r,u:neg(n)}],[[0,1],{n:neg(u),r,u:n}]]){const j=at.get(K(add(cells[i],d)));if(j===undefined||f[j])continue;f[j]=g;par[j]=i;dir[j]=d;q.push(j);ord.push(j)}}
 return{f,par,dir,base,ord}}
export const upVec=(fr,rot)=>[fr.u,fr.r,neg(fr.u),neg(fr.r)][((rot%4)+4)%4];
// The three faces you can see (front, top, right) and what counts as up and right on each
export const VIEW=[{n:[0,0,1],u:[0,1,0],r:[1,0,0]},{n:[0,1,0],u:[0,0,-1],r:[1,0,0]},{n:[1,0,0],u:[0,1,0],r:[0,0,-1]}];
export const VN=['正面','顶面','右侧面'];
export function cubeOf(net){const F=fold(net.cells);return net.cells.map((_,i)=>({s:net.sym[i],n:F.f[i].n,up:upVec(F.f[i],net.rot[i]),i}))}
export function look(cube,R){return VIEW.map(v=>{const c=cube.find(c=>eq(app(R,c.n),v.n)),up=app(R,c.up);const rot=eq(up,v.u)?0:eq(up,v.r)?1:eq(up,neg(v.u))?2:3;return{s:c.s,rot,i:c.i}})}
export const vkey=v=>v.map(f=>rk(f.s,f.rot)).join('|');
export const views=cube=>new Set(ROT.map(R=>vkey(look(cube,R))));
// For an option, find the closest pose. Returns the rotation, the faces that do not match and why
export function judge(cube,opt){let best=null;for(const R of ROT){const v=look(cube,R),bad=[0,1,2].filter(k=>rk(v[k].s,v[k].rot)!==rk(opt[k].s,opt[k].rot)),same=v.filter((f,k)=>f.s===opt[k].s).length,sc=(3-bad.length)*10+same;if(!best||sc>best.sc)best={R,v,bad,sc}}
 if(!best.bad.length)return{ok:true,...best};
 const byS=s=>cube.find(c=>c.s===s);for(const[a,b]of[[0,1],[0,2],[1,2]]){const A=byS(opt[a].s),B=byS(opt[b].s);if(A&&B&&A!==B&&eq(A.n,neg(B.n)))return{ok:false,why:'opp',pair:[a,b],...best}}
 const cs=opt.map(o=>byS(o.s));if(cs.every(Boolean)&&new Set(cs).size===3){const d=dot(cross(cs[2].n,cs[1].n),cs[0].n);if(d<0)return{ok:false,why:'mir',...best}}
 return{ok:false,why:'rot',...best}}
// Which corner of each net cell is the vertex shared by three faces: [-1|1 (left/right), -1|1 (up/down, down is positive)]
export function corner(cells,R){const F=fold(cells),p=app(inv(R),[1,1,1]);return cells.map((_,i)=>{const g=F.f[i];return dot(g.n,p)>0?[dot(g.r,p),-dot(g.u,p)]:null})}
export const opposite=cells=>{const F=fold(cells),o=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)if(eq(F.f[i].n,neg(F.f[j].n)))o.push([i,j]);return o};
// ── Regular tetrahedron: vertices 0–3, faces counter-clockwise from outside
export const TF=[[1,2,3],[0,3,2],[0,1,3],[0,2,1]];
export const TROT=(()=>{const o=[];const P=(a,k)=>{if(k===4){let inv=0;for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(a[i]>a[j])inv++;if(inv%2===0)o.push([...a]);return}for(let i=k;i<4;i++){[a[k],a[i]]=[a[i],a[k]];P(a,k+1);[a[k],a[i]]=[a[i],a[k]]}};P([0,1,2,3],0);return o})();
// tet: face[f]={s,p}, p is the vertex the pattern points to (null if symmetric)
export const tkey=t=>TROT.map(g=>{const o=[];t.forEach((c,f)=>{o[g[f]]=c.s+(c.p==null?'':g[c.p])});return o.join('|')}).sort()[0];
const T3=Math.sqrt(3)/2;
export function tetNet(shape,g,turn){// g maps standard vertices to real ones; returns four triangles: {pts:[[x,y]×3],v:[vertex×3],f:face}
 const lab=TF[3].map(v=>g[v]);const tri=[];const mk=(pts,v)=>{const f=[0,1,2,3].find(x=>!v.includes(x));tri.push({pts,v,f});return tri.length-1};
 mk([[0,0],[1,0],[.5,T3]],lab);const ext=(i,e)=>{const t=tri[i],a=e,b=(e+1)%3,c=(e+2)%3,A=t.pts[a],B=t.pts[b],C=t.pts[c],D=[A[0]+B[0]-C[0],A[1]+B[1]-C[1]];const j=mk([B,A,D],[t.v[b],t.v[a],t.f]);tri[j].par=i;tri[j].edge=[A,B];return j};
 if(shape==='tri'){ext(0,0);ext(0,1);ext(0,2)}else{const a=ext(0,1);const t=tri[a];const e=[0,1,2].find(k=>{const P=t.pts[k],Q=t.pts[(k+1)%3];return Math.abs(P[1]-Q[1])>.1&&Math.abs(P[0]+Q[0]-2.5)<.01});const b=ext(a,e);const t2=tri[b];const e2=[0,1,2].find(k=>{const P=t2.pts[k],Q=t2.pts[(k+1)%3];return Math.abs(P[1]-Q[1])>.1&&P[0]+Q[0]>3.4});ext(b,e2)}
 const s=turn?-1:1;for(const t of tri){t.pts=t.pts.map(p=>mul(p,s));if(t.edge)t.edge=t.edge.map(p=>mul(p,s))}
 const all=tri.flatMap(t=>t.pts),x0=Math.min(...all.map(p=>p[0])),y0=Math.min(...all.map(p=>p[1]));const mv=p=>[p[0]-x0,p[1]-y0];for(const t of tri){t.pts=t.pts.map(mv);if(t.edge)t.edge=t.edge.map(mv)}
 tri.w=Math.max(...tri.flatMap(t=>t.pts.map(p=>p[0])));tri.h=Math.max(...tri.flatMap(t=>t.pts.map(p=>p[1])));return tri}
// ── Blocks
export const pset=c=>new Set(c.map(K));
export const pnorm=c=>{const m=[0,1,2].map(k=>Math.min(...c.map(p=>p[k])));return c.map(p=>sub(p,m)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2])};
export const pdim=c=>[0,1,2].map(k=>Math.max(...c.map(p=>p[k]))+1);
export const pkey=c=>pnorm(c).map(K).join(';');
export const orients=c=>{const m=new Map();for(const R of ROT){const q=c.map(p=>app(R,p)),k=pkey(q);if(!m.has(k))m.set(k,R)}return[...m.values()]};
export const pcanon=c=>ROT.map(R=>pkey(c.map(p=>app(R,p)))).sort()[0];
export const linked=c=>{const s=pset(c),q=[c[0]],v=new Set([K(c[0])]);while(q.length){const p=q.pop();for(const d of DIR){const n=add(p,d),k=K(n);if(s.has(k)&&!v.has(k)){v.add(k);q.push(n)}}}return v.size===c.length};
export const DIR=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]];
export const OB=[.40,.36];// Oblique view: one cell back moves .40 right and .36 up
export const obl=(x,y,z)=>[x-OB[0]*z,y-OB[1]*z];
// Whether any part of each block shows (sampled on screen)
export function allSeen(c){const s=pset(c);const hit=(px,py)=>{// First hit from front to back
  let best=null,bd=-1e9;for(const p of c){for(let k=0;k<3;k++){const v=VIEW[k];if(s.has(K(add(p,v.n))))continue;let x,y,z;if(k===0){z=p[2]+1;x=px+OB[0]*z;y=py+OB[1]*z}else if(k===1){y=p[1]+1;z=(y-py)/OB[1];x=px+OB[0]*z}else{x=p[0]+1;z=(x-px)/OB[0];y=py+OB[1]*z}
   const e=1e-6;if(x<p[0]-e||x>p[0]+1+e||y<p[1]-e||y>p[1]+1+e||z<p[2]-e||z>p[2]+1+e)continue;const d=OB[0]*x+OB[1]*y+z;if(d>bd){bd=d;best=p}}}return best};
 const seen=new Map();const d=pdim(c);for(let px=-OB[0]*d[2];px<d[0];px+=.08)for(let py=-OB[1]*d[2];py<d[1];py+=.08){const h=hit(px,py);if(h)seen.set(K(h),(seen.get(K(h))||0)+1)}return c.map(p=>seen.get(K(p))||0)}
// Front face fully visible, so a letter fits on it
export function frontClear(c,p){const s=pset(c);if(s.has(K(add(p,[0,0,1]))))return false;for(const fx of[.12,.5,.88])for(const fy of[.12,.5,.88]){const q=[p[0]+fx,p[1]+fy,p[2]+1];for(let t=.03;t<5;t+=.06){const w=[q[0]+OB[0]*t,q[1]+OB[1]*t,q[2]+t].map(Math.floor);if(s.has(K(w)))return false}}return true}
// Can the pieces build the target? Returns placements [{R,t}] or null; cap limits how many to find
export function pack(target,pieces,cap=1){const T=pset(target),tl=pnorm(target).map(K);const pl=pieces.map(c=>{const o=[],seen=new Set();for(const R of ROT){const q=c.map(p=>app(R,p));for(const t of target){const mv=sub(t,q[0]),w=q.map(p=>add(p,mv)),ks=w.map(K);if(ks.every(k=>T.has(k))){const id=[...ks].sort().join(';');if(!seen.has(id)){seen.add(id);o.push({R,t:mv,ks})}}}}return o});
 const out=[],used=new Set(),pick=Array(pieces.length);const left=()=>tl.find(k=>!used.has(k));
 const go=n=>{if(out.length>=cap)return;const k=left();if(k===undefined){if(n===pieces.length)out.push(pick.slice());return}for(let i=0;i<pieces.length;i++)if(!pick[i])for(const o of pl[i])if(o.ks.includes(k)&&o.ks.every(x=>!used.has(x))){o.ks.forEach(x=>used.add(x));pick[i]=o;go(n+1);pick[i]=undefined;o.ks.forEach(x=>used.delete(x));if(out.length>=cap)return}};
 if(pieces.reduce((s,c)=>s+c.length,0)!==target.length)return null;go(0);return out.length?out:null}
// Orthographic view: dir 0 front, 1 top, 2 left → depth grid g[row][col], rows from the top
export function project(c,dir){const d=pdim(c),W=dir===2?d[2]:d[0],H=dir===1?d[2]:d[1],g=Array.from({length:H},()=>Array(W).fill(null));for(const[x,y,z]of c){let col,row,dep;if(dir===0){col=x;row=H-1-y;dep=z}else if(dir===1){col=x;row=z;dep=y}else{col=z;row=H-1-y;dep=-x}if(g[row][col]==null||g[row][col]<dep)g[row][col]=dep}return g}
// A line is drawn only where neighbouring cells differ in depth, or one side is empty
export function vlines(g){const L=[],H=g.length,W=g[0].length,at=(r,c)=>r<0||c<0||r>=H||c>=W?null:g[r][c];for(let r=0;r<=H;r++)for(let c=0;c<W;c++)if(at(r-1,c)!==at(r,c))L.push([c,r,c+1,r]);for(let c=0;c<=W;c++)for(let r=0;r<H;r++)if(at(r,c-1)!==at(r,c))L.push([c,r,c,r+1]);return L}
export const vlk=g=>{const l=vlines(g);const mx=Math.min(...l.map(s=>s[0])),my=Math.min(...l.map(s=>s[1]));return l.map(s=>[s[0]-mx,s[1]-my,s[2]-mx,s[3]-my].join()).sort().join(';')};
// ── Sections. Convex solids are triangle meshes; plane {n,d}: n·p=d
const ring=(R,y,N=96)=>Array.from({length:N},(_,i)=>[R*Math.cos(i/N*2*Math.PI),y,R*Math.sin(i/N*2*Math.PI)]);
const prism=(B,T)=>{const f=[];const N=B.length;f.push(B.slice(),T.slice().reverse());for(let i=0;i<N;i++){const j=(i+1)%N;f.push([B[i],T[i],T[j],B[j]])}return f};
const cone=(B,A)=>{const f=[B.slice()];B.forEach((p,i)=>f.push([p,A,B[(i+1)%B.length]]));return f};
const box=(a,b)=>prism([[a[0],a[1],a[2]],[b[0],a[1],a[2]],[b[0],a[1],b[2]],[a[0],a[1],b[2]]],[[a[0],b[1],a[2]],[b[0],b[1],a[2]],[b[0],b[1],b[2]],[a[0],b[1],b[2]]]);
export const HULL={// All sit around y∈[0,2] with the axis at x=z=0
 cube:()=>box([-1,0,-1],[1,2,1]),cyl:(R=1,a=0,b=2)=>prism(ring(R,a),ring(R,b)),cone:(R=1.05,h=2.2)=>cone(ring(R,0),[0,h,0]),icone:(R,y1,y0)=>{const k=1.02,h=y1-y0;return cone(ring(R*k,y0+h*k),[0,y0,0])},
 pyr:()=>cone([[-1,0,-1],[1,0,-1],[1,0,1],[-1,0,1]],[0,1.9,0]),tri:()=>{const p=[0,1,2].map(i=>[1.15*Math.sin(i*2*Math.PI/3),0,1.15*Math.cos(i*2*Math.PI/3)]);return prism(p,p.map(q=>[q[0],2,q[2]]))},
 tet:()=>{const p=[0,1,2].map(i=>[1.25*Math.sin(i*2*Math.PI/3),0,1.25*Math.cos(i*2*Math.PI/3)]);return cone(p,[0,1.25*Math.SQRT2,0])},
 bowl:(R,y1)=>{const N=72,M=20,f=[];const rg=[];for(let m=0;m<=M;m++){const a=m/M*Math.PI/2;rg.push(ring(R*Math.cos(a)||1e-6,y1-R*Math.sin(a),N))}const top=ring(R,y1+.05,N);for(const[a,b]of[[top,rg[0]],...rg.slice(1).map((r,i)=>[rg[i],r])])for(let i=0;i<N;i++){const j=(i+1)%N;f.push([a[i],a[j],b[j],b[i]])}f.push(top);return f}};
export function basis(n){n=norm(n);const ref=Math.abs(n[1])>.95?[0,0,-1]:[0,1,0];const v=norm(sub(ref,mul(n,dot(ref,n))));const u=norm(cross(v,n));return{n,u,v}}
export function slice(faces,pl){const{n,u,v}=basis(pl.n),L=len(pl.n),d=pl.d/L;const pts=[];for(const f of faces)for(let i=0;i<f.length;i++){const a=f[i],b=f[(i+1)%f.length],da=dot(n,a)-d,db=dot(n,b)-d;if(Math.abs(da)<1e-9)pts.push(a);else if(da*db<0)pts.push(add(a,mul(sub(b,a),da/(da-db))))}
 const q=[];for(const p of pts){const w=[dot(u,p),dot(v,p)];if(!q.some(z=>Math.hypot(z[0]-w[0],z[1]-w[1])<1e-5))q.push(w)}if(q.length<3)return[];const c=[0,1].map(k=>q.reduce((s,p)=>s+p[k],0)/q.length);q.sort((a,b)=>Math.atan2(a[1]-c[1],a[0]-c[0])-Math.atan2(b[1]-c[1],b[0]-c[0]));
 const N=q.length,o=q.filter((p,i)=>{const a=q[(i+N-1)%N],b=q[(i+1)%N];return Math.abs((p[0]-a[0])*(b[1]-p[1])-(p[1]-a[1])*(b[0]-p[0]))>(N>14?1e-9:1e-6)});return o.length>2?o:[]}
export const area=p=>Math.abs(p.reduce((s,a,i)=>{const b=p[(i+1)%p.length];return s+a[0]*b[1]-a[1]*b[0]},0))/2;
// Section of a hollow solid = outer section minus the cavity: polygons [[outline,hole…],…]
export function sect(sol,pl){const P=slice(sol.out,pl);if(!P.length||area(P)<1e-4)return[];if(!sol.cut)return[[P]];const Q=slice(sol.cut,pl);if(!Q.length||area(Q)<1e-4)return[[P]];const cl=r=>r.map(g=>g.map(x=>x.slice(0,-1)));try{return cl(pc.difference([P],[Q])).filter(g=>area(g[0])>2e-3)}catch{return[[P]]}}
export const angles=p=>p.map((b,i)=>{const a=p[(i+p.length-1)%p.length],c=p[(i+1)%p.length],u=sub(a,b),v=sub(c,b);return Math.acos(Math.max(-1,Math.min(1,dot(u,v)/len(u)/len(v))))*180/Math.PI});
export const sides=p=>p.map((a,i)=>len(sub(p[(i+1)%p.length],a)));
export function nameOf(p){const n=p.length;if(n>14)return'曲线形';const A=angles(p),S=sides(p),near=(a,b,t=.02)=>Math.abs(a-b)<t*Math.max(a,b),m=Math.max(...A);
 if(n===3){const e=near(S[0],S[1])&&near(S[1],S[2]);const iso=near(S[0],S[1])||near(S[1],S[2])||near(S[0],S[2]);const k=m>90.8?'钝角':m>89.2?'直角':'锐角';return e?'等边三角形':(iso?'等腰':'')+k+'三角形'}
 if(n===4){const dir=i=>norm(sub(p[(i+1)%4],p[i]));const par=(i,j)=>Math.abs(dir(i)[0]*dir(j)[1]-dir(i)[1]*dir(j)[0])<.012;const a=par(0,2),b=par(1,3),r=A.every(x=>Math.abs(x-90)<.8),eqs=near(S[0],S[1])&&near(S[1],S[2])&&near(S[2],S[3]);if(a&&b)return r?(eqs?'正方形':'长方形'):(eqs?'菱形':'平行四边形');if(a||b){const[l1,l2]=a?[S[1],S[3]]:[S[0],S[2]];return A.filter(x=>Math.abs(x-90)<.8).length===2?'直角梯形':near(l1,l2)?'等腰梯形':'梯形'}return'一般四边形'}
 if(n===5)return S.every(x=>near(x,S[0]))&&A.every(x=>Math.abs(x-108)<1)?'正五边形':'五边形';if(n===6)return S.every(x=>near(x,S[0]))&&A.every(x=>Math.abs(x-120)<1)?'正六边形':'六边形';return n+' 边形'}
