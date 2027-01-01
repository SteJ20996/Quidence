'use strict';
// Plays the pages that a course code opens, on the site as Cloudflare serves it: what a visitor without the code can
// do, a wrong and a right code, and above all that saved work is the same before, during and after a locked visit.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{start}=require('./release-site.cjs'),{pageProblems}=require('./accessibility-audit.cjs');
const C=require('../courses/accounting/content.js'),CROSS=require('../cross-disciplinary/data.json');
const CODE='ACCT-7K2M-9QXW',OTHER='CROSS-5H8N-3RTV',COURSE='accounting_beta01_session_v1',BOOKS='quidence_accounting_books_v1',FOLDER='cluevera_project_portfolio_v1',NOTES='quidence:cross-disciplinary:v1';
(async()=>{
 const locks={CODE_ACCOUNTING:CODE,CODE_CROSS_DISCIPLINARY:OTHER,COURSE_CODE_KEY:'a signing key for this test'},site=await start({}),browser=await chromium.launch(),errors=[];
 const open=async(theme,width)=>{const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});await context.addInitScript(t=>{try{localStorage.setItem('quidence_ui_theme_v1',t);}catch{/* A new tab has no storage yet. */}},theme);
  const page=await context.newPage();page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(`${theme} ${width}: ${e.message}`));
  // A refused code and a code that cannot be checked are answers with an error status, which the browser also lists.
  page.on('console',m=>{if(m.type()==='error'&&!/api\/course-code/.test(m.location().url))errors.push(`${theme} ${width}: ${m.text()}`);});
  const go=where=>page.goto(site.origin+where),saved=key=>page.evaluate(k=>localStorage.getItem(k),key);
  const enter=async(box,code)=>{await box.locator('[name="code"]').fill(code);await box.locator('button').click();};
  const unlock=async(box,code)=>{await Promise.all([page.waitForEvent('load'),enter(box,code)]);};
  return{context,page,go,saved,enter,unlock};};
 const tidy=async(page,where)=>{assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,where+' overflows');assert.deepEqual(await pageProblems(page),[],where);};
 // One lesson from the first thought to the review, every question answered "not sure".
 async function lesson(page,i){
  await page.locator(`[data-action="open"][data-index="${i}"]`).first().click();
  const answer=async()=>{await page.locator('#answer-form input[value="unsure"]').check();await page.locator('#answer-form [name="explanation"]').fill('My reason '+i);await page.locator('#answer-form button[type="submit"]').click();await page.locator('[data-q-check]').click();};
  await answer();for(let k=0;k<4;k++){await page.locator('[data-action="skip-step-prediction"]').click();await page.locator('#lab-graphs .books-table').first().waitFor();await page.locator('[data-action="next-step"]').click();}
  await answer();await answer();await page.locator('.review').waitFor();
 }
 async function visitor(theme,width){
  const{context,page,go,saved,enter,unlock}=await open(theme,width),where=`${theme} ${width}`;
  await go('/courses/accounting/');const box=page.locator('#course-code');await box.waitFor();await tidy(page,where+' course');
  assert.equal(await page.locator('.course-lock-text').count(),C.LESSONS.length-1);assert.match(await page.locator('#books-practice').innerText(),/The practice has seven parts/);
  // A locked lesson leads to the code box; the first lesson works to its end.
  await page.locator('[data-action="open"][data-index="2"]').first().click();assert.equal(await page.evaluate(()=>document.activeElement.id),'course-code-input');
  await lesson(page,0);await tidy(page,where+' lesson 1');await page.locator('[data-action="continue"]').click();await box.waitFor();assert.equal(await page.evaluate(()=>document.activeElement.id),'course-code-input');
  const mine=JSON.parse(await saved(COURSE));
  await box.locator('button').click();assert.match(await box.locator('[role="status"]').innerText(),/Type the code first/);
  await enter(box,'ACCT-0000-0000');await page.waitForFunction(()=>/did not open anything/.test(document.querySelector('#course-code-status').textContent));assert.equal(await box.locator('input').getAttribute('aria-invalid'),'true');await tidy(page,where+' wrong code');
  // The code of another course says which course it opens, and leaves this one locked.
  await enter(box,OTHER);await box.locator('[role="status"] a').waitFor();assert.equal(await box.locator('[role="status"] a').getAttribute('href'),'/cross-disciplinary/');
  await unlock(box,' acct 7k2m 9qxw ');assert.equal(await page.locator('.course-code,.course-lock').count(),0);
  assert.deepEqual(JSON.parse(await saved(COURSE)).records,mine.records);await page.locator('#books-practice [data-bp="start-sort"]').waitFor();
  await lesson(page,1);await page.reload();await page.locator('[data-action="open"][data-index="2"]').first().click();await page.locator('#answer-form').waitFor();
  await context.close();
 }
 // A learner from before the codes: work in lessons, practice, projects of two subjects and two cross-disciplinary projects.
 async function returning(theme,width){
  for(const k of Object.keys(locks))delete site.env[k];
  const{context,page,go,saved,unlock}=await open(theme,width),where=`${theme} ${width} returning`;
  await go('/courses/accounting/');assert.equal(await page.locator('.course-code,.course-lock').count(),0);await lesson(page,0);await lesson(page,1);
  await page.locator('#books-practice [data-bp="start-sort"]').click();await page.locator('#books-practice [name="bp-choice"]').first().check();await page.locator('#books-practice [data-bp="check"],#books-practice [data-q-check]').first().click();
  const write=async(module,text)=>{await go('/projects/?module='+module);await page.locator('#f-heading').waitFor();const start=page.locator('[data-f-action="resume"]');if(await start.count())await start.first().click();const field=page.locator('textarea').first();await field.fill(text);await page.waitForFunction(([k,t])=>(localStorage.getItem(k)||'').includes(t),[FOLDER,text]);};
  await write('accounting','Cash is not profit.');await write('geometry','First geometry note.');
  const note=async(p,text)=>{await go('/cross-disciplinary/?project='+p);await page.locator('[data-step="2"]').click();const field=page.locator('#work textarea').first();await field.fill(text);await page.waitForFunction(([k,t])=>(localStorage.getItem(k)||'').includes(t),[NOTES,text]);};
  await note(CROSS[1].id,'Chords note.');await note(CROSS[0].id,'Ball note.');
  const before={course:await saved(COURSE),books:await saved(BOOKS),folder:JSON.parse(await saved(FOLDER)),notes:JSON.parse(await saved(NOTES))};
  assert(before.books);assert(before.folder.modules.accounting.sessions.length);
  // The course is locked while this learner is away.
  Object.assign(site.env,locks);
  await go('/courses/accounting/');const kept=page.locator('#course-code');await kept.waitFor();assert.match(await kept.innerText(),/Your saved work is still here/);assert.equal(await page.locator('[data-action="reset-blocked"]').count(),0);await tidy(page,where+' locked course');
  const[file]=await Promise.all([page.waitForEvent('download'),page.locator('[data-action="raw"]').click()]);assert.equal(require('node:fs').readFileSync(await file.path(),'utf8'),before.course);
  assert.equal(await saved(COURSE),before.course);assert.equal(await saved(BOOKS),before.books);
  // Other subjects' projects go on, and the locked ones travel along unchanged.
  await go('/projects/?module=accounting');assert.match(await page.locator('#project-code').innerText(),/The projects you saved are still here/);await tidy(page,where+' locked projects');
  await write('geometry','Second geometry note.');let folder=JSON.parse(await saved(FOLDER));assert.deepEqual(folder.modules.accounting,before.folder.modules.accounting);assert(JSON.stringify(folder.modules.geometry).includes('Second geometry note.'));
  await note(CROSS[0].id,'Ball note, again.');await page.locator(`[data-project="${CROSS[1].id}"]`).click();assert.match(await page.locator('#course-code').innerText(),/What you saved for this project is still here/);await tidy(page,where+' locked cross');
  await page.locator('#review-top').click();assert.match(await page.locator('#modal').innerText(),/kept in this browser/);await page.locator('#close-modal').click();
  const notes=JSON.parse(await saved(NOTES)),of=(d,p)=>Object.fromEntries(Object.entries(d.answers).filter(([k])=>k.startsWith(p+':')));assert.deepEqual(of(notes,CROSS[1].id),of(before.notes,CROSS[1].id));assert(JSON.stringify(notes).includes('Ball note, again.'));
  // The code brings everything back.
  await unlock(page.locator('#course-code'),OTHER);assert.equal(await page.locator('#work textarea').first().inputValue(),'Chords note.');
  await go('/projects/?module=accounting');await unlock(page.locator('#project-code'),CODE);assert.equal(await page.locator('textarea').first().inputValue(),'Cash is not profit.');
  await go('/courses/accounting/');await page.locator('[data-action="open"][data-index="1"]').first().click();await page.locator('.review').waitFor();assert.deepEqual(JSON.parse(await saved(COURSE)).records,JSON.parse(before.course).records);assert.equal(await saved(BOOKS),before.books);
  // A new code does not close a browser that is already in.
  site.env.CODE_ACCOUNTING='FRESH-4444-5555';await page.reload();assert.equal(await page.locator('.course-code,.course-lock').count(),0);
  await context.close();
 }
 try{
  await returning('studio',1280);Object.assign(site.env,locks);
  await Promise.all([visitor('classic',1280),visitor('paper',320),visitor('atlas',390)]);
  // Codes that cannot be checked: a plain message, and the page goes on working.
  delete site.env.COURSE_CODE_KEY;const{context,page,go,enter}=await open('studio',390);await go('/cross-disciplinary/?project='+CROSS[2].id);await enter(page.locator('#course-code'),OTHER);
  await page.waitForFunction(()=>/cannot be checked right now/.test(document.querySelector('#course-code-status').textContent));await context.close();
  assert.deepEqual(errors,[]);console.log('Course codes: visitor, returning learner and codes that cannot be checked passed.');
 }finally{await browser.close();await site.close();}
})().catch(e=>{console.error(e);process.exit(1);});
