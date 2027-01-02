'use strict';
// Presses Check on every kind of question page in a real browser (review/check-and-answer-flow-20261229.md):
// the first press saves, stays and asks for a reason; the link opens the answer at once; the second press goes on with
// or without a reason; and no page calls a reason optional or required. Then the learner goes back to the question, finds
// what was saved, goes on again, and clears the practice to do it again (review/go-back-and-start-over-20261229.md). Set QUIDENCE_SHOTS to a folder to keep pictures.
const assert=require('node:assert/strict'),path=require('node:path'),fs=require('node:fs');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{pageProblems}=require('./accessibility-audit.cjs'),{linkLikeControls}=require('./link-button-audit.cjs');
const WHY='Now say why, in a sentence or a calculation.',WRITE='Write what you think first, even one line.',ASK='Want to see the answer?',shots=process.env.QUIDENCE_SHOTS;

// Fills every number, choice and list of a form with something allowed, and leaves the written reasons empty.
const fillForm=scope=>async p=>{
 const box=p.locator(scope),names=new Set();
 for(const r of await box.locator('input[type="radio"]').all()){const n=await r.getAttribute('name');if(!names.has(n)){names.add(n);await r.check();}}
 for(const s of await box.locator('select').all())if(!await s.inputValue())await s.selectOption({index:1});
 for(const i of await box.locator('input[type="number"],input[type="text"]').all())if(await i.isVisible()&&!await i.inputValue())await i.fill('1');
 for(const n of new Set(await box.locator('input[type="checkbox"][data-f-field]').evaluateAll(x=>x.map(e=>e.dataset.fField))))await box.locator(`input[type="checkbox"][data-f-field="${n}"]`).first().check();
};
const click=(p,selector)=>p.locator(selector).first().click();
const fillAlgebra=async p=>{const names=await p.locator('main [data-choice]').evaluateAll(x=>[...new Set(x.map(e=>e.dataset.choice))]);for(const n of names)await click(p,`main [data-choice="${n}"]`);for(const i of await p.locator('main input[data-n]').all())if(await i.isVisible())await i.fill('1');};
// at: what tells one question from the next. asks: false where the page has no place for a reason. says: what the note asks
// for, where the writing is the whole answer. back: the way back, where it is not a button of its own.
const PAGES=[
 {name:'course lesson',url:'/courses/algebra-1/',open:p=>click(p,'[data-action="start"]'),fill:fillForm('#answer-form'),at:'.task-card h2, .lesson-main h2, h2',back:p=>click(p,'[data-phase="predict"]')},
 {name:'science lesson',url:'/courses/integrated-science/',open:p=>click(p,'[data-action="start"]'),fill:fillForm('#answer-form'),at:'h2',back:p=>click(p,'[data-phase="predict"]')},
 {name:'accounting lesson',url:'/courses/accounting/',open:p=>click(p,'[data-action="start"]'),fill:fillForm('#answer-form'),at:'h2',back:p=>click(p,'[data-phase="predict"]')},
 {name:'calculus lesson',url:'/modules/ad01/dist/',open:p=>click(p,'[data-action="start"]'),fill:fillForm('#answer-form'),at:'h2',back:p=>click(p,'[data-phase="predict"]')},
 {name:'game theory lesson',url:'/modules/ac01/dist/',open:p=>click(p,'[data-action="start"]'),fill:fillForm('#answer-form'),at:'h2',back:p=>click(p,'[data-phase="predict"]')},
 {name:'foundation check',url:'/foundations/?module=ad01',open:p=>click(p,'[data-f-action="resume"]'),fill:fillForm('[data-f-answer]'),at:'#f-heading'},
 {name:'diagnostic check',url:'/diagnostics/?module=ad01',open:p=>click(p,'[data-f-action="resume"]'),fill:fillForm('[data-f-answer]'),at:'#f-heading'},
 {name:'field project',url:'/projects/?module=geometry',open:p=>click(p,'[data-f-action="resume"]'),fill:fillForm('[data-f-answer]'),at:'#f-heading'},
 {name:'algebra diagnostic, no reason asked',url:'/modules/aa01/dist/',open:async()=>{},fill:async p=>{await click(p,'[data-line="point"][data-value="-1"]');await fillAlgebra(p);},at:'main h1',asks:false},
 {name:'algebra diagnostic',url:'/modules/aa01/dist/',open:p=>p.locator('.app [data-goto="9"], [data-goto="9"]').last().evaluate(e=>e.click()),fill:fillAlgebra,at:'main h1'},
 {name:'vector diagnostic',url:'/modules/ab01/dist/vectors.html',open:async()=>{},fill:async p=>{await p.fill('#value-0','3');await p.fill('#value-1','2');},at:'#task-title'},
 {name:'matrix starting check',url:'/modules/ab01/dist/',open:p=>click(p,'#begin-learning'),fill:async p=>{for(const i of await p.locator('input[type="number"]').all())await i.fill('1');for(const r of await p.locator('input[type="radio"]').all()){await r.check();break;}},at:'#learning-app h2'},
 {name:'number theory proof, nothing written',url:'/courses/number-theory/',open:p=>click(p,'[data-step="1"]'),fill:async()=>{},at:'#step-title',says:WRITE},
 {name:'probability step, no reason asked',url:'/courses/probability/',open:async()=>{},fill:fillForm('#work'),at:'#step-title',asks:false},
 {name:'probability proof step',url:'/courses/probability/',open:p=>click(p,'[data-step="3"]'),fill:fillForm('#work'),at:'#step-title, [role="dialog"], dialog[open]',back:p=>click(p,'#close-modal')},
 {name:'discrete mathematics step',url:'/courses/discrete-math/',open:p=>click(p,'[data-step="1"]'),fill:fillForm('#work'),at:'#step-title'},
 {name:'cross-disciplinary step',url:'/cross-disciplinary/',open:p=>click(p,'[data-step="2"]'),fill:fillForm('#work'),at:'#step-title'},
 {name:'coordinate project',url:'/courses/coordinate-geometry/',open:p=>click(p,'[data-action="open"][data-project="plan"]'),fill:fillForm('.task-card'),at:'#step-title'},
 {name:'game project',url:'/modules/ac01/dist/projects/',open:p=>click(p,'[data-action="open"][data-id="food-trucks"]'),fill:fillForm('#gp-form'),at:'.gp-steps [aria-current]'},
 {name:'calculus in motion',url:'/modules/ad01/dist/think/',open:async p=>{await click(p,'[data-claim="yes"]');await click(p,'#begin');assert((await p.locator('#why-note').innerText()).includes(WHY));await click(p,'#begin');await click(p,'#capture');await click(p,'#probe');},fill:p=>click(p,'[data-view]'),at:'#conversationTitle'},
];
// Pages that say right or wrong as soon as a number is checked, and the three questions of Explain, which has its own
// buttons: the link opens the value and the reason. run: false for a single prediction beside a picture, with nothing to
// go back to or to clear.
const due=async p=>assert((await p.locator('#q-check-note').innerText()).includes(WHY),'the first press asks for a reason');
const predicted=async p=>{await click(p,'[data-action="start"]');await fillForm('#answer-form')(p);await click(p,'[data-q-check]');await click(p,'[data-q-check]');await click(p,'[data-action="skip-step-prediction"]');};
const CHECKED=[
 {name:'accounting prediction',url:'/courses/accounting/',at:'.lesson-copy',check:predicted},
 {name:'science prediction',url:'/courses/integrated-science/',at:'.lesson-copy',check:predicted},
 {name:'quick round',url:'/courses/quantitative/',at:'#quick-rounds',async check(p){await click(p,'[data-qr="start"]');const input=p.locator('input[name="qr-answer"]').first();if(await input.getAttribute('type')==='radio')await input.check();else await input.fill('1');await p.locator('input[name="qr-confidence"]').first().check();await click(p,'[data-qr="submit"]');}},
 {name:'intuition check',url:'/intuition/#sphere',at:'#answer-feedback',async check(p){await p.locator('input[name="prediction"]').first().check();await p.locator('#reason').fill('A first idea.');await click(p,'#predict-form button[type="submit"]');await click(p,'#to-check');await p.locator('#numeric').fill('1');await p.locator('#numeric').press('Enter');}},
 {name:'matrix prediction',url:'/modules/ab01/dist/matrix.html',at:'#prediction-feedback',async check(p){await click(p,'#explore-mode');await click(p,'#predict-toggle');await p.locator('#guess-x').fill('1');await p.locator('#guess-y').fill('1');await click(p,'#check-guess');},run:false},
 {name:'explain your thinking',url:'/explain/#linear',at:'#dialogue',async check(p){await click(p,'[data-claim]');await p.locator('#draft').fill('A first idea.');await click(p,'#begin');await click(p,'#capture');await p.locator('#observation').fill('It grew.');await click(p,'#checkpoint');await p.locator('#number').fill('1');await p.locator('#focus').selectOption({index:1});await click(p,'#review');await due(p);}},
 {name:'explain the follow-up',url:'/explain/#linear',at:'#dialogue',async check(p){await CHECKED.find(x=>x.name==='explain your thinking').check(p);await click(p,'#review');await p.locator('#followNumber').fill('1');await click(p,'#follow-save');await due(p);}},
 {name:'explain a new case',url:'/explain/#linear',at:'#dialogue',async check(p){await CHECKED.find(x=>x.name==='explain the follow-up').check(p);await click(p,'#follow-save');await click(p,'#transfer-go');await p.locator('#transferNumber').fill('1');await click(p,'#transfer-save');await due(p);}},
];
const position=async(p,at)=>(await p.locator(at).allInnerTexts()).join(' | ').replace(/ ?✓/g,'').replace(/\s+/g,' ').slice(0,600);
const moved=(p,at,was)=>p.waitForFunction(([at,was])=>[...document.querySelectorAll(at)].map(e=>e.innerText).join(' | ').replace(/ ?✓/g,'').replace(/\s+/g,' ').slice(0,600)!==was,[at,was]);

