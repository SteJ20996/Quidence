'use strict';
// Accessibility checks shared by the browser tests. Each check runs inside the page (pass it to page.evaluate, or
// use pageProblems) and returns one line per problem, so a test asserts that the list is empty. The checks follow
// the rules that the 2026-12-04 audit (review/accessibility-audit-20261204.md) found broken; they do not replace a
// full audit or testing with a screen reader.

// Text contrast, WCAG 2.2 success criterion 1.4.3: 4.5:1 for normal text and 3:1 for large text (at least 24px, or
// at least 18.66px and bold). Sizes are rendered sizes, so SVG text that is scaled down on a phone counts as small.
// The background is what is painted behind the text: the element's own background and its ancestors', and, for SVG
// text, the SVG shapes drawn before it that cover its letters. A thin line through part of a label is not its
// background; labelsCrossedByLines (below) checks for it. In a drawing, a symbol with no letter or digit (an arrow, the × of a
// field into the page) is a graphical object and needs 3:1 (success criterion 1.4.11). A label with a halo (paint-order: stroke, at least 2px wide on the
// screen) is measured against the halo. Over a gradient, the text is measured against each of its colors and the
// lowest result counts. The paper texture (assets/paper-texture.svg, a faint gray noise) is measured as gray
// rgb(186, 186, 186) at 4.6% opacity: in Chromium that matches its darkest 5% of pixels on light paper and its
// lightest 5% on dark. Text over any other image has no single background color: it is listed with ratio null and
// does not fail the check. Exempt, as WCAG allows: disabled controls; text that is not visible (closed, clipped for
// screen readers only, or moved off the page); symbols hidden from screen readers (a "/" between words, an icon
// beside its label), which are decoration; the page behind an open modal dialog, which is inert and dimmed on
// purpose until the dialog closes; and whatever matches the `ignore` selector.
// Over a gradient or the texture the darkest color the background can have is assumed, so the result can be too
// low; lowContrastText then measures such text again from the rendered pixels (probe option, see below).
// Options: selector (default the whole page), ignore (a selector for text that is exempt as pure decoration).
// Returns every measured text element: {where, text, fg, bg, ratio, need, px, bold}.
function textContrast(options){
  const {selector='body',ignore='',probe=false}=options||{};let probes=0;
  const TEXTURES=[[/\/assets\/paper-texture\.svg/,[186,186,186,.046]]];
  const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const parse=value=>{
    const m=/^rgba?\(([^)]*)\)$/.exec(value||'');
    if(m){const v=m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return [v[0],v[1],v[2],v.length>3?v[3]:1];}
    if(!value||!CSS.supports('color',value))return null;
    ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=value;ctx.fillRect(0,0,1,1);const d=ctx.getImageData(0,0,1,1).data;
    return [d[0],d[1],d[2],d[3]/255];
  };
  const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
  const luminance=c=>.2126*linear(c[0])+.7152*linear(c[1])+.0722*linear(c[2]);
  const over=(top,bottom)=>bottom.map((v,i)=>top[i]*top[3]+v*(1-top[3]));
  const hex=c=>'#'+c.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
  const describe=e=>{
    const own=e.localName+(e.id?'#'+e.id:'')+[...e.classList].slice(0,2).map(c=>'.'+c).join('');
    const holder=e.parentElement&&e.parentElement.closest('[id]');
    return own+(holder&&!e.id?' in #'+holder.id:'');
  };
  const hidden=e=>{
    for(let x=e;x&&x.nodeType===1;x=x.parentElement){
      const s=getComputedStyle(x);
      if(/inset\(50%/.test(s.clipPath)||/rect\(0px,? 0px,? 0px,? 0px\)/.test(s.clip))return true;
      if(x instanceof HTMLElement&&/hidden|clip/.test(s.overflowX+s.overflowY)){const r=x.getBoundingClientRect();if(r.width<=1||r.height<=1)return true;}
    }
    const r=e.getBoundingClientRect();
    return r.bottom+scrollY<=0||r.right+scrollX<=0;
  };
  // The layers of a CSS background-image, topmost first: a gradient's colors, a known texture, or null if unknown.
  const images=value=>{
    const parts=[];let depth=0,from=0;
    for(let i=0;i<=value.length;i++){const ch=value[i];if(ch==='(')depth++;else if(ch===')')depth--;else if(ch===','&&!depth||i===value.length){parts.push(value.slice(from,i).trim());from=i+1;}}
    const out=[];
    for(const part of parts){
      if(!part||part==='none')continue;
      if(/gradient\(/.test(part)){const stops=(part.match(/rgba?\([^)]*\)/g)||[]).map(parse).filter(Boolean);if(!stops.length)return null;out.push({stops});continue;}
      const texture=TEXTURES.find(([pattern])=>pattern.test(part));if(!texture)return null;out.push({texture:texture[1]});
    }
    return out;
  };
  // SVG shapes painted before the text that cover the whole label, topmost first. A label's box is taller than its
  // letters (room for ascenders, descenders and the line gap), so a shape has to cover the part where the letters
  // are: the box less a quarter of the font size at the top, a fifth at the bottom and a twentieth at each side.
  // Letters may touch the edge of their shape by about a pixel (a tenth of the font size).
  const svgLayers=(e,layers,px)=>{
    const text=e.closest('text')||e;let root=text.ownerSVGElement;if(!root)return {start:e.parentElement};
    while(root.ownerSVGElement)root=root.ownerSVGElement;
    const r0=e.getBoundingClientRect(),box={left:r0.left+px*.05,right:r0.right-px*.05,top:r0.top+px*.25,bottom:r0.bottom-px*.2},slack=Math.max(.5,px*.1);
    box.width=Math.max(0,box.right-box.left);box.height=Math.max(0,box.bottom-box.top);
    const points=[[.5,.5],[.1,.15],[.9,.15],[.1,.85],[.9,.85]].map(([fx,fy])=>new DOMPoint(box.left+box.width*fx,box.top+box.height*fy));
    const shapes=[...root.querySelectorAll('rect,circle,ellipse,path,polygon,image')]
      .filter(x=>x.compareDocumentPosition(text)&Node.DOCUMENT_POSITION_FOLLOWING&&!x.closest('defs,clipPath,mask,marker,pattern,symbol'))
      .reverse();
    for(const x of shapes){
      const r=x.getBoundingClientRect();
      if(r.left>box.left+slack||r.top>box.top+slack||r.right<box.right-slack||r.bottom<box.bottom-slack)continue;
      const s=getComputedStyle(x);if(s.display==='none'||s.visibility!=='visible'||s.fill==='none'&&x.localName!=='image')continue;
      if(x.localName!=='image'){const m=x.getScreenCTM();if(!m)continue;const inverse=m.inverse();if(!points.every(p=>x.isPointInFill(p.matrixTransform(inverse))))continue;}
      const c=x.localName==='image'?null:parse(s.fill);if(!c)return {unknown:x.localName==='image'?'image':'gradient or pattern'};
      let alpha=c[3]*parseFloat(s.fillOpacity);for(let p=x;p&&p!==root.parentElement;p=p.parentElement)alpha*=parseFloat(getComputedStyle(p).opacity);
      if(alpha<=0)continue;
      layers.push({color:[c[0],c[1],c[2],Math.min(alpha,1)]});if(alpha>=1)return {done:true};
    }
    return {start:root};
  };
  const background=e=>{
    const layers=[];let start=e;
    if(e instanceof SVGElement){
      const s=getComputedStyle(e),m=e.getScreenCTM(),scale=m?Math.sqrt(Math.abs(m.a*m.d-m.b*m.c)):1;
      if(/^stroke/.test(s.paintOrder)&&s.stroke!=='none'&&parseFloat(s.strokeWidth)*scale>=2){
        const halo=parse(s.stroke);if(halo){halo[3]*=parseFloat(s.strokeOpacity);if(halo[3]>0)layers.push({color:halo});if(halo[3]>=1)return {layers};}
      }
      const found=svgLayers(e,layers,parseFloat(s.fontSize)*scale);if(found.unknown)return {unknown:found.unknown};if(found.done)return {layers};start=found.start;
    }
    for(let x=start;x&&x.nodeType===1;x=x.parentElement){
      const s=getComputedStyle(x),c=parse(s.backgroundColor),pictures=images(s.backgroundImage);
      if(!pictures)return {unknown:'background image'};
      const color=c&&c[3]>0?c:null;if(color||pictures.length)layers.push({color,images:pictures});
      if(color&&color[3]>=1||pictures.some(l=>l.stops&&l.stops.every(v=>v[3]>=1)))break;
    }
    return {layers};
  };
  let modal=null;try{modal=document.querySelector('dialog:modal');}catch{}
  const out=[],seen=new Set();
  for(const root of document.querySelectorAll(selector))for(const e of [root,...root.querySelectorAll('*')]){
    if(seen.has(e))continue;seen.add(e);
    if(e.closest('script,style,template,noscript,title,desc,select,option,[inert],:disabled,[aria-disabled="true"]')||modal&&!modal.contains(e))continue;
    if(ignore&&e.closest(ignore))continue;
    const own=[...e.childNodes].filter(n=>n.nodeType===3&&n.textContent.trim());if(!own.length||!e.getClientRects().length)continue;
    const s=getComputedStyle(e);if(s.visibility!=='visible'||parseFloat(s.fontSize)===0||hidden(e))continue;
    const svg=e instanceof SVGElement;
    const fg=parse(svg?s.fill:s.webkitTextFillColor);if(!fg||fg[3]===0)continue;
    if(svg)fg[3]*=parseFloat(s.fillOpacity);
    let opacity=1;for(let x=e;x&&x.nodeType===1;x=x.parentElement)opacity*=parseFloat(getComputedStyle(x).opacity);
    if(opacity===0)continue;fg[3]*=opacity;
    const m=svg?e.getScreenCTM():null,px=parseFloat(s.fontSize)*(m?Math.sqrt(Math.abs(m.a*m.d-m.b*m.c)):1),bold=parseInt(s.fontWeight,10)>=700;
    const text=own.map(n=>n.textContent).join('').trim().replace(/\s+/g,' ').slice(0,40),symbol=!/[\p{L}\p{N}]/u.test(text);
    if(e.closest('[aria-hidden="true"]')&&symbol)continue;
    // A symbol in a drawing with no letter or digit (× for a field into the page, an arrow) is a graphical object, for
    // which WCAG 1.4.11 asks 3:1.
    const need=px>=24||bold&&px>=18.66||svg&&symbol?3:4.5;
    const bg=background(e);
    if(bg.unknown){out.push({where:describe(e),text,fg:hex(fg),bg:null,ratio:null,need,px:Math.round(px*10)/10,bold,why:bg.unknown});continue;}
    // Every color the background can have under the text, from the page up: a gradient adds one per color.
    let bases=[[255,255,255]];
    for(const layer of bg.layers.reverse()){
      if(layer.color)bases=bases.map(b=>over(layer.color,b));
      for(const image of [...(layer.images||[])].reverse()){
        if(image.texture){bases=bases.map(b=>over(image.texture,b));continue;}
        const solid=image.stops.every(v=>v[3]>=1);bases=bases.flatMap(b=>[...(solid?[]:[b]),...image.stops.map(v=>over(v,b))]);
      }
      bases=[...new Map(bases.map(b=>[b.map(Math.round).join(),b])).values()].slice(0,64);
    }
    let worst=null;
    for(const base of bases){const color=over(fg,base),a=luminance(color),b=luminance(base),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(!worst||ratio<worst.ratio)worst={ratio,color,base};}
    const entry={where:describe(e),text,fg:hex(worst.color),bg:hex(worst.base),ratio:Math.floor(worst.ratio*100)/100,need,px:Math.round(px*10)/10,bold};
    if(probe&&entry.ratio<need&&!svg&&bg.layers.some(l=>l.images&&l.images.length)){entry.probe=probes++;entry.rgba=fg;e.setAttribute('data-contrast-probe',entry.probe);}
    out.push(entry);
  }
  return out;
}

