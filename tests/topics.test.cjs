'use strict';
// The topic pages, handouts/<subject>/<topic>/. The expected results are worked out here from the numbers in each
// problem's data with exact fractions, and compared with what the page says.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),topics=require('../scripts/build-topics.cjs'),handouts=require('../scripts/build-handouts.cjs'),SEO=require('../assets/seo-config.js');
const all=topics.SUBJECTS.flatMap(id=>topics.load(id).map(topic=>({id,topic,file:path.join(root,'handouts',id,topic.id,'index.html')})));
const topic=name=>all.find(x=>x.topic.id===name).topic,problem=(name,id)=>topic(name).practice.find(p=>p.id===id);
const example=name=>topic(name).sections.find(([title])=>title.startsWith('Worked example'))[1];

// Exact fractions.
const gcd=(a,b)=>b?gcd(b,a%b):a<0n?-a:a;
const Q=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);assert(d!==0n);const g=gcd(n,d)*(d<0n?-1n:1n);return[n/g,d/g];};
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),neg=a=>[-a[0],a[1]],div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),num=a=>Number(a[0])/Number(a[1]),zero=a=>a[0]===0n;
const vec=v=>v.map(x=>Q(x)),mat=A=>A.map(vec),dot=(a,b)=>a.reduce((s,x,i)=>add(s,mul(x,b[i])),Q(0)),scale=(c,v)=>v.map(x=>mul(c,x)),plus=(a,b)=>a.map((x,i)=>add(x,b[i])),minus=(a,b)=>plus(a,b.map(neg));
const T=A=>A[0].map((_,j)=>A.map(r=>r[j])),times=(A,B)=>A.map(r=>T(B).map(c=>dot(r,c))),apply=(A,v)=>A.map(r=>dot(r,v)),power=(A,k)=>k===1?A:times(A,power(A,k-1));
const same=(a,b)=>assert.deepEqual(a.flat(2).map(String),b.flat(2).map(String));
function det(A){if(A.length===1)return A[0][0];return A[0].reduce((s,x,j)=>add(s,mul(j%2?neg(x):x,det(A.slice(1).map(r=>r.filter((_,k)=>k!==j))))),Q(0));}
function gramSchmidt(xs){const vs=[];for(const x of xs)vs.push(vs.filter(v=>!zero(dot(v,v))).reduce((left,v)=>minus(left,scale(div(dot(x,v),dot(v,v)),v)),x));return vs;}
function solve(A,b){const D=det(A);assert(!zero(D));return b.map((_,j)=>div(det(A.map((r,i)=>r.map((x,k)=>k===j?b[i]:x))),D));}
function leastSquares(A,b){const N=times(T(A),A),rhs=apply(T(A),b),x=solve(N,rhs),error=minus(b,apply(A,x));return{N,rhs,x,error,square:dot(error,error)};}
const rank=A=>{A=A.map(r=>[...r]);let r=0;for(let c=0;c<A[0].length&&r<A.length;c++){const p=A.findIndex((row,i)=>i>=r&&!zero(row[c]));if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];for(let i=r+1;i<A.length;i++)A[i]=minus(A[i],scale(div(A[i][c],A[r][c]),A[r]));r++;}return r;};
// The way a number, a vector and a matrix are written in the content files.
const show=q=>q[1]===1n?String(q[0]).replace('-','−'):`${q[0]<0n?'−':''}\\f{${q[0]<0n?-q[0]:q[0]}}{${q[1]}}`;
const tuple=v=>`(${v.map(show).join(', ')})`,grid=(A,mark='m')=>`\\${mark}{${A.map(r=>r.map(x=>show(x).replace('−','-')).join(' ')).join(';')}}`;
const says=(text,...parts)=>{for(const p of parts)assert(text.includes(p),'missing: '+p);};
const near=(value,shown,digits)=>assert.equal(value.toFixed(digits),shown);
// The matrices written in a problem are the ones in its data.
const grids=text=>[...text.matchAll(/\\[md]\{([^}]*)\}/g)].map(m=>m[1]);