async function visit(browser,theme,width,where,errors){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',deviceScaleFactor:shots?2:1});await context.addInitScript(t=>localStorage.setItem('quidence_ui_theme_v1',t),theme);
 const p=await context.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(`${where}: ${e.message}`));
 p.on('console',m=>{if(m.type()==='error'&&!/favicon\.ico$/.test(m.location().url))errors.push(`${where}: ${m.text()} ${m.location().url}`);});return[context,p];
}
async function tidyPage(p,page,theme,width,state){
 const where=`${page.name}, ${theme} ${width}`;
 assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,`${where}, ${state}: runs off the screen`);
 assert.deepEqual(await pageProblems(p),[],`${where}, ${state}`);
 // A chosen point on the number line is a drawn mark, like the shapes in a diagram.
 assert.deepEqual((await p.evaluate(linkLikeControls)).filter(c=>c.parent!=='div.number-line'),[],`${where}, ${state}: every link and control must look like a button`);
 const text=await p.locator('main').first().innerText();assert.doesNotMatch(text,/undefined|NaN/,`${where}, ${state}`);
 assert.doesNotMatch(text,/\((?:optional|required)\)|(?:reason|explanation)s? (?:is|are) (?:optional|required)/i,`${where}, ${state}: a reason is called optional or required`);
 if(shots){fs.mkdirSync(shots,{recursive:true});await p.screenshot({path:path.join(shots,`${page.name}-${theme}-${width}-${state}.png`.replace(/[ ,]+/g,'-'))});}
}
const inView=e=>{const r=e.getBoundingClientRect();return r.top<innerHeight&&r.bottom>0&&r.height>20;};

