(function(root){
'use strict';
// Course graphs are drawn on a fixed 520 × 300 picture and shrink with a narrow screen, so their labels shrink too:
// a 12-unit label is about 7 px on a phone. On screen only, this keeps labels readable.
//  - Each small label grows towards MIN px, as far as it fits inside the picture without coming near another label.
//    A label that would leave the picture is moved back inside, or nudged a little to find room.
//  - An axis tick only slides along its axis and may shrink to TICK px; an axis title may shrink, and a rotated one
//    moves back inside as a whole. Ticks along one axis keep one size.
//  - A long note, or a word that cannot reach WORD px, moves into a list under the picture, and a circled letter
//    takes its place (circled letters, because several drawings number their steps with circled digits).
//  - A label drawn on a shape of its own names that shape, drawn just before it. A badge (data-gl-badge: a numbered
//    disc, a nucleus, a scale's display) grows and moves with its label, about the label's anchor point, and the two
//    count as one box. A holder (data-gl-within: a bar drawn to scale) stays as drawn, and the label grows only as far
//    as its letters stay inside it, a quarter of the font size from its sides.
//  - A label that hangs under a line (data-gl-hang: the numbers under an x axis) keeps the top of its letters where
//    it was drawn and grows downwards, so it never grows up into the line.
//  - A label may name other places for itself (data-gl-spots="x y anchor; x y anchor"), tried in turn when it cannot
//    stay where it was drawn (inside its holder, if it has one): there it stays clear of its holder and a quarter of
//    the font size inside the picture, and is not nudged.
// On a wide screen nothing grows; only a label that leaves the picture or covers another is fixed.
// The drawing code, saved records and exports are unchanged.
// HANG is the height of capitals and digits as a share of the font size (0.70–0.73 in common sans-serif fonts).
const MIN=12,FLOOR=11,WORD=9.5,TICK=9,LONG=12,PAD=1.5,HANG=0.72,MARKS='ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ';
// Course graphs, and any other picture that opts in with data-fit-labels (coordinate planes, lab pictures).
const SELECTOR='svg.course-model-graph, svg[data-fit-labels]';
const box=t=>{const b=t.getBBox(),m=t.getCTM(),s=t.ownerSVGElement.getCTM();
 // Corners in the picture's own units: the label's transform (a rotated axis label) relative to the svg.
 const r=s?s.inverse().multiply(m):m;const p=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>[r.a*x+r.c*y+r.e,r.b*x+r.d*y+r.f]);
 const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return{x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};};
// Two labels clash when they come closer than PAD units, so a fitted label never touches its neighbour.
const hits=(a,b,pad=PAD)=>Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)>-pad&&Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)>-pad;
const inside=(a,v)=>a.x0>=v.x-0.5&&a.x1<=v.x+v.width+0.5&&a.y0>=v.y-0.5&&a.y1<=v.y+v.height+0.5;
const shapeFor=(t,attr)=>{const s=t.previousElementSibling;return s&&s.hasAttribute(attr)?s:null;};
// A badge's own transform and display, kept the first time the fitter changes it.
const keep=s=>{if(!s.dataset.gl)s.dataset.gl=JSON.stringify({transform:s.getAttribute('transform'),display:s.style.display});return JSON.parse(s.dataset.gl);};
function restore(svg){
 for(const t of svg.querySelectorAll('text[data-gl]')){const o=JSON.parse(t.dataset.gl);t.style.fontSize=o.size;t.style.display=o.display;if(o.x===null)t.removeAttribute('x');else t.setAttribute('x',o.x);if(o.y===null)t.removeAttribute('y');else t.setAttribute('y',o.y);if(o.transform===null)t.removeAttribute('transform');else t.setAttribute('transform',o.transform);
  if(o.anchor!==undefined){if(o.anchor===null)t.removeAttribute('text-anchor');else t.setAttribute('text-anchor',o.anchor);}delete t.dataset.gl;}
 for(const s of svg.querySelectorAll('[data-gl-badge][data-gl]')){const o=JSON.parse(s.dataset.gl);if(o.transform===null)s.removeAttribute('transform');else s.setAttribute('transform',o.transform);s.style.display=o.display;delete s.dataset.gl;}
 for(const m of svg.querySelectorAll('.gl-marker'))m.remove();
 const list=svg.parentElement&&svg.parentElement.querySelector(':scope > ol.graph-notes');if(list)list.remove();
}
function fit(svg){
 if(!svg.isConnected||!svg.viewBox||!svg.viewBox.baseVal)return;
 restore(svg);
 const v=svg.viewBox.baseVal,w=svg.getBoundingClientRect().width;if(!w||!v.width)return;
 // On a wide screen nothing needs to grow, but a label that leaves the picture or covers another is still fixed.
 const k=w/v.width;
 // Only labels on screen: getBBox() still measures a label inside a hidden group, the client rectangle does not.
 // Labels a drawing lays out itself (data-gl-fixed) count as one block for the others to avoid; measuring
 // hundreds of DNA letters one by one would slow every move of a slider.
 const texts=[...svg.querySelectorAll('text')].filter(t=>!t.closest('defs')&&!t.closest('[data-gl-fixed]')&&t.getBoundingClientRect().width>0&&t.getBBox().width>0);
 const blocks=[...svg.querySelectorAll('[data-gl-fixed]')].filter(g=>g.getBoundingClientRect().width>0).map(box);
 // A badge follows its label: scaled as the label grew, about the label's anchor point, and moved as the label moved.
 const size0=new Map(texts.map(t=>[t,parseFloat(getComputedStyle(t).fontSize)]));
 const follow=t=>{const s=shapeFor(t,'data-gl-badge');if(!s||!t.dataset.gl)return s;
  const g=keep(s),o=JSON.parse(t.dataset.gl),f=parseFloat(getComputedStyle(t).fontSize)/size0.get(t),ax=parseFloat(o.x),ay=parseFloat(o.y),x=parseFloat(t.getAttribute('x')),y=parseFloat(t.getAttribute('y'));
  if(![f,ax,ay,x,y].every(Number.isFinite))return s;
  if(Math.abs(f-1)<1e-6&&x===ax&&y===ay){if(g.transform===null)s.removeAttribute('transform');else s.setAttribute('transform',g.transform);}
  else s.setAttribute('transform',`translate(${x} ${y}) scale(${f}) translate(${-ax} ${-ay})`+(g.transform?' '+g.transform:''));
  return s;};
 const measure=t=>{const s=follow(t),b=box(t);if(!s)return b;const c=box(s);return{x0:Math.min(b.x0,c.x0),x1:Math.max(b.x1,c.x1),y0:Math.min(b.y0,c.y0),y1:Math.max(b.y1,c.y1)};};
 // A label's box reaches about a quarter of the font size above its capitals and a fifth below the baseline, where a
 // letter with a tail (g, p, q, y, a bracket, a comma) reaches. A holder with an outline (a rectangle drawn to scale)
 // has that line over its edge, so the capitals and any tails keep inside half its stroke width as well; in a filled
 // holder without one (a scale's display) a tail may reach the edge.
 const fits=(t,b)=>{const s=shapeFor(t,'data-gl-within');if(!s)return true;const c=box(s),f=parseFloat(getComputedStyle(t).fontSize),o=getComputedStyle(s);
  const w=o.stroke&&o.stroke!=='none'?parseFloat(o.strokeWidth)/2||0:0,tail=w&&/[gjpqy,;()[\]{}|_]/.test(t.textContent)?0:f/5;
  return b.x0>=c.x0+f/4&&b.x1<=c.x1-f/4&&b.y0+f/4>=c.y0+w&&b.y1-tail<=c.y1-w;};
 // At one of its other spots a label keeps clear of its holder and a quarter of the font size inside the picture.
 const clear=(t,b)=>{const s=shapeFor(t,'data-gl-within'),f=parseFloat(getComputedStyle(t).fontSize);
  return b.x0>=v.x+f/4&&b.x1<=v.x+v.width-f/4&&b.y0>=v.y+f/4&&b.y1<=v.y+v.height-f/4&&!(s&&hits(b,box(s),f/4));};
 // A hanging label moves down as it grows, by the growth of its capitals; shrinking keeps its baseline.
 const drop=(t,f,f0)=>t.hasAttribute('data-gl-hang')?HANG*Math.max(0,f-f0):0;
 const spotsOf=t=>(t.getAttribute('data-gl-spots')||'').split(';').map(s=>s.trim().split(/\s+/)).filter(p=>p.length>=2&&p.slice(0,2).every(n=>Number.isFinite(parseFloat(n)))).map(([x,y,a])=>({x,y,anchor:a||null}));
 const boxes=new Map(texts.map(t=>[t,measure(t)]));
 // A label's box includes the space above and below its letters, and drawings often set one label right against
 // another, so labels as drawn clash only where they overlap by more than a sixth of the smaller box.
 const area=b=>(b.x1-b.x0)*(b.y1-b.y0),cover=(a,b)=>{const w=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),h=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);return w>1&&h>1&&w*h>0.15*Math.min(area(a),area(b));};
 const clash=t=>{const b=boxes.get(t);return!inside(b,v)||!fits(t,b)||[...boxes].some(([o,ob])=>o!==t&&cover(b,ob))||blocks.some(o=>cover(b,o));};
 if(!texts.some(t=>parseFloat(getComputedStyle(t).fontSize)*k<MIN-0.05||clash(t)))return;
 for(const t of texts)t.dataset.gl=JSON.stringify({size:t.style.fontSize,display:t.style.display,x:t.getAttribute('x'),y:t.getAttribute('y'),transform:t.getAttribute('transform'),anchor:t.getAttribute('text-anchor')});
 // Lines stacked under one another with the same alignment read as one note, so they are judged together.
 const anchorOf=t=>getComputedStyle(t).textAnchor,ax=(t,b)=>{const a=anchorOf(t);return a==='middle'?(b.x0+b.x1)/2:a==='end'?b.x1:b.x0;};
 // Single letters or numbers in a column (a DNA sequence, a table) are not lines of a note, nor is a label on a
 // shape of its own (a reading in its display).
 const onShape=t=>!!(shapeFor(t,'data-gl-badge')||shapeFor(t,'data-gl-within'));
 const stacked=(u,w)=>{const p=boxes.get(u),q=boxes.get(w),gap=q.y0-p.y1;return u.textContent.trim().length>2&&w.textContent.trim().length>2&&!onShape(u)&&!onShape(w)&&anchorOf(u)===anchorOf(w)&&Math.abs(ax(u,p)-ax(w,q))<4&&gap>-1&&gap<(p.y1-p.y0)*0.9;};
 // An axis tick: marked .tick, or a number (with a short unit) in a row or column of three or more such numbers,
 // as drawings that label their own axes set them out.
 const num=t=>/^[−–-]?\d[\d.,]*(\s?[A-Za-z°µ%][A-Za-z°µ%]{0,3})?$/.test(t.textContent.trim());
 const ticks=new Set(texts.filter(t=>t.matches('.tick')));
 // Course graphs mark their ticks, so only pictures that opt in with data-fit-labels have them inferred.
 if(svg.matches('[data-fit-labels]'))for(const key of['y','x']){const lines=new Map();for(const t of texts)if(num(t)&&t.getAttribute(key)!==null){const r=Math.round(parseFloat(t.getAttribute(key)))+anchorOf(t);lines.set(r,(lines.get(r)||[]).concat(t));}for(const l of lines.values())if(l.length>=3)for(const t of l)ticks.add(t);}
 const run=new Map(texts.map(t=>[t,t.textContent.trim().length]));
 const groupOf=new Map(texts.map(t=>[t,[t]]));
 for(const t of texts)for(const w of texts)if(w!==t&&groupOf.get(t)!==groupOf.get(w)&&stacked(t,w)){const g=groupOf.get(t).concat(groupOf.get(w));for(const u of g)groupOf.set(u,g);}
 for(const g of new Set(groupOf.values()))if(g.length>1){const n=g.reduce((s,u)=>s+u.textContent.trim().length+1,0);for(const u of g)run.set(u,Math.max(run.get(u),n));}
 // Short labels first, so a long note gives way to them rather than the other way round.
 const order=texts.slice().sort((a,b)=>a.textContent.length-b.textContent.length);
 const notes=[];
 for(const t of order){
  const f0=parseFloat(getComputedStyle(t).fontSize),x0=t.getAttribute('x'),y0=t.getAttribute('y'),big=f0*k>=MIN-0.05;
  if(big&&!clash(t))continue;
  const others=[...boxes].filter(([o])=>o!==t).map(([,b])=>b).concat(blocks);
  // An axis tick or axis title marks a value or an axis: it is never nudged (a tick may only slide along its axis).
  const turned=t.getAttribute('transform'),slide=x0!==null&&y0!==null&&!turned&&!/[ ,]/.test(x0.trim())&&!/[ ,]/.test(y0.trim()),movable=slide&&!ticks.has(t)&&!t.matches('.axis-label');
  // A small label grows towards MIN px. A label at MIN px or more that covers another or leaves the picture
  // shrinks, down to FLOOR px for a word or TICK px for a tick. A long note stays in the picture only at FLOOR px.
  const long=run.get(t)>=LONG,sizes=[];
  // A word stays in the picture at WORD px or more; a number takes any size that fits.
  const word=/[A-Za-z]{3}/.test(t.textContent);
  // A tick may shrink a little further than other labels on a very narrow screen, rather than cover another.
  if(big){const low=(word?FLOOR:ticks.has(t)?TICK:WORD)/k;for(let f=f0;f>low;f*=0.93)sizes.push(f);sizes.push(low);}
  else{const low=Math.max(f0*1.02,long?FLOOR/k:word?WORD/k:0);for(let f=MIN/k;f>=low;f*=0.93)sizes.push(f);}
  let placed=false;
  // Where it was drawn first, then the other spots the drawing names for it, each at every size in turn.
  const a0=t.getAttribute('text-anchor'),spots=[null,...(slide?spotsOf(t):[])];
  for(const spot of spots){
   const bx=spot?spot.x:x0,by=spot?spot.y:y0;
   if(spot&&spot.anchor)t.setAttribute('text-anchor',spot.anchor);
   for(const f of sizes){
    t.style.fontSize=f+'px';
    // At each size: where it is, moved back inside the picture if it crosses an edge, then nudged a little.
    // An axis tick only slides along its own axis, as charts do at a crowded corner: half its width for a
    // centred tick on the horizontal axis, a little up or down for a right-aligned tick on the vertical one.
    const tick=slide&&ticks.has(t),half=tick?(boxes.get(t).x1-boxes.get(t).x0)/2/f:0;
    const tries=spot?[[0,0]]:movable?[[0,0],[0,-0.35],[0,0.35],[0.35,0],[-0.35,0],[0,-0.7],[0,0.7],[0.7,0],[-0.7,0],[0,-1.05],[0,1.05],[1.05,0],[-1.05,0],[0,-1.4],[0,1.4]]:tick?(anchorOf(t)==='middle'?[[0,0],[half,0],[-half,0]]:[[0,0],[0,-0.45],[0,0.45],[0,-0.9]]):[[0,0]];
    for(const[nx,ny]of tries){
     if(spot||movable||tick||slide&&t.hasAttribute('data-gl-hang')){t.setAttribute('x',String(parseFloat(bx)+nx*f));t.setAttribute('y',String(parseFloat(by)+drop(t,f,f0)+ny*f));}
     let b=measure(t);
     if(movable&&!spot){const dx=b.x0<v.x?v.x-b.x0+1:b.x1>v.x+v.width?v.x+v.width-b.x1-1:0;if(dx){t.setAttribute('x',String(parseFloat(t.getAttribute('x'))+dx));b=measure(t);}}
     // A rotated axis title that crosses an edge moves back inside as a whole.
     else if(turned){const dx=b.x0<v.x?v.x-b.x0+1:b.x1>v.x+v.width?v.x+v.width-b.x1-1:0,dy=b.y0<v.y?v.y-b.y0+1:b.y1>v.y+v.height?v.y+v.height-b.y1-1:0;t.setAttribute('transform',(dx||dy?`translate(${dx} ${dy}) `:'')+turned);b=measure(t);}
     // Axis ticks and titles sit tight against each other by design, so only a real overlap counts for them.
     if(inside(b,v)&&(spot?clear(t,b):fits(t,b))&&!others.some(o=>tick||t.matches('.axis-label')?cover(b,o):hits(b,o))){boxes.set(t,b);placed=true;break;}
    }
    if(placed)break;
    if(slide){t.setAttribute('x',x0);t.setAttribute('y',y0);}
    if(turned)t.setAttribute('transform',turned);
   }
   if(placed)break;
   if(a0===null)t.removeAttribute('text-anchor');else t.setAttribute('text-anchor',a0);
  }
  if(placed)continue;
  t.style.fontSize='';boxes.set(t,measure(t));
  // A word that stays well under FLOOR px is listed under the picture too; a number stays where it is.
  // An axis title that still leaves the picture or covers a label at FLOOR px is listed too (very narrow screens).
  if(!big&&f0*k<FLOOR&&(long||(word&&f0*k<WORD))||big&&word&&(long||turned)&&clash(t))notes.push(t);
 }
 // Ticks along one axis keep one size: the smallest any of them needed.
 // Rows are found where the ticks were drawn, since a hanging tick has moved down by now.
 // A tick that shrinks has a smaller box, so a sixth of it is smaller too: a neighbour it overlapped a little while it
 // was bigger (one placed against it then) may now cover it. The row then shrinks a step at a time, down to TICK px,
 // until no new cover is left.
 const coveredBy=t=>[...boxes].filter(([o,ob])=>o!==t&&cover(boxes.get(t),ob)).map(([o])=>o);
 for(const key of['y','x']){const rows=new Map();for(const t of texts){const at=JSON.parse(t.dataset.gl)[key];if(ticks.has(t)&&at!==null){const r=key+Math.round(parseFloat(at))+anchorOf(t);rows.set(r,(rows.get(r)||[]).concat(t));}}
  for(const row of rows.values())if(row.length>1){
   const before=new Map(row.map(t=>[t,new Set(coveredBy(t))]));
   const resize=f=>{for(const t of row)if(parseFloat(getComputedStyle(t).fontSize)>f+0.01){t.style.fontSize=f+'px';
    if(t.hasAttribute('data-gl-hang'))t.setAttribute('y',String(parseFloat(JSON.parse(t.dataset.gl).y)+drop(t,f,size0.get(t))));boxes.set(t,measure(t));}};
   let f=Math.min(...row.map(t=>parseFloat(getComputedStyle(t).fontSize)));resize(f);
   while(f>TICK/k+0.01&&row.some(t=>coveredBy(t).some(o=>!before.get(t).has(o)))){f=Math.max(f*0.93,TICK/k);resize(f);}}}
 // A note keeps its other lines with it, so a paragraph is never split between the picture and the list.
 for(const t of notes.slice())for(const u of groupOf.get(t))if(!notes.includes(u)){const o=JSON.parse(u.dataset.gl);u.style.fontSize=o.size;if(o.x!==null)u.setAttribute('x',o.x);if(o.y!==null)u.setAttribute('y',o.y);if(o.transform!==null)u.setAttribute('transform',o.transform);boxes.set(u,measure(u));notes.push(u);}
 // Badges drawn alike in a column or a row (numbered steps, two nuclei) keep one size, the smallest any of them got,
 // and one that was nudged goes back where it was drawn if there is room there now.
 for(const key of['x','y']){const lines=new Map();for(const t of texts)if(shapeFor(t,'data-gl-badge')&&!notes.includes(t)){const o=JSON.parse(t.dataset.gl),r=key+o[key]+anchorOf(t)+size0.get(t);lines.set(r,(lines.get(r)||[]).concat(t));}
  for(const line of lines.values())if(line.length>1){const f=Math.min(...line.map(t=>parseFloat(getComputedStyle(t).fontSize)));
   for(const t of line){if(parseFloat(getComputedStyle(t).fontSize)>f+0.01)t.style.fontSize=f+'px';
    const o=JSON.parse(t.dataset.gl),x=t.getAttribute('x'),y=t.getAttribute('y');
    if(o.x!==null&&o.y!==null&&(x!==o.x||y!==o.y)){t.setAttribute('x',o.x);t.setAttribute('y',o.y);const b=measure(t);
     if(inside(b,v)&&fits(t,b)&&![...boxes].some(([u,ub])=>u!==t&&!notes.includes(u)&&hits(b,ub))&&!blocks.some(c=>hits(b,c))){boxes.set(t,b);continue;}
     t.setAttribute('x',x);t.setAttribute('y',y);}
    boxes.set(t,measure(t));}}}
 if(!notes.length)return;
 // Long notes that cannot grow: a numbered marker in the picture, the full text in a list under it.
 // Lines of one note (stacked, same alignment) become one item with one marker.
 notes.sort((a,b)=>{const p=boxes.get(a),q=boxes.get(b);return p.y0-q.y0||p.x0-q.x0;});
 const groups=[];for(const t of notes){const b=boxes.get(t),g=groups.find(g=>{const l=g[g.length-1],lb=boxes.get(l),gap=b.y0-lb.y1;return anchorOf(l)===anchorOf(t)&&Math.abs(ax(l,lb)-ax(t,b))<4&&gap>-1&&gap<(lb.y1-lb.y0)*0.9;});if(g)g.push(t);else groups.push([t]);}
 const list=document.createElement('ol');list.className='graph-notes';list.setAttribute('aria-label','Labels in the picture');
 const taken=[...boxes].filter(([t])=>!notes.includes(t)).map(([,b])=>b).concat(blocks);
 // Straight horizontal and vertical lines drawn in the picture, as thin boxes.
 const rules=[...svg.querySelectorAll('line')].filter(l=>!l.closest('defs')&&getComputedStyle(l).stroke!=='none'&&l.getBoundingClientRect().width+l.getBoundingClientRect().height>0).map(box).filter(b=>b.x1-b.x0<0.01||b.y1-b.y0<0.01);
 groups.slice(0,MARKS.length).forEach((g,i)=>{
  const first=g[0],b=boxes.get(first),anchor=anchorOf(first);
  const mark=document.createElementNS('http://www.w3.org/2000/svg','text');mark.setAttribute('class','gl-marker');mark.setAttribute('aria-hidden','true');
  mark.setAttribute('text-anchor',anchor==='middle'?'middle':anchor==='end'?'end':'start');mark.style.fontSize=(MIN/k)+'px';mark.textContent=MARKS[i];
  // A listed label's badge is hidden with it: the marker takes the place of both.
  for(const t of g){t.style.display='none';const s=shapeFor(t,'data-gl-badge');if(s){keep(s);s.style.display='none';}}first.parentNode.insertBefore(mark,first.nextSibling);
  // Where the note was, or the nearest free spot around it, inside the picture.
  const x=ax(first,b),y=b.y1-(b.y1-b.y0)*0.2,h=MIN/k,W=b.x1-b.x0;
  // The hidden note's own line is free, so the marker may sit anywhere along it.
  const along=(anchor==='middle'?[-0.25,0.25,-0.5,0.5]:[0.25,0.5,0.75,1].map(f=>anchor==='end'?-f:f)).map(f=>[f*W,0]);
  const own=[[0,0],...along],away=[[0,-h],[0,h],[h,0],[-h,0],[0,-2*h],[0,2*h],[2*h,0],[-2*h,0],[h,-h],[-h,-h],[h,h],[-h,h]];
  // On the note's own line first, at either size, and only then around it; clear of the picture's straight lines
  // too (axes, ticks, a grid) if any spot is, before settling for one that only keeps clear of other labels.
  const tries=[];for(const group of[own,away])for(const size of[MIN/k,FLOOR/k])for(const step of group)tries.push([size,step]);
  let best=null;
  // A spot whose marker pokes out of the picture by less than half a marker moves back in (a note on the bottom line).
  const back=mb=>[Math.max(v.x-mb.x0,0)+Math.min(v.x+v.width-mb.x1,0),Math.max(v.y-mb.y0,0)+Math.min(v.y+v.height-mb.y1,0)];
  for(const strict of[true,false]){for(const[size,[dx,dy]]of tries){mark.style.fontSize=size+'px';mark.setAttribute('x',String(x+dx));mark.setAttribute('y',String(y+dy));let mb=box(mark);
   if(!inside(mb,v)){const[sx,sy]=back(mb);if(Math.abs(sx)<=h/2&&Math.abs(sy)<=h/2){mark.setAttribute('x',String(x+dx+sx));mark.setAttribute('y',String(y+dy+sy));mb=box(mark);}}
   if(inside(mb,v)&&!taken.some(o=>hits(mb,o))&&!(strict&&rules.some(o=>hits(mb,o,0.5)))){best=mb;break;}}if(best)break;}
  if(!best){mark.style.fontSize=(MIN/k)+'px';mark.setAttribute('x',String(x));mark.setAttribute('y',String(y));best=box(mark);}
  taken.push(best);
  const li=document.createElement('li');li.dataset.mark=MARKS[i];li.textContent=g.map(t=>t.textContent.trim()).join('\n');list.appendChild(li);
 });
 svg.insertAdjacentElement('afterend',list);
}
let queued=new Set(),frame=0;
function schedule(svg){queued.add(svg);if(!frame)frame=requestAnimationFrame(()=>{frame=0;const all=[...queued];queued=new Set();for(const s of all)try{fit(s);}catch(e){/* a graph that cannot be measured is left as drawn */}});}
function watch(){
 if(!root.document||!root.MutationObserver)return;
 const sizes=root.ResizeObserver?new ResizeObserver(entries=>{for(const e of entries)schedule(e.target);}):null;
 const add=node=>{if(!(node instanceof Element))return;const svgs=node.matches(SELECTOR)?[node]:node.querySelectorAll(SELECTOR);for(const s of svgs){schedule(s);if(sizes)sizes.observe(s);}};
 // A picture redrawn in place (new labels inside the same svg) is fitted again; the markers this script adds are not
 // a redraw, so they do not set it off again.
 const own=n=>n instanceof Element&&n.classList.contains('gl-marker');
 new MutationObserver(records=>{for(const r of records){for(const n of r.addedNodes)add(n);
  const svg=r.target instanceof Element&&r.target.closest(SELECTOR);if(svg&&[...r.addedNodes,...r.removedNodes].some(n=>!own(n)))schedule(svg);}}).observe(document.body,{childList:true,subtree:true});
 add(document.body);
 if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{for(const s of document.querySelectorAll(SELECTOR))schedule(s);});
}
const api={fit,restore,MIN,FLOOR};
if(typeof module==='object'&&module.exports)module.exports=api;else{root.QuidenceGraphLabels=api;if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',watch);else watch();}
})(typeof window==='undefined'?globalThis:window);