test('Gram–Schmidt: every basis, check and factorization',()=>{
 const xs=mat(topic('gram-schmidt').data.example),vs=gramSchmidt(xs),text=example('gram-schmidt');
 says(text,...xs.map(tuple),...vs.map(tuple));for(let i=0;i<3;i++)for(let j=0;j<i;j++)assert(zero(dot(vs[i],vs[j])));
 for(const v of vs)same(dot(v,v),Q(9));says(text,'\\f{9}{9}','\\f{18}{9}');same([dot(xs[1],vs[0]),dot(xs[2],vs[0]),dot(xs[2],vs[1])],[Q(9),Q(9),Q(18)]);
 const P=id=>{const p=problem('gram-schmidt',id);return{p,xs:mat(p.data.x),vs:gramSchmidt(mat(p.data.x))};};
 {const {p,xs,vs}=P('gs-1');says(p.ask,...xs.map(tuple));says(p.answer,tuple(vs[1]));for(const v of vs)same(dot(v,v),Q(25));}
 {const {p,xs,vs}=P('gs-2');says(p.ask,...xs.map(tuple));says(p.answer,tuple(vs[1]),tuple(scale(Q(3),vs[1])));assert(zero(dot(vs[0],vs[1])));}
 {const {p,xs,vs}=P('gs-3');says(p.ask,...xs.map(tuple));says(p.answer,tuple(vs[1]),tuple(vs[2]));assert(vs[2].every(zero));same(xs[2],minus(xs[1],xs[0]));}
 {const {p,xs,vs}=P('gs-4'),A=T(xs),third=T(vs),R=times(T(third),A).map(r=>scale(Q(1,3),r));says(p.ask,grid(A));for(const v of vs)same(dot(v,v),Q(9));says(p.answer,'\\f{1}{3}'+grid(third),grid(R));same(times(third,R).map(r=>scale(Q(1,3),r)),A);}
 {const {p,vs}=P('gs-5'),y=vec(p.data.y),near=vs.reduce((s,v)=>plus(s,scale(div(dot(y,v),dot(v,v)),v)),vec([0,0,0])),gap=minus(y,near);says(p.ask,tuple(y));says(p.answer,tuple(near),tuple(gap),'= 3$');same(dot(gap,gap),Q(9));}
});
test('least squares: every normal equation, solution and error',()=>{
 {const {A,b}=topic('least-squares').data,L=leastSquares(mat(A),vec(b)),text=example('least-squares');says(text,grid(mat(A)),grid(L.N),grid(L.rhs.map(x=>[x])),grid(b.map(x=>[Q(x)])),'y = 1.5 + x');same(L.x,[Q(3,2),Q(1)]);assert.deepEqual(L.error.map(num),[-.5,.5,.5,-.5]);same(L.square,Q(1));says(text,...A.map((r,i)=>`(${r[1]}, ${b[i]})`));}
 const P=id=>problem('least-squares',id),col=v=>grid(v.map(x=>[Q(x)]));
 {const p=P('ls-1'),L=leastSquares(mat(p.data.A),vec(p.data.b));says(p.ask,grid(mat(p.data.A)),col(p.data.b));says(p.answer,grid(L.N),grid(L.rhs.map(x=>[x])),tuple(L.x),tuple(L.error),'\\r{3}','1.73');same(L.square,Q(3));}
 {const p=P('ls-2'),A=p.data.points.map(q=>[1,q[0]]),L=leastSquares(mat(A),vec(p.data.points.map(q=>q[1])));says(p.ask,...p.data.points.map(q=>tuple(vec(q))));says(p.answer,grid(L.N),grid(L.rhs.map(x=>[x])),'y = 1.6 + 1.8x','0.2, −0.6, 0.6, −0.2');same(L.x,[Q(8,5),Q(9,5)]);assert.deepEqual(L.error.map(e=>num(e)),[.2,-.6,.6,-.2]);}
 {const p=P('ls-3'),A=mat(p.data.A),L=leastSquares(A,vec(p.data.b));says(p.ask,grid(A),col(p.data.b));assert(zero(L.N[0][1]));says(p.answer,tuple(L.x),tuple(L.error),tuple(apply(A,L.x)),'3\\r{5}');same(L.square,Q(45));}
 {const p=P('ls-4'),A=mat(p.data.A),b=vec(p.data.b),N=times(T(A),A),rhs=apply(T(A),b);says(p.ask,grid(A),col(p.data.b));says(p.answer,grid(N),grid(rhs.map(x=>[x])));assert(zero(det(N)));for(const t of [-2,0,1,5]){const x=vec([1-2*t,t]);same(apply(N,x),rhs);same(apply(A,x),vec([1,1,2]));}says(p.answer,'(1, 1, 2)','(1 − 2t, t)');}
 {const p=P('ls-5'),A=mat(p.data.A),x=vec(p.data.x),r=minus(vec(p.data.b),apply(A,x));says(p.ask,grid(A),col(p.data.b),tuple(x));says(p.answer,tuple(apply(A,x)),tuple(r));same(apply(T(A),r),vec([0,1]));}
});
test('diagonalization: every P, D and power',()=>{
 const check=(A,P,D)=>{same(times(A,P),times(P,D));assert(!zero(det(P)));},read=s=>s.split(';').map(r=>r.trim().split(/\s+/).map(x=>Q(x)));
 {const A=mat(topic('diagonalization').data.A),text=example('diagonalization'),P=mat([[2,1],[1,1]]),D=mat([[3,0],[0,-1]]);says(text,grid(A),`P = ${grid(P)}, \\q D = ${grid(D)}`,grid(times(A,P)),grid(power(A,4)));check(A,P,D);same(times(P,mat([[1,-1],[-1,2]])),mat([[1,0],[0,1]]));}
 for(const id of ['dg-1','dg-3','dg-4']){
  const p=problem('diagonalization',id),A=mat(p.data.A);says(p.ask,grid(A));const P=read(p.answer.match(/P = \\m\{([^}]*)\}/)[1]);
  const D=id==='dg-4'?mat([[1,0],[0,2]]):read(p.answer.match(/D = \\m\{([^}]*)\}/)[1]);check(A,P,D);
  if(id==='dg-1')says(p.answer,grid(times(A,P)));
  if(id==='dg-4'){says(p.answer,grid(power(A,6)));same(times(P,read(p.answer.match(/P\^\{−1\} = \\m\{([^}]*)\}/)[1])),mat([[1,0],[0,1]]));}
 }
 {const p=problem('diagonalization','dg-2'),A=mat(p.data.A),shifted=A.map((r,i)=>r.map((x,j)=>i===j?add(x,Q(-4)):x));says(p.ask,grid(A));says(p.answer,grid(shifted));same(add(A[0][0],A[1][1]),Q(8));same(det(A),Q(16));assert.equal(rank(shifted),1);}
 {const A=mat(problem('diagonalization','dg-3').data.A);assert.equal(rank(A.map((r,i)=>r.map((x,j)=>i===j?add(x,Q(-2)):x))),1);}
});
test('determinants: every value, each step of the row reductions, and the area',()=>{
 const {A,picture}=topic('determinants').data,text=example('determinants');says(text,grid(mat(A)));same(det(mat(A)),Q(-9));
 // Each matrix written in the row reductions has the determinant that the text needs: the swap changed the sign once.
 for(const g of grids(text.split('**With row operations.**')[1]))same(det(mat(g.split(';').map(r=>r.split(' ')))),Q(9));
 same(det(mat(picture)),Q(10));
 const P=id=>problem('determinants',id);
 {const p=P('dt-1');says(p.ask,grid(mat(p.data.A)),grid(mat(p.data.B)));same(det(mat(p.data.A)),Q(28));same(det(mat(p.data.B)),Q(0));says(p.answer,'= 28$');}
 {const p=P('dt-2');says(p.ask,grid(mat(p.data.A)));same(det(mat(p.data.A)),Q(44));says(p.answer,'= 44$');}
 {const p=P('dt-3');says(p.ask,grid(mat(p.data.A)));same(det(mat(p.data.A)),Q(-2));assert.equal(grids(p.answer).length,3);for(const g of grids(p.answer))same(det(mat(g.split(';').map(r=>r.split(' ')))),Q(-2));says(p.answer,'= −2$');}
 {const {a,b,n}=P('dt-4').data;says(P('dt-4').answer,`= ${String(a*b).replace('-','−')}$`,`= ${2**n*a}$`,`\\f{1}{${a}}`,`= ${a*b*b}$`);}
 for(const k of [-3,-1,0,1,2,5])assert.equal(zero(det(mat([[1,2,1],[0,k,3],[2,4,k]]))),k===0||k===2);
 {const p=P('dt-6'),[a,b,c]=mat(p.data.triangle),sides=[minus(b,a),minus(c,a)];says(p.ask,tuple(a),tuple(b),tuple(c));says(p.answer,tuple(sides[0]),tuple(sides[1]),grid(T(sides)));same(det(T(sides)),Q(18));}
});
// The area to the right of a chi-square value: exact for 2 degrees of freedom, and from the normal curve for 1.
function upperNormal(z){let sum=0;const n=20000,top=12,h=(top-z)/n;for(let i=0;i<=n;i++)sum+=(i===0||i===n?1:i%2?4:2)*Math.exp(-((z+i*h)**2)/2);return sum*h/3/Math.sqrt(2*Math.PI);}
const chiP=(x,df)=>df===2?Math.exp(-x/2):2*upperNormal(Math.sqrt(x));
function chi(O){const rows=O.map(r=>r.reduce((a,b)=>a+b)),cols=O[0].map((_,j)=>O.reduce((s,r)=>s+r[j],0)),total=rows.reduce((a,b)=>a+b),E=rows.map(r=>cols.map(c=>r*c/total)),parts=O.map((r,i)=>r.map((o,j)=>(o-E[i][j])**2/E[i][j])),x=parts.flat().reduce((a,b)=>a+b),df=(rows.length-1)*(cols.length-1);return{rows,cols,total,E,parts,x,df,p:chiP(x,df)};}
const counts=t=>t.rows.slice(0,-1).map(r=>r.slice(1,-1).map(Number));
test('chi-square: every table, statistic and P-value',()=>{
 const C=topic('chi-square-tests'),t=C.tables,main=chi(counts(t.observed)),text=example('chi-square-tests');
 assert.deepEqual(counts(t.observed),C.data.table);
 for(const name of ['observed','library','clubs']){const c=chi(counts(t[name]));assert.deepEqual(t[name].rows.map(r=>Number(r.at(-1))),[...c.rows,c.total],name);assert.deepEqual(t[name].rows.at(-1).slice(1).map(Number),[...c.cols,c.total],name);}
 assert.deepEqual(t.expected.rows.map(r=>r.slice(1).map(Number)),main.E);assert.deepEqual(t.parts.rows.map(r=>r.slice(1)),main.parts.map(r=>r.map(v=>v.toFixed(3))));
 near(main.x,'8.81',2);near(main.p,'0.0122',4);says(text,'χ^2 = 8.81','0.0122');assert.equal(main.df,2);assert.equal(Math.max(...main.parts.flat()),main.parts[0][0]);
 {const p=problem('chi-square-tests','cs-2'),c=chi(counts(t.library));says(p.answer,'80, 48, 32','40, 24, 16',c.parts.flat().map(v=>v.toFixed(3)).join(' + ')+' = 2.725');assert.deepEqual(c.E,[[80,48,32],[40,24,16]]);near(c.x,'2.725',3);near(c.p,'0.256',3);says(p.ask,'0.256');}
 {const p=problem('chi-square-tests','cs-3'),{n,yes}=p.data,c=chi(yes.map((y,i)=>[y,n[i]-y])),pool=110/400,z=(.32-.23)/Math.sqrt(pool*(1-pool)*(1/200+1/200));near(c.x,'4.06',2);near(c.p,'0.044',3);near(z,'2.02',2);assert(Math.abs(z*z-c.x)<1e-9);assert(Math.abs(2*upperNormal(z)-c.p)<1e-9);says(p.answer,'= 4.06$','0.044','= 2.02$');}
 {const p=problem('chi-square-tests','cs-4'),c=chi(counts(t.clubs));assert.deepEqual(c.E.map(r=>r.map(v=>v.toFixed(1))),[['14.0','3.2','2.8'],['21.0','4.8','4.2']]);says(p.answer,'2.8','3.2, 4.8 and 4.2','6 and 9');assert.deepEqual([c.E[0][1]+c.E[0][2],c.E[1][1]+c.E[1][2]].map(Math.round),[6,9]);}
});
test('confidence intervals: every interval, margin and sample size',()=>{
 const C=topic('confidence-interval-for-a-proportion'),interval=({n,x,z})=>{const p=x/n,se=Math.sqrt(p*(1-p)/n);return{p,se,m:z*se,low:p-z*se,high:p+z*se};};
 for(const [level,z]of C.tables.critical.head.slice(1).map((h,i)=>[parseFloat(h)/100,Number(C.tables.critical.rows[0][i+1])]))assert(Math.abs(1-2*upperNormal(z)-level)<1e-4,level);
 {const i=interval(C.data),text=example('confidence-interval-for-a-proportion');near(i.se,'0.0314',4);near(i.m,'0.0615',4);says(text,`${C.data.x} support`,`sample of ${C.data.n}`,'0.0314','0.0615',`${i.low.toFixed(3)} to ${i.high.toFixed(3)}`);assert(i.low<.5&&i.high>.5);}
 {const p=C.practice[0],i=interval(p.data);near(i.se,'0.0447',4);near(i.m,'0.0736',4);says(p.answer,'0.0447','0.0736',`${i.low.toFixed(3)} to ${i.high.toFixed(3)}`);}
 {const p=C.practice[2],size=q=>(p.data.z/p.data.margin)**2*q*(1-q);near(size(.5),'1067.1',1);near(size(p.data.guess),'682.95',2);says(p.answer,'1068','683');}
 near(2.576/1.96,'1.31',2);near(60/400,'0.15',2);
 {const p=C.practice[5];near((p.data.low+p.data.high)/2,'0.46',2);near((p.data.high-p.data.low)/2,'0.04',2);says(p.answer,'0.46','0.04');}
});

