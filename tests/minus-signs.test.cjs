'use strict';
// A number shown to a reader takes a true minus sign (U+2212), as the course text writes one; JavaScript writes a
// hyphen-minus, and a figure, readout or label built straight from a number showed "-3" in course labs, question
// figures and the modules (review/minus-signs-20261216.md). These tests draw what the pages draw and read the text a
// reader sees or hears: the text, SVG text and aria-labels. Path data keeps its hyphen-minus, which SVG needs, and is
// not read.
// scripts/test-minus-signs-browser.cjs checks the pages that draw in the browser: the Intuition Lab and the modules.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const G=require('../assets/course-graphs.js'),M=require('../assets/course-models.js'),A=require('../scripts/audit-graphics.cjs');
const {hyphenNegatives,readerText}=require('../scripts/minus-signs.cjs');
const root=path.join(__dirname,'..');

// The pages that draw with a drawer, found by what they load rather than listed: a module that borrows the course labs
// (af01 and ae01 do) is checked with the courses, and a new page is checked when it appears.
function pagesLoading(drawer,dir=root,out=[]){
 for(const e of fs.readdirSync(dir,{withFileTypes:true})){
  if(e.name.startsWith('.')||['node_modules','static-release','archive','review'].includes(e.name))continue;
  const p=path.join(dir,e.name);
  if(e.isDirectory())pagesLoading(drawer,p,out);else if(e.name==='index.html'&&drawer.test(fs.readFileSync(p,'utf8')))out.push(path.relative(root,dir));
 }
 return out.sort();
}
const labPages=()=>pagesLoading(/\/assets\/course-graphs\.js/);
// Every value a control offers, as the page hands it to the lab: a slider's steps, or a menu's values.
function values(c){
 if(c.options)return c.options.map(([v])=>c.numeric?Number(v):v);
 const out=[];for(let k=0;;k++){const v=Number((c.min+k*c.step).toFixed(6));if(v>c.max+1e-9)break;out.push(v);}return out;
}
// The states a lab is drawn in: every combination of its controls when there are at most 400; otherwise each control
// over its whole range with the others at their defaults, every corner of the ranges, and 40 states drawn at random
// (the same ones each run). The labs that simulate (the fox islands with chance on) take tens of milliseconds a state.
function states(lesson){
 const controls=lesson.controls||[],all=controls.map(values),size=all.reduce((n,v)=>n*v.length,1),out=[];
 if(size<=400){const walk=(i,s)=>{if(i===controls.length){out.push(s);return;}for(const v of all[i])walk(i+1,{...s,[controls[i].name]:v});};walk(0,{...lesson.defaults});return out;}
 out.push({...lesson.defaults});
 controls.forEach((c,i)=>{for(const v of all[i])out.push({...lesson.defaults,[c.name]:v});});
 const corners=(i,s)=>{if(i===controls.length){out.push(s);return;}const v=all[i];for(const x of new Set([v[0],v.at(-1)]))corners(i+1,{...s,[controls[i].name]:x});};corners(0,{...lesson.defaults});
 let seed=20261216;const random=()=>(seed=(seed*1103515245+12345)%2147483648)/2147483648;
 for(let n=0;n<40;n++){const s={...lesson.defaults};controls.forEach((c,i)=>{s[c.name]=all[i][Math.floor(random()*all[i].length)];});out.push(s);}
 return out;
}
// A true minus in path data or another geometry attribute would break the drawing: those keep the hyphen-minus.
const GEOMETRY=/\s(d|points|transform|viewBox|x|y|x1|y1|x2|y2|cx|cy|r|rx|ry|dx|dy|width|height)="([^"]*)"/g;
function findings(where,...texts){const out=[];for(const t of texts){for(const part of readerText(t))for(const hit of hyphenNegatives(part))out.push(where+': '+hit);
 for(const m of String(t??'').matchAll(GEOMETRY))if(m[2].includes('−'))out.push(where+': a true minus in '+m[1]+'="'+m[2].slice(0,40)+'"');}return out;}

