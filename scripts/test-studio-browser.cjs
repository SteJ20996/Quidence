'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {chooseTheme}=require('./theme-choice.cjs');
// The shared contrast measure (scripts/accessibility-audit.cjs): it counts the shapes and backgrounds behind each line
// of text, not only the element's own background.
const {lowestContrast,pageProblems}=require('./accessibility-audit.cjs');
// Homepage landmarks in every appearance: one labelled aside for the closing links, one "Knowledge Map" region, and
// course groups named only while they hold course cards (Atlas moves the cards into its own named groups).
async function landmarks(page,theme){
 assert.equal(await page.getByRole('complementary',{name:'More from Quidence',exact:true}).count(),1,theme+' closing links aside');
 const s=await page.evaluate(()=>({map:document.querySelectorAll('[aria-label="Knowledge Map"]').length,guide:document.querySelector('.q-map-guide').tagName,shell:document.getElementById('knowledge-map').hasAttribute('aria-label'),
  groups:[...document.querySelectorAll('section.catalogue-group')].map(g=>[g.getAttribute('aria-labelledby'),g.querySelector('h2').id,g.querySelectorAll('.subject-card').length]),
  heading:(h=>getComputedStyle(h).display!=='none'&&getComputedStyle(h.parentElement).display!=='none')(document.getElementById('practice-heading'))}));
 assert.deepEqual([s.map,s.guide,s.shell],[1,'DIV',false],theme+' map landmark');
 for(const [labelledby,id,cards]of s.groups)assert.equal(labelledby,theme==='atlas'&&!cards?null:id,theme+' '+id);
 assert(s.heading,theme+' course view h2 stays available to screen readers');
}
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;
 const result={layouts:0,categories:0,themeRoundTrips:0,errors:[],failedRequests:[]};
 try{
  browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
  const context=await browser.newContext(),page=await context.newPage(),origin='http://127.0.0.1:'+server.address().port;
  page.on('pageerror',e=>result.errors.push(e.message));page.on('response',r=>{if(r.status()>=400)result.failedRequests.push(r.status()+' '+r.url());});
  // The site is English only: no language control exists, and an earlier saved language changes nothing.
  const english=async()=>{await page.waitForFunction(()=>window.QuidenceI18n?.locale==='en');assert.equal(await page.locator('html').getAttribute('lang'),'en');assert.equal(await page.locator('#quidence-language,#language,.language-toolbar,[data-language-host]').count(),0,'no language control');};
  await page.goto(origin+'/?lang=en');await english();
  assert.equal(await page.locator('html').getAttribute('data-ui-theme'),'studio','new visitor starts in Studio');
  await page.evaluate(()=>window.originalFormNodes=['learning-goal','request-subject','goal-include-report'].map(id=>document.getElementById(id)));
  const originalLinks=await page.locator('.subject-card').evaluateAll(es=>Object.fromEntries(es.map(e=>[e.dataset.subject,[...e.querySelectorAll('a')].map(a=>a.getAttribute('href'))])));
  await chooseTheme(page,'studio');
  assert.equal(await page.locator('.q-paper-category-icon').count(),8,'category decorations stay in the eight filter buttons');
  await page.locator('#request-subject').selectOption('geometry');
  const raw='Geometry: −1/3\n原始答案 <keep>  x² = 9';await page.locator('#learning-goal').fill(raw);await page.locator('#learning-goal').blur();
  await page.locator('.q-paper-options>summary').click();await page.locator('#goal-include-report').check();
  const stored=await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1'));
  await page.locator('#goal-copy').click();
  // Clipboard may be unavailable in a browser: the existing selected fallback still contains the exact work.
  await page.waitForFunction(()=>/cop|select/i.test(document.getElementById('goal-status').textContent));
  assert.match(await page.locator('#goal-status').textContent(),/cop|Copy|select/i);
  for(const theme of ['classic','paper','atlas','studio','paper','studio']){
   await chooseTheme(page,theme);
   assert.equal(await page.locator('#learning-goal').inputValue(),raw);
   assert.equal(await page.locator('#request-subject').inputValue(),'geometry');
   assert.equal(await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1')),stored);
   assert.equal(await page.locator('#goal-include-report').isChecked(),true);
   assert.deepEqual(await page.locator('.subject-card').evaluateAll(es=>Object.fromEntries(es.map(e=>[e.dataset.subject,[...e.querySelectorAll('a')].map(a=>a.getAttribute('href'))]))),originalLinks);
   assert.equal(await page.locator('#goal-include-report').count(),1);assert(await page.evaluate(()=>originalFormNodes.every(el=>el===document.getElementById(el.id))),'original form nodes survive theme switches');assert.equal(await page.locator('.qf-request-heading:visible').count(),1);await landmarks(page,theme);result.themeRoundTrips++;
  }
  await page.reload();await english();assert.equal(await page.locator('#learning-goal').inputValue(),raw);assert.equal(await page.locator('#request-subject').inputValue(),'geometry');
  // A language saved by an earlier version, or a lang address parameter, still opens the English page with the exact draft.
  await page.evaluate(()=>localStorage.setItem('quidence_ui_locale_v1','es'));await page.goto(origin+'/?lang=es');await english();
  assert.equal(await page.locator('#learning-goal').inputValue(),raw);assert.equal(await page.locator('#request-subject').inputValue(),'geometry');assert.equal(await page.evaluate(()=>localStorage.getItem('cluevera_learning_goal_v1')),stored);
  assert.equal(await page.evaluate(()=>localStorage.getItem('quidence_ui_locale_v1')),'es','the earlier saved language stays in storage');
  const shots=path.join(__dirname,'../review/studio-screenshots');fs.mkdirSync(shots,{recursive:true});
  for(const width of [320,375,600,768,900,1024,1100,1101,1512,1920]){
   await page.setViewportSize({width,height:1000});await page.evaluate(()=>document.fonts.ready);
   for(const [category,count]of [['all',25],['school',6],['further',9],['science',3],['cs',1],['contest',1],['business',1],['cross',4]]){
    await page.locator('button[data-home-view="courses"]').click();await page.locator('button[data-category="'+category+'"]').click();assert.equal(await page.locator('.subject-card:visible').count(),count);assert.equal(await page.locator('.q-studio-cover:visible').count(),count);assert.equal(await page.locator('.q-paper-cover:visible,.q-atlas-cover:visible,.q-cartoon-cover:visible').count(),0);
    assert(await page.evaluate(()=>{const ids=[...document.querySelectorAll('[id]')].map(e=>e.id);return ids.length===new Set(ids).size;}),'SVG and form IDs stay unique');
    const bounds=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-innerWidth,bar:[...document.querySelectorAll('.q-categories button')].every(e=>e.getBoundingClientRect().right<=e.parentElement.getBoundingClientRect().right+1),links:[...document.querySelectorAll('.subject-card:not([hidden])>.q-paper-entry')].map(e=>{const a=e.getBoundingClientRect(),b=e.closest('.subject-card').getBoundingClientRect();return a.left>=b.left&&a.right<=b.right+1&&e.scrollWidth<=e.clientWidth+1;}),header:[...document.querySelector('.qh-site-header').children].filter(e=>getComputedStyle(e).display!=='none').map(e=>{const r=e.getBoundingClientRect();return r.left>=0&&r.right<=innerWidth+1;})}));
    assert(bounds.overflow<=1,width+' overflow');assert(bounds.bar,width+' category bar past its column');assert(bounds.links.every(Boolean),width+' clipped links');assert(bounds.header.every(Boolean),width+' clipped header');result.categories++;
   }
   await page.locator('button[data-category="all"]').click();
   // The shared accessibility checks (scripts/accessibility-audit.cjs) on a phone and a wide screen, in both views.
   if([375,1512].includes(width))assert.deepEqual(await pageProblems(page),[],width+' courses view accessibility');
   if([375,1512].includes(width))await page.screenshot({path:path.join(shots,'studio-en-'+width+'.png'),fullPage:width===1512});
   assert.equal(await page.locator('.q-studio-footer:visible').count(),1);
   assert.match(await page.locator('.q-paper-records').textContent(),/My records/);
   if(width===1512)assert(await lowestContrast(page,'.q-paper-options>summary')>=4.5,'options summary contrast');
   await page.locator('button[data-home-view="map"]').click();assert.equal(await page.locator('#cartoon-knowledge-map .map-panel').count(),6);
   if(width===1512)assert(await lowestContrast(page,'#cartoon-knowledge-map .node-kind')>=4.5,'map node label contrast');if([375,1512].includes(width))assert.deepEqual(await pageProblems(page),[],width+' map view accessibility');assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
   await page.locator('button[data-home-view="courses"]').click();result.layouts++;
  }
  await page.locator('.subject-card[data-subject="geometry"] summary').click();assert(await page.locator('.subject-card[data-subject="geometry"] .project-link').isVisible());
  for(const path of ['/assets/geometric-studio.css','/assets/studio-art.js','/assets/studio-home.js','/assets/fonts/nunito-600.woff','/assets/fonts/nunito-900.woff'])assert.equal((await page.request.get(origin+path)).status(),200,path);
  assert.deepEqual(result.errors,[]);assert.deepEqual(result.failedRequests,[]);console.log(JSON.stringify(result));
 }finally{await browser?.close();await new Promise(r=>server.close(r));}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
