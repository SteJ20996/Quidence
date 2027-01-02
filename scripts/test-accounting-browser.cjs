'use strict';
// Plays the Financial Accounting page in a real browser: every step of the eight lessons with its model, and the whole
// practice, answered, checked, saved, reloaded and carried on, and the three field projects from the course page to the report, at desktop and phone widths, with no page errors.
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{pageProblems}=require('./accessibility-audit.cjs');
const A=require('../assets/accounting-core.js'),B=require('../assets/accounting-books.js'),C=require('../courses/accounting/content.js');
const [ONE,TWO]=B.SETS;
(async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,url=origin+'/courses/accounting/';
 const browser=await chromium.launch(),errors=[];
 const open=async(theme,width)=>{const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});await context.addInitScript(t=>{try{localStorage.setItem('quidence_ui_theme_v1',t);}catch{/* A new tab is an empty page without storage for a moment. */}},theme);
  const page=await context.newPage();page.setDefaultTimeout(10000);page.on('pageerror',e=>errors.push(`${theme} ${width}: ${e.message}`));page.on('console',m=>{if(m.type()==='error')errors.push(`${theme} ${width}: ${m.text()}`);});return{context,page};};
 // Nothing runs off the screen, no broken number shows, and the page passes the accessibility checks as it is now.
 const tidy=async(page,where,selector)=>{
  assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,where+' overflows');
  const text=await page.locator(selector).innerText();assert.doesNotMatch(text,/undefined|NaN|Infinity/,where);assert.doesNotMatch(text,/(^|[\s(])-\$?\d/m,where+': a hyphen shown as a minus sign');
  assert.deepEqual(await pageProblems(page),[],where);};
 async function lessons(theme,width){
  const {context,page}=await open(theme,width);await page.goto(url);
  for(const [i,l]of C.LESSONS.entries()){const where=`${theme} ${width} lesson ${i+1}`;
   await page.locator(`[data-action="open"][data-index="${i}"]`).first().click();
   await page.locator('#answer-form input[value="unsure"]').check();await page.locator('#answer-form [name="explanation"]').fill('A first idea.');await page.locator('#answer-form button[type="submit"]').click();await page.locator('[data-q-check]').click();
   for(const [step,{text,activity:{given,predict,answer}}]of l.steps.entries()){
    // First only the facts that the question needs, then the question. The text opens afterwards, beside what was asked.
    await page.locator('.step-predict').waitFor();assert.deepEqual(await page.locator('.step-predict-given').allTextContents(),given?[given]:[],where);assert.deepEqual(await page.locator('.step-predict-question').allTextContents(),[predict],where);assert.equal(await page.locator('.lesson-text').count(),0,where);
    await page.locator('#step-prediction').fill('My guess');await page.locator('[data-action="save-step-prediction"]').click();
    assert.deepEqual(await page.locator('.lesson-text').allTextContents(),text.split('\n'),where);assert.deepEqual(await page.locator('.step-prediction-saved p').allTextContents(),['Your prediction',predict,'My guess'],where);
    // The answer waits behind its link, opens at once beside the prediction, and has the focus.
    assert.equal(await page.locator('.q-answer').count(),0,where);assert.equal(await page.locator('[data-q-answer]').innerText(),'Want to see the answer?',where);await page.locator('[data-q-answer]').click();assert.equal(await page.evaluate(()=>document.activeElement.id),'q-answer-step',where);assert.deepEqual(await page.locator('.q-answer p').allInnerTexts(),['Answer: '+answer.short,answer.why],where);
    await page.locator('#lab-graphs .books-table').first().waitFor();if(step<3)await page.locator('[data-action="next-step"]').click();}
   // The last choice of every control, and back again.
   for(const c of l.controls){const box=page.locator(`[data-lab="${c.name}"]`);if(c.options){for(const o of c.options)await box.selectOption(Array.isArray(o)?o[0]:o.value);}else for(const v of[c.min,c.max])await box.evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},String(v));}
   await tidy(page,where,'#lab-graphs');}
  // The link at the end of a lesson's page leads to the practice on this same page.
  assert.equal(await page.locator('a[href="#books-practice"]').evaluateAll(as=>as.every(a=>a.target!=='_blank')),true);
  await context.close();
 }
 async function practice(theme,width,level){
  const {context,page}=await open(theme,width),where=`${theme} ${width}`,H=page.locator('#books-practice'),act=n=>H.locator(`[data-bp="${n}"]`).click(),record=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),B.SCHEMA);
  const focused=()=>page.evaluate(()=>{const e=document.activeElement;return e.hasAttribute('data-bp-feedback')?'feedback':e.id||e.name||e.tagName;});
  await page.goto(url);await act('start-sort');assert.equal(await focused(),'bp-prompt');
  // The first Check keeps the answer, asks for a missing reason and offers the answer; the next one goes on either way.
  for(const [i,s]of ONE.sort.entries()){const miss=i===3;await H.locator(`[name="bp-choice"][value="${miss?'asset':s.answer}"]`).check();if(i%2)await H.locator('[name="bp-unsure"]').check();else if(i)await H.locator('#bp-reason').fill('Because of who owes whom.');await act('check');
   assert.equal(await focused(),'BUTTON');assert.equal(await H.locator('.q-answer').count(),0);if(!i)assert.match(await H.locator('#q-check-note').innerText(),/Now say why/);
   if(i%3===0){await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),miss?/^Not yet\./:/^Right\./);if(miss)await tidy(page,where+' sort',"#books-practice");}await act('next');}
  assert.match(await H.locator('.quick-result').innerText(),/11 of 12 right/);
  // Part 2: a wrong month, a wrong direction, two wrong sides, and an entry shown after two misses.
  await act('go-books');await H.locator(`[name="bp-level"][value="${level}"]`).check();await act('start-books');
  const post=async(x,change={})=>{const e=x.entry.lines;if(await H.locator('[name="bp-equity"]').count())await H.locator(`[name="bp-equity"][value="${B.equityMove(x)}"]`).check();
   for(const n of[0,1]){const l={account:e[n].account,direction:A.directionFor(e[n].account,e[n].side),side:e[n].side,...change[n]};await H.locator(`[name="bp-account-${n}"]`).selectOption(l.account);await H.locator(`[name="bp-direction-${n}"]`).selectOption(l.direction);if(level==='sides')await H.locator(`[name="bp-side-${n}"]`).selectOption(l.side);}
   if(x.ask)await H.locator('[name="bp-amount"]').fill(change.amount||A.money(B.amountOf(x)));await act('check');assert.equal(await focused(),'feedback');return(await H.locator('[data-bp-feedback]').innerText()).split('\n')[0];};
  for(const [i,x]of ONE.books.entries()){
   if(i===3){assert.match(await post(x,{0:{account:'rent'}}),/^Look at the date\./);assert.equal(await H.locator('.books-line.look-again').count(),1);assert.match(await H.locator('.books-predicted').innerText(),/stays the same/);assert.equal(await H.locator('[data-bp="show"]').count(),0);
    assert.match(await post(x,{1:{direction:'up'}}),/^Look at up or down\./);await tidy(page,where+' books','#books-practice');await act('show');assert.equal(await focused(),'feedback');assert.match(await H.locator('[data-bp-feedback]').innerText(),/^Here is the entry\./);await act('next');continue;}
   if(i===4&&level==='sides')assert.match(await post(x,{0:{side:'credit'},1:{side:'debit'}}),/^Look at debit and credit\./);
   if(i===13)assert.match(await post(x,{amount:'180'}),/^Look at the amount\./);
   assert.match(await post(x),/^Posted\./,x.id);
   if(i===8){// Reloading in the middle of the month goes on with the same event.
    await page.reload();await H.locator('[data-bp-part="books"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^Event 10 of 17/);}else await act('next');}
  const end=await H.locator('.quick-result').innerText();assert.match(end,/The books for March are finished/);assert.match(end,/made \$365 in March, but its everyday work used up \$300 of cash/);assert(await H.locator('.books-so-far table').count()>=4);await tidy(page,where+' statements','#books-practice');
  // Part 3.
  await H.locator('[data-bp-part="mistakes"]').click();await act('start-mistakes');
  for(const m of ONE.mistakes){await H.locator(`[name="bp-what"][value="${m.what}"]`).check();await H.locator(`[name="bp-income"][value="${B.incomeAnswer(m)}"]`).check();await H.locator('[name="bp-unsure"]').check();await act('check');await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),/^Right\./,m.id);if(m.id==='m10')await tidy(page,where+' mistakes','#books-practice');await act('next');}
  assert.match(await H.locator('.quick-result').innerText(),/10 of 10 right/);
  // Part 4, opened from the finished books: the same statements, an empty and an unreadable number, a known mistake.
  await H.locator('[data-bp-part="books"]').click();await act('go-read');assert.doesNotMatch(await H.innerText(),/work them out yourself first/);await act('start-read');assert.equal(await focused(),'bp-prompt');assert.equal(await H.locator('table').count(),3);
  for(const [i,x]of ONE.read.entries()){const field=H.locator('[name="bp-answer"]');assert.equal(await H.locator('#bp-prompt').innerText(),x.text);
   if(!i){await act('check');assert.match(await H.locator('.quick-error').innerText(),/Choose one answer/);assert.equal(await focused(),'bp-answer');}
   if(i===3){for(const typed of['','about 1000']){await field.fill(typed);await act('check');assert.match(await H.locator('.quick-error').innerText(),/as a number/);assert.equal(await field.inputValue(),typed);assert.equal(await focused(),'bp-answer');}
    await field.fill('4,165');await H.locator('[data-bp-part="sort"]').click();await H.locator('[data-bp-part="read"]').click();assert.equal(await field.inputValue(),'4,165','a number waits while another part is open');}
   else if(x.options)await H.locator(`[name="bp-answer"][value="${x.answer}"]`).check();else await field.fill(x.within?x.value.toFixed(2):A.money(x.value));
   await H.locator('#bp-reason').fill('It is in the statements.');await act('check');assert.equal(await H.locator('.q-answer').count(),0);await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),i===3?/^Not yet\.\s+That counts the loan too/:/^Right\./,x.id);
   if([1,3,5].includes(i))await tidy(page,where+' '+x.id,'#books-practice');
   if(i===4){await page.reload();await H.locator('[data-bp-part="read"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^6 of 9/);}else await act('next');}
  const read=await H.locator('.quick-result').innerText();assert.match(read,/8 of 9 right/);assert.match(read,/The answer is \$1,165\./);await tidy(page,where+' read','#books-practice');
  // Part 5: lines are marked in the two records themselves. The marks wait while another part is open, and survive a reload.
  await act('go-cash');await act('start-cash');assert.equal(await focused(),'bp-prompt');const box=id=>H.locator(`[name="bp-answer"][value="${id}"]`),marks=()=>H.locator('[name="bp-answer"]:checked').evaluateAll(es=>es.map(e=>e.value).join(' '));
  await act('check');assert.match(await H.locator('.quick-error').innerText(),/Mark the lines/);assert.equal(await focused(),'bp-answer');
  const low=await H.locator('.books-mark').evaluateAll(es=>es.map(e=>e.getBoundingClientRect()).filter(r=>r.height<44||r.width<44).length);assert.equal(low,0,where+' small boxes');
  for(const [i,x]of ONE.cash.entries()){assert.equal(await H.locator('#bp-prompt').innerText(),x.text);assert.equal(await H.locator('table').count(),2);
   if(x.marks){for(const id of['s2',...B.alone(x.marks)])await box(id).check();await H.locator('[data-bp-part="sort"]').click();await H.locator('[data-bp-part="cash"]').click();assert.equal(await marks(),'s2 s5 s6 b5 b6','marks wait while another part is open');await box('s2').uncheck();await tidy(page,where+' records','#books-practice');}
   else if(x.options)await box(x.answer).check();else await H.locator('[name="bp-answer"]').fill(i===4?'6,185':A.money(x.value));
   await H.locator('#bp-reason').fill('It is in the two records.');await act('check');assert.equal(await H.locator('.q-answer').count(),0);assert.doesNotMatch(await H.innerText(),/only here$/m);await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),i===4?/^Not yet\.\s+That is the number on the bank statement/:/^Right\./,x.id);
   if(!i)assert.equal((await H.innerText()).match(/· only here/g).length,4);if([0,2,6].includes(i))await tidy(page,where+' '+x.id,'#books-practice');
   if(i===3){await page.reload();await H.locator('[data-bp-part="cash"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^5 of 9/);await H.locator('[data-q-go="0"]').click();assert.equal(await marks(),'s5 s6 b5 b6');assert.equal(await H.locator('[name="bp-answer"]:not([disabled])').count(),0);await H.locator('[data-q-go="4"]').click();}else await act('next');}
  const cash=await H.locator('.quick-result').innerText();assert.match(cash,/8 of 9 right/);assert.match(cash,/The answer is \$6,075\./);await tidy(page,where+' cash','#books-practice');
  // Part 6: accounts are marked in the list, and three closing entries are written. Each list shows the books as they are then.
  await act('go-close');assert.match(await H.innerText(),/March is over at Pebble Lane Bike Repair/);await act('start-close');assert.equal(await focused(),'bp-prompt');const pick=(k,v)=>H.locator('[name="bp-'+k+'"]').selectOption(v),amount=H.locator('[name="bp-amount"]'),closed=()=>H.locator('.books-table small').evaluateAll(es=>es.filter(e=>e.textContent==='closed').length);
  await act('check');assert.match(await H.locator('.quick-error').innerText(),/Mark the accounts that have to start at zero/);assert.equal(await H.locator('.books-mark').count(),19);
  for(const [i,x]of ONE.close.entries()){assert.equal(await H.locator('#bp-prompt').innerText(),x.text);assert.equal(await closed(),[0,0,1,6,0,7,7,0,7][i]);
   if(x.starts){for(const id of['capital',...B.closing(1).starts])await box(id).check();await H.locator('[data-bp-part="sort"]').click();await H.locator('[data-bp-part="close"]').click();assert.equal(await marks(),'capital '+B.closing(1).starts.join(' '),'marks wait while another part is open');await tidy(page,where+' accounts','#books-practice');}
   else if(x.close){const key=B.closeKey(x),turn=i===1;
    if(turn){await act('check');assert.match(await H.locator('.quick-error').innerText(),/Choose an account for the debit/);assert.equal(await focused(),'bp-debit');await pick('debit','capital');await act('check');assert.match(await H.locator('.quick-error').innerText(),/Choose an account for the credit/);assert.equal(await focused(),'bp-credit');await pick('credit','capital');await act('check');assert.match(await H.locator('.quick-error').innerText(),/An entry needs two different accounts/);}
    await pick('debit',turn?key.credit:key.debit);await pick('credit',turn?key.debit:key.credit);if(turn){await act('check');assert.match(await H.locator('.quick-error').innerText(),/Enter the amount as a number/);assert.equal(await focused(),'bp-amount');}
    await amount.fill(A.money(key.amount));if(i===2){await H.locator('[data-q-go="0"]').click();assert.equal(await box('capital').isChecked(),true);await H.locator('[data-q-go="2"]').click();assert.deepEqual([await H.locator('[name="bp-debit"]').inputValue(),await H.locator('[name="bp-credit"]').inputValue(),await amount.inputValue()],['capital','expenses','$1,735'],'an unfinished entry waits');}}
   else if(x.options)await box(x.answer).check();else await H.locator('[name="bp-answer"]').fill(i===8?'6,665':A.money(x.value));
   await H.locator('#bp-reason').fill('It is in the accounts.');await act('check');assert.equal(await H.locator('.q-answer').count(),0);await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),[/^Not yet\.\s+One account that you marked carries on: Owner’s Capital/,/^Not yet\.\s+These are the right accounts, on the wrong sides/][i]||(i===8?/^Not yet\.\s+That leaves out the \$500 that Noor took out/:/^Right\./),x.id);
   if(x.close)assert.equal(await H.locator('.q-answer tbody tr').count(),i===2?6:2);if([0,2,4,5,7].includes(i))await tidy(page,where+' '+x.id,'#books-practice');
   if(i===3){await page.reload();await H.locator('[data-bp-part="close"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^5 of 9/);await H.locator('[data-q-go="1"]').click();assert.deepEqual([await H.locator('[name="bp-debit"]').inputValue(),await H.locator('[name="bp-debit"]').isDisabled()],['capital',true]);await H.locator('[data-q-go="4"]').click();}else await act('next');}
  const month=await H.locator('.quick-result').innerText();assert.match(month,/6 of 9 right/);assert.match(month,/Debit Repair Revenue \$2,100\. Credit Owner’s Capital \$2,100\./);assert.match(await H.innerText(),/The books when April begins/);await tidy(page,where+' close','#books-practice');
  // Part 7: bills that are not paid. The two accounts below show the entries so far, and an unfinished entry waits while another part is open.
  await act('go-owed');assert.match(await H.innerText(),/follow these bills from June 30 until August/);await act('start-owed');assert.equal(await focused(),'bp-prompt');
  for(const [i,x]of ONE.owed.entries()){const field=H.locator('[name="bp-answer"]');assert.equal(await H.locator('#bp-prompt').innerText(),x.text);assert.equal(await H.locator('table').count(),[1,1,2,2,1,2,1,1,0][i],x.id);
   if(!i){for(const typed of['','about 100']){await field.fill(typed);await act('check');assert.match(await H.locator('.quick-error').innerText(),/as a number/);assert.equal(await focused(),'bp-answer');}}
   if(x.post!==undefined){const key=B.entryKey(x),turn=i===1,typed=i===7?'90':A.money(key.amount);assert.equal(await H.locator('[name="bp-debit"] option').count(),6);
    if(turn){await act('check');assert.match(await H.locator('.quick-error').innerText(),/Choose an account for the debit/);assert.equal(await focused(),'bp-debit');}
    await pick('debit',turn?key.credit:key.debit);await pick('credit',turn?key.debit:key.credit);await amount.fill(typed);
    if(i===4){await H.locator('[data-bp-part="sort"]').click();await H.locator('[data-bp-part="owed"]').click();assert.deepEqual([await H.locator('[name="bp-debit"]').inputValue(),await H.locator('[name="bp-credit"]').inputValue(),await amount.inputValue()],['allowance','receivable','$85'],'an unfinished entry waits');}}
   else if(x.options)await box(x.answer).check();else await field.fill(A.money(x.value));
   await H.locator('#bp-reason').fill('It is in the bills.');await act('check');assert.equal(await H.locator('.q-answer').count(),0);await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),{1:/^Not yet\.\s+These are the right accounts, on the wrong sides/,7:/^Not yet\.\s+That is how much the allowance should be after the entry/}[i]||/^Right\./,x.id);
   assert.equal(await H.locator('.q-answer table').count(),x.post!==undefined||x.helper?1:0,x.id);if([0,1,3,5,6,7,8].includes(i))await tidy(page,where+' '+x.id,'#books-practice');
   if(i===3){await page.reload();await H.locator('[data-bp-part="owed"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^5 of 9/);await H.locator('[data-q-go="1"]').click();assert.deepEqual([await H.locator('[name="bp-debit"]').inputValue(),await H.locator('[name="bp-debit"]').isDisabled()],['allowance',true]);await H.locator('[data-q-go="4"]').click();}else await act('next');}
  const owed=await H.locator('.quick-result').innerText();assert.match(owed,/7 of 9 right/);assert.match(owed,/Debit Bad Debt Expense \$55\. Credit Allowance for Doubtful Accounts \$55\./);await tidy(page,where+' owed','#books-practice');
  const saved=await record();assert(B.hydrate(saved));assert.equal(saved.sort[0].answers.length,12);assert.equal(saved.mistakes[0].answers.length,10);assert.equal(B.summary(saved.books[0]).posted,17);assert.equal(B.summary(saved.books[0]).shown,1);assert.deepEqual(saved.read.map(r=>[r.set,r.answers.length,r.answers[3].answer]),[[1,9,'4,165']]);assert.deepEqual(saved.cash.map(r=>[r.set,r.answers.length,r.answers[0].answer,r.answers[4].answer]),[[1,9,'s5 s6 b5 b6','6,185']]);assert.deepEqual(saved.close.map(r=>[r.set,r.answers.length,r.answers[1].answer,r.answers[8].answer]),[[1,9,{debit:'capital',credit:'revenue',amount:'$2,100'},'6,665']]);assert.deepEqual(saved.owed.map(r=>[r.set,r.answers.length,r.answers[0].answer,r.answers[7].answer]),[[1,9,'$120',{debit:'badDebt',credit:'allowance',amount:'90'}]]);
  // Every choice can be tapped: at least 24 px high, radio buttons clear of the edge of their box.
  await H.locator('[data-bp-part="mistakes"]').click();await act('start-mistakes');const small=await H.locator('.answer-option').evaluateAll(es=>es.filter(e=>{const r=e.getBoundingClientRect(),i=e.querySelector('input').getBoundingClientRect();return r.height<44||i.left-r.left<4;}).map(e=>e.textContent));assert.deepEqual(small,[],where+' small choices');
  await context.close();
 }
 // The three examples before part 2: read, half filled in, done alone, looked at again, cleared, and opened once more from
 // an event that is half filled in. Nothing about them is saved, and the event waits as it was.
 async function examples(theme,width,level){
  const {context,page}=await open(theme,width),where=`${theme} ${width} examples`,H=page.locator('#books-practice'),act=n=>H.locator(`[data-bp="${n}"]`).click(),kept=()=>page.evaluate(k=>localStorage.getItem(k),B.SCHEMA),[,two,three]=B.EXAMPLES,sides=level==='sides';
  const at=async n=>{assert.match(await H.locator('[data-bp-form]').innerText(),new RegExp('^Example '+n+' of 3'));assert.equal(await page.evaluate(()=>document.activeElement.id),'bp-prompt');},said=async()=>{assert(await page.evaluate(()=>document.activeElement.hasAttribute('data-bp-feedback')));return H.locator('[data-bp-feedback]').innerText();};
  const line=async(x,n,change={})=>{const e=x.entry.lines[n],l={account:e.account,direction:A.directionFor(e.account,e.side),side:e.side,...change};await H.locator(`[name="bp-account-${n}"]`).selectOption(l.account);await H.locator(`[name="bp-direction-${n}"]`).selectOption(l.direction);if(sides)await H.locator(`[name="bp-side-${n}"]`).selectOption(l.side);};
  await page.goto(url);await H.locator('[data-bp-part="books"]').click();await H.locator(`[name="bp-level"][value="${level}"]`).check();await tidy(page,where+' start','#books-practice');await act('examples');
  await at(1);assert.equal(await H.locator('.books-steps li').count(),sides?5:4);await tidy(page,where+' 1','#books-practice');await act('next');
  await at(2);await act('check');assert.match(await H.locator('.quick-error').innerText(),/Choose an account for the second account/);assert.equal(await H.locator('[data-q-answer]').count(),0);
  await line(two,1,{account:'cash',direction:'down'});await act('check');assert.match(await said(),/^Look at the date\. Cash: No cash has moved yet/);assert.equal(await H.locator('.books-line.look-again').count(),1);await tidy(page,where+' 2','#books-practice');
  await line(two,1);await act('check');assert.match(await said(),/^Right\./);await act('next');
  // The answer opens as soon as it is asked for, and the prediction made before it is not lost.
  await at(3);await H.locator('[name="bp-equity"][value="same"]').check();await line(three,0,{direction:'down'});await line(three,1);await act('check');assert.match(await said(),/^Look at up or down\./);await H.locator('[data-q-answer]').click();assert.match(await said(),/^Here is the entry\.[^]*You predicted that owner’s equity stays the same\. It goes up\./);await tidy(page,where+' 3','#books-practice');
  // Back to an example that is done, and all of them cleared.
  await H.locator('[data-q-back]').click();await at(2);assert.match(await H.locator('[data-bp-feedback]').innerText(),/^Right\./);await H.locator('[data-q-over]').click();const over=page.locator('dialog.q-over');assert.match(await over.innerText(),/The books that you keep for the shop are not changed/);await over.locator('[data-q-clear]').click();
  await at(1);assert.equal(await H.locator('[data-q-go="2"]').isDisabled(),true);assert.equal(await kept(),null);
  await act('next');await line(two,1);await act('check');await act('next');await H.locator('[name="bp-equity"][value="up"]').check();for(const n of[0,1])await line(three,n);await act('check');assert.match(await said(),/That is right\./);await act('start-books');
  // The books open at the level that was chosen. A half filled event waits while the examples are open.
  assert.match(await H.locator('[data-bp-form]').innerText(),/^Event 1 of 17/);assert.equal(await H.locator('[name="bp-side-0"]').count(),sides?1:0);const before=await kept();assert(B.hydrate(before));
  await H.locator('[name="bp-account-0"]').selectOption('cash');await act('examples');await H.locator('[data-q-go="2"]').click();await at(3);await tidy(page,where+' from an event','#books-practice');await act('leave-examples');
  assert.match(await H.locator('[data-bp-form]').innerText(),/^Event 1 of 17/);assert.equal(await H.locator('[name="bp-account-0"]').inputValue(),'cash');assert.equal(await kept(),before);
  // Another part of the practice in between leaves the examples, and the event is still there.
  await act('examples');await H.locator('[data-bp-part="sort"]').click();await H.locator('[data-bp-part="books"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^Event 1 of 17/);assert.equal(await H.locator('[name="bp-account-0"]').inputValue(),'cash');
  await context.close();
 }
 // A lesson answered before six of its questions got new choices: it opens with the choices the answers were given to, also
 // after going back, and starting over twice leads to the new ones.
 async function earlierChoices(theme,width){
  const {context,page}=await open(theme,width),where=`${theme} ${width} earlier choices`,E=require('../assets/course-engine.js').create(C),l=C.LESSONS[0],state=E.fresh(),old=t=>C.RETIRED.find(r=>r.id===t.replaces?.at(-1))||t,first=old(l.predict),lesson=page.locator('#answer-form');
  state.lessons[0].seenSteps=[0,1,2,3];for(const [k,t]of[l.predict,...l.checks].map(old).entries()){E.update(state,t.id,{choices:[k?t.correct[0]:'1'],explanation:'Reason '+k,otherHelp:false});assert(E.submit(state,t.id,k?'check':'predict'));}
  Object.assign(state,{contentVersion:'accounting-1',lessonIndex:0,view:'lesson',stage:'review'});state.lessons[0].reviewed=true;state.lessons.length=state.labs.length=4;
  await page.goto(url);await page.evaluate(([k,v])=>localStorage.setItem(k,v),[E.SCHEMA,JSON.stringify(state)]);await page.reload();
  assert.match(await page.locator('#app .review').innerText(),/You answered an earlier wording of this question/);assert((await page.locator('#app .review').innerText()).includes('because the shop has more money'));
  await page.locator('[data-phase="predict"]').click();assert.deepEqual((await lesson.locator('.answer-option span').allInnerTexts()).sort(),[...first.options.map(o=>o.label),'I’m not sure yet'].sort());assert.equal(await lesson.locator('input:checked').count(),1);assert.equal(await lesson.locator('[name="explanation"]').inputValue(),'Reason 0');await tidy(page,where,'#app');
  for(let i=0;i<2;i++){await page.locator('#app [data-q-over]').click();await page.locator('dialog.q-over [data-q-clear]').click();if(!i){await lesson.locator('input[value="unsure"]').check();await lesson.locator('button[type="submit"]').click();}}
  assert.deepEqual((await lesson.locator('.answer-option span').allInnerTexts()).sort(),[...l.predict.options.map(o=>o.label),'I’m not sure yet'].sort());assert.equal(await lesson.locator('input:checked').count(),0);await tidy(page,where+' new','#app');
  await context.close();
 }
 // Someone who finished the four lessons before lessons 5 to 8 came: the page says that there is a new lesson, every answer
 // is still there, and the new ones can be worked through, with right answers, up to the summary of all eight.
 async function laterLessons(theme,width){
  const {context,page}=await open(theme,width),where=`${theme} ${width} later lessons`,then=t=>t.replaces?.length>1?C.RETIRED.find(r=>r.id===t.replaces[0]):t,E=require('../assets/course-engine.js').create(C),state=E.fresh(),form=page.locator('#answer-form'),saved=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),E.SCHEMA);
  for(const [i,x]of C.LESSONS.slice(0,4).entries()){for(const [k,t]of[x.predict,...x.checks].map(then).entries()){E.update(state,t.id,{choices:[t.correct[0]],explanation:`Reason ${i} ${k}`,otherHelp:false});assert(E.submit(state,t.id,k?'check':'predict'));}state.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
  Object.assign(state,{contentVersion:'accounting-3',view:'summary',lessonIndex:3,stage:'review',questionIndex:1});state.lessons.length=state.labs.length=4;
  await page.goto(url);await page.evaluate(([k,v])=>localStorage.setItem(k,v),[E.SCHEMA,JSON.stringify(state)]);await page.reload();
  assert.match(await page.locator('.course-update').innerText(),/A new lesson was added after you started/);await tidy(page,where+' start','#app');
  await page.locator('[data-action="open"][data-index="4"]').first().click();
  // The value of a choice in the page is its place, not its answer, so the right one is found by its words.
  const answer=async t=>{await form.locator('.answer-option span').getByText(t.options.find(o=>o.id===t.correct[0]).label,{exact:true}).click();await form.locator('[name="explanation"]').fill('My reason.');await form.locator('button[type="submit"]').click();await page.locator('[data-q-check]').click();};
  const said=()=>page.locator('#lab-graphs').innerText(),slide=(name,value)=>page.locator(`[data-lab="${name}"]`).evaluate((e,v)=>{e.value=v;for(const type of['input','change'])e.dispatchEvent(new Event(type,{bubbles:true}));},value),pick=(name,value)=>page.locator(`[data-lab="${name}"]`).selectOption(value);
  // What the model says at each step, after the learner does what the step asks for.
  const capital=['$6,000','$10,500','$8,000','$7,500'],steps={
   4:async step=>{const stage=C.LESSONS[4].controls[0].options[step][0];await pick('stage',stage);assert((await said()).includes('Owner’s Capital '+capital[step]+'.'),stage);assert.equal(/Closing entry for/.test(await said()),step>0,stage);
    // What answers the predictions of steps 3 and 4 opens with those steps.
    const now=await page.locator('#live-readout').innerText();assert.equal(/Owner’s equity on the balance sheet = \$7,500/.test(now),step>1,stage+': '+now);assert.equal(/On May 31, before May is closed/.test(await said()),step>2,stage);assert.equal(/Step 4 adds one more table here/.test(await said()),step<3,stage);await tidy(page,`${where} ${stage}`,'#app');},
   5:async step=>{const [look,name,value,before,after]=[['share','revenue',4000,'North 10%, South 25%','North 10%, South −12.5%'],['soon','collected',0,'$5,000 of it is cash','$500 of it is cash'],['cash','collected',50,'The result is $1,000.','The result is −$500.'],['work','worth',900,'With $0 counted for the work of South’s owner: North 10%, South 25%','North 10%, South 10%']][step];
    await page.locator('[data-action="reset-lab"]').click();await pick('look',look);assert((await said()).includes(before),look+' before');await slide(name,value);assert((await said()).includes(after),look+' after');if(look==='soon')assert.match(await said(),/7,000[\s\S]*Current ratio\s+0\.8\s+3\.5/);await tidy(page,`${where} ${look}`,'#app');},
   6:async step=>{const [look,name,value,before,after]=[['lines','check',100,'Shop’s books = $1,000 · Bank statement = $1,150','Shop’s books = $1,300 · Bank statement = $1,150'],['bank','check',600,'The corrected balance is $1,100. The shop’s books say $1,000.','The corrected balance is $900. The shop’s books say $800.'],['books','transfer',240,'before = $1,000 · after = $1,100','before = $1,000 · after = $1,220'],['left','wrong','digits','The two sides agree.','A gap of $90 is left.']][step],read=async()=>await page.locator('#app').innerText();
    await page.locator('[data-action="reset-lab"]').click();await pick('look',look);assert((await read()).includes(before),look+' before');await(name==='wrong'?pick:slide)(name,value);assert((await read()).includes(after),look+' after');if(look==='lines')assert.equal(await page.locator('#lab-graphs td').getByText('no line',{exact:true}).count(),4);if(look==='books')assert.match(await said(),/Accounts Receivable\s+240\s/);if(look==='left'){for(const [wrong,words]of[['unknown','First the shop asks the bank what the $75 is.'],['account','Cash is right, so this comparison does not find the mistake.']]){await pick('wrong',wrong);assert((await said()).includes(words),wrong);}}await tidy(page,`${where} ${look}`,'#app');},
   7:async step=>{const [look,name,value,before,after]=[['wait','lost',120,'October = $1,800 · November = $1,360','October = $1,800 · November = $1,480'],['estimate','rate',8,'Expected from customers = $5,700 · October’s net income = $1,500','Expected from customers = $5,520 · October’s net income = $1,320'],['giveup','lost',120,'before = $5,700 · after = $5,700','before = $5,700 · after = $5,700'],['again','later',8000,'entry = $190','entry = $340']][step],read=async()=>await page.locator('#app').innerText();
    await page.locator('[data-action="reset-lab"]').click();await pick('look',look);assert((await read()).includes(before),look+' before');await slide(name,value);assert((await read()).includes(after),look+' after');if(look==='giveup'){assert.match(await said(),/Accounts Receivable\s+6,000\s+5,880/);assert((await read()).includes('$180 is left in the allowance'));}if(look==='again'){await slide('lost',120);assert((await read()).includes('entry = $220'));}await tidy(page,`${where} ${look}`,'#app');}};
  for(const at of[4,5,6,7]){const l=C.LESSONS[at];
   await answer(l.predict);
   for(let step=0;step<4;step++){await page.locator('#step-prediction').fill('My guess');await page.locator('[data-action="save-step-prediction"]').click();await page.locator('#lab-graphs .books-table').first().waitFor();await steps[at](step);await page.locator('[data-action="next-step"]').click();}
   for(const t of l.checks)await answer(t);
   await page.locator('#app .review').waitFor();await tidy(page,`${where} review ${at+1}`,'#app');
   const now=await saved();assert(E.hydrate(now));assert.equal(now.contentVersion,C.VERSION);for(const [id,r]of Object.entries(state.records))assert.deepEqual(now.records[id],r,id);assert.equal([l.predict,...l.checks].every(t=>now.records[t.id].submissions[0].result==='correct'),true);
   await page.locator('[data-action="continue"]').click();assert.equal((await saved()).view,at<7?'lesson':'summary');
  }
  for(const title of[/Closing the month/,/Reading the statements/,/Checking cash with the bank/,/Customers who never pay/])assert.match(await page.locator('#app').innerText(),title);await tidy(page,where+' summary','#app');
  await context.close();
 }
 // Starting over changes to the second set, in a lesson and in every part of the practice, and says so first; the round
 // after that comes back to the first set. The second set is answered from its own key.
 async function secondSet(theme,width){
  const {context,page}=await open(theme,width),where=`${theme} ${width} second set`,H=page.locator('#books-practice'),act=n=>H.locator(`[data-bp="${n}"]`).click(),over=page.locator('dialog.q-over');
  await page.goto(url);await page.locator('[data-action="open"][data-index="0"]').first().click();
  const lesson=page.locator('#answer-form'),l=C.LESSONS[0];assert((await lesson.innerText()).includes(l.predict.prompt));await lesson.locator('input[value="unsure"]').check();await lesson.locator('button[type="submit"]').click();
  await page.locator('#app [data-q-over]').click();assert.match(await over.innerText(),/That question and the two at the end will be new ones/);await tidy(page,where+' dialog','dialog.q-over');await over.locator('[data-q-clear]').click();
  assert((await lesson.innerText()).includes(l.again.predict.prompt),where);assert.equal(await lesson.locator('input:checked').count(),0);await page.reload();await page.locator('[data-action="open"][data-index="0"]').first().click();assert((await lesson.innerText()).includes(l.again.predict.prompt),'the second set is still there after a reload');
  // One answer in the first set of each part, then over to the second.
  const say=async(m,part)=>{if(part==='sort')await H.locator(`[name="bp-choice"][value="${m.answer}"]`).check();else{await H.locator(`[name="bp-what"][value="${m.what}"]`).check();await H.locator(`[name="bp-income"][value="${B.incomeAnswer(m)}"]`).check();}await act('check');};
  for(const part of['sort','mistakes']){
   await H.locator(`[data-bp-part="${part}"]`).click();await act('start-'+part);assert.equal(await H.locator('#bp-prompt').innerText(),ONE[part][0].text);await say(ONE[part][0],part);await act('next');
   await H.locator('[data-q-over]').click();assert.match(await over.innerText(),/The questions are new ones, about another shop, Cedar Row Instrument Repair\./);await over.locator('[data-q-clear]').click();
   for(const m of TWO[part]){assert.equal(await H.locator('#bp-prompt').innerText(),m.text);await say(m,part);await H.locator('[data-q-answer]').click();assert.match(await H.locator('.q-answer').innerText(),/^Right\./,m.id);if(m===TWO[part].at(-1))await tidy(page,where+' '+part,'#books-practice');await act('next');}
   const end=await H.locator('.quick-result').innerText();assert.match(end,new RegExp(`${TWO[part].length} of ${TWO[part].length} right`));assert.match(end,/goes back to the questions about Pebble Lane Bike Repair/);await act('start-'+part);assert.equal(await H.locator('#bp-prompt').innerText(),ONE[part][0].text);}
  // The second month, with debit and credit.
  await H.locator('[data-bp-part="books"]').click();await act('start-books');
  const enter=async(x,sides)=>{const e=x.entry.lines;await H.locator(`[name="bp-equity"][value="${B.equityMove(x)}"]`).check();for(const n of[0,1]){await H.locator(`[name="bp-account-${n}"]`).selectOption(e[n].account);await H.locator(`[name="bp-direction-${n}"]`).selectOption(A.directionFor(e[n].account,e[n].side));if(sides)await H.locator(`[name="bp-side-${n}"]`).selectOption(e[n].side);}if(x.ask)await H.locator('[name="bp-amount"]').fill(String(B.amountOf(x)));await act('check');assert.match(await H.locator('[data-bp-feedback]').innerText(),/^Posted\./,x.id);};
  await enter(ONE.books[0],false);await H.locator('[data-q-over]').click();assert.match(await over.innerText(),/on June 1\. They are the books of another shop, Cedar Row Instrument Repair, with new events\./);await over.locator('[data-q-clear]').click();
  for(const x of TWO.books){assert.equal(await H.locator('#bp-prompt').innerText(),x.text);await enter(x,false);await act('next');}
  assert.match(await H.locator('.quick-result').innerText(),/made \$1,126 in June, and its everyday work brought in \$1,410 of cash/);await tidy(page,where+' statements','#books-practice');
  // Part 4 takes the month that has just been finished, and goes to the other one after that.
  await act('go-read');await act('start-read');for(const x of TWO.read){assert.equal(await H.locator('#bp-prompt').innerText(),x.text);if(x.options)await H.locator(`[name="bp-answer"][value="${x.answer}"]`).check();else await H.locator('[name="bp-answer"]').fill(String(x.within===0?x.value:Math.round(x.value*10)/10));await act('check');await act('next');}
  assert.match(await H.locator('.quick-result').innerText(),/9 of 9 right/);await H.locator('[data-q-go="8"]').click();assert.match(await H.locator('[data-bp-form]').innerText(),/^9 of 9/);await H.locator('[data-q-over]').click();assert.match(await over.innerText(),/another shop, Pebble Lane Bike Repair/);await over.locator('[data-q-clear]').click();assert.equal(await H.locator('#bp-prompt').innerText(),ONE.read[0].text);
  // Part 5 begins with the first shop, and clearing it goes to the second one, with more lines to find.
  await H.locator('[data-bp-part="cash"]').click();await act('start-cash');await H.locator('[name="bp-answer"][value="s5"]').check();await act('check');await H.locator('[data-q-over]').click();assert.match(await over.innerText(),/another shop, Cedar Row Instrument Repair/);await over.locator('[data-q-clear]').click();assert.equal(await H.locator('[name="bp-answer"]:checked').count(),0);
  for(const x of TWO.cash){assert.equal(await H.locator('#bp-prompt').innerText(),x.text);if(x.marks)for(const id of B.alone(x.marks))await H.locator(`[name="bp-answer"][value="${id}"]`).check();else if(x.options)await H.locator(`[name="bp-answer"][value="${x.answer}"]`).check();else await H.locator('[name="bp-answer"]').fill(String(x.value));await act('check');await act('next');}
  assert.match(await H.locator('.quick-result').innerText(),/9 of 9 right/);
  const saved=await page.evaluate(k=>JSON.parse(localStorage.getItem(k)),B.SCHEMA);assert(B.hydrate(saved));assert.deepEqual(['sort','books','mistakes','read','cash'].map(p=>saved[p].map(r=>r.set)),[[1,2,1],[1,2],[1,2,1],[2,1],[1,2]]);
  await context.close();
 }
 // The three field projects: opened from the course page, answered, looked up, gone back to, reloaded and reported.
 async function projects(theme,width){
  const {context,page}=await open(theme,width),where=`${theme} ${width} projects`;await page.goto(url);
  const [work]=await Promise.all([context.waitForEvent('page'),page.locator('.subject-home-nav a[href*="projects/?module=accounting"]').click()]);
  work.setDefaultTimeout(10000);work.on('pageerror',e=>errors.push(where+': '+e.message));await work.locator('[data-f-action="resume"]').waitFor();
  const tasks=await work.evaluate(()=>{const M=QuidenceProjectBank.MODULES.accounting;return M.tasks.map(t=>({id:t.id,title:t.title,solution:t.solution,facts:t.prompt.split('\n').length-1,headings:t.table.rows.filter(r=>r.length===1).length,fields:t.fields.map(f=>({id:f.id,kind:f.kind,answer:f.answer}))}));});
  assert.equal(tasks.length,3);assert.equal(await work.locator('a[href*="diagnostics/"]').count(),0,where+': a link to a check that does not exist');await tidy(work,where+' overview','main');
  await work.locator('[data-f-action="resume"]').click();const check=()=>work.locator('form[data-f-answer] button[type="submit"], [data-q-check]').first().click();
  for(const [i,t]of tasks.entries()){
   assert.equal(await work.locator('#f-heading').innerText(),t.title);assert.equal(await work.locator('.f-facts li').count(),t.facts,where+' '+t.id);assert.equal(await work.locator('.f-table-wrap th[colspan]').count(),t.headings);
   // The numbers of the list stay inside the page.
   assert(await work.locator('.f-facts').evaluate(e=>e.getBoundingClientRect().left+parseFloat(getComputedStyle(e).paddingLeft)>16));
   for(const f of t.fields)await work.locator(`[data-f-field="${f.id}"]`).fill(f.kind==='number'?String(f.answer).replace('-','−'):'My reason for '+f.id);
   await work.locator('[data-f-explanation]').fill('A second way gives the same number.');await tidy(work,where+' '+t.id,'main');await check();
   const ask=work.locator('[data-q-answer]');await ask.waitFor();if(i===0){await ask.click();await work.getByText(t.solution.slice(0,60)).waitFor();}
   await check();}
  await work.locator('h1#f-heading').waitFor();assert.match(await work.locator('main').innerText(),/29 answer components matched · 0 need another check/);await tidy(work,where+' report','main');
  const before=await work.evaluate(()=>localStorage.getItem('cluevera_project_portfolio_v1'));await work.reload();await work.locator('#f-heading').waitFor();assert.equal(await work.evaluate(()=>localStorage.getItem('cluevera_project_portfolio_v1')),before,where+': reloading changed the saved work');assert.match(await work.locator('main').innerText(),/My reason for/);
  await context.close();
 }
 async function twoTabs(){
  const {context,page}=await open('studio',1280);await page.goto(url);const other=await context.newPage();await other.goto(url);
  await page.locator('#books-practice [data-bp="start-sort"]').click();const kept=await page.evaluate(k=>localStorage.getItem(k),B.SCHEMA);assert(kept);
  await other.locator('#books-practice [data-bp="start-sort"]').click();assert.match(await other.locator('#books-practice .quick-error').innerText(),/changed in another tab/);assert.equal(await other.evaluate(k=>localStorage.getItem(k),B.SCHEMA),kept);await context.close();
  // A record that cannot be read is left as it is.
  const broken=await browser.newContext(),p=await broken.newPage();await p.addInitScript(k=>localStorage.setItem(k,'{broken'),B.SCHEMA);await p.goto(url);await p.locator('#books-practice [data-bp="start-sort"]').click();assert.equal(await p.evaluate(k=>localStorage.getItem(k),B.SCHEMA),'{broken');await broken.close();
 }
 try{
  const jobs=[()=>lessons('classic',1280),()=>lessons('atlas',320),()=>practice('studio',1280,'sides'),()=>practice('paper',320,'effects'),()=>practice('classic',375,'sides'),()=>secondSet('atlas',1280),()=>secondSet('studio',375),()=>examples('studio',1280,'sides'),()=>examples('paper',320,'effects'),()=>examples('atlas',375,'sides'),()=>examples('classic',320,'sides'),()=>earlierChoices('studio',320),()=>laterLessons('studio',1280),()=>laterLessons('paper',320),()=>projects('studio',1280),()=>projects('paper',320),()=>projects('atlas',375),()=>projects('classic',320),twoTabs];
  // Two at a time.
  await Promise.all([0,1].map(async()=>{while(jobs.length)await jobs.shift()();}));
  assert.deepEqual(errors,[]);console.log(JSON.stringify({accounting:'passed',lessons:2,practice:3,secondSet:2,examples:4,earlierChoices:1,laterLessons:2,projects:4}));
 }finally{await browser.close();server.close();}
})().catch(e=>{console.error(e);process.exit(1);});
