// node tools/toys.mjs <desk|phone> <questions,comma separated> <prefix>: screenshots of the hands-on tab
import {serve,browser,page} from './lib.mjs';const[m,ids,pre]=process.argv.slice(2);const{s,url}=await serve(),b=await browser();const ph=m==='phone';const p=await page(b,ph?390:1440,ph?844:860,url+'index.html?still=1',ph?{deviceScaleFactor:2,hasTouch:true,isMobile:true}:{});
for(const id of ids.split(',')){await p.evaluate(i=>{app.open(i);app.answer((app.S.list[i].ans+1)%4);app.S.auto=false},+id-1);await p.waitForTimeout(300);await p.click('[data-tab=play]');await p.waitForTimeout(3200);await p.screenshot({path:`${pre}${id}.png`});await p.evaluate('app.close()')}
await b.close();s.close()
