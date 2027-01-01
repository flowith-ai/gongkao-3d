// 注入页面最前面：时间只在 __tick 里往前走，录多慢都不掉帧
(()=>{let now=0,id=1;const raf=[],tm=[];window.sndLog=[];performance.now=()=>now;const D0=Date.now();Date.now=()=>D0+now;
window.requestAnimationFrame=f=>{raf.push(f);return id++};window.setTimeout=(f,d=0,...a)=>{const t={i:id++,t:now+(d||0),f,a};tm.push(t);return t.i};window.clearTimeout=i=>{const k=tm.findIndex(t=>t.i===i);if(k>=0)tm.splice(k,1)};
window.__tick=dt=>{now+=dt;for(let g=0;g<50;g++){const k=tm.findIndex(t=>t.t<=now);if(k<0)break;const[t]=tm.splice(k,1);t.f(...t.a)}for(const a of document.getAnimations()){if(a.__t===undefined){a.__t=0;a.pause()}a.__t+=dt;const e=a.effect.getComputedTiming().endTime;if(a.__t>=e)a.finish();else a.currentTime=a.__t}raf.splice(0).forEach(f=>f(now))};window.__now=()=>now})();
