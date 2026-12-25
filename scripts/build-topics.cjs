'use strict';
// The topic pages, handouts/<subject>/<topic>/. Each one explains one idea from the handouts, with an example and practice.
//   node scripts/build-topics.cjs     rebuild the pages from content/topics/<subject>.cjs
// Then run node scripts/build-handouts.cjs (the handout pages link here), npm run version:activities and node scripts/build-seo.cjs.
//
// Marks in the text: **bold**, lists that start with "1. " or "- ", @figure, @table name, $mathematics$, and $$ on a line of its own.
// Marks in mathematics: *x* a vector, _1 and ^2 or _{…} and ^{…}, \f{top}{bottom}, \r{under a root}, \h{x} a hat,
// \t{upright words}, \q a wide space, \m{1 2;3 4} a matrix and \d{1 2;3 4} its determinant. Single letters are set in italics.
const fs=require('node:fs'),path=require('node:path');
const handouts=require('./build-handouts.cjs'),root=path.resolve(__dirname,'..');
const SUBJECTS=['linear-algebra','statistics'],load=id=>require('../content/topics/'+id+'.cjs');
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const plain=html=>html.replace(/<[^>]+>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>');
const quiet=text=>`<span class="t-quiet">${text}</span>`;
// The root sign is drawn in topic.css, as tall as what stands under the bar. A fraction or a root is read and copied as (a + b)/c or √(a + b); on screen the bar shows what belongs together.
const wrapped=html=>/[\s+−·±]/.test(plain(html).trim().replace(/^−/,''))?quiet('(')+html+quiet(')'):html;
function math(source){
 let i=0;
 const group=()=>{if(source[i]!=='{')throw Error('Expected { in '+source);let depth=0;const start=i+1;for(;i<source.length;i++){if(source[i]==='{')depth++;else if(source[i]==='}'&&!--depth)return source.slice(start,i++);}throw Error('Unclosed { in '+source);};
 const grid=(text,det)=>{
  const rows=text.split(';').map(r=>r.trim().split(/\s+/).map(e=>e.replace(/^-/,'−'))),n=rows[0].length;
  if(rows.some(r=>r.length!==n))throw Error('Uneven rows in '+text);
  const say=rows.map(r=>r.join(', ')).join('; '),label=(det?'determinant with rows ':n===1?'column vector ':'matrix with rows ')+(n===1&&!det?rows.map(r=>r[0]).join(', '):say);
  return `<span class="t-grid t-cols-${n}${det?' t-det':''}" role="img" aria-label="${esc(label)}">${rows.flat().map(e=>`<span>${math(e)}</span>`).join(' ')}</span>`;
 };
 let out='';
 while(i<source.length){
  const c=source[i];
  if(c==='\\'){
   const name=source[i+1];i+=2;
   if(name==='q')out+='<span class="t-gap"> </span>';
   else if(name==='f'){const top=math(group()),bottom=math(group());out+=`<span class="t-frac"><span class="t-top">${wrapped(top)}</span>${quiet('/')}<span class="t-bottom">${wrapped(bottom)}</span></span>`;}
   else if(name==='r')out+=`<span class="t-root"><span class="t-sign">√</span><span class="t-under">${wrapped(math(group()))}</span></span>`;
   else if(name==='h'){const inner=group();out+=inner.startsWith('*')?`<b>${inner.slice(1,-1)}\u0302</b>`:`<i>${inner}\u0302</i>`;}
   else if(name==='t')out+=esc(group());
   else if(name==='m'||name==='d')out+=grid(group(),name==='d');
   else throw Error('Unknown mark \\'+name+' in '+source);
  }else if(c==='_'||c==='^'){
   i++;const text=source[i]==='{'?group():source[i++],tag=c==='_'?'sub':'sup';out+=text==='*'?'*':`<${tag}>${math(text)}</${tag}>`;
  }else if(c==='*'){const end=source.indexOf('*',i+1);out+=`<b>${esc(source.slice(i+1,end))}</b>`;i=end+1;}
  else if(c==='('){
   // A vector or a point such as (1, 2, 2), or a short sum in brackets, stays on one line.
   let depth=0,end=i;for(;end<source.length;end++){if(source[end]==='(')depth++;else if(source[end]===')'&&!--depth)break;}
   const inside=end<source.length?math(source.slice(i+1,end)):null;
   if(inside&&(plain(inside).includes(', ')||plain(inside).length<=12)){out+=`<span class="t-keep">(${inside})</span>`;i=end+1;}else{out+=c;i++;}
  }else if(/[A-Za-zλχα]/.test(c)){out+=`<i>${c}</i>`;i++;}
  else{out+=esc(c);i++;}
 }
 return out;
}
// Short pieces of mathematics stay on one line. Longer ones may break where they have a space.
const inline=source=>{const html=math(source);return `<span class="t-math${plain(html).length<=16||/t-grid/.test(html)&&!/=/.test(source)?' t-keep':''}">${html}</span>`;};
function text(source){
 const held=[],kept=source.replace(/\$([^$]+)\$/g,(_,m)=>{held.push(inline(m));return '\u0001'+(held.length-1)+'\u0002';});
 const html=esc(kept).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/P-values?/g,'<span class="t-keep">$&</span>').replace(/\(([a-e])\) /g,'($1)\u00a0');
 // A comma or full stop stays with the mathematics before it.
 return html.replace(/\u0001(\d+)\u0002([.,:;?!)]*)/g,(_,n,mark)=>mark?`<span class="t-hold">${held[n]}${mark}</span>`:held[n]);
}
function blocks(source,topic){
 let out='',list=null,item=null,para=[];
 const flushPara=()=>{if(!para.length)return;const html=text(para.join(' '));para=[];if(item!==null)item+=html;else out+=`<p>${html}</p>\n`;};
 const flushItem=()=>{flushPara();if(item!==null){out+=`<li>${item}</li>\n`;item=null;}};
 const flushList=()=>{flushItem();if(list){out+=`</${list}>\n`;list=null;}};
 for(const line of source.trim().split('\n')){
  const bullet=line.match(/^(?:(\d+)\.|-) (.*)$/),shown=line.match(/^\$\$(.+)\$\$$/),special=line.match(/^@(figure|table)(?: (\S+))?$/);
  if(bullet){const tag=bullet[1]?'ol':'ul';if(list!==tag){flushList();out+=`<${tag} class="t-list">\n`;list=tag;}else flushItem();item='';para=[bullet[2]];}
  else if(shown){flushPara();const html=`<div class="t-shown">${math(shown[1])}</div>`;if(item!==null)item+=html;else out+=html+'\n';}
  else if(special){flushList();out+=special[1]==='figure'?FIGURES[topic.id](topic):table(topic.tables[special[2]]);}
  else if(!line.trim())flushList();
  else if(item!==null&&!para.length){flushList();para=[line];}
  else para.push(line);
 }
 flushList();return out.trim();
}
function table(t){
 const cell=(value,tag,scope)=>`<${tag}${scope?` scope="${scope}"`:''}>${text(value)}</${tag}>`;
 if(t.numeric)return `<table class="t-table t-numbers"><caption>${esc(t.caption)}</caption><thead><tr>${t.head.map(h=>h?cell(h,'th','col'):'<td></td>').join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map((v,i)=>cell(v,i?'td':'th',i?'':'row')).join('')}</tr>`).join('')}</tbody></table>\n`;
 // On a phone each row of a table of sentences becomes a small list. The roles keep it a table for screen readers.
 const say=(value,tag,role,more='')=>`<${tag} role="${role}"${more}>${value}</${tag}>`;
 return `<table class="t-table t-words" role="table"><caption>${esc(t.caption)}</caption><thead role="rowgroup"><tr role="row">${t.head.map(h=>h?say(text(h),'th','columnheader',' scope="col"'):say('','td','cell')).join('')}</tr></thead><tbody role="rowgroup">${t.rows.map(r=>`<tr role="row">${r.map((v,i)=>i?say(`<span class="t-name" aria-hidden="true">${esc(t.head[i])}</span>${text(v)}`,'td','cell'):say(text(v),'th','rowheader',' scope="row"')).join('')}</tr>`).join('')}</tbody></table>\n`;
}
// Figures. The scale is the same across and up, so right angles and areas look right. Letters are at least 13 units in a 320-unit drawing.
const n2=x=>String(Math.round(x*10)/10);
function drawing(label,caption,width,height,body){return `<figure class="t-figure"><svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${esc(label)}">${body}</svg><figcaption>${text(caption)}</figcaption></figure>\n`;}
function arrowTo(a,b,cls){
 const dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),u=[dx/L,dy/L],s=[b[0]-u[0]*10,b[1]-u[1]*10];
 return `<path class="${cls}" d="M${n2(a[0])} ${n2(a[1])}L${n2(s[0])} ${n2(s[1])}"/><path class="${cls} t-head" d="M${n2(b[0])} ${n2(b[1])}L${n2(s[0]-u[1]*4.5)} ${n2(s[1]+u[0]*4.5)}L${n2(s[0]+u[1]*4.5)} ${n2(s[1]-u[0]*4.5)}Z"/>`;
}
const label=(x,y,html,cls='',anchor='middle')=>`<text x="${n2(x)}" y="${n2(y)}" text-anchor="${anchor}"${cls?` class="${cls}"`:''}>${html}</text>`;
const vec=(name,sub)=>`<tspan class="t-vector">${name}</tspan><tspan class="t-low" dy="4">${sub}</tspan>`;
const FIGURES={
 'gram-schmidt'(){
  // x1 = (5, 1) and x2 = (3, 4), drawn 46 units to one. The projection of x2 onto v1 is 19/26 of v1.
  const k=46,o=[60,212],at=(x,y)=>[o[0]+k*x,o[1]-k*y],x1=[5,1],x2=[3,4],c=(x1[0]*x2[0]+x1[1]*x2[1])/(x1[0]**2+x1[1]**2),p=[c*x1[0],c*x1[1]],v2=[x2[0]-p[0],x2[1]-p[1]];
  const u=[x1[0]/Math.hypot(...x1),x1[1]/Math.hypot(...x1)],w=[-u[1],u[0]],m=.26,sq=(a,s)=>[[a[0]+s*m*u[0],a[1]+s*m*u[1]],[a[0]+s*m*u[0]+m*w[0],a[1]+s*m*u[1]+m*w[1]],[a[0]+m*w[0],a[1]+m*w[1]]].map(q=>at(...q).map(n2).join(' ')).join('L');
  const P=at(...p),X=at(...x2),V=at(...x1),W=at(...v2);
  return drawing('Two slanted vectors x1 and x2 from one point. The projection of x2 lies along v1. The rest of x2 is v2, which is perpendicular to v1.',
   'Gram–Schmidt in the plane. $*v*_1$ is $*x*_1$ itself. Remove from $*x*_2$ its projection onto $*v*_1$, and the perpendicular part $*v*_2$ is left. The dashed line is a copy of $*v*_2$.',320,252,
   `<path class="t-dash" d="M${P.map(n2).join(' ')}L${X.map(n2).join(' ')}"/><path class="t-thin" d="M${sq(p,-1)}"/><path class="t-thin" d="M${sq([0,0],1)}"/>`
   +arrowTo(o,V,'t-one')+arrowTo(o,X,'t-ink')+arrowTo(o,W,'t-two')+`<path class="t-shadow" d="M${o.join(' ')}L${P.map(n2).join(' ')}"/>`
   +label(V[0]-26,V[1]+27,`${vec('v','1')}<tspan dy="-4"> = </tspan>${vec('x','1')}`,'t-one')+label(X[0]+6,X[1]-8,vec('x','2'))+label(W[0]-14,W[1]-6,vec('v','2'),'t-two')
   +label(o[0]+76,o[1]+26,'projection of '+vec('x','2')));
 },
 'least-squares'(topic){
  const xs=topic.data.A.map(r=>r[1]),ys=topic.data.b,kx=66,ky=42,o=[52,236],at=(x,y)=>[o[0]+kx*x,o[1]-ky*y],line=x=>1.5+x;
  let body='';
  for(const y of [1,2,3,4,5])body+=`<path class="t-rule" d="M${o[0]} ${n2(at(0,y)[1])}H${n2(at(3.5,0)[0])}"/>`+label(o[0]-9,at(0,y)[1]+5,y,'t-tick','end');
  for(const x of [0,1,2,3])body+=label(at(x,0)[0],o[1]+19,x,'t-tick');
  body+=`<path class="t-axis" d="M${o[0]} ${n2(at(0,5.2)[1])}V${o[1]}H${n2(at(3.6,0)[0])}"/>`+label(at(3.6,0)[0]+11,o[1]+5,'<tspan class="t-letter">x</tspan>')+label(o[0],at(0,5.2)[1]-7,'<tspan class="t-letter">y</tspan>');
  body+=`<path class="t-one" d="M${at(0,line(0)).map(n2).join(' ')}L${at(3.4,line(3.4)).map(n2).join(' ')}"/>`;
  xs.forEach((x,i)=>{const a=at(x,ys[i]),b=at(x,line(x));body+=`<path class="t-error" d="M${n2(a[0])} ${n2(a[1])}V${n2(b[1])}"/>`;});
  xs.forEach((x,i)=>{const a=at(x,ys[i]);body+=`<circle class="t-dot" cx="${n2(a[0])}" cy="${n2(a[1])}" r="5"/>`;});
  return drawing('Four points and the line y = 1.5 + x. The vertical distance from each point to the line is 0.5. Two points are above the line and two are below it.',
   'The least-squares line $y = 1.5 + x$. Each short vertical segment is an error. No other line makes the sum of their squares smaller.',320,268,body);
 },
 determinants(topic){
  const [[a,b],[c,d]]=topic.data.picture,k=38,o=[44,222],at=(x,y)=>[o[0]+k*x,o[1]-k*y];
  let body='';
  for(let x=1;x<=6;x++)body+=`<path class="t-rule" d="M${n2(at(x,0)[0])} ${o[1]}V${n2(at(0,4.6)[1])}"/>`+label(at(x,0)[0],o[1]+19,x,'t-tick');
  for(let y=1;y<=4;y++)body+=`<path class="t-rule" d="M${o[0]} ${n2(at(0,y)[1])}H${n2(at(6.5,0)[0])}"/>`+label(o[0]-9,at(0,y)[1]+5,y,'t-tick','end');
  body+=`<path class="t-axis" d="M${o[0]} ${n2(at(0,4.7)[1])}V${o[1]}H${n2(at(6.7,0)[0])}"/>`;
  body+=`<path class="t-area" d="M${o.join(' ')}L${at(a,c).map(n2).join(' ')}L${at(a+b,c+d).map(n2).join(' ')}L${at(b,d).map(n2).join(' ')}Z"/>`+arrowTo(o,at(a,c),'t-one')+arrowTo(o,at(b,d),'t-two');
  body+=label(at(a,c)[0]+8,at(a,c)[1]+17,`(${a}, ${c})`,'t-one','start')+label(at(b,d)[0]-8,at(b,d)[1]-6,`(${b}, ${d})`,'t-two','end')+label(...at((a+b)/2,(c+d)/2-.12),'area '+(a*d-b*c),'t-strong');
  return drawing(`A parallelogram with sides from the origin to (${a}, ${c}) and to (${b}, ${d}). Its area is ${a*d-b*c}.`,
   `The columns of $\\m{${a} ${b};${c} ${d}}$ are the sides of this parallelogram. The unit square has area 1, and the matrix sends it to the parallelogram, with area $${a} · ${d} − ${b} · ${c} = ${a*d-b*c}$.`,320,256,body);
 }
};
const arrow='<span aria-hidden="true">→</span>',out='<span aria-hidden="true">↗</span>';
function build(id,topic){
 const S=handouts.load(id),T=handouts.COPY[id],h=S.handouts.find(x=>x.number===topic.handout),found=h.lessons.find(l=>l[0]===topic.lesson);
 if(!found)throw Error(topic.id+': no lesson called '+topic.lesson);
 const button=(href,html,more='')=>`<a class="q-link-button" href="${href}"${more}>${html}</a>`;
 const problems=topic.practice.map((p,i)=>`<li class="t-problem" id="${p.id}"><h3>Problem ${i+1}</h3>\n${blocks(p.ask,topic)}\n<details><summary>Show the answer<span class="handout-hidden"> to problem ${i+1}</span></summary>\n${blocks(p.answer,topic)}\n</details></li>`).join('\n');
 const others=SUBJECTS.flatMap(s=>load(s).filter(t=>t.id!==topic.id).map(t=>button(s===id?`../${t.id}/`:`../../${s}/${t.id}/`,esc(t.link)+' '+arrow))).join('');
 const nav=`<nav><a href="../../../?view=courses">All subjects</a> <a href="../${T.nav[0]}">${esc(T.nav[1])}</a></nav>`;
 const main=`<main class="topic">
<p class="t-path"><a href="../">${esc(T.heading)}</a></p>
<h1>${esc(topic.heading)}</h1>
<p>${esc(topic.lead)}</p>
${topic.sections.map(([title,body],i)=>`<section aria-labelledby="part-${i+1}"><h2 id="part-${i+1}">${esc(title)}</h2>\n${blocks(body,topic)}</section>`).join('\n')}
<section aria-labelledby="practice"><h2 id="practice">Practice problems</h2>
<p>Try each problem on paper before you open the answer.</p>
<ol class="t-problems">
${problems}
</ol></section>
<section aria-labelledby="next"><h2 id="next">Keep going</h2>
<p>Handout ${h.number} of the free ${esc(S.subject.toLowerCase())} handouts, “${esc(h.title)}”, covers this topic from page ${found[1]}. It has more examples and more practice problems, all with answers.</p>
<p class="q-link-row">${button(`../${h.file}#page=${found[1]}`,`Open handout ${h.number} at page ${found[1]} (PDF) ${out}`,' target="_blank" rel="noopener"')}${button('../',`All ${S.handouts.length} ${esc(S.subject.toLowerCase())} handouts ${arrow}`)}${topic.tools.map(([href,name])=>button(href,esc(name)+' '+arrow)).join('')}</p></section>
<section aria-labelledby="topics"><h2 id="topics">More topic pages</h2>
<p class="q-link-row">${others}</p></section>
<section aria-labelledby="about"><h2 id="about">About this page</h2>
<p>This page was written with the help of an AI tool. A program worked out the results again from the numbers in each problem.${id==='statistics'?' The studies in the examples are made up.':''} If you find a mistake, email <a href="mailto:hello@quidence.com?subject=${encodeURIComponent(topic.link)}">hello@quidence.com</a> with the number of the problem.</p></section>
</main>`;
 return{nav,main};
}
function page(id,topic){
 // A topic page has the head and the header of its subject's handout page, one folder further down.
 const {nav,main}=build(id,topic),shell=fs.readFileSync(path.join(root,'handouts',id,'index.html'),'utf8');
 return shell.replace(/<nav>[\s\S]*?<\/nav>/,()=>'<nav></nav>').replace(/<main>[\s\S]*<\/main>/,()=>'<main></main>')
  .replace(/((?:href|src|data-logo-(?:light|dark)-src)=")\.\.\//g,'$1../../').replace(/<link rel="stylesheet" href="\.\.\/\.\.\/style\.css[^>]*>/,'$&\n<link rel="stylesheet" href="../../topic.css">')
  .replace('<nav></nav>',()=>nav).replace('<main></main>',()=>main);
}
function write(){
 for(const id of SUBJECTS)for(const topic of load(id)){const folder=path.join(root,'handouts',id,topic.id);fs.mkdirSync(folder,{recursive:true});fs.writeFileSync(path.join(folder,'index.html'),page(id,topic));}
}
if(require.main===module)write();
module.exports={SUBJECTS,load,math,text,blocks,build,plain};