// Labels crossed by lines. An axis through the "0" at an origin, or a dashed guide through a caption, makes a label
// hard to read even when its colors pass 1.4.3, and the contrast check above does not see it, because a line is not
// the label's background. A label counts as crossed when the stroke of a line, an outline or a curve in the same
// picture reaches at least half a screen pixel into the ink of one of its characters. The ink is each character's own
// glyph box, from the font's metrics at the size drawn on the screen, not the label's box: that box is taller than the
// letters and spans the gaps between words, so a line that passes just above a number would count. A filled
// rectangle thinner than 3 screen pixels is a line too. Not counted: a line fainter than 1.5:1 against the color
// behind the picture (a light grid: a label that reaches 4.5:1 against the background still has 3:1 against such a
// line); a line covered where it meets the letters by an opaque shape drawn after it and before the label (an edge of
// a graph that ends under the disc a letter sits on) or cut off there by its clip path (grid lines clipped to a
// circle); and a line drawn before a label with an opaque halo
// (paint-order: stroke, at least 2px wide on the screen), which stops the line short of the letters. Options:
// selector (the pictures, default every svg), minContrast. Returns one entry per crossed label: {where, text, line, px}.
function labelsCrossedByLines(options){
  const {selector='svg',minContrast=1.5}=options||{};
  const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true}),dpr=window.devicePixelRatio||1;
  const parse=value=>{
    const m=/^rgba?\(([^)]*)\)$/.exec(value||'');
    if(m){const v=m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return [v[0],v[1],v[2],v.length>3?v[3]:1];}
    if(!value||!CSS.supports('color',value))return null;
    ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=value;ctx.fillRect(0,0,1,1);const d=ctx.getImageData(0,0,1,1).data;
    return [d[0],d[1],d[2],d[3]/255];
  };
  const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
  const luminance=c=>.2126*linear(c[0])+.7152*linear(c[1])+.0722*linear(c[2]);
  const over=(top,bottom)=>bottom.map((v,i)=>i<3?top[i]*top[3]+v*(1-top[3]):1);
  const hex=c=>'#'+c.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join('');
  const scaleOf=m=>m?Math.sqrt(Math.abs(m.a*m.d-m.b*m.c)):1;
  const opacity=(e,stop)=>{let a=1;for(let x=e;x&&x!==stop;x=x.parentElement)a*=parseFloat(getComputedStyle(x).opacity);return a;};
  const skip='defs,clipPath,mask,marker,pattern,symbol';
  const describe=e=>e.localName+(e.id?'#'+e.id:'')+[...e.classList].slice(0,2).map(c=>'.'+c).join('');
  // The color behind the picture: the backgrounds of the svg and its ancestors over white, or a filled rectangle that
  // covers the whole picture as its first shape.
  const backdrop=svg=>{
    const v=svg.viewBox&&svg.viewBox.baseVal,first=svg.querySelector('rect');
    if(v&&v.width&&first&&!first.closest(skip)&&getComputedStyle(first).fill!=='none'){
      const b=first.getBBox(),c=parse(getComputedStyle(first).fill);
      if(c&&c[3]>=1&&b.width>=v.width*.9&&b.height>=v.height*.9)return c;
    }
    const layers=[];
    for(let x=svg;x&&x.nodeType===1;x=x.parentElement){const c=parse(getComputedStyle(x).backgroundColor);if(c&&c[3]>0){layers.push(c);if(c[3]>=1)break;}}
    return layers.reverse().reduce((b,c)=>over(c,b),[255,255,255,1]);
  };
  // The characters of a label as drawn: the text of its text nodes with white space collapsed as SVG does, each with
  // the element whose font draws it. Null if that does not match the browser's count of characters.
  const characters=t=>{
    const runs=[];const walk=n=>{for(const c of n.childNodes){if(c.nodeType===3)runs.push([c.textContent,c.parentElement]);else if(c.nodeType===1&&c.localName!=='title'&&c.localName!=='desc')walk(c);}};walk(t);
    for(const newline of [' ','']){
      const out=[];let space=true;
      for(const [s,e] of runs)for(const ch of s.replace(/\n/g,newline).replace(/\t/g,' ')){if(ch===' '){if(space)continue;space=true;}else space=false;out.push([ch,e]);}
      while(out.length&&out[out.length-1][0]===' ')out.pop();
      if(out.reduce((n,[ch])=>n+ch.length,0)===t.getNumberOfChars())return out;
    }
    return null;
  };
  // The ink box of each character, in the label's own coordinates. Characters are laid out at their size on the
  // screen, so the font is measured at that size.
  const inkBoxes=t=>{
    const k=scaleOf(t.getScreenCTM())*dpr,chars=characters(t),out=[];
    if(!chars){for(let i=0;i<t.getNumberOfChars();i++){const r=t.getExtentOfChar(i),f=r.height/1.2;out.push([r.x,r.y+f*.25,r.x+r.width,r.y+r.height-f*.2]);}return out;}
    let i=0;
    for(const [ch,e] of chars){
      const r=t.getExtentOfChar(i),turned=t.getRotationOfChar(i);i+=ch.length;
      if(ch===' ')continue;
      if(turned){out.push([r.x,r.y,r.x+r.width,r.y+r.height]);continue;}
      const s=getComputedStyle(e);ctx.font=`${s.fontStyle} ${s.fontWeight} ${parseFloat(s.fontSize)*k}px ${s.fontFamily}`;
      const m=ctx.measureText(ch),base=r.y+m.fontBoundingBoxAscent/k;
      const box=[r.x-m.actualBoundingBoxLeft/k,base-m.actualBoundingBoxAscent/k,r.x+m.actualBoundingBoxRight/k,base+m.actualBoundingBoxDescent/k];
      if(box[2]>box[0]&&box[3]>box[1])out.push(box);
    }
    return out;
  };
  // The centre line of a shape's stroke as segments in its own coordinates, and the stroke's half width there.
  const segments=x=>{
    const n=x.localName,a=name=>x[name].baseVal.value;
    if(n==='line')return [[a('x1'),a('y1'),a('x2'),a('y2')]];
    if(n==='rect'){const X=a('x'),Y=a('y'),W=a('width'),H=a('height');return [[X,Y,X+W,Y],[X+W,Y,X+W,Y+H],[X+W,Y+H,X,Y+H],[X,Y+H,X,Y]];}
    if(n==='polyline'||n==='polygon'){const p=[...x.points].map(q=>[q.x,q.y]);if(n==='polygon'&&p.length)p.push(p[0]);return p.slice(1).map((q,i)=>[...p[i],...q]);}
    if(n==='circle'||n==='ellipse'){const cx=a('cx'),cy=a('cy'),rx=n==='circle'?a('r'):a('rx'),ry=n==='circle'?a('r'):a('ry'),p=[];
      for(let i=0;i<=72;i++){const u=i/72*2*Math.PI;p.push([cx+rx*Math.cos(u),cy+ry*Math.sin(u)]);}return p.slice(1).map((q,i)=>[...p[i],...q]);}
    if(n==='path'){const length=x.getTotalLength(),step=Math.max(.25,Math.min(2,length/400)),p=[];
      for(let s=0;s<=length+step/2;s+=step){const q=x.getPointAtLength(Math.min(s,length));p.push([q.x,q.y]);}
      // Consecutive points further apart than the step are the two sides of a move to a new start, not a stroke.
      return p.slice(1).map((q,i)=>[...p[i],...q]).filter(g=>Math.hypot(g[2]-g[0],g[3]-g[1])<=step*1.5);}
    return [];
  };
  // The part of segment (ax, ay)–(bx, by) inside the box [x0, x1] × [y0, y1], as fractions of the segment
  // (Liang–Barsky), or null if it does not meet the box.
  const meets=(ax,ay,bx,by,x0,y0,x1,y1)=>{
    let t0=0,t1=1;const dx=bx-ax,dy=by-ay;
    for(const [p,q] of [[-dx,ax-x0],[dx,x1-ax],[-dy,ay-y0],[dy,y1-ay]]){
      if(p===0){if(q<0)return null;continue;}
      const r=q/p;if(p<0){if(r>t1)return null;if(r>t0)t0=r;}else{if(r<t0)return null;if(r<t1)t1=r;}
    }
    return [t0,t1];
  };
  const out=[],pictures=new Set();
  for(const e of document.querySelectorAll(selector))for(const svg of e instanceof SVGSVGElement?[e]:e.querySelectorAll('svg'))pictures.add(svg);
  for(const svg of pictures){
    if(!svg.getClientRects().length||svg.ownerSVGElement&&pictures.has(svg.ownerSVGElement))continue;
    const bg=backdrop(svg),label=svg.getAttribute('aria-label')||(svg.querySelector('title')||{}).textContent||svg.id||'picture';
    // Opaque filled shapes, which hide the lines drawn before them. A fill that is a gradient or a pattern counts as opaque.
    const solids=[];
    for(const x of svg.querySelectorAll('rect,circle,ellipse,path,polygon')){
      if(x.closest(skip))continue;const s=getComputedStyle(x);if(s.display==='none'||s.visibility!=='visible'||s.fill==='none')continue;
      const c=parse(s.fill),a=(c?c[3]:1)*parseFloat(s.fillOpacity)*opacity(x,svg.parentElement);const m=x.getScreenCTM();
      if(a>=.99&&m)solids.push({x,inverse:m.inverse()});
    }
    // The clip paths a shape is drawn through, on it or on a group around it, each as a test of whether a point on the
    // screen shows. Only clip paths in user space (the default) are followed; any other shows everything.
    const clipsOf=x=>{
      const out=[];
      for(let e=x;e&&e!==svg.parentElement;e=e.parentElement){
        const id=/url\(["']?#([^"')]+)["']?\)/.exec(getComputedStyle(e).clipPath||'');if(!id)continue;
        const c=document.getElementById(id[1]),host=e.getScreenCTM();
        if(!c||c.localName!=='clipPath'||(c.getAttribute('clipPathUnits')||'userSpaceOnUse')!=='userSpaceOnUse'||!host)continue;
        const kids=[...c.children].filter(k=>k instanceof SVGGeometryElement),inverse=host.inverse();if(!kids.length)continue;
        out.push(p=>kids.some(k=>{let q=p.matrixTransform(inverse);const t=k.transform.baseVal.consolidate();if(t)q=q.matrixTransform(t.matrix.inverse());return k.isPointInFill(q);}));
      }
      return out;
    };
    const lines=[];
    for(const x of svg.querySelectorAll('line,polyline,polygon,path,rect,circle,ellipse')){
      if(x.closest(skip))continue;const s=getComputedStyle(x);if(s.display==='none'||s.visibility!=='visible')continue;
      const m=x.getScreenCTM(),r=x.getBoundingClientRect();if(!m)continue;
      const alpha=opacity(x,svg.parentElement);if(alpha<=0)continue;
      let paint=null,half=0,parts=null;
      if(s.stroke!=='none'&&parseFloat(s.strokeWidth)>0){
        paint=parse(s.stroke);if(paint)paint[3]*=parseFloat(s.strokeOpacity)*alpha;
        half=s.vectorEffect==='non-scaling-stroke'?parseFloat(s.strokeWidth)/2/scaleOf(m):parseFloat(s.strokeWidth)/2;
      }else if(x.localName==='rect'&&s.fill!=='none'&&Math.min(r.width,r.height)<3&&Math.max(r.width,r.height)>=3*Math.min(r.width,r.height)){
        paint=parse(s.fill);if(paint)paint[3]*=parseFloat(s.fillOpacity)*alpha;
        const X=x.x.baseVal.value,Y=x.y.baseVal.value,W=x.width.baseVal.value,H=x.height.baseVal.value;
        parts=W>=H?[[X,Y+H/2,X+W,Y+H/2]]:[[X+W/2,Y,X+W/2,Y+H]];half=Math.min(W,H)/2;
      }
      if(!half||parts&&!parts.length)continue;
      // A stroke whose color cannot be read (a gradient or a pattern) counts as visible.
      if(paint){if(paint[3]<=0)continue;const a=luminance(over(paint,bg)),b=luminance(bg);if((Math.max(a,b)+.05)/(Math.min(a,b)+.05)<minContrast)continue;}
      const grow=half*scaleOf(m);
      lines.push({x,m,half,parts,color:paint?hex(over(paint,bg)):s.stroke,box:{left:r.left-grow,right:r.right+grow,top:r.top-grow,bottom:r.bottom+grow}});
    }
    // The segments of a curve are worked out only when it passes near a label.
    const partsOf=l=>l.parts||(l.parts=segments(l.x));
    for(const t of svg.querySelectorAll('text')){
      if(t.closest(skip)||!t.getNumberOfChars())continue;const s=getComputedStyle(t);
      if(s.display==='none'||s.visibility!=='visible'||opacity(t,svg.parentElement)<=0)continue;
      const r=t.getBoundingClientRect();if(!r.width||!r.height)continue;
      const near=lines.filter(l=>l.box.left<r.right&&l.box.right>r.left&&l.box.top<r.bottom&&l.box.bottom>r.top);if(!near.length)continue;
      const tm=t.getScreenCTM(),k=scaleOf(tm),inset=.5/k,boxes=inkBoxes(t),inverse=tm.inverse();
      const halo=/^stroke/.test(s.paintOrder)&&s.stroke!=='none'&&parseFloat(s.strokeWidth)*k>=2&&(parse(s.stroke)||[0,0,0,0])[3]*parseFloat(s.strokeOpacity)>=.99;
      for(const l of near){
        if(halo&&l.x.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING)continue;
        // From the line's coordinates into the label's, where the ink boxes are; the half width scales with them.
        const m=inverse.multiply(l.m),pt=(x,y)=>[m.a*x+m.c*y+m.e,m.b*x+m.d*y+m.f],hw=l.half*scaleOf(m);
        const covers=solids.filter(o=>l.x.compareDocumentPosition(o.x)&Node.DOCUMENT_POSITION_FOLLOWING&&o.x.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING);
        // Whether the stretch of the line from fraction u0 to u1 shows: some point on it inside its clip paths that
        // no shape covers. The points are on its centre line and near either edge of its stroke, since a shape drawn
        // over the line along its centre (a white disc over a circle's outline) still leaves the outer half showing.
        const clips=l.clips||(l.clips=clipsOf(l.x));
        const shows=(px,py,qx,qy,u0,u1)=>{if(!covers.length&&!clips.length)return true;
          const d=Math.hypot(qx-px,qy-py)||1,nx=-(qy-py)/d*hw*.8,ny=(qx-px)/d*hw*.8;
          return Array.from({length:9},(_,i)=>u0+(u1-u0)*i/8).some(u=>[0,1,-1].some(side=>{
            const p=new DOMPoint(px+(qx-px)*u+side*nx,py+(qy-py)*u+side*ny).matrixTransform(tm);
            return clips.every(f=>f(p))&&!covers.some(o=>o.x.isPointInFill(p.matrixTransform(o.inverse)));}));};
        const hit=partsOf(l).some(([ax,ay,bx,by])=>{const [px,py]=pt(ax,ay),[qx,qy]=pt(bx,by);
          return boxes.some(([x0,y0,x1,y1])=>{
            const cx=(x0+x1)/2,cy=(y0+y1)/2,X0=Math.min(x0+inset,cx),X1=Math.max(x1-inset,cx),Y0=Math.min(y0+inset,cy),Y1=Math.max(y1-inset,cy);
            const part=meets(px,py,qx,qy,X0-hw,Y0-hw,X1+hw,Y1+hw);return !!part&&shows(px,py,qx,qy,part[0],part[1]);});});
        if(hit){out.push({where:describe(t)+' in "'+label.slice(0,60)+'"',text:t.textContent.trim().replace(/\s+/g,' ').slice(0,40),line:describe(l.x)+' '+l.color,px:Math.round(parseFloat(s.fontSize)*k*10)/10});break;}
      }
    }
  }
  return out;
}

