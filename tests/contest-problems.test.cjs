'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const K=require('../courses/contest-problems/core.js'),{BANKS,FIGURES}=require('../courses/contest-problems/bank.js'),Policy=require('../assets/sync-policy.js');
const BANK=BANKS.thinking,ORDER=BANK.units.flatMap(u=>u.problems);
const GEO=BANKS.geometry,GEO_ORDER=GEO.units.flatMap(u=>u.problems),GS=require('./contest-geometry.solve.cjs');
const REM=BANKS.remainders,REM_ORDER=REM.units.flatMap(u=>u.problems),RS=require('./contest-remainders.solve.cjs');
// The algebra bank also holds problems of kind 'unseen': they stand in no unit and come after the others.
const ALG=BANKS.algebra,AS=require('./contest-algebra.solve.cjs'),all=bank=>[...bank.units.flatMap(u=>u.problems),...K.unseenIds(bank)],ALG_ORDER=all(ALG);
// The engine is tested on a stand-in bank of arithmetic problems, so its tests do not depend on the real problems.
const FIX=require('./fixtures/contest-bank.js'),FB=FIX.BANKS.thinking;

// Exact fractions with BigInt, so no answer is checked with floating point.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d)||1n;return{n:n/g,d:d/g};}
const eq=(a,b)=>a.n===b.n&&a.d===b.d,show=a=>a.d===1n?String(a.n):a.n+'/'+a.d;
// A choice as printed: "575/1296", "−15", "7.5", "1331".
function parse(text){
 const t=text.replace('−','-');if(/^-?\d+\/\d+$/.test(t)){const[a,b]=t.split('/');return F(a,b);}
 if(/^-?\d+\.\d+$/.test(t)){const[a,b]=t.replace('-','').split('.'),s=t.startsWith('-')?-1n:1n;return F(s*BigInt(a+b),10n**BigInt(b.length));}
 if(/^-?\d+$/.test(t))return F(t);throw Error('Unreadable choice '+text);
}
function* product(n,k){const a=Array(k).fill(0);while(true){yield a.slice();let i=k-1;while(i>=0&&++a[i]===n){a[i]=0;i--;}if(i<0)return;}}
function* combinations(list,k,start=0,pick=[]){if(pick.length===k){yield pick.slice();return;}for(let i=start;i<list.length;i++){pick.push(list[i]);yield*combinations(list,k,i+1,pick);pick.pop();}}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);

// Each problem recomputed from its own statement, by trying every case where that is possible. A solver returns an
// exact fraction, or for a "which of these" problem a test that a choice must pass.
function* permutations(a,k=0){if(k===a.length){yield a.slice();return;}for(let i=k;i<a.length;i++){[a[k],a[i]]=[a[i],a[k]];yield*permutations(a,k+1);[a[k],a[i]]=[a[i],a[k]];}}
const digits=n=>String(n).split('').map(Number),sum=a=>a.reduce((s,x)=>s+x,0),bits=m=>{let c=0;while(m){c+=m&1;m>>=1;}return c;};
// Exact Gaussian elimination for expected times and winning chances: rows of [coefficients..., constant] as fractions.
const fx={add:(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),sub:(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),mul:(a,b)=>F(a.n*b.n,a.d*b.d),div:(a,b)=>F(a.n*b.d,a.d*b.n)};
function linear(rows){const m=rows.map(r=>r.map(x=>typeof x==='object'?x:F(x))),n=m.length;
 for(let c=0;c<n;c++){const r=m.findIndex((row,i)=>i>=c&&row[c].n!==0n);[m[c],m[r]]=[m[r],m[c]];
  for(let i=0;i<n;i++)if(i!==c&&m[i][c].n!==0n){const k=fx.div(m[i][c],m[c][c]);m[i]=m[i].map((x,j)=>fx.sub(x,fx.mul(k,m[c][j])));}}
 return m.map((row,i)=>fx.div(row[n],row[i]));}
// From each state, a list of [chance, next state]; an absorbing state has a fixed value. Returns the value of every state:
// value = step + sum of chance × value of the next state.
function chain(states,moves,fixed,step){const idx=new Map(states.map((s,i)=>[s,i]));
 const rows=states.map(s=>{const row=states.map(()=>F(0));row.push(F(step));row[idx.get(s)]=F(1);
  for(const[pr,t]of moves(s)){if(idx.has(t))row[idx.get(t)]=fx.sub(row[idx.get(t)],pr);else row[states.length]=fx.add(row[states.length],fx.mul(pr,F(fixed(t))));}return row;});
 return linear(rows);}