const BACK='[data-q-back], #prev, [data-action="previous"], [data-f-action="previous"]',nothing=async(p,where)=>assert.equal(await p.locator('[data-q-answer], .q-answer').count(),0,where);
// Asks first; the first button keeps everything; the second clears, and a reload does not bring the old answers back.
async function startOver(p,page,theme,width,where){
 const box=p.locator('dialog.q-over'),over=p.locator('[data-q-over], #new-attempt').first(),was=await position(p,page.at);
 assert.equal((await over.innerText()).trim(),'Clear and start over',where);await over.click();await box.waitFor();assert.equal(await box.locator('p').count(),2,where+': the question says what goes and what stays');
 assert.equal(await p.evaluate(()=>document.activeElement?.hasAttribute('data-q-keep')),true,where+': the safe answer comes first');await tidyPage(p,page,theme,width,'clear');
 await box.locator('[data-q-clear]').hover();await tidyPage(p,page,theme,width,'pointed');
 await box.locator('[data-q-keep]').click();await box.waitFor({state:'detached'});assert.equal(await position(p,page.at),was,where+': nothing has changed');
 await over.click();await box.locator('[data-q-clear]').click();await box.waitFor({state:'detached'});await nothing(p,where+': cleared');await tidyPage(p,page,theme,width,'cleared');
 await p.reload();await p.locator('main').first().waitFor();await p.waitForTimeout(300);await nothing(p,where+': still cleared after a reload');
}

