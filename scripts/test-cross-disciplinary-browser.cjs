'use strict';
// Cross-disciplinary projects in a browser: steps, proofs, answer checks, every lab, saved work, exports and
// phone layouts. Animations run with reduced motion, so each one jumps to its end. The site is English only:
// an old language preference or address parameter changes nothing, and the learner's own words (here partly
// in another language) are kept and exported exactly as written.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {pageProblems}=require('./accessibility-audit.cjs');
const data=require('../cross-disciplinary/data.json'),C=require('../courses/number-theory/core.js'),source=require('../content/cross-disciplinary/projects.cjs');
const KEY='quidence:cross-disciplinary:v1',RAW='Mi razonamiento original / my own proof\n  <img src=x onerror=alert(1)> & spaces.';
const LOCALE='quidence_ui_locale_v1',NOTE='Write your responses in English. Work you saved earlier stays exactly as you wrote it.';
const normalize=s=>String(s).replace(/\s+/g,' ').trim();
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 const origin='http://127.0.0.1:'+server.address().port,errors=[],failed=[];
 const result={projects:data.length,steps:0,labs:0,layouts:0,languages:['en'],errors,failedRequests:failed};
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push([r.status(),r.url()]);});
  await page.goto(origin+'/cross-disciplinary/?lang=en');await page.locator('#app').waitFor({state:'visible'});
  const p=data[0],step=async i=>{await page.locator(`[data-step="${i}"]`).click();};
  // Every step names the courses it draws on and links them.
  for(let i=0;i<p.steps.length;i++){
   await step(i);assert.equal(await page.locator('#work h3').first().textContent(),p.steps[i].title);
   assert.deepEqual(await page.locator('#work .x-chip').evaluateAll(as=>as.map(a=>new URL(a.href).pathname)),p.steps[i].connects.map(id=>'/courses/'+id+'/'));
   await page.locator('#proof').evaluate(e=>e.open=true);assert((await page.locator('.proof-content').textContent()).includes(p.steps[i].proof.split('\n')[0]));
   assert.equal(await page.locator('[data-field]').count(),p.steps[i].fields.reduce((n,f)=>n+(f.type==='choice'?f.options.length:1),0));result.steps++;
  }
  // Labs show a result only after the learner acts, so they do not answer a step in advance.
  const labText=async i=>{await step(i);return page.locator('#lab').textContent();};
  assert.match(await labText(0),/No cuts yet/);assert.match(await labText(1),/No cuts yet/);assert.match(await labText(3),/No cuts yet/);
  const trap=await labText(4);assert.doesNotMatch(trap,/\b(26|42)\b/);
  await page.locator('[data-lab="view-ball"]').click();assert.doesNotMatch(await page.locator('#lab').textContent(),/\b15 of the 16\b|No piece/);
  // Each lab reaches the counts that the project proves.
  const idle=()=>page.locator('#lab:not(.x-busy)').waitFor();
  const run=async(i,actions)=>{await step(i);for(const a of actions)await page.locator(`#lab [data-lab="${a}"]`).click();await idle();assert.deepEqual(await pageProblems(page),[],'accessibility after the lab controls at step '+i);result.labs++;return normalize(await page.locator('#lab-status').textContent());};
  assert.equal(await run(0,['stick-next','stick-next','stick-next']),'Cut 3 landed inside one piece and split it in two: 4 pieces.');
  assert.match(await run(0,['stick-repeat']),/still 4 pieces/);
  assert.equal(await run(1,['pizza-next','pizza-next','pizza-next','pizza-next']),'Cut 4 crossed 3 earlier cuts, so it has 4 segments and added 4 pieces: 11 in all.');
  assert.equal(await page.locator('#lab svg text.x-badge-text').count(),4);
  assert.match(await run(1,['view-point','pizza-next','pizza-next','pizza-next']),/6 in all/);
  assert.match(await run(2,['stairs-pair']),/4 by 5 rectangle.*: 10\./);
  await page.locator('#lab [data-lab="stairs-n"]').evaluate(e=>{e.value=10;e.dispatchEvent(new Event('input',{bubbles:true}));});assert.match(await page.locator('#lab .x-readouts').textContent(),/56/);
  assert.match(await run(2,['view-crossings','cross-next','cross-next']),/1 \+ 5 \+ 10 = 16 pieces/);
  assert.equal(await run(3,['ball-next','ball-next','ball-next','ball-next']),'Cut 4: its face shows 3 lines, which make 7 pieces of the face, so the cut added 7 pieces: 15 in all.');
  await page.locator('#lab [data-lab="ball-turn"]').evaluate(e=>{e.value=40;e.dispatchEvent(new Event('input',{bubbles:true}));});assert.equal(await page.locator('#lab .x-range output').textContent(),'40°');
  assert.match(await run(3,['ball-next']),/11 pieces: 26 in all/);
  assert.match(await run(4,['view-chart','chart-grow']),/with 6 cuts it has 42, 22 fewer than 64/);
  assert.match(await run(4,['view-pizza','pizza-visit']),/no piece has it/);
  assert.equal(await page.locator('#lab .x-address-cell.missing').count(),1);
  assert.match(await run(4,['view-ball','ball-visit']),/^15 of the 16 addresses have a piece\./);
  assert.equal(await page.locator('#lab .x-address-cell.missing').count(),1);
  assert.match(await run(4,['view-stack','stack-next','stack-next','stack-next','stack-next']),/16 pieces/);
  await run(5,['table-build']);await idle();assert.deepEqual(await page.locator('#lab .x-diff-row').last().locator('.x-diff-cell').allTextContents(),['1','1','1','1','1']);
  assert.match(await run(5,['view-pascal','pascal-play']),/Row 4: the first 4 numbers add up to 15\./);
  // Project 2: chords of a circle and cuts in four dimensions.
  const p2=data[1],project=async id=>{await page.locator(`[data-project="${id}"]`).click();await page.locator('#project-head h2').waitFor();};
  await project('cross-p02');
  for(let i=0;i<p2.steps.length;i++){
   await step(i);assert.equal(await page.locator('#work h3').first().textContent(),p2.steps[i].title);
   assert.deepEqual(await page.locator('#work .x-chip').evaluateAll(as=>as.map(a=>new URL(a.href).pathname)),p2.steps[i].connects.map(id=>'/courses/'+id+'/'));
   await page.locator('#proof').evaluate(e=>e.open=true);assert((await page.locator('.proof-content').textContent()).includes(p2.steps[i].proof.split('\n')[0]));
   assert.equal(await page.locator('[data-field]').count(),p2.steps[i].fields.reduce((n,f)=>n+(f.type==='choice'?f.options.length:1),0));result.steps++;
  }
  assert.match(await labText(0),/One point and no chords/);assert.doesNotMatch(await labText(3),/\b(31|57)\b/);
  assert.equal(await run(0,['circle-next','circle-next','circle-next','circle-next','circle-next']),'Point 6 added 5 chords, which added 15 regions: 31 in all.');
  assert.equal(await run(0,['circle-next']),'Point 7 added 6 chords, which added 26 regions: 57 in all.');
  assert.match(await run(0,['view-hexagon','circle-next','circle-next','circle-next','circle-next','circle-next']),/only 30 regions/);
  assert.equal(await page.locator('#lab svg circle[r="11"]').count(),1,'the hexagon marks where three chords meet');
  await step(1);await page.locator('#lab [data-lab="chord-n"]').evaluate(e=>{e.value=6;e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await run(1,['chord-next','chord-next']),/^1 \+ 2 \+ 0 = 3 regions so far\.$/);
  // While a chord is drawn, the lab still shows a picture, not its raw parts.
  await page.locator('#lab [data-lab="chord-next"]').click();assert.equal(await page.locator('#lab .x-art > svg').count(),1);await idle();
  assert.equal(await run(1,['chord-all']),'1 + 15 + 15 = 31 regions so far.');
  assert.match(await run(2,['pairs-play']),/Only 1 of the 3 pairings has chords that cross\./);
  assert.match(await run(2,['view-map','map-play']),/^Crossing 15 of 15: points \d, \d, \d, \d\.$/);
  await run(3,['table-fill']);assert.deepEqual([await page.locator('#dm-4-5').textContent(),await page.locator('#dm-4-6').textContent()],['31','57']);
  await step(4);await page.locator('#lab [data-lab="pair-n"]').evaluate(e=>{e.value=7;e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await run(4,['pair-play']),/R\(7\) = 57, not 64\./);
  await run(5,['diff-build']);assert.deepEqual(await page.locator('#lab .x-diff-row').last().locator('.x-diff-cell').allTextContents(),['1','1','1','1','1']);
  // Project 3: first digits and Benford's law.
  const p3=data[2];await project('cross-p03');
  for(let i=0;i<p3.steps.length;i++){
   await step(i);assert.equal(await page.locator('#work h3').first().textContent(),p3.steps[i].title);
   assert.deepEqual(await page.locator('#work .x-chip').evaluateAll(as=>as.map(a=>a.dataset.course)),p3.steps[i].connects);
   await page.locator('#proof').evaluate(e=>e.open=true);assert((await page.locator('.proof-content').textContent()).includes(p3.steps[i].proof.split('\n')[0]));
   assert.equal(await page.locator('[data-field]').count(),p3.steps[i].fields.reduce((n,f)=>n+(f.type==='choice'?f.options.length:1),0));result.steps++;
  }
  // The labs start empty or on other data, so the step's counts come from the learner's own presses.
  assert.match(await labText(0),/Add the first power of 2/);assert.doesNotMatch(await labText(3),/\b53\b/);assert.doesNotMatch(await labText(5),/0\.22|401/);
  assert.equal(await run(0,['pow-ten','pow-ten','pow-ten','pow-ten','pow-one','pow-one','pow-one','pow-one','pow-one','pow-one']),'The newest power starts with 7. Powers counted: 46.');
  assert.match(await page.locator('#lab .lab-equation').textContent(),/2⁴⁶ = 70,368,744,177,664/);
  await run(0,['pow-ten','pow-ten','pow-ten','pow-ten','pow-ten','pow-one','pow-one','pow-one','pow-one']);
  assert.deepEqual(await page.locator('#lab .x-readouts dd').allTextContents(),['100','30','5']);
  assert.deepEqual(await page.locator('#lab svg text[text-anchor="middle"]:not([font-weight])').allTextContents(),['30','17','13','10','7','7','6','5','5'],'step 6 can use the nine counts');assert(await page.locator('#lab [data-lab="pow-one"]').isDisabled());
  assert.equal(await run(1,Array(10).fill('ruler-double')),'The first digit of the number is 1.');assert.equal(normalize(await page.locator('#lab .lab-equation').textContent()),'1,024 = 1.024 × 10³');
  assert.match(await run(2,['shares-compare']),/Red marks show the shares among 2¹ to 2¹⁰⁰⁰\./);assert.equal(await page.locator('#lab svg circle').count(),9);
  assert.equal(await run(3,['wheel-ten','wheel-ten','wheel-ten','wheel-ten','wheel-ten','wheel-one','wheel-one','wheel-one']),'The newest power lands in the arc for 9. Points so far: 53.');
  assert.equal(await run(3,['view-ten','wheel-one','wheel-one','wheel-one']),'Every power so far lands on the same point, in the arc for 1. Points so far: 3.');
  assert.equal(await run(4,['units-two']),'Every number is multiplied by 2. Powers of 2 starting with 1: 301 of 1000. Whole numbers starting with 1: 555 of 999.');
  assert.match(await run(5,['view-heights']),/^χ² is about 116\.1, above 15\.51: if these numbers were a random sample from Benford’s law, .* rejects the law at the 5% level\.$/);
  assert.equal(await run(5,['view-threes']),'χ² is about 1.02, below 15.51: at the 5% level, no evidence against Benford’s law. Passing the test does not prove that the data follow it.');
  // Decimal answers are accepted when rounded correctly to the stated places.
  await step(1);await page.locator('#f-width1').fill('0.301');await page.locator('#f-width9').fill('0.05');await page.locator('#check').click();
  assert.match(await page.locator('#feedback-width1').textContent(),/Accepted|Correct/);assert.match(await page.locator('#feedback-width9').textContent(),/Try again/);
  await project('cross-p01');
  // Keyboard focus stays on the control that was used, even though the lab is redrawn.
  await step(0);await page.locator('#lab [data-lab="stick-reset"]').click().catch(()=>{});await page.locator('#lab [data-lab="stick-next"]').focus();await page.keyboard.press('Enter');await idle();
  assert.equal(await page.evaluate(()=>document.activeElement?.dataset.lab),'stick-next');
  // The status line is one lasting live region; a redraw changes its text, not the element.
  const status=await page.locator('#lab-status').elementHandle();await page.keyboard.press('Enter');await idle();assert(await status.evaluate(e=>e.isConnected));
  // Checked answers and saved explanations.
  await step(0);await page.locator('#f-stick3').fill('4');await page.locator('#f-stick10').fill('11');await page.locator('#check').click();assert.match(await page.locator('#feedback-stick3').textContent(),/Correct/);
  await page.locator('#f-stick3').fill('5');await page.locator('#check').click();assert.match(await page.locator('#feedback-stick3').textContent(),/Try again/);
  await step(3);await page.locator('#f-face').fill(RAW);await page.locator('#check').click();assert.match(await page.locator('#feedback-face').textContent(),/saved for review/);
  const before=await page.evaluate(k=>localStorage.getItem(k),KEY);
  // A language saved by an earlier version, or a lang address parameter, opens the page in English with no
  // language control, showing the learner's words; the saved record and the saved preference stay unchanged.
  // It opens in a separate browser profile holding the same record, so this page and its labs carry on as they are.
  await page.evaluate(k=>localStorage.setItem(k,'es'),LOCALE);
  const oldContext=await browser.newContext({viewport:{width:1440,height:900},reducedMotion:'reduce',storageState:{cookies:[],origins:[{origin,localStorage:[{name:KEY,value:before},{name:LOCALE,value:'es'}]}]}});
  const old=await oldContext.newPage();old.on('pageerror',e=>errors.push(e.message));old.on('response',r=>{if(r.status()>=400)failed.push([r.status(),r.url()]);});
  await old.goto(origin+'/cross-disciplinary/?lang=es');await old.locator('#app').waitFor({state:'visible'});
  assert.equal(await old.locator('html').getAttribute('lang'),'en');assert.equal(await old.evaluate(()=>QuidenceI18n.locale),'en');
  assert.equal(await old.locator('#quidence-language,#language,[data-language-host]').count(),0);
  assert.equal(await old.locator('.content-language-note').textContent(),NOTE);assert.match(await old.locator('#check').textContent(),/Check/);
  assert.equal(await old.locator('#project-head h2').textContent(),p.title);assert.equal(await old.locator('#work h3').first().textContent(),p.steps[3].title);
  assert.equal(await old.locator('#f-face').inputValue(),RAW);assert.equal(await old.evaluate(k=>localStorage.getItem(k),KEY),before);
  assert.equal(await old.evaluate(k=>localStorage.getItem(k),LOCALE),'es');await oldContext.close();
  assert.equal(await page.locator('#f-face').inputValue(),RAW);assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),before);
  // Each authored English source is what the page shows, at desktop and phone widths. On a phone the lab sits inside
  // the step with its own h3 title, so the step's title is the other h3.
  for(const width of [1440,375]){await page.setViewportSize({width,height:900});for(let i=0;i<p.steps.length;i++){
   const authored=source[0].steps[i];await step(i);await page.locator('#proof').evaluate(e=>e.open=true);
   assert.equal(await page.locator('#project-head h2').textContent(),normalize(source[0].title.en));
   assert.equal(await page.locator('#work h3:not(#lab-title)').textContent(),normalize(authored.title.en));
   assert.deepEqual((await page.locator('.proof-content > p:not(.proof-label)').allTextContents()).map(normalize),authored.proof.map(x=>normalize(x.en)));
   for(const f of p.steps[i].fields)if(f.options)assert.deepEqual(await page.locator(`input[data-field="${f.id}"]`).evaluateAll(es=>es.map(e=>e.value)),C.orderedOptions(f,p.id+':'+i+':'+f.id).map(o=>o.value));
   // On a phone the lab sits inside the step, after the question that refers to it.
   assert.equal(await page.locator('#lab-slot #lab-card').count(),width<=1000?1:0);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow at step '+i+' and '+width);
   // The shared accessibility checks (scripts/accessibility-audit.cjs) with the proof open: text and lab label contrast,
   // keyboard access to scrolling parts, names, heading order and table headers.
   assert.deepEqual(await pageProblems(page),[],'accessibility at project 1 step '+i+' and '+width);
  }}
  await page.setViewportSize({width:1440,height:900});
  // Every lab control runs without a page error.
  for(const [i,actions]of [[0,['stick-reset','stick-next','stick-next','stick-repeat']],[1,['view-general','pizza-next','pizza-next','pizza-next','pizza-replay','view-point','pizza-next','pizza-next','pizza-next','pizza-reset']],
   [2,['view-stairs','stairs-pair','stairs-pair','view-crossings','cross-reset','cross-next']],[3,['ball-reset','ball-next','ball-next','ball-next','ball-replay','ball-reset']],
   [4,['view-chart','chart-grow','view-pizza','pizza-visit','view-ball','ball-visit','view-stack','stack-reset','stack-next']],[5,['view-table','table-build','table-all','view-pascal','dim-1','dim-2','dim-3','pascal-play']]]){
   await step(i);for(const a of actions)await page.locator(`#lab [data-lab="${a}"]`).click();
  }
  await page.locator('#lab [data-lab="pascal-n"]').evaluate(e=>{e.value=6;e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(await page.locator('#lab-status').textContent(),/^Row 6: the first 4 numbers add up to 42\.$/);
  // Project 2: authored English text and every lab control.
  await project('cross-p02');
  for(const width of [1440,375]){await page.setViewportSize({width,height:900});for(let i=0;i<p2.steps.length;i++){
   const authored=source[1].steps[i];await step(i);await page.locator('#proof').evaluate(e=>e.open=true);
   assert.equal(await page.locator('#project-head h2').textContent(),normalize(source[1].title.en));
   assert.equal(await page.locator('#work h3:not(#lab-title)').textContent(),normalize(authored.title.en));
   assert.deepEqual((await page.locator('.proof-content > p:not(.proof-label)').allTextContents()).map(normalize),authored.proof.map(x=>normalize(x.en)));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow at project 2 step '+i+' and '+width);assert.deepEqual(await pageProblems(page),[],'accessibility at project 2 step '+i+' and '+width);
  }}
  await page.setViewportSize({width:1440,height:900});
  for(const [i,actions]of [[0,['view-general','circle-next','circle-next','circle-next','circle-reset','view-hexagon','circle-next']],[1,['chord-reset','chord-next','chord-next','chord-all']],
   [2,['view-pairs','pairs-play','pairs-new','view-map','map-reset','map-next','map-play']],[3,['table-reset','table-next','table-fill']],[4,['pair-play']],[5,['diff-build','diff-all']]]){
   await step(i);for(const a of actions)await page.locator(`#lab [data-lab="${a}"]`).click();await idle();assert.deepEqual(await pageProblems(page),[],'accessibility after the lab controls at step '+i);
  }
  await step(4);await page.locator('#lab [data-lab="pair-n"]').evaluate(e=>{e.value=8;e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(await page.locator('#lab-status').textContent(),'Points: 8. Row 7 has 8 numbers and the sum uses only the first five, so R(8) = 99, not 128.');
  // Project 3: authored English text and every lab control.
  await project('cross-p03');
  for(const width of [1440,375]){await page.setViewportSize({width,height:900});for(let i=0;i<p3.steps.length;i++){
   const authored=source[2].steps[i];await step(i);await page.locator('#proof').evaluate(e=>e.open=true);
   assert.equal(await page.locator('#project-head h2').textContent(),normalize(source[2].title.en));
   assert.equal(await page.locator('#work h3:not(#lab-title)').textContent(),normalize(authored.title.en));
   assert.deepEqual((await page.locator('.proof-content > p:not(.proof-label)').allTextContents()).map(normalize),authored.proof.map(x=>normalize(x.en)));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow at project 3 step '+i+' and '+width);assert.deepEqual(await pageProblems(page),[],'accessibility at project 3 step '+i+' and '+width);
  }}
  await page.setViewportSize({width:1440,height:900});
  for(const [i,actions]of [[0,['pow-reset','pow-one','pow-ten']],[1,['ruler-reset','ruler-double','view-plain','view-log']],[2,['view-bars','shares-compare','view-line','shares-compare']],
   [3,['view-two','wheel-one','wheel-ten','view-ten','wheel-one','wheel-reset']],[4,['units-reset','units-two','units-three','units-reset']],[5,['view-threes','view-fib','view-heights']]]){
   await step(i);for(const a of actions)await page.locator(`#lab [data-lab="${a}"]`).click();await idle();assert.deepEqual(await pageProblems(page),[],'accessibility after the lab controls at step '+i);
  }
  await step(4);await page.locator('#lab [data-lab="units-two"]').click();
  assert.equal(await page.locator('#lab-status').textContent(),'Every number is multiplied by 2. Powers of 2 starting with 1: 301 of 1000. Whole numbers starting with 1: 555 of 999.');
  // Project 4: Li Ye's round city. Authored English text at two widths, and labs that start on a 5-12-13 triangle.
  const p4=data[3];await project('cross-p04');
  for(const width of [1440,375]){await page.setViewportSize({width,height:900});for(let i=0;i<p4.steps.length;i++){
   const authored=source[3].steps[i];await step(i);await page.locator('#proof').evaluate(e=>e.open=true);
   assert.equal(await page.locator('#project-head h2').textContent(),normalize(source[3].title.en));
   assert.equal(await page.locator('#work h3:not(#lab-title)').textContent(),normalize(authored.title.en));
   assert.deepEqual(await page.locator('#work .x-chip').evaluateAll(as=>as.map(a=>a.dataset.course)),p4.steps[i].connects);
   assert.deepEqual((await page.locator('.proof-content > p:not(.proof-label)').allTextContents()).map(normalize),authored.proof.map(x=>normalize(x.en)));
   assert.equal(await page.locator('[data-field]').count(),p4.steps[i].fields.reduce((n,f)=>n+(f.type==='choice'?f.options.length:1),0));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=1,'overflow at project 4 step '+i+' and '+width);assert.deepEqual(await pageProblems(page),[],'accessibility at project 4 step '+i+' and '+width);
   if(width===1440)result.steps++;
  }}
  await page.setViewportSize({width:1440,height:900});
  for(let i=0;i<6;i++)assert.doesNotMatch(await labText(i),/\b(320|600|680|256|480|544|192|360|408|72|135|153)\b/,'lab '+(i+1)+' starts on other data');
  for(let i=0;i<5;i++)assert.doesNotMatch(await labText(i),/\b240\b/,'lab '+(i+1)+' does not announce the answer');
  assert.match(await labText(0),/Join the centre to the corners/);assert.doesNotMatch(await labText(0),/make up the triangle/);
  assert.equal(await run(0,['dy-join']),'The pieces on the east leg (12), the south leg (22.5) and the hypotenuse (25.5) make up the triangle, whose area is ab/2 = 60.');
  await page.locator('#lab [data-lab="dy-a"]').evaluate(e=>{e.value='5';e.dispatchEvent(new Event('input',{bubbles:true}));});await page.locator('#lab [data-lab="dy-b"]').evaluate(e=>{e.value='12';e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.deepEqual(await page.locator('#lab .x-readouts dd').allTextContents(),['5, 12','13','2','4']);
  assert.equal(await run(1,['view-corner','dy-join']),'The piece on the hypotenuse (30) makes up the triangle, whose area is ab/2 = 30.');
  assert.match(await run(2,['view-acrossEast','dy-join']),/^The pieces on the south leg \(.+\) and the hypotenuse \(.+\), minus the piece on the east leg \(.+\), which lies outside the triangle, make up the triangle, whose area is ab\/2 = 30\.$/);
  await step(3);await page.locator('#lab [data-lab="dy-t"]').evaluate(e=>{e.value='7.5';e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.match(normalize(await page.locator('#lab-status').textContent()),/^The two distances agree: a circle of radius 7\.\d+ centred here touches both lines\.$/);assert.equal(await page.locator('#lab svg circle').count(),2);
  await page.locator('#lab [data-lab="view-x"]').click();assert.match(normalize(await page.locator('#lab-status').textContent()),/^The distances differ by/);
  // The map draws each problem around one city: problems 1 and 7 continue along one line, problem 5 along another.
  assert.equal(await run(4,[]),'Choose a problem to draw its walks on the map of the city.');
  const sightOf=async n=>{await page.locator(`#lab [data-lab="dy-p${n}"]`).click();return page.locator('#dy-sight').evaluate(e=>['x1','y1','x2','y2'].map(k=>Math.round(Number(e.getAttribute(k)))));};
  const s1=await sightOf(1),s7=await sightOf(7),s5=await sightOf(5);assert.notDeepEqual(s5,s1);
  const along=(L,M)=>Math.abs((L[2]-L[0])*(M[1]-L[1])-(L[3]-L[1])*(M[0]-L[0]))/Math.hypot(L[2]-L[0],L[3]-L[1])<2&&Math.abs((L[2]-L[0])*(M[3]-L[1])-(L[3]-L[1])*(M[2]-L[0]))/Math.hypot(L[2]-L[0],L[3]-L[1])<2;assert.ok(along(s1,s7),'problems 1 and 7 share a line of sight');
  assert.equal(normalize(await page.locator('#lab-status').textContent()),'Problem 5: from the north-west corner, 180 east, 360 south. The dashed line continues its line of sight across the map.');
  await page.locator('#lab [data-lab="view-scale"]').click();await page.locator('#lab [data-lab="dy-rule"]').selectOption('acrossHypotenuse');await page.locator('#lab [data-lab="dy-k"]').evaluate(e=>{e.value='6';e.dispatchEvent(new Event('input',{bubbles:true}));});
  assert.equal(normalize(await page.locator('#lab-status').textContent()),'This circle has exactly the city’s diameter, 240.');
  assert.equal(await run(5,['dy-lift']),'What is left is the four triangles, each of area ab/2 = 30.');
  for(const [i,actions]of [[0,['dy-clear','dy-join']],[1,['view-eastLeg','dy-join','view-southLeg','dy-join','view-hypotenuse','dy-join','dy-clear']],[2,['view-acrossSouth','dy-join','view-acrossHypotenuse','dy-join','dy-clear']],
   [3,['view-y','dy-start','view-x','dy-start']],[4,['view-map','dy-p2','dy-p8','dy-p10','dy-clear-map','view-scale','dy-k1']],[5,['dy-back','dy-lift','dy-back']]]){
   await step(i);for(const a of actions)await page.locator(`#lab [data-lab="${a}"]`).click();await idle();assert.deepEqual(await pageProblems(page),[],'accessibility after the lab controls at step '+i);assert.doesNotMatch(await page.locator('#lab').innerHTML(),/NaN|Infinity|undefined/,'lab '+(i+1));
  }
  await project('cross-p01');
  await step(3);await page.locator('#session').click();assert((await page.locator('.student-work').allTextContents()).includes(RAW));assert.equal(await page.locator('.student-work img').count(),0);
  const downloadPromise=page.waitForEvent('download');await page.locator('#export').click();const download=await downloadPromise;assert.match(download.suggestedFilename(),/^Quidence-cross-disciplinary-/);
  const text=fs.readFileSync(await download.path(),'utf8');assert(text.includes(RAW));assert(text.includes('Check history'));assert(text.includes('Response status:'));
  await page.locator('#close-modal').click();await page.reload();await page.locator('#app').waitFor({state:'visible'});assert.equal(await page.locator('#f-face').inputValue(),RAW);
  for(const [width,height]of [[1920,1080],[1440,900],[1024,768],[768,1024],[375,812],[320,812]]){
   await page.setViewportSize({width,height});
   assert.equal(await page.locator('#quidence-language,#language,[data-language-host]').count(),0,'no language control at '+width);
   for(const id of ['cross-p04','cross-p03','cross-p02','cross-p01']){await project(id);for(let i=0;i<6;i++){await step(i);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,'horizontal overflow at '+width+' '+id+' step '+i);}}
   result.layouts++;
  }
  // The language saved by an earlier version is still in storage, untouched.
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),LOCALE),'es');
  // Failed saves remain visible; no successful-save claim is shown.
  await page.evaluate(()=>{QuidenceStorage.setItem=()=>{throw Error('quota')};});await step(3);await page.locator('#f-face').fill(RAW+' more');await page.waitForTimeout(250);assert.match(await page.locator('#save-status').textContent(),/Could not save/);
  await context.close();
  // An unreadable saved record is kept as it was.
  const corruptContext=await browser.newContext(),cp=await corruptContext.newPage();await cp.goto(origin+'/cross-disciplinary/');await cp.locator('#app').waitFor({state:'visible'});
  await cp.evaluate(k=>localStorage.setItem(k,'unreadable original'),KEY);await cp.reload();await cp.locator('#app').waitFor({state:'visible'});await cp.locator('#f-stick3').fill('4');await cp.waitForTimeout(250);assert.equal(await cp.evaluate(k=>localStorage.getItem(k),KEY),'unreadable original');
  await corruptContext.close();
  // The homepage section and its card open the project in every appearance.
  for(const theme of ['classic','paper','atlas','studio']){
   const home=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'});await home.addInitScript(t=>{try{localStorage.setItem('quidence_ui_theme_v1',t);}catch{}},theme);
   const hp=await home.newPage();hp.on('pageerror',e=>errors.push(theme+': '+e.message));await hp.goto(origin+'/?view=courses&lang=en');
   const card=hp.locator('.subject-card[data-subject="cross-p01"]');await card.waitFor({state:'visible'});
   assert.equal(new URL(await card.locator('.subject-link').getAttribute('href'),origin+'/').pathname,'/cross-disciplinary/');
   for(const id of ['cross-p02','cross-p03','cross-p04'])assert.equal(new URL(await hp.locator(`.subject-card[data-subject="${id}"] .subject-link`).getAttribute('href'),origin+'/').searchParams.get('project'),id);
   if(theme!=='classic'){await hp.locator('#subject-categories [data-category="cross"]').click();assert.deepEqual(await hp.locator('.subject-card:visible').evaluateAll(cs=>cs.map(c=>c.dataset.subject)),['cross-p01','cross-p02','cross-p03','cross-p04']);}
   await home.close();
  }
  assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);result.result='passed';
  fs.writeFileSync(path.join(__dirname,'../review/cross-disciplinary-browser-20261031.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1});