const SOLVE={
 t01(){let n=0;for(let c=0;c<1000;c++)if(sum(digits(c))>=14)n++;return F(n,1000);},
 t02(){let win=0,all=0;for(const[a,b,c,d]of product(6,4)){all++;if(a+b>c+d)win++;}return F(win,all);},
 t03(){let n=0;for(let m=0;m<128;m++){let s=0;for(let i=0;i<7;i++)if(m>>i&1)s+=i+1;if(s>14)n++;}return F(n,128);},
 t04(){let n=0;for(let m=0;m<512;m++)if([0,1,2].some(r=>(m>>3*r&7)===7))n++;return F(n,512);},
 t05(){let n=0;for(let pin=0;pin<10000;pin++){const d=String(pin).padStart(4,'0');if(d[0]===d[1]||d[1]===d[2]||d[2]===d[3])n++;}return F(n);},
 t06(){const g=(a,b)=>b?g(b,a%b):a;return F(range(1,600).filter(n=>g(n,30)===1).length);},
 t07(){// The grand total by rows equals the grand total by columns; check that such a table exists with whole numbers.
  const rows=[20,25,30],cols=[10,15,22],last=sum(rows)-sum(cols);const t=rows.map(()=>[0,0,0,0]),c=[...cols,last],r=[...rows];
  for(let i=0;i<3;i++)for(let j=0;j<4;j++){const x=Math.min(r[i],c[j]);t[i][j]=x;r[i]-=x;c[j]-=x;}assert.ok(r.every(x=>x===0)&&c.every(x=>x===0));return F(last);},
 t08(){let s=0;const h=range(1,20);for(const a of h)s+=h.filter(b=>b>a).length;return F(s);},
 t09(){const ava=new Set();for(const d of product(6,6)){const roll=d.map(x=>x+1),said=roll.map((x,i)=>sum(roll)-x);if(sum(said)===120&&said[0]===19)ava.add(roll[0]);}assert.equal(ava.size,1);return F([...ava][0]);},
 t10(){let at=new Set(['1,1']);for(let k=0;k<7;k++){const next=new Set();for(const s of at){const[r,c]=s.split(',').map(Number);for(const[dr,dc]of[[1,0],[-1,0],[0,1],[0,-1]]){const R=r+dr,C=c+dc;if(R>=1&&R<=6&&C>=1&&C<=6)next.add(R+','+C);}}at=next;}return F(at.size);},
 t11(){let at=new Set(['1 2 3 4 5 6']);for(let k=0;k<9;k++){const next=new Set();for(const s of at){const a=s.split(' ');for(let i=0;i<5;i++){const b=a.slice();[b[i],b[i+1]]=[b[i+1],b[i]];next.add(b.join(' '));}}at=next;}return c=>at.has(c);},
 t12(){const ends=new Set();for(const j of product(2,11))ends.add(sum(j.map(x=>x?5:3))%12);return F(ends.size);},
 t13(){let peaks=0,all=0;for(const p of permutations(range(1,10))){all++;for(let i=0;i<10;i++)if((i===0||p[i]>p[i-1])&&(i===9||p[i]>p[i+1]))peaks++;}return F(peaks,all);},
 t14(){let shared=0,pairs=0;const dishes=range(0,11);const theo=[...combinations(dishes,5)].map(c=>c.reduce((m,x)=>m|1<<x,0));
  for(const h of combinations(dishes,4)){const hm=h.reduce((m,x)=>m|1<<x,0);for(const tm of theo){pairs++;shared+=bits(hm&tm);}}return F(shared,pairs);},
 t15(){let prizes=0,all=0;for(const p of permutations(range(0,5))){all++;for(let i=0;i<6;i++)if(p[i]===i)prizes++;else if(i<p[i]&&p[p[i]]===i)prizes++;}return F(prizes,all);},
 t16(){const q=F(1,4),h=F(1,2);return chain([0,1],s=>s===0?[[h,1],[q,0],[q,0]]:[[h,2],[q,1],[q,0]],()=>0,1)[0];},
 t17(){const w=F(2,3),l=F(1,3);return chain([1,2,3],k=>[[w,k+1],[l,k-1]],t=>t===4?1:0,0)[0];},
 t18(){let hit=0,all=0;for(const f of product(2,6)){all++;let at=0,seen=false;for(const x of f){at+=x?2:1;if(at===6)seen=true;}if(seen)hit++;}return F(hit,all);},
 t19(){let n=0;for(let brought=0;brought<32;brought++)for(let read=0;read<32;read++)if((read&brought)===read)n++;return F(n);},
 t20(){let n=0;for(const j of product(2,6)){let at=0,top=0;for(const x of j){at+=x?1:-1;top=Math.max(top,at);}if(at===0&&top>=2)n++;}return F(n);},
 t21(){let n=0;for(let a=0;a<=12;a++)for(let b=0;a+b<=12;b++)if(a>b)n++;return F(n);},
 t22(){let n=0;const stretch=s=>[s,(s+1)%12,(s+2)%12];for(let a=0;a<12;a++)for(let b=0;b<12;b++)if(stretch(a).some(x=>stretch(b).includes(x)))n++;return F(n,144);},
 t23(){let n=0,all=0;for(const p of permutations(range(1,6))){all++;if([0,1,2].every(i=>p[i]+p[i+3]===7))n++;}return F(n,all);},
 t24(){// Corners are 3-bit numbers; an edge joins two corners that differ in one bit.
  const edges=[];for(let a=0;a<8;a++)for(const b of[1,2,4])if(a<(a^b))edges.push([a,a^b]);let n=0,all=0;
  for(const p of permutations(range(1,8))){all++;if(edges.every(([a,b])=>(p[a]+p[b])%2===1))n++;}return F(n,all);}
};
// A choice as printed and as compared: a fraction for numeric choices, the text itself otherwise.
const key=c=>{try{return show(parse(c));}catch{return'text:'+c;}};

test('every answer is recomputed and exactly one choice matches it',()=>{
 assert.deepEqual(Object.keys(SOLVE).sort(),[...ORDER].sort());
 for(const id of ORDER){
  const p=BANK.problems[id],value=SOLVE[id](),ok=typeof value==='function'?value:c=>eq(parse(c),value);
  const matches=p.choices.map((c,i)=>ok(c)?K.LETTERS[i]:null).filter(Boolean);
  assert.deepEqual(matches,[p.answer],`${id}: computed ${typeof value==='function'?'a test':show(value)}, choices ${p.choices.join(', ')}`);
  assert.equal(new Set(p.choices.map(key)).size,5,id+' has five different choices');
 }
});

test('every geometry answer is recomputed with coordinates and exactly one choice matches it',()=>{
 assert.deepEqual(Object.keys(GS.SOLVE).sort(),[...GEO_ORDER].sort());
 for(const id of GEO_ORDER){
  const p=GEO.problems[id],v=GS.SOLVE[id]();assert.ok(Number.isFinite(v)||v===Infinity,id+' computed '+v);
  const matches=p.choices.map((c,i)=>GS.same(GS.value(c),v)?K.LETTERS[i]:null).filter(Boolean);
  assert.deepEqual(matches,[p.answer],`${id}: computed ${v}, choices ${p.choices.join(', ')}`);
  // Five different values, not only five different texts, and none within a hair of another.
  const vals=p.choices.map(GS.value);for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)assert.ok(!GS.same(vals[i],vals[j])&&Math.abs(vals[i]-vals[j])>0.05,`${id}: ${p.choices[i]} and ${p.choices[j]} are too close`);
 }
});

