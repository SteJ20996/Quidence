'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),release=require('../scripts/build-static-release.cjs'),handouts=require('../scripts/build-handouts.cjs');
const subjects=handouts.SUBJECTS.map(id=>({id,S:handouts.load(id)}));
const page=id=>fs.readFileSync(path.join(root,'handouts',id,'index.html'),'utf8'),plain=html=>html.replace(/<[^>]+>/g,' ').replaceAll('&nbsp;',' ').replace(/\s+/g,' ');
test('each subject lists its handouts and exams in order, and every PDF is there',()=>{
 assert.deepEqual(subjects.map(({S})=>[S.folder,S.handouts.length,S.exams.length]),[['calculus',12,4],['statistics',10,3],['linear-algebra',8,3]]);
 for(const {id,S}of subjects){
  assert.equal(S.folder,id);assert.deepEqual(S.handouts.map(h=>h.number),S.handouts.map((_,i)=>i+1));
  const docs=handouts.files(S);assert.equal(new Set(docs.map(d=>d.file)).size,docs.length);
  for(const d of docs)assert.equal(fs.readFileSync(path.join(root,'handouts',id,d.file)).subarray(0,5).toString(),'%PDF-',d.file);
 }
 // Nothing else is published as a PDF.
 assert.deepEqual(release.files().filter(f=>f.endsWith('.pdf')).sort(),subjects.flatMap(({id,S})=>handouts.files(S).map(d=>'handouts/'+id+'/'+d.file)).sort());
});
test('the pages are up to date with the lists and the real file sizes, and every PDF can be downloaded or opened',()=>{
 for(const {id,S}of subjects){
  const html=page(id),text=plain(html),{nav,main}=handouts.build(id);
  assert(html.includes(main)&&html.includes(nav),id+' is out of date. Run node scripts/build-handouts.cjs');
  for(const d of handouts.files(S)){
   assert.equal(html.split(`href="${d.file}"`).length-1,2,d.file);assert(html.includes(`href="${d.file}" download>`),d.file);
   assert(text.includes(`PDF, ${(fs.statSync(path.join(root,'handouts',id,d.file)).size/1e6).toFixed(1)} MB`),d.file);
  }
  for(const [other]of subjects.map(s=>[s.id]).filter(([o])=>o!==id))assert(main.includes(`href="../${other}/"`));
  for(const href of [...main.matchAll(/href="(\.\.\/\.\.\/[^"#?]*)/g)].map(m=>m[1])){const target=path.join(root,'handouts',id,href);assert(fs.existsSync(href.endsWith('/')?path.join(target,'index.html'):target),id+' '+href);}
 }
});
test('every handout lists its lessons, and each one opens the PDF at its page',()=>{
 const {createHash}=require('node:crypto');let count=0;
 for(const {id,S}of subjects){
  const html=page(id);
  for(const h of S.handouts){
   const pages=[...h.lessons.map(l=>l[1]),h.answers];count+=h.lessons.length;
   assert(pages.every((p,i)=>Number.isInteger(p)&&p>(i?pages[i-1]:1)&&p<=h.pages),h.file+' pages out of order');
   for(const [title,at]of h.lessons){
    assert.equal(title,title.trim());assert.doesNotMatch(title,/'/,title);
    assert(html.includes(`<a class="handout-page" href="${h.file}#page=${at}" target="_blank" rel="noopener"><span>${title.replaceAll('&','&amp;')}</span> <span class="handout-at">page ${at}</span></a>`),h.file+' '+title);
   }
   assert(html.includes(`href="${h.file}#page=${h.answers}" target="_blank" rel="noopener"><span>Answers</span>`),h.file+' answers');
   // The page numbers were read from one exact PDF. A new PDF may move them.
   assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'handouts',id,h.file))).digest('hex'),h.lessonsCheckedIn,h.file+' changed. Check its lesson list, then run node scripts/check-handout-lessons.cjs --write');
  }
 }
 assert.equal(count,325);
});
test('the check of the lesson lists reports a wrong page, title or order',()=>{
 const {problems,letters}=require('../scripts/check-handout-lessons.cjs');
 const S={folder:'statistics'},text=[['title'],['part1simulation','sometimeswe'],['part2arulethatruns','overtwolines','text'],['answerswithsteps']];
 const h={file:'x.pdf',lessons:[['Simulation',2],['A Rule That Runs Over Two Lines',3]],answers:4};
 assert.deepEqual(problems(S,h,text),[]);
 for(const [change,expected]of [[{lessons:[['Simulation',3],h.lessons[1]]},/Simulation/],[{lessons:[['Simulations',2],h.lessons[1]]},/Simulations/],[{lessons:[h.lessons[1],h.lessons[0]].map((l,i)=>[l[0],i+2])},/Simulation|Rule/],[{answers:3},/answers do not start/]])assert.match(problems(S,{...h,...change},text).join('\n'),expected);
 assert.equal(problems({folder:'calculus'},{file:'y.pdf',lessons:[['Continuity',1]],answers:2},[['lesson2','continuity'],['answersandsolutions']]).length,1);
 assert.equal(letters('Derivatives of eˣ'),'derivativesofex');
});
test('the search description matches the page',()=>{
 const seo=require('../assets/seo-config.js');
 for(const {id,S}of subjects){
  const meta=seo.resolve('/handouts/'+id+'/');assert(meta.sitemap);assert.equal(S.url,meta.canonical);
  assert(meta.description.includes(handouts.sum(S,'examples')+' worked examples'),id);
  if(handouts.sum(S,'problems'))assert(meta.description.includes(handouts.sum(S,'problems')+' practice problems'),id);
 }
});
test('the calculus page names AP with the trademark notice',()=>{
 assert.match(plain(page('calculus')),/AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, these handouts\./);
 for(const id of ['statistics','linear-algebra'])assert.doesNotMatch(plain(page(id)),/\bAP\b/);
});
test('the server and the static host send PDFs in a form browsers can show',async t=>{
 const server=require('../backend/server.cjs').createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));t.after(()=>new Promise(r=>server.close(r)));
 const base='http://127.0.0.1:'+server.address().port+'/',{id,S}=subjects[0],file='handouts/'+id+'/'+S.handouts[0].file;
 const response=await fetch(base+file);assert.equal(response.status,200);assert.equal(response.headers.get('content-type'),'application/pdf');
 assert.equal((await response.arrayBuffer()).byteLength,fs.statSync(path.join(root,file)).size);
 assert.equal((await fetch(base+'content/handouts/'+id+'.json')).status,404);
 assert.match(release.headers(),/\n\/handouts\/\*\.pdf\n  ! Content-Security-Policy\n/);
});
test('the homepage and the three subject pages lead to the handouts',()=>{
 const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
 for(const [module,id]of [['ad01','calculus'],['ae01','statistics'],['ab01','linear-algebra']]){
  assert(home.includes(`href="handouts/${id}/"`),id);
  assert(fs.readFileSync(path.join(root,'modules',module,'dist/index.html'),'utf8').includes(`href="../../../handouts/${id}/"`),module);
 }
});
