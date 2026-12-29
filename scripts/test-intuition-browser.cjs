'use strict';
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),D=require('../intuition/data.js');
const {chooseTheme}=require('./theme-choice.cjs');
const {pageProblems}=require('./accessibility-audit.cjs');
// Intuition Lab is English only: no language control exists, and neither ?lang nor an earlier saved language changes that.
const english=async p=>{assert.equal(await p.locator('html').getAttribute('lang'),'en');assert.equal(await p.locator('#quidence-language,#language,.language-toolbar,[data-language-host]').count(),0,'no language control');};
(async()=>{const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});let checks=0;const errors=[];
try{
for(const theme of ['classic','paper','atlas','studio']){const context=await browser.newContext({viewport:{width:theme==='studio'?375:1280,height:900}}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.addInitScript(theme=>localStorage.setItem('quidence_ui_theme_v1',theme),theme);await page.goto(origin+'/?view=intuition&lang=en');await page.locator('.qi-card').first().waitFor();await english(page);assert.equal(await page.locator('.qi-card').count(),20);assert.equal(await page.locator('#intuition-view').getAttribute('data-qi-theme'),theme);assert(await page.locator('#intuition-view').isVisible());assert.equal(await page.locator('.home-map-view').isVisible(),false);assert.equal(await page.locator('.home-course-view').isVisible(),false);assert.equal(await page.locator('button[data-home-view="intuition"]').getAttribute('aria-current'),'page');assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);const shape=await page.evaluate(()=>{const v=document.getElementById('intuition-view'),ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return {groups:v.querySelectorAll('.qi-group').length,filters:v.querySelectorAll('[data-intuition-filter]').length,steps:v.querySelectorAll('.qi-guide .qi-steps li').length,svgArt:v.querySelectorAll('.qi-card-art svg').length,imgArt:v.querySelectorAll('.qi-card-art img').length,paperIcons:v.querySelectorAll('.qi-filters .qi-filter-icon svg').length,decor:[...v.querySelectorAll('.qi-shelf,.qi-books,.qi-intro-art')].filter(e=>e.getBoundingClientRect().height>40).length,duplicateIds:ids.filter((id,i)=>ids.indexOf(id)!==i),rails:[...document.querySelectorAll('.qf-left-rail,.qf-right-rail')].filter(e=>e.getBoundingClientRect().width>0).length,width:v.getBoundingClientRect().width/document.querySelector('.qh-site-header').getBoundingClientRect().width};});assert.deepEqual(shape.duplicateIds,[],theme+' duplicate ids');assert.deepEqual(await pageProblems(page),[],theme+' intuition view accessibility');const expected={classic:{groups:4,filters:0,steps:4,svgArt:0,imgArt:20,paperIcons:0,decor:0,rails:2},paper:{groups:0,filters:5,steps:4,svgArt:20,imgArt:0,paperIcons:4,decor:1,rails:0},atlas:{groups:4,filters:5,steps:4,svgArt:20,imgArt:0,paperIcons:0,decor:2,rails:0},studio:{groups:0,filters:5,steps:0,svgArt:0,imgArt:20,paperIcons:0,decor:0,rails:0}}[theme];for(const [key,value]of Object.entries(expected))assert.equal(shape[key],value,theme+' '+key);if(theme!=='classic')assert(shape.width>.9,theme+' view width '+shape.width);for(const image of await page.locator('.qi-card img').all()){const src=await image.getAttribute('src');if(src.includes('/illustrations/'))assert(!src.endsWith('-es.svg'),src);}if(shape.filters){await page.locator('[data-intuition-filter="science"]').click();assert.equal(await page.locator('.qi-card').count(),3);assert.equal(await page.evaluate(()=>document.activeElement?.dataset.intuitionFilter),'science');await page.locator('[data-intuition-filter="all"]').click();}await page.locator('button[data-home-view="courses"]').click();await page.locator('#learning-goal').fill('Original request — keep this exact text');await page.locator('button[data-home-view="intuition"]').click();await page.locator('button[data-home-view="map"]').click();await page.locator('button[data-home-view="courses"]').click();assert.equal(await page.locator('#learning-goal').inputValue(),'Original request — keep this exact text');await page.locator('button[data-home-view="intuition"]').click();await page.reload();await page.locator('.qi-card').first().waitFor();assert.equal(new URL(page.url()).searchParams.get('view'),'intuition');await context.close();checks++;}
{const context=await browser.newContext({viewport:{width:1280,height:900}}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));await page.goto(origin+'/?view=intuition&lang=en');await page.locator('.qi-card').first().waitFor();for(const [theme,groups]of [['paper',0],['atlas',4],['classic',4],['studio',0]]){await chooseTheme(page,theme);assert.equal(await page.locator('#intuition-view').getAttribute('data-qi-theme'),theme);assert.equal(await page.locator('#intuition-view .qi-group').count(),groups);assert.equal(await page.locator('.qi-card').count(),20);}await context.close();checks++;}
const context=await browser.newContext({viewport:{width:1280,height:900}}),page=await context.newPage();page.on('pageerror',e=>errors.push(e.message));
for(const d of D){await page.goto(origin+'/intuition/?lang=en#'+d.id);await page.locator('#predict-form input[name="prediction"][value="3"]').check();await page.locator('#reason').fill('Original <answer> "kept" — exact.');await page.locator('#predict-form button[type="submit"]').click();await page.locator('#variable').press('End');await page.locator('#to-check').click();await page.locator('#numeric').fill(String(d.target));await page.locator('#numeric').press('Enter');await page.waitForFunction(()=>document.getElementById('answer-feedback').textContent.includes('This value matches.'));const first=await page.evaluate(id=>JSON.stringify(JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities[id].attempts[0].original),d.id);
 // Reopening with a language saved by an earlier version, and ?lang=es, keeps the English check step and the first response; a decimal comma is still accepted.
 await page.evaluate(()=>localStorage.setItem('quidence_ui_locale_v1','es'));await page.goto(origin+'/intuition/?lang=es#'+d.id);await page.locator('#numeric').waitFor();await english(page);assert.match(await page.locator('#answer-feedback').textContent(),/This value matches\./);assert.equal(await page.evaluate(id=>JSON.stringify(JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities[id].attempts[0].original),d.id),first);
 await page.locator('#numeric').fill(String(d.target).replace('.',','));await page.locator('#numeric').press('Enter');await page.waitForFunction(()=>document.getElementById('answer-feedback').textContent.includes('This value matches.'));assert.equal(await page.evaluate(()=>localStorage.getItem('quidence_ui_locale_v1')),'es');await page.reload();assert.equal(await page.evaluate(id=>JSON.stringify(JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities[id].attempts[0].original),d.id),first);assert.equal(await page.locator('.evidence-panel blockquote').textContent(),'Original <answer> "kept" — exact.');checks++;}
