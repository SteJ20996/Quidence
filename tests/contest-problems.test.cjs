'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const K=require('../courses/contest-problems/core.js'),{BANKS,FIGURES}=require('../courses/contest-problems/bank.js'),Policy=require('../assets/sync-policy.js');
const BANK=BANKS.thinking,ORDER=BANK.units.flatMap(u=>u.problems);

// Exact fractions with BigInt, so no answer is checked with floating point.
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b];}return a;};
function F(n,d=1n){n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d;}const g=gcd(n,d)||1n;return{n:n/g,d:d/g};}
const add=(a,b)=>F(a.n*b.d+b.n*a.d,a.d*b.d),sub=(a,b)=>F(a.n*b.d-b.n*a.d,a.d*b.d),mul=(a,b)=>F(a.n*b.n,a.d*b.d),div=(a,b)=>F(a.n*b.d,a.d*b.n);
const eq=(a,b)=>a.n===b.n&&a.d===b.d,show=a=>a.d===1n?String(a.n):a.n+'/'+a.d;
// A choice as printed: "575/1296", "−15", "7.5", "1331".
function parse(text){
 const t=text.replace('−','-');if(/^-?\d+\/\d+$/.test(t)){const[a,b]=t.split('/');return F(a,b);}
 if(/^-?\d+\.\d+$/.test(t)){const[a,b]=t.replace('-','').split('.'),s=t.startsWith('-')?-1n:1n;return F(s*BigInt(a+b),10n**BigInt(b.length));}
 if(/^-?\d+$/.test(t))return F(t);throw Error('Unreadable choice '+text);
}
function* product(n,k){const a=Array(k).fill(0);while(true){yield a.slice();let i=k-1;while(i>=0&&++a[i]===n){a[i]=0;i--;}if(i<0)return;}}
function* permutations(list){if(list.length<=1){yield list.slice();return;}for(let i=0;i<list.length;i++){const rest=[...list.slice(0,i),...list.slice(i+1)];for(const p of permutations(rest))yield[list[i],...p];}}
function* combinations(list,k,start=0,pick=[]){if(pick.length===k){yield pick.slice();return;}for(let i=start;i<list.length;i++){pick.push(list[i]);yield*combinations(list,k,i+1,pick);pick.pop();}}
const range=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
// Solve A x = b exactly by Gaussian elimination.
function solve(A,b){const n=A.length,M=A.map((r,i)=>[...r,b[i]]);for(let c=0;c<n;c++){const p=M.findIndex((r,i)=>i>=c&&r[c].n!==0n);[M[c],M[p]]=[M[p],M[c]];for(let r=0;r<n;r++)if(r!==c&&M[r][c].n!==0n){const f=div(M[r][c],M[c][c]);M[r]=M[r].map((x,j)=>sub(x,mul(f,M[c][j])));}}return M.map((r,i)=>div(r[n],r[i]));}