// Objects in a drawn scene that are too faint to see, WCAG 2.2 success criterion 1.4.11: a shape needed to make out
// a thing must reach 3:1 against what is under it. Course pictures mark the drawn part of a picture with data-scene
// (assets/course-models.js, scene()) and the color under it with data-ground (default #fcfbff, the paper of a
// picture). A shape passes when its outline (at least 1 unit wide) or its fill reaches 3:1 against the ground, with
// its opacity and its ancestors' taken into account. Exempt: shapes marked data-tint, or inside a group marked so
// (the contents of an outlined bottle, a highlight, a texture, a glow: the outline around them carries the object),
// shapes that paint nothing, and shapes that are not displayed. An open path's fill counts only if one was given to it
// or to a group around it. Options: selector (the pictures, default every svg),
// min (default 3), ground (default '#fcfbff'). Returns one line per faint shape.
function faintObjects(options){
  const {selector='svg',min=3,ground:paper='#fcfbff'}=options||{};
  const ctx=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
  const parse=value=>{
    const m=/^rgba?\(([^)]*)\)$/.exec(value||'');
    if(m){const v=m[1].split(/[\s,/]+/).filter(Boolean).map(parseFloat);return [v[0],v[1],v[2],v.length>3?v[3]:1];}
    if(!value||value==='none'||!CSS.supports('color',value))return null;
    ctx.clearRect(0,0,1,1);ctx.fillStyle='#000';ctx.fillStyle=value;ctx.fillRect(0,0,1,1);const d=ctx.getImageData(0,0,1,1).data;
    return [d[0],d[1],d[2],d[3]/255];
  };
  const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;};
  const luminance=c=>.2126*linear(c[0])+.7152*linear(c[1])+.0722*linear(c[2]);
  const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);};
  const over=(top,alpha,bottom)=>bottom.map((v,i)=>i<3?top[i]*alpha+v*(1-alpha):1);
  const hex=c=>c?'#'+c.slice(0,3).map(v=>Math.round(v).toString(16).padStart(2,'0')).join(''):'none';
  const out=[];
  for(const svg of document.querySelectorAll(selector)){
    const name=(svg.querySelector('title')?.textContent||svg.getAttribute('aria-label')||'picture').trim();
    for(const scene of svg.querySelectorAll('[data-scene]')){
      for(const shape of scene.querySelectorAll('path,rect,circle,ellipse,polygon,polyline,line')){
        if(shape.closest('[data-tint]')&&scene.contains(shape.closest('[data-tint]')))continue;
        if(shape.closest('defs,clipPath,mask,marker,pattern,symbol'))continue;
        const style=getComputedStyle(shape);
        if(style.display==='none'||style.visibility==='hidden')continue;
        let alpha=1;for(let e=shape;e&&e!==svg.parentNode;e=e.parentNode)if(e.nodeType===1)alpha*=parseFloat(getComputedStyle(e).opacity);
        if(!alpha)continue;
        const ground=parse(shape.closest('[data-ground]')?.getAttribute('data-ground')||paper);
        // An open path paints no fill, even the default black one, unless it was given a fill on purpose; and a path or
        // polyline less than a unit across has no area to fill.
        let area=shape.tagName!=='line';
        if(area&&(shape.tagName==='path'||shape.tagName==='polyline')){
          const box=shape.getBBox();let given=false;for(let e=shape;e&&e!==svg;e=e.parentNode)if(e.hasAttribute('fill')||e.style.fill){given=true;break;}
          area=box.width>=1&&box.height>=1&&(given||/z/i.test(shape.getAttribute('d')||''));
        }
        const fill=area?parse(style.fill):null,stroke=parse(style.stroke),width=parseFloat(style.strokeWidth)||0;
        const pattern=area&&style.fill.startsWith('url');
        if(!pattern&&!(fill&&fill[3])&&!(stroke&&stroke[3]&&width))continue;
        const ratio=(c,o)=>c?contrast(over(c,c[3]*o*alpha,ground),ground):0;
        const byFill=ratio(fill,parseFloat(style.fillOpacity)),byStroke=width>=1?ratio(stroke,parseFloat(style.strokeOpacity)):0;
        if(Math.max(byFill,byStroke)>=min)continue;
        out.push(`${name}: <${shape.tagName}> fill ${pattern?'a gradient or pattern':hex(fill)+' '+byFill.toFixed(2)+':1'}, stroke ${hex(stroke)}${stroke&&width?' '+width+' wide':''} ${byStroke.toFixed(2)}:1 on ${hex(ground)}`);
      }
    }
  }
  return out;
}