// The lab is English only; a Chinese locale request opens English, and the learner's own Chinese words are kept verbatim.
await page.goto(origin+'/intuition/?lang=zh-Hant#sphere');await page.locator('#to-revisit').waitFor();await english(page);await page.locator('#to-revisit').click();await page.locator('#reflection-form input[name="final"][value="2"]').check();await page.locator('#reflection').fill('球面斜寬與圓周的變化抵消。');await page.locator('#reflection-form button[type="submit"]').click();await page.reload();assert.match(await page.locator('#finish-message').textContent(),/Reflection saved/);assert(JSON.stringify(await page.evaluate(()=>JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities.sphere)).includes('球面斜寬與圓周的變化抵消。'));const before=await page.evaluate(()=>JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities.sphere.attempts.length);await page.locator('[data-q-over]').click();await page.locator('[data-q-keep]').click();assert.match(await page.locator('#finish-message').textContent(),/Reflection saved/);await page.locator('[data-q-over]').click();await page.locator('[data-q-clear]').click();const after=await page.evaluate(()=>JSON.parse(QuidenceStorage.getItem('quidence_intuition_v1')).activities.sphere.attempts.length);assert.equal(after,before+1);assert.equal(await page.locator('#reason').inputValue(),'');await context.close();
for(const raw of ['{broken',JSON.stringify({schema:'unknown'}),JSON.stringify({schema:'quidence_intuition_v1',version:1,activities:{sphere:{attempts:{}}}})]){const c=await browser.newContext(),p=await c.newPage();await p.addInitScript(raw=>localStorage.setItem('quidence_intuition_v1',raw),raw);await p.goto(origin+'/intuition/#sphere');await p.locator('#predict-form input[value="3"]').first().check();await p.locator('#predict-form button[type="submit"]').click();assert.equal(await p.evaluate(()=>localStorage.getItem('quidence_intuition_v1')),raw);await p.goto(origin+'/?view=intuition');await p.locator('.qi-card').first().waitFor();assert.equal(await p.locator('.qi-card').count(),20);await c.close();checks++;}
{const c=await browser.newContext({viewport:{width:320,height:812}}),p=await c.newPage();await p.goto(origin+'/intuition/?lang=en#sphere');await p.locator('#predict-form').waitFor();assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await p.locator('#predict-form input[value="3"]').first().check();await p.locator('#predict-form button[type="submit"]').click();assert.match(await p.locator('#q-check-note').textContent(),/Now say why/);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await p.locator('#predict-form button[type="submit"]').click();await p.locator('#variable').press('End');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);await c.close();checks++;}
// Navigation and card labels must stay inside their own buttons on the narrowest phone.
for(const theme of ['classic','paper','atlas','studio']){
 const c=await browser.newContext({viewport:{width:320,height:900}}),p=await c.newPage();await p.addInitScript(theme=>localStorage.setItem('quidence_ui_theme_v1',theme),theme);await p.goto(origin+'/?view=intuition&lang=en');await p.locator('.qi-card').first().waitFor();const clipped=await p.locator('#intuition-view').evaluate(el=>[...el.querySelectorAll('.qi-card,.qi-card-copy,.qi-card h3,.qi-card-action,.qi-filters button,.qi-random,.qi-steps li')].filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.textContent.trim()));assert.deepEqual(clipped,[],`${theme} phone card text`);
 for(const view of ['intuition','map','courses']){await p.locator('button[data-home-view="'+view+'"]').click();const bad=await p.locator('.qf-page-nav').evaluate(nav=>[...nav.children].filter(el=>el.getBoundingClientRect().width&&el.scrollWidth>el.clientWidth+2).map(el=>el.textContent.trim()));assert.deepEqual(bad,[],`${theme} narrow navigation`);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);}
 await c.close();checks++;
}
// Each course page's Intuition Lab panel links exactly that course's questions, in the lab's order: two on Geometry, one on
// each other course. With two, each link's name adds its question, so a list of the page's links tells them apart.
{const c=await browser.newContext({viewport:{width:320,height:900}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 const courses=[...new Set(D.map(d=>d.course))];assert.equal(courses.length,19);
 for(const course of courses){
  const want=D.filter(d=>d.course===course);await p.goto(origin+'/'+course);const panel=p.locator('.intuition-subject-entry');await panel.first().waitFor();assert.equal(await panel.count(),1,course+' has one panel');
  const got=await panel.evaluate(el=>[...el.querySelectorAll('a')].map(a=>{const u=new URL(a.href),ids=(a.getAttribute('aria-labelledby')||'').split(' ').filter(Boolean);
   return {path:u.pathname,id:u.hash.slice(1),title:(a.closest('.intuition-entry-question')||el).querySelector('h2').textContent,name:ids.length?ids.map(id=>document.getElementById(id).textContent).join(' '):a.textContent};}));
  assert.deepEqual(got.map(g=>[g.path,g.id,g.title]),want.map(d=>['/intuition/',d.id,d.title.en]),course+' links its own questions');
  assert.equal(new Set(got.map(g=>g.name)).size,got.length,course+' link names differ');assert(got.every(g=>g.name.startsWith('Explore the question →')),course+' link names start with their words');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,course+' fits a 320 px phone');
  if(want.length>1)assert.deepEqual(await pageProblems(p),[],course+' accessibility');
  checks++;
 }
 await c.close();
}
// The homepage's Geometry card has one link, like every course card, to the lab's list of Geometry's questions, and it
// says how many: Classic keeps every course card the same height (themes suite), which leaves no room for a link per
// question. The list shows exactly the course's questions, in the lab's order, and a link to every question; inside a
// question, the breadcrumb's course name leads back to the list. A course with one question has no such link.
{const want=D.filter(d=>d.course==='courses/geometry/');assert.equal(want.length,2);
 for(const theme of ['classic','paper','atlas','studio'])for(const width of [1280,320]){
  const c=await browser.newContext({viewport:{width,height:900}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.addInitScript(theme=>localStorage.setItem('quidence_ui_theme_v1',theme),theme);
  await p.goto(origin+'/?view=courses&lang=en');const card=p.locator('.subject-card[data-subject="geometry"]');await card.waitFor();
  await p.evaluate(()=>document.querySelectorAll('.subject-card details.card-more').forEach(d=>d.open=true));
  const got=await card.evaluate(el=>{const box=el.getBoundingClientRect();return {height:box.height,otherHeight:document.querySelector('.subject-card[data-subject="algebra-1"]').getBoundingClientRect().height,
   links:[...el.querySelectorAll('.intuition-link')].map(a=>{const r=a.getBoundingClientRect();return {href:a.getAttribute('href'),text:a.textContent,inside:r.width>0&&r.left>=box.left-0.5&&r.right<=box.right+0.5&&r.bottom<=box.bottom+0.5};})};});
  assert.deepEqual(got.links.map(l=>[l.href,l.text]),[['intuition/#course=geometry','Test your intuition · 2 questions →']],theme+' '+width);
  assert(got.links[0].inside,theme+' '+width+' the link stays inside the card');
  if(theme==='classic'&&width===1280)assert.equal(got.height,got.otherHeight,'Classic: the Geometry card is as tall as its row');
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false,theme+' '+width+' fits');
  if(width===320&&theme==='classic')assert.deepEqual(await pageProblems(p),[],'homepage courses accessibility');
  await card.locator('.intuition-link').click();await p.waitForURL(/\/intuition\/#course=geometry$/);await p.locator('.course-scope').waitFor();
  const list=await p.evaluate(()=>({cards:[...document.querySelectorAll('.activity-card')].map(a=>a.getAttribute('href')),scope:document.querySelector('.course-scope span').textContent,
   links:[...document.querySelectorAll('.course-scope a')].map(a=>[a.getAttribute('href'),a.textContent]),filters:document.querySelectorAll('[data-filter]').length,overflow:document.documentElement.scrollWidth>innerWidth}));
  assert.deepEqual(list.cards,want.map(d=>'#'+d.id),theme+' '+width+' the list shows Geometry\'s questions');
  assert.equal(list.scope,'Geometry · 2 questions worth investigating');
  assert.deepEqual(list.links,[['#','Show all '+D.length+' questions']]);
  assert.equal(list.filters,0,'the list has no group filters');assert.equal(list.overflow,false,theme+' '+width+' the list fits');
  if(width===320&&theme==='classic')assert.deepEqual(await pageProblems(p),[],'Geometry list accessibility');
  await p.locator('.activity-card[href="#views"]').click();const crumb=p.locator('.breadcrumbs a[href="#course=geometry"]');await crumb.waitFor();
  assert.equal(await crumb.textContent(),'Geometry');await crumb.click();await p.locator('.course-scope').waitFor();
  assert.equal(await p.locator('.activity-card').count(),2,'the breadcrumb leads back to the list');
  await p.locator('.course-scope a').click();await p.waitForFunction(()=>!document.querySelector('.course-scope'));
  assert.equal(await p.locator('.activity-card').count(),D.length,'every question again');
  if(theme==='classic'&&width===1280){await p.goto(origin+'/intuition/#plans');await p.locator('.breadcrumbs').waitFor();assert.equal(await p.locator('.breadcrumbs a[href^="#course="]').count(),0,'one question: no list link');}
  await c.close();checks++;
 }
}
// Exercise every stage, including the narrowest supported phone.
for(const width of [320,768,1280]){
 const c=await browser.newContext({viewport:{width,height:900}}),p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));
 // Slashes and root signs in the stage's text that the renderer left as written, the drawing's labels included. Only units
 // keep their slash (m/s, J/s); everything else written as a/b or √x should be drawn as a fraction or a root. The renderer
 // draws page text only, so a drawing's labels must say it without a slash.
 const undrawn=()=>p.locator('.stage').evaluate(stage=>{const out=[],walk=document.createTreeWalker(stage,NodeFilter.SHOW_TEXT);let n;while((n=walk.nextNode())){if(!/[/√]/.test(n.data)||n.parentElement.closest('.q-frac-src,input,textarea'))continue;if(!n.parentElement.getBoundingClientRect().width)continue;if(/[/√]/.test(n.data.replace(/\b(m\/s²?|J\/s)(?![A-Za-z])/g,'')))out.push(n.data.trim().slice(0,80));}return out;});
 async function layout(where){
  const issues=await p.evaluate(()=>{const bad=[];if(document.documentElement.scrollWidth>innerWidth)bad.push('page overflow');for(const el of document.querySelectorAll('.stage,.evidence-panel,.lab-header,.readout,.choices,.comparison,.step-nav')){const r=el.getBoundingClientRect();if(r.width&&(r.left<-.5||r.right>innerWidth+.5))bad.push(el.className+' outside viewport');if(el.clientWidth&&el.scrollWidth>el.clientWidth+2)bad.push(el.className+' clipped content');}for(const svg of document.querySelectorAll('.plot svg,.detail-math svg'))for(const el of svg.children){if(el.tagName==='defs')continue;const b=el.getBBox(),v=svg.viewBox.baseVal;if(b.x<v.x-.5||b.x+b.width>v.x+v.width+.5||b.y<v.y-.5||b.y+b.height>v.y+v.height+.5)bad.push('clipped diagram element: '+el.tagName+' '+el.textContent);}return bad;});assert.deepEqual(issues,[],`${width} ${where}`);
  // The shared accessibility checks (scripts/accessibility-audit.cjs): contrast of the text and the diagram labels,
  // keyboard access to scrolling parts, names, heading order and table headers.
  assert.deepEqual(await pageProblems(p),[],`${width} ${where} accessibility`);
 }
 await p.goto(origin+'/intuition/?lang=en');await p.locator('.activity-card').first().waitFor();assert.equal(await p.locator('.activity-card').count(),20);const clippedCards=await p.locator('#app').evaluate(el=>[...el.querySelectorAll('.activity-card,.card-copy,.card-copy h2')].filter(x=>x.scrollWidth>x.clientWidth+2).map(x=>x.textContent.trim()));assert.deepEqual(clippedCards,[],`${width} directory card text`);assert.deepEqual(await pageProblems(p),[],`${width} directory accessibility`);assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),false);
 for(const d of D){
  await p.goto(origin+'/intuition/?lang=en#'+d.id);await p.locator('#predict-form').waitFor();await layout(d.id+' predict');
  await p.locator('#predict-form button[type="submit"]').click();assert.ok((await p.locator('#prediction-error').textContent()).trim());
  await p.locator('#predict-form input[name="prediction"][value="3"]').check();await p.locator('#reason').fill('Original reason — do not translate.');await p.locator('#predict-form button[type="submit"]').click();
  const countBefore=await p.locator('#settings-count').textContent();await p.locator('#variable').press('Home');await layout(d.id+' explore minimum');assert.deepEqual(await undrawn(),[],d.id+' explore step at the minimum: a slash or root left as written');await p.locator('#variable').press('End');await p.locator('#observations').click();assert.notEqual(await p.locator('#settings-count').textContent(),countBefore);await layout(d.id+' explore');
  assert.deepEqual(await undrawn(),[],d.id+' explore step: a slash or root left as written');
  if(d.id==='circuit')assert.match(await p.locator('#readouts').textContent(),/I per branch/);
  // One value to a readout. Values that belong together share a row: the three masses of the melting water, the two
  // average waits under the two chances they go with.
  if(d.id==='melt'||d.id==='patterns'){
   const cells=await p.locator('#readouts .readout').evaluateAll(es=>es.map(e=>({label:e.firstChild.textContent,value:e.querySelector('strong').textContent,top:Math.round(e.offsetTop),left:Math.round(e.offsetLeft)})));
   const same=(i,j,k)=>assert.equal(cells[i][k],cells[j][k],`${d.id} readouts ${i} and ${j}: ${k}`);
   if(d.id==='melt'){
    assert.deepEqual(cells.map(c=>c.label),['Temperature (°C)','Energy in (kJ)','Ice (g)','Water (g)','Boiled away (g)']);
    assert.equal(cells.slice(2).reduce((a,c)=>a+Number(c.value),0),100,'ice, water and boiled away add up to the 100 g');
    same(2,3,'top');same(3,4,'top');same(0,2,'left');assert.ok(cells[2].top>cells[0].top,'the masses start a row of their own');
   }else{
    assert.deepEqual(cells.map(c=>c.label),['HH has appeared by flip n','HT has appeared by flip n','Average wait for HH (flips)','Average wait for HT (flips)']);
    assert.deepEqual(cells.slice(2).map(c=>c.value),['6','4']);
    same(0,2,'left');same(1,3,'left');same(2,3,'top');assert.ok(cells[2].top>cells[0].top,'each wait sits under its pattern');
   }
  }
  // The groups drawing writes each count under its own segment, and its key shows the two colours.
  if(d.id==='groups')assert.deepEqual(await p.locator('#plot text').allTextContents(),['A','B','90','10','10','90','Group 1','Group 2']);
  if(d.id==='tosses'){assert.match(await p.locator('#readouts').textContent(),/^P\(exactly n\/2 heads\)0\.08P\(40%–60% heads\)0\.965Expected \|heads − n\/2\|3\.979$/);assert.deepEqual((await p.locator('#plot text').allTextContents()).filter(x=>/half|n =/.test(x)),['half of n = 50','n = 100','Exactly half heads: 0.08']);assert.equal(await p.locator('#variable-value').textContent(),'100');assert.equal(await p.locator('#plot rect[fill="#d77865"]').count(),2,'one bar for exactly half, plus its legend key');}
  if(d.id==='waves'){assert.match(await p.locator('#plot').textContent(),/sin\(kx\)/);assert.deepEqual(await p.locator('#readouts .readout').evaluateAll(es=>es.map(e=>e.firstChild.textContent)),['k','Period as a multiple of π','Period as a multiple of sin x’s period']);}
  await p.locator('#to-check').click();if(d.id==='sphere')await p.locator('.detail-math summary').click();await layout(d.id+' check');
  // Every fraction and root on the check step is drawn; only units written with letters keep their slash (m/s, J/s).
  assert.deepEqual(await undrawn(),[],d.id+' check step: a slash or root left as written');
  // The circuit question names V, R and N as quantities, so its formula's V/R and R/N are fractions.
  if(d.id==='circuit')assert.deepEqual(await p.locator('.stage .formula .q-frac').evaluateAll(es=>es.map(e=>e.dataset.n+'/'+e.dataset.d)),['V/R','R/N']);
  // The explanation's fractions are drawn stacked while its text keeps the slash form.
  if(d.id==='tosses'){const fr=await p.locator('.stage .formula + p .q-frac').evaluateAll(es=>es.map(e=>[e.dataset.n,e.dataset.d,e.textContent]));assert.ok(fr.some(([n,dd,t])=>n==='n + 1'&&dd==='n + 2'&&t==='(n + 1)/(n + 2)'),JSON.stringify(fr));assert.equal(await p.locator('.stage .formula + p').textContent(),d.explain.en);}
  await p.locator('#numeric').fill('invalid');await p.locator('#numeric').press('Enter');assert.match(await p.locator('#answer-feedback').textContent(),/finite number/);
  await p.locator('#numeric').fill(String(d.target));await p.locator('#numeric').press('Enter');assert.match(await p.locator('#answer-feedback').textContent(),/This value matches/);
  await p.locator('#numeric').fill('999');assert.equal(await p.locator('#answer-feedback').textContent(),'');await p.reload();assert.equal(await p.locator('#answer-feedback').textContent(),'');
  await p.locator('#to-revisit').click();await layout(d.id+' revisit');await p.locator('#reflection-form button[type="submit"]').click();assert.ok((await p.locator('#reflection-error').textContent()).trim());
  await p.locator('#reflection-form input[value="3"]').check();await p.locator('#reflection').fill('My written reflection.');await p.locator('#reflection-form button[type="submit"]').click();assert.ok((await p.locator('#finish-message').textContent()).trim());
  await p.locator('#reflection').fill('My revised reflection.');assert.equal(await p.locator('#finish-message').textContent(),'');await p.reload();assert.equal(await p.locator('#finish-message').textContent(),'');
  await p.locator('[data-step="0"]').click();assert.equal(await p.locator('#to-explore').textContent(),'Continue exploring →');assert.equal(await p.locator('.evidence-panel blockquote').textContent(),'Original reason — do not translate.');checks++;
 }
 await c.close();
}
assert.deepEqual(errors,[]);console.log(JSON.stringify({intuitionBrowserChecks:checks,errors}));
}finally{await browser.close();await new Promise(r=>server.close(r));}})().catch(e=>{console.error(e);process.exitCode=1;});
