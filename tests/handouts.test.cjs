'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),release=require('../scripts/build-static-release.cjs');
const S=JSON.parse(fs.readFileSync(path.join(root,'content/handouts/linear-algebra.json'),'utf8')),folder='handouts/'+S.folder+'/';
const html=fs.readFileSync(path.join(root,folder,'index.html'),'utf8'),text=html.replace(/<[^>]+>/g,' ').replaceAll('&nbsp;',' ').replace(/\s+/g,' ');
test('the handouts page lists every PDF with its real size, and nothing else is published from the folder',()=>{
 assert.deepEqual(S.handouts.map(h=>h.number),[1,2,3,4,5,6,7,8]);
 assert.deepEqual(release.files().filter(f=>f.endsWith('.pdf')),S.handouts.map(h=>folder+h.file).sort());
 for(const h of S.handouts){
  const size=fs.statSync(path.join(root,folder,h.file)).size;
  assert(text.includes(`Handout ${h.number} ${h.title} ${h.topics} ${h.pages} pages · ${h.examples} worked examples · ${h.problems} practice problems · PDF, ${(size/1e6).toFixed(1)} MB`),h.file);
  assert.equal(html.split(`href="${h.file}"`).length-1,2,h.file+' can be downloaded or opened');
  assert(html.includes(`href="${h.file}" download>`),h.file);
 }
 const sum=key=>S.handouts.reduce((n,h)=>n+h[key],0),totals=[sum('pages'),sum('examples'),sum('problems')];
 assert(text.includes(`${totals[0]} pages · ${totals[1]} worked examples · ${totals[2]} practice problems, all with answers`));
 const seo=require('../assets/seo-config.js').resolve('/'+folder);
 assert(seo.sitemap);assert(seo.description.includes(`${totals[1]} worked examples and ${totals[2]} practice problems`));assert.equal(S.url,seo.canonical);
});
test('each PDF is a PDF that links back to the handouts page',()=>{
 for(const h of S.handouts){
  // The link's address is written with octal escapes for punctuation.
  const pdf=fs.readFileSync(path.join(root,folder,h.file),'latin1').replace(/\\(\d{3})/g,(_,code)=>String.fromCharCode(parseInt(code,8)));
  assert.equal(pdf.slice(0,5),'%PDF-');assert(pdf.includes('('+S.url+')'),h.file);
 }
});
test('the server and the static host send PDFs in a form browsers can show',async t=>{
 const server=require('../backend/server.cjs').createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(()=>new Promise(r=>server.close(r)));
 const base='http://127.0.0.1:'+server.address().port+'/';
 const response=await fetch(base+folder+S.handouts[0].file);assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'application/pdf');
 assert.equal((await response.arrayBuffer()).byteLength,fs.statSync(path.join(root,folder,S.handouts[0].file)).size);
 assert.equal((await fetch(base+'content/handouts/linear-algebra.json')).status,404);
 assert.match(release.headers(),/\n\/handouts\/\*\.pdf\n  ! Content-Security-Policy\n/);
});
test('the homepage and the Linear Algebra page lead to the handouts',()=>{
 for(const [file,href]of [['index.html',folder],['modules/ab01/dist/index.html','../../../'+folder]])assert(fs.readFileSync(path.join(root,file),'utf8').includes(`href="${href}"`),file);
});
