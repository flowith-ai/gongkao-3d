// node tools/bank.mjs <grey|pack> <起点> <秒> ：攒一次就成的随机起点
import {make} from '../src/gen.js';const[k,from,sec]=process.argv.slice(2);const T=Date.now(),o=[];for(let s=+from;Date.now()-T<sec*1000&&o.length<200;s+=7919){const q=make(k,s);if(q.at!==undefined)o.push(q.at)}console.log(o.join(' '));
