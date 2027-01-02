(function(root){
'use strict';
const Models=typeof module==='object'&&module.exports?require('./course-models.js'):root.QuidenceCourseModels;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.abs(n)<1e-9?'0':Number(n.toFixed(3)).toString();
// A number shown to the reader takes a true minus sign (U+2212); path data keeps fmt's hyphen-minus, which SVG needs.
// The function and statistics modules (af01, ae01) draw here without course-models.js, so the rule is repeated rather
// than borrowed from it (review/minus-signs-20261216.md).
const num=n=>fmt(n).replace('-','−');
// The input shifted by k, as a book writes it: x − 2, x + 3, or x alone.
const shifted=k=>Math.abs(k)<1e-9?'x':k>0?`x − ${num(k)}`:`x + ${num(-k)}`;
// The function rules in their simplest form, as the questions write them: √(x − 2), 1/(x + 3), −2(x + 1)² + 3.
const rootRule=k=>Math.abs(k)<1e-9?'√x':`√(${shifted(k)})`;
const reciprocalRule=k=>Math.abs(k)<1e-9?'1/x':`1/(${shifted(k)})`;
function vertexRule(a,h,k){const lead=Math.abs(a-1)<1e-9?'':Math.abs(a+1)<1e-9?'−':num(a);return lead+(Math.abs(h)<1e-9?'x²':`(${shifted(h)})²`)+(Math.abs(k)<1e-9?'':k>0?` + ${num(k)}`:` − ${num(-k)}`);}
// A lab's formula line shows the values substituted as given, then the simplest form when that reads differently:
// y = −2(x − (−3))² + 0 = −2(x + 3)².
const given=v=>v<0?`(${num(v)})`:num(v);
const both=(substituted,simplest)=>substituted===simplest?substituted:`${substituted} = ${simplest}`;
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const median=a=>{const v=[...a].sort((a,b)=>a-b),i=Math.floor(v.length/2);return v.length%2?v[i]:(v[i-1]+v[i])/2;};
const probability=a=>({joint:a/100,conditional:a/20,overall:.3,reverse:a/30});
// Statistics lesson 5: one spin lands on 1 to 6 with these probabilities (8, 6, 3, 1, 1, 1 out of 20), so μ = 2.2 and σ = 1.4.
const SPINNER=[.4,.3,.15,.05,.05,.05];
// Exact distribution of the mean of n independent spins, built one spin at a time.
function sampleMeans(n){let sums=[1];for(let i=0;i<n;i++){const next=Array(sums.length+5).fill(0);sums.forEach((p,j)=>SPINNER.forEach((q,v)=>{next[j+v]+=p*q;}));sums=next;}return sums.map((p,j)=>({mean:(j+n)/n,p}));}
function meansChart(s){
 const n=s.n,se=1.4/Math.sqrt(n),X=x=>60+(x-1)*80,base=236,H=d=>d*150,w=Math.max(2,80/n*.82);
 let b=`<path d="M24 ${base}H500" stroke="#8595ac"/><text x="270" y="282" text-anchor="middle" class="axis-label">Sample mean x̄</text>`;
 for(let x=1;x<=6;x++)b+=`<path d="M${X(x)} ${base}v5" stroke="#8595ac"/><text x="${X(x)}" y="258" text-anchor="middle" class="tick">${x}</text>`;
 // Each bar's height is probability × n, so its area is its probability and the normal density can be drawn on the same scale.
 for(const{mean,p}of sampleMeans(n))b+=`<rect x="${(X(mean)-w/2).toFixed(2)}" y="${(base-H(p*n)).toFixed(2)}" width="${w.toFixed(2)}" height="${H(p*n).toFixed(2)}" fill="#276a9c" opacity=".82"/>`;
 if(s.curve==='normal'){const pts=[];for(let i=0;i<=200;i++){const x=.55+5.95*i/200,z=(x-2.2)/se;pts.push(`${X(x).toFixed(1)},${(base-H(Math.exp(-z*z/2)/(se*Math.sqrt(2*Math.PI)))).toFixed(1)}`);}b+=`<polyline points="${pts.join(' ')}" fill="none" stroke="#c4553d" stroke-width="2.5"/>`;}
 const lo=2.2-se,hi=2.2+se;
 b+=`<path d="M${X(2.2)} 44V${base}" stroke="#1d3c58" stroke-width="1.6" stroke-dasharray="5 4"/><text x="${X(2.2)+6}" y="40" class="tick">μ = 2.2</text>`
  +`<path d="M${X(lo)} 58H${X(hi)}M${X(lo)} 52v12M${X(hi)} 52v12" stroke="#1d3c58" stroke-width="1.6"/><text x="${X(hi)+8}" y="62" class="tick">μ ± SE</text>`;
 return figure(svg('Sampling distribution of the sample mean','Bars show the exact probability of each possible mean of n spins. A dashed line marks the population mean 2.2, and a bracket spans one standard error on each side. When chosen, a normal curve with the same center and standard error is drawn over the bars.',b),'Bar area is proportional to probability. The dashed line is the population mean; the bracket is μ ± one standard error.');
}
const value=(s,x)=>s.fn==='sqrt'?(x>=s.k?Math.sqrt(x-s.k):null):s.fn==='reciprocal'?(Math.abs(x-s.k)<1e-9?null:1/(x-s.k)):s.fn==='exp'?s.initial*Math.pow(s.factor,x):(s.a??1)*Math.pow(x-(s.h??0),2)+(s.k??0);
let serial=0;
function svg(title,description,body,w=520,h=290){const id='course-plot-'+(++serial);return`<svg class="calculus-graph" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}-title ${id}-desc"><title id="${id}-title">${esc(title)}</title><desc id="${id}-desc">${esc(description)}</desc>${body}</svg>`;}
const figure=(graphic,caption)=>`<figure class="graph-figure">${graphic}<figcaption>${esc(caption)}</figcaption></figure>`;
// An empty corner cell is a td: an empty th would be a header with nothing for screen readers to announce.
function table(headers,rows,caption){return`<figure class="graph-figure"><div class="table-wrap"><table class="summary-table course-data"><thead><tr>${headers.map(h=>h===''?'<td></td>':`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((v,i)=>i===0?`<th scope="row">${esc(v)}</th>`:`<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><figcaption>${esc(caption)}</figcaption></figure>`;}
function dots(values,caption='Each dot is one observation; the horizontal axis gives waiting time in minutes.'){
 const counts=new Map();for(const x of values)counts.set(x,(counts.get(x)||0)+1);
 const min=Math.min(...values)-1,max=Math.max(...values)+1,px=x=>48+(x-min)/(max-min)*444,base=223;
 let b=`<path d="M48 ${base}H493" stroke="#8595ac"/><text x="270" y="276" text-anchor="middle" class="axis-label">Waiting time (minutes)</text><text x="14" y="30" class="tick">Stacked dots count observations</text>`;
 const tick=Math.max(1,Math.ceil((max-min)/12));for(let x=Math.ceil(min);x<=max;x+=tick)b+=`<path d="M${px(x)} ${base}v5" stroke="#8595ac"/><text x="${px(x)}" y="246" text-anchor="middle" class="tick">${num(x)}</text>`;
 for(const[x,n]of counts)for(let i=0;i<n;i++)b+=`<circle cx="${px(x)}" cy="${base-13-19*i}" r="7" fill="#276a9c"/>`;
 return figure(svg('Dot plot of waiting times',values.join(', ')+' minutes. '+caption,b),caption+' Values: '+values.join(', ')+'.');
}
function plot(s){
 const exponential=s.fn==='exp',xmin=exponential?0:-5,xmax=exponential?4:7,ymin=s.ymin??(exponential?Math.min(0,s.initial*(1+4*(s.factor-1))):s.fn==='square'?-5:-4),ymax=s.ymax??(exponential?Math.max(s.initial,s.initial*s.factor**4)*1.15:s.fn==='square'?10:5);
 const px=x=>52+(x-xmin)/(xmax-xmin)*442,py=y=>244-(y-ymin)/(ymax-ymin)*209,clip='course-clip-'+(++serial);
 const rule=s.fn==='sqrt'?`f(x) = ${rootRule(s.k)}`:s.fn==='reciprocal'?`f(x) = ${reciprocalRule(s.k)}`:exponential?`f(t) = ${num(s.initial)} × ${num(s.factor)}ᵗ`:`f(x) = ${vertexRule(s.a??1,s.h??0,s.k??0)}`;
 let b=`<defs><clipPath id="${clip}"><rect x="52" y="35" width="442" height="209"/></clipPath></defs>`;
 const xtick=exponential?1:2,ytick=exponential?Math.max(1,Math.ceil((ymax-ymin)/5/10)*10):ymax-ymin>12?5:2;
 for(let x=Math.ceil(xmin/xtick)*xtick;x<=xmax;x+=xtick)b+=`<path d="M${px(x)} 35V244" stroke="#e4e8ef"/><text x="${px(x)}" y="264" text-anchor="middle" class="tick">${num(x)}</text>`;
 for(let y=Math.ceil(ymin/ytick)*ytick;y<=ymax;y+=ytick)b+=`<path d="M52 ${py(y)}H494" stroke="#e4e8ef"/><text x="44" y="${py(y)+4}" text-anchor="end" class="tick">${num(y)}</text>`;
 if(ymin<=0&&ymax>=0)b+=`<path d="M52 ${py(0)}H494" stroke="#8391a5"/>`;
 if(xmin<=0)b+=`<path d="M${px(0)} 35V244" stroke="#8391a5"/>`;
 function curve(fn,color,split=false){let d='',last=null;for(let i=0;i<=300;i++){const x=xmin+(xmax-xmin)*i/300,y=fn(x);if(y===null||!Number.isFinite(y)){last=null;continue;}const jump=split&&last!==null&&(last-s.k)*(x-s.k)<=0;d+=(last===null||jump?'M':'L')+fmt(px(x))+' '+fmt(py(y))+' ';last=x;}return`<path d="${d}" clip-path="url(#${clip})" fill="none" stroke="${color}" stroke-width="3"/>`;}
 b+=curve(x=>value(s,x),'#6542c0',s.fn==='reciprocal');
 if(s.compare)b+=curve(x=>s.initial*(1+x*(s.factor-1)),'#087f76');
 const probe=s.x??s.t,output=probe===undefined?null:value(s,probe);
 if(output!==null&&output>=ymin&&output<=ymax)b+=`<circle cx="${px(probe)}" cy="${py(output)}" r="5" fill="#a84324"/>`;
 if(s.fn==='sqrt')b+=`<circle cx="${px(s.k)}" cy="${py(0)}" r="4" fill="#6542c0"/>`;
 if(s.fn==='reciprocal')b+=`<path d="M${px(s.k)} 35V244" stroke="#a84324" stroke-dasharray="5 4"/>`;
 b+=`<text x="500" y="284" text-anchor="end" class="axis-label">${exponential?'time t':'x'}</text>`;
 return figure(svg(rule,rule+(s.compare?'; teal line has the same initial value and first-unit change.':''),b),rule+'. '+(s.compare?'Purple: exponential. Teal: matched first-step line. ':'')+(s.caption||'Read the horizontal input and vertical output. The viewing window may hide distant parts of the curve.'));
}
function circle(angle){const r=angle*Math.PI/180,x=Math.cos(r),y=Math.sin(r),cx=153,cy=145,radius=95;let b=`<path d="M35 145H272M153 27V263" stroke="#a8b3c4"/><circle cx="153" cy="145" r="95" fill="none" stroke="#bec9db" stroke-width="2"/><path d="M153 145L${cx+radius*x} ${cy-radius*y}" stroke="#6542c0" stroke-width="3"/><path d="M${cx+radius*x} 145V${cy-radius*y}H153" stroke="#087f76" fill="none" stroke-dasharray="4 4"/><circle cx="${cx+radius*x}" cy="${cy-radius*y}" r="6" fill="#a84324"/><g class="tick"><text x="253" y="163">1</text><text x="144" y="39">1</text><text x="36" y="163">−1</text><text x="142" y="260">−1</text><text x="265" y="133">x</text><text x="164" y="28">y</text></g><text x="300" y="90" class="axis-label">θ = ${angle}°</text><text x="300" y="127" class="axis-label">cos θ = ${num(x)}</text><text x="300" y="157" class="axis-label">sin θ = ${num(y)}</text><text x="300" y="203" class="tick">(cos θ, sin θ)</text>`;return figure(svg('A point on the unit circle',`Angle ${angle} degrees; horizontal coordinate ${num(x)}; vertical coordinate ${num(y)}.`,b),`Counterclockwise angle ${angle}° = ${num(angle/180)}π radians. Coordinates (${num(x)}, ${num(y)}). Rounded values are displayed.`);}
function sine(angle){const px=a=>50+a/360*445,py=y=>140-y*88;let d='';for(let a=0;a<=360;a+=2)d+=(a===0?'M':'L')+px(a)+' '+py(Math.sin(a*Math.PI/180))+' ';let b=`<path d="M50 140H495M50 36V244" stroke="#a8b3c4"/><path d="${d}" fill="none" stroke="#087f76" stroke-width="3"/><circle cx="${px(angle)}" cy="${py(Math.sin(angle*Math.PI/180))}" r="5" fill="#a84324"/>`;for(const a of[0,90,180,270,360])b+=`<text x="${px(a)}" y="264" text-anchor="middle" class="tick">${a}°</text>`;b+='<text x="41" y="56" text-anchor="end" class="tick">1</text><text x="41" y="232" text-anchor="end" class="tick">−1</text>';return figure(svg('Sine as a function of angle','One full period from 0 to 360 degrees, or 0 to 2π radians.',b),'The height of the circle point becomes sin θ on this angle graph. One full period is 2π radians.');}
function sampling(s){const dorm=s.sampling==='volunteer'?8:5;return table(['Group','Population (100)','Illustrative sample (10)'],[['Dorm residents',50,dorm],['Commuters',50,10-dorm]],'Illustrative counts, not a simulated random draw. Random samples can be unbalanced; the selection method is the evidence about design.');}
function task(s){if(s.type==='course-model')return Models.model(s.course,s.index,s.settings).graph;if(s.type==='dots')return dots(s.values,s.caption);if(s.type==='table')return table(s.headers,s.rows,s.caption);if(s.type==='circle')return circle(s.angle);return plot(s);}
// predicted (accounting and Integrated Science): which steps of the lesson have a saved prediction, so that a model can keep back what answers
// a later one. Without it a model shows everything.
function lab(module,index,s,predicted){
 if(module==='integrated-science')return (typeof exports==='object'?require('./science-models.js'):root.QuidenceScienceModels).model(index,s,predicted);
 if(module==='accounting')return (typeof exports==='object'?require('./accounting-models.js'):root.QuidenceAccountingModels).model(index,s,predicted);
 if(module==='quantitative')return (typeof exports==='object'?require('./quant-models.js'):root.QuidenceQuantModels).model(index,s);
 if(['physics-1','physics-2'].includes(module))return (typeof exports==='object'?require('./physics-foundation-models.js'):root.QuidencePhysicsFoundationModels).model(module,index,s);
 if(module==='physics')return (typeof exports==='object'?require('./physics-models.js'):root.QuidencePhysicsModels).model(index,s);
 if(['pre-algebra','algebra-1','geometry','algebra-2','basic-logic'].includes(module))return Models.model(module,index,s);
 if(module==='ae01'){
  if(index===0){const data={symmetric:[1,2,2,3,3,3,4,4,5],skew:[1,2,2,3,3,4,5,9,13],split:[1,1,2,2,3,8,9,9,10]}[s.shape].map(x=>x+s.shift);return{graph:dots(data),readout:`n = ${data.length} · Minimum = ${Math.min(...data)} · Maximum = ${Math.max(...data)} · Shift = ${s.shift}`,formula:'Horizontal position = measured value; stacked dots = frequency.',note:'These are illustrative data sets. A shape does not establish its cause.'};}
  if(index===1){const data=[2,3,3,4,4,5,5,6,s.tail];return{graph:dots(data),readout:`n = 9 · Total = ${32+s.tail} · Mean = ${fmt(mean(data))} · Median = ${median(data)} · Range = ${s.tail-2}`,formula:'Mean = total / n; median = middle sorted value; range = max − min.',note:'Only the largest observation changes. The middle sorted observation stays at 4.'};}
  if(index===2)return{graph:sampling(s),readout:`Selection: ${s.sampling==='random'?'random selection from all students':'dorm volunteers'} · Design: ${s.design==='assigned'?'randomly assigned method':'observed existing habits'}`,formula:'Random selection concerns the target population. Random assignment concerns the treatment comparison.',note:s.design==='assigned'?'A well-run randomized trial can support a causal comparison for participants. Recruitment still limits generalization.':'Existing habits can be confounded. Random sampling alone does not isolate a causal effect.'};
  if(index===4)return{graph:meansChart(s),readout:`n = ${s.n} · Center of x̄ = 2.2 · Standard error = 1.4/√${s.n} = ${fmt(1.4/Math.sqrt(s.n))}`,formula:'E(x̄) = μ = 2.2; SD(x̄) = σ/√n = 1.4/√n for independent spins.',note:s.n===1?'With n = 1 the sampling distribution is the population itself.':s.curve==='normal'?'The curve is the normal distribution with the same center and standard error. The bars come closer to it as n grows, but the tails still differ because the population is skewed: on the left the bars stop short of the curve, and on the right they stay above it.':'The bars are exact, not simulated: they list every possible mean of n spins.'};
  const p=probability(s.overlap);return{graph:table(['','Passed','Did not pass','Total'],[['Club',s.overlap,20-s.overlap,20],['No club',30-s.overlap,50+s.overlap,80],['Total',30,70,100]],'Select one student uniformly from the indicated reference group.'),readout:`Reference group: ${s.condition==='club'?'20 club members':'all 100 students'} · Relevant fraction = ${s.overlap}/${s.condition==='club'?20:100} = ${fmt(s.condition==='club'?p.conditional:p.joint)} · Overall P(pass) = 0.3`,formula:s.condition==='club'?'P(pass | club) = overlap / club total':'P(pass and club) = overlap / all students',note:'Compare P(pass | club) with P(pass) to check independence. Neither probability establishes causation.'};
 }
 if(index===0){const output=value({fn:s.kind,k:s.k},s.x),root=s.kind==='sqrt',substituted=root?`√(x − ${given(s.k)})`:`1/(x − ${given(s.k)})`;return{graph:plot({fn:s.kind,k:s.k,x:s.x}),readout:`x = ${num(s.x)} · f(x) = ${output===null?'undefined':num(output)} · Real domain: ${root?`x ≥ ${num(s.k)}`:`x ≠ ${num(s.k)}`}`,formula:`f(x) = ${both(substituted,root?rootRule(s.k):reciprocalRule(s.k))}; ${shifted(s.k)} ${root?'≥':'≠'} 0`,note:'Undefined inputs have no plotted output. The reciprocal branches do not connect across the excluded input.'};}
 if(index===1)return{graph:plot({fn:'square',...s}),readout:`Vertex = (${num(s.h)}, ${num(s.k)}) · Axis x = ${num(s.h)} · Opens ${s.a>0?'up':'down'} · Vertical scale |a| = ${num(Math.abs(s.a))}`,formula:`y = ${both(`${num(s.a)}(x − ${given(s.h)})² + ${given(s.k)}`,vertexRule(s.a,s.h,s.k))}`,note:'A positive h moves the vertex right. All settings in this lab have a nonzero multiplier.'};
 if(index===2)return{graph:circle(s.angle)+sine(s.angle),readout:`θ = ${s.angle}° = ${num(s.angle/180)}π radians · cos θ = ${num(Math.cos(s.angle*Math.PI/180))} · sin θ = ${num(Math.sin(s.angle*Math.PI/180))}`,formula:'Unit-circle point = (cos θ, sin θ); cos²θ + sin²θ = 1.',note:'Displayed decimals are rounded. A full turn adds 2π to the radian input and repeats both coordinates.'};
 const y=s.initial*s.factor**s.t,linear=s.initial*(1+s.t*(s.factor-1));return{graph:plot({fn:'exp',...s,compare:true}),readout:`t = ${num(s.t)} · Exponential amount = ${num(y)} · Matched line = ${num(linear)} · First-unit change = ${num(s.initial*(s.factor-1))}`,formula:`y = ${s.initial} × ${s.factor}ᵗ; t = log base ${s.factor} of (y/${s.initial})`,note:'The line shares the initial value and first time step. Its later values need not match the multiplicative model.'};
}
// A drawing of a lesson's suggested classroom investigation, where a course has one.
function investigation(module,index){if(module!=='integrated-science')return'';const I=typeof exports==='object'?require('./science-investigations.js'):root.QuidenceScienceInvestigations;return I?I.figure(index+1):'';}
const api={fmt,mean,median,probability,SPINNER,sampleMeans,value,task,lab,investigation};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceCourseGraphs=api;
})(typeof window==='undefined'?globalThis:window);