// Each problem recomputed from its own statement, by trying every case where that is possible.
const SOLVE={
 t01(){const ways=[1n];for(let d=0;d<8;d++){const next=Array(ways.length+6).fill(0n);ways.forEach((w,s)=>{for(let f=1;f<=6;f++)next[s+f]+=w;});ways.splice(0,ways.length,...next);}
  const same=range(8,48).filter(s=>s!==12&&ways[s]===ways[12]);assert.deepEqual(same,[44],'only one other total is as likely as 12');return F(same[0]);},
 t02(){// Mia arrives after the bus: m > b, with b uniform on [0, 10] and m uniform on [0, 30]. P(m > b | b) = (30 − b)/30 is linear in b,
  // so the midpoint rule over b is exact.
  let s=F(0);for(let i=0;i<10;i++){const b=F(2*i+1,2);s=add(s,div(sub(F(30),b),F(30)));}return div(s,F(10));},
 t03(){let win=0,all=0;for(const[a,b,c,d]of product(6,4)){all++;if(a+b>c+d)win++;}return F(win,all);},
 t04(){let n=0;const primes=new Set([2,3,5,7]);for(let m=0;m<1024;m++)if(range(1,10).some(x=>m>>(x-1)&1&&primes.has(x)))n++;return F(n);},
 t05(){let n=0;for(const[i,j]of combinations(range(0,39),2))if(!(i<25&&j<25))n++;return F(n);},
 t06(){let good=0,all=0;for(const r of product(6,5)){all++;if(r.reduce((p,x)=>p*(x+1),1)%4===0)good++;}return F(good,all);},
 t07(){// Corners of a cube as bits; faces fix one coordinate; edges join corners that differ in one bit.
  const coef=Array(8).fill(0);for(let axis=0;axis<3;axis++)for(const side of[0,1]){const face=range(0,7).filter(v=>(v>>axis&1)===side);
   for(const[u,v]of combinations(face,2))if([1,2,4].includes(u^v)){coef[u]++;coef[v]++;}}
  assert.ok(coef.every(c=>c===6));for(const values of[[25,0,0,0,0,0,0,0],[1,2,3,4,5,6,4,0],[3,3,3,3,3,3,3,4]]){assert.equal(values.reduce((a,b)=>a+b),25);assert.equal(values.reduce((s,x,i)=>s+x*coef[i],0),150);}
  return F(150);},
 t08(){// Build one 5 × 5 magic square from −4 to 20 (the odd-order construction), check it, and read off the line total.
  const n=5,sq=Array.from({length:n},()=>Array(n).fill(0));let r=0,c=2;for(let k=1;k<=25;k++){sq[r][c]=k-5;const nr=(r+n-1)%n,nc=(c+1)%n;if(sq[nr][nc]!==0||(nr===0&&nc===2&&k<25&&sq[nr][nc]!==0)){r=(r+1)%n;}else{r=nr;c=nc;}}
  const nums=sq.flat().sort((a,b)=>a-b);assert.deepEqual(nums,range(-4,20));
  const lines=[...sq,...range(0,4).map(j=>sq.map(row=>row[j])),sq.map((row,i)=>row[i]),sq.map((row,i)=>row[4-i])].map(l=>l.reduce((a,b)=>a+b));
  assert.equal(new Set(lines).size,1);return F(lines[0]);},
 t09(){let best=0;const faces=[3,4,5,6,7,8];for(const[a,b,c,d,e,f]of permutations(faces)){let s=0;for(const x of[a,b])for(const y of[c,d])for(const z of[e,f])s+=x*y*z;best=Math.max(best,s);}return F(best);},
 t10(){let even=F(0);const w=x=>F(x%2?1:2,9);for(const r of product(6,3)){const faces=r.map(x=>x+1);if(faces.reduce((a,b)=>a+b)%2===0)even=add(even,faces.reduce((p,x)=>mul(p,w(x)),F(1)));}return even;},
 t11(){let n=0;for(const[a,b,c,d]of product(5,4))if(Math.abs(a*d-b*c)%2===1)n++;return F(n);},
 t12(){// Every way to write 1–9 in a 3 × 3 grid with consecutive numbers in side-sharing squares.
  const adj=(p,q)=>Math.abs((p/3|0)-(q/3|0))+Math.abs(p%3-q%3)===1,centers=new Set();
  for(const order of permutations(range(0,8))){if(!order.every((sq,i)=>i===0||adj(order[i-1],sq)))continue;const at=Array(9);order.forEach((sq,i)=>at[sq]=i+1);if(at[0]+at[2]+at[6]+at[8]===20)centers.add(at[4]);}
  assert.deepEqual([...centers],[5]);return F(5);},
 t13(){const loads=[60,40,10,10],riders=loads.reduce((a,b)=>a+b);const d=F(riders,loads.length);let r=F(0);for(const n of loads)r=add(r,F(n*n,riders));return sub(d,r);},
 t14(){let shared=0,pairs=0;const dishes=range(0,11);const theo=[...combinations(dishes,5)].map(c=>c.reduce((m,x)=>m|1<<x,0));
  for(const h of combinations(dishes,4)){const hm=h.reduce((m,x)=>m|1<<x,0);for(const tm of theo){pairs++;let x=hm&tm;while(x){shared+=x&1;x>>=1;}}}return F(shared,pairs);},
 t15(){let fixed=0,all=0;for(const[i,j]of product(8,2)){all++;const seat=range(0,7);const swap=k=>{const a=k,b=(k+1)%8;[seat[a],seat[b]]=[seat[b],seat[a]];};swap(i);swap(j);fixed+=seat.filter((g,s)=>g===s).length;}return F(fixed,all);},
 t16(){// Unroll the rounds exactly: the chance that the contest is still going shrinks by 9/20 each round.
  const a=F(1,4),b=F(2,5),miss=mul(sub(F(1),a),sub(F(1),b));let first=F(0),alive=F(1);
  for(let round=0;round<200;round++){first=add(first,mul(alive,a));alive=mul(alive,miss);}
  // What is left after 200 rounds is alive × (chance the first archer wins from the start), less than alive.
  const closed=div(a,sub(F(1),miss));assert.ok(sub(closed,first).n>=0n&&Number(sub(closed,first).n)/Number(sub(closed,first).d)<1e-60);return closed;},
 t17(){// Enumerate every flash sequence up to length 22 and check that the stopping sequences are exactly one per length,
  // so the qualifying ones (ending green-green with at least 3 reds) have lengths 7, 8, 9, …
  const qual=[];let live=['R','G'];for(let L=2;L<=22;L++){const next=[];for(const s of live)for(const c of'RG'){const t=s+c;if(c===s.at(-1)){if(c==='G'&&[...t].filter(x=>x==='R').length>=3)qual.push(t.length);}else next.push(t);}live=next;}
  assert.deepEqual(qual,range(7,22));let s=F(0);for(const L of qual)s=add(s,F(1,2n**BigInt(L)));assert.ok(eq(add(s,F(1,2n**22n)),F(1,64)));return F(1,64);},
 t18(){// The chance of stopping on x = 0 or x = 5 from every point inside the 5 × 5 square, as one exact linear system.
  const inside=[];for(let x=1;x<=4;x++)for(let y=1;y<=4;y++)inside.push([x,y]);const idx=(x,y)=>inside.findIndex(p=>p[0]===x&&p[1]===y);
  const A=inside.map(()=>inside.map(()=>F(0))),b=inside.map(()=>F(0));
  inside.forEach(([x,y],i)=>{A[i][i]=F(1);for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy;if(nx===0||nx===5)b[i]=add(b[i],F(1,4));else if(ny===0||ny===5);else A[i][idx(nx,ny)]=sub(A[i][idx(nx,ny)],F(1,4));}});
  return solve(A,b)[idx(1,3)];},
 t19(){const rows=new Set();const flags='RRBBBGGGGG';for(let skip=0;skip<10;skip++){const rest=flags.slice(0,skip)+flags.slice(skip+1);for(const p of permutations([...rest]))rows.add(p.join(''));}return F(rows.size);},
 t20(){// Two different regular tournaments on 15 players give the same count, as the argument says they must.
  const count=beats=>{let c=0;for(const[a,b,d]of combinations(range(0,14),3)){const w=[a,b,d].map(x=>[a,b,d].filter(y=>y!==x&&beats(x,y)).length);if(w.every(v=>v===1))c++;}return c;};
  const circ=(x,y)=>((y-x+15)%15)>=1&&((y-x+15)%15)<=7;
  // Reverse one directed 3-cycle of the first tournament: every score stays 7, but the tournament changes.
  const flip=new Set(['0>1','1>8','8>0']);const alt=(x,y)=>flip.has(x+'>'+y)?false:flip.has(y+'>'+x)?true:circ(x,y);
  assert.ok(range(0,14).every(x=>range(0,14).filter(y=>y!==x&&alt(x,y)).length===7));assert.ok(circ(8,0)&&circ(0,1)&&circ(1,8));
  const n=count(circ);assert.equal(count(alt),n);return F(n);},
 t21(){const edges=[...combinations(range(0,4),2)];let n=0;for(let m=0;m<1024;m++){const col=(i,j)=>m>>edges.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j))&1;
  if(![...combinations(range(0,4),3)].some(([a,b,c])=>col(a,b)===col(b,c)&&col(b,c)===col(a,c)))n++;}return F(n);},
 t22(){let good=0,all=0;const d=(u,v)=>{let x=u^v,c=0;while(x){c+=x&1;x>>=1;}return c;};// squared distance = number of differing coordinates
  for(const[a,b,c]of product(8,3)){if(a===b||b===c||a===c)continue;all++;if(d(a,b)>d(a,c))good++;}return F(good,all);},
 t23(){// The 24 turns of a cube as permutations of its 8 corners, generated from two quarter turns.
  const pos=range(0,7).map(v=>[v&1,v>>1&1,v>>2&1]),key=p=>p[0]|p[1]<<1|p[2]<<2;
  const turnZ=v=>{const[x,y,z]=pos[v];return key([1-y,x,z]);},turnX=v=>{const[x,y,z]=pos[v];return key([x,1-z,y]);};
  const group=new Set([JSON.stringify(range(0,7))]),queue=[range(0,7)];
  while(queue.length){const g=queue.pop();for(const t of[turnZ,turnX]){const h=g.map(t),k=JSON.stringify(h);if(!group.has(k)){group.add(k);queue.push(h);}}}
  assert.equal(group.size,24);const turns=[...group].map(s=>JSON.parse(s)),seen=new Set();
  for(const colors of new Set([...permutations([...'GSSSBBBB'])].map(p=>p.join('')))){const forms=turns.map(t=>{const out=Array(8);t.forEach((to,from)=>out[to]=colors[from]);return out.join('');});seen.add(forms.sort()[0]);}
  return F(seen.size);},
 t24(){const d=(u,v)=>{let x=u^v,c=0;while(x){c+=x&1;x>>=1;}return c;};let good=0,all=0;
  for(const[q,r,s]of product(16,3)){if(q===r||r===s||q===s)continue;all++;if(d(q,r)>d(r,s))good++;}return F(good,all);},
 t25(){// The dodecahedron: an outer 5-cycle, a middle 10-cycle and an inner 5-cycle.
  const adj=range(0,19).map(()=>new Set()),link=(a,b)=>{adj[a].add(b);adj[b].add(a);};
  for(let i=0;i<5;i++){link(i,(i+1)%5);link(i,5+2*i);link(15+i,15+(i+1)%5);link(5+2*i+1,15+i);}for(let j=0;j<10;j++)link(5+j,5+(j+1)%10);
  assert.ok(adj.every(s=>s.size===3));assert.equal(adj.reduce((t,s)=>t+s.size,0)/2,30);
  const dist=range(0,19).map(src=>{const d=Array(20).fill(-1);d[src]=0;const q=[src];while(q.length){const u=q.shift();for(const v of adj[u])if(d[v]<0){d[v]=d[u]+1;q.push(v);}}return d;});
  const layers=range(0,5).map(k=>dist[0].filter(x=>x===k).length);assert.deepEqual(layers,[1,3,6,6,3,1]);
  // Every face is a pentagon: no triangles or squares, so the solid is the right one.
  assert.ok(range(0,19).every(u=>[...adj[u]].every(v=>[...adj[v]].every(w=>w===u||!adj[w].has(u)&&![...adj[w]].some(x=>x!==v&&adj[x].has(u)&&x!==u)))));
  let good=0,all=0;for(const[q,r,s]of product(20,3)){if(q===r||r===s||q===s)continue;all++;if(dist[q][r]>dist[r][s])good++;}return F(good,all);}
};

