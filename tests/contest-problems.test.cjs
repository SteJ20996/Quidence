'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const K=require('../courses/contest-problems/core.js'),{BANKS,FIGURES}=require('../courses/contest-problems/bank.js'),Policy=require('../assets/sync-policy.js');
const BANK=BANKS.thinking,ORDER=BANK.units.flatMap(u=>u.problems);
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

// Each problem recomputed from its own statement, by trying every case where that is possible.
const SOLVE={
 t01(){let win=0,all=0;for(const[a,b,c,d]of product(6,4)){all++;if(a+b>c+d)win++;}return F(win,all);},
 t02(){let shared=0,pairs=0;const dishes=range(0,11);const theo=[...combinations(dishes,5)].map(c=>c.reduce((m,x)=>m|1<<x,0));
  for(const h of combinations(dishes,4)){const hm=h.reduce((m,x)=>m|1<<x,0);for(const tm of theo){pairs++;let x=hm&tm;while(x){shared+=x&1;x>>=1;}}}return F(shared,pairs);}
};

test('every answer is recomputed and exactly one choice matches it',()=>{
 for(const id of ORDER){
  const p=BANK.problems[id],value=SOLVE[id]();
  const matches=p.choices.map((c,i)=>eq(parse(c),value)?K.LETTERS[i]:null).filter(Boolean);
  assert.deepEqual(matches,[p.answer],`${id}: computed ${show(value)}, choices ${p.choices.join(', ')}`);
  assert.equal(new Set(p.choices.map(c=>show(parse(c)))).size,5,id+' has five different choices');
 }
});

// The rights review of 2026-12-03 (review/source-decisions/2026-12-03-contest-problems.json) kept only problems that
// borrow a method and ask a different question. A problem whose definition changes needs a new review entry.
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().filter(k=>k!=='provenance').map(k=>[k,stable(v[k])])):v;
const fingerprint=task=>createHash('sha256').update(JSON.stringify(stable(task))).digest('hex');
const REVIEW=JSON.parse(fs.readFileSync(path.join(__dirname,'../review/source-decisions/2026-12-03-contest-problems.json'),'utf8'));

