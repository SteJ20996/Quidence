'use strict';
// Contest Problem Solving in a browser. The engine runs on the stand-in bank in tests/fixtures/contest-bank.js, served
// in place of bank.js: worked examples step by step, practice with sureness and blanks, a timed set and its report,
// saved work after a reload, exports, a set whose time ran out while the page was closed, records that cannot be read
// or that another tab changed, and layouts from desktop to a narrow phone. Then the real page and its problems, and the
// rounds of "Choose the method first".
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {pageProblems}=require('./accessibility-audit.cjs');
const K=require('../courses/contest-problems/core.js'),REAL=require('../courses/contest-problems/bank.js'),FIX=require('../tests/fixtures/contest-bank.js');
const {BANKS}=FIX,BANK=BANKS.thinking,KEY='quidence_contest_problems_v1',LOCALE='quidence_ui_locale_v1';
const FIXTURE=fs.readFileSync(path.join(__dirname,'../tests/fixtures/contest-bank.js'),'utf8');
const useFixture=ctx=>ctx.route(u=>u.pathname==='/courses/contest-problems/bank.js',r=>r.fulfill({status:200,contentType:'text/javascript; charset=utf-8',body:FIXTURE}));
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 const origin='http://127.0.0.1:'+server.address().port,errors=[],failed=[];
 const result={fixtureProblems:8,realProblems:Object.keys(REAL.BANKS.thinking.problems).length,examplesRead:0,realExamplesRead:0,layouts:0,realLayouts:0,errors,failedRequests:failed};
 const shots=(name,width,date)=>path.join(__dirname,`../review/screenshots/${name}-${width}-${date}.webp`);
 const watch=page=>{page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push([r.status(),r.url()]);});};
 const open=async(page,hash='')=>{await page.goto(origin+'/courses/contest-problems/'+hash);await page.locator('#app').waitFor({state:'visible'});};
 const stored=page=>page.evaluate(k=>localStorage.getItem(k),KEY);
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true});await useFixture(context);const page=await context.newPage();watch(page);
  await context.addInitScript(k=>{if(!sessionStorage.getItem('seeded')){localStorage.setItem(k,'es');sessionStorage.setItem('seeded','1');}},LOCALE);
  await open(page);
  assert.equal(await page.locator('.route-item').count(),8);
  assert.equal(await page.locator('#banks').isVisible(),false,'one bank, no bank switch');
  assert.equal(await page.locator('#method-card').isVisible(),false,'no method rounds without their questions');assert.equal(await page.locator('#problem-select option[value="methods"]').count(),0);
  assert.equal(await page.locator('#quidence-language,#language,[data-language-host]').count(),0,'no language control');
  assert.match(await page.locator('.notice').textContent(),/AMC is a trademark of the Mathematical Association of America \(MAA\)\. Quidence is not affiliated/);
  assert.equal(await stored(page),null,'opening the page writes nothing');

  // A worked example: a first guess, then one step at a time; the guess locks when the first step opens.
  await page.locator('[data-guess="C"]').click();assert.equal(await page.locator('[data-guess="C"]').getAttribute('aria-pressed'),'true');
  const steps=BANK.problems.f01.steps.length;
  for(let i=0;i<steps;i++){assert.equal(await page.locator('.step').count(),i);await page.locator('#next-step').click();}
  assert.equal(await page.locator('[data-guess]').count(),0);assert.match(await page.locator('#work').textContent(),/Your first guess was \(C\): not this one\./);
  assert.match(await page.locator('#work .trap').textContent(),/6 \(C\)/);result.examplesRead++;
  // Every example opens fully with "Show all the steps".
  for(const u of BANK.units.slice(1)){const id=u.problems[0];await page.locator(`.route-item[data-problem="${id}"]`).click();await page.locator('#all-steps').click();assert.equal(await page.locator('.step').count(),BANK.problems[id].steps.length,id);result.examplesRead++;}

  // Practice: a choice, how sure, the 1/4 rule, then the check. Picking a problem puts focus on its heading, so a
  // keyboard or screen-reader user goes on from the problem, not from the top of the page.
  await page.locator('.route-item[data-problem="f02"]').click();
  assert.equal(await page.evaluate(()=>document.activeElement.matches('#work h3')&&document.activeElement.textContent),BANK.problems.f02.title);
  assert.equal(await page.locator('#submit').isDisabled(),true);
  await page.locator('input[name="choice"][value="C"]').check();await page.locator('input[name="sure"][value="75"]').check();
  assert.match(await page.locator('.rule').textContent(),/6 × 3\/4 = 4\.5 points on average.*The 1\/4 rule says: answer\./);
  await page.locator('#submit').click();
  assert.match(await page.locator('#result').textContent(),/Right: 6 points\..*Following the 1\/4 rule, you answered\./);
  assert.equal(await page.locator('#result').evaluate(e=>e===document.activeElement),true,'the result takes focus');
  assert.match(await page.locator('.route-item[data-problem="f02"] .route-sub').textContent(),/Right · 6 points/);
  assert.equal(await page.locator('#work .step').count(),0,'the solution waits to be asked for');
  await page.locator('[data-q-answer]').click();assert.match(await page.locator('#work .q-answer').textContent(),/The answer is \(/);
  assert.equal(await page.locator('#work .step').count(),BANK.problems.f02.steps.length,'the link opens the solution');
  // A hint, a blind guess and a blank: the private guess is kept, and the solution waits behind a link.
  await page.locator('.route-item[data-problem="f03"]').click();await page.locator('#hint').click();assert.match(await page.locator('.hint').textContent(),/Count back three steps/);
  await page.locator('input[name="choice"][value="A"]').check();await page.locator('input[name="sure"][value="20"]').check();
  assert.match(await page.locator('.rule').textContent(),/The 1\/4 rule says: leave it blank\./);
  await page.locator('#blank').click();
  assert.match(await page.locator('#result').textContent(),/Left blank: 1\.5 points\..*private guess \(A\) was wrong.*Following the 1\/4 rule, you left it blank\..*You used the hint\./);
  assert.equal(await page.locator('[data-q-answer]').count(),1);assert.equal(await page.locator('#work .q-answer').count(),0);
  await page.locator('#retry').click();await page.locator('input[name="choice"][value="B"]').check();await page.locator('input[name="sure"][value="95"]').check();await page.locator('#submit').click();
  assert.equal(await page.locator('.history li').count(),2);assert.match(await page.locator('.route-item[data-problem="f03"] .route-sub').textContent(),/Blank · 1\.5 points/,'the first attempt counts');
  // A wrong answer at "down to two" says what a blank would have given.
  await page.locator('.route-item[data-problem="f04"]').click();await page.locator('input[name="choice"][value="B"]').check();await page.locator('input[name="sure"][value="50"]').check();await page.locator('#submit').click();
  assert.match(await page.locator('#result').textContent(),/Not this time: 0 points\..*A blank would have given 1\.5 points\./);assert.doesNotMatch(await page.locator('#work').textContent(),/The answer is/);
  await page.locator('[data-q-answer]').click();assert.match(await page.locator('#work .q-answer').textContent(),/The answer is \(C\)\./);
  // The page remembers the problem in its address.
  await page.locator('.route-item[data-problem="f05"]').click();assert.equal(new URL(page.url()).hash,'#f05');assert.equal(await page.locator('#work .figure svg[data-fit-labels]').count(),1);

  // A timed set: start, answer, leave one blank on purpose, finish with blanks, read the report.
  // Three of its problems were practised above, so the dialog says so before the clock starts.
  await page.locator('[data-start="six"]').click();assert.match(await page.locator('#modal-body .met-note').textContent(),/You have already met 3 of these 6 problems in practice or an earlier set\. The report shows your points on the others separately\./);
  // The time choice: standard time unless the learner picks extra time or no limit.
  assert.deepEqual(await page.locator('#modal-body .time-choice label').allTextContents(),['Standard time: 15 minutes','Time and a half: 22½ minutes','Double time: 30 minutes','No time limit']);
  assert.equal(await page.locator('input[name="set-time"]:checked').getAttribute('value'),'1');
  await page.locator('[data-confirm-start="six"]').click();
  assert.match(await page.locator('.timer').textContent(),/^1[45]:\d\d$/);assert.match(await page.locator('#work .kicker').first().textContent(),/6 problems · 15 minutes$/);
  assert.equal(await page.evaluate(()=>document.activeElement.matches('#work .work-title')&&document.activeElement.textContent),'Six problems','focus on the set');
  await page.waitForFunction(()=>document.getElementById('announce').textContent==='The clock has started: 15 minutes.');assert.equal(await page.locator('.set-problem').count(),6);
  await page.locator('.route-item[data-problem="f07"]').click();assert.match(await page.locator('#work').textContent(),/in your timed set/);assert.equal(await page.locator('#work .step').count(),0,'no solution during the set');
  await page.locator('#set-banner [data-go="set"]').click();
  await page.locator('input[name="set-f02"][value="C"]').check();await page.locator('input[name="setsure-f02"][value="95"]').check();
  await page.locator('input[name="set-f03"][value="B"]').check();await page.locator('input[name="setsure-f03"][value="33"]').check();await page.locator('[data-blank="f03"]').check();
  await page.locator('input[name="set-f04"][value="A"]').check();await page.locator('input[name="setsure-f04"][value="75"]').check();
  await page.locator('input[name="set-f06"][value="D"]').check();// no sureness: not saved
  assert.match(await page.locator('.set-banner').textContent(),/3 of 6 answered/);
  await page.locator('#finish-bottom').click();assert.match(await page.locator('#modal-body').textContent(),/3 problems are not answered/);await page.locator('#confirm-finish').click();
  assert.match(await page.locator('#work .stats').textContent(),/12of 36 points.*1right · 1 wrong · 4 blank.*16\.5points with the 1\/4 rule/);
  assert.equal(await page.evaluate(()=>document.activeElement.matches('#work .work-title')),true,'focus on the report');assert.equal(await page.locator('#time-note').count(),0);
  assert.equal(await page.locator('.report-table tbody tr').count(),6);assert.equal(await page.locator('.report-solution').count(),6);
  assert.match(await page.locator('#work').textContent(),/Brier score/);
  // The report keeps apart the points on the problems met in practice: f02 right, f03 blank and f04 blank were met; f06, f07 and f08 are blanks.
  assert.equal(await page.locator('#met-note').textContent(),'You had met 3 of these 6 problems before this set (3 in practice). On the other 3: 4.5 of 18 points.');
  assert.deepEqual(await page.locator('.report-table tr.met .met-tag').allTextContents(),['met in practice','met in practice','met in practice']);

  // Everything is back after a reload, and the record is exactly what the core would accept.
  await page.reload();await page.locator('#app').waitFor({state:'visible'});
  const saved=JSON.parse(await stored(page));assert.ok(K.hydrate(saved,BANKS));assert.equal(saved.banks.thinking.sets.length,1);assert.equal(saved.banks.thinking.practice.f03.length,2);
  assert.equal(await page.locator('#work h3').textContent(),BANK.problems.f01.title,'a report is not kept in the address, so the first problem opens');
  assert.match(await page.locator('#sets').textContent(),/Six problems, .* UTC: 12 of 36 points/);
  // Exports: notes in Markdown and the record in JSON.
  await page.locator('#session').click();assert.match(await page.locator('#modal-body .stats').textContent(),/3of 6 practice problems tried/);
  const [md]=await Promise.all([page.waitForEvent('download'),page.locator('#export').click()]);const notes=fs.readFileSync(await md.path(),'utf8');
  assert.match(notes,/^# Contest Problem Solving: saved work/);assert.match(notes,/Problem 3, Ten take away three, attempt 1: left blank, private guess \(A\)/);assert.match(notes,/12 of 36 points/);assert.match(notes,/You had met 3 of these 6 problems before this set \(3 in practice\)\. On the other 3: 4\.5 of 18 points\./);
  const [js]=await Promise.all([page.waitForEvent('download'),page.locator('#export-json').click()]);assert.deepEqual(JSON.parse(fs.readFileSync(await js.path(),'utf8')),saved);
  await page.locator('#close-modal').click();

  // A set whose time ran out while the page was closed is finished on the next visit.
  await page.locator('[data-start="two"]').click();await page.locator('[data-confirm-start="two"]').click();
  await page.locator('input[name="set-f07"][value="B"]').check();await page.locator('input[name="setsure-f07"][value="95"]').check();
  await page.evaluate(k=>{const d=JSON.parse(localStorage.getItem(k)),run=d.banks.thinking.sets.at(-1);run.startedAt=new Date(Date.now()-7*60000).toISOString();localStorage.setItem(k,JSON.stringify(d));},KEY);
  await page.reload();await page.locator('#app').waitFor({state:'visible'});
  assert.match(await page.locator('#work .kicker').first().textContent(),/REPORT/);assert.match(await page.locator('#work .work-title').textContent(),/Two problems/);
  const late=JSON.parse(await stored(page)).banks.thinking.sets.at(-1);assert.equal(Date.parse(late.finishedAt)-Date.parse(late.startedAt),late.limit*1000,'finished when the time ran out');

  // Time and a half: the set says so, a warning is spoken five minutes and one minute before the end, and the report
  // and the list of finished sets name the time taken with.
  const backdate=(left,limit)=>page.evaluate(([k,ms])=>{const d=JSON.parse(localStorage.getItem(k)),run=d.banks.thinking.sets.at(-1);run.startedAt=new Date(Date.now()-ms).toISOString();localStorage.setItem(k,JSON.stringify(d));},[KEY,(limit-left)*1000]);
  await page.locator('#sets [data-start="two"]').click();await page.locator('input[name="set-time"][value="1.5"]').check();await page.locator('[data-confirm-start="two"]').click();
  assert.match(await page.locator('#work .kicker').first().textContent(),/2 problems · 9 minutes \(time and a half\)$/);assert.match(await page.locator('.timer').textContent(),/^[89]:\d\d$/);
  for(const[left,text]of[[302,'5 minutes left.'],[62,'1 minute left.']]){
   await backdate(left,540);await page.reload();await page.locator('#app').waitFor({state:'visible'});assert.equal(await page.locator('.set-problem').count(),2);
   await page.waitForFunction(t=>document.getElementById('announce').textContent===t,text,{timeout:8000});assert.equal(await page.locator('#toast').textContent(),text);
  }
  await page.locator('#finish').click();await page.locator('#confirm-finish').click();
  assert.equal(await page.locator('#time-note').textContent(),'Taken with time and a half: 9 minutes instead of 6.');
  assert.match(await page.locator('#sets').textContent(),/Two problems \(time and a half\), /);
  // No time limit: the clock counts up and the set stays open however long it takes.
  await page.locator('#sets [data-start="two"]').click();await page.locator('input[name="set-time"][value="0"]').check();await page.locator('[data-confirm-start="two"]').click();
  assert.match(await page.locator('#work .kicker').first().textContent(),/2 problems · no time limit$/);assert.match(await page.locator('.timer').textContent(),/^0:0\d taken$/);
  await page.waitForFunction(()=>document.getElementById('announce').textContent==='The set has started, with no time limit.');
  await backdate(0,3*3600);await page.reload();await page.locator('#app').waitFor({state:'visible'});
  assert.equal(await page.locator('.set-problem').count(),2,'still open after three hours');assert.match(await page.locator('.timer').textContent(),/^180:0\d taken$/);
  await page.locator('#finish').click();await page.locator('#confirm-finish').click();
  assert.equal(await page.locator('#time-note').textContent(),'Taken with no time limit, in 180 minutes. The standard time is 6 minutes.');
  // The same set again from its report, and an open set started over: the answers and the time go, and the report says so.
  await page.getByRole('button',{name:'Take this set again'}).click();await page.locator('[data-confirm-start="two"]').click();assert.equal(await page.locator('[data-q-over]').count(),0,'nothing to clear yet');
  await page.locator('input[name="set-f07"][value="B"]').check();await page.locator('input[name="setsure-f07"][value="95"]').check();await backdate(300,360);await page.reload();await page.locator('#app').waitFor({state:'visible'});assert.match(await page.locator('.timer').textContent(),/^[45]:\d\d$/);
  await page.locator('[data-q-over]').click();await page.locator('[data-q-keep]').click();assert.equal(await page.locator('input[name="set-f07"][value="B"]').isChecked(),true);
  await page.locator('[data-q-over]').click();await page.locator('[data-q-clear]').click();assert.equal(await page.locator('.set-problem input:checked').count(),0);assert.match(await page.locator('.timer').textContent(),/^(6:00|5:5\d)$/);
  await page.locator('#finish').click();await page.locator('#confirm-finish').click();assert.match(await page.locator('#restart-note').textContent(),/^You started this set over once/);
  assert.ok(K.hydrate(JSON.parse(await stored(page)),BANKS));
  // The summary counts a set without a limit apart from the timed ones.
  await page.locator('#session').click();assert.match(await page.locator('#modal-body .stats').textContent(),/4timed sets finished · 1 without a time limit · /);await page.locator('#close-modal').click();

  // Another tab changes the saved record: this tab stops saving and never overwrites it.
  const other=JSON.parse(await stored(page));other.banks.thinking.practice.f06=[{choice:'D',sure:95,blank:false,hint:false,verdict:'right',points:6,version:BANK.version,at:new Date().toISOString()}];
  const otherText=JSON.stringify(other);await page.evaluate(([k,v])=>localStorage.setItem(k,v),[KEY,otherText]);
  await page.locator('.route-item[data-problem="f08"]').click();await page.locator('input[name="choice"][value="D"]').check();await page.locator('input[name="sure"][value="95"]').check();await page.locator('#submit').click();
  assert.match(await page.locator('#save-status').textContent(),/changed in another tab/);assert.equal(await stored(page),otherText);
  await page.locator('#session').click();assert.equal(await page.locator('#export-original').count(),1);
  const [orig]=await Promise.all([page.waitForEvent('download'),page.locator('#export-original').click()]);assert.equal(fs.readFileSync(await orig.path(),'utf8'),otherText);
  await page.locator('#close-modal').click();

  // Layouts: no sideways scrolling; phones use the picker; figures stay inside the page.
  for(const width of[1440,1024,768,375,320]){
   await page.setViewportSize({width,height:900});await page.reload();await page.locator('#app').waitFor({state:'visible'});
   const phone=width<=720;assert.equal(await page.locator('.route-card').isVisible(),!phone,'route at '+width);assert.equal(await page.locator('#problem-select').isVisible(),phone,'picker at '+width);
   for(const id of['f01','f05','f08']){
    // A keyboard user changes the picker while it has focus, and it keeps the focus.
    if(phone){await page.locator('#problem-select').focus();await page.locator('#problem-select').selectOption(id);}else await page.locator(`.route-item[data-problem="${id}"]`).click();
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${id} at ${width}`);
    assert.equal(await page.evaluate(()=>document.activeElement.id||document.activeElement.tagName),phone?'problem-select':'H3',`focus after picking ${id} at ${width}`);
    if(BANK.problems[id].figure)assert.ok(await page.locator('#work .figure svg').evaluate(s=>{const r=s.getBoundingClientRect();return r.width>100&&r.right<=innerWidth;}),'figure '+id);
   }
   await page.locator('[data-report]').first().click();assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'report overflow at '+width);
   result.layouts++;
  }
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),LOCALE),'es','an old language preference stays in storage');
  await context.close();

  // A record that cannot be read is kept exactly as it is, and can be exported separately.
  const corrupt=await browser.newContext({acceptDownloads:true});await useFixture(corrupt);const cp=await corrupt.newPage();watch(cp);await open(cp);
  await cp.evaluate(k=>localStorage.setItem(k,'unreadable original'),KEY);await cp.reload();await cp.locator('#app').waitFor({state:'visible'});
  assert.match(await cp.locator('#save-status').textContent(),/could not be read/);
  await cp.locator('.route-item[data-problem="f02"]').click();await cp.locator('input[name="choice"][value="C"]').check();await cp.locator('input[name="sure"][value="95"]').check();await cp.locator('#submit').click();
  assert.equal(await stored(cp),'unreadable original');
  await cp.locator('#session').click();const [raw]=await Promise.all([cp.waitForEvent('download'),cp.locator('#export-original').click()]);assert.equal(fs.readFileSync(await raw.path(),'utf8'),'unreadable original');
  await cp.locator('#reset-open').click();await cp.locator('#reset-confirm').click();assert.equal(await stored(cp),null);assert.match(await cp.locator('#toast').textContent(),/has been reset/);
  // A browser that refuses to save says so and claims nothing.
  await cp.evaluate(()=>{localStorage.setItem=()=>{throw Error('quota');};if(window.QuidenceStorage)QuidenceStorage.setItem=()=>{throw Error('quota');};});
  await cp.locator('.route-item[data-problem="f04"]').click();await cp.locator('input[name="choice"][value="C"]').check();await cp.locator('input[name="sure"][value="95"]').check();await cp.locator('#submit').click();
  assert.match(await cp.locator('#save-status').textContent(),/could not save/);
  await corrupt.close();

  // The real page: its problems, their sources, a set at contest pace, and layouts with screenshots.
  const RB=REAL.BANKS.thinking,RO=RB.units.flatMap(u=>u.problems),GB=REAL.BANKS.geometry,GO=GB.units.flatMap(u=>u.problems),MB=REAL.BANKS.remainders,MO=MB.units.flatMap(u=>u.problems),AB=REAL.BANKS.algebra,AO=AB.units.flatMap(u=>u.problems),NEW=K.unseenIds(AB);
  const real=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}),rp=await real.newPage();watch(rp);await open(rp);
  const banks=Object.values(REAL.BANKS),count=b=>Object.keys(b.problems).length;
  // A new visit with a link: a change of hash alone does not load the page again, so reload it.
  const visit=async hash=>{await rp.goto(origin+'/courses/contest-problems/'+hash);await rp.reload();await rp.locator('#app').waitFor({state:'visible'});};
  assert.equal(await rp.locator('.route-item').count(),RO.length);
  assert.equal(await rp.locator('.intro-note small').textContent(),`${banks.reduce((s,b)=>s+count(b),0)} problems · ${banks.reduce((s,b)=>s+b.units.length,0)} units · ${REAL.METHODS.rounds.length} method rounds · ${banks.reduce((s,b)=>s+b.sets.length,0)} timed sets`);
  // The four banks, thinking first; the eyebrow over the route names the bank shown.
  assert.deepEqual(await rp.locator('#banks button').evaluateAll(b=>b.map(x=>[x.dataset.bank,x.getAttribute('aria-pressed')])),[['thinking','true'],['geometry','false'],['remainders','false'],['algebra','false']]);
  assert.equal(await rp.locator('#route-eyebrow').textContent(),'THINKING PROBLEMS');
  // Each worked example is read to the end; each practice problem is answered. Only a problem that borrows a method
  // from a contest problem names it under the solution. Every geometry problem shows its figure.
  async function runBank(bank,order,key){
   for(const id of order){const p=bank.problems[id];await rp.locator(`.route-item[data-problem="${id}"]`).click();assert.equal(await rp.locator('#work .statement').textContent(),p.text);
    if(p.figure)assert.ok(await rp.locator('#work .figure svg').evaluate(s=>{const r=s.getBoundingClientRect();return r.width>100&&r.height>60&&r.right<=innerWidth;}),'figure '+id);
    if(p.kind==='example'){await rp.locator('#all-steps').click();assert.equal(await rp.locator('#work .step').count(),p.steps.length,id);result[key]++;}
    else{await rp.locator('input[name="choice"][value="'+p.answer+'"]').check();await rp.locator('input[name="sure"][value="95"]').check();await rp.locator('#submit').click();
     assert.match(await rp.locator('#result').textContent(),/Right: 6 points\./,id);await rp.locator('[data-q-answer]').click();}
    // Fractions are drawn stacked and roots with a bar, in the statement, the choices, the steps and the trap
    // (review/fraction-survey-20261207.md). There is no exception: t02's “(count/36)²”, with a word over the bar, was
    // rewritten as (c/36)² in contest-thinking-4. The unit km/h is no fraction.
    const left=await rp.locator('#work').evaluate(w=>{const out=[],t=document.createTreeWalker(w,NodeFilter.SHOW_TEXT);let n;
     while((n=t.nextNode()))if(/[/√^]/.test(n.data.replace(/\bkm\/h\b/g,''))&&!n.parentElement.closest('.q-frac-src,.pow-src,svg'))out.push(n.data.trim());return out;});
    assert.deepEqual(left,[],id+': a fraction, a root or a power of a power left as written');
    result.drawn=(result.drawn||0)+await rp.locator('#work .q-frac, #work .q-root').count();
    if(p.idea)assert.equal(await rp.locator('#work .source').textContent(),`The method is also used in ${p.idea.source}, a different problem; see “About these problems”.`);
    else assert.equal(await rp.locator('#work .source').count(),0,id+' names no contest problem');}
  }
  await runBank(RB,RO,'realExamplesRead');
  await rp.locator('#about').click();const links=await rp.locator('#modal-body a[href^="https://artofproblemsolving.com/wiki/index.php/"]').evaluateAll(a=>a.map(x=>x.getAttribute('href')));
  const credited=RO.filter(id=>RB.problems[id].idea);assert.ok(credited.length>=1);assert.deepEqual(GO.filter(id=>GB.problems[id].idea),[]);
  assert.deepEqual(links,credited.map(id=>'https://artofproblemsolving.com/wiki/index.php/'+RB.problems[id].idea.page));assert.doesNotMatch(await rp.locator('#modal-body').textContent(),/adapted|new story/i);
  assert.match(await rp.locator('#modal-body').textContent(),/could not compare figures/);await rp.locator('#close-modal').click();
  const pace=RB.sets.find(s=>s.id==='pace');
  await rp.locator('[data-start="pace"]').click();await rp.locator('[data-confirm-start="pace"]').click();assert.equal(await rp.locator('.set-problem').count(),pace.problems.length);
  await rp.locator('#finish-bottom').click();await rp.locator('#confirm-finish').click();assert.match(await rp.locator('#work .stats').textContent(),new RegExp(`of ${6*pace.problems.length} points`));

  // The geometry bank: every problem, with its figure, under its own route.
  await rp.locator('[data-bank="geometry"]').click();
  assert.equal(await rp.locator('[data-bank="geometry"]').getAttribute('aria-pressed'),'true');assert.equal(await rp.locator('#route-eyebrow').textContent(),'GEOMETRY PROBLEMS');
  assert.equal(await rp.locator('.route-item').count(),GO.length);assert.equal(await rp.evaluate(()=>location.hash),'#'+GO[0]);
  result.geometryProblems=GO.length;result.geometryExamplesRead=0;await runBank(GB,GO,'geometryExamplesRead');

  // The remainder bank: every problem, under its own route.
  await rp.locator('[data-bank="remainders"]').click();assert.equal(await rp.locator('#route-eyebrow').textContent(),'REMAINDER PROBLEMS');
  assert.equal(await rp.locator('.route-item').count(),MO.length);assert.equal(await rp.evaluate(()=>location.hash),'#'+MO[0]);
  result.remainderProblems=MO.length;result.remainderExamplesRead=0;await runBank(MB,MO,'remainderExamplesRead');

  // The algebra bank: every problem of its units, under its own route. Eight more problems are kept back. Nothing on the
  // page shows them before their set is open: not the list, the menu, the button of the bank or a link.
  await rp.locator('[data-bank="algebra"]').click();assert.equal(await rp.locator('#route-eyebrow').textContent(),'ALGEBRA PROBLEMS');
  assert.equal(await rp.locator('.route-item').count(),AO.length);assert.equal(await rp.evaluate(()=>location.hash),'#'+AO[0]);
  assert.equal(await rp.locator('[data-bank="algebra"] small').textContent(),`${AO.length} problems + ${NEW.length} kept back · ${AB.units.length} units`);
  assert.equal(await rp.locator('[data-bank="remainders"] small').textContent(),`${MO.length} problems · ${MB.units.length} units`);
  const html=()=>rp.evaluate(()=>document.documentElement.innerHTML),hidden=async()=>{const h=await html(),t=await rp.evaluate(()=>document.body.textContent);return NEW.filter(id=>h.includes(`data-problem="${id}"`)||h.includes(`value="${id}"`)||t.includes(AB.problems[id].text)||t.includes(AB.problems[id].title));};
  assert.deepEqual(await hidden(),[]);await visit('#'+NEW[0]);assert.equal(await rp.locator('#work .statement').textContent(),AB.problems[AO[0]].text,'a link to a problem that is kept back opens the first problem of its bank');
  await rp.locator('[data-bank="algebra"]').click();
  result.algebraProblems=AO.length;result.algebraExamplesRead=0;
  // The start of the set says what is special about it, and how much practice has been done.
  const fresh=AB.sets.find(s=>s.unseen),practised=AO.filter(id=>AB.problems[id].kind==='practice').length;
  assert.match(await rp.locator('#sets').textContent(),/“New problems, method not named” has problems that are nowhere else on this page/);
  await rp.locator(`[data-start="${fresh.id}"]`).click();assert.match(await rp.locator('#modal-body .met-note').textContent(),new RegExp(`nowhere else on this page\\. You can meet them for the first time only once, so do the units first\\. So far you have tried 0 of the ${practised} practice problems\\.`));await rp.locator('#close-modal').click();
  await runBank(AB,AO,'algebraExamplesRead');assert.deepEqual(await hidden(),[]);
  await rp.locator(`[data-start="${fresh.id}"]`).click();assert.match(await rp.locator('#modal-body .met-note').textContent(),/only once\.$/);assert.deepEqual(await hidden(),[]);await rp.locator('[data-confirm-start]').click();
  // The open set shows the statements without a title or the name of a method. Two answers: one right, one wrong.
  assert.deepEqual(await rp.locator('.set-problem .statement').allTextContents(),fresh.problems.map(id=>AB.problems[id].text));
  {const t=await rp.locator('#work').textContent();for(const id of NEW){assert.ok(!t.includes(AB.problems[id].title),id+' title');assert.ok(!t.includes(AB.units.find(u=>u.id===AB.problems[id].unit).title),id+' method');}}
  const [good,bad]=fresh.problems,pick=(id,c)=>rp.locator(`input[name="set-${id}"][value="${c}"]`).check().then(()=>rp.locator(`input[name="setsure-${id}"][value="75"]`).check());
  await pick(good,AB.problems[good].answer);await pick(bad,K.LETTERS.find(x=>x!==AB.problems[bad].answer));
  await rp.locator('#finish-bottom').click();await rp.locator('#confirm-finish').click();
  assert.deepEqual(await rp.locator('.report-table.method-table tbody tr').evaluateAll(r=>r.map(x=>[x.cells[0].firstChild.data,x.cells[1].textContent,x.cells[2].textContent])),fresh.problems.map(id=>[AB.units.find(u=>u.id===AB.problems[id].unit).title,'2 of 2 right',id===good?'right':id===bad?'wrong':'blank']));
  assert.equal(await rp.locator('#met-note').count(),0,'no problem of this set was met before');
  // The drawn 1/4 in the third box stays as small as the words around it; on a phone no result is broken in two.
  assert.ok(await rp.locator('#work .stats>div:nth-child(3)').evaluate(d=>parseFloat(getComputedStyle(d.querySelector('.q-frac')).fontSize)<=parseFloat(getComputedStyle(d).fontSize)));
  await rp.setViewportSize({width:320,height:900});assert.deepEqual(await rp.locator('.method-table td.here').evaluateAll(c=>c.filter(x=>{const r=document.createRange();r.selectNodeContents(x);return r.getClientRects().length>1;}).map(x=>x.textContent)),[]);assert.equal(await rp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'the report of new problems at 320');await rp.setViewportSize({width:1440,height:900});assert.match(await rp.locator('#work').textContent(),/You got 1 of 8 right without being told the method/);
  // A second time the problems are known, and the start says so.
  await rp.locator(`#work [data-start="${fresh.id}"]`).click();assert.match(await rp.locator('#modal-body .met-note').textContent(),/You have already met all 8 problems/);await rp.locator('#close-modal').click();
  // A link under the table opens the worked example of the method.
  const link=rp.locator('#work .compare-list [data-open]').first(),unit=AB.units.find(u=>u.id===AB.problems[bad].unit);assert.equal(await link.textContent(),unit.title);await link.click();assert.equal(await rp.locator('#work .statement').textContent(),AB.problems[unit.problems[0]].text);
  await rp.locator('[data-bank="remainders"]').click();
  // A timed set and its report draw the powers as well.
  const hard=MB.sets.find(x=>x.id==='tier-c'),undrawn=()=>rp.locator('#work').evaluate(w=>{const t=document.createTreeWalker(w,NodeFilter.SHOW_TEXT),out=[];let n;while((n=t.nextNode()))if(n.data.includes('^')&&!n.parentElement.closest('.pow-src'))out.push(n.data.trim());return out;});
  await rp.locator('[data-start="tier-c"]').click();await rp.locator('[data-confirm-start="tier-c"]').click();assert.equal(await rp.locator('.set-problem').count(),hard.problems.length);
  assert.ok(await rp.locator('.set-problem .pow').count()>=2);assert.deepEqual(await undrawn(),[]);
  await rp.locator('#finish-bottom').click();await rp.locator('#confirm-finish').click();assert.match(await rp.locator('#work .stats').textContent(),new RegExp(`of ${6*hard.problems.length} points`));assert.deepEqual(await undrawn(),[]);
  await rp.locator('#session').click();const sums=await rp.locator('#modal-body .stats').allTextContents();
  assert.match(sums.pop(),/^0of 70 problems done/,'the method rounds come last');
  assert.deepEqual(sums.map(t=>t.match(/^(\d+)of (\d+) practice/).slice(1)),banks.map(b=>{const n=String(b.units.flatMap(u=>u.problems).filter(id=>b.problems[id].kind==='practice').length);return[n,n];}));
  assert.deepEqual(await rp.locator('#modal-body h3').allTextContents(),['Thinking problems','Geometry problems','Remainder problems','Algebra problems','Choose the method first']);await rp.locator('#close-modal').click();

  // A power whose exponent is a power is drawn raised twice: the second exponent stands higher and is smaller than the
  // first. A screen reader gets it in words, and copying it gives the written form.
  await rp.locator('[data-bank="remainders"]').click();await rp.locator('.route-item[data-problem="r20"]').click();
  assert.deepEqual(await rp.locator('#work .statement .pow').evaluateAll(list=>list.map(s=>{const box=e=>e.getBoundingClientRect(),[a,b]=s.querySelectorAll('sup'),parts=s.querySelectorAll('i');
   return[s.getAttribute('role'),s.getAttribute('aria-label'),s.querySelector('.pow-src').textContent,box(parts[1]).top<box(parts[0]).top,box(parts[2]).top<box(parts[1]).top,parseFloat(getComputedStyle(b).fontSize)<parseFloat(getComputedStyle(a).fontSize)];})),
   [['img','2 to the power of (3 to the power n)','2^(3^n)',true,true,true]]);
  assert.equal(await rp.evaluate(()=>{const s=document.querySelector('#work .statement');getSelection().selectAllChildren(s);const t=getSelection().toString();getSelection().removeAllRanges();return t;}),MB.problems.r20.text);
  await rp.locator('[data-bank="geometry"]').click();

  // One clock: a geometry set is open, so no thinking set can start, and the banner follows the learner to the other
  // bank and back. A reload returns to the open set, in its own bank.
  const warm=GB.sets.find(s=>s.id==='tier-a');
  await rp.locator('[data-start="tier-a"]').click();await rp.locator('[data-confirm-start="tier-a"]').click();assert.equal(await rp.locator('.set-problem').count(),warm.problems.length);
  const first=GB.problems[warm.problems[0]];await rp.locator(`input[name="set-${first.id}"][value="${first.answer}"]`).check();await rp.locator(`input[name="setsure-${first.id}"][value="95"]`).check();
  await rp.locator('[data-bank="thinking"]').click();assert.equal(await rp.locator('#route-eyebrow').textContent(),'THINKING PROBLEMS');
  assert.match(await rp.locator('.set-banner').textContent(),/Geometry problems · 1 of 6 answered/);
  assert.equal(await rp.locator('[data-start]').count(),0,'no set starts while another is open');assert.equal(await rp.locator('.set-item button[disabled]').count(),RB.sets.length);
  await rp.locator('#set-banner [data-go="set"]').click();assert.equal(await rp.locator('#route-eyebrow').textContent(),'GEOMETRY PROBLEMS');assert.equal(await rp.locator('.set-problem').count(),warm.problems.length);
  await visit('#t05');
  assert.equal(await rp.locator('#route-eyebrow').textContent(),'GEOMETRY PROBLEMS');assert.equal(await rp.locator('.set-problem').count(),warm.problems.length,'the open set, after a reload');
  // Time runs out while the page is closed: the set is finished on the next visit, whichever bank the link points to.
  await rp.evaluate(k=>{const d=JSON.parse(localStorage.getItem(k)),run=d.banks.geometry.sets.at(-1);run.startedAt=new Date(Date.now()-3*3600000).toISOString();localStorage.setItem(k,JSON.stringify(d));},KEY);
  await visit('#t05');
  assert.equal(await rp.locator('#toast').isVisible(),true);assert.match(await rp.locator('#toast').textContent(),/Time is up/);assert.match(await rp.locator('#work .stats').textContent(),new RegExp(`^${6+1.5*(warm.problems.length-1)}of ${6*warm.problems.length} points`));
  const ended=JSON.parse(await stored(rp)).banks.geometry.sets.at(-1);assert.equal(Date.parse(ended.finishedAt)-Date.parse(ended.startedAt),ended.limit*1000);
  // A link to a geometry problem opens the geometry bank.
  await visit('#g13');
  assert.equal(await rp.locator('#route-eyebrow').textContent(),'GEOMETRY PROBLEMS');assert.equal(await rp.locator('#work .statement').textContent(),GB.problems.g13.text);
  assert.match(K.markdown(JSON.parse(await stored(rp)),REAL.BANKS),/## Thinking problems[\s\S]*## Geometry problems[\s\S]*## Remainder problems[\s\S]*## Algebra problems[\s\S]*New problems: the method was not named/);
  // A link to a remainder problem opens the remainder bank.
  await visit('#r08');assert.equal(await rp.locator('#route-eyebrow').textContent(),'REMAINDER PROBLEMS');assert.equal(await rp.locator('#work .statement').textContent(),MB.problems.r08.text);

  for(const width of[1440,1024,768,375,320]){
   await rp.setViewportSize({width,height:900});await rp.reload();await rp.locator('#app').waitFor({state:'visible'});const phone=width<=720;
   for(const[bankId,order]of[['thinking',RO],['geometry',GO],['remainders',MO],['algebra',AO]]){
    await rp.locator(`[data-bank="${bankId}"]`).click();
    // No name in the bank switch reaches past its button.
    assert.deepEqual(await rp.locator('#banks button *').evaluateAll(list=>list.filter(e=>{const r=e.getBoundingClientRect(),b=e.closest('button').getBoundingClientRect();return r.right>b.right-4||e.scrollWidth>e.clientWidth+1&&getComputedStyle(e).display!=='inline';}).map(e=>e.textContent)),[],`bank names at ${width}`);
    assert.equal(await rp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`real overflow ${bankId} at ${width}`);
    for(const id of order){if(phone)await rp.locator('#problem-select').selectOption(id);else await rp.locator(`.route-item[data-problem="${id}"]`).click();assert.equal(await rp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`real overflow ${id} at ${width}`);
     if(REAL.BANKS[bankId].problems[id].figure)assert.ok(await rp.locator('#work .figure svg').evaluate(s=>{const r=s.getBoundingClientRect();return r.width>100&&r.right<=innerWidth;}),`figure ${id} at ${width}`);
     // The shared accessibility checks (scripts/accessibility-audit.cjs) on each figure, on a wide screen and a phone:
     // the contrast of its labels and notes over its shapes, and the page's names, headings and table headers.
     if(REAL.BANKS[bankId].problems[id].figure&&[1440,375].includes(width))assert.deepEqual(await pageProblems(rp),[],`accessibility ${id} at ${width}`);}
    await rp.locator('[data-report]').first().click();assert.equal(await rp.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`real report overflow ${bankId} at ${width}`);
    if([1440,375].includes(width))assert.deepEqual(await pageProblems(rp),[],`report accessibility ${bankId} at ${width}`);
    if([1440,375].includes(width)){const shot={thinking:RO[0],geometry:'g13',remainders:'r20',algebra:'a12'}[bankId];if(phone)await rp.locator('#problem-select').selectOption(shot);else await rp.locator(`.route-item[data-problem="${shot}"]`).click();
     await rp.evaluate(()=>scrollTo(0,0));await rp.screenshot({path:path.join(__dirname,`../review/screenshots/contest-${{thinking:'problems',geometry:'geometry',remainders:'remainders',algebra:'algebra'}[bankId]}-${width}-${['remainders','algebra'].includes(bankId)?'20270101':'20261203'}.webp`),type:'webp',fullPage:true});}
   }
   result.realLayouts++;
  }
  await real.close();
  await methodRounds();
  // Choose the method first: every question of every round on the real page, right and wrong choices, what is saved and
  // reported, the lock during a timed set, starting over, and the layouts.
  async function methodRounds(){
   const M=REAL.METHODS,P=Object.assign({},...Object.values(REAL.BANKS).map(b=>b.problems)),title=id=>K.methodUnit(REAL.BANKS,id).title,short=id=>title(id).split(':')[0];
   const ids=M.rounds.flatMap(r=>r.problems),right=id=>P[id].unit,wrong=id=>M.items[id].options.find(o=>o!==right(id));
   const ctx=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',acceptDownloads:true}),p=await ctx.newPage();watch(p);await open(p);
   const load=async hash=>{await p.goto(origin+'/courses/contest-problems/'+hash);await p.reload();await p.locator('#app').waitFor({state:'visible'});},record=async()=>JSON.parse(await stored(p)),active=()=>p.evaluate(()=>{const e=document.activeElement;return e.id||e.textContent.trim();});
   const choose=async o=>{await p.locator(`input[name="method"][value="${o}"]`).check();await p.locator('[data-method-check]').click();};
   assert.match(await p.locator('#method-card').textContent(),/Choose the method first.*70 problems in 6 rounds/);
   await p.locator('#method-card [data-go="methods"]').click();assert.equal(new URL(p.url()).hash,'#methods');assert.equal(await active(),'Problem 1: which method would you start with?','focus on the question');
   assert.equal(await stored(p),null,'opening a round writes nothing');assert.equal(await p.locator('#sets').isVisible(),false);assert.deepEqual(await p.locator('.round-row button').allTextContents(),M.rounds.map(r=>r.title+'not started'));
   // The first question, by keyboard: a wrong choice says at once why it does not help; the link gives the method that fits.
   const [first,second]=ids,bad=M.items[first].options.filter(o=>o!==right(first));
   assert.equal(await p.locator('#work .statement').textContent(),P[first].text);assert.equal(await p.locator('[data-method-check]').isDisabled(),true);assert.deepEqual(await p.locator('#work .choice').allTextContents(),M.items[first].options.map(title));
   assert.ok(!(await p.locator('#work').textContent()).includes(P[first].title),'the title, which can hint at the method, waits for the summary');
   await p.locator('input[name="method"]').first().focus();await p.keyboard.press('Space');assert.equal(await p.evaluate(()=>document.activeElement.name),'method','the choice keeps the focus');
   await choose(bad[0]);assert.equal(await active(),'result');assert.match(await p.locator('#result').textContent(),/^This method does not help here\./);assert.ok((await p.locator('#result').textContent()).includes(M.items[first].why[bad[0]]));
   assert.ok(!(await p.locator('#work').textContent()).includes(M.items[first].clue),'the clue waits for the link');assert.equal(await p.locator('#work .choice.answer').count(),0);
   await p.locator('[data-q-answer]').click();let answer=await p.locator('.q-answer').textContent();assert.ok(answer.includes('The method: '+short(right(first))+'.')&&answer.includes(M.items[first].clue));
   assert.match(answer,/Why the other two do not help here/);for(const o of bad.slice(1))assert.ok(answer.includes(M.items[first].why[o]));assert.equal(await p.locator('#work .choice.answer').textContent(),title(right(first)));
   // A second choice is kept, and the first one counts.
   await p.locator('[data-method-again]').click();assert.equal(await p.locator('input[name="method"]:checked').count(),0);await p.locator('[data-method-keep]').click();assert.equal(await active(),'result');
   await p.locator('[data-method-again]').click();await choose(right(first));assert.match(await p.locator('#result').textContent(),/^Yes, start with this method\.Your first choice counts: “.*”, not right\.$/);assert.match(await p.locator('.q-answer').textContent(),/Why the other three do not help here/);
   assert.deepEqual((await record()).methods.answers[first].map(a=>[a.choice,a.right]),[[bad[0],false],[right(first),true]]);
   assert.match(await p.locator('#method-card').textContent(),/1 of 70 done · 0 right on the first choice/);
   // Next, back, and after a reload the first question without a choice.
   await p.locator('[data-method-next]').click();assert.equal(await active(),'Problem 2: which method would you start with?');await p.locator('[data-q-back]').click();assert.match(await p.locator('#result').textContent(),/Yes/);
   await p.locator('[data-q-go="1"]').click();await load('#methods');assert.equal(await p.locator('#work .statement').textContent(),P[second].text);
   // Every other question: wrong at every fourth, right at the rest. Nothing is left as written that should be drawn.
   let n=0;const firstRight={};firstRight[first]=false;
   for(const[r,round]of M.rounds.entries()){
    if(r){await p.locator(`.round-row [data-round="${r}"]`).click();}
    for(const[i,id]of round.problems.entries()){if(id===first)continue;
     assert.equal(await p.locator('#work .statement').textContent(),P[id].text,id);assert.match(await p.locator('#work h3').first().textContent(),new RegExp(`^Problem ${i+1}:`));if(P[id].figure)assert.equal(await p.locator('#work .figure svg').count(),1,id);
     const ok=++n%4!==0;firstRight[id]=ok;await choose(ok?right(id):M.items[id].options.filter(o=>o!==right(id))[n%3]);assert.equal(await p.locator('#result.'+(ok?'right':'wrong')).count(),1,id);
     if(!ok)await p.locator('[data-q-answer]').click();
     assert.deepEqual(await p.locator('#work').evaluate(w=>{const out=[],t=document.createTreeWalker(w,NodeFilter.SHOW_TEXT);let x;while((x=t.nextNode()))if(/[/√^]/.test(x.data)&&!x.parentElement.closest('.q-frac-src,.pow-src,svg'))out.push(x.data.trim());return out;}),[],id+': a fraction, a root or a power of a power left as written');
     await p.locator('[data-method-next]').click();}
    const good=round.problems.filter(id=>firstRight[id]).length,rows=p.locator('.method-table tbody tr');
    assert.match(await p.locator('#work .stats').textContent(),new RegExp(`^${good} of ${round.problems.length}right on the first choice${good} of ${round.problems.length}right on problems you had not met before0still to do$`));
    assert.deepEqual(await rows.evaluateAll(t=>t.map(x=>x.cells[2].textContent)),round.problems.map(id=>firstRight[id]?'the same':short(right(id))));assert.ok((await rows.first().textContent()).includes(P[round.problems[0]].title));
    assert.equal(await p.locator('.round-row [aria-pressed="true"]').textContent(),`${round.title}${good} of ${round.problems.length} right`);
   }
   result.methodQuestions=n+1;const all=await record();assert.ok(K.hydrate(structuredClone(all),REAL.BANKS,M));assert.deepEqual(all.banks,{},'no answers to the problems are written');assert.equal(Object.keys(all.methods.answers).length,ids.length);
   assert.match(await p.locator('#method-card .method-go').textContent(),/70 of 70 done/);
   // Finding the method against working it out: one practice problem of each kind, done in its bank. The link opens it there.
   assert.match(await p.locator('#work').textContent(),/To compare the two, do the same problem in both places/);
   const practised=ids.filter(id=>P[id].kind==='practice'),found=practised.find(id=>firstRight[id]),missed=practised.find(id=>!firstRight[id]);
   for(const[id,good]of[[found,false],[missed,true]]){await load('#'+id);await p.locator(`input[name="choice"][value="${good?P[id].answer:K.LETTERS.find(x=>x!==P[id].answer)}"]`).check();await p.locator('input[name="sure"][value="95"]').check();await p.locator('#submit').click();}
   await p.locator('#session').click();assert.match(await p.locator('#modal-body').textContent(),/2 practice problems have both.*Method right, answer wrong or blank: 1\..*Method not found, answer right: 1\./);
   const [md]=await Promise.all([p.waitForEvent('download'),p.locator('#export').click()]),notes=fs.readFileSync(await md.path(),'utf8');assert.match(notes,/## Choose the method first[\s\S]*### Round 6: [\s\S]*- Method not found, answer right: 1/);
   await p.locator(`#modal-body [data-open="${missed}"]`).click();assert.equal(await p.locator('#modal').evaluate(d=>d.open),false);assert.equal(new URL(p.url()).hash,'#'+missed);assert.equal(await p.locator('#work .statement').textContent(),P[missed].text);
   // A timed set says which problems were met here, and closes its problems in the rounds until it is finished.
   const bank=REAL.BANKS.remainders,set=bank.sets.find(s=>s.id==='tier-a'),inSet=set.problems.find(id=>id!==found&&id!==missed&&!M.rounds.some(r=>r.problems.at(-1)===id)),round=M.rounds.findIndex(r=>r.problems.includes(inSet)),place=M.rounds[round].problems.indexOf(inSet);
   await p.locator('[data-bank="remainders"]').click();await p.locator('#sets [data-start="tier-a"]').click();assert.match(await p.locator('#modal-body .met-note').textContent(),new RegExp(`You have already met all ${set.problems.length} problems in practice, in the method rounds or an earlier set`));
   await p.locator('[data-confirm-start="tier-a"]').click();await p.locator('#method-card [data-go="methods"]').click();await p.locator(`.round-row [data-round="${round}"]`).click();await p.locator(`[data-q-go="${place}"]`).click();assert.equal(await p.locator('#result').count(),1,'a choice made earlier can be read');
   await p.locator('[data-q-over]').click();assert.match(await p.locator('dialog.q-over').textContent(),new RegExp(`Clear round ${round+1} and start over\\?.*your choices for ${M.rounds[round].problems.length} problems`));await p.locator('[data-q-clear]').click();
   assert.equal(Object.keys((await record()).methods.answers).length,ids.length-M.rounds[round].problems.length);await p.locator(`[data-q-go="${place}"]`).click();
   assert.match(await p.locator('#work').textContent(),/This problem is in your timed set/);assert.equal(await p.locator('input[name="method"]').count(),0);await p.locator('#work [data-go="set"]').click();
   await p.locator('#finish-bottom').click();await p.locator('#confirm-finish').click();assert.match(await p.locator('#met-note').textContent(),/in the method rounds/);assert.ok((await p.locator('.report-table .met-tag').allTextContents()).includes('met in the method rounds'));
   await p.locator('#method-card [data-go="methods"]').click();await p.locator(`.round-row [data-round="${round}"]`).click();await p.locator(`[data-q-go="${place}"]`).click();await choose(right(inSet));
   await p.locator(`[data-q-go="${M.rounds[round].problems.length-1}"]`).click();await choose(right(M.rounds[round].problems.at(-1)));await p.locator('[data-method-next]').click();
   assert.match(await p.locator('#work .met-note').textContent(),/You had met 2 of these problems before you chose/);assert.match(await p.locator('#work .stats').textContent(),/0 of 0right on problems you had not met before\d+still to do/);await p.locator('[data-method-rest]').click();assert.equal(await p.locator('input[name="method"]').count(),4);
   // Back to the problems, and the bank switch, leave the rounds.
   await p.locator('#method-card [data-go="problems"]').click();assert.equal(await p.locator('#sets').isVisible(),true);await p.locator('#method-card [data-go="methods"]').click();await p.locator('[data-bank="geometry"]').click();assert.equal(await p.locator('#route-eyebrow').textContent(),'GEOMETRY PROBLEMS');assert.equal(await p.locator('#unit-head h2').textContent(),REAL.BANKS.geometry.units[0].title);
   // Layouts: a question with a figure before and after the check, and the summary.
   await ctx.close();
   const lay=await browser.newContext({reducedMotion:'reduce'}),q=await lay.newPage();watch(q);await q.setViewportSize({width:1440,height:900});await open(q);
   const figured=M.rounds[0].problems.findIndex(id=>P[id].figure);
   for(const width of[1440,1024,768,375,320]){
    await q.setViewportSize({width,height:900});await q.evaluate(k=>localStorage.removeItem(k),KEY);await q.goto(origin+'/courses/contest-problems/#methods');await q.reload();await q.locator('#app').waitFor({state:'visible'});
    if(width<=720){assert.equal(await q.locator('#problem-select').inputValue(),'methods');await q.locator('#problem-select').selectOption('t01');assert.equal(await q.locator('#work .statement').textContent(),P.t01.text);await q.locator('#problem-select').focus();await q.locator('#problem-select').selectOption('methods');assert.equal(await q.evaluate(()=>document.activeElement.id),'problem-select');}
    const fits=async what=>{assert.equal(await q.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`method rounds overflow, ${what} at ${width}`);if([1440,375].includes(width))assert.deepEqual(await pageProblems(q),[],`method rounds accessibility, ${what} at ${width}`);};
    await q.locator(`[data-q-go="${figured}"]`).click();const id=M.rounds[0].problems[figured];await q.locator('#work details summary').click();await fits('question');
    await q.locator(`input[name="method"][value="${wrong(id)}"]`).check();await q.locator('[data-method-check]').click();await q.locator('[data-q-answer]').click();await fits('answer');
    if([1440,375].includes(width)){await q.evaluate(()=>scrollTo(0,0));await q.screenshot({path:shots('contest-methods',width,'20270101'),type:'webp',fullPage:true});}
    await q.locator(`[data-q-go="${M.rounds[0].problems.length-1}"]`).click();await q.locator(`input[name="method"][value="${right(M.rounds[0].problems.at(-1))}"]`).check();await q.locator('[data-method-check]').click();await q.locator('[data-method-next]').click();await fits('summary');assert.ok(await q.locator('.method-table td:nth-child(3)').first().isVisible(),'the fitting method is shown at '+width);
    result.methodLayouts=(result.methodLayouts||0)+1;
   }
   await lay.close();
  }
  assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);result.result='passed';
  fs.writeFileSync(path.join(__dirname,'../review/contest-problems-browser-20261203.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1});