test('every answer is recomputed and exactly one choice matches it',()=>{
 for(const id of ORDER){
  const p=BANK.problems[id],value=SOLVE[id]();
  const matches=p.choices.map((c,i)=>eq(parse(c),value)?K.LETTERS[i]:null).filter(Boolean);
  assert.deepEqual(matches,[p.answer],`${id}: computed ${show(value)}, choices ${p.choices.join(', ')}`);
  assert.equal(new Set(p.choices.map(c=>show(parse(c)))).size,5,id+' has five different choices');
 }
});

test('the bank is complete and consistent',()=>{
 assert.equal(ORDER.length,25);assert.deepEqual(ORDER.map(id=>BANK.problems[id].n),range(1,25));
 assert.deepEqual(Object.keys(BANK.problems).sort(),[...ORDER].sort());
 for(const u of BANK.units){assert.ok(BANK.tiers.some(t=>t.id===u.tier));assert.equal(BANK.problems[u.problems[0]].kind,'example',u.id+' opens with an example');assert.equal(u.think.length,3);assert.ok(u.problems.slice(1).every(id=>BANK.problems[id].kind==='practice'));}
 for(const id of ORDER){const p=BANK.problems[id];
  assert.equal(p.id,id);assert.equal(p.unit,BANK.units.find(u=>u.problems.includes(id)).id);
  assert.equal(p.choices.length,5);assert.ok(K.LETTERS.includes(p.answer));
  for(const f of['title','text','trap','takeaway'])assert.ok(typeof p[f]==='string'&&p[f].length>10,id+' '+f);
  assert.ok(p.steps.length>=2&&p.steps.every(s=>Array.isArray(s)&&s.length===2&&s.every(x=>typeof x==='string'&&x)),id+' steps');
  if(p.kind==='practice')assert.ok(typeof p.hint==='string'&&p.hint.length>10,id+' hint');
  assert.match(p.idea.source,/^20(1[6-9]|2[0-3]) (Fall )?AMC 10[AB] Problem \d+$/);assert.ok(['adapted','idea'].includes(p.idea.how));
  assert.equal(p.idea.page,p.idea.source.replace(/ Problem (\d+)$/,'_Problems/Problem_$1').replaceAll(' ','_'));
  if(p.figure)assert.ok(FIGURES[p.figure],id+' figure');
  // The trap names a wrong choice by its letter and value; check that they agree.
  for(const m of p.trap.matchAll(/([0-9−./]+) \(([A-E])\)/g))assert.equal(show(parse(m[1])),show(parse(p.choices[K.LETTERS.indexOf(m[2])])),id+' trap '+m[0]);
 }
 // Each letter is the answer equally often, so a pattern in the key gives nothing away.
 const counts=Object.fromEntries(K.LETTERS.map(L=>[L,ORDER.filter(id=>BANK.problems[id].answer===L).length]));assert.deepEqual(Object.values(counts),[5,5,5,5,5]);
 for(const s of BANK.sets){assert.ok(s.problems.every(id=>BANK.problems[id]?.kind==='practice'),s.id);assert.equal(new Set(s.problems).size,s.problems.length);assert.ok(s.minutes>0);}
 // Contest pace is 75 minutes for 25 problems, 3 minutes each; the contest-pace set must keep it.
 const pace=BANK.sets.find(s=>s.id==='tier-ab');assert.equal(pace.minutes,pace.problems.length*3);
 for(const[name,fn]of Object.entries(FIGURES)){const svg=fn();assert.match(svg,/^<svg [^>]*role="img" aria-label="[^"]+" data-fit-labels>/,name);assert.doesNotMatch(svg,/NaN|undefined/,name);}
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

test('practice, examples and timed sets are saved, reloaded and reported',()=>{
 const rec=K.fresh();
 assert.equal(K.practise(rec,BANK,'t01',{choice:'D',sure:95}),null,'an example is not a practice problem');
 const a=K.practise(rec,BANK,'t02',{choice:'C',sure:75},true);assert.equal(a.verdict,'right');assert.equal(a.points,6);assert.equal(a.hint,true);
 const b=K.practise(rec,BANK,'t03',{choice:'C',sure:20,blank:true});assert.equal(b.verdict,'blank');assert.equal(b.points,1.5);
 K.practise(rec,BANK,'t03',{choice:'B',sure:95});assert.equal(rec.banks.thinking.practice.t03.length,2);
 assert.deepEqual({...K.example(rec,BANK,'t01',{guess:'C'}),at:0},{shown:0,guess:'C',version:BANK.version,at:0});
 assert.equal(K.example(rec,BANK,'t01',{shown:99}).shown,BANK.problems.t01.steps.length);
 assert.equal(K.example(rec,BANK,'t01',{shown:1}).shown,BANK.problems.t01.steps.length,'steps once shown stay shown');
 const run=K.startSet(rec,BANK,'tier-a','2026-12-03T10:00:00.000Z');assert.equal(run.limit,900);
 assert.equal(K.startSet(rec,BANK,'tier-c'),null,'only one set can be open');
 assert.equal(K.remaining(run,Date.parse('2026-12-03T10:05:00.000Z')),600);assert.equal(K.remaining(run,Date.parse('2026-12-03T11:00:00.000Z')),0);
 assert.equal(K.answerSet(run,'t25',{choice:'A',sure:50}),false,'a problem outside the set');
 K.answerSet(run,'t02',{choice:'C',sure:95});// right
 K.answerSet(run,'t03',{choice:'A',sure:20});// wrong; the rule says blank
 K.answerSet(run,'t05',{choice:'C',sure:33,blank:true});// blank; the rule says answer, and C is right
 K.answerSet(run,'t06',{choice:'A',sure:25,blank:true});// blank; either is fine
 K.answerSet(run,'t08',{choice:'D',sure:50});K.clearAnswer(run,'t08');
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
 assert.match(md,/Problem 2, Two random arrival times, attempt 1: answered \(C\) \(“I worked it out, but I am not sure”\); right, 6 points; used the hint\. Answer: \(C\)\./);
 assert.match(md,/Problem 3, Who rolls higher\?, attempt 1: left blank, private guess \(C\)/);
 assert.match(md,/12 of 36 points: 1 right, 1 wrong, 4 blank\. Following the 1\/4 rule with your own sureness: 18 points\./);
 const o=K.overall(rec,BANK);assert.equal(o.count,6,'two first attempts and four set answers');
});

test('a damaged or edited record is refused as a whole',()=>{
 const rec=K.fresh();K.practise(rec,BANK,'t02',{choice:'B',sure:50});K.example(rec,BANK,'t04',{shown:2});const run=K.startSet(rec,BANK,'tier-c');K.answerSet(run,'t20',{choice:'B',sure:95});
 const good=JSON.stringify(rec),bad=[
  d=>{d.schema='other';},d=>{d.createdAt='yesterday';},d=>{d.banks.other={practice:{},examples:{},sets:[]};},
  d=>{d.banks.thinking.practice.t02[0].verdict='right';},d=>{d.banks.thinking.practice.t02[0].points=6;},
  d=>{d.banks.thinking.practice.t02[0].note='extra';},d=>{d.banks.thinking.practice.t02[0].version='contest-thinking-0';},
  d=>{d.banks.thinking.practice.t01=d.banks.thinking.practice.t02;},d=>{d.banks.thinking.practice.t02=[];},
  d=>{d.banks.thinking.practice.t02[0].sure=40;},d=>{d.banks.thinking.examples.t04.shown=99;},d=>{d.banks.thinking.examples.t02={...d.banks.thinking.examples.t04};},
  d=>{d.banks.thinking.sets[0].problems.pop();},d=>{d.banks.thinking.sets[0].limit=60;},d=>{d.banks.thinking.sets[0].answers.t02={choice:'A',sure:50,blank:false};},
  d=>{d.banks.thinking.sets.push({...d.banks.thinking.sets[0],id:'second'});},d=>{d.banks.thinking.sets[0].finishedAt='soon';}];
 assert.ok(K.hydrate(JSON.parse(good),BANKS));
 bad.forEach((change,i)=>{const d=JSON.parse(good);change(d);assert.equal(K.hydrate(d,BANKS),null,'change '+i);});
 for(const v of[null,[],'text',42])assert.equal(K.hydrate(v,BANKS),null);
});