test('every remainder answer is recomputed with exact whole numbers and exactly one choice matches it',()=>{
 assert.deepEqual(Object.keys(RS.SOLVE).sort(),[...REM_ORDER].sort());
 for(const id of REM_ORDER){
  const p=REM.problems[id],v=RS.SOLVE[id](),ok=typeof v==='function'?v:c=>c===String(v);
  assert.deepEqual(p.choices.map((c,i)=>ok(c)?K.LETTERS[i]:null).filter(Boolean),[p.answer],`${id}: computed ${typeof v==='function'?'a test':v}, choices ${p.choices.join(', ')}`);
  assert.equal(new Set(p.choices).size,5,id+' has five different choices');
 }
 // The towers are the only numbers that are never written out. Where a tower is small enough to write out, the same
 // function gives the remainder of the number itself, by every divisor up to 120.
 const full=t=>t.slice(0,-1).reduceRight((e,b)=>BigInt(b)**e,BigInt(t.at(-1)));
 for(const t of[[2,3,4],[3,2,5],[7,2,5],[2,2,2,2],[6,5,2],[10,2,3],[12,3,3]]){const n=full(t);for(let m=2;m<=120;m++)assert.equal(RS.tower(t,m),Number(n%BigInt(m)),t.join('^')+' by '+m);}
});

test('every algebra answer is recomputed and exactly one choice matches it',()=>{
 assert.deepEqual(Object.keys(AS.SOLVE).sort(),[...ALG_ORDER].sort());
 // A choice as a number: 22½, 87½%, $26, −5, Day 10, 6√2, 2 hours 24 minutes.
 const value=c=>{const t=c.replace('−','-').replace(/^\$|^Day |%$/g,'');let m;
  if((m=t.match(/^(-?\d+(?:\.\d+)?)(½)?$/)))return Number(m[1])+(m[2]?.5:0);if((m=t.match(/^(\d+)√(\d+)$/)))return m[1]*Math.sqrt(m[2]);
  if((m=t.match(/^(\d+) hours(?: (\d+) minutes)?$/)))return m[1]*60+Number(m[2]||0);throw Error('Unreadable choice '+c);};
 for(const id of ALG_ORDER){
  const p=ALG.problems[id],v=AS.SOLVE[id](),ok=typeof v==='function'?v:c=>c===v;
  assert.deepEqual(p.choices.map((c,i)=>ok(c)?K.LETTERS[i]:null).filter(Boolean),[p.answer],`${id}: computed ${typeof v==='function'?'a test':v}, choices ${p.choices.join(', ')}`);
  // Five different values, printed from the smallest to the largest.
  const vals=p.choices.map(value);for(let i=1;i<5;i++)assert.ok(vals[i]-vals[i-1]>.05,`${id}: ${p.choices[i-1]} and ${p.choices[i]}`);
 }
 // The exact elimination that some solvers use refuses facts that contradict each other or leave the answer open.
 assert.throws(()=>AS.fixed([[1,1,5],[2,2,11]],[1,1]),/contradict/);assert.throws(()=>AS.fixed([[1,1,5]],[1,0]),/open/);
});

// The rights review of 2026-12-03 (review/source-decisions/2026-12-03-contest-problems.json) kept only problems that
// borrow a method and ask a different question, and the new problems were screened before they were added
// (review/source-decisions/2026-12-03-contest-new-problems.json). A problem whose definition changes needs a new entry.
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().filter(k=>k!=='provenance').map(k=>[k,stable(v[k])])):v;
const fingerprint=task=>createHash('sha256').update(JSON.stringify(stable(task))).digest('hex');
const record=name=>JSON.parse(fs.readFileSync(path.join(__dirname,'../review/source-decisions/'+name),'utf8'));
const REVIEW=record('2026-12-03-contest-problems.json'),SCREEN=record('2026-12-03-contest-new-problems.json'),GEO_SCREEN=record('2026-12-03-contest-geometry-problems.json'),REM_SCREEN=record('2027-01-01-contest-remainder-problems.json'),ALG_SCREEN=record('2027-01-01-contest-algebra-problems.json');
// Every entry that lets a current problem into a bank: for the thinking problems, the kept problems of the review and
// the screened new ones; for the geometry, the remainder and the algebra problems, the screened ones.
const CLEARED=[...REVIEW.items.filter(x=>x.outcome==='kept').map(x=>({...x.current,credited:true})),...SCREEN.items.filter(x=>x.outcome==='kept').map(x=>({...x,credited:false}))];
const screened=rec=>rec.items.filter(x=>x.outcome==='kept').map(x=>({...x,credited:false})),GEO_CLEARED=screened(GEO_SCREEN),REM_CLEARED=screened(REM_SCREEN),ALG_CLEARED=screened(ALG_SCREEN);