test('the pages are up to date, and their titles, descriptions and links are right',()=>{
 assert.equal(all.length,6);const ids=new Set();
 for(const {id,topic,file}of all){
  const html=fs.readFileSync(file,'utf8'),{nav,main}=topics.build(id,topic),meta=SEO.resolve(`/handouts/${id}/${topic.id}/`);
  assert(html.includes(main)&&html.includes(nav),topic.id+' is out of date. Run node scripts/build-topics.cjs');
  assert.equal(meta.title,topic.title+' · Quidence');assert.equal(meta.description,topic.description);assert(meta.sitemap&&!meta.noindex);assert(meta.title.length<=70&&meta.description.length<=170,topic.id);
  assert.equal((html.match(/<h1>/g)||[]).length,1);assert.doesNotMatch(html,/handouts\/style\.css|"\.\.\/style\.css/);
  assert(html.includes(`page ${handouts.load(id).handouts.find(h=>h.number===topic.handout).lessons.find(l=>l[0]===topic.lesson)[1]}`));
  // Every link on the page goes to a published file.
  for(const href of [...html.matchAll(/(?:href|src)="(\.\.?\/[^"#?]*)/g)].map(m=>m[1])){const target=path.join(path.dirname(file),href);assert(fs.existsSync(href.endsWith('/')?path.join(target,'index.html'):target),topic.id+' '+href);}
  for(const other of all)if(other.topic!==topic)assert(main.includes(`${other.topic.id}/"`),topic.id+' links to '+other.topic.id);
  // The handout page of the subject links here.
  assert(fs.readFileSync(path.join(root,'handouts',id,'index.html'),'utf8').includes(`href="${topic.id}/"`),topic.id);
  assert(topic.practice.length>=5);for(const p of topic.practice){assert(!ids.has(p.id));ids.add(p.id);assert(html.includes(`id="${p.id}"`));}
  // No mark is left over, and a negative number has a minus sign, not a hyphen.
  const words=topics.plain(main);assert.doesNotMatch(words,/[$\\\u0001\u0002]|\*\*|(?:^|[\s(,=])-\d/,topic.id);
 }
});
test('mathematics keeps its written form for copying, search and screen readers',()=>{
 const read=s=>topics.plain(topics.math(s));
 assert.equal(read('\\f{*x* · *v*}{9}'),'(x · v)/9');assert.equal(read('\\f{−1}{3}'),'−1/3');assert.equal(read('\\r{a + b}'),'√(a + b)');assert.equal(read('A^{−1}'),'A−1');
 assert(topics.math('\\m{1 -2;3 4}').includes('aria-label="matrix with rows 1, −2; 3, 4"'));assert(topics.math('\\d{1 2;3 4}').includes('aria-label="determinant with rows 1, 2; 3, 4"'));
 assert(topics.math('\\m{5;-1}').includes('aria-label="column vector 5, −1"'));assert.throws(()=>topics.math('\\m{1 2;3}'),/Uneven/);assert.throws(()=>topics.math('\\z'),/Unknown mark/);assert.throws(()=>topics.math('\\f{1{2}'),/Unclosed|Expected/);
 assert.equal(topics.plain(topics.text('Here $x_1 = 2$, and **so on** & more.')),'Here x1 = 2, and so on & more.');
});
