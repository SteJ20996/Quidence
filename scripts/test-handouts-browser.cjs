'use strict';
// The handout pages and the topic pages, in all four appearances and from 320 px up: nothing runs off the page or out of
// its card, no accessibility problem, no page error, bold words really look bold, and a keyboard opens the answers.
// Whether the mathematics is right is checked in tests/topics.test.cjs.
const assert=require('node:assert/strict'),{chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{pageProblems}=require('./accessibility-audit.cjs');
const T=require('./build-topics.cjs'),THEMES=['classic','paper','atlas','studio'],WIDTHS=[320,480,768,1280];
const topics=T.SUBJECTS.flatMap(s=>T.load(s).map(t=>({url:`/handouts/${s}/${t.id}/`,problems:t.practice.length}))),lists=['calculus','statistics','linear-algebra'].map(s=>({url:`/handouts/${s}/`,problems:0}));

// Read in the page: what is wider than the window or its card. Text kept for screen readers and for copying takes no room.
function tooWide(){
 const W=document.documentElement.clientWidth,out=[],seen=e=>!e.closest('.t-quiet,.handout-hidden')&&e.getBoundingClientRect().width>1;
 if(document.documentElement.scrollWidth>W)out.push('the page scrolls sideways');
 for(const e of document.querySelectorAll('main *'))if(seen(e)&&e.getBoundingClientRect().right>W+.5)out.push('past the window: '+e.textContent.trim().slice(0,40));
 for(const card of document.querySelectorAll('.t-problem,main section')){const right=card.getBoundingClientRect().right;for(const e of card.querySelectorAll('.t-math *,td,th'))if(seen(e)&&e.getBoundingClientRect().right>right+.5)out.push('outside its card: '+e.textContent.trim().slice(0,40));}
 return [...new Set(out)].slice(0,5);
}
// Read in the page: is bold text drawn heavier than the text around it? A font may use one file for both.
async function boldLooksBold(){
 await document.fonts.ready;
 const main=document.querySelector('main'),b=main.querySelector('p b,p strong');if(!b)return true;
 const c=getComputedStyle(b),canvas=document.createElement('canvas'),g=canvas.getContext('2d',{willReadFrequently:true});canvas.width=600;canvas.height=60;
 const ink=weight=>{g.clearRect(0,0,600,60);g.font=weight+' 32px '+c.fontFamily;g.fillText('Vectors and lead words',4,42);return g.getImageData(0,0,600,60).data.reduce((n,v,i)=>i%4===3?n+v:n,0);};
 return ink(c.fontWeight)>ink(getComputedStyle(b.parentElement).fontWeight)*1.08;
}

(async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']}),problems=[];let states=0;
 try{
  const jobs=[...topics,...lists].flatMap(p=>THEMES.map(theme=>({...p,theme})));
  await Promise.all([0,1,2].map(async()=>{
   for(let job;(job=jobs.shift());){
    const {url,theme}=job,context=await browser.newContext({viewport:{width:1280,height:900},reducedMotion:'reduce'}),page=await context.newPage(),where=()=>`${url} ${theme} ${page.viewportSize().width}`;
    page.on('pageerror',e=>problems.push(where()+': '+e.message));page.on('console',m=>{if(m.type()==='error')problems.push(where()+': '+m.text());});
    await page.addInitScript(t=>localStorage.setItem('quidence_ui_theme_v1',t),theme);
    await page.goto(origin+url);await page.evaluate(()=>document.fonts.ready);
    assert.equal(await page.evaluate(()=>document.documentElement.dataset.uiTheme),theme);
    assert.equal(await page.locator('h1').count(),1,url);
    assert.equal(await page.locator('link[rel="canonical"]').count(),1,url+' has one canonical link');
    if(job.problems){
     assert.equal(await page.locator('.t-problem').count(),job.problems,url);
     if(!await page.evaluate(boldLooksBold))problems.push(where()+': bold words look like the text around them');
     // The first answer opens and closes from the keyboard.
     const answer=page.locator('.t-problem details').first();assert.equal(await answer.getAttribute('open'),null,url+' answers start closed');
     await answer.locator('summary').focus();await page.keyboard.press('Enter');assert.equal(await answer.evaluate(d=>d.open),true,url);
    }
    await page.evaluate(()=>document.querySelectorAll('main details').forEach(d=>{d.open=true;}));
    for(const width of WIDTHS){
     await page.setViewportSize({width,height:900});await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));states++;
     for(const x of await page.evaluate(tooWide))problems.push(where()+': '+x);
     if(width===320||width===1280)for(const x of await pageProblems(page))problems.push(where()+': '+x);
    }
    await context.close();
   }
  }));
  // Without scripts the explanations, the formulas and the answers are still there.
  const bare=await (await browser.newContext({javaScriptEnabled:false})).newPage();
  for(const {url,problems:n} of topics){await bare.goto(origin+url);assert.equal(await bare.locator('.t-problem details').count(),n,url);assert.ok((await bare.locator('main').textContent()).length>2500,url+' has its text in the HTML');}
  assert.deepEqual(problems,[]);
  console.log(JSON.stringify({pages:topics.length+lists.length,states,problems:problems.length}));
 }finally{await browser.close();await new Promise(r=>server.close(r));}
})().catch(e=>{console.error(e);process.exitCode=1;});