// The checks every real bank must pass: numbering, units, the parts of a problem, a trap that names wrong choices
// as they are printed, the record that let each problem in, letter balance and contest pace.
function checkBank(bank,cleared,trapAgrees){
 const order=all(bank),inUnits=bank.units.flatMap(u=>u.problems);
 assert.ok(order.length>=1);assert.deepEqual(order.map(id=>bank.problems[id].n),range(1,order.length));
 assert.deepEqual(Object.keys(bank.problems).sort(),[...order].sort());
 for(const id of order){const p=bank.problems[id];
  assert.equal(p.id,id);assert.equal(p.unit,p.kind==='unseen'?bank.units.find(u=>u.id===p.unit)?.id:bank.units.find(u=>u.problems.includes(id)).id);
  assert.equal(p.choices.length,5);assert.ok(K.LETTERS.includes(p.answer));
  assert.ok(typeof p.title==='string'&&p.title.length>=5,id+' title');
  for(const f of['text','trap','takeaway'])assert.ok(typeof p[f]==='string'&&p[f].length>10,id+' '+f);
  assert.ok(p.steps.length>=2&&p.steps.every(s=>Array.isArray(s)&&s.length===2&&s.every(x=>typeof x==='string'&&x)),id+' steps');
  assert.ok(p.kind==='unseen'?!inUnits.includes(id):['example','practice'].includes(p.kind),id+' kind');
  // A hint would never be shown for a problem that stands only in a timed set.
  if(p.kind==='practice')assert.ok(typeof p.hint==='string'&&p.hint.length>10,id+' hint');else assert.equal(p.hint,undefined,id);
  // A credit names the contest problem whose method a problem borrows; only a borrowed method is allowed.
  if(p.idea){assert.match(p.idea.source,/^20(1[6-9]|2[0-3]) (Fall )?AMC 10[AB] Problem \d+$/);
   assert.equal(p.idea.how,'idea',id+': only a borrowed method is allowed; a problem adapted from a contest problem was withdrawn by the rights review');
   assert.equal(p.idea.page,p.idea.source.replace(/ Problem (\d+)$/,'_Problems/Problem_$1').replaceAll(' ','_'));}
  if(p.figure)assert.ok(FIGURES[p.figure],id+' figure');
  // The trap names a wrong choice by its value and letter; check that they agree.
  const named=[...p.trap.matchAll(/\(([A-E])\)/g)];
  for(const m of named){const L=m[1];assert.notEqual(L,p.answer,id+': the trap names the right answer');assert.ok(trapAgrees(p,m,p.choices[K.LETTERS.indexOf(L)]),id+' trap '+L);}
  // Every problem in the bank matches, by fingerprint, a problem the rights review kept or the screening let in. A
  // credited problem comes from the review, an uncredited one from a screening of new problems. The entry names the
  // bank version it was written for: the current one, or an earlier one in which the problem was exactly the same, so
  // an entry stays as written when only other problems change.
  const kept=cleared.filter(x=>x.taskId===id);
  assert.equal(kept.length,1,id+' is in no record, or in two');assert.equal(kept[0].fingerprint,fingerprint(p),id+' changed since it was reviewed');
  const recorded=K.problem(bank,kept[0].bankVersion,id);assert.ok(recorded&&fingerprint(recorded)===kept[0].fingerprint,id+': the entry names '+kept[0].bankVersion+', in which this problem is missing or different');
  assert.equal(kept[0].credited,Boolean(p.idea),id+': a credit and the record that let it in must agree');
 }
 // No letter is the answer much more often than another, so a pattern in the key gives nothing away.
 for(const list of[inUnits,order]){const counts=K.LETTERS.map(L=>list.filter(id=>bank.problems[id].answer===L).length);assert.ok(Math.max(...counts)-Math.min(...counts)<=1,bank.id+' '+counts.join(' '));}
 // A set holds practice problems, or only problems that stand nowhere else; each of those is in exactly one set.
 for(const s of bank.sets){assert.ok(s.problems.every(id=>bank.problems[id]?.kind===(s.unseen?'unseen':'practice')),s.id);assert.equal(new Set(s.problems).size,s.problems.length);assert.ok(s.minutes>0);}
 // Contest pace is 75 minutes for 25 problems, 3 minutes each; the contest-pace set must keep it.
 assert.deepEqual(bank.sets.filter(s=>s.unseen).flatMap(s=>s.problems).sort(),K.unseenIds(bank).sort());
 const pace=bank.sets.find(s=>s.id==='pace');assert.equal(pace.minutes,pace.problems.length*3);
 assert.equal(cleared.length,order.length,bank.id+': every entry that lets a problem in points at a problem in the bank');
}