test('every course lab and question figure signs its negative numbers with a true minus',()=>{
 const pages=labPages(),found=new Set();let drawn=0;
 assert.ok(pages.length>=12,'course lab pages found: '+pages.join(', '));
 for(const id of ['courses/pre-algebra','courses/physics-2','courses/integrated-science','courses/quantitative','modules/af01/dist','modules/ae01/dist'])assert.ok(pages.includes(id),id);
 for(const page of pages){
  const C=require(path.join(root,page,'content.js'));
  C.LESSONS.forEach((lesson,i)=>{
   for(const s of states(lesson)){const r=G.lab(C.MODULE,i,s);drawn++;for(const f of findings(`${page} lesson ${i+1}`,r.graph,r.readout,r.formula,r.note))found.add(f);}
   for(const t of [lesson.predict,...(lesson.checks||[])])if(t&&t.graph)for(const f of findings(`${page} lesson ${i+1} question ${t.id}`,G.task(t.graph)))found.add(f);
  });
 }
 assert.ok(drawn>8000,'lab states drawn: '+drawn);
 assert.deepEqual([...found].slice(0,40),[],found.size+' places');
});

test('every figure the graphics audit draws signs its negative numbers with a true minus',()=>{
 const samples=A.collect(),found=new Set();assert.ok(samples.length>290);
 for(const s of samples)for(const f of findings(s.group+' '+s.name,s.svg))found.add(f);
 assert.deepEqual([...found].slice(0,40),[],found.size+' places');
});

