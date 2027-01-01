import {build} from 'esbuild';import fs from 'fs';
await build({entryPoints:['src/main.js'],bundle:true,format:'esm',outfile:'web/app.js',minify:!process.argv.includes('--dev'),target:'es2022',logLevel:'warning'});
fs.copyFileSync('src/index.html','web/index.html');fs.copyFileSync('src/style.css','web/style.css');console.log((fs.statSync('web/app.js').size/1024|0)+' KB');

// For the template: bundle the question picker on its own so it runs in Node
if(process.argv.includes('--template')){fs.mkdirSync('template/app',{recursive:true});await build({entryPoints:['template/pick.js'],bundle:true,format:'esm',platform:'node',outfile:'template/app/pick.mjs',minify:true,logLevel:'warning'});for(const f of['index.html','style.css','app.js','serif.woff2','hand.woff2'])fs.copyFileSync('web/'+f,'template/app/'+f)
  // A paper someone makes for their own school keeps the plain link, not the highlighted button
  const h='template/app/index.html';fs.writeFileSync(h,fs.readFileSync(h,'utf8').replace(' class="cta"',''))}