test('the bank is complete and consistent',()=>{
 for(const bank of[BANK,GEO,REM,ALG,FB])for(const u of bank.units){
  assert.ok(bank.tiers.some(t=>t.id===u.tier));assert.equal(u.think.length,3);
  // A worked example, if a unit has one, comes first; everything after it is practice.
  const rest=bank.problems[u.problems[0]].kind==='example'?u.problems.slice(1):u.problems;assert.ok(rest.every(id=>bank.problems[id].kind==='practice'),u.id);
 }
 for(const s of FB.sets){assert.ok(s.problems.every(id=>FB.problems[id]?.kind==='practice'),s.id);assert.equal(new Set(s.problems).size,s.problems.length);assert.ok(s.minutes>0);}
 // In the thinking bank a trap may print a value in another form than its choice (7.5 for 15/2), or name a choice that
 // is not a number as "Choice (C)".
 checkBank(BANK,CLEARED,(p,m)=>{const head=p.trap.slice(0,m.index);if(head.endsWith('Choice '))return true;const before=head.match(/([0-9−./]+) $/);return!!before&&show(parse(before[1]))===key(p.choices[K.LETTERS.indexOf(m[1])]);});
 // In the other banks a trap prints its choice exactly as the choice is printed: "2 + √73 (D)", "Infinitely many (E)".
 const printed=(p,m,choice)=>p.trap.slice(0,m.index).endsWith(choice+' ');
 checkBank(GEO,GEO_CLEARED,printed);checkBank(REM,REM_CLEARED,printed);checkBank(ALG,ALG_CLEARED,printed);
 // One new problem for each algebra method, and the set that holds them does not go through the methods in order.
 const fresh=ALG.sets.find(s=>s.unseen);assert.deepEqual(K.unseenIds(ALG).map(id=>ALG.problems[id].unit),ALG.units.map(u=>u.id));
 assert.equal(fresh.minutes,fresh.problems.length*3);assert.notDeepEqual(fresh.problems,K.unseenIds(ALG));
 // The page finds a problem's bank from its id, so no id is in two banks; every geometry problem has a figure.
 const ids=[...ORDER,...GEO_ORDER,...REM_ORDER,...ALG_ORDER];assert.equal(new Set(ids).size,ids.length);
 for(const id of GEO_ORDER)assert.ok(GEO.problems[id].figure,id+' has a figure');
 assert.equal(new Set(GEO_ORDER.map(id=>GEO.problems[id].figure)).size,GEO_ORDER.length,'one figure per geometry problem');
 for(const[name,fn]of Object.entries({...FIGURES,...FIX.FIGURES})){const svg=fn();assert.match(svg,/^<svg [^>]*role="img" aria-label="[^"]+" data-fit-labels>/,name);assert.doesNotMatch(svg,/NaN|undefined/,name);}
});

test('the rights review is recorded for every problem it looked at',()=>{
 assert.equal(REVIEW.status,'preliminary-not-cleared');assert.equal(REVIEW.items.length,25);
 assert.deepEqual(REVIEW.items.map(x=>x.reviewed.taskId),range(1,25).map(n=>'t'+String(n).padStart(2,'0')));
 for(const x of REVIEW.items){
  assert.ok(['kept','withdrawn'].includes(x.outcome),x.reviewed.taskId);assert.equal(x.reviewed.bankVersion,'contest-thinking-1');assert.match(x.reviewed.fingerprint,/^[0-9a-f]{64}$/);
  if(x.current)assert.ok(x.current.changesAfterReview.includes(x.current.bankVersion),x.reviewed.taskId+': say how the problem changed up to the version the entry names');
  assert.ok(x.reasons.length>=1&&x.reasons.every(r=>typeof r==='string'&&r.length>20),x.reviewed.taskId+' reasons');
  assert.equal(x.outcome==='kept',Boolean(x.current),x.reviewed.taskId+': only kept problems point at the current bank');
 }
 // A withdrawn problem does not come back under another id: no current problem has a withdrawn fingerprint or title.
 const withdrawn=REVIEW.items.filter(x=>x.outcome==='withdrawn');
 for(const p of[BANK,GEO,REM,ALG].flatMap(b=>Object.values(b.problems)))assert.ok(!withdrawn.some(x=>x.reviewed.title===p.title||x.reviewed.fingerprint===fingerprint(p)),p.id);
});

test('each new problem was screened before it was added, and the replaced drafts are recorded',()=>{
 for(const[screen,bank]of[[SCREEN,BANK],[GEO_SCREEN,GEO],[REM_SCREEN,REM],[ALG_SCREEN,ALG]]){
  const order=all(bank);
  assert.equal(screen.status,'preliminary-not-cleared');assert.equal(screen.humanReviewer,null);
  assert.deepEqual(screen.items.map(x=>x.taskId),order.filter(id=>!bank.problems[id].idea));
  for(const x of screen.items){
   assert.equal(x.outcome,'kept');assert.equal(x.title,bank.problems[x.taskId].title);assert.equal(x.unit,bank.problems[x.taskId].unit);
   assert.ok(x.queries.length>=2&&x.queries.every(q=>typeof q==='string'&&q.length>10),x.taskId+' queries');
   assert.ok(x.nearest.found.length>20&&x.nearest.differs.length>5,x.taskId+' nearest');assert.ok(x.reasons.length>=1,x.taskId+' reasons');
  }
  // Drafts that kept a found problem's setup and question were replaced, not added.
  assert.ok(screen.replaced.length>=1);
  for(const r of screen.replaced){assert.ok(['W1','W2','W3','standard'].includes(r.criterion),r.draft);for(const f of['draft','nearest','reason'])assert.ok(r[f].length>10,f+' '+r.draft);}
 }
 // The geometry screening could not search figures; the record has to say so.
 assert.ok(GEO_SCREEN.limits.some(x=>/figure/i.test(x)),'the geometry record names the limit on figures');
});

// A power whose exponent is a power itself has no Unicode form, so it is written 2^(3^n) and the page draws it raised
// twice (power() in app.js). The page reads only these forms: a whole number or one letter, then ^ and a bracket with a
// second power or a square in it. Any other power is written with superscripts.
test('a power with a power in its exponent is written in the one form that the page draws',()=>{
 const texts=[],walk=v=>{if(typeof v==='string')texts.push(v);else if(v&&typeof v==='object')Object.values(v).forEach(walk);};
 let drawn=0;
 for(const bank of Object.values(BANKS)){texts.length=0;walk([bank.tiers,bank.units,bank.problems,bank.sets]);
  for(const t of texts)assert.ok(!t.replace(/(?<![\w)])(\d+|[a-z])\^\((?:(?:\d+|[a-z])\^(?:\d+|[a-z])|(?:\d+|[a-z])²)\)/g,()=>{drawn++;return'';}).includes('^'),bank.id+': '+t);
  // A problem's title and the names of units and sets also stand in the problem list and in menus, as plain text.
  for(const t of[...Object.values(bank.problems),...bank.units,...bank.sets])assert.ok(!t.title.includes('^'),t.title);}
 assert.ok(drawn>=13,'towers found: '+drawn);
});

test('scoring and the 1/4 rule',()=>{
 assert.deepEqual(K.SURE.map(s=>K.expected(s.value)),[1.2,1.5,2,3,4.5,5.7]);
 assert.deepEqual(K.SURE.map(s=>K.decision(s.value)),['blank','either','answer','answer','answer','answer']);
 assert.equal(K.verdict('A',false,'A'),'right');assert.equal(K.verdict('B',false,'A'),'wrong');assert.equal(K.verdict('A',true,'A'),'blank');assert.equal(K.verdict(null,false,'A'),'blank');
 assert.deepEqual(K.response({choice:null}),{choice:null,sure:null,blank:true});
 assert.equal(K.response({choice:'F',sure:50}),null);assert.equal(K.response({choice:'A'}),null);assert.equal(K.response({choice:'A',sure:40}),null);
 assert.deepEqual(K.response({choice:'C',sure:50,blank:true}),{choice:'C',sure:50,blank:true});
 assert.equal(Policy.KEYS.quidence_contest_problems_v1.schema,K.SCHEMA);
});