async function playChecked(browser,origin,page,theme,width,errors){
 const where=`${page.name}, ${theme} ${width}`,[context,p]=await visit(browser,theme,width,where,errors),host=p.locator(page.at);
 try{
  await p.goto(origin+page.url);await page.check(p);const link=host.locator('[data-q-answer]').first();await link.waitFor();assert.equal(await host.locator('.q-answer').count(),0,where+': the answer waits until it is asked for');await tidyPage(p,page,theme,width,'checked');
  await link.click();const box=host.locator('.q-answer').first();await box.waitFor();assert(await box.evaluate(inView),where+': the answer is in view');await tidyPage(p,page,theme,width,'answer');
  if(page.run!==false)await startOver(p,page,theme,width,where);
 }catch(error){error.message=where+': '+error.message;throw error;}
 finally{await context.close();}
}

// Every prediction of Integrated Science (review/step-answers-20270102.md): first the facts it needs and the question, then
// the link, then the answer of that very step. The accounting suite does the same with its own.
async function walkSteps(browser,origin,{name,lessons:[from,to]},theme,width,errors){
 const L=require('../courses/integrated-science/content.js').LESSONS,[context,p]=await visit(browser,theme,width,`${name}, ${theme} ${width}`,errors);
 try{
  await p.goto(origin+'/courses/integrated-science/');
  for(let i=from;i<to;i++){await click(p,`[data-action="open"][data-index="${i}"]`);await fillForm('#answer-form')(p);await click(p,'[data-q-check]');await click(p,'[data-q-check]');
   for(const [j,{activity:a}]of L[i].steps.entries()){const where=`${name}, ${theme} ${width}, step ${i+1}.${j+1}`,fits=async()=>assert(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,where+': runs off the screen');
    await p.locator('.step-predict').waitFor();assert.deepEqual(await p.locator('.step-predict-given').allTextContents(),a.given?[a.given]:[],where);assert.equal(await p.locator('.step-predict-question').textContent(),a.predict,where);await nothing(p,where);await fits();
    await p.locator('#step-prediction').fill('My guess');await click(p,'[data-action="save-step-prediction"]');assert.equal(await p.locator('.q-answer').count(),0,where);await click(p,'[data-q-answer]');
    assert.equal(await p.evaluate(()=>document.activeElement.id),'q-answer-step',where);assert.deepEqual(await p.locator('.q-answer p').allTextContents(),['Answer: '+a.answer.short,a.answer.why],where);await fits();
    if(j===3)await tidyPage(p,{name},theme,width,'step '+(i+1));else await click(p,'[data-action="next-step"]');}}
 }finally{await context.close();}
}
const WALKS=[[0,8],[8,16],[16,24]].map(lessons=>({name:`science predictions ${lessons[0]+1} to ${lessons[1]}`,lessons}));

