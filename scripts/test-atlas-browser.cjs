'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {chooseTheme}=require('./theme-choice.cjs');
const {pageProblems}=require('./accessibility-audit.cjs');
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 const result={layouts:0,categories:0,mapViews:0,themeRoundTrips:0,errors:[],failedRequests:[]};
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
  const context=await browser.newContext(),page=await context.newPage(),origin='http://127.0.0.1:'+server.address().port;
  page.on('pageerror',e=>result.errors.push(e.message));page.on('response',r=>{if(r.status()>=400)result.failedRequests.push(r.status()+' '+r.url());});
  // The site is English only: no language control exists, and an earlier saved language changes nothing.
  const english=async()=>{await page.waitForFunction(()=>window.QuidenceI18n?.locale==='en');assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('#quidence-language,#language,.language-toolbar,[data-language-host]').count(),0,'no language control');};
  const links=()=>page.locator('.subject-card').evaluateAll(es=>Object.fromEntries(es.map(e=>[e.dataset.subject,[...e.querySelectorAll('a')].map(a=>a.getAttribute('href'))])));
  await page.goto(origin+'/?lang=en');await english();const originalLinks=await links();
  await chooseTheme(page,'atlas');await page.evaluate(()=>document.fonts.ready);
  assert.deepEqual(await page.locator('.q-atlas-group').evaluateAll(es=>es.map(e=>[e.dataset.atlasGroup,e.querySelectorAll('.subject-card').length])),[['school',6],['further',9],['science',3],['cs',1],['contest',1],['business',1],['cross',4]]);
  // Every card has the size of a School Mathematics card, and Science's three courses share one row.
  for(const [width,columns] of [[1440,4],[1180,3],[900,4],[390,2]]){
   await page.setViewportSize({width,height:1000});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
   const boxes=await page.locator('.q-atlas-group').evaluateAll(es=>es.map(e=>[e.dataset.atlasGroup,[...e.querySelectorAll('.subject-card')].map(c=>{const r=c.getBoundingClientRect();return [Math.round(r.width),Math.round(r.height),Math.round(r.top)];})]));
   const all=boxes.flatMap(([,cards])=>cards);assert.equal(new Set(all.map(c=>c[0])).size,1,width+' widths '+JSON.stringify(boxes));assert.equal(new Set(all.map(c=>c[1])).size,1,width+' heights '+JSON.stringify(boxes));
   const school=boxes.find(([g])=>g==='school')[1];assert.equal(school.filter(c=>c[2]===school[0][2]).length,columns,width+' columns');
   if(columns>=3)assert.equal(new Set(boxes.find(([g])=>g==='science')[1].map(c=>c[2])).size,1,width+' science wraps');
  }
  await page.setViewportSize({width:1280,height:720});
  const raw='Keep this exact work: −1/3\n幾何 x² = 9 <original>';await page.locator('#request-subject').selectOption('geometry');await page.locator('#learning-goal').fill(raw);await page.locator('#learning-goal').blur();
  await page.locator('.q-paper-options>summary').click();await page.locator('#goal-include-report').check();
  const saved=await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1'));
  await page.locator('#goal-copy').click();await page.waitForFunction(()=>/cop|select/i.test(document.getElementById('goal-status').textContent));
  for(const theme of ['paper','classic','atlas','studio','paper','atlas']){
   await chooseTheme(page,theme);assert.deepEqual(await links(),originalLinks);assert.equal(await page.locator('#learning-goal').inputValue(),raw);assert.equal(await page.locator('#request-subject').inputValue(),'geometry');assert(await page.locator('#goal-include-report').isChecked());assert.equal(await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1')),saved);assert.equal(await page.locator('.subject-card').count(),25);
   if(theme==='classic')assert.deepEqual(await page.locator('.catalogue-group').evaluateAll(es=>es.map(e=>e.querySelectorAll('.subject-card').length)),[2,8,8,1,1,1,4]);
   if(theme==='paper')assert.equal(await page.locator('.q-atlas-group:visible').count(),0);
   result.themeRoundTrips++;
  }
  await page.reload();await english();assert.equal(await page.locator('html').getAttribute('data-ui-theme'),'atlas');assert.equal(await page.locator('#learning-goal').inputValue(),raw);assert.deepEqual(await links(),originalLinks);
  const shots=path.join(__dirname,'../review/atlas-screenshots');fs.mkdirSync(shots,{recursive:true});
  for(const width of [320,375,600,704,768,1000,1024,1152,1280,1281,1512]){
   await page.setViewportSize({width,height:1000});await page.evaluate(()=>document.fonts.ready);
   for(const [category,count]of [['all',25],['school',6],['further',9],['science',3],['cs',1],['contest',1],['business',1],['cross',4]]){
    await page.locator('button[data-home-view="courses"]').click();await page.locator('button[data-category="'+category+'"]').click();assert.equal(await page.locator('.subject-card:visible').count(),count);assert.equal(await page.locator('.q-atlas-group:visible').count(),category==='all'?7:1);
    const bounds=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,bar:[...document.querySelectorAll('.q-categories button')].every(e=>e.getBoundingClientRect().right<=e.parentElement.getBoundingClientRect().right+1),links:[...document.querySelectorAll('.subject-card:not([hidden])>.q-paper-entry')].map(e=>{const a=e.getBoundingClientRect(),b=e.closest('.subject-card').getBoundingClientRect();return a.left>=b.left&&a.right<=b.right+1&&e.scrollWidth<=e.clientWidth+1&&(innerWidth>700||a.height>=44);}),header:[...document.querySelector('.qh-site-header').children].filter(e=>getComputedStyle(e).display!=='none').map(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;})}));
    assert(bounds.overflow<=1,width+' overflow '+bounds.overflow);assert(bounds.bar,width+' category bar past its column');assert(bounds.links.every(Boolean),width+' clipped links/touch targets');assert(bounds.header.every(Boolean),width+' clipped header');result.categories++;
    await page.locator('button[data-home-view="map"]').click();assert.equal(await page.locator('#cartoon-knowledge-map .map-panel').count(),['all','cross'].includes(category)?6:1);assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));result.mapViews++;
   }
   await page.locator('button[data-category="all"]').click();await page.locator('button[data-home-view="courses"]').click();
   if([375,1512].includes(width))await page.screenshot({path:path.join(shots,'atlas-en-'+width+'.png')});
   // The shared accessibility checks (scripts/accessibility-audit.cjs), on a phone and a wide screen: text contrast over
   // the observatory and its kicker, keyboard access to scrolling parts, names, heading order and table headers.
   if([375,1512].includes(width))assert.deepEqual(await pageProblems(page),[],width+' Atlas home accessibility');
   assert.equal(await page.getByRole('button',{name:'Explore the knowledge map',exact:true}).count(),1,'map link accessible name follows the visible title');
   await page.locator('.q-atlas-map-link').click();assert.equal(await page.locator('#quidence-home').getAttribute('data-home-view'),'map');await page.locator('button[data-home-view="courses"]').click();result.layouts++;
  }
  await page.locator('.subject-card[data-subject="geometry"] summary').click();assert(await page.locator('.subject-card[data-subject="geometry"] .project-link').isVisible());
  // A language saved by an earlier version, or a lang address parameter, still opens the English group with the exact draft.
  await page.evaluate(()=>localStorage.setItem('quidence_ui_locale_v1','es'));await page.goto(origin+'/?lang=es&group=science&view=courses');await english();assert.equal(await page.locator('.subject-card:visible').count(),3);assert.equal(await page.locator('.q-atlas-group:visible').count(),1);assert.equal((await page.locator('.q-atlas-group:visible h2').textContent()).trim(),'Science');
  assert.equal(await page.locator('#learning-goal').inputValue(),raw);assert.equal(await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1')),saved);assert.equal(await page.evaluate(()=>localStorage.getItem('quidence_ui_locale_v1')),'es','the earlier saved language stays in storage');
  for(const file of ['atlas-observatory.webp','atlas-books.webp','fonts/source-serif-4-400.woff','fonts/source-serif-4-700.woff','fonts/SourceSerif4-OFL.txt'])assert.equal((await page.request.get(origin+'/assets/'+file)).status(),200,file);
  assert.deepEqual(result.errors,[]);assert.deepEqual(result.failedRequests,[]);console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
