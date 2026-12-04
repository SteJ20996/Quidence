'use strict';
// Course graphs on phones. Every lab graph and classroom drawing of the courses built on the shared engine is drawn
// at its default settings and at each end of each control, at two phone widths and one desktop width. The other
// pictures that opt in with data-fit-labels are checked on their pages as they first open. After
// assets/graph-labels.js has fitted them, labels must be readable, stay inside the picture and not cover one another.
// A long label that cannot grow is listed under the picture with a numbered marker; its text must not be lost.
// No line may run through the letters of a label in those pictures, nor in the pictures that change as a learner
// works: every subject of Explain with each control at its ends and in the new case, Think in Motion along its time
// slider, every task of Vectors and every step of the matrix guide (second batch of
// review/accessibility-audit-20261204.md). The course labs are not held to that yet.
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{lowContrastText,labelsCrossedByLines}=require('./accessibility-audit.cjs');
const COURSES=['integrated-science','quantitative','physics-1','physics-2'];
const PAGES=['/courses/coordinate-geometry/','/explain/','/modules/ad01/dist/think/','/modules/ab01/dist/vectors.html','/courses/probability/','/courses/number-theory/','/courses/discrete-math/'];
const SUBJECTS=['linear','statistics','precalculus','game-theory','geometry','algebra-2'];
// Smallest label sizes allowed, in screen pixels. Words need a little more room than numbers and single letters.
const LIMITS={375:{label:9,word:9.5},320:{label:8,word:9.5},1280:{label:11,word:11}};
// Labels still crossed by a line, each waiting for a decision recorded in the audit. Any other crossing fails.
const KNOWN=[
 // Think in Motion: "t (min)" at the right end of the time axis, which the time line reaches at the end of the ride
 // and the new case's curve passes.
 {where:/"Velocity over time"/,text:/^t \(min\)$/,line:/#dc795e|#153f44/},
 // Vectors: on the narrowest phone the "0" at the origin has no room between the "-1" and the two axes, and the
 // vector drawn from the origin passes it.
 {where:/"Coordinate plane\./,text:/^0$/,line:/#087e73|#3658d4|#91a3ba/,width:320},
 // Vectors: a vector drawn from a task's numbers passes through a number on an axis or the other vector's name. In a
 // wide font (the fallback for system-ui where Inter is missing, as in CI) the first task's u also passes the "1".
 {where:/"Coordinate plane\. u = \(2, 1\)\. v = \(−1, 2\)\. "/,text:/^(1|v)$/,line:/#3658d4|#91a3ba/},
 {where:/"Coordinate plane\. u = \(3, −2\)\. "/,text:/^1$/,line:/#087e73/},
 {where:/"Coordinate plane\. u = \(1, 2\)\. v = \(2, 4\)\./,text:/^u$/,line:/#3658d4/},
];
const settle=page=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,50)))));
async function noCrossings(page,selector,where,width,result){
 const found=await page.evaluate(labelsCrossedByLines,{selector});
 const other=found.filter(c=>{const i=KNOWN.findIndex(k=>k.where.test(c.where)&&k.text.test(c.text)&&k.line.test(c.line)&&(!k.width||k.width===width));if(i>=0)result.known[i]=(result.known[i]||0)+1;return i<0;});
 assert.deepEqual(other.map(c=>`"${c.text}" crossed by ${c.line}, ${c.where}`),[],where+' at '+width+' px: a label crossed by a line');
 result.crossingChecks++;
}
// A number hung under an axis (data-gl-hang) grows downwards: the top of its digits stays where it was drawn. An axis
// name hung there may be nudged clear of a number; the crossing check keeps it off the axis.
function risenHangers(selector){
 const out=[];
 for(const t of document.querySelectorAll(selector+' text[data-gl-hang]')){
  if(!t.getBoundingClientRect().width||!/^[−–-]?\d[\d.,]*$/.test(t.textContent.trim()))continue;
  const o=t.dataset.gl?JSON.parse(t.dataset.gl):null,f0=parseFloat(t.getAttribute('font-size')),f=parseFloat(getComputedStyle(t).fontSize);
  const y0=parseFloat(o&&o.y!==null?o.y:t.getAttribute('y')),y=parseFloat(t.getAttribute('y'));
  if(Number.isFinite(f0)&&y-0.72*f<y0-0.72*f0-0.01)out.push(t.textContent.trim());
 }
 return out;
}
// Geometry: the area label inside the rectangle where it fits, else to its left, else under it; clear of its sides.
function areaLabel(){
 const rect=document.querySelector('#plot svg rect[data-gl-within]'),t=rect&&rect.nextElementSibling;
 if(!t||t.localName!=='text')return null;
 const r=rect.getBBox(),b=t.getBBox(),half=parseFloat(getComputedStyle(rect).strokeWidth)/2||0,x=parseFloat(t.getAttribute('x')),y=parseFloat(t.getAttribute('y'));
 const spot=getComputedStyle(t).textAnchor==='end'?'left':y>r.y+r.height?'below':x>r.x&&x<r.x+r.width?'inside':'?';
 const clear=spot==='inside'||spot==='left'&&b.x+b.width<=r.x-half||spot==='below'&&b.y>=r.y+r.height+half;
 return {spot,clear,shown:getComputedStyle(t).display!=='none'};
}
// Explain's key under the linear picture: its entries never overlap and it never runs off the side.
function legendClash(){
 const key=document.querySelector('#plot .plot-legend');if(!key)return null;
 const items=[...key.querySelectorAll('li')].map(li=>li.getBoundingClientRect()),bad=[];
 for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(Math.min(a.right,b.right)-Math.max(a.left,b.left)>0.5&&Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)>0.5)bad.push('entries '+(i+1)+' and '+(j+1)+' overlap');}
 if(key.scrollWidth>key.clientWidth+1)bad.push('the key runs off the side');
 return bad;
}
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
 const result={graphs:0,noted:0,errors:[],crossingChecks:0,known:{},areaSpots:{}};
 try{
  for(const width of [375,320,1280]){
   // Phones of these widths draw two device pixels per CSS pixel; the ink of a label is measured at that density.
   const phone=width<700,ctx=await browser.newContext({viewport:{width,height:900},isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?2:1}),page=await ctx.newPage();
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
    await noCrossings(page,'svg[data-fit-labels]',path,width,result);
   }
   // Explain: each subject as it opens, with each slider at both ends (the rectangle at every width), each choice in
   // each list (the ones changed before stay where they were left), then in the fixed new case.
   for(const subject of SUBJECTS){
    await page.goto(origin+'/explain/#'+subject);await page.reload();
    await page.waitForFunction(()=>{const p=document.getElementById('plot');return p&&p.children.length&&window.QuidenceGraphLabels;});await settle(page);
    const controls=await page.locator('#model-controls input[type=range], #model-controls select').evaluateAll(es=>es.map(e=>({id:e.id,values:e.localName==='select'?[...e.options].map(o=>o.value):
     e.id==='rect-width'?Array.from({length:Math.round((+e.max-+e.min)/(+e.step||1))+1},(_,j)=>String(+e.min+j*(+e.step||1))):[e.min,e.max]})));
    for(const [id,value] of [[null,null],...controls.flatMap(c=>c.values.map(v=>[c.id,v]))]){
     if(id){await page.locator('#'+id).evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));e.dispatchEvent(new Event('change',{bubbles:true}));},value);await settle(page);}
     const where='Explain '+subject+(id?' with '+id+' = '+value:'');
     await noCrossings(page,'#plot',where,width,result);
     assert.deepEqual(await page.evaluate(risenHangers,'#plot'),[],where+' at '+width+' px: a number under the axis rose into it');
     if(subject==='linear')assert.deepEqual(await page.evaluate(legendClash),[],where+' at '+width+' px: the key');
     if(subject==='geometry'){const a=await page.evaluate(areaLabel);assert.ok(a&&a.shown&&a.clear,where+' at '+width+' px: the area label '+JSON.stringify(a));
      if(id==='rect-width')(result.areaSpots[width]=result.areaSpots[width]||{})[value]=a.spot;}
    }
   }
   await page.evaluate(async()=>{const c=await import('/explain/core.js');const at=new Date().toISOString();
    const db=Object.fromEntries([['version',1],...c.ids.map(id=>{const s=c.exampleAttempt(id);s.followSaved={text:'x',raw:'',target:null,matches:null,at};s.followText='x';s.phase=s.reached=3;return [id,[s]];})]);
    if(!c.validDB(db))throw new Error('the new case could not be set up');localStorage.setItem(c.KEY,JSON.stringify(db));});
   for(const subject of SUBJECTS){
    await page.goto(origin+'/explain/#'+subject);await page.reload();
    await page.waitForFunction(()=>{const p=document.getElementById('plot');return p&&p.children.length&&window.QuidenceGraphLabels;});await settle(page);
    await noCrossings(page,'#plot','Explain '+subject+' (new case)',width,result);
    assert.deepEqual(await page.evaluate(risenHangers,'#plot'),[],'Explain '+subject+' (new case) at '+width+' px: a number under the axis rose into it');
   }
   await page.evaluate(()=>localStorage.clear());
   // Think in Motion along its time slider, first ride and new case.
   for(const stage of ['first ride','new case']){
    await page.goto(origin+'/modules/ad01/dist/think/');await page.waitForSelector('#graph');
    if(stage==='new case'){await page.evaluate(async()=>{const m=await import('./model.js');const s=m.initial();s.stage=3;s.claim='yes';s.samples=[{t:1,note:''}];
      s.challenge={mode:'pick',direction:'forward',speed:'faster',reason:'x',hinted:false};if(!m.valid(s))throw new Error('the new case could not be set up');localStorage.setItem(m.KEY,JSON.stringify(s));});
     await page.reload();await page.waitForSelector('#graph');}
    for(const t of ['0','1','2.5','4','5']){
     await page.locator('#time').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},t);await settle(page);
     await noCrossings(page,'#graph','Think in Motion, '+stage+', t = '+t,width,result);
     assert.deepEqual(await page.evaluate(risenHangers,'#graph'),[],'Think in Motion, '+stage+', t = '+t+' at '+width+' px: a number under the axis rose into it');
    }
    await page.evaluate(()=>localStorage.clear());
   }
   // Vectors: every task in its list, as it opens.
   await page.goto(origin+'/modules/ab01/dist/vectors.html');await page.waitForSelector('#plane');await settle(page);
   const tasks=await page.locator('[data-jump]').count();assert.ok(tasks>=8,'Vectors lists its tasks');
   for(let i=0;i<tasks;i++){await page.locator('[data-jump]').nth(i).evaluate(e=>e.click());await settle(page);await noCrossings(page,'#plane','Vectors task '+(i+1),width,result);}
   await page.evaluate(()=>localStorage.clear());
   // The matrix guide at each of its steps, once the step has played.
   await page.goto(origin+'/modules/ab01/dist/matrix.html');await page.waitForLoadState('load');
   for(const sel of['[data-action="open"]','[data-step]']){const x=page.locator(sel).first();if(await x.count()&&await x.isVisible().catch(()=>false)){await x.click();break;}}
   await page.waitForSelector('#guide-svg');
   const steps=await page.locator('[data-guide-step]').count();assert.equal(steps,7,'the matrix guide has seven steps');
   for(let i=0;i<steps;i++){await page.evaluate(i=>window.MatrixGuide.show(i),i);await page.waitForFunction(()=>window.MatrixGuide.read().progress>=1);await settle(page);
    await noCrossings(page,'#guide-svg','Matrix guide step '+(i+1),width,result);}
   await page.evaluate(()=>localStorage.clear());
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
  // How often each known crossing was seen. Some show only in one font (with Inter or with the wider fallback, as in
  // CI); an entry seen in neither has been fixed and can go.
  result.known=KNOWN.map((k,i)=>({text:String(k.text),where:String(k.where).slice(1,40),seen:result.known[i]||0}));
  for(const k of result.known)if(!k.seen)console.error('A known crossing was not seen in this font: '+k.text+' in '+k.where);
  console.log(JSON.stringify(result));
 }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
