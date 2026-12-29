'use strict';
// Algorithms course in a real browser: the three views move together, predictions and every challenge
// record evidence, the suggestion follows it, the page stays in English whatever language an earlier version
// saved or the address asks for, learner words survive a reload and an export exactly as written, and a
// changed or unreadable record is never overwritten.
const assert=require('node:assert/strict'),fs=require('node:fs');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const A=require('../courses/algorithms/core.js'),{pageProblems,unreachableScrollRegions,namedGenericElements,labelsCrossedByLines}=require('./accessibility-audit.cjs');
const LOCALE='quidence_ui_locale_v1',NOTE='Write your answers and explanations in English. Work you saved earlier stays exactly as you wrote it.';
const KEY='quidence:algorithms:v1',RAW='Primero miro el medio / I look at the middle\n  <img src=x onerror=alert(1)> & spaces.';
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 const origin='http://127.0.0.1:'+server.address().port,errors=[],failed=[],result={algorithms:0,steps:0,predictions:0,challenges:0,layouts:0,errors,failedRequests:failed};
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
  const context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}),page=await context.newPage();
  page.on('pageerror',e=>errors.push(e.message));page.on('response',r=>{if(r.status()>=400)failed.push([r.status(),r.url()]);});
  await page.goto(origin+'/courses/algorithms/?lang=en');await page.locator('#app').waitFor({state:'visible'});
  const open=async k=>{await page.locator(`[data-alg="${k}"]`).click();assert.equal(await page.locator(`[data-alg="${k}"]`).getAttribute('aria-pressed'),'true');};

  // Step every algorithm to its end. The flowchart box, the highlighted step and the code line follow the same event.
  for(const k of A.ORDER){await open(k);const g=A.ALGS[k],E=await page.evaluate(k=>{const g=QuidenceAlgorithms.ALGS[k],d=g.defaults;return g.gen(d.list,d.target,()=>0.5,[d.a,d.b],d).map(e=>({node:e.node,line:e.line,ask:!!e.ask,row:!!e.row}));},k);
   let asked=0,rows=0;
   for(let i=0;i<E.length;i++){
    await page.locator('#b-next').click();if(await page.locator('[data-opt]').count()){await page.locator('[data-opt]').first().click();asked++;}
    const e=E[i];assert.equal(await page.locator('#flow .fn.cur').getAttribute('data-node'),e.node,k+' step '+i);
    if(e.line>=0){assert.equal(await page.locator('#steps li.cur .ln').textContent(),String(e.line+1),k+' step line '+i);
     const lines=g.code.python.map[e.line];assert.deepEqual(await page.locator('.code div.cur .n').allTextContents(),lines.map(String),k+' code line '+i);}
    if(e.row)rows++;result.steps++;}
   assert.equal(asked,E.filter(e=>e.ask).length,k+' predictions');result.predictions+=asked;
   assert.equal(await page.locator('#b-next').isDisabled(),true);assert.equal(await page.locator('.tracewrap tbody tr').count(),rows);
   assert.match(await page.locator('.tally').textContent(),new RegExp(`of ${asked} matched`));
   if(g.kind==='list'&&k!=='find-max'){const cells=await page.locator('.arr .cell .v').allTextContents();assert.deepEqual(cells.map(Number),[...g.defaults.list].sort((x,y)=>x-y));}
   result.algorithms++;}

  // Skipping predictions plays straight through, and one step can still be predicted on request.
  await open('bubble-sort');await page.locator('#skip').check();await page.locator('#b-next').click();assert.equal(await page.locator('[data-opt]').count(),0);
  for(let i=0;i<5&&!await page.locator('#b-force').count();i++){await page.locator('#b-next').click();assert.equal(await page.locator('[data-opt]').count(),0);}
  await page.locator('#b-force').click();assert.ok(await page.locator('[data-opt]').count()>=2);await page.locator('#b-skipone').click();
  await page.locator('#skip').uncheck();
  // The guide teaches each line in all three languages.
  for(const lang of ['python','java','matlab']){await page.locator(`[data-lang="${lang}"]`).click();await page.locator('#b-teach').click();
   for(let i=0;i<A.ALGS['bubble-sort'].teach.length;i++){assert.match(await page.locator('.teach .eyebrow').textContent(),new RegExp(`line ${i+1} of`));assert.deepEqual(await page.locator('.code div.new .n').allTextContents(),A.ALGS['bubble-sort'].code[lang].map[i].map(String));
    // The note's quoted code is set in the listing's font, and its backticks never show.
    const note=page.locator('.teach p').nth(2),spans=(A.ALGS['bubble-sort'].teach[i][lang].en.match(/`[^`]*`/g)||[]).map(x=>x.slice(1,-1));
    assert.ok(!(await note.textContent()).includes('`'),lang+' line '+(i+1));assert.deepEqual(await note.locator('code').allTextContents(),spans,lang+' line '+(i+1));
    if(spans.length)assert.equal(await note.locator('code').first().evaluate(e=>getComputedStyle(e).fontFamily),await page.locator('.code').evaluate(e=>getComputedStyle(e).fontFamily));
    if(i<A.ALGS['bubble-sort'].teach.length-1)await page.locator('#t-next').click();}
   await page.locator('#b-teach').click();}
  // Code in a note is not mathematics: the Java midpoint keeps its slash instead of being drawn as a fraction.
  await open('binary-search');await page.locator('[data-lang="java"]').click();await page.locator('#b-teach').click();await page.locator('#t-next').click();await page.locator('#t-next').click();
  assert.deepEqual(await page.locator('.teach p').nth(2).locator('code').allTextContents(),['low + (high - low) / 2']);assert.equal(await page.locator('.teach .q-frac').count(),0);
  await page.locator('#b-teach').click();await open('bubble-sort');
  await page.locator('[data-lang="python"]').click();
  // Invalid input is explained and changes nothing.
  await page.locator('#in-list').fill('3, x, 5');await page.locator('#in-apply').click();assert.match(await page.locator('[role="alert"]').textContent(),/2 to 12 whole numbers/);

  // The challenges start from an empty record, so the suggestions below depend only on them.
  await page.evaluate(k=>localStorage.removeItem(k),KEY);await page.reload();await page.locator('#app').waitFor({state:'visible'});
  // #1: a counterexample, its reason, a tested improvement and the cost; the suggestion moves to #2.
  await open('find-max');await page.locator('#cx-list').fill('-3, -1, -7');await page.locator('#cx-go').click();assert.match(await page.locator('#challenges .result').first().textContent(),/largest number is -1, but starting with best ← 0 returns 0/);
  await page.locator('[data-why="0"]').click();assert.match(await page.locator('#challenges').textContent(),/0 is bigger than every negative number/);
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#challenges').textContent(),/148 comparisons instead of 198/);
  await page.locator('[data-cx="2"]').click();assert.match(await page.locator('#challenges').textContent(),/Yes\. Every item after the first/);
  assert.equal(await page.locator('#challenges .ch.done').count(),3);result.challenges+=3;
  assert.match(await page.locator('#recbox .big').textContent(),/#2 Linear search/);assert.equal(await page.locator('#map .mapnode.rec title').textContent(),'#2 Linear search');
  await page.locator('#idea').fill(RAW);
  // Clearing one algorithm asks first, and keeps the others.
  const work=()=>page.evaluate(k=>JSON.parse(localStorage.getItem(k)),KEY);await page.waitForTimeout(400);const earlier=await work();
  await open('linear-search');const first=await page.locator('#cx-list').inputValue();await page.locator('#cx-list').fill('4, 7, 1, 7');await page.locator('#cx-target').fill('7');await page.locator('#cx-go').click();await page.locator('#b-cond').selectOption('0');await page.locator('#b-test').click();assert.ok((await work()).evidence['linear-search'].built);
  await page.locator('[data-q-over]').click();await page.locator('[data-q-keep]').click();assert.ok((await work()).evidence['linear-search'].built);await page.locator('[data-q-over]').click();await page.locator('[data-q-clear]').click();
  const cleared=await work();assert.equal(cleared.alg,'linear-search');assert.deepEqual(cleared.evidence['linear-search'],{});assert.equal(cleared.log.filter(x=>x.alg==='linear-search').length,0);assert.deepEqual(cleared.evidence['find-max'],earlier.evidence['find-max']);assert.equal(cleared.ideas['find-max'],RAW);assert.equal(cleared.builder.cond,1);assert.equal(await page.locator('[data-q-over]').count(),0);assert.notEqual(first,'4, 7, 1, 7');assert.equal(await page.locator('#cx-list').inputValue(),first,'the boxes are as they were at the start');await open('find-max');assert.equal(await page.locator('#challenges .ch.done').count(),3);
  // #2: a repeated target, then a halving search built from blocks.
  await page.locator('#recbox [data-go="linear-search"]').click();assert.equal(await page.locator('[data-alg="linear-search"]').getAttribute('aria-pressed'),'true');
  await page.locator('#cx-list').fill('4, 7, 1, 7');await page.locator('#cx-target').fill('7');await page.locator('#cx-go').click();await page.locator('[data-why="0"]').click();
  await page.locator('#b-cond').selectOption('0');await page.locator('#b-slot0').selectOption('1');await page.locator('#b-slot1').selectOption('2');await page.locator('#b-slot2').selectOption('3');await page.locator('#b-test').click();
  assert.match(await page.locator('#challenges').textContent(),/Passed 300 of 300 lists/);result.challenges+=2;
  assert.match(await page.locator('#recbox .big').textContent(),/#3 Bubble sort, then #6 Binary search/);
  // #3: the bottleneck is chosen in the flowchart, by keyboard; then early stopping is tested.
  await open('bubble-sort');await page.locator('#bn-go').click();assert.equal(await page.locator('#flow .fn.pick').count(),A.ALGS['bubble-sort'].flow.nodes.length-1);
  await page.locator('#flow .fn.pick[data-node="icheck"]').focus();await page.keyboard.press('Enter');assert.match(await page.locator('#challenges').textContent(),/The inner loop check runs 20 times/);
  await page.locator('#im-early').check();await page.locator('#im-go').click();assert.match(await page.locator('#challenges').textContent(),/nothing on reversed ones/);result.challenges+=2;
  assert.match(await page.locator('#recbox .big').textContent(),/#4 Insertion sort/);
  // #4: a decreasing list, and the busiest box on it.
  await open('insertion-sort');await page.locator('#cx-list').fill('5, 4, 3, 2, 1');await page.locator('#cx-go').click();await page.locator('[data-why="0"]').click();
  await page.locator('#bn-go').click();await page.locator('#flow .fn.pick[data-node="wcheck"]').click();assert.match(await page.locator('#challenges').textContent(),/The while check runs 15 times: once before every shift \(10\)/);result.challenges+=2;
  assert.match(await page.locator('#recbox .big').textContent(),/#5 Euclid/);
  // #5: a bigger pair with fewer steps, and the remainder replacing subtraction.
  await open('euclid');for(const [f,v] of [['a1','13'],['b1','8'],['a2','1000'],['b2','500']])await page.locator('#cx-'+f).fill(v);await page.locator('#cx-go').click();
  assert.match(await page.locator('#challenges').textContent(),/bigger pair \(1000, 500\) needs 1 step, but the smaller pair \(13, 8\) needs 5/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#challenges').textContent(),/Correct on all 200 pairs/);result.challenges+=2;
  assert.match(await page.locator('#recbox .big').textContent(),/#8 Recursion/);assert.equal(await page.locator('#recbox [data-go]').count(),2,'#8 and #1 are open');
  // #6: an unsorted list hides a target, and a change returns the first of repeated items.
  await open('binary-search');await page.locator('#cx-list').fill('3, 9, 1, 7, 5');await page.locator('#cx-target').fill('9');await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/9 is in your list, but binary search returns −1/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Always the first position/);
  assert.match(await page.locator('#recbox .big').textContent(),/#7 Merge sort/);
  await page.locator('#in-list').fill('9, 2, 7');await page.locator('#in-target').fill('2');await page.locator('#in-apply').click();assert.match(await page.locator('[role="alert"]').textContent(),/not sorted/);
  // #7: a sorted list favours insertion sort, and skipping ordered merges helps nearly sorted lists.
  await open('merge-sort');await page.locator('#cx-list').fill('1, 2, 3, 4, 5, 6, 7, 8');await page.locator('#cx-go').click();assert.match(await page.locator('#cx-result').textContent(),/merge sort made 12 comparisons and insertion sort made 7/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Nearly sorted lists drop from/);
  // #8: broken on purpose, then the busiest box.
  await open('hanoi');await page.locator('input[name="bk-change"][value="nobase"]').check();await page.locator('input[name="bk-pred"][value="forever"]').check();await page.locator('#bk-go').click();
  assert.match(await page.locator('#bk-result').textContent(),/Your prediction matched: its calls never finish/);
  await page.locator('input[name="bk-change"][value="nomove"]').check();await page.locator('input[name="bk-pred"][value="works"]').check();await page.locator('#bk-go').click();assert.match(await page.locator('#bk-result').textContent(),/but it stops with disks in the wrong place/);
  await page.locator('#bn-go').click();await page.locator('#flow .fn.pick[data-node="base"]').click();assert.match(await page.locator('#bn-result').textContent(),/The n = 0 check runs 15 times/);
  assert.match(await page.locator('#recbox .big').textContent(),/#9 Breadth-first search/);
  // #9: mud on the short route, built cell by cell; then the busiest box, and a wall edited in the workbench.
  await open('bfs');const mud='.~~~~~.'+'.#####.'+'...#...'+'.#.#.#.'+'.#...#.';
  for(let i=0;i<35;i++){const clicks={'.':0,'~':1,'#':2}[mud[i]];for(let c=0;c<clicks;c++)await page.locator('#cx-cell-'+i).click();}
  await page.locator('#cx-go').click();assert.match(await page.locator('#cx-result').textContent(),/a path of 10 steps that costs 20, but the cheapest route costs 14/);await page.locator('[data-why="0"]').click();
  await page.locator('#bn-go').click();await page.locator('#flow .fn.pick[data-node="nb"]').click();assert.match(await page.locator('#bn-result').textContent(),/Looking for a free neighbour runs/);
  assert.match(await page.locator('#recbox .big').textContent(),/#14 Dijkstra/);
  await page.locator('#in-edit').click();await page.locator('#cell-1').click();assert.equal(await page.locator('#cell-1').getAttribute('aria-pressed'),'true');await page.locator('#in-default').click();assert.equal(await page.locator('#in-edit').getAttribute('aria-pressed'),'true');await page.locator('#in-edit').click();
  // #10: the starting maze's walls make DFS take a long way round; steering toward G stays right.
  await open('dfs');for(let i=0;i<35;i++)if(A.DEFAULT_MAZE[i]==='#')await page.locator('#cx-cell-'+i).click();
  await page.locator('#cx-go').click();assert.match(await page.locator('#cx-result').textContent(),/DFS finds a path of 14 steps, but a path of 10 steps exists/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Right on every maze/);
  // #11: coins 1, 3 and 4 for 6, and dividing instead of subtracting.
  await open('greedy-change');await page.locator('#cx-coins').fill('1, 3, 4');await page.locator('#cx-amount').fill('6');await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/uses 3 coins \(4 \+ 1 \+ 1\), but 2 are enough: 3 \+ 3/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/in 4 steps whatever the amount/);
  assert.match(await page.locator('#recbox .big').textContent(),/#13 Dynamic programming/);result.challenges+=12;
  // #12: a shuffled list beats the same numbers sorted, and a random pivot removes the slow case.
  await open('quicksort');await page.locator('#cx-list').fill('3, 1, 2, 5, 4');await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/your list takes 6 comparisons, but the same numbers already sorted take 10/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="2"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/A random pivot makes the slow case unlikely/);
  assert.match(await page.locator('#recbox .big').textContent(),/#13 Dynamic programming/);
  // #13: the table filled from the top, predicted before it runs; then the busiest box.
  await open('fewest-coins');await page.locator('input[name="bk-change"][value="down"]').check();await page.locator('input[name="bk-pred"][value="cannot"]').check();await page.locator('#bk-go').click();
  assert.match(await page.locator('#bk-result').textContent(),/Your prediction matched: it says 6 cannot be paid/);assert.equal(await page.locator('input[name="bk-pred"]:checked').count(),0);
  await page.locator('#bn-go').click();await page.locator('#flow .fn.pick[data-node="ccheck"]').click();assert.match(await page.locator('#bn-result').textContent(),/Trying the next coin runs 35 times/);
  assert.match(await page.locator('#recbox .big').textContent(),/#14 Dijkstra/);
  await page.locator('#in-coins').fill('1, 3, 30');await page.locator('#in-apply').click();assert.match(await page.locator('[role="alert"]').textContent(),/from 1 to 20 for the coins/);
  // #14: a long last road after two short ones; stopping once the goal is finished.
  await open('dijkstra');await page.locator('#cx-r7').fill('9');await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/the walk A → B → D → C → E → F has length 17, but A → B → D → F has length 11/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Right on every map, with fewer towns finished/);
  assert.match(await page.locator('#recbox .big').textContent(),/#15 Spanning trees/);
  await page.locator('#in-r0').fill('30');await page.locator('#in-apply').click();assert.match(await page.locator('[role="alert"]').textContent(),/whole number from 1 to 20/);
  await page.locator('#in-r0').fill('1');await page.locator('#in-apply').click();assert.equal(await page.locator('[role="alert"]').count(),0);
  // #15: a triangle of 2, 2 and 3 lengthens trips; stopping after n − 1 roads stays right.
  await open('kruskal');for(const [i,v] of [[0,'2'],[1,'2'],[2,'3']])await page.locator('#cx-r'+i).fill(v);await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/keeps BD, DE, EF, AB, AC \(total 7\)\. In it, the trip from C to D is C → A → B → D, length 5, but on the full map C → D has length 2/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Right on every map\. A tree on n towns/);
  assert.match(await page.locator('#recbox .big').textContent(),/#16 P versus NP/);
  // #16: {6, 5, 5} defeats largest first; the pruned search stays right.
  await open('subset-sum');await page.locator('#cx-list').fill('6, 5, 5');await page.locator('#cx-target').fill('10');await page.locator('#cx-go').click();
  assert.match(await page.locator('#cx-result').textContent(),/largest first takes \{6\}, which adds up to 6, but \{5, 5\} adds up to 10/);await page.locator('[data-why="0"]').click();
  await page.locator('input[name="im-v"][value="1"]').check();await page.locator('#im-go').click();assert.match(await page.locator('#im-result').textContent(),/Right every time, with fewer subsets tried/);
  assert.match(await page.locator('#recbox .big').textContent(),/#13 Dynamic programming/);result.challenges+=10;
  // The route map opens an algorithm from the keyboard.
  await page.locator('#map [data-open="find-max"]').focus();await page.keyboard.press('Enter');assert.equal(await page.locator('[data-alg="find-max"]').getAttribute('aria-pressed'),'true');
  // On wide screens no two words on the route map overlap and no line runs through one. "sorted: halve it" and "divide
  // and merge" overlapped at every desktop width until both went to the left of their edges (spot check 2026-11-26).
  for(const width of [1280,768]){
   await page.setViewportSize({width,height:900});
   const words=await page.evaluate(()=>{const t=[...document.querySelectorAll('#map svg text')].map(e=>({s:e.textContent,r:e.getBoundingClientRect()})).filter(e=>e.r.width>0),hits=[];
    for(let i=0;i<t.length;i++)for(let j=i+1;j<t.length;j++){const a=t[i].r,b=t[j].r;if(a.left<b.right-1&&b.left<a.right-1&&a.top<b.bottom-1&&b.top<a.bottom-1)hits.push(t[i].s+' / '+t[j].s);}
    return{count:t.length,hits};});
   assert(words.count>40,'the route map shows its words at '+width+' px');assert.deepEqual(words.hits,[],'route map words overlap at '+width+' px');
   assert.deepEqual(await page.evaluate(labelsCrossedByLines,{selector:'#map svg'}),[],'a line runs through a route map word at '+width+' px');
  }
  await page.setViewportSize({width:1280,height:900});
  assert.equal(await page.locator('#idea').inputValue(),RAW);

  // A language saved by an earlier version, or a lang address parameter, leaves the page in English with no
  // language control; the learner's words and the saved record are unchanged, and so is the saved preference.
  await page.waitForTimeout(400);const before=await page.evaluate(k=>localStorage.getItem(k),KEY);assert.ok(before.includes(JSON.stringify(RAW).slice(1,-1)));
  await page.evaluate(k=>localStorage.setItem(k,'es'),LOCALE);await page.goto(origin+'/courses/algorithms/?lang=es');await page.locator('#app').waitFor({state:'visible'});
  assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.evaluate(()=>QuidenceI18n.locale),'en');
  assert.equal(await page.locator('#quidence-language,#language,[data-language-host]').count(),0);
  assert.equal(await page.locator('#idea').inputValue(),RAW);assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),before);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),LOCALE),'es');
  assert.equal(await page.locator('#alg h2').textContent(),'Find the maximum');assert.equal(await page.locator('#think-title').textContent(),'Think further');
  assert.equal(await page.locator('.content-language-note').textContent(),NOTE);assert.match(await page.locator('h1').textContent(),/Follow the logic/);
  assert.match(await page.locator('#steps').textContent(),/for i from 1 to n − 1:/);assert.match(await page.locator('#recbox .big').textContent(),/#2 Linear search/);
  // The session record shows the learner's words exactly, and exports them in the notes.
  await page.locator('#session').click();assert.equal(await page.locator('#modal-title').textContent(),'Your algorithms session');assert.equal(await page.locator('#modal-body .student-work').first().textContent(),RAW);
  const dl=page.waitForEvent('download');await page.locator('#export').click();const file=await dl;assert.equal(file.suggestedFilename(),'Quidence-algorithms-session.md');
  const md=fs.readFileSync(await file.path(),'utf8');assert.ok(md.includes(RAW));assert.match(md,/# Quidence · Algorithms/);assert.match(md,/### Check history/);assert.match(md,/Input: List: -3, -1, -7/);
  await page.locator('#close-modal').click();
  // A reload keeps the evidence and the words.
  await page.reload();await page.locator('#app').waitFor({state:'visible'});
  assert.equal(await page.locator('#idea').inputValue(),RAW);assert.equal(await page.locator('#challenges .ch.done').count(),3);

  // Layout: no sideways scroll, no language control, and every flowchart label fits its box, at each width.
  for(const [width,height] of [[1440,900],[1024,768],[768,1024],[375,812],[320,700]]){
   await page.setViewportSize({width,height});await page.goto(origin+'/courses/algorithms/?lang=en');await page.locator('#app').waitFor({state:'visible'});
   assert.equal(await page.locator('#quidence-language,#language,[data-language-host]').count(),0,'no language control at '+width);
   // A line under the route map explains its numbers (the owner's choice, 2026-12-15). Phones list each level in
   // number order instead of the map, so the line goes with the map.
   const order=await page.locator('#map-order').evaluate(e=>({text:e.textContent,shown:e.offsetWidth>0,below:e.getBoundingClientRect().top>=document.getElementById('map').getBoundingClientRect().bottom-1}));
   assert.equal(order.text,'Numbers give the course order; each algorithm sits beside or below the ones it builds on, so a row’s numbers can be out of order.');
   assert.equal(order.shown,width>720,'the line on the route map\'s numbers shows only with the map, at '+width);
   if(order.shown)assert.ok(order.below,'the line on the route map\'s numbers sits under the map at '+width);
   for(const k of A.ORDER){await open(k);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,`overflow ${k} ${width}`);
    const tight=await page.evaluate(()=>[...document.querySelectorAll('#flow .fn')].filter(g=>{const t=g.querySelector('text').getBBox(),s=g.querySelector('rect,polygon').getBBox(),dec=g.querySelector('polygon');return t.width>(dec?s.width*(1-t.height/s.height):s.width-8);}).map(g=>g.dataset.node));
    assert.deepEqual(tight,[],`flowchart labels ${k} ${width}`);
    if(width<=375){const box=await page.locator('#flow svg').boundingBox();assert.ok(box.width/A.ALGS[k].flow.w>=.84,`flowchart readable at ${width}: ${k}`);}
    // Readable text, headings in order, and every part that scrolls reachable from the keyboard, in each code
    // language: Java and MATLAB have the longest lines. A flowchart wider than its box joins the tab order, named
    // after its heading and described by the hint; one that fits stays out of it.
    assert.deepEqual(await pageProblems(page),[],`accessibility ${k} ${width}`);
    for(const lang of ['java','matlab','python']){await page.locator(`[data-lang="${lang}"]`).click();
     assert.deepEqual(await page.evaluate(unreachableScrollRegions),[],`keyboard scrolling ${k} ${lang} ${width}`);
     assert.deepEqual(await page.evaluate(namedGenericElements),[],`labels ${k} ${lang} ${width}`);}
    const flow=await page.evaluate(()=>{const f=document.getElementById('flow'),h=document.getElementById('flow-hint');return{wide:f.scrollWidth>f.clientWidth+2,tab:f.tabIndex,role:f.getAttribute('role'),label:f.getAttribute('aria-label'),hint:h&&!h.hidden};});
    if(flow.wide)assert.deepEqual([flow.tab,flow.role,flow.label,flow.hint],[0,'group','Logic chain',true],`wide flowchart ${k} ${width}`);
    else assert.deepEqual([flow.tab,flow.role,flow.hint],[-1,null,false],`flowchart that fits ${k} ${width}`);}
   // On a phone the arrow keys scroll the flowchart and the code, and the next step keeps the code where it was.
   if(width===375){await open('find-max');await page.locator('[data-lang="java"]').click();
    const left=s=>page.locator(s).evaluate(e=>e.scrollLeft);
    // Keyboard scrolling is animated, so wait until the part has moved and stopped.
    for(const part of ['#flow','#code-listing']){await page.locator(part).focus();await page.keyboard.press('ArrowRight');
     await page.waitForFunction(s=>{const v=document.querySelector(s).scrollLeft,still=v>0&&window.lastLeft===v;window.lastLeft=v;return still;},part,{polling:100,timeout:3000}).catch(()=>assert.fail('the arrow keys scroll '+part));}
    const code=await left('#code-listing');await page.locator('#b-next').click();assert.equal(await left('#code-listing'),code,'a step keeps the code scrolled');
    await page.locator('[data-lang="python"]').click();}
   result.layouts++;}

  // A record changed in another tab is not overwritten, and its original can be exported.
  await page.setViewportSize({width:1280,height:900});await page.goto(origin+'/courses/algorithms/?lang=en');await page.locator('#app').waitFor({state:'visible'});
  const other=await context.newPage();await other.goto(origin+'/courses/algorithms/?lang=en');await other.locator('#app').waitFor({state:'visible'});await other.locator('#idea').fill('another tab');await other.waitForTimeout(400);
  const changed=await page.evaluate(k=>localStorage.getItem(k),KEY);await page.locator('#idea').fill(RAW+' more');await page.waitForTimeout(400);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),changed);assert.match(await page.locator('#save-status').textContent(),/changed in another tab/);
  await page.locator('#review-session').click();assert.equal(await page.locator('#export-original').count(),1);await page.locator('#close-modal').click();await other.close();
  // A record whose evidence does not fit its card is treated as unreadable, not shown.
  await page.evaluate(k=>{const d=JSON.parse(localStorage.getItem(k));d.evidence.dijkstra={improve:{kind:'pivot',v:1,rows:[['random',1,1,1]],correct:true}};localStorage.setItem(k,JSON.stringify(d));},KEY);
  await page.goto(origin+'/courses/algorithms/?lang=en&algorithm=dijkstra');await page.locator('#app').waitFor({state:'visible'});assert.match(await page.locator('#save-status').textContent(),/could not be read/);assert.match(await page.locator('#alg h2').textContent(),/Dijkstra/);
  // An unreadable record is kept until the learner exports it and resets.
  await page.evaluate(k=>localStorage.setItem(k,'unreadable original'),KEY);await page.reload();await page.locator('#app').waitFor({state:'visible'});
  assert.match(await page.locator('#save-status').textContent(),/could not be read/);await page.locator('[data-cx="2"]').click();await page.waitForTimeout(300);
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),KEY),'unreadable original');
  await page.locator('#review-session').click();const orig=page.waitForEvent('download');await page.locator('#export-original').click();assert.equal(fs.readFileSync(await (await orig).path(),'utf8'),'unreadable original');
  await page.locator('#reset-open').click();await page.locator('#reset-confirm').click();assert.match(await page.locator('#toast').textContent(),/cleared/);
  const fresh=JSON.parse(await page.evaluate(k=>localStorage.getItem(k),KEY));assert.equal(fresh.version,1);assert.deepEqual(fresh.evidence,{});
  // Resetting Algorithms leaves the language saved by an earlier version in storage, untouched.
  assert.equal(await page.evaluate(k=>localStorage.getItem(k),LOCALE),'es');
  await page.evaluate(k=>localStorage.removeItem(k),KEY);
  assert.deepEqual(errors,[]);assert.deepEqual(failed,[]);
  console.log(JSON.stringify(result));
 }finally{await browser?.close();server.close();}
}
main().catch(e=>{console.error(e);process.exit(1);});
