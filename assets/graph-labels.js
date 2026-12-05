(function(root){
'use strict';
// Course graphs are drawn on a fixed 520 × 300 picture and shrink with a narrow screen, so their labels shrink too:
// a 12-unit label is about 7 px on a phone. On screen only, this keeps labels readable.
//  - Each small label grows towards MIN px, as far as it fits inside the picture without coming near another label.
//    A label that would leave the picture is moved back inside, or nudged a little to find room.
//  - An axis tick only slides along its axis and may shrink to TICK px; an axis title may shrink, and a rotated one
//    moves back inside as a whole. Ticks along one axis keep one size. A course graph marks its ticks: .tick, or
//    data-gl-tick for a number that keeps the size it is drawn at.
//  - A long note, or a word that cannot reach WORD px, moves into a list under the picture, and a circled letter
//    takes its place (circled letters, because several drawings number their steps with circled digits). The letter
//    has a halo in the colour behind the picture, so the lines drawn before it go under it.
//  - A label drawn on a shape of its own names that shape, drawn just before it. A badge (data-gl-badge: a numbered
//    disc, a nucleus, a scale's display) grows and moves with its label, about the label's anchor point, and the two
//    count as one box. A holder (data-gl-within: a bar drawn to scale) stays as drawn, and the label grows only as far
//    as its letters stay inside it, a quarter of the font size from its sides. In a round holder (an atom) the label
//    grows about the middle of its capitals, and their corners keep inside the rim.
//  - A label that hangs under a line (data-gl-hang: the numbers under an x axis) keeps the top of its letters where
//    it was drawn and grows downwards, so it never grows up into the line.
//  - A label may name other places for itself (data-gl-spots="x y anchor; x y anchor"), tried in turn when it cannot
//    stay where it was drawn (inside its holder, if it has one): there it stays clear of its holder and a quarter of
//    the font size inside the picture, and is not nudged. A place may be given partly in font sizes (x+0.9em y-0.3em),
//    so that it moves out as the label grows.
//  - A label may keep clear of lines (data-gl-clear: a selector for them, such as the arrows and axes of a plane). Its
//    box then keeps PAD units from each line, from the arrowhead at the end of one (a triangle), and from a filled
//    shape the selector names. It tries every place it has at one size before a smaller one; if none is clear at any
//    size, it tries them again clear of arrowheads and filled shapes only, and then is placed as any other label.
//    Where it still crosses a line, it gets a halo if it names one (data-gl-halo: the picture's background colour), so
//    that the line goes under it. Such a label gives way to the others: a label placed before it does not avoid the
//    place where it was drawn, since it finds a place of its own afterwards.
//    It may name fewer lines for a second try (data-gl-soft: a selector, such as the arrows without the axes): where no
//    place is clear of all its lines, it tries every place clear of those only, where it may also cover one label that
//    gives way (data-gl-yield: a number on an axis), which is then left out. Next it tries places further out
//    (data-gl-far, given as data-gl-spots are), clear of all its lines; then, clear of arrowheads and filled shapes
//    only, places that cover no label that gives way, and with data-gl-soft, places that cover one. A label never
//    makes more than one other give way.
//  - A label that names an arrow (data-gl-own: a selector for it) never lies on that arrow, and is never farther from
//    it than from another arrow among the lines it keeps clear of (those that end in an arrowhead), by more than a
//    quarter of its font size. Only as a last resort, placed as any other label, may it break that.
//  - A label that repeats what the picture already shows (the 0 at the origin of a plane with numbered axes) may be
//    left out while the picture is drawn narrower than a given width (data-gl-hide-below, in px).
//  - Numbers along an axis may be thinned (data-gl-thin: a number's level, 0 on every grid line, 1 on every second,
//    2 on every fourth). Where one of them cannot keep MIN px, the picture is fitted again without the numbers of
//    level 0, then without those of level 1, until every number left keeps MIN px or only the highest level is left.
//  - A picture that gives the colour behind it (data-gl-halo on the svg) puts a halo in that colour round each label
//    whose box a line runs through, a quarter of its font size wide, so that the lines drawn before the label go under
//    it near its letters. A label on a shape of its own does not count that shape's outline as a line. A label too
//    light to read on that colour (one drawn on a darker shape) gets no halo.
// On a wide screen nothing grows; only a label that leaves the picture, covers another or crosses a line it keeps
// clear of is fixed.
// The drawing code, saved records and exports are unchanged.
// HANG is the height of capitals and digits as a share of the font size (0.70–0.73 in common sans-serif fonts).
const MIN=12,FLOOR=11,WORD=9.5,TICK=9,LONG=12,PAD=1.5,HANG=0.72,MARKS='ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏ';
// Course graphs, and any other picture that opts in with data-fit-labels (coordinate planes, lab pictures).
const SELECTOR='svg.course-model-graph, svg[data-fit-labels]';
// Parts of a picture that are not drawn where they stand: the inside of a marker, a clip path and the like.
const SKIP='defs,marker,clipPath,mask,pattern,symbol';
const box=t=>{const b=t.getBBox(),m=t.getCTM(),s=t.ownerSVGElement.getCTM();
 // Corners in the picture's own units: the label's transform (a rotated axis label) relative to the svg.
 const r=s?s.inverse().multiply(m):m;const p=[[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].map(([x,y])=>[r.a*x+r.c*y+r.e,r.b*x+r.d*y+r.f]);
 const xs=p.map(q=>q[0]),ys=p.map(q=>q[1]);return{x0:Math.min(...xs),x1:Math.max(...xs),y0:Math.min(...ys),y1:Math.max(...ys)};};
// Two labels clash when they come closer than PAD units, so a fitted label never touches its neighbour.
const hits=(a,b,pad=PAD)=>Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0)>-pad&&Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0)>-pad;
const inside=(a,v)=>a.x0>=v.x-0.5&&a.x1<=v.x+v.width+0.5&&a.y0>=v.y-0.5&&a.y1<=v.y+v.height+0.5;
const shapeFor=(t,attr)=>{const s=t.previousElementSibling;return s&&s.hasAttribute(attr)?s:null;};
const round=s=>s.localName==='circle'||s.localName==='ellipse';
// A badge's own transform and display, kept the first time the fitter changes it.
const keep=s=>{if(!s.dataset.gl)s.dataset.gl=JSON.stringify({transform:s.getAttribute('transform'),display:s.style.display});return JSON.parse(s.dataset.gl);};
function restore(svg){
 for(const t of svg.querySelectorAll('text[data-gl]')){const o=JSON.parse(t.dataset.gl);t.style.fontSize=o.size;t.style.display=o.display;if(o.x===null)t.removeAttribute('x');else t.setAttribute('x',o.x);if(o.y===null)t.removeAttribute('y');else t.setAttribute('y',o.y);if(o.transform===null)t.removeAttribute('transform');else t.setAttribute('transform',o.transform);
  if(o.anchor!==undefined){if(o.anchor===null)t.removeAttribute('text-anchor');else t.setAttribute('text-anchor',o.anchor);}
  if(o.paint)[t.style.paintOrder,t.style.stroke,t.style.strokeWidth,t.style.strokeLinejoin]=o.paint;t.removeAttribute('data-gl-yielded');delete t.dataset.gl;}
 for(const s of svg.querySelectorAll('[data-gl-badge][data-gl]')){const o=JSON.parse(s.dataset.gl);if(o.transform===null)s.removeAttribute('transform');else s.setAttribute('transform',o.transform);s.style.display=o.display;delete s.dataset.gl;}
 for(const m of svg.querySelectorAll('.gl-marker'))m.remove();
 const list=svg.parentElement&&svg.parentElement.querySelector(':scope > ol.graph-notes');if(list)list.remove();
}
// The saved state of a label, put back by restore().
const save=t=>{t.dataset.gl=JSON.stringify({size:t.style.fontSize,display:t.style.display,x:t.getAttribute('x'),y:t.getAttribute('y'),transform:t.getAttribute('transform'),anchor:t.getAttribute('text-anchor'),paint:[t.style.paintOrder,t.style.stroke,t.style.strokeWidth,t.style.strokeLinejoin]});};
// A place in a spot: units of the picture, with an optional part in font sizes (300+0.9em).
const place=s=>{const m=/^([-+]?(?:\d+\.?\d*|\.\d+))(?:([-+](?:\d+\.?\d*|\.\d+))em)?$/.exec(s||'');return m?{u:parseFloat(m[1]),em:m[2]?parseFloat(m[2]):0}:null;};
// A halo in a colour, a quarter of the label's font size wide.
const ring=(t,colour)=>{t.style.paintOrder='stroke';t.style.stroke=colour;t.style.strokeWidth=(parseFloat(getComputedStyle(t).fontSize)/4)+'px';t.style.strokeLinejoin='round';};
function fit(svg){
 if(!svg.isConnected||!svg.viewBox||!svg.viewBox.baseVal)return;
 restore(svg);
 const v=svg.viewBox.baseVal,rect=svg.getBoundingClientRect(),w=rect.width;if(!w||!v.width)return;
 // A label left out on a small picture. The picture is drawn at the scale that fits its box (preserveAspectRatio,
 // "meet" unless it says otherwise), which is narrower than the box when CSS limits the height.
 const par=svg.preserveAspectRatio&&svg.preserveAspectRatio.baseVal,sx=w/v.width,sy=v.height?rect.height/v.height:sx;
 const drawn=(!par||par.align===1?sx:par.meetOrSlice===2?Math.max(sx,sy):Math.min(sx,sy))*v.width;
 // On a wide screen nothing needs to grow, but a label that leaves the picture or covers another is still fixed.
 const k=w/v.width;
 // A label's box reaches about a quarter of the font size above its capitals and a fifth below the baseline, where a
 // letter with a tail (g, p, q, y, a bracket, a comma) reaches. A holder with an outline (a rectangle drawn to scale)
 // has that line over its edge, so the capitals and any tails keep inside half its stroke width as well; in a filled
 // holder without one (a scale's display) a tail may reach the edge.
 const fits=(t,b)=>{const s=shapeFor(t,'data-gl-within');if(!s)return true;const c=box(s),f=parseFloat(getComputedStyle(t).fontSize),o=getComputedStyle(s);
  const w=o.stroke&&o.stroke!=='none'?parseFloat(o.strokeWidth)/2||0:0,tail=w&&/[gjpqy,;()[\]{}|_]/.test(t.textContent)?0:f/5;
  // A round holder: the corners of the capitals, from their top to the baseline, inside the rim.
  if(round(s)){const cx=(c.x0+c.x1)/2,cy=(c.y0+c.y1)/2,rx=(c.x1-c.x0)/2-w,ry=(c.y1-c.y0)/2-w;
   return[[b.x0,b.y0+f/4],[b.x1,b.y0+f/4],[b.x0,b.y1-f/5],[b.x1,b.y1-f/5]].every(([x,y])=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1);}
  return b.x0>=c.x0+f/4&&b.x1<=c.x1-f/4&&b.y0+f/4>=c.y0+w&&b.y1-tail<=c.y1-w;};
 // At one of its other spots a label keeps clear of its holder and a quarter of the font size inside the picture.
 const clear=(t,b)=>{const s=shapeFor(t,'data-gl-within'),f=parseFloat(getComputedStyle(t).fontSize);
  return b.x0>=v.x+f/4&&b.x1<=v.x+v.width-f/4&&b.y0>=v.y+f/4&&b.y1<=v.y+v.height-f/4&&!(s&&hits(b,box(s),f/4));};
 // A hanging label moves down as it grows, by the growth of its capitals; shrinking keeps its baseline. A label in a
 // round holder keeps the middle of its capitals where it was drawn.
 const drop=(t,f,f0)=>{if(t.hasAttribute('data-gl-hang'))return HANG*Math.max(0,f-f0);const s=shapeFor(t,'data-gl-within');return s&&round(s)?HANG*(f-f0)/2:0;};
 const spotsOf=(t,name='data-gl-spots')=>(t.getAttribute(name)||'').split(';').map(s=>s.trim().split(/\s+/)).map(([x,y,a])=>({x:place(x),y:place(y),anchor:a||null})).filter(s=>s.x&&s.y);
 // The ink of a shape, found once (the lines do not move while labels are fitted): points along its stroke, half its
 // width around each; the arrowhead at the end of a line (marker-end) as a triangle from its tip to its back; a filled
 // circle as a circle, with its stroke; any other filled shape as its box. The ink of the shapes a selector names is
 // theirs together.
 const inks=new Map(),s0=svg.getCTM(),none=()=>({pts:[],heads:[],boxes:[],circles:[]});
 const inkEl=el=>{
  if(inks.has(el))return inks.get(el);const ink=none();inks.set(el,ink);
  if(el.closest('defs')||typeof el.getBBox!=='function')return ink;const r=el.getBoundingClientRect(),st=getComputedStyle(el);if(r.width+r.height===0||st.visibility==='hidden')return ink;
  const m=s0?s0.inverse().multiply(el.getCTM()):el.getCTM(),at=p=>({x:m.a*p.x+m.c*p.y+m.e,y:m.b*p.x+m.d*p.y+m.f});
  const sw=st.stroke&&st.stroke!=='none'?parseFloat(st.strokeWidth)||0:0;
  if(sw>0&&typeof el.getTotalLength==='function'){const L=el.getTotalLength(),n=Math.max(1,Math.ceil(L/2));
   for(let i=0;i<=n;i++)ink.pts.push({...at(el.getPointAtLength(L*i/n)),r:sw/2});
   const id=/url\(["']?#([^"')]+)["']?\)/.exec(st.markerEnd||''),mk=id&&svg.ownerDocument.getElementById(id[1]);
   if(mk&&mk.localName==='marker'&&L>0.5){
    // The head's shape in the marker's units, scaled by the stroke width (markerUnits="strokeWidth", the default)
    // and by the marker's viewBox, if it has one; its tip and back are measured from the line's end.
    const shapes=[...mk.children].filter(c=>typeof c.getBBox==='function').map(c=>c.getBBox());
    if(shapes.length){const bx0=Math.min(...shapes.map(b=>b.x)),bx1=Math.max(...shapes.map(b=>b.x+b.width)),by0=Math.min(...shapes.map(b=>b.y)),by1=Math.max(...shapes.map(b=>b.y+b.height));
     const vb=mk.viewBox.baseVal,f=(mk.markerUnits.baseVal===1?1:sw)*(vb&&vb.width&&vb.height?Math.min(mk.markerWidth.baseVal.value/vb.width,mk.markerHeight.baseVal.value/vb.height):1);
     const rx=mk.refX.baseVal.value,ry=mk.refY.baseVal.value,front=(bx1-rx)*f,back=(rx-bx0)*f,half=Math.max(ry-by0,by1-ry)*f;
     const e=at(el.getPointAtLength(L)),q=at(el.getPointAtLength(Math.max(0,L-0.5))),d=Math.hypot(e.x-q.x,e.y-q.y)||1,ux=(e.x-q.x)/d,uy=(e.y-q.y)/d;
     ink.heads.push([[e.x+ux*front,e.y+uy*front],[e.x-ux*back-uy*half,e.y-uy*back+ux*half],[e.x-ux*back+uy*half,e.y-uy*back-ux*half]]);}}}
  if(st.fill&&st.fill!=='none'&&el.localName==='circle'){const c=at({x:el.cx.baseVal.value,y:el.cy.baseVal.value});ink.circles.push({...c,r:el.r.baseVal.value*Math.sqrt(Math.abs(m.a*m.d-m.b*m.c))+sw/2});}
  else if(st.fill&&st.fill!=='none'&&/^(ellipse|rect|polygon)$/.test(el.localName)){const b=box(el);ink.boxes.push({x0:b.x0-sw/2,x1:b.x1+sw/2,y0:b.y0-sw/2,y1:b.y1+sw/2});}
  return ink;};
 const inkOf=sel=>{
  if(inks.has(sel))return inks.get(sel);const ink=none();inks.set(sel,ink);
  let els=[];try{els=[...svg.querySelectorAll(sel)];}catch(e){return ink;}
  for(const el of els){const e=inkEl(el);for(const key of Object.keys(ink))for(const x of e[key])ink[key].push(x);}
  return ink;};
 // An arrowhead comes within PAD of a box unless a line along a side of one of them (the box grown by PAD) separates
 // them. Without lines, only the arrowheads and filled shapes count.
 const near=(b,p)=>p.x>b.x0-p.r-PAD&&p.x<b.x1+p.r+PAD&&p.y>b.y0-p.r-PAD&&p.y<b.y1+p.r+PAD;
 const apart=(a,c)=>[a,c].some(s=>s.some((p,i)=>{const q=s[(i+1)%s.length],nx=q[1]-p[1],ny=p[0]-q[0];if(!nx&&!ny)return false;
  const pa=a.map(([x,y])=>x*nx+y*ny),pc=c.map(([x,y])=>x*nx+y*ny);return Math.max(...pa)<=Math.min(...pc)||Math.max(...pc)<=Math.min(...pa);}));
 const corners=b=>[[b.x0,b.y0],[b.x1,b.y0],[b.x1,b.y1],[b.x0,b.y1]];
 const onHead=(b,h)=>!apart(corners({x0:b.x0-PAD,x1:b.x1+PAD,y0:b.y0-PAD,y1:b.y1+PAD}),h);
 // soft: clear of the lines the label names for a second try (data-gl-soft) rather than all of them.
 const crosses=(t,b,lines=true,soft=false)=>{const sel=soft&&t.getAttribute('data-gl-soft')||t.getAttribute('data-gl-clear');if(!sel)return false;const ink=inkOf(sel);
  return lines&&ink.pts.some(p=>near(b,p))||ink.heads.some(h=>onHead(b,h))||ink.boxes.some(o=>hits(b,o))||
   ink.circles.some(c=>Math.hypot(Math.max(b.x0,Math.min(c.x,b.x1))-c.x,Math.max(b.y0,Math.min(c.y,b.y1))-c.y)<c.r+PAD);};
 // How far a box is from a shape's ink (0 or less where they meet).
 const toBox=(b,x,y)=>Math.hypot(Math.max(b.x0-x,0,x-b.x1),Math.max(b.y0-y,0,y-b.y1));
 const gap=(b,ink)=>{let d=Infinity;
  for(const p of ink.pts)d=Math.min(d,toBox(b,p.x,p.y)-p.r);
  for(const h of ink.heads){if(!apart(corners(b),h))return 0;for(let i=0;i<3;i++){const[px,py]=h[i],[qx,qy]=h[(i+1)%3];for(let j=0;j<4;j++)d=Math.min(d,toBox(b,px+(qx-px)*j/4,py+(qy-py)*j/4));}}
  for(const o of ink.boxes)d=Math.min(d,Math.hypot(Math.max(o.x0-b.x1,0,b.x0-o.x1),Math.max(o.y0-b.y1,0,b.y0-o.y1)));
  for(const c of ink.circles)d=Math.min(d,toBox(b,c.x,c.y)-c.r);
  return d;};
 // A label that names an arrow (data-gl-own) never lies on it, and is no farther from it than from any other arrow it
 // keeps clear of, give or take a quarter of its font size (3 px at 12 px): a difference that small does not make it
 // read as another arrow's name, where two arrows run close together or meet.
 const arrows=new Map();
 const owns=(t,b)=>{const sel=t.getAttribute('data-gl-own');if(!sel)return true;
  if(!arrows.has(t)){let mine=[],rivals=[];try{mine=[...svg.querySelectorAll(sel)];rivals=[...svg.querySelectorAll(t.getAttribute('data-gl-clear')||'none')];}catch(e){}
   arrows.set(t,{mine,rivals:rivals.filter(el=>!mine.includes(el)&&/url\(/.test(getComputedStyle(el).markerEnd||''))});}
  const{mine,rivals}=arrows.get(t);if(!mine.length)return true;
  const d=Math.min(...mine.map(el=>gap(b,inkEl(el))));
  const give=parseFloat(getComputedStyle(t).fontSize)/4;
  return d>0&&rivals.every(el=>gap(b,inkEl(el))>=d-give);};
 // One fitting of the picture, with the labels left out so far hidden.
 const layout=()=>{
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
 const boxes=new Map(texts.map(t=>[t,measure(t)]));
 // A label's box includes the space above and below its letters, and drawings often set one label right against
 // another, so labels as drawn clash only where they overlap by more than a sixth of the smaller box.
 const area=b=>(b.x1-b.x0)*(b.y1-b.y0),cover=(a,b)=>{const w=Math.min(a.x1,b.x1)-Math.max(a.x0,b.x0),h=Math.min(a.y1,b.y1)-Math.max(a.y0,b.y0);return w>1&&h>1&&w*h>0.15*Math.min(area(a),area(b));};
 // A label that keeps clear of lines and is not placed yet gives way (once the labels are being placed: away, true).
 const done=new Set(),gives=o=>o.hasAttribute('data-gl-clear')&&!done.has(o);
 const clash=(t,away=false)=>{const b=boxes.get(t);return!inside(b,v)||!fits(t,b)||crosses(t,b)||!owns(t,b)||[...boxes].some(([o,ob])=>o!==t&&!(away&&gives(o))&&cover(b,ob))||blocks.some(o=>cover(b,o));};
 if(!texts.some(t=>parseFloat(getComputedStyle(t).fontSize)*k<MIN-0.05||clash(t)))return;
 for(const t of texts)save(t);
 // Lines stacked under one another with the same alignment read as one note, so they are judged together.
 const anchorOf=t=>getComputedStyle(t).textAnchor,ax=(t,b)=>{const a=anchorOf(t);return a==='middle'?(b.x0+b.x1)/2:a==='end'?b.x1:b.x0;};
 // Single letters or numbers in a column (a DNA sequence, a table) are not lines of a note, nor is a label on a
 // shape of its own (a reading in its display).
 const onShape=t=>!!(shapeFor(t,'data-gl-badge')||shapeFor(t,'data-gl-within'));
 const stacked=(u,w)=>{const p=boxes.get(u),q=boxes.get(w),gap=q.y0-p.y1;return u.textContent.trim().length>2&&w.textContent.trim().length>2&&!onShape(u)&&!onShape(w)&&anchorOf(u)===anchorOf(w)&&Math.abs(ax(u,p)-ax(w,q))<4&&gap>-1&&gap<(p.y1-p.y0)*0.9;};
 // An axis tick: marked .tick, or a number (with a short unit) in a row or column of three or more such numbers,
 // as drawings that label their own axes set them out.
 const num=t=>/^[−–-]?\d[\d.,]*(\s?[A-Za-z°µ%][A-Za-z°µ%]{0,3})?$/.test(t.textContent.trim());
 const ticks=new Set(texts.filter(t=>t.matches('.tick,[data-gl-tick]')));
 // Course graphs mark their ticks, so only pictures that opt in with data-fit-labels have them inferred.
 if(svg.matches('[data-fit-labels]'))for(const key of['y','x']){const lines=new Map();for(const t of texts)if(num(t)&&t.getAttribute(key)!==null){const r=Math.round(parseFloat(t.getAttribute(key)))+anchorOf(t);lines.set(r,(lines.get(r)||[]).concat(t));}for(const l of lines.values())if(l.length>=3)for(const t of l)ticks.add(t);}
 const run=new Map(texts.map(t=>[t,t.textContent.trim().length]));
 const groupOf=new Map(texts.map(t=>[t,[t]]));
 for(const t of texts)for(const w of texts)if(w!==t&&groupOf.get(t)!==groupOf.get(w)&&stacked(t,w)){const g=groupOf.get(t).concat(groupOf.get(w));for(const u of g)groupOf.set(u,g);}
 for(const g of new Set(groupOf.values()))if(g.length>1){const n=g.reduce((s,u)=>s+u.textContent.trim().length+1,0);for(const u of g)run.set(u,Math.max(run.get(u),n));}
 // Short labels first, so a long note gives way to them rather than the other way round.
 const order=texts.slice().sort((a,b)=>a.textContent.length-b.textContent.length);
 const notes=[];
 // Labels that may be left out to make room for a label that keeps clear of lines (data-gl-yield).
 const yielding=texts.filter(t=>t.hasAttribute('data-gl-yield'));
 for(const t of order){
  done.add(t);
  const f0=parseFloat(getComputedStyle(t).fontSize),x0=t.getAttribute('x'),y0=t.getAttribute('y'),big=f0*k>=MIN-0.05;
  if(big&&!clash(t,true))continue;
  const others=[...boxes].filter(([o])=>o!==t&&!gives(o)).map(([,b])=>b).concat(blocks);
  // The others, without the labels that may give way.
  const firm=[...boxes].filter(([o])=>o!==t&&!gives(o)&&!o.hasAttribute('data-gl-yield')).map(([,b])=>b).concat(blocks);
  // An axis tick or axis title marks a value or an axis: it is never nudged (a tick may only slide along its axis).
  const turned=t.getAttribute('transform'),slide=x0!==null&&y0!==null&&!turned&&!/[ ,]/.test(x0.trim())&&!/[ ,]/.test(y0.trim()),movable=slide&&!ticks.has(t)&&!t.matches('.axis-label');
  // A small label grows towards MIN px. A label at MIN px or more that covers another or leaves the picture
  // shrinks, down to FLOOR px for a word or TICK px for a tick. A long note stays in the picture only at FLOOR px.
  const long=run.get(t)>=LONG,sizes=[];
  // A word stays in the picture at WORD px or more; a number takes any size that fits.
  const word=/[A-Za-z]{3}/.test(t.textContent);
  // A tick may shrink a little further than other labels on a very narrow screen, rather than cover another. A label
  // that keeps clear of lines (an arrow's name) keeps FLOOR px as a word does: below that it rather takes its halo.
  if(big){const low=(word||t.hasAttribute('data-gl-clear')?FLOOR:ticks.has(t)?TICK:WORD)/k;for(let f=f0;f>low;f*=0.93)sizes.push(f);sizes.push(low);}
  else{const low=Math.max(f0*1.02,long?FLOOR/k:word?WORD/k:0);for(let f=MIN/k;f>=low;f*=0.93)sizes.push(f);}
  let placed=false,over=false;
  // Where it was drawn first, then the other spots the drawing names for it, each at every size in turn. A label that
  // keeps clear of lines tries every place at one size before a smaller one, in the stages set out at the top: clear
  // of its lines (pass 2), clear of their arrowheads and filled shapes only (pass 1), and last as any other label
  // (pass 0).
  const a0=t.getAttribute('text-anchor'),spots=[null,...(slide?spotsOf(t):[])],tick=slide&&ticks.has(t),b0=boxes.get(t);
  const reset=()=>{if(slide){t.setAttribute('x',x0);t.setAttribute('y',y0);}if(turned)t.setAttribute('transform',turned);boxes.set(t,b0);};
  const at=(spot,f,st)=>{
   if(spot&&spot.anchor)t.setAttribute('text-anchor',spot.anchor);else if(a0===null)t.removeAttribute('text-anchor');else t.setAttribute('text-anchor',a0);
   t.style.fontSize=f+'px';
   const bx=spot?spot.x.u+spot.x.em*f:parseFloat(x0),by=spot?spot.y.u+spot.y.em*f:parseFloat(y0),pass=st.p;
   // At each size: where it is, moved back inside the picture if it crosses an edge, then nudged a little.
   // An axis tick only slides along its own axis, as charts do at a crowded corner: half its width for a
   // centred tick on the horizontal axis, a little up or down for a right-aligned tick on the vertical one.
   const half=tick?(boxes.get(t).x1-boxes.get(t).x0)/2/f:0;
   const tries=spot?[[0,0]]:movable?[[0,0],[0,-0.35],[0,0.35],[0.35,0],[-0.35,0],[0,-0.7],[0,0.7],[0.7,0],[-0.7,0],[0,-1.05],[0,1.05],[1.05,0],[-1.05,0],[0,-1.4],[0,1.4]]:tick?(anchorOf(t)==='middle'?[[0,0],[half,0],[-half,0]]:[[0,0],[0,-0.45],[0,0.45],[0,-0.9]]):[[0,0]];
   for(const[nx,ny]of tries){
    if(spot||movable||tick||slide&&t.hasAttribute('data-gl-hang')){t.setAttribute('x',String(bx+nx*f));t.setAttribute('y',String(by+drop(t,f,f0)+ny*f));}
    let b=measure(t);
    if(movable&&!spot){const dx=b.x0<v.x?v.x-b.x0+1:b.x1>v.x+v.width?v.x+v.width-b.x1-1:0;if(dx){t.setAttribute('x',String(parseFloat(t.getAttribute('x'))+dx));b=measure(t);}}
    // A rotated axis title that crosses an edge moves back inside as a whole.
    else if(turned){const dx=b.x0<v.x?v.x-b.x0+1:b.x1>v.x+v.width?v.x+v.width-b.x1-1:0,dy=b.y0<v.y?v.y-b.y0+1:b.y1>v.y+v.height?v.y+v.height-b.y1-1:0;t.setAttribute('transform',(dx||dy?`translate(${dx} ${dy}) `:'')+turned);b=measure(t);}
    // Axis ticks and titles sit tight against each other by design, so only a real overlap counts for them.
    if(inside(b,v)&&(spot?clear(t,b):fits(t,b))&&!(pass&&crosses(t,b,pass===2,st.soft))&&!(pass&&!owns(t,b))&&!(st.firm?firm:others).some(o=>tick||t.matches('.axis-label')?cover(b,o):hits(b,o))){boxes.set(t,b);return true;}
   }
   if(slide){t.setAttribute('x',x0);t.setAttribute('y',y0);}
   if(turned)t.setAttribute('transform',turned);
   return false;
  };
  // The stages of a label that keeps clear of lines (see the top). firm: labels that give way are not in the way, and
  // at each size the place that covers fewest of them wins (at most cap of them: one, in both firm stages).
  const two=t.hasAttribute('data-gl-soft'),far=slide?spotsOf(t,'data-gl-far'):[];
  const stages=t.hasAttribute('data-gl-clear')?[{p:2},two&&{p:2,soft:true,firm:true,cap:1},far.length&&{p:2,far:true},{p:1},two&&{p:1,firm:true,cap:1},{p:0}].filter(Boolean):[{p:0}];
  const covered=()=>yielding.filter(o=>o!==t&&boxes.has(o)&&hits(boxes.get(t),boxes.get(o))).length;
  for(const st of stages){
   const sp=st.far?far:spots;
   if(st.firm){
    for(const f of sizes){let best=null;
     for(const s of sp)if(at(s,f,st)){const n=covered();if(st.cap!==undefined&&n>st.cap)continue;if(!best||n<best.n)best={s,n};if(!n)break;}
     if(best){at(best.s,f,st);placed=true;over=true;break;}}
    if(placed)break;reset();continue;}
   const order=st.p?sizes.flatMap(f=>sp.map(s=>[s,f])):sp.flatMap(s=>sizes.map(f=>[s,f]));
   if(order.some(([s,f])=>at(s,f,st))){placed=true;break;}
  }
  // The labels it covers give way: they are left out.
  if(over)for(const o of yielding)if(o!==t&&boxes.has(o)&&hits(boxes.get(t),boxes.get(o))){o.style.display='none';o.setAttribute('data-gl-yielded','');boxes.delete(o);}
  if(!placed){if(a0===null)t.removeAttribute('text-anchor');else t.setAttribute('text-anchor',a0);}
  // A label that still crosses a line it keeps clear of: a halo a quarter of its font size wide, if it names one.
  const halo=()=>{const c=t.getAttribute('data-gl-halo');if(c&&crosses(t,boxes.get(t)))ring(t,c);};
  if(placed){halo();continue;}
  t.style.fontSize='';boxes.set(t,measure(t));halo();
  // A word that stays well under FLOOR px is listed under the picture too; a number stays where it is.
  // An axis title that still leaves the picture or covers a label at FLOOR px is listed too (very narrow screens).
  if(!big&&f0*k<FLOOR&&(long||(word&&f0*k<WORD))||big&&word&&(long||turned)&&clash(t,true))notes.push(t);
 }
 // Ticks along one axis keep one size: the smallest any of them needed.
 // Rows are found where the ticks were drawn, since a hanging tick has moved down by now. A tick left out to make room
 // for a name is not in its row.
 // A tick that shrinks has a smaller box, so a sixth of it is smaller too: a neighbour it overlapped a little while it
 // was bigger (one placed against it then) may now cover it. The row then shrinks a step at a time, down to TICK px,
 // until no new cover is left.
 const coveredBy=t=>[...boxes].filter(([o,ob])=>o!==t&&cover(boxes.get(t),ob)).map(([o])=>o);
 for(const key of['y','x']){const rows=new Map();for(const t of texts){if(!boxes.has(t))continue;const at=JSON.parse(t.dataset.gl)[key];if(ticks.has(t)&&at!==null){const r=key+Math.round(parseFloat(at))+anchorOf(t);rows.set(r,(rows.get(r)||[]).concat(t));}}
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
  // An opaque halo in the colour behind the picture (white unless the picture names one), a quarter of the marker's
  // size wide: at least 2.75 px on screen.
  ring(mark,svg.getAttribute('data-gl-halo')||'#fff');mark.style.strokeOpacity='1';
  taken.push(best);
  const li=document.createElement('li');li.dataset.mark=MARKS[i];li.textContent=g.map(t=>t.textContent.trim()).join('\n');list.appendChild(li);
 });
 svg.insertAdjacentElement('afterend',list);
 };
 // Numbers that may be thinned (data-gl-thin): fitted again a level at a time without the lowest, while one of those
 // left cannot keep MIN px.
 const series=[...svg.querySelectorAll('text[data-gl-thin]')].filter(t=>!t.closest('defs')),level=t=>parseFloat(t.getAttribute('data-gl-thin'))||0;
 const top=series.length?Math.max(...series.map(level)):0;
 for(let step=0;;step++){
  if(step)restore(svg);
  for(const t of svg.querySelectorAll('text[data-gl-hide-below]')){const n=parseFloat(t.getAttribute('data-gl-hide-below'));if(!t.closest('defs')&&Number.isFinite(n)&&drawn<n){save(t);t.style.display='none';}}
  for(const t of series)if(level(t)<step&&!t.dataset.gl){save(t);t.style.display='none';}
  layout();
  if(step>=top||series.every(t=>getComputedStyle(t).display==='none'||parseFloat(getComputedStyle(t).fontSize)*k>=MIN-0.05))break;
 }
 // A picture that gives the colour behind it (data-gl-halo on the svg): a halo for each label whose box a line runs
 // through. The lines are strokes, a faint grid's too, and filled rectangles thinner than 3 px on screen and at least
 // three times as long (a rule drawn as a bar); a label on a shape of its own does not count that shape. The halo
 // reaches an eighth of the font size beyond the letters, so a line through the box farther from them stays whole.
 // A halo in the background colour helps only a label that can be read on that colour: a light label on a darker
 // shape (a white numeral in a badge, a label in a night sky) gets none, since the contrast check measures a haloed
 // label against its halo (4.5:1; 3:1 for large text and for a symbol with no letter or digit).
 const bg=svg.getAttribute('data-gl-halo');
 const rgb=c=>{let m=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(c||'');if(m){const h=m[1].length===3?[...m[1]].map(x=>x+x).join(''):m[1];return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16));}
  m=/^rgba?\(([^)]+)\)/.exec(c||'');return m?m[1].split(/[\s,/]+/).filter(Boolean).slice(0,3).map(Number):null;};
 const lum=c=>c.map(v=>{v/=255;return v<=0.04045?v/12.92:((v+0.055)/1.055)**2.4;}).reduce((a,v,i)=>a+v*[0.2126,0.7152,0.0722][i],0);
 const legible=(t,s,colour)=>{const f=rgb(s.fill),h=rgb(colour);if(!f||!h)return true;const a=lum(f),b=lum(h),px=parseFloat(s.fontSize)*k;
  return (Math.max(a,b)+0.05)/(Math.min(a,b)+0.05)>=(px>=24||parseInt(s.fontWeight,10)>=700&&px>=18.66||!/[\p{L}\p{N}]/u.test(t.textContent)?3:4.5);};
 if(bg){
  const lines=[...svg.querySelectorAll('line,polyline,polygon,path,rect,circle,ellipse')].filter(el=>!el.closest(SKIP)).map(el=>{
   const st=getComputedStyle(el),pts=inkEl(el).pts;let bar=null;
   if(el.localName==='rect'&&st.fill!=='none'&&el.getBoundingClientRect().width>0){const b=box(el),a=b.x1-b.x0,c=b.y1-b.y0;if(Math.min(a,c)*k<3&&Math.max(a,c)>=3*Math.min(a,c))bar=b;}
   return pts.length||bar?{el,pts,bar}:null;}).filter(Boolean);
  const through=(b,p)=>p.x>b.x0-p.r&&p.x<b.x1+p.r&&p.y>b.y0-p.r&&p.y<b.y1+p.r;
  for(const t of svg.querySelectorAll('text')){
   if(t.closest(SKIP)||t.classList.contains('gl-marker')||!t.getBoundingClientRect().width)continue;
   const s=getComputedStyle(t);if(s.display==='none'||/^stroke/.test(s.paintOrder)&&s.stroke!=='none'||!legible(t,s,bg))continue;
   const b=box(t),mine=[shapeFor(t,'data-gl-badge'),shapeFor(t,'data-gl-within')];
   if(!lines.some(l=>!mine.includes(l.el)&&(l.pts.some(p=>through(b,p))||l.bar&&hits(b,l.bar,0))))continue;
   if(!t.dataset.gl)save(t);ring(t,bg);
  }
 }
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