// Parts of the page that scroll but cannot be reached with the keyboard (WCAG 2.1.1). An element that scrolls by
// more than 13px (axe-core's threshold) must be in the tab order itself or contain something that is; otherwise a
// keyboard user cannot scroll it. Whether an element is in the tab order is read from its markup, not from the
// browser, because only some browsers put scrolling areas in the tab order on their own.
function unreachableScrollRegions(){
  const native='a[href],area[href],button,input:not([type="hidden"]),select,textarea,summary,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"])';
  const tabbable=e=>{
    if(e.closest('[inert]')||e.disabled||!e.getClientRects().length||getComputedStyle(e).visibility!=='visible')return false;
    const t=e.getAttribute('tabindex');return t!==null?parseInt(t,10)>=0:e.matches(native);
  };
  const out=[];
  for(const e of document.querySelectorAll('body *')){
    if(!e.getClientRects().length)continue;
    const s=getComputedStyle(e);
    const x=/auto|scroll/.test(s.overflowX)&&e.scrollWidth-e.clientWidth>13,y=/auto|scroll/.test(s.overflowY)&&e.scrollHeight-e.clientHeight>13;
    if(!x&&!y||tabbable(e)||[...e.querySelectorAll('*')].some(tabbable))continue;
    const holder=e.closest('[id]');
    out.push(e.localName+(e.id?'#'+e.id:'')+[...e.classList].slice(0,2).map(c=>'.'+c).join('')+(holder&&holder!==e?' in #'+holder.id:'')+(x?' scrolls sideways':' scrolls down'));
  }
  return out;
}

