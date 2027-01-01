'use strict';
// Contest Problem Solving in a browser. The engine runs on the stand-in bank in tests/fixtures/contest-bank.js, served
// in place of bank.js: worked examples step by step, practice with sureness and blanks, a timed set and its report,
// saved work after a reload, exports, a set whose time ran out while the page was closed, records that cannot be read
// or that another tab changed, and layouts from desktop to a narrow phone. Then the real page and its problems.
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
  const RB=REAL.BANKS.thinking,RO=RB.units.flatMap(u=>u.problems),GB=REAL.BANKS.geometry,GO=GB.units.flatMap(u=>u.problems),MB=REAL.BANKS.remainders,MO=MB.units.flatMap(u=>u.problems);
  const real=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}),rp=await real.newPage();watch(rp);await open(rp);
  const banks=Object.values(REAL.BANKS),count=b=>b.units.flatMap(u=>u.problems).length;
  // A new visit with a link: a change of hash alone does not load the page again, so reload it.
  const visit=async hash=>{await rp.goto(origin+'/courses/contest-problems/'+hash);await rp.reload();await rp.locator('#app').waitFor({state:'visible'});};
  assert.equal(await rp.locator('.route-item').count(),RO.length);
  assert.equal(await rp.locator('.intro-note small').textContent(),`${banks.reduce((s,b)=>s+count(b),0)} problems · ${banks.reduce((s,b)=>s+b.units.length,0)} units · ${banks.reduce((s,b)=>s+b.sets.length,0)} timed sets`);
  // The three banks, thinking first; the eyebrow over the route names the bank shown.
  assert.deepEqual(await rp.locator('#banks button').evaluateAll(b=>b.map(x=>[x.dataset.bank,x.getAttribute('aria-pressed')])),[['thinking','true'],['geometry','false'],['remainders','false']]);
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
    // rewritten as (c/36)² in contest-thinking-4.
    const left=await rp.locator('#work').evaluate(w=>{const out=[],t=document.createTreeWalker(w,NodeFilter.SHOW_TEXT);let n;
     while((n=t.nextNode()))if(/[/√^]/.test(n.data)&&!n.parentElement.closest('.q-frac-src,.pow-src,svg'))out.push(n.data.trim());return out;});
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
  // A timed set and its report draw the powers as well.
  const hard=MB.sets.find(x=>x.id==='tier-c'),undrawn=()=>rp.locator('#work').evaluate(w=>{const t=document.createTreeWalker(w,NodeFilter.SHOW_TEXT),out=[];let n;while((n=t.nextNode()))if(n.data.includes('^')&&!n.parentElement.closest('.pow-src'))out.push(n.data.trim());return out;});
  await rp.locator('[data-start="tier-c"]').click();await rp.locator('[data-confirm-start="tier-c"]').click();assert.equal(await rp.locator('.set-problem').count(),hard.problems.length);
  assert.ok(await rp.locator('.set-problem .pow').count()>=2);assert.deepEqual(await undrawn(),[]);
  await rp.locator('#finish-bottom').click();await rp.locator('#confirm-finish').click();assert.match(await rp.locator('#work .stats').textContent(),new RegExp(`of ${6*hard.problems.length} points`));assert.deepEqual(await undrawn(),[]);
  await rp.locator('#session').click();const sums=await rp.locator('#modal-body .stats').allTextContents();
  assert.deepEqual(sums.map(t=>t.match(/^(\d+)of (\d+) practice/).slice(1)),banks.map(b=>{const n=String(b.units.flatMap(u=>u.problems).filter(id=>b.problems[id].kind==='practice').length);return[n,n];}));
  assert.deepEqual(await rp.locator('#modal-body h3').allTextContents(),['Thinking problems','Geometry problems','Remainder problems']);await rp.locator('#close-modal').click();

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
  assert.match(K.markdown(JSON.parse(await stored(rp)),REAL.BANKS),/## Thinking problems[\s\S]*## Geometry problems[\s\S]*## Remainder problems/);
  // A link to a remainder problem opens the remainder bank.
  await visit('#r08');assert.equal(await rp.locator('#route-eyebrow').textContent(),'REMAINDER PROBLEMS');assert.equal(await rp.locator('#work .statement').textContent(),MB.problems.r08.text);

  for(const width of[1440,1024,768,375,320]){
   await rp.setViewportSize({width,height:900});await rp.reload();await rp.locator('#app').waitFor({state:'visible'});const phone=width<=720;
   for(const[bankId,order]of[['thinking',RO],['geometry',GO],['remainders',MO]]){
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
    if([1440,375].includes(width)){const shot={thinking:RO[0],geometry:'g13',remainders:'r20'}[bankId];if(phone)await rp.locator('#problem-select').selectOption(shot);else await rp.locator(`.route-item[data-problem="${shot}"]`).click();
     await rp.evaluate(()=>scrollTo(0,0));await rp.screenshot({path:path.join(__dirname,`../review/screenshots/contest-${{thinking:'problems',geometry:'geometry',remainders:'remainders'}[bankId]}-${width}-${bankId==='remainders'?'20270101':'20261203'}.webp`),type:'webp',fullPage:true});}
   }
   result.realLayouts++;
  }
  await real.close();
  assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);result.result='passed';
  fs.writeFileSync(path.join(__dirname,'../review/contest-problems-browser-20261203.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1});
