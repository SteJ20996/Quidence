'use strict';
// Course graphs on phones. Every lab graph and classroom drawing of the courses built on the shared engine is drawn
// at its default settings and at each end of each control, at two phone widths and one desktop width, in the
// containers the course page draws them in. The other
// pictures that opt in with data-fit-labels are checked on their pages as they first open. After
// assets/graph-labels.js has fitted them, labels must be readable, stay inside the picture and not cover one another.
// A long label that cannot grow is listed under the picture with a numbered marker; its text must not be lost.
// No line may run through the letters of a label in those pictures, in the course labs, nor in the pictures that
// change as a learner works: every subject of Explain with each control at its ends and in the new case, Think in
// Motion at every step of its time slider, every task of Vectors (follow-up tasks, dragged endpoints and coefficients
// too) and every step of the matrix guide (second to fourth batches of review/accessibility-audit-20261204.md). A
// label with a halo in the colour behind the picture counts as clear of the lines drawn before it. In the course
// pictures, every object drawn in a scene must reach 3:1 against the paper by its outline or its fill
// (review/course-art-20261205.md).
const assert=require('node:assert/strict');
const {chromium}=require('playwright'),{createServer}=require('../backend/server.cjs'),{lowContrastText,labelsCrossedByLines,faintObjects}=require('./accessibility-audit.cjs');
const COURSES=['integrated-science','quantitative','physics-1','physics-2'];
const PAGES=['/courses/coordinate-geometry/','/explain/','/modules/ad01/dist/think/','/modules/ab01/dist/vectors.html','/courses/probability/','/courses/number-theory/','/courses/discrete-math/'];
const SUBJECTS=['linear','statistics','precalculus','game-theory','geometry','algebra-2'];
// Smallest label sizes allowed, in screen pixels. Words need a little more room than numbers and single letters.
// The tablet width is used for Vectors only.
const LIMITS={375:{label:9,word:9.5},320:{label:8,word:9.5},768:{label:9.5,word:9.5},1280:{label:11,word:11}};
// A picture's title or a label matches an entry's string word for word, or its pattern.
const same=(p,s)=>p instanceof RegExp?p.test(s):p===s;
// Labels still crossed by a line, each waiting for a fix, as {where, text, line, width} (patterns for the picture's
// title, the label and the line's colour; width if only at one width). Any other crossing fails. The fourth batch
// left none, but the course pictures were then drawn wider than the course page draws them (339 px wide on a 375 px
// phone, not 301). Drawn as wide as a learner sees them, the course pictures below cross labels on the narrower
// phone, and one at 375 px with CI's fallback font (review/course-art-20261205.md, "The phone listing check").
const KNOWN=[
 // Quantitative Reasoning: numbers along the axis crossed by the bars or by the average line.
 {where:/ in "Where the first of \d+ special cards lies in \d+"$/,text:/^\d+$/,line:/^(rect #8b70d0|path #b4441f)$/,width:320},
 {where:/ in "When HH and HT first appear"$/,text:/^\d+$/,line:/^path #(b4441f|6542c0)$/,width:320},
 {where:/ in "How many of \d+ people draw their own name"$/,text:/^1$/,line:/^path #b4441f$/,width:320},
 {where:/ in "Reaching 20 points before 0, at \d+% a round"$/,text:/^[05]$/,line:/^path #6542c0$/,width:320},
 // Integrated Science.
 {where:/ in "Watching the Moon each evening"$/,text:/^south(east|west)$/,line:/^path #9fb6cf$/,width:320},
 {where:/ in "Air crossing a mountain range"$/,text:/^(cloud base [\d.]+ km|crest −5 °C)$/,line:/^(circle|path) #263c5b$/,width:320},
 {where:/ in "Punnett square and counted offspring"$/,text:/^(25%|\d+ of 20 \(\d+%\)|p)$/,line:/^rect #52647b$/,width:320},
 {where:/ in "Pulse after exercise"$/,text:/^(exercise|Ⓐ)$/,line:/^path #6542c0$/,width:320},
 {where:/ in "Magnetic stripes and seafloor age"$/,text:/^8$/,line:/^path #6542c0$/,width:320},
 {where:/ in "Salt crystals from evaporation"$/,text:/^Na⁺$/,line:/^circle #263c5b$/,width:375},
];
// Labels that do not fit in a course picture as wide as the course page draws it, each waiting for a fix, as
// {title, kind, text, width}: kind 'outside' for a label running off the picture, 'over' for two labels covering each
// other ("one / other") and 'small' for a label under the smallest size. Found together with KNOWN's
// crossings; any other fails.
const CRAMPED=[
 // Integrated Science.
 {title:'Carbon dioxide at Mauna Loa',kind:'outside',text:'Carbon dioxide (ppm)',width:320},
 {title:'How the rate grows with temperature',kind:'outside',text:'Rate (× rate at 25 °C, 1 mol/L)',width:320},
 {title:'Island foxes over 40 years',kind:'outside',text:'Foxes',width:320},
 {title:'Surface area for each unit of volume',kind:'outside',text:'Surface area ÷ volume (per µm)',width:320},
 {title:'Watching the Moon each evening',kind:'outside',text:'Ⓑ',width:320},
 {title:'Energy from burning fuel',kind:'small',text:/^[1-4]$/,width:320},
 {title:'Mixing hot and cold water',kind:'small',text:'10 cm',width:375},
 // Quantitative Reasoning.
 {title:'Long-run growth for each share staked',kind:'outside',text:'Growth per round',width:320},
 {title:'Long-run growth for each share staked',kind:'outside',text:'Share of your points staked each round (%)',width:320},
 {title:'Long-run growth for each share staked',kind:'over',text:/^-0\.\d+ \/ Growth per round$/,width:320},
 {title:'Points per trader for each spread',kind:'outside',text:'Half-spread: how far each price is from 50',width:320},
 {title:/^How many of \d+ people draw their own name$/,kind:'over',text:'4 / Ⓐ',width:320},
 {title:'Where the first of 4 special cards lies in 52',kind:'over',text:'25 / Ⓐ',width:320},
];
// Labels a phone may take out of a picture and list under it, as {title, text, width}: the picture's title, the
// listed label word for word (its lines joined by " / ") and, for one listed only on the narrower phone, that width.
// Any other label listed under a picture on a phone or a tablet fails: in art batch 2 a note under Physics 1 lab 2's
// cart was listed in every state on a phone, and no check reported it (review/course-art-20261205.md). The list is
// what main listed on 2026-12-05 in either font, with the course pictures as wide as the course page draws them:
// long notes, names and formulas that do not fit at 12 px. A label listed at 375 px in either font is allowed at both
// phone widths. On the narrower phone, axis names and labels of a few charts and scenes are listed too; they wait for
// the same fix as KNOWN's and CRAMPED's. Some show only in one font (with Inter or with CI's wider fallback); an entry
// seen in neither has been fixed and can go.
const LISTED=[
 // Integrated Science.
 {title:'Photosynthesis: mass before and after',text:'10 C₆H₁₂O₆ · 1,800 u'},
 {title:'Photosynthesis: mass before and after',text:'1 C₆H₁₂O₆ · 180 u',width:320},
 {title:'Photosynthesis: mass before and after',text:'60 H₂O · 1,080 u',width:320},
 {title:'Photosynthesis: mass before and after',text:'60 CO₂ · 2,640 u',width:320},
 {title:'Photosynthesis: mass before and after',text:'60 O₂ · 1,920 u',width:320},
 {title:'Measuring onion skin cells',text:'Field width: / 0.45 mm at 400×'},
 {title:'Measuring onion skin cells',text:'Cells across it: / about 9'},
 {title:'Measuring onion skin cells',text:'Cell width: / 0.45 ÷ 9 = 0.05 mm'},
 {title:'Measuring onion skin cells',text:'at 400×: about 0.45 mm across',width:320},
 {title:'Heating crushed ice',text:'100 g of ice, 150 W reaching it'},
 {title:'Heating crushed ice',text:'With an adult. Wear goggles: / the hot plate stays hot.'},
 {title:'Heating crushed ice',text:'Stir; record every 30 s.',width:320},
 {title:'Heating crushed ice',text:'melting: about 4 minutes',width:320},
 {title:'Heating crushed ice',text:'minutes',width:320},
 {title:'Mass before and after a reaction',text:'228.4 g / open: 0.2 g lighter after'},
 {title:'Mass before and after a reaction',text:'capped: no change'},
 {title:'Mass before and after a reaction',text:'open: 0.2 g lighter after'},
 {title:'A toy car hits a cup',text:'30 cm / 20 cm / 10 cm'},
 {title:'A toy car hits a cup',text:'car 7.5 cm, cup 9 cm tall'},
 {title:'Dots that match their background',text:'Scatter 50 dark and 50 light dots on each sheet. / Pick dots for 10 s, then count what is left.'},
 {title:'Dots that match their background',text:'Scatter 50 dark and 50 light dots on each sheet.'},
 {title:'Copying a recording',text:'each analog copy adds noise; each digital copy is exact'},
 {title:'Copying a recording',text:'original',width:320},
 {title:'Copying a recording',text:'copy 1',width:320},
 {title:'Copying a recording',text:'copy 2',width:320},
 {title:'Copying a recording',text:'copy 3',width:320},
 {title:'Copying a recording',text:'Analog: play it aloud and record again',width:320},
 {title:'Pulse after exercise',text:'two fingers on the wrist, / below the thumb'},
 {title:'Pulse after exercise',text:'exercise',width:320},
 {title:'Energy from burning fuel',text:'Weigh the candle: 14.6 g / Heat 100 g of water / Water: 20 °C → 40 °C / Cool, weigh again: 14.0 g'},
 {title:'Energy from burning fuel',text:'100 g × 4.18 × 20 °C = 8.4 kJ / 0.6 g of wax: 14 kJ per gram / The lab: 44.4 kJ/g for octane. / Most of the heat missed the can.'},
 {title:'Energy from burning fuel',text:'14.0 g / on a 0.1 g scale'},
 {title:'Energy from burning fuel',text:'Weigh the candle: 14.6 g'},
 {title:'Energy from burning fuel',text:'Heat 100 g of water',width:320},
 {title:'Energy from burning fuel',text:'Water: 20 °C → 40 °C'},
 {title:'Energy from burning fuel',text:'Cool, weigh again: 14.0 g'},
 {title:'Mixing hot and cold water',text:'100 g at 10 °C'},
 {title:'Mixing hot and cold water',text:'100 g at 50 °C'},
 {title:'Mixing hot and cold water',text:'measured: 29 °C / predicted: 30 °C',width:320},
 {title:'Salt crystals from evaporation',text:'A 1 mm edge: about 3.5 million ions in a row'},
 {title:'Salt crystals from evaporation',text:'crystals: cubes 1–3 mm',width:320},
 {title:'Glow sticks in hot and cold water',text:'same kind of glow stick: soaked 5 minutes, then activated together'},
 {title:'Glow sticks in hot and cold water',text:'brighter, but fades sooner'},
 {title:'Glow sticks in hot and cold water',text:'hot tap water, about 50 °C',width:320},
 {title:'Dark and bright surfaces under a lamp',text:'°C, example readings'},
 {title:'Dark and bright surfaces under a lamp',text:'black paper / same distance from the bulb'},
 {title:'Dark and bright surfaces under a lamp',text:'white paper'},
 {title:'Breath in red cabbage juice',text:'after a minute of breath'},
 {title:'Breath in red cabbage juice',text:'breath: about 4% CO₂, 100 times the air'},
 {title:'Breath in red cabbage juice',text:'pH 2 / pH 4 / pH 6 / pH 7 / pH 8 / pH 10 / pH 12',width:320},
 {title:'Particles of water',text:'H₂O / 2 hydrogen, 1 oxygen',width:320},
 {title:'Two DNA sequences from a shared ancestor',text:'first 100 of 1,000 positions · differences highlighted',width:320},
 {title:'A balloon on a bottle',text:'balloon about 5 cm across',width:320},
 {title:'A balloon on a bottle',text:'hot water, about 60 °C',width:320},
 {title:'Watching the Moon each evening',text:'one hour after sunset, facing south, 34° N',width:320},
 {title:'Watching the Moon each evening',text:'angles to scale; the Moon drawn 12 times larger',width:320},
 {title:'Coin tosses for a cross',text:'compare with ¼ : ½ : ¼, that is 10 : 20 : 10',width:320},
 {title:'Coin tosses for a cross',text:'parent 1’s coin',width:320},
 {title:'Surface area for each unit of volume',text:'Surface area ÷ volume (per µm)'},
 {title:'Punnett square and counted offspring',text:'first parent Pp',width:320},
 // Quantitative Reasoning.
 {title:'How far off 4,000 simulated estimates were',text:'exact / how many times too small or too big (worst cases at the ends)'},
 {title:/^How many of \d+ people draw their own name$/,text:'people who draw their own name',width:320},
 {title:/^Where the first of \d+ special cards lies in \d+$/,text:'position of the first special card',width:320},
 {title:/^Who wins when \d+ players take turns$/,text:'players, in the order they try',width:320},
 {title:/^Reaching 20 points before 0, at \d+% a round$/,text:'Points at the start',width:320},
 {title:'When HH and HT first appear',text:'Flip on which the pattern first appears',width:320},
 // Physics 1.
 {title:'Horizontal forces on one cart',text:'East is positive. / Vertical forces balance and are not drawn.',width:320},
 {title:'Before and after two carts latch',text:'Before latching · east →',width:320},
 {title:'Pressure at depth and displaced liquid',text:'ρ = 1000 kg/m³ / Gauge pressure excludes air pressure',width:320},
 {title:'Pressure at depth and displaced liquid',text:'ρ = 800 kg/m³ / Gauge pressure excludes air pressure',width:320},
 {title:'Pressure at depth and displaced liquid',text:'ρ = 1200 kg/m³ / Gauge pressure excludes air pressure',width:320},
 // Physics 2.
 {title:'Magnetic force and a separate flux loop',text:'Separate loop: |Φ| = BA',width:320},
];
// Vectors: the key its record is saved under (modules/ab01/dist/app.js), endpoints to drag to (along the axes, next
// to the origin, in each corner and in between) and coefficient pairs (short and long vectors, every direction; with
// u = (2, 1) and v = (1, 3), the last seven zoom the plane out to reach 7, 8, 9, 10, 11, 12 and 13).
const VECTORS_KEY='aa01_2_beta01_draft_v1';
const ENDPOINTS=[[0,6],[1,0],[1,1],[0,1],[-1,0],[6,0],[0,-6],[-6,-6],[6,6],[-6,6],[6,-6],[3,-2],[-3,4],[2,-5],[5,0]];
const PAIRS=[[2,1],[0,0.5],[0.5,0],[2.5,0.5],[3,0.5],[1,1],[-3,-3],[3,3],[-3,3],[3,-3],[0,0],[-3,0],[-2,3],[-2,-2],[3,2],[1,3],[-2,-3],[2.5,3]];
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
  // Every hidden label must appear, word for word, in the list under its picture, except one the drawing leaves out
  // on a small picture (data-gl-hide-below: it repeats what the picture shows), a number thinned out along its axis
  // (data-gl-thin) and a number that gave way to an arrow's name (data-gl-yielded). The Vectors checks count the
  // numbers each axis keeps (vectorPlane).
  const list=svg.parentElement.querySelector(':scope > ol.graph-notes'),listed=list?list.textContent:'';
  const hidden=[...svg.querySelectorAll('text[data-gl]')].filter(t=>getComputedStyle(t).display==='none'&&!t.matches('[data-gl-hide-below],[data-gl-thin],[data-gl-yielded]')).map(t=>t.textContent.trim());
  out.push({title:(svg.querySelector('title')||{}).textContent||svg.getAttribute('aria-label')||svg.id||'picture',labels:T.map(t=>({s:t.s,px:t.px})),over,outside,lost:hidden.filter(s=>!listed.includes(s)),notes:list?list.children.length:0,listed:list?[...list.children].map(li=>li.textContent):[]});
 }
 return out;
}
// Vectors, in the page: the names of the arrows over an arrowhead, on their own arrow or nearer another arrow, the
// vectors the description names and those named in the picture, numbers under the x axis whose halos cut into it,
// whether the 0 at the origin shows and whether it should (the plane drawn 286 px wide or more), the numbers along
// each axis, and the endpoint the description gives.
function vectorPlane(){
 const svg=document.getElementById('plane'),r=svg.getBoundingClientRect(),k=svg.getScreenCTM().a,shown=t=>t.getBoundingClientRect().width>0&&getComputedStyle(t).display!=='none';
 const corners=t=>{const b=t.getBBox();return[[b.x,b.y],[b.x+b.width,b.y],[b.x+b.width,b.y+b.height],[b.x,b.y+b.height]];};
 // An arrowhead: its marker's shape, scaled by the arrow's stroke width, laid back from the arrow's end.
 const heads=[...svg.querySelectorAll('path[marker-end]')].map(p=>{const L=p.getTotalLength(),e=p.getPointAtLength(L),q=p.getPointAtLength(Math.max(0,L-0.5)),d=Math.hypot(e.x-q.x,e.y-q.y)||1,ux=(e.x-q.x)/d,uy=(e.y-q.y)/d;
  const m=document.getElementById(/#([^"')]+)/.exec(getComputedStyle(p).markerEnd)[1]),b=m.firstElementChild.getBBox(),sw=parseFloat(getComputedStyle(p).strokeWidth),rx=m.refX.baseVal.value,ry=m.refY.baseVal.value;
  const len=(rx-b.x)*sw,half=Math.max(ry-b.y,b.y+b.height-ry)*sw;
  return[[e.x,e.y],[e.x-ux*len-uy*half,e.y-uy*len+ux*half],[e.x-ux*len+uy*half,e.y-uy*len-ux*half]];});
 // Two convex shapes are apart when a line along one of their sides separates them.
 const apart=(a,b)=>[a,b].some(s=>s.some((p,i)=>{const q=s[(i+1)%s.length],nx=q[1]-p[1],ny=p[0]-q[0],pa=a.map(([x,y])=>x*nx+y*ny),pb=b.map(([x,y])=>x*nx+y*ny);return Math.max(...pa)<=Math.min(...pb)||Math.max(...pb)<=Math.min(...pa);}));
 const names=[...svg.querySelectorAll('text[data-gl-clear]')].filter(shown),label=svg.getAttribute('aria-label');
 // How far a name's box is from an arrow: from its shaft, less half the shaft's width, and from its head; 0 when they
 // meet. A name lies on its own arrow (data-gl-own) at 0, and nearer another arrow when that one is closer by more
 // than a quarter of the name's font size (the fourth batch of the audit).
 const arrows=[...svg.querySelectorAll('path[marker-end]')];
 const toBox=(b,x,y)=>Math.hypot(Math.max(b.x-x,0,x-b.x-b.width),Math.max(b.y-y,0,y-b.y-b.height));
 const gap=(t,p)=>{const b=t.getBBox(),h=heads[arrows.indexOf(p)];if(!apart(corners(t),h))return 0;
  const L=p.getTotalLength(),n=Math.max(1,Math.ceil(L/2)),hw=parseFloat(getComputedStyle(p).strokeWidth)/2;let d=Infinity;
  for(let i=0;i<=n;i++){const q=p.getPointAtLength(L*i/n);d=Math.min(d,toBox(b,q.x,q.y)-hw);}
  for(let i=0;i<3;i++){const [px,py]=h[i],[qx,qy]=h[(i+1)%3];for(let j=0;j<4;j++)d=Math.min(d,toBox(b,px+(qx-px)*j/4,py+(qy-py)*j/4));}
  return Math.max(0,d);};
 const own=[],nearer=[];
 for(const t of names){const mine=t.hasAttribute('data-gl-own')&&svg.querySelector(t.getAttribute('data-gl-own'));if(!mine)continue;
  const d=gap(t,mine),quarter=parseFloat(getComputedStyle(t).fontSize)/4;if(!d)own.push(t.textContent.trim());
  for(const p of arrows)if(p!==mine&&gap(t,p)<d-quarter)nearer.push(t.textContent.trim()+' nearer '+p.id);}
 // The numbers along each axis as drawn (on a phone they may slide along it): those shown and those left out to make
 // room for a name (data-gl-yielded) count. They sit on grid lines, the same steps out either side of the origin.
 const drawnAt=(t,key)=>parseFloat(t.dataset.gl?JSON.parse(t.dataset.gl)[key]:t.getAttribute(key));
 const grid=[...svg.querySelectorAll('path')].map(p=>/^M([\d.]+) 36 V444 M36 ([\d.]+) H444$/.exec(p.getAttribute('d')||'')).filter(Boolean);
 const axis=(key,at,lines,shift)=>{const all=[...svg.querySelectorAll('text')].filter(t=>/^[−-]?\d+$/.test(t.textContent.trim())&&String(t.dataset.gl?JSON.parse(t.dataset.gl)[key==='x'?'y':'x']:t.getAttribute(key==='x'?'y':'x'))===at);
  const kept=all.filter(t=>shown(t)||t.hasAttribute('data-gl-yielded')),v=kept.map(t=>Number(t.textContent.trim().replace('−','-')));
  const pos=v.filter(n=>n>0).sort((a,b)=>a-b),neg=v.filter(n=>n<0).map(n=>-n).sort((a,b)=>a-b),step=pos[0];
  return{count:kept.length,even:pos.length===neg.length&&[pos,neg].every(s=>s.every((n,i)=>n===step*(i+1))),
   onGrid:kept.every(t=>lines.some(g=>Math.abs(g-(drawnAt(t,key)-shift))<0.01)),
   px:Math.min(...all.filter(shown).map(t=>parseFloat(getComputedStyle(t).fontSize)*k))};};
 const axes={x:axis('x','262',grid.map(m=>+m[1]),0),y:axis('y','230',grid.map(m=>+m[2]),4)};
 // A number under the x axis (drawn at y 262): the top of its digits (0.72 of its size) and its halo (3 units) stay
 // under the axis line (y 240, 1.6 wide).
 const cut=[...svg.querySelectorAll('text')].filter(t=>shown(t)&&/^[−-]?\d+$/.test(t.textContent.trim())&&(t.dataset.gl?JSON.parse(t.dataset.gl).y:t.getAttribute('y'))==='262')
  .filter(t=>parseFloat(t.getAttribute('y'))-0.72*parseFloat(getComputedStyle(t).fontSize)-3<240.8).map(t=>t.textContent.trim());
 const zero=svg.querySelector('text[data-gl-hide-below]'),e=/Your current endpoint is \(([^,]+), ([^)]+)\)/.exec(label),w=Math.min(r.width,r.height);
 // The plane zooms out when a vector reaches past 5: its x axis then numbers more than -6 to 6, or none at all.
 const along=[...svg.querySelectorAll('text')].filter(t=>/^[−-]?\d+$/.test(t.textContent.trim())&&(t.dataset.gl?JSON.parse(t.dataset.gl).y:t.getAttribute('y'))==='262').map(t=>Math.abs(Number(t.textContent.trim().replace('−','-'))));
 return{zoomed:!along.length||Math.max(...along)>6,heads:names.filter(t=>heads.some(h=>!apart(h,corners(t)))).map(t=>t.textContent.trim()),
  said:[...label.matchAll(/(?:^|\. )([uv]) = \(/g)].map(m=>m[1]).sort(),drawn:names.map(t=>t.textContent.trim()).filter(s=>/^[uv]$/.test(s)).sort(),
  own,nearer,axes,cut,label,yielded:[...svg.querySelectorAll('text[data-gl-yielded]')].map(t=>t.textContent.trim()),zero:!!zero&&getComputedStyle(zero).display!=='none',zeroWanted:w>=286,plane:+w.toFixed(1),endpoint:e?[e[1],e[2]].map(s=>Number(s.replace('−','-'))):null};
}
// Vectors: every task as it opens, the tasks with an endpoint to drag at each of ENDPOINTS (clicked on its drawn grid
// point, which must put the endpoint there), the coefficient task at each of PAIRS and the follow-up tasks (opened
// from a saved record). In each: no line through a label, no name over an arrowhead, on its own arrow or nearer
// another arrow, no label listed under the picture, at most one number left out to make room for a name, the names
// drawn are those the description gives, the numbers under the x axis leave it whole, the 0 at the origin shows
// unless the plane is drawn narrower than 286 px (third batch of the audit), and the numbers on each axis sit on grid
// lines, evenly out from the origin. A zoomed-out plane (a long vector in the coefficient task) keeps its numbers at
// 12 px or more and at least four on each axis, thinned to every second or fourth grid line where needed (fourth
// batch).
async function vectors(page,origin,width,result){
 const look=async where=>{
  await settle(page);where+=' at '+width+' px';
  await noCrossings(page,'#plane',where,width,result);
  const p=await page.evaluate(vectorPlane),[g]=await page.evaluate(inspect,'#plane');
  check(g,where,width,result);assert.equal(g.notes,0,where+' lists labels under the plane');
  assert.deepEqual(p.heads,[],where+': a name over an arrowhead');
  assert.deepEqual(p.own,[],where+': a name on its own arrow');
  assert.deepEqual(p.nearer,[],where+': a name nearer another arrow than its own');
  assert.ok(p.yielded.length<=1,where+': more than one number gave way to a name '+JSON.stringify(p.yielded));
  if(p.yielded.length)result.vectorYielded=(result.vectorYielded||0)+1;
  for(const [name,a] of Object.entries(p.axes)){
   assert.ok(a.even&&a.onGrid,where+': the numbers on the '+name+' axis '+JSON.stringify(a));
   if(p.zoomed)assert.ok(a.count>=4&&a.px>=12-0.05,where+': the numbers on the zoomed-out '+name+' axis '+JSON.stringify(a));
  }
  if(p.zoomed)result.vectorZoomed=(result.vectorZoomed||0)+1;
  assert.deepEqual(p.said,p.drawn,where+': the description names other vectors than the picture');
  assert.deepEqual(p.cut,[],where+': a number cuts into the x axis');
  assert.equal(p.zero,p.zeroWanted,where+': the 0 at the origin on a '+p.plane+' px plane');
  result.vectorStates=(result.vectorStates||0)+1;return p;};
 const open=async i=>{await page.locator('[data-jump]').nth(i).evaluate(e=>e.click());await settle(page);};
 await page.goto(origin+'/modules/ab01/dist/vectors.html');await page.waitForSelector('#plane');await settle(page);
 const tasks=await page.locator('[data-jump]').count();assert.ok(tasks>=8,'Vectors lists its tasks');
 for(let i=0;i<tasks;i++){await open(i);await look('Vectors task '+(i+1));}
 // The second, fourth and fifth tasks have an endpoint to drag.
 for(const i of [1,3,4]){
  await open(i);await page.locator('#plane').scrollIntoViewIfNeeded();
  for(const [x,y] of ENDPOINTS){
   const [cx,cy]=await page.evaluate(([x,y])=>{const svg=document.getElementById('plane'),q=svg.createSVGPoint();q.x=240+x*34;q.y=240-y*34;const s=q.matrixTransform(svg.getScreenCTM());return[s.x,s.y];},[x,y]);
   await page.mouse.click(cx,cy);
   const p=await look('Vectors task '+(i+1)+' with the point at ('+x+', '+y+') clicked');
   assert.deepEqual(p.endpoint,[x,y],'Vectors task '+(i+1)+' at '+width+' px: a click on ('+x+', '+y+') put the endpoint elsewhere');
   result.vectorClicks=(result.vectorClicks||0)+1;
  }
 }
 // The sixth task: the coefficients a and b of au + bv.
 await open(5);
 for(const [a,b] of PAIRS){
  await page.evaluate(([a,b])=>{for(const [i,v] of [[0,a],[1,b]]){const e=document.getElementById('range-'+i);e.value=String(v);e.dispatchEvent(new Event('input',{bubbles:true}));}},[a,b]);
  await look('Vectors task 6 with a = '+a+', b = '+b);
 }
 // The follow-up tasks: at most four in one record, so the fifth in a second one.
 for(const set of [['f-r','f-a','f-s','f-c'],['f-t']])for(let i=0;i<set.length;i++){
  await page.evaluate(([key,set,i])=>{const s={version:'Vector learning record · 1',schema:1,sessionId:'phone-graphs',createdAt:new Date().toISOString(),stage:'followup',index:i,records:{},followups:set,exposures:[],events:[]};
   (window.QuidenceStorage||localStorage).setItem(key,JSON.stringify(s));},[VECTORS_KEY,set,i]);
  await page.reload();await page.waitForSelector('#plane');
  assert.equal(await page.evaluate(()=>document.querySelector('h1').textContent),'Look from another angle.','Vectors opens the follow-up task '+set[i]);
  await look('Vectors follow-up '+set[i]);
 }
 await page.evaluate(()=>localStorage.clear());
}
// The labels listed under a picture that LISTED does not allow there, their lines joined by " / "; seen counts the
// ones it does.
function unlistedIn(g,width,seen){
 return g.listed.map(t=>t.replace(/\n/g,' / ')).filter(text=>{const i=LISTED.findIndex(k=>same(k.title,g.title)&&same(k.text,text)&&(!k.width||k.width===width));if(i>=0&&seen)seen[i]=(seen[i]||0)+1;return i<0;});
}
function check(g,where,width,result){
 const limit=LIMITS[width];
 // The labels of a kind that CRAMPED does not allow in this picture at this width; seen counts the ones it does.
 const cramped=(kind,texts)=>texts.filter(text=>{const i=CRAMPED.findIndex(k=>k.kind===kind&&same(k.title,g.title)&&same(k.text,text)&&(!k.width||k.width===width));if(i>=0)result.cramped[i]=(result.cramped[i]||0)+1;return i<0;});
 assert.deepEqual(cramped('over',g.over),[],where+' has labels covering one another');
 assert.deepEqual(cramped('outside',g.outside),[],where+' has labels outside the picture');
 assert.deepEqual(g.lost,[],where+' hid a label without listing it');
 for(const l of g.labels){const word=/[A-Za-z]{3}/.test(l.s);if(l.px<(word?limit.word:limit.label)-0.05&&cramped('small',[l.s]).length)assert.fail(where+': "'+l.s+'" is '+l.px.toFixed(1)+' px');}
 if(width===1280)assert.equal(g.notes,0,where+' lists labels on a wide screen');
 // On a phone or a tablet, only the labels in LISTED may be listed under the picture. The others are gathered and
 // reported together at the end, so that one run shows them all.
 for(const text of unlistedIn(g,width,result.listedSeen))result.unlisted.push('"'+text+'" in '+where);
 result.graphs++;result.noted+=g.notes?1:0;
}
async function main(){
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
 const browser=await chromium.launch({executablePath:process.env.QUIDENCE_BROWSER_EXECUTABLE,args:['--no-sandbox']});
 const result={graphs:0,noted:0,errors:[],crossingChecks:0,known:{},areaSpots:{},listedSeen:{},unlisted:[],cramped:{}};
 try{
  for(const width of [375,320,1280]){
   // Phones of these widths draw two device pixels per CSS pixel; the ink of a label is measured at that density.
   const phone=width<700,ctx=await browser.newContext({viewport:{width,height:900},isMobile:phone,hasTouch:phone,deviceScaleFactor:phone?2:1}),page=await ctx.newPage();
   page.on('pageerror',e=>result.errors.push(e.message));
   for(const course of COURSES){
    await page.goto(origin+'/courses/'+course+'/');await page.waitForFunction(()=>window.QuidenceCourseGraphs&&window.QuidenceCourseContent&&window.QuidenceGraphLabels);
    const count=await page.evaluate(()=>{
     const C=window.QuidenceCourseContent,G=window.QuidenceCourseGraphs,host=document.createElement('div');host.id='phone-graphs';
     (document.querySelector('main')||document.body).appendChild(host);let labs='',investigations='';
     C.LESSONS.forEach((l,i)=>{const states=[JSON.parse(JSON.stringify(l.defaults))];
      for(const c of l.controls||[])if(Number.isFinite(c.min)&&Number.isFinite(c.max))for(const end of [c.min,c.max])states.push({...JSON.parse(JSON.stringify(l.defaults)),[c.name]:end});
      for(const s of states){try{labs+='<div class="lab-graphs">'+G.lab(C.MODULE,i,s).graph+'</div>';}catch(e){/* a state the lab does not draw */}}
      investigations+=G.investigation(C.MODULE,i)||'';});
     // Each picture in the container the course page draws it in, so it is as wide as a learner sees it: a lab
     // picture in the explorer card beside the lesson (301 px on a 375 px phone, 599 px on a 1,280 px screen), an
     // investigation in the next-step box of the review card (272 px and 771 px). Drawn straight into the page they
     // were 339 px and 1,072 px wide.
     host.innerHTML='<section class="learning-grid"><article class="card lesson-copy"><p>Lesson</p></article><article class="card explorer">'+labs+'</article></section>'+
      '<section class="card review"><div class="next-step-note">'+investigations+'</div></section>';
     return host.querySelectorAll('svg.course-model-graph').length;});
    assert.ok(count>0,course+' draws graphs');
    // The fitter runs on the next animation frame after the graphs are added.
    await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,50)))));
    const graphs=await page.evaluate(inspect,'#phone-graphs svg.course-model-graph');
    for(const g of graphs){
     const where=course+' at '+width+' px: '+g.title;
     check(g,where,width,result);
    }
    // No line runs through a label, and the numbers hung under an axis stay below it (fourth batch).
    await noCrossings(page,'#phone-graphs svg.course-model-graph',course,width,result);
    assert.deepEqual(await page.evaluate(risenHangers,'#phone-graphs svg.course-model-graph'),[],course+' at '+width+' px: a number under an axis rose into it');
    // Every label is readable against what is drawn behind it, in every state drawn (WCAG 1.4.3).
    assert.deepEqual((await lowContrastText(page,'#phone-graphs')).map(x=>`"${x.text}" ${x.ratio} < ${x.need}: ${x.fg} on ${x.bg}`),[],course+' at '+width+' px: label contrast');
    // Every object drawn in a scene stands out from what is under it, by its outline or its fill (WCAG 1.4.11; art batch 1).
    const faint=await page.evaluate(faintObjects,{selector:'#phone-graphs svg.course-model-graph'});
    assert.deepEqual(faint,[],course+' at '+width+' px: faint objects');result.scenes=(result.scenes||0)+await page.evaluate(()=>document.querySelectorAll('#phone-graphs [data-scene]').length);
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
   // Think in Motion at every step of its time slider, first ride and new case: "t (min)" keeps 12 px and nothing is
   // listed under the picture.
   for(const stage of ['first ride','new case']){
    await page.goto(origin+'/modules/ad01/dist/think/');await page.waitForSelector('#graph');
    if(stage==='new case'){await page.evaluate(async()=>{const m=await import('./model.js');const s=m.initial();s.stage=3;s.claim='yes';s.samples=[{t:1,note:''}];
      s.challenge={mode:'pick',direction:'forward',speed:'faster',reason:'x',hinted:false};if(!m.valid(s))throw new Error('the new case could not be set up');localStorage.setItem(m.KEY,JSON.stringify(s));});
     await page.reload();await page.waitForSelector('#graph');}
    const steps=await page.locator('#time').evaluate(e=>Array.from({length:Math.round((+e.max-+e.min)/+e.step)+1},(_,i)=>(+e.min+i*+e.step).toFixed(2)));
    assert.equal(steps.length,101,'the time slider has 101 steps');
    for(const t of steps){
     await page.locator('#time').evaluate((e,v)=>{e.value=v;e.dispatchEvent(new Event('input',{bubbles:true}));},t);await settle(page);
     const where='Think in Motion, '+stage+', t = '+t;
     await noCrossings(page,'#graph',where,width,result);
     assert.deepEqual(await page.evaluate(risenHangers,'#graph'),[],where+' at '+width+' px: a number under the axis rose into it');
     const [g]=await page.evaluate(inspect,'#graph');check(g,where+' at '+width+' px',width,result);
     assert.equal(g.notes,0,where+' at '+width+' px lists labels under the picture');
     const name=g.labels.find(l=>l.s==='t (min)');assert.ok(name&&name.px>=12-0.05,where+' at '+width+' px: "t (min)" is '+(name?name.px.toFixed(1)+' px':'missing'));
     result.thinkSteps=(result.thinkSteps||0)+1;
    }
    await page.evaluate(()=>localStorage.clear());
   }
   await vectors(page,origin,width,result);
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
  // Vectors on a tablet, where the plane is drawn 400 px wide: before the third batch its box was wider than that, so
  // a click landed on the wrong point and labels were fitted for a bigger picture.
  {const ctx=await browser.newContext({viewport:{width:768,height:1024}}),page=await ctx.newPage();page.on('pageerror',e=>result.errors.push(e.message));
   await vectors(page,origin,768,result);await ctx.close();}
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
  // The object check itself, on a made-up scene, so that a check that passes everything cannot go unnoticed: it reports
  // a pale fill with no outline, a dark dot made faint by opacity, a pale open line and a dark dot on a dark sheet, and
  // passes an outlined shape, tinted ones, a light dot on that dark sheet and a hidden shape.
  {const ctx=await browser.newContext(),page=await ctx.newPage();
   await page.setContent(`<svg viewBox="0 0 100 100"><title>t</title><g data-scene="">
    <rect x="0" y="0" width="10" height="10" fill="#d8d8d8"/><rect x="10" y="0" width="10" height="10" fill="#d8d8d8" stroke="#263c5b" stroke-width="2"/>
    <rect x="20" y="0" width="10" height="10" fill="#d8d8d8" data-tint=""/><g data-tint=""><circle cx="5" cy="50" r="4" fill="#eee"/></g>
    <circle cx="50" cy="50" r="4" fill="#263c5b" opacity=".2"/><path d="M0 90H100" stroke="#bbbbbb" stroke-width="3"/>
    <g data-ground="#2e3440"><circle cx="70" cy="70" r="4" fill="#3b3f47" stroke="#14161a"/><circle cx="80" cy="70" r="4" fill="#e9ecf1"/></g>
    <rect x="60" y="0" width="10" height="10" fill="#eeeeee" style="display:none"/></g></svg>`);
   const faint=(await page.evaluate(faintObjects,{})).map(s=>s.replace(/^t: <(\w+)>.*/,'$1'));
   assert.deepEqual(faint,['rect','circle','path','circle'],'the object check reports exactly the four faint shapes');await ctx.close();}
  // The crossing check on a made-up picture: it reports a label on a line and a label on a circle's outline covered by a
  // white disc of the same size (the outer half of the outline shows), and passes a label on a line hidden under a
  // white rectangle and one on an outline hidden under a larger disc.
  {const ctx=await browser.newContext(),page=await ctx.newPage();
   await page.setContent(`<svg viewBox="0 0 200 100" width="400" height="200"><title>t</title>
    <path d="M0 26H60" stroke="#263c5b" stroke-width="2"/><text x="30" y="30" text-anchor="middle" font-size="12">HA</text>
    <path d="M70 26H130" stroke="#263c5b" stroke-width="2"/><rect x="80" y="15" width="40" height="25" fill="#ffffff"/><text x="100" y="30" text-anchor="middle" font-size="12">HB</text>
    <circle cx="30" cy="75" r="15" fill="none" stroke="#263c5b" stroke-width="3"/><circle cx="30" cy="75" r="15" fill="#ffffff"/><text x="45" y="79" text-anchor="middle" font-size="12">HC</text>
    <circle cx="120" cy="75" r="15" fill="none" stroke="#263c5b" stroke-width="3"/><circle cx="120" cy="75" r="18" fill="#ffffff"/><text x="135" y="79" text-anchor="middle" font-size="12">HD</text></svg>`);
   const crossed=(await page.evaluate(labelsCrossedByLines,{})).map(c=>c.text).sort();
   assert.deepEqual(crossed,['HA','HC'],'the crossing check reports exactly the label on a line and the one on a half-covered outline');await ctx.close();}
  // The listing check on two made-up course pictures on a 375 px phone: a note too long for the width at 12 px is
  // listed under its picture and reported, and a short note stays in its picture.
  {const ctx=await browser.newContext({viewport:{width:375,height:900},isMobile:true,hasTouch:true,deviceScaleFactor:2}),page=await ctx.newPage();
   await page.goto(origin+'/courses/physics-1/');await page.waitForFunction(()=>window.QuidenceGraphLabels);
   await page.evaluate(()=>{const host=document.createElement('div');host.id='listed-self';
    host.innerHTML=['A made-up note far too long to fit across this picture at twelve pixels on a phone','Short note'].map((s,i)=>
     `<div class="lab-graphs"><svg class="course-model-graph" viewBox="0 0 520 120"><title>Listing check ${i+1}</title><path d="M20 40H500" stroke="#263c5b" stroke-width="2"/><text x="260" y="90" text-anchor="middle" font-size="14" fill="#263c5b">${s}</text></svg></div>`).join('');
    (document.querySelector('main')||document.body).appendChild(host);});
   await settle(page);
   const pictures=await page.evaluate(inspect,'#listed-self svg');
   assert.deepEqual(pictures.map(g=>unlistedIn(g,375)),[['A made-up note far too long to fit across this picture at twelve pixels on a phone'],[]],'the listing check reports exactly the long note');
   await ctx.close();}
  assert.deepEqual(result.errors,[]);
  // Labels listed under a picture that LISTED does not allow, each once with the first picture it was seen in.
  const firstSeen=[...new Map(result.unlisted.map(u=>[u.replace(/ in .*/,'')+' '+u.replace(/.* at (\d+) px.*/,'$1'),u])).values()];
  for(const u of firstSeen)console.error('Listed under a picture and not in LISTED: '+u);
  assert.deepEqual(firstSeen,[],'labels listed under a picture on a phone that LISTED does not allow ('+result.unlisted.length+' in all)');
  const notSeen=LISTED.filter((k,i)=>!result.listedSeen[i]);result.listed={allowed:LISTED.length,seen:LISTED.length-notSeen.length};delete result.listedSeen;delete result.unlisted;
  for(const k of notSeen)console.error('A label LISTED allows was not listed in this font: "'+k.text+'" in '+k.title);
  // How often each known crossing was seen. Some show only in one font (with Inter or with the wider fallback, as in
  // CI); an entry seen in neither has been fixed and can go.
  result.known=KNOWN.map((k,i)=>({text:String(k.text),where:String(k.where).slice(1,40),seen:result.known[i]||0}));
  for(const k of result.known)if(!k.seen)console.error('A known crossing was not seen in this font: '+k.text+' in '+k.where);
  // How often each label CRAMPED allows was seen, in the same way.
  result.cramped=CRAMPED.map((k,i)=>({kind:k.kind,text:String(k.text),title:String(k.title),seen:result.cramped[i]||0}));
  for(const k of result.cramped)if(!k.seen)console.error('A cramped label was not seen in this font: '+k.kind+' '+k.text+' in '+k.title);
  console.log(JSON.stringify(result));
 }finally{await browser.close();server.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