// aria-label and aria-labelledby on an element whose role does not take a name (a div, span or pre with no role,
// a paragraph, emphasis and similar). ARIA prohibits the name there and screen readers may ignore it, so the label
// silently disappears. Such an element needs a role that takes a name, such as group, or the label elsewhere.
function namedGenericElements(){
  const noName=new Set(['','generic','presentation','none','paragraph','code','emphasis','strong','subscript','superscript','deletion','insertion','caption']);
  const implicit={div:'',span:'',pre:'',p:'paragraph',b:'',i:'',u:'',s:'',small:'',strong:'strong',em:'emphasis',code:'code',sub:'subscript',sup:'superscript',del:'deletion',ins:'insertion'};
  const out=[];
  for(const e of document.querySelectorAll(Object.keys(implicit).join(','))){
    if(!(e.getAttribute('aria-label')||'').trim()&&!e.hasAttribute('aria-labelledby'))continue;
    if(!e.getClientRects().length||e.closest('[aria-hidden="true"]'))continue;
    const role=(e.getAttribute('role')||implicit[e.localName]).trim().split(/\s+/)[0];
    if(noName.has(role)){const holder=e.parentElement&&e.parentElement.closest('[id]');out.push(e.localName+(e.id?'#'+e.id:'')+[...e.classList].slice(0,2).map(c=>'.'+c).join('')+(holder&&!e.id?' in #'+holder.id:'')+' "'+(e.getAttribute('aria-label')||e.getAttribute('aria-labelledby'))+'"');}
  }
  return out;
}