test('the bank is complete and consistent',()=>{
 assert.ok(ORDER.length>=1);assert.deepEqual(ORDER.map(id=>BANK.problems[id].n),range(1,ORDER.length));
 assert.deepEqual(Object.keys(BANK.problems).sort(),[...ORDER].sort());
 for(const bank of[BANK,FB])for(const u of bank.units){
  assert.ok(bank.tiers.some(t=>t.id===u.tier));assert.equal(u.think.length,3);
  // A worked example, if a unit has one, comes first; everything after it is practice.
  const rest=bank.problems[u.problems[0]].kind==='example'?u.problems.slice(1):u.problems;assert.ok(rest.every(id=>bank.problems[id].kind==='practice'),u.id);
 }
 for(const id of ORDER){const p=BANK.problems[id];
  assert.equal(p.id,id);assert.equal(p.unit,BANK.units.find(u=>u.problems.includes(id)).id);
  assert.equal(p.choices.length,5);assert.ok(K.LETTERS.includes(p.answer));
  for(const f of['title','text','trap','takeaway'])assert.ok(typeof p[f]==='string'&&p[f].length>10,id+' '+f);
  assert.ok(p.steps.length>=2&&p.steps.every(s=>Array.isArray(s)&&s.length===2&&s.every(x=>typeof x==='string'&&x)),id+' steps');
  if(p.kind==='practice')assert.ok(typeof p.hint==='string'&&p.hint.length>10,id+' hint');
  assert.match(p.idea.source,/^20(1[6-9]|2[0-3]) (Fall )?AMC 10[AB] Problem \d+$/);
  assert.equal(p.idea.how,'idea',id+': only a borrowed method is allowed; a problem adapted from a contest problem was withdrawn by the rights review');
  assert.equal(p.idea.page,p.idea.source.replace(/ Problem (\d+)$/,'_Problems/Problem_$1').replaceAll(' ','_'));
  if(p.figure)assert.ok(FIGURES[p.figure],id+' figure');
  // The trap names a wrong choice by its letter and value; check that they agree.
  for(const m of p.trap.matchAll(/([0-9−./]+) \(([A-E])\)/g))assert.equal(show(parse(m[1])),show(parse(p.choices[K.LETTERS.indexOf(m[2])])),id+' trap '+m[0]);
  // Every problem in the bank matches, by fingerprint, a problem the rights review kept.
  const kept=REVIEW.items.find(x=>x.outcome==='kept'&&x.current?.taskId===id);
  assert.ok(kept,id+' is not in the rights review');assert.equal(kept.current.bankVersion,BANK.version);assert.equal(kept.current.fingerprint,fingerprint(p),id+' changed since the rights review');
 }
 // No letter is the answer much more often than another, so a pattern in the key gives nothing away.
 const counts=K.LETTERS.map(L=>ORDER.filter(id=>BANK.problems[id].answer===L).length);assert.ok(Math.max(...counts)-Math.min(...counts)<=1,counts.join(' '));
 for(const bank of[BANK,FB])for(const s of bank.sets){assert.ok(s.problems.every(id=>bank.problems[id]?.kind==='practice'),s.id);assert.equal(new Set(s.problems).size,s.problems.length);assert.ok(s.minutes>0);}
 // Contest pace is 75 minutes for 25 problems, 3 minutes each; the contest-pace set must keep it.
 const pace=BANK.sets.find(s=>s.id==='pace');assert.equal(pace.minutes,pace.problems.length*3);
 for(const[name,fn]of Object.entries({...FIGURES,...FIX.FIGURES})){const svg=fn();assert.match(svg,/^<svg [^>]*role="img" aria-label="[^"]+" data-fit-labels>/,name);assert.doesNotMatch(svg,/NaN|undefined/,name);}
});

test('the rights review is recorded for every problem it looked at',()=>{
 assert.equal(REVIEW.status,'preliminary-not-cleared');assert.equal(REVIEW.items.length,25);
 assert.deepEqual(REVIEW.items.map(x=>x.reviewed.taskId),range(1,25).map(n=>'t'+String(n).padStart(2,'0')));
 for(const x of REVIEW.items){
  assert.ok(['kept','withdrawn'].includes(x.outcome),x.reviewed.taskId);assert.equal(x.reviewed.bankVersion,'contest-thinking-1');assert.match(x.reviewed.fingerprint,/^[0-9a-f]{64}$/);
  assert.ok(x.reasons.length>=1&&x.reasons.every(r=>typeof r==='string'&&r.length>20),x.reviewed.taskId+' reasons');
  assert.equal(x.outcome==='kept',Boolean(x.current),x.reviewed.taskId+': only kept problems point at the current bank');
 }
 // A withdrawn problem does not come back under another id: no current problem has a withdrawn fingerprint or title.
 const withdrawn=REVIEW.items.filter(x=>x.outcome==='withdrawn');
 for(const id of ORDER){const p=BANK.problems[id];assert.ok(!withdrawn.some(x=>x.reviewed.title===p.title||x.reviewed.fingerprint===fingerprint(p)),id);}
 assert.equal(REVIEW.items.filter(x=>x.outcome==='kept').length,ORDER.length);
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

test('the real bank works with the engine',()=>{
 const rec=K.fresh();
 for(const id of ORDER){const p=BANK.problems[id];assert.equal(K.practise(rec,BANK,id,{choice:p.answer,sure:95}).verdict,'right');}
 const run=K.startSet(rec,BANK,'pace','2026-12-03T10:00:00.000Z');assert.equal(run.limit,BANK.sets[0].minutes*60);
 K.answerSet(run,ORDER[0],{choice:BANK.problems[ORDER[0]].answer,sure:75});K.finishSet(run,'2026-12-03T10:03:00.000Z');
 const r=K.setReport(BANK,run);assert.equal(r.max,6*ORDER.length);assert.equal(r.points,6+1.5*(ORDER.length-1));
 const saved=JSON.parse(JSON.stringify(rec));assert.deepEqual(K.hydrate(saved,BANKS),saved);
 // A record from the withdrawn version is refused (and the page leaves it in storage), not read with other problems.
 const old=JSON.parse(JSON.stringify(rec));old.banks.thinking.practice.t01[0].version='contest-thinking-1';assert.equal(K.hydrate(old,BANKS),null);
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

test('a damaged or edited record is refused as a whole',()=>{
 const rec=K.fresh(),BANKS=FIX.BANKS,BANK=FB;K.practise(rec,BANK,'f02',{choice:'B',sure:50});K.example(rec,BANK,'f05',{shown:2});const run=K.startSet(rec,BANK,'two');K.answerSet(run,'f07',{choice:'B',sure:95});
 const good=JSON.stringify(rec),bad=[
  d=>{d.schema='other';},d=>{d.createdAt='yesterday';},d=>{d.banks.other={practice:{},examples:{},sets:[]};},
  d=>{d.banks.thinking.practice.f02[0].verdict='right';},d=>{d.banks.thinking.practice.f02[0].points=6;},
  d=>{d.banks.thinking.practice.f02[0].note='extra';},d=>{d.banks.thinking.practice.f02[0].version='fixture-0';},
  d=>{d.banks.thinking.practice.f01=d.banks.thinking.practice.f02;},d=>{d.banks.thinking.practice.f02=[];},
  d=>{d.banks.thinking.practice.f02[0].sure=40;},d=>{d.banks.thinking.examples.f05.shown=99;},d=>{d.banks.thinking.examples.f02={...d.banks.thinking.examples.f05};},
  d=>{d.banks.thinking.sets[0].problems.pop();},d=>{d.banks.thinking.sets[0].limit=60;},d=>{d.banks.thinking.sets[0].answers.f02={choice:'A',sure:50,blank:false};},
  d=>{d.banks.thinking.sets.push({...d.banks.thinking.sets[0],id:'second'});},d=>{d.banks.thinking.sets[0].finishedAt='soon';}];
 assert.ok(K.hydrate(JSON.parse(good),BANKS));
 bad.forEach((change,i)=>{const d=JSON.parse(good);change(d);assert.equal(K.hydrate(d,BANKS),null,'change '+i);});
 for(const v of[null,[],'text',42])assert.equal(K.hydrate(v,BANKS),null);
});
