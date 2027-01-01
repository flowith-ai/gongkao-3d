// Used by make.mjs: picks questions and checks answers (bundled as pick.mjs)
import {make,ORDER,TYPES,AL} from '../src/gen.js';import {BANK} from '../src/bank.js';
export {ORDER,TYPES};
export function pick(counts,seed){let s=seed>>>0||1;const r=()=>{s=Math.imul(s^s>>>15,2246822519)+0x9e3779b9>>>0;return(s^s>>>13)>>>0};const L=[];
 for(const t of ORDER)for(let i=0,k=0;i<(counts[t]||0)&&k<400;k++){const n=BANK[t]?BANK[t][r()%BANK[t].length]:r()%1e9;const q=make(t,n);if(L.some(o=>o.type===t&&(o.seed===q.seed||k<200&&q.sol&&o.sol===q.sol)))continue;L.push(q);i++}
 return{p:L.map(q=>ORDER.indexOf(q.type).toString(36)+q.seed.toString(36)).join('.'),list:L.map((q,i)=>({no:i+1,type:TYPES[q.type],answer:AL[q.ans],steps:q.steps.map(x=>x.s)}))}}