// Headings that skip a level on the way down (an h3 straight after the h1, for example), which breaks the outline
// that screen reader users browse by. Going back up any number of levels is fine. Only visible headings count.
function skippedHeadingLevels(){
  const out=[];let last=0;
  for(const e of document.querySelectorAll('h1,h2,h3,h4,h5,h6,[role="heading"]')){
    if(!e.getClientRects().length||e.closest('[aria-hidden="true"],[inert]'))continue;
    const level=e.getAttribute('role')==='heading'?parseInt(e.getAttribute('aria-level')||'2',10):parseInt(e.localName[1],10);
    if(last&&level>last+1)out.push(`h${level} "${e.textContent.trim().replace(/\s+/g,' ').slice(0,50)}" follows h${last}`);
    last=level;
  }
  return out;
}

// Table header cells with no text for screen readers. An empty corner cell should be a td, not a th.
function emptyTableHeaders(){
  return [...document.querySelectorAll('th')].filter(e=>e.getClientRects().length&&!e.textContent.trim()&&!(e.getAttribute('aria-label')||'').trim()&&!e.hasAttribute('aria-labelledby')&&!e.querySelector('img[alt]:not([alt=""]),svg[aria-label]'))
    .map(e=>{const t=e.closest('table'),holder=t&&t.closest('[id]');return 'empty th in '+(t&&t.id?'table#'+t.id:'a table')+(holder&&!(t&&t.id)?' in #'+holder.id:'');});
}