test('the real banks work with the engine',()=>{
 const rec=K.fresh(),PRACTICE=ORDER.filter(id=>BANK.problems[id].kind==='practice');
 for(const bank of[BANK,GEO,REM,ALG]){const order=bank.units.flatMap(u=>u.problems),practice=order.filter(id=>bank.problems[id].kind==='practice'),examples=order.filter(id=>bank.problems[id].kind==='example');
  assert.deepEqual(examples,bank.units.map(u=>u.problems[0]),bank.id+': every unit opens with a worked example');
  for(const id of practice){const p=bank.problems[id];assert.equal(K.practise(rec,bank,id,{choice:p.answer,sure:95}).verdict,'right');}
  for(const id of examples)assert.ok(K.example(rec,bank,id,{shown:bank.problems[id].steps.length}),id);
  for(const s of bank.sets){const run=K.startSet(rec,bank,s.id,'2026-12-03T10:00:00.000Z');assert.equal(run.limit,s.minutes*60);
   K.answerSet(run,s.problems[0],{choice:bank.problems[s.problems[0]].answer,sure:75});K.finishSet(run,'2026-12-03T10:03:00.000Z');
   const r=K.setReport(bank,run);assert.equal(r.max,6*s.problems.length);assert.equal(r.points,6+1.5*(s.problems.length-1));}}
 const saved=JSON.parse(JSON.stringify(rec));assert.deepEqual(K.hydrate(saved,BANKS),saved);
 // All banks are kept in one record and exported together; a geometry answer filed under the thinking bank is refused.
 const md=K.markdown(rec,BANKS);assert.match(md,/\n## Thinking problems\n/);assert.match(md,/\n## Geometry problems\n/);assert.match(md,/\n## Remainder problems\n/);assert.match(md,/\n## Algebra problems\n/);
 const moved=JSON.parse(JSON.stringify(rec));moved.banks.thinking.practice.g02=moved.banks.geometry.practice.g02;assert.equal(K.hydrate(moved,BANKS),null);
 // A record from a version that was only on a preview is refused (and the page leaves it in storage), not read with
 // other problems.
 for(const v of['contest-thinking-1','contest-thinking-2']){const old=JSON.parse(JSON.stringify(rec));old.banks.thinking.practice[PRACTICE[0]][0].version=v;assert.equal(K.hydrate(old,BANKS),null,v);}
});

// The last algebra set holds problems that are in no unit. The engine lets a learner answer them only there, and the
// report puts the learner's first tries on the same method, from before the set, next to the result.
test('new problems are met only in their set, and its report names the methods afterwards',()=>{
 const rec=K.fresh(),set=ALG.sets.find(s=>s.unseen),right=id=>({choice:ALG.problems[id].answer,sure:75}),wrong=id=>({choice:K.LETTERS.find(L=>L!==ALG.problems[id].answer),sure:50});
 for(const id of K.unseenIds(ALG)){assert.equal(K.practise(rec,ALG,id,right(id)),null);assert.equal(K.example(rec,ALG,id,{shown:1}),null);}
 const at=m=>`2027-01-02T10:${String(m).padStart(2,'0')}:00.000Z`;
 const practise=(id,answer,m)=>{K.practise(rec,ALG,id,answer).at=at(m);};
 // Before the set: one method right twice, one right and wrong, and a second try that does not count.
 practise('a08',right('a08'),0);practise('a09',right('a09'),1);practise('a11',wrong('a11'),2);practise('a11',right('a11'),3);practise('a12',right('a12'),4);
 const run=K.startSet(rec,ALG,set.id,at(10));assert.deepEqual(run.problems,set.problems);
 K.answerSet(run,'a27',wrong('a27'));K.answerSet(run,'a28',right('a28'));K.finishSet(run,at(30));
 // Practice after the start of the set is not "before the set".
 practise('a14',right('a14'),31);
 const rows=K.unseenReport(rec,ALG,run),row=id=>rows.find(x=>x.id===id);
 assert.deepEqual(rows.map(x=>x.id),set.problems);assert.deepEqual([...new Set(rows.map(x=>x.method))].length,8);
 assert.deepEqual([row('a27').verdict,row('a27').right,row('a27').tried,row('a27').example],['wrong',2,2,'a07']);
 assert.deepEqual([row('a28').verdict,K.triedText(row('a28'))],['right','1 of 2 right']);
 assert.deepEqual([row('a29').verdict,K.triedText(row('a29'))],['blank','no saved answers']);
 assert.match(K.markdown(rec,BANKS),/the method was not named[\s\S]*- Ask what happens in one hour: 2 of 2 right in practice; wrong here \(problem 27\)/);
 // No other set has this part, and taking the set again marks the problems as met.
 const other=K.startSet(rec,ALG,'tier-c',at(40));K.finishSet(other,at(41));assert.equal(K.unseenReport(rec,ALG,other),null);
 const again=K.startSet(rec,ALG,set.id,at(50));assert.deepEqual(K.seenBefore(rec,ALG,again),Object.fromEntries(set.problems.map(id=>[id,'set'])));
 const saved=JSON.parse(JSON.stringify(rec));assert.deepEqual(K.hydrate(saved,BANKS),saved);
});

// contest-thinking-3 was published on 2026-12-03. contest-thinking-4 changes one sentence in the third step of problem
// 2, so that its fraction (c/36)² is drawn; the rights review entry for the problem says so. Work saved with version 3
// reopens with that version's wording, and since the statement and choices are the same, practice on it still counts
// as met before a set of version 4.
test('work saved with contest-thinking-3 reopens with its own wording',()=>{
 const V3='contest-thinking-3',H=BANK.history[V3],OLD='Both players get total s with chance (count/36)².',NEW='If total s comes up c times, both players get it with chance (c/36)².';
 assert.equal(BANK.version,'contest-thinking-4');assert.deepEqual(K.versions(BANK),['contest-thinking-4',V3]);
 // Only that sentence differs; the other 23 problems and the timed sets are the same objects.
 const old=H.problems.t02,now=BANK.problems.t02;
 assert.ok(old.steps[2][1].includes(OLD)&&!now.steps[2][1].includes(OLD)&&now.steps[2][1].includes(NEW));
 assert.deepEqual({...old,steps:[...old.steps.slice(0,2),[old.steps[2][0],old.steps[2][1].replace(OLD,NEW)],...old.steps.slice(3)]},now);
 for(const id of Object.keys(BANK.problems))if(id!=='t02')assert.equal(H.problems[id],BANK.problems[id],id);
 assert.deepEqual(Object.keys(H.problems),Object.keys(BANK.problems));assert.equal(H.sets,BANK.sets);
 // A record made with version 3: problem 2 practised, and the Tier A set finished with problem 2 answered.
 const v3={...BANK,version:V3,problems:H.problems,sets:H.sets,history:{}},rec=K.fresh();
 assert.equal(K.practise(rec,v3,'t02',{choice:'B',sure:95}).version,V3);
 const run=K.startSet(rec,v3,'tier-a','2026-12-04T10:00:00.000Z');K.answerSet(run,'t02',{choice:'D',sure:50});K.finishSet(run,'2026-12-04T10:10:00.000Z');
 const saved=JSON.parse(JSON.stringify(rec));assert.deepEqual(K.hydrate(saved,BANKS),saved,'version 3 work is read, not refused');
 // Its report and solutions use version 3's problems; a new attempt uses version 4.
 assert.ok(K.problem(BANK,run.version,'t02').steps[2][1].includes(OLD));assert.equal(K.setReport(BANK,saved.banks.thinking.sets[0]).points,1.5*5);
 assert.equal(K.practise(rec,BANK,'t02',{choice:'B',sure:95}).version,'contest-thinking-4');
 // The statements and choices are unchanged, so version 3 work counts as met before a version 4 set: problem 2 from
 // practice, problem 3 from the finished set.
 assert.deepEqual(K.metBefore(saved,BANK,['t02','t03','t11'],BANK.version,Date.now()+1000),{t02:'practice',t03:'set'});
});

test('practice, examples and timed sets are saved, reloaded and reported',()=>{
 const rec=K.fresh(),BANKS=FIX.BANKS,BANK=FB;
 assert.equal(K.practise(rec,BANK,'f01',{choice:'D',sure:95}),null,'an example is not a practice problem');
 const a=K.practise(rec,BANK,'f02',{choice:'C',sure:75},true);assert.equal(a.verdict,'right');assert.equal(a.points,6);assert.equal(a.hint,true);
 const b=K.practise(rec,BANK,'f03',{choice:'C',sure:20,blank:true});assert.equal(b.verdict,'blank');assert.equal(b.points,1.5);
 K.practise(rec,BANK,'f03',{choice:'B',sure:95});assert.equal(rec.banks.thinking.practice.f03.length,2);
 assert.deepEqual({...K.example(rec,BANK,'f01',{guess:'C'}),at:0},{shown:0,guess:'C',version:BANK.version,at:0});
 assert.equal(K.example(rec,BANK,'f01',{shown:99}).shown,BANK.problems.f01.steps.length);
 assert.equal(K.example(rec,BANK,'f01',{shown:1}).shown,BANK.problems.f01.steps.length,'steps once shown stay shown');
 const run=K.startSet(rec,BANK,'six','2026-12-03T10:00:00.000Z');assert.equal(run.limit,900);
 assert.equal(K.startSet(rec,BANK,'two'),null,'only one set can be open');
 assert.equal(K.remaining(run,Date.parse('2026-12-03T10:05:00.000Z')),600);assert.equal(K.remaining(run,Date.parse('2026-12-03T11:00:00.000Z')),0);
 assert.equal(K.answerSet(run,'f05',{choice:'A',sure:50}),false,'a problem outside the set');
 K.answerSet(run,'f02',{choice:'C',sure:95});// right
 K.answerSet(run,'f03',{choice:'A',sure:20});// wrong; the rule says blank
 K.answerSet(run,'f04',{choice:'C',sure:33,blank:true});// blank; the rule says answer, and C is right
 K.answerSet(run,'f06',{choice:'A',sure:25,blank:true});// blank; either is fine
 K.answerSet(run,'f08',{choice:'D',sure:50});K.clearAnswer(run,'f08');
 assert.equal(K.hydrate(JSON.parse(JSON.stringify(rec)),BANKS)!==null,true,'an open set is a valid record');
 K.finishSet(run,'2026-12-03T10:12:00.000Z');assert.equal(K.finishSet(run),false);
 const r=K.setReport(BANK,run);
 assert.deepEqual(r.rows.map(x=>x.verdict),['right','wrong','blank','blank','blank','blank']);
 assert.equal(r.points,6+0+1.5*4);assert.equal(r.max,36);
 assert.deepEqual(r.rows.map(x=>x.rule),['answer','blank','answer','either','blank','blank']);
 assert.equal(r.rulePoints,6+1.5+6+1.5+1.5+1.5);
 assert.equal(r.calibration.count,4);assert.equal(r.calibration.brier,Number((((0.95-1)**2+(0.2-0)**2+(1/3-1)**2+(0.25-0)**2)/4).toFixed(3)));
 const saved=JSON.parse(JSON.stringify(rec));assert.deepEqual(K.hydrate(saved,BANKS),saved);
 const md=K.markdown(rec,BANKS);
 assert.match(md,/Problem 2, Four and four, attempt 1: answered \(C\) \(“I worked it out, but I am not sure”\); right, 6 points; used the hint\. Answer: \(C\)\./);
 assert.match(md,/Problem 3, Ten take away three, attempt 1: left blank, private guess \(C\)/);
 assert.match(md,/12 of 36 points: 1 right, 1 wrong, 4 blank\. Following the 1\/4 rule with your own sureness: 18 points\./);
 const o=K.overall(rec,BANK);assert.equal(o.count,6,'two first attempts and four set answers');
});

// Sets reuse practice problems, so a learner may already know an answer. The report keeps those points apart.
test('a set report marks the problems met before the set',()=>{
 const rec=K.fresh(),BANKS=FIX.BANKS,BANK=FB,at=t=>'2026-12-03T'+t+':00.000Z';
 K.practise(rec,BANK,'f02',{choice:'C',sure:95});rec.banks.thinking.practice.f02[0].at=at('09:00');
 const first=K.startSet(rec,BANK,'two',at('09:10'));K.answerSet(first,'f07',{choice:'B',sure:95});K.finishSet(first,at('09:20'));
 // Practice after the set has started does not count, even for a problem of the set.
 const run=K.startSet(rec,BANK,'six',at('10:00'));K.practise(rec,BANK,'f04',{choice:'C',sure:95});rec.banks.thinking.practice.f04[0].at=at('10:05');
 const seen=K.seenBefore(rec,BANK,run);assert.deepEqual(seen,{f02:'practice',f07:'set',f08:'set'});
 K.answerSet(run,'f02',{choice:'C',sure:95});K.answerSet(run,'f03',{choice:'C',sure:95});K.answerSet(run,'f07',{choice:BANK.problems.f07.answer,sure:95});K.finishSet(run,at('10:12'));
 const r=K.setReport(BANK,run,seen);
 assert.deepEqual(r.rows.map(x=>x.seen),['practice',null,null,null,'set','set']);
 assert.deepEqual(r.fresh,{count:3,points:r.rows.filter(x=>!x.seen).reduce((t,x)=>t+x.points,0),max:18});
 assert.equal(K.metText(r),`You had met 3 of these 6 problems before this set (1 in practice and 2 in an earlier set). On the other 3: ${r.fresh.points} of 18 points.`);
 assert.deepEqual(K.setReport(BANK,run).rows.map(x=>x.seen),[null,null,null,null,null,null],'without seen, no row is marked');
 const md=K.markdown(rec,BANKS);assert.match(md,/You had met 3 of these 6 problems before this set/);assert.match(md,/Answer: \([A-E]\)\. Met before in practice\./);
 // The first set met nothing before it.
 assert.equal(K.metText(K.setReport(BANK,first,K.seenBefore(rec,BANK,first))),'');
 // Every problem met: the points are practice, not a fresh test.
 const all=K.startSet(rec,BANK,'two',at('11:00'));K.finishSet(all,at('11:01'));
 assert.match(K.metText(K.setReport(BANK,all,K.seenBefore(rec,BANK,all))),/^You had met all 2 problems before this set \(2 in an earlier set\), so these points are practice, not a fresh test\.$/);
 // A problem rewritten in a later bank version is new; one kept word for word is not.
 const next={...BANK,version:'fixture-2',problems:{...BANK.problems,f02:{...BANK.problems.f02,text:BANK.problems.f02.text+' (rewritten)'}},history:{'fixture-1':{problems:BANK.problems,sets:BANK.sets}}};
 const later={id:'six:x',set:'six',version:'fixture-2',problems:BANK.sets[0].problems,startedAt:at('12:00')};
 assert.equal(K.metBefore(rec,next,later.problems,'fixture-2',Date.parse(later.startedAt)).f02,undefined);
 assert.equal(K.metBefore(rec,next,later.problems,'fixture-2',Date.parse(later.startedAt)).f04,'practice');
});

test('a damaged or edited record is refused as a whole',()=>{
 const rec=K.fresh(),BANKS=FIX.BANKS,BANK=FB;K.practise(rec,BANK,'f02',{choice:'B',sure:50});K.example(rec,BANK,'f05',{shown:2});const run=K.startSet(rec,BANK,'two');K.answerSet(run,'f07',{choice:'B',sure:95});
 const good=JSON.stringify(rec),bad=[
  d=>{d.schema='other';},d=>{d.createdAt='yesterday';},d=>{d.banks.other={practice:{},examples:{},sets:[]};},
  d=>{d.banks.thinking.practice.f02[0].verdict='right';},d=>{d.banks.thinking.practice.f02[0].points=6;},
  d=>{d.banks.thinking.practice.f02[0].note='extra';},d=>{d.banks.thinking.practice.f02[0].version='fixture-0';},
  d=>{d.banks.thinking.practice.f01=d.banks.thinking.practice.f02;},d=>{d.banks.thinking.practice.f02=[];},
  d=>{d.banks.thinking.practice.f02[0].sure=40;},d=>{d.banks.thinking.examples.f05.shown=99;},d=>{d.banks.thinking.examples.f02={...d.banks.thinking.examples.f05};},
  d=>{d.banks.thinking.sets[0].problems.pop();},d=>{d.banks.thinking.sets[0].limit=60;},d=>{d.banks.thinking.sets[0].limit=1125;},d=>{d.banks.thinking.sets[0].limit='900';},d=>{d.banks.thinking.sets[0].answers.f02={choice:'A',sure:50,blank:false};},
  d=>{d.banks.thinking.sets.push({...d.banks.thinking.sets[0],id:'second'});},d=>{d.banks.thinking.sets[0].finishedAt='soon';}];
 assert.ok(K.hydrate(JSON.parse(good),BANKS));
 bad.forEach((change,i)=>{const d=JSON.parse(good);change(d);assert.equal(K.hydrate(d,BANKS),null,'change '+i);});
 for(const v of[null,[],'text',42])assert.equal(K.hydrate(v,BANKS),null);
});

test('a set can be taken with extra time or no time limit, and the report says which',()=>{
 // The stand-in bank's 15-minute set.
 const def=FB.sets.find(s=>s.id==='six'),at='2026-12-03T10:00:00.000Z';
 assert.deepEqual(K.TIMES,[1,1.5,2,0]);
 const limits=K.TIMES.map(t=>K.startSet(K.fresh(),FB,'six',at,t).limit);assert.deepEqual(limits,[900,1350,1800,null]);
 for(const t of[1.25,3,-1,'1.5',null,NaN])assert.equal(K.startSet(K.fresh(),FB,'six',at,t),null,'time '+t);
 assert.equal(K.minutesText(22.5),'22½');assert.equal(K.minutesText(15),'15');
 const report=(time,end)=>{const rec=K.fresh(),run=K.startSet(rec,FB,'six',at,time);assert.equal(K.timeOf(run,def),time);K.finishSet(run,end);
  assert.ok(K.hydrate(JSON.parse(JSON.stringify(rec)),FIX.BANKS),'time '+time+' is a valid record');return{rec,run,r:K.setReport(FB,run)};};
 const half=report(1.5,'2026-12-03T10:20:00.000Z');
 assert.equal(half.r.time,1.5);assert.equal(half.r.minutes,22.5);assert.equal(half.r.took,20);
 assert.equal(K.timeText(half.r),'Taken with time and a half: 22½ minutes instead of 15.');
 assert.match(K.markdown(half.rec,FIX.BANKS),/\nTaken with time and a half: 22½ minutes instead of 15\.\n/);
 assert.equal(K.timeText(report(2,'2026-12-03T10:29:00.000Z').r),'Taken with double time: 30 minutes instead of 15.');
 assert.equal(K.timeText(report(1,'2026-12-03T10:15:00.000Z').r),'','standard time needs no note');
 assert.doesNotMatch(K.markdown(report(1,'2026-12-03T10:15:00.000Z').rec,FIX.BANKS),/Taken with/);
 // Without a limit the clock never runs out; the report gives the time taken.
 const none=report(0,'2026-12-03T10:41:20.000Z');
 assert.equal(none.r.time,0);assert.equal(none.r.minutes,null);assert.equal(K.remaining(none.run,Date.parse('2026-12-04T10:00:00.000Z')),Infinity);
 assert.equal(K.elapsed(none.run,Date.parse('2026-12-03T10:02:05.000Z')),125);
 assert.equal(K.timeText(none.r),'Taken with no time limit, in 41 minutes. The standard time is 15 minutes.');
 assert.match(K.markdown(none.rec,FIX.BANKS),/\nTaken with no time limit, in 41 minutes\. The standard time is 15 minutes\.\n/);
 const open=K.startSet(K.fresh(),FB,'six',at,0);assert.equal(K.timeText(K.setReport(FB,open)),'Taken with no time limit. The standard time is 15 minutes.');
});
