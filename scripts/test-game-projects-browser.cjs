'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {chooseTheme}=require('./theme-choice.cjs');
const C=require('../modules/ac01/dist/projects/content.js'),E=require('../modules/ac01/dist/projects/core.js');
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;const result={submissions:0,layouts:0,errors:[],failures:[]};
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});const origin=process.env.QUIDENCE_TEST_ORIGIN||'http://127.0.0.1:'+server.address().port;
  const context=await browser.newContext(),page=await context.newPage();const watch=p=>{p.on('pageerror',e=>result.errors.push(e.message));p.on('response',r=>{if(r.status()>=400)result.failures.push(r.status()+' '+r.url());});};watch(page);
  // The site is English only: no language control exists, and an earlier saved language changes nothing.
  const english=async p=>{await p.waitForFunction(()=>window.QuidenceI18n?.locale==='en');assert.equal(await p.locator('html').getAttribute('lang'),'en');assert.equal(await p.locator('#quidence-language,#language,.language-toolbar,[data-language-host]').count(),0,'no language control');};
  const route='/modules/ac01/dist/projects/',raw='  My original answer <script>alert(1)</script>\n  原文 −1/3  ';const state=id=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),E.key(id));
  await page.goto(origin+route+'?lang=en');await english(page);assert.equal(await page.locator('.gp-hub>.gp-card').count(),3);
  await page.evaluate(()=>localStorage.setItem('ac01_beta01_session_v1','old lesson marker'));
  for(const a of C.ACTIVITIES){
   await page.locator('[data-action="open"][data-id="'+a.id+'"]').click();assert.equal(await page.locator('[data-q-answer]').count(),0);
   for(let index=0;index<a.steps.length;index++){
    const s=a.steps[index];assert.equal(await page.locator('#gp-form').count(),1);
    if(s.matrix){const p=E.model(s.model);for(let row=0;row<2;row++)for(let col=0;col<2;col++)for(let player=0;player<2;player++)await page.locator(`[name="p${row}${col}${player}"]`).fill(String(p[row][col][player]).replace('.',','));}
    for(const f of s.fields){if(f.type==='text')await page.locator('[name="'+f.id+'"]').fill(raw);else if(f.type==='select')await page.locator('[name="'+f.id+'"]').selectOption(s.model&&Object.hasOwn(E.analysis(E.model(s.model)),f.id)?E.analysis(E.model(s.model))[f.id]:f.options[0].value);else if(f.type==='ne')for(const n of E.analysis(E.model(s.model)).ne)await page.locator('[name="ne"][value="'+n+'"]').check();}
    if(index===0){await page.reload();assert.equal(await page.locator('textarea').first().inputValue(),raw);
     // Reopening with a language saved by an earlier version, and ?lang=es, keeps the English step, the exact draft and the saved record.
     const kept=await page.evaluate(k=>localStorage.getItem(k),E.key(a.id));await page.evaluate(()=>localStorage.setItem('quidence_ui_locale_v1','es'));const reopen=new URL(page.url());reopen.searchParams.set('lang','es');await page.goto(reopen.href);await english(page);
     assert.equal(await page.locator('textarea').first().inputValue(),raw);assert.equal(await page.evaluate(k=>localStorage.getItem(k),E.key(a.id)),kept);assert.equal(await page.evaluate(()=>localStorage.getItem('quidence_ui_locale_v1')),'es');}
    await page.locator('#gp-form button[type="submit"]').click();result.submissions++;const saved=(await state(a.id)).records[s.id];assert(saved.submissions.at(-1).checks.every(x=>x.status==='matched'));assert.equal(saved.submissions[0].answers[s.fields.find(x=>x.type==='text').id],raw);
    if(index===1){await page.locator('[data-action="hint"]').click();await page.locator('[data-q-answer]').click();assert.equal(await page.locator('.q-answer').count(),1);await page.locator('textarea').first().fill(raw+'revision');await page.locator('[data-q-check]').click();const updated=(await state(a.id)).records[s.id];assert.equal(updated.submissions.length,2);assert.equal(updated.submissions[0].answers[s.fields.find(x=>x.type==='text').id],raw);assert(updated.submissions[1].support.some(x=>x.type==='reference'));await page.locator('[data-action="step"][data-index="1"]').click();}
    if(s.id==='transfer'){assert.equal(saved.submissions[0].answers.branch,'B');await page.locator('[name="branch"]').selectOption('C');await page.locator('#gp-form button[type="submit"]').click();const versions=(await state(a.id)).records.transfer.submissions;assert.equal(versions.length,2);assert(versions[0].context.branch.includes('Kai'));assert.notEqual(versions[0].context.branch,versions[1].context.branch);}
    for(const theme of ['classic','paper','atlas','studio'])for(const width of [320,1440]){await page.setViewportSize({width,height:1000});await chooseTheme(page,theme);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),a.id+' '+s.id+' '+theme+' '+width);assert(await page.locator('#gp-form').evaluate(el=>[...el.querySelectorAll('input,select,textarea,button')].filter(e=>e.type!=='checkbox').every(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;})),a.id+' clipped controls');result.layouts++;}
    await page.locator('[data-q-check]').click();
   }
   await page.locator('[data-action="archive"]').click();const reports=await page.evaluate(()=>JSON.parse(localStorage.getItem('cluevera_saved_reports_v1')).items);assert(reports.some(r=>r.sessionId.startsWith('project:'+a.id+':')));
   const download=page.waitForEvent('download');await page.locator('[data-action="json"]').click();const file=await download,exported=JSON.parse(fs.readFileSync(await file.path(),'utf8'));assert.equal(exported.activity,a.id);assert.equal(exported.state.records[a.steps[0].id].submissions[0].answers[a.steps[0].fields.find(x=>x.type==='text').id],raw);assert(exported.definition.steps.length);assert((await page.locator('#gp-copy').inputValue()).includes(raw.split('\n').map(line=>'> '+line).join('\n')));
   await page.locator('[data-action="hub"]').click();
  }
  assert.equal(await page.evaluate(()=>localStorage.getItem('ac01_beta01_session_v1')),'old lesson marker');
  // An older tab must preserve a newer draft, even when the event was missed.
  await page.goto(origin+route+'?activity=food-trucks');const other=await context.newPage();watch(other);await other.goto(origin+route+'?activity=food-trucks');await other.locator('textarea').first().fill('second tab wins');await page.locator('textarea').first().fill('keep my conflicting work in memory');assert.match(await page.locator('#gp-status').textContent(),/paused/);assert.equal((await state('food-trucks')).records.boundary.draft.reason,'second tab wins');await other.close();await page.close();
  const bad=await context.newPage();watch(bad);bad.on('dialog',d=>d.accept());await bad.goto(origin+route);await bad.evaluate(k=>localStorage.setItem(k,'unreadable original'),E.key('food-trucks'));await bad.goto(origin+route+'?activity=food-trucks');await bad.locator('textarea').first().fill('recoverable fresh draft');assert.equal(await bad.evaluate(k=>localStorage.getItem(k),E.key('food-trucks')),'unreadable original');assert(await bad.locator('[data-action="raw"]').isVisible());await bad.close();
  const blocked=await browser.newContext();await blocked.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw Error('storage denied');}}));const b=await blocked.newPage();watch(b);await b.goto(origin+route+'?activity=missed-deadline');await b.locator('textarea').first().fill(raw);await b.locator('[data-action="report"]').click();assert((await b.locator('#gp-copy').inputValue()).includes(raw.split('\n').map(line=>'> '+line).join('\n')));await blocked.close();
  // Inspect saved report rendering with original text preserved.
  const reportPage=await context.newPage();watch(reportPage);await reportPage.goto(origin+'/reports/?lang=es');await english(reportPage);await reportPage.locator('[data-r-action="open"]').first().click();assert((await reportPage.locator('#r-copy').inputValue()).includes('原文'));assert.equal(await reportPage.locator('script').evaluateAll(es=>es.some(e=>e.textContent.includes('alert(1)'))),false);
  const shots=path.join(__dirname,'../review/game-projects-screenshots');fs.mkdirSync(shots,{recursive:true});const shot=await context.newPage();watch(shot);await shot.goto(origin+route+'?lang=en');await shot.setViewportSize({width:1440,height:1050});await shot.screenshot({path:path.join(shots,'hub-studio-en.png'),fullPage:true});await shot.locator('[data-action="open"][data-id="shared-printer"]').click();await shot.locator('[data-action="step"][data-index="3"]').click();await shot.setViewportSize({width:375,height:1000});await shot.screenshot({path:path.join(shots,'printer-studio-en-375.png'),fullPage:true});
  assert.deepEqual(result.errors,[]);assert.deepEqual(result.failures,[]);console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