// The contrast of one probed text element measured from the screen, as the 2026-12-04 audit measured it: the glyphs
// are hidden without changing any other color, the pixels behind them are read from a screenshot, and the median of
// the per-pixel contrast counts (within 1% of axe-core's figures where both could measure). Null if not on screen.
async function renderedContrast(page,probe,rgba){
  const target=page.locator(`[data-contrast-probe="${probe}"]`);
  const clip=await target.evaluate(e=>{
    e.scrollIntoView({block:'center',inline:'nearest'});e.dataset.contrastStyle=e.getAttribute('style')||'';
    for(const [k,v] of [['-webkit-text-fill-color','transparent'],['text-shadow','none'],['text-decoration-color','transparent']])e.style.setProperty(k,v,'important');
    const range=document.createRange(),rects=[];
    for(const n of e.childNodes)if(n.nodeType===3&&n.textContent.trim()){range.selectNodeContents(n);for(const r of range.getClientRects())if(r.width>1&&r.height>1)rects.push(r);}
    if(!rects.length)return null;
    const x0=Math.max(0,Math.floor(Math.min(...rects.map(r=>r.left)))),y0=Math.max(0,Math.floor(Math.min(...rects.map(r=>r.top))));
    const x1=Math.min(innerWidth,Math.ceil(Math.max(...rects.map(r=>r.right)))),y1=Math.min(innerHeight,Math.ceil(Math.max(...rects.map(r=>r.bottom))));
    return x1-x0>=2&&y1-y0>=2?{x:x0,y:y0,width:x1-x0,height:y1-y0}:null;
  });
  let ratio=null;
  if(clip){
    const png=await page.screenshot({clip,animations:'disabled',caret:'hide'});
    ratio=await page.evaluate(async({data,fg})=>{
      const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0)),bitmap=await createImageBitmap(new Blob([bytes],{type:'image/png'}));
      const canvas=new OffscreenCanvas(bitmap.width,bitmap.height),ctx=canvas.getContext('2d');ctx.drawImage(bitmap,0,0);
      const d=ctx.getImageData(0,0,bitmap.width,bitmap.height).data,a=fg[3],ratios=[];
      const linear=v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;},lum=(r,g,b)=>.2126*linear(r)+.7152*linear(g)+.0722*linear(b);
      for(let i=0;i<d.length;i+=4){const x=lum(fg[0]*a+d[i]*(1-a),fg[1]*a+d[i+1]*(1-a),fg[2]*a+d[i+2]*(1-a)),y=lum(d[i],d[i+1],d[i+2]);ratios.push((Math.max(x,y)+.05)/(Math.min(x,y)+.05));}
      ratios.sort((p,q)=>p-q);return ratios[Math.floor(ratios.length/2)];
    },{data:png.toString('base64'),fg:rgba});
  }
  await target.evaluate(e=>{const s=e.dataset.contrastStyle;delete e.dataset.contrastStyle;if(s)e.setAttribute('style',s);else e.removeAttribute('style');});
  return ratio;
}
// Text in `selector` (the whole page by default) whose contrast is below the WCAG minimum. Text over a gradient or
// the texture that fails the first estimate is measured again from the screen before it is reported.
async function lowContrastText(page,selector='body',ignore=''){
  const out=[];
  try{
    for(const x of await page.evaluate(textContrast,{selector,ignore,probe:true})){
      if(x.ratio===null||x.ratio>=x.need)continue;
      if(x.probe!==undefined){const ratio=await renderedContrast(page,x.probe,x.rgba);if(ratio!==null){if(ratio>=x.need)continue;x.ratio=Math.floor(ratio*100)/100;x.bg='(rendered)';}}
      delete x.probe;delete x.rgba;out.push(x);
    }
  }finally{await page.evaluate(()=>{for(const e of document.querySelectorAll('[data-contrast-probe]'))e.removeAttribute('data-contrast-probe');});}
  return out;
}
// The lowest contrast of the text in `selector`; null if none of it could be measured. Meant for text on a plain
// background: over a gradient or the texture this is the cautious first estimate.
async function lowestContrast(page,selector){
  const ratios=(await page.evaluate(textContrast,{selector})).map(x=>x.ratio).filter(x=>x!==null);
  return ratios.length?Math.min(...ratios):null;
}
// Every problem the checks above find on the page as it is now, as readable lines.
async function pageProblems(page,{ignore=''}={}){
  const contrast=(await lowContrastText(page,'body',ignore)).map(x=>`contrast ${x.ratio} < ${x.need}: ${x.where} "${x.text}" ${x.fg} on ${x.bg}`);
  return [...contrast,...(await page.evaluate(unreachableScrollRegions)).map(x=>'keyboard cannot scroll: '+x),...(await page.evaluate(namedGenericElements)).map(x=>'name not allowed: '+x),
    ...(await page.evaluate(skippedHeadingLevels)).map(x=>'heading skips a level: '+x),...(await page.evaluate(emptyTableHeaders))];
}
module.exports={textContrast,labelsCrossedByLines,faintObjects,renderedContrast,unreachableScrollRegions,namedGenericElements,skippedHeadingLevels,emptyTableHeaders,lowContrastText,lowestContrast,pageProblems};
