'use strict';
// Course graphs on phones. Every lab graph and classroom drawing of the courses built on the shared engine is drawn
// at its default settings and at each end of each control, at two phone widths and one desktop width. The other
// pictures that opt in with data-fit-labels are checked on their pages as they first open. After
// assets/graph-labels.js has fitted them, labels must be readable, stay inside the picture and not cover one another.
// A long label that cannot grow is listed under the picture with a numbered marker; its text must not be lost.
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{lowContrastText}=require('./accessibility-audit.cjs');
const COURSES=['integrated-science','quantitative','physics-1','physics-2'];
const PAGES=['/courses/coordinate-geometry/','/explain/','/modules/ad01/dist/think/','/modules/ab01/dist/vectors.html','/courses/probability/','/courses/number-theory/','/courses/discrete-math/'];
// Smallest label sizes allowed, in screen pixels. Words need a little more room than numbers and single letters.
const LIMITS={375:{label:9,word:9.5},320:{label:8,word:9.5},1280:{label:11,word:11}};
function inspect(selector){
 const out=[];
 for(const svg of document.querySelectorAll(selector)){
  const r=svg.getBoundingClientRect();if(!r.width)continue;
  const v=svg.viewBox.baseVal,k=r.width/v.width,sc=svg.getCTM();
  const T=[...svg.querySelectorAll('text')].filter(t=>t.getBoundingClientRect().width>0&&t.getBBox().width>0).map(t=>{
   const b=t.getBBox(),m=sc.inverse().multiply(t.getCTM());
   const p=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f]);
   const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);
   return{s:t.textContent.trim(),x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys),px:parseFloat(getComputedStyle(t).fontSize)*k};});
  const over=[];for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){const a=T[i],b=T[j],w=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),h=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);if(w>1&&h>1&&w*h>0.15*Math.min((a.x1-a.x0)*(a.y1-a.y0),(b.x1-b.x0)*(b.y1-b.y0)))over.push(a.s+' / '+b.s);}
  const outside=T.filter(t=>t.x0<v.x-1||t.x1>v.x+v.width+1||t.y0<v.y-1||t.y1>v.y+v.height+1).map(t=>t.s);
  // Every hidden label must appear, word for word, in the list under its picture.
  const list=svg.parentElement.querySelector(':scope > ol.graph-notes'),listed=list?list.textContent:'';
  const hidden=[...svg.querySelectorAll('text[data-gl]')].filter(t=>getComputedStyle(t).display==='none').map(t=>t.textContent.trim());
  out.push({title:(svg.querySelector('title')||{}).textContent||svg.getAttribute('aria-label')||svg.id||'picture',labels:T.map(t=>({s:t.s,px:t.px})),over,outside,lost:hidden.filter(s=>!listed.includes(s)),notes:list?list.children.length:0});
 }
 return out;
}
function check(g,where,width,result){
 const limit=LIMITS[width];
 assert.deepEqual(g.over,[],where+' has labels covering one another');
 assert.deepEqual(g.outside,[],where+' has labels outside the picture');
 assert.deepEqual(g.lost,[],where+' hid a label without listing it');
 for(const l of g.labels){const word=/[A-Za-z]{3}/.test(l.s);assert.ok(l.px>=(word?limit.word:limit.label)-0.05,where+': "'+l.s+'" is '+l.px.toFixed(1)+' px');}
 if(width===1280)assert.equal(g.notes,0,where+' lists labels on a wide screen');
 result.graphs++;result.noted+=g.notes?1:0;
}
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const result={graphs:0,noted:0,errors:[]};
 try{
  for(const width of [375,320,1280]){
   const phone=width<700,ctx=await browser.newContext({viewport:{width,height:900},isMobile:phone,hasTouch:phone}),page=await ctx.newPage();
   page.on('pageerror',e=>result.errors.push(e.message));
   for(const course of COURSES){
    await page.goto(origin+'/courses/'+course+'/');await page.waitForFunction(()=>window.QuidenceCourseGraphs&&window.QuidenceCourseContent&&window.QuidenceGraphLabels);
    const count=await page.evaluate(()=>{
     const C=window.QuidenceCourseContent,G=window.QuidenceCourseGraphs,host=document.createElement('div');host.id='phone-graphs';
     (document.querySelector('main')||document.body).appendChild(host);let html='';
     C.LESSONS.forEach((l,i)=>{const states=[JSON.parse(JSON.stringify(l.defaults))];
      for(const c of l.controls||[])if(Number.isFinite(c.min)&&Number.isFinite(c.max))for(const end of [c.min,c.max])states.push({...JSON.parse(JSON.stringify(l.defaults)),[c.name]:end});
      for(const s of states){try{html+='<div class="lab-graphs">'+G.lab(C.MODULE,i,s).graph+'</div>';}catch(e){/* a state the lab does not draw */}}
      html+=G.investigation(C.MODULE,i)||'';});
     host.innerHTML=html;return host.querySelectorAll('svg.course-model-graph').length;});
    assert.ok(count>0,course+' draws graphs');
    // The fitter runs on the next animation frame after the graphs are added.
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,50)))));
    const graphs=await page.evaluate(inspect,'#phone-graphs svg.course-model-graph');
    for(const g of graphs){
     const where=course+' at '+width+' px: '+g.title;
     check(g,where,width,result);
    }
    // Every label is readable against what is drawn behind it, in every state drawn (WCAG 1.4.3).
    assert.deepEqual((await lowContrastText(page,'#phone-graphs')).map(x=>`"${x.text}" ${x.ratio} < ${x.need}: ${x.fg} on ${x.bg}`),[],course+' at '+width+' px: label contrast');
    await page.evaluate(()=>document.getElementById('phone-graphs').remove());
   }
   // Pictures on their own pages, as the page first opens (the first lab or lesson opened where there is one).
   for(const path of PAGES){
    await page.goto(origin+path);await page.waitForFunction(()=>window.QuidenceGraphLabels);
    for(const sel of['[data-action="open"]','[data-step]']){const x=page.locator(sel).first();if(await x.count()&&await x.isVisible().catch(()=>false)){await x.click();break;}}
    await page.waitForSelector('svg[data-fit-labels]');
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,50)))));
    const pictures=await page.evaluate(inspect,'svg[data-fit-labels]');assert.ok(pictures.length,path+' shows a picture');
    for(const g of pictures)check(g,path+' at '+width+' px: '+g.title,width,result);
    assert.deepEqual((await lowContrastText(page,'svg[data-fit-labels]')).map(x=>`"${x.text}" ${x.ratio} < ${x.need}: ${x.fg} on ${x.bg}`),[],path+' at '+width+' px: label contrast');
   }
   await ctx.close();
  }
  // Algorithms on a phone: the route map is a list by level, and as the steps run, the flowchart keeps the
  // current box in view (a box wider than the screen keeps its middle in view).
  {const ctx=await browser.newContext({viewport:{width:375,height:900},isMobile:true,hasTouch:true}),page=await ctx.newPage();page.on('pageerror',e=>result.errors.push(e.message));
   await page.goto(origin+'/courses/algorithms/');await page.waitForSelector('#app:not([hidden])');
   assert.equal(await page.locator('#map').isVisible(),false,'the wide route map is hidden on a phone');
   const keys=await page.locator('#map-list [data-open]').evaluateAll(b=>b.map(x=>x.dataset.open));assert.equal(keys.length,16);
   const nums=await page.locator('#map-list section').evaluateAll(s=>s.map(x=>[...x.querySelectorAll('.num')].map(n=>+n.textContent.slice(1))));
   for(const row of nums)assert.deepEqual(row,[...row].sort((a,b)=>a-b),'each level lists its algorithms in number order');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+2),false,'no sideways page scroll');
   for(const key of keys){
    await page.locator(`#map-list [data-open="${key}"]`).click();await page.waitForSelector(`#map-list [data-open="${key}"][aria-current="true"]`);
    for(let i=0;i<25;i++){
     const opt=page.locator('[data-opt]:visible').first();if(await opt.count())await opt.click();
     const next=page.locator('#b-next');if(!(await next.count())||await next.isDisabled()){if(await page.locator('[data-opt]:visible').count())continue;break;}
     await next.click();
     const r=await page.evaluate(()=>{const f=document.getElementById('flow'),n=f&&f.querySelector('.fn.cur'),sizes=[...f.querySelectorAll('text')].filter(t=>t.getBoundingClientRect().width).map(t=>parseFloat(getComputedStyle(t).fontSize)*t.getScreenCTM().a);
      if(!n)return{min:Math.min(...sizes),out:false};const fr=f.getBoundingClientRect(),nr=n.getBoundingClientRect(),wide=nr.right-nr.left>fr.right-fr.left-32,c=(nr.left+nr.right)/2;
      return{min:Math.min(...sizes),out:wide?c<fr.left||c>fr.right:nr.left<fr.left-1||nr.right>fr.right+1,node:n.dataset.node};});
     assert.equal(r.out,false,key+' step '+(i+1)+': the current box '+r.node+' is off screen');assert.ok(r.min>=11-0.05,key+': flowchart text at '+r.min.toFixed(1)+' px');result.algorithmSteps=(result.algorithmSteps||0)+1;}
   }
   await ctx.close();}
  assert.deepEqual(result.errors,[]);
  console.log(JSON.stringify(result));
 }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
