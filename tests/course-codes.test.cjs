'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url'),{execFileSync}=require('node:child_process');
const root=path.resolve(__dirname,'..'),Samples=require('../scripts/build-course-samples.cjs'),E=require('../assets/course-engine.js'),Accounting=require('../assets/accounting-content.js');
const SITE='https://www.quidence.com',KEY='a-long-signing-key-for-tests-0123456789',CODE='ACCT-7K2M-9QXW',CROSS='CROSS-5H8N-3RTV';
const ENV={CODE_ACCOUNTING:CODE,CODE_CROSS_DISCIPLINARY:CROSS,COURSE_CODE_KEY:KEY};
const files={'/assets/a.js':{course:'accounting',type:'text/javascript; charset=utf-8',etag:'"full-a"',body:'FULL A'},'/cross-disciplinary/data.json':{course:'cross-disciplinary',type:'application/json; charset=utf-8',etag:'"full-x"',body:'FULL X'}};
// The public files: always the sample, whatever the spelling of the address.
const ASSETS={fetch:async request=>new Response('SAMPLE',{headers:{ETag:'"sample"','Cache-Control':'no-cache','X-Frame-Options':'SAMEORIGIN'}})};
async function site(env=ENV){
 const{createHandler}=await import(pathToFileURL(path.join(root,'worker/course-codes.mjs'))),handler=createHandler({courses:Samples.COURSES,files});
 const get=(where,headers={},init={})=>handler.fetch(new Request(SITE+where,{headers,...init}),{ASSETS,...env});
 const enter=(code,headers={})=>handler.fetch(new Request(SITE+'/api/course-code',{method:'POST',headers:{Origin:SITE,'Content-Type':'application/json',...headers},body:JSON.stringify({code})}),{ASSETS,...env});
 return{get,enter,cookie:async code=>(await enter(code)).headers.get('Set-Cookie').split(';')[0]};
}
test('a course without a code in Cloudflare is open, as it was before codes existed',async()=>{
 const{get}=await site({});const r=await get('/assets/a.js');assert.equal(await r.text(),'FULL A');assert.equal(r.headers.get('Content-Type'),'text/javascript; charset=utf-8');assert.equal(r.headers.get('Set-Cookie'),null);
 assert.equal(await(await(await site({CODE_ACCOUNTING:CODE,COURSE_CODE_KEY:KEY})).get('/cross-disciplinary/data.json')).text(),'FULL X');
});
test('a preview address, which is public and has no codes, only ever sends samples',async()=>{
 const{get,enter}=await site({COURSE_SAMPLES_ONLY:'yes'});for(const where of Object.keys(files))assert.equal(await(await get(where)).text(),'SAMPLE');
 assert.equal((await enter(CODE)).status,503);
 const settings=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8').replace(/^\s*\/\/.*$/gm,''));assert.equal(settings.previews.vars.COURSE_SAMPLES_ONLY,'yes');assert.equal(settings.vars,undefined);
});
test('a code opens its own course, in this browser, and no other course',async()=>{
 const{get,enter,cookie}=await site();const before=await get('/assets/a.js');
 assert.equal(await before.text(),'SAMPLE');assert.equal(before.headers.get('Cache-Control'),'private, no-cache');assert.equal(before.headers.get('X-Frame-Options'),'SAMEORIGIN');
 for(const typed of[CODE,' acct 7k2m 9qxw ','acct7k2m9qxw']){const r=await enter(typed);assert.equal(r.status,200);assert.deepEqual(await r.json(),{course:'accounting',title:'Financial Accounting',href:'/courses/accounting/'});
  const set=r.headers.get('Set-Cookie');for(const part of['HttpOnly','Secure','SameSite=Lax','Path=/','Max-Age=34560000'])assert(set.includes(part),part);assert(!set.toUpperCase().includes('7K2M'),'the code itself is not kept');}
 const mine=await cookie(CODE),r=await get('/assets/a.js?v=123',{Cookie:'other=1; '+mine});
 assert.equal(await r.text(),'FULL A');assert.match(r.headers.get('Set-Cookie'),/Max-Age=34560000/);assert.equal(r.headers.get('Cache-Control'),'private, no-cache');
 assert.equal(await(await get('/cross-disciplinary/data.json',{Cookie:mine})).text(),'SAMPLE');
 // Renaming the cookie of one course to another's opens nothing.
 assert.equal(await(await get('/cross-disciplinary/data.json',{Cookie:mine.replace('accounting','cross_disciplinary')})).text(),'SAMPLE');
 const both=mine+'; '+await cookie(CROSS);for(const[where,file]of Object.entries(files))assert.equal(await(await get(where,{Cookie:both})).text(),file.body);
});
test('a new code stops new entries and keeps the browsers that are already in; a new key closes them all',async()=>{
 const mine=await(await site()).cookie(CODE),changed=await site({...ENV,CODE_ACCOUNTING:'FRESH-4444-5555'});
 assert.equal(await(await changed.get('/assets/a.js',{Cookie:mine})).text(),'FULL A');assert.equal((await changed.enter(CODE)).status,403);assert.equal((await changed.enter('fresh 4444 5555')).status,200);
 assert.equal(await(await(await site({...ENV,COURSE_CODE_KEY:'another key'})).get('/assets/a.js',{Cookie:mine})).text(),'SAMPLE');
 const two=await site({...ENV,CODE_ACCOUNTING:CODE+', CLASS-2222-3333'});for(const code of[CODE,'class 2222 3333'])assert.equal((await two.enter(code)).status,200);
});
test('wrong, short and made-up entries open nothing',async()=>{
 const{get,enter}=await site();
 for(const code of['','ACCT','ACCT-7K2M-9QXV',null,{},CODE+CROSS])assert.equal((await enter(code)).status,403);
 assert.equal((await(await site({...ENV,CODE_ACCOUNTING:'SHORT1'})).enter('SHORT1')).status,403);
 for(const bad of['quidence_course_accounting=','quidence_course_accounting=yes','quidence_course_accounting='+'0'.repeat(64),'quidence_course_cross_disciplinary=1'])assert.equal(await(await get('/assets/a.js',{Cookie:bad})).text(),'SAMPLE');
 assert.equal((await enter(CODE,{Origin:'https://elsewhere.example'})).status,403);assert.equal((await enter(CODE,{'Content-Type':'text/plain'})).status,403);
 assert.equal((await get('/api/course-code')).status,405);assert.equal((await enter('A'.repeat(2000))).status,400);
 for(const where of['/assets/%61.js','/assets//a.js','/ASSETS/a.js','/assets/a.js/'])assert.equal(await(await get(where,{Cookie:'quidence_course_accounting=x'})).text(),'SAMPLE');
});
test('without the signing key a locked course stays locked and says codes cannot be checked',async()=>{
 const{get,enter}=await site({CODE_ACCOUNTING:CODE});assert.equal(await(await get('/assets/a.js')).text(),'SAMPLE');assert.equal((await enter(CODE)).status,503);
});
test('a kept copy is checked again, so a code takes effect at once in both directions',async()=>{
 const{get,cookie}=await site(),mine=await cookie(CODE);
 assert.equal((await get('/assets/a.js',{Cookie:mine,'If-None-Match':'W/"full-a"'})).status,304);
 assert.equal(await(await get('/assets/a.js',{Cookie:mine,'If-None-Match':'"sample"'})).text(),'FULL A');
 assert.equal(await(await get('/assets/a.js',{'If-None-Match':'"full-a"'})).text(),'SAMPLE');
});
test('the Worker answers for exactly the locked files and the code check',()=>{
 const settings=JSON.parse(fs.readFileSync(path.join(root,'wrangler.jsonc'),'utf8').replace(/^\s*\/\/.*$/gm,''));
 assert.deepEqual(settings.assets.run_worker_first,['/api/course-code',...Object.keys(Samples.FILES).map(f=>'/'+f)]);assert.equal(settings.assets.directory,'./static-release');assert.equal(settings.main,'./worker-release/index.js');
});
// What a visitor without the code could still collect from the public files.
test('no public file holds the text of a locked lesson, practice, project or step',()=>{
 const out=fs.mkdtempSync(path.join(os.tmpdir(),'quidence-codes-')),pages=path.join(out,'public'),worker=path.join(out,'worker');
 try{
  execFileSync(process.execPath,[path.join(root,'scripts/build-static-release.cjs'),pages,worker],{cwd:root});
  // Titles are public on purpose. A few notes are the same in the projects of every subject.
  const everywhere=['assets/physics-bank.js','assets/project-bank-v1.js'].map(f=>fs.readFileSync(path.join(root,f),'utf8')).join('\n');
  const texts=new Set(),collect=value=>{if(typeof value==='string'){if(value.length>=45&&!everywhere.includes(value))texts.add(value);}else if(value&&typeof value==='object')for(const[k,v]of Object.entries(value))if(k!=='title')collect(v);};
  const course=Accounting.create();
  for(const l of course.LESSONS.slice(Samples.OPEN))for(const s of[l,l.again].filter(Boolean))collect([s.steps,s.predict,s.checks,s.next]);
  const before=texts.size;assert(before>150,'lessons '+before);
  collect(require('../assets/accounting-books.js'));assert(texts.size>before+150,'practice');
  collect(require('../assets/accounting-project-bank.js').PROJECTS.accounting.tasks);
  for(const p of require('../cross-disciplinary/data.json').slice(Samples.OPEN))collect(p.steps);
  assert(texts.size>900,'texts '+texts.size);
  const found=[],walk=dir=>{for(const entry of fs.readdirSync(dir,{withFileTypes:true})){const file=path.join(dir,entry.name);if(entry.isDirectory()){walk(file);continue;}
   if(!/\.(html|m?js|json|md|txt|xml|css|svg)$/.test(entry.name))continue;const body=fs.readFileSync(file,'utf8');
   for(const t of texts)if(body.includes(t)||body.includes(JSON.stringify(t).slice(1,-1)))found.push(path.relative(pages,file)+': '+t.slice(0,70));}};
  walk(pages);assert.deepEqual(found,[]);
  const script=fs.readFileSync(path.join(worker,'index.js'),'utf8');assert.match(script,/^import \{createHandler\} from /);for(const file of Object.keys(Samples.FILES))assert(script.includes(JSON.stringify('/'+file)));
 }finally{fs.rmSync(out,{recursive:true,force:true});}
});
function sampleCourse(){const window={};new Function('window',Samples.samples()['assets/accounting-content.js'])(window);return window.QuidenceAccountingContent.create();}
test('the sample course is a working course: lesson 1 in full, the others by name only',()=>{
 const C=sampleCourse(),full=Accounting.create();assert.equal(C.SAMPLE.open,1);assert.equal(full.SAMPLE,undefined);assert.deepEqual(C.LESSONS[0],full.LESSONS[0]);
 for(const[i,l]of C.LESSONS.entries())if(i){assert.equal(l.locked,true);assert.equal(l.title,full.LESSONS[i].title);for(const gone of['steps','next'])assert.equal(l[gone],undefined);assert.deepEqual(l.defaults,full.LESSONS[i].defaults);}
 for(const t of C.LESSONS.slice(1).flatMap(l=>[l,l.again].filter(Boolean)).flatMap(s=>[s.predict,...s.checks]))assert.deepEqual(Object.keys(t).filter(k=>!['id','replaces'].includes(k)),[]);
});
test('the samples are built from the course as it is, so an update reaches both',()=>{
 const data=JSON.parse(Samples.samples()['cross-disciplinary/data.json']),all=require('../cross-disciplinary/data.json');
 assert.deepEqual(data[0],all[0]);assert.equal(data.length,all.length);for(const[i,p]of data.entries())if(i)assert.deepEqual([p.id,p.title,p.locked,p.stepCount,p.steps],[all[i].id,all[i].title,true,all[i].steps.length,[]]);
 for(const[file,f]of Object.entries(Samples.full()))assert.equal(f.body,fs.readFileSync(path.join(root,file),'utf8'));
});
test('a record moves between the sample and the full course without losing an answer, from every version of the course',()=>{
 const full=E.create(Accounting.create()),sample=E.create(sampleCourse()),L=Accounting.create().LESSONS;
 const record=(count,version,lessons)=>{const s=full.fresh();
  for(const[i,l]of L.slice(0,count).entries()){for(const[k,t]of[l.predict,...l.checks].entries()){full.update(s,t.id,{choices:[t.correct[0]],explanation:'Reason '+i+k,otherHelp:false});assert(full.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
  if(version){s.contentVersion=version;s.lessons.length=s.labs.length=lessons;}return JSON.parse(JSON.stringify(s));};
 for(const[version,lessons]of[[null,L.length],...Accounting.create().PREVIOUS.map(p=>[p.version,p.lessons])]){
  const one=record(1,version,lessons),here=sample.hydrate(one);assert(here,'lesson 1 of '+version);assert.deepEqual(here.records,one.records);
  const back=full.hydrate(JSON.parse(JSON.stringify(here)));assert(back);assert.deepEqual(back.records,one.records);assert.equal(back.labs.length,L.length);assert.deepEqual(back.labs,here.labs);
  // Work in a locked lesson cannot be checked without it. The page keeps such a record as it is and never offers to replace it.
  const two=record(2,version,lessons);assert.equal(sample.hydrate(two),null);assert(full.hydrate(two));
 }
 // Only looking at a locked lesson's questions, or opening every lesson, is not work that the sample refuses.
 const fresh=sample.fresh();assert(full.hydrate(JSON.parse(JSON.stringify(fresh))));assert(sample.hydrate(JSON.parse(JSON.stringify(full.fresh()))));
});
