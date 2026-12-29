'use strict';
// Signed numbers on the pages that draw in the browser: the Intuition Lab and the modules' own drawings. A number
// shown to a reader takes a true minus sign (U+2212), as the course text writes one (review/minus-signs-20261216.md).
// tests/minus-signs.test.cjs draws the course labs and the graphics audit's figures in Node; this suite opens the
// pages, drives them, and reads what a reader sees or hears: text, SVG text, aria-labels, aria-valuetext, titles and
// alt text. Code listings and what learners type are not read. Its pages are found by the drawing scripts they load,
// not listed: a page that starts loading one is driven with it.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{chromium}=require('playwright'),{createServer}=require('../backend/server.cjs');
const {hyphenNegatives}=require('./minus-signs.cjs'),D=require('../intuition/data.js');
const root=path.join(__dirname,'..');
const DRAWERS=['intuition/lab.js','modules/ad01/dist/graphs.js','modules/ad01/dist/think/app.js','modules/aa01/dist/integrated.js','modules/ab01/dist/matrix.js','modules/ab01/dist/matrix-methods.js','modules/ab01/dist/app.js'];
// Every page and the drawing scripts it loads, each script's address resolved from the page's own folder.
function pages(dir=root,out=new Map()){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  if(e.name.startsWith('.')||['node_modules','static-release','archive','review'].includes(e.name))continue;
  const p=path.join(dir,e.name);if(e.isDirectory()){pages(p,out);continue;}if(!e.name.endsWith('.html'))continue;
  const here=path.relative(root,dir),loads=[...fs.readFileSync(p,'utf8').matchAll(/<script[^>]+src="([^"?#]+)/g)].map(m=>path.posix.normalize(path.posix.join(here.split(path.sep).join('/'),m[1]))).filter(s=>DRAWERS.includes(s));
  if(loads.length)out.set(path.relative(root,p).split(path.sep).join('/'),loads);
 }
 return out;
}
// What a reader sees or hears under a selector, read in the page.
function read(selector){
 const top=document.querySelector(selector)||document.body,SKIP=new Set(['SCRIPT','STYLE','TEMPLATE','NOSCRIPT','CODE','PRE','KBD','SAMP','TEXTAREA']);
 const skipped=n=>{for(let e=n;e&&e.nodeType===1;e=e.parentElement)if(SKIP.has(e.tagName.toUpperCase()))return true;return false;};
 const out=[],walk=document.createTreeWalker(top,NodeFilter.SHOW_TEXT);
 for(let n;(n=walk.nextNode());)if(n.nodeValue.trim()&&!skipped(n.parentElement))out.push(n.nodeValue);
 for(const e of [top,...top.querySelectorAll('*')])if(!skipped(e))for(const a of ['aria-label','aria-valuetext','title','alt'])if(e.hasAttribute(a))out.push(e.getAttribute(a));
 return out;
}

(async()=>{
 const found=new Set(),errors=[],drawn={};let states=0;
 const map=pages();
 for(const file of DRAWERS)assert.ok([...map.values()].some(l=>l.includes(file)),'a page loads '+file);
 for(const page of ['intuition/index.html','modules/ad01/dist/index.html','modules/ad01/dist/think/index.html','modules/aa01/dist/index.html','modules/ab01/dist/matrix.html','modules/ab01/dist/vectors.html'])assert.ok(map.has(page),page);
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const check=async(p,where,selector='body')=>{states++;for(const text of await p.evaluate(read,selector))for(const hit of hyphenNegatives(text))found.add(where+': '+hit);};
 // Each range control on the page at its ends and through its steps (up to 25 of them), as a reader moves it.
 const sweep=async(p,where)=>{
  const ranges=await p.evaluate(()=>[...document.querySelectorAll('input[type=range]')].filter(r=>r.offsetParent&&!r.disabled).map(r=>({id:r.id,min:+r.min,max:+r.max,step:+r.step||1})));
  for(const r of ranges){if(!r.id)continue;const n=Math.round((r.max-r.min)/r.step),every=Math.max(1,Math.ceil(n/24));
   for(let k=0;k<=n;k+=every){const v=Number((r.min+k*r.step).toFixed(6));await p.evaluate(([id,v])=>{const s=document.getElementById(id);if(!s)return;s.value=String(v);s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));},[r.id,v]);await check(p,`${where} #${r.id}=${v}`);}
   await p.evaluate(([id,v])=>{const s=document.getElementById(id);if(!s)return;s.value=String(v);s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));},[r.id,r.max]);await check(p,`${where} #${r.id}=${r.max}`);}
 };
 try{
  for(const [page,loads] of map){
   const context=await browser.newContext({viewport:{width:1280,height:900}}),p=await context.newPage();p.on('pageerror',e=>errors.push(page+': '+e.message));
   const url=origin+'/'+page.replace(/index\.html$/,'');
   await p.goto(url,{waitUntil:'load'});await p.waitForTimeout(150);await check(p,page+' (opening state)');await sweep(p,page);
   // The Intuition Lab: every question, through its prediction, with the slider at every step, then its check and
   // revisit steps, where some questions work their own numbers.
   if(loads.includes('intuition/lab.js')){
    for(const d of D){
     await p.goto(url+'#'+d.id,{waitUntil:'load'});await p.waitForSelector('#predict-form,#to-explore',{timeout:8000});
     if(await p.$('#predict-form')){await p.check('#predict-form input[name=prediction][value="0"]');await p.fill('#reason','A first idea.');await p.evaluate(()=>document.querySelector('#predict-form').requestSubmit());}else await p.click('#to-explore');
     await p.waitForSelector('#variable',{timeout:8000});
     const [lo,hi,st]=d.range;for(let v=lo;v<=hi+1e-9;v=Math.round((v+st)*1e6)/1e6){await p.evaluate(v=>{const s=document.querySelector('#variable');s.value=String(v);s.dispatchEvent(new Event('input',{bubbles:true}));},v);await check(p,`${page}#${d.id} value ${v}`,'#app');}
     await p.evaluate(v=>{const s=document.querySelector('#variable');s.value=String(v);s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}));},lo);
     if(await p.$('#to-check')){await p.click('#to-check');await p.waitForTimeout(60);await check(p,`${page}#${d.id} check step`,'#app');
      if(await p.$('#to-revisit')){await p.click('#to-revisit');await p.waitForTimeout(60);await check(p,`${page}#${d.id} revisit step`,'#app');}}
    }
    drawn.intuition=D.length;
   }
   // The Calculus module's graphs, called over the lessons' slider ranges.
   if(loads.includes('modules/ad01/dist/graphs.js')){
    drawn.calculus=await p.evaluate(()=>{const G=window.AD01Graphs,M=window.AD01Math,host=document.createElement('div');host.id='minus-ad01';document.body.appendChild(host);
     const R=(a,b,s)=>{const o=[];for(let v=a;v<=b+1e-9;v=Math.round((v+s)*1e6)/1e6)o.push(v);return o;},parts=new Set(),add=f=>{try{const s=f();if(s)parts.add(s);}catch(e){}};
     const fns=Object.keys(M.FUNCTIONS||{});
     for(const kind of ['nines','hole','jump','wiggle'])for(const d of R(-2.3,-.3,.4))for(const side of [1,-1])for(const eps of [null,.1,.01])add(()=>G.limits(kind,10**d,side,eps));
     for(const n of R(1,12,1))add(()=>G.limits('nines',n,1,.01));
     for(const id of fns)for(const a of R(-2,2,.5))for(const h of [1,.5,.1,.001])for(const s of [1,-1])for(const show of [false,true])add(()=>G.derivative(id,a,s*h,show));
     for(const id of fns)for(const b of [.25,.5,1,1.5,2])for(const n of [2,8,64])for(const m of ['left','right','midpoint'])add(()=>G.integral(id,b,n,m));
     for(const x of R(-2,2,.25))for(const h of [.02,.5,1])for(const s of [1,-1])add(()=>G.connection(x,s*h));
     for(const c of R(-2,2,.1))add(()=>G.kinds('family',c));
     for(const fn of Object.keys(M.TAILS||{}))for(const b of [1,10,100,1000])add(()=>G.kinds('tail',0,fn,b));
     const C=window.AD01Content;for(const l of (C&&C.LESSONS)||[])for(const t of [l.predict,...(l.checks||[])])if(t&&t.graph)add(()=>G.task(t.graph));
     host.innerHTML=[...parts].join('');return parts.size;});
    await check(p,page+' graphs','#minus-ad01');
   }
   // The Algebra module's function previews, with negative inputs, and its equation drawings.
   if(loads.includes('modules/aa01/dist/integrated.js')){
    drawn.algebra=await p.evaluate(()=>{const I=window.QuidenceIntegrated,S=window.QuidenceSketch,host=document.createElement('div');host.id='minus-aa01';document.body.appendChild(host);const parts=new Set();
     for(const id of Object.keys((S&&S.functions)||{}))for(const a of [{x1:-2,x2:0,x3:2},{x1:-3,x2:-1,x3:1},{x1:-0.5,x2:0.5,x3:1.5},{x1:-50,x2:50,x3:0}])for(const c of [false,true]){try{const s=I.preview(id,a,c);if(s)parts.add(s);}catch(e){}}
     for(const stage of [0,1,2,3,4,5]){try{const s=I.equationDrawing(stage);if(s)parts.add(s);}catch(e){}}
     host.innerHTML=[...parts].join('');return parts.size;});
    await check(p,page+' previews','#minus-aa01');
   }
   // The matrix planes: the guide's seven steps, then each preset the free exploration offers.
   if(loads.includes('modules/ab01/dist/matrix.js')){
    for(const sel of ['[data-action="open"]','[data-step]']){const x=p.locator(sel).first();if(await x.count()&&await x.isVisible().catch(()=>false)){await x.click();break;}}
    if(await p.$('#guide-svg'))for(let i=0;i<await p.locator('[data-guide-step]').count();i++){await p.evaluate(i=>window.MatrixGuide.show(i),i);await p.waitForFunction(()=>window.MatrixGuide.read().progress>=1);await check(p,`${page} guide step ${i+1}`);}
    if(await p.$('#explore-mode'))await p.click('#explore-mode');
    const presets=await p.$$eval('[data-preset]',b=>b.map(x=>x.dataset.preset));
    for(const id of presets){await p.click(`[data-preset="${id}"]`);await p.waitForTimeout(40);await check(p,`${page} preset ${id}`);await sweep(p,`${page} preset ${id}`);}
    drawn.matrix=presets.length;
   }
   await context.close();
  }
 }finally{await browser.close();server.close();}
 assert.deepEqual(errors,[]);
 assert.ok(drawn.intuition>=20&&drawn.calculus>500&&drawn.algebra>10&&drawn.matrix>=3,JSON.stringify(drawn));
 assert.deepEqual([...found].slice(0,40),[],found.size+' places');
 console.log(JSON.stringify({result:'passed',pages:[...map.keys()],states,drawn}));
})().catch(e=>{console.error(e);process.exit(1);});