// Foundations, Diagnostics and Projects draw a question's figure, matrix and table with assets/foundation-graphs.js,
// and a saved report draws them again from the definitions it keeps. The banks are the scripts those pages load, so
// an older bank a saved session still names is drawn too, and a new bank is drawn once a page loads it. The graphics
// audit above reads only the SVG of the Foundations banks; a matrix, a payoff table and the Diagnostics figures are
// read here.
test('every figure, matrix and table a question can show signs its negative numbers with a true minus',()=>{
 const F=require('../assets/foundation-graphs.js'),pages=pagesLoading(/assets\/foundation-graphs\.js/),scripts=new Set(),tasks=new Map(),seen=new WeakSet();
 for(const id of ['diagnostics','foundations','projects','reports'])assert.ok(pages.includes(id),id+' in '+pages.join(', '));
 for(const page of pages)for(const m of fs.readFileSync(path.join(root,page,'index.html'),'utf8').matchAll(/<script[^>]*\ssrc="([^"?#]+)/g))scripts.add(path.resolve(root,page,m[1]));
 const walk=v=>{if(!v||typeof v!=='object'||seen.has(v))return;seen.add(v);
  if(typeof v.id==='string'&&(v.visual||v.table||v.matrix||v.referenceVisual))tasks.set(v.id+' '+JSON.stringify([v.visual,v.table,v.matrix,v.referenceVisual]),v);
  for(const k of Object.keys(v))walk(v[k]);};
 // The banks are written to load in Node as well; the page scripts that need a browser (the apps) are not.
 for(const file of scripts)if(/module\.exports/.test(fs.readFileSync(file,'utf8')))walk(require(file));
 const ids=new Set([...tasks.values()].map(t=>t.id));for(const id of ['aa-f11','ab-f09','ac-f14','la-c02','p1-c01'])assert.ok(ids.has(id),id);
 const found=new Set();let drawn=0;
 for(const t of tasks.values()){
  const views=[[320,F.visual(t,320)],[520,F.visual(t,520)]];if(t.referenceVisual)views.push(['reference',F.visual({...t,visual:t.referenceVisual},520)]);
  for(const[w,html]of views){drawn++;for(const f of findings(t.id+' at '+w,html))found.add(f);}
 }
 assert.ok(drawn>=120,'figures drawn: '+drawn);
 assert.deepEqual([...found].slice(0,40),[],found.size+' places');
});

test('a reader is shown a true minus; path data keeps the hyphen-minus SVG needs',()=>{
 assert.equal(M.num(-3),'−3');assert.equal(M.num(-0.25),'−0.25');assert.equal(M.num(2.5),'2.5');assert.equal(M.num(-0),'0');assert.equal(M.num(-0.0001),'0');
 const g=M.cartesian('t',[{label:'y = x',fn:x=>x}],{xmin:-4,xmax:4,ymin:-4,ymax:4});
 assert.match(g,/>−4<\/text>/);assert.doesNotMatch(g,/>-\d/);
 assert.deepEqual(findings('x','<svg><path d="M-3 4L2 -1"/><text x="-2" y="3">−1</text></svg>'),[]);assert.deepEqual(findings('x','<path d="M−3 4"/>'),['x: a true minus in d="M−3 4"']);
 const hits=hyphenNegatives('x = -3 · (-4) · 2026-12-16 · x-axis · QP-50 · 1-2 · −5 · 10⁻³');assert.equal(hits.length,2);assert.ok(hits[0].startsWith('x = -3')&&hits[1].includes('(-4)'));
 assert.deepEqual(readerText('<svg aria-label="From -2"><path d="M-3 4"/><text>-1</text></svg>'),['From -2','-1']);
});

test('rules are written as a book writes them: no + −, no 1x, no 0 terms',()=>{
 assert.equal(M.terms([[2,'x'],[-3,'']]),'2x − 3');assert.equal(M.terms([[1,'x'],[0,'']]),'x');assert.equal(M.terms([[-1,'x'],[2,'']]),'−x + 2');
 assert.equal(M.terms([[0,'x'],[-3,'']]),'−3');assert.equal(M.terms([[0,'x'],[0,'']]),'0');assert.equal(M.terms([[4,''],[-3,'t']]),'4 − 3t');assert.equal(M.terms([[8,''],[1,'t']]),'8 + t');
 const lab=(page,i,s)=>{const C=require(path.join(root,page,'content.js'));return G.lab(C.MODULE,i,{...C.LESSONS[i].defaults,...s});};
 // The legend names the line as a book would; the readout gives m and b.
 assert.match(lab('courses/algebra-1',1,{m:2,b:-3}).graph,/y = 2x − 3/);assert.match(lab('courses/algebra-1',1,{m:-1,b:1}).graph,/y = −x \+ 1/);assert.match(lab('courses/algebra-1',1,{m:0,b:3}).graph,/y = 3</);
 assert.match(lab('courses/physics',0,{velocity:-3,start:4}).graph,/x = 4 − 3t/);assert.match(lab('courses/physics-1',0,{velocity:1,start:8}).graph,/x = 8 \+ t/);
 // A signed number added keeps its brackets, as the lesson writes it.
 assert.match(lab('courses/pre-algebra',0,{start:-3,change:-6}).formula,/−3 \+ \(−6\) = −9/);
 // The function lab shows the values substituted as given, then the simplest form; the figure's title is the simplest.
 const vertex=lab('modules/af01/dist',1,{a:-2,h:-3,k:0});assert.equal(vertex.formula,'y = −2(x − (−3))² + 0 = −2(x + 3)²');assert.match(vertex.graph,/f\(x\) = −2\(x \+ 3\)²/);
 assert.equal(lab('modules/af01/dist',1,{a:1,h:1,k:0}).formula,'y = 1(x − 1)² + 0 = (x − 1)²');
 assert.equal(lab('modules/af01/dist',1,{a:2,h:1.5,k:2.5}).formula,'y = 2(x − 1.5)² + 2.5');
 assert.equal(lab('modules/af01/dist',1,{a:2,h:1,k:-3}).formula,'y = 2(x − 1)² + (−3) = 2(x − 1)² − 3');
 assert.match(lab('modules/af01/dist',0,{kind:'sqrt',k:-3}).formula,/^f\(x\) = √\(x − \(−3\)\) = √\(x \+ 3\); x \+ 3 ≥ 0$/);
 assert.match(lab('modules/af01/dist',0,{kind:'reciprocal',k:0}).formula,/^f\(x\) = 1\/\(x − 0\) = 1\/x; x ≠ 0$/);
});