async function play(browser,origin,page,theme,width,errors){
 const where=`${page.name}, ${theme} ${width}`,contexts=[];
 // Each visit is a new browser with nothing saved.
 const start=async()=>{const [context,p]=await visit(browser,theme,width,where,errors);contexts.push(context);return p;},tidy=(p,state)=>tidyPage(p,page,theme,width,state);
 const press=p=>p.locator('[data-q-check]').first();
 try{
  const p=await start();await p.goto(origin+page.url);await page.open(p);await press(p).waitFor();
  const label=async()=>(await press(p).innerText()).replace(/[→↗]/g,'').trim();assert.equal(await label(),'Check',where+': the button is called Check');
  assert.equal(await p.locator('[data-q-answer]').count(),0,where+': no answer before a Check');
  await page.fill(p);const before=await position(p,page.at);await press(p).click();
  // First press: the same question, a reminder, a link, and no answer yet.
  await p.locator('[data-q-answer]').first().waitFor();
  assert.equal(await position(p,page.at),before,where+': the first Check stays on the question');
  assert.equal((await p.locator('[data-q-answer]').first().innerText()).trim(),ASK,where);
  assert.equal(await p.locator('.q-answer').count(),0,where+': the answer waits until it is asked for');
  if(page.asks===false)assert.equal(await p.locator('#q-check-note').count(),0,where);else assert((await p.locator('#q-check-note').innerText()).includes(page.says||WHY),where+': the first Check asks for a reason');
  assert.equal(await p.evaluate(()=>document.activeElement?.hasAttribute('data-q-check')),true,where+': Check keeps the focus, so it can be pressed again');
  await tidy(p,'checked');
  // The place for the reason is marked until something is written in it.
  if(page.asks!==false){const due=p.locator('textarea.q-why-due');assert(await due.count()>0,where+': the place for the reason is marked');for(let n=await due.count();n>0;n--)await due.first().fill('Because the two sides must match.');assert.equal(await due.count(),0,where+': a written reason clears the mark');}
  // The link opens the answer at once, on the same question, where the learner can see it.
  await p.locator('[data-q-answer]').first().click();const box=p.locator('.q-answer').first();await box.waitFor();
  assert.equal(await position(p,page.at),before,where+': the answer opens on the question');
  assert(await box.evaluate(inView),where+': the answer is in view');
  assert.equal(await p.locator('[data-q-answer]').count(),0,where+': the link has gone');
  assert.notEqual(await label(),'Check',where+': the button now says where it goes');
  await tidy(p,'answer');
  await press(p).click();await moved(p,page.at,before);
  // Afresh, without the link: the second press goes on, and nothing had to be written.
  const again=await start();await again.goto(origin+page.url);await page.open(again);await press(again).waitFor();await page.fill(again);const at=await position(again,page.at);
  await press(again).click();await again.locator('[data-q-answer]').first().waitFor();await press(again).click();
  await moved(again,page.at,at);
  // Back on the question, what was saved is there and the answer can still be opened; the same button goes on again.
  const next=await position(again,page.at);await (page.back||(p=>click(p,BACK)))(again);await moved(again,page.at,next);assert.equal(await position(again,page.at),at,where+': the way back leads to the question before');
  await again.locator('[data-q-answer]').first().waitFor();await tidy(again,'back');await press(again).click();await moved(again,page.at,at);
  if(page.back)await page.back(again);await startOver(again,page,theme,width,where);
 }catch(error){error.message=where+': '+error.message;throw error;}
 finally{for(const c of contexts)await c.close();}
}

(async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch(),errors=[],failed=[],only=process.argv[2];
 const jobs=[...PAGES,...CHECKED].filter(x=>!only||x.name.includes(only)).flatMap((page,i)=>[['studio',1280],['studio',390],[['classic','paper','atlas'][i%3],320]].map(([theme,width])=>({page,theme,width})));
 for(const page of WALKS)if(!only||page.name.includes(only))for(const [theme,width]of[['classic',1280],['paper',320]])jobs.push({page,theme,width});
 const total=jobs.length;
 await Promise.all(Array.from({length:4},async()=>{for(let j;(j=jobs.shift());)await (WALKS.includes(j.page)?walkSteps:CHECKED.includes(j.page)?playChecked:play)(browser,origin,j.page,j.theme,j.width,errors).catch(e=>failed.push(e.message));}));
 await browser.close();server.close();
 if(failed.length||errors.length){console.error([...failed,...errors].join('\n\n'));process.exit(1);}
 console.log(JSON.stringify({pages:PAGES.length+CHECKED.length+WALKS.length,played:total,result:'passed'}));
})().catch(e=>{console.error(e);process.exit(1);});
