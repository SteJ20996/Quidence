'use strict';
// "Choose the method first" in Contest Problem Solving: its questions (courses/contest-problems/methods.js), the
// choices a learner saves, and what the page reports from them. The page itself is played in
// scripts/test-contest-browser.cjs.
const test=require('node:test'),assert=require('node:assert/strict');
const K=require('../courses/contest-problems/core.js'),{BANKS,METHODS:M}=require('../courses/contest-problems/bank.js'),FIX=require('./fixtures/contest-bank.js');
const copy=x=>JSON.parse(JSON.stringify(x)),PROBLEMS=Object.fromEntries(Object.values(BANKS).flatMap(b=>Object.entries(b.problems))),UNITS=Object.values(BANKS).flatMap(b=>b.units);
const bankOf=id=>K.bankWith(BANKS,id),ids=M.rounds.flatMap(r=>r.problems),right=id=>PROBLEMS[id].unit,wrong=id=>M.items[id].options.find(o=>o!==right(id)),at=(d,t)=>`2027-01-0${d}T${t}:00.000Z`;

// Methods that two readers found to work as well, or to be the way most learners would go. They are never offered as a
// method that does not help. The routes are written out in review/contest-method-drill-20270101.md.
const ALSO={r09:['cycle'],g10:['height','twoways'],g13:['right','similar','twoways'],g15:['right'],g17:['coordinates','similar'],g20:['right','coordinates','similar'],g21:['similar','coordinates'],g22:['right','coordinates','similar'],
 r03:['split','tower'],r04:['cycle','blocks','tower'],r05:['cycle'],r06:['cycle'],r16:['cycle','split','reduce','group'],r19:['reduce'],r20:['reduce'],r21:['reduce'],r24:['reduce'],r02:['tower'],r14:['blocks','reduce'],t05:['fixed'],t20:['opposite','games','symmetry','fixed'],t21:['symmetry'],t22:['opposite'],t24:['parity'],g07:['height','similar']};

test('each question offers the method of its problem and three others, each with its reason',()=>{
 const known=new Set(UNITS.map(u=>u.id));
 assert.deepEqual(Object.keys(M.items).sort(),ids.slice().sort());assert.equal(new Set(ids).size,ids.length);
 // Two problems have no method that stands out, so they are not asked.
 // The algebra problems came after these rounds and are in none of them; the page says so.
 assert.deepEqual(Object.keys(PROBLEMS).filter(id=>!M.items[id]&&bankOf(id).id!=='algebra'),['g08','r11']);assert.ok(ids.every(id=>bankOf(id).id!=='algebra'));
 for(const[id,item]of Object.entries(M.items)){
  assert.equal(item.options.length,4,id);assert.equal(new Set(item.options).size,4,id);assert.ok(item.options.every(o=>known.has(o)),id);assert.ok(item.options.includes(right(id)),id);
  assert.deepEqual(Object.keys(item.why),item.options.filter(o=>o!==right(id)),id);
  assert.deepEqual(item.options.filter(o=>(ALSO[id]||[]).includes(o)),[],id+': this method works as well');
  const answer=PROBLEMS[id].choices[K.LETTERS.indexOf(PROBLEMS[id].answer)],quoted=new RegExp('(?<![\\d/.√])'+answer.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\d/]|\\.\\d)');
  for(const t of[item.clue,...Object.values(item.why)]){
   assert.ok(t.length>=25&&t.length<=260&&/[.”]$/.test(t)&&!/\s{2}|undefined/.test(t),id+': '+t);
   // The answer is never given away: the number stands in such a sentence only if the problem itself names it.
   if(quoted.test(t))assert.ok(quoted.test(PROBLEMS[id].text),`${id} names the answer ${answer}: ${t}`);}
 }
 for(const id of Object.keys(ALSO))assert.ok(M.items[id],id);
});

test('the rounds mix the banks: examples first, then practice problems, and never one method after itself',()=>{
 const kind=id=>PROBLEMS[id].kind;
 assert.deepEqual(M.rounds.map(r=>r.problems.length),[12,12,12,12,11,11]);
 assert.deepEqual([...new Set(M.rounds.slice(0,2).flatMap(r=>r.problems).map(kind))],['example']);assert.deepEqual([...new Set(M.rounds.slice(2).flatMap(r=>r.problems).map(kind))],['practice']);
 assert.equal(ids.filter(id=>kind(id)==='example').length,UNITS.length-BANKS.algebra.units.length,'every worked example of the three older banks is asked');
 for(const r of M.rounds){for(const b of Object.values(BANKS).filter(b=>b.id!=='algebra')){const n=r.problems.filter(id=>bankOf(id)===b).length;assert.ok(n===3||n===4,r.id+' '+b.id);}
  for(const place of[0,1,2,3]){const n=r.problems.filter(id=>M.items[id].options[place]===right(id)).length;assert.ok(n<=3,`${r.id}: the right method stands ${n} times at place ${place+1}`);}}
 ids.forEach((id,i)=>{if(i)assert.notEqual(bankOf(id),bankOf(ids[i-1]),id);for(const next of ids.slice(i+1,i+5))assert.notEqual(right(id),right(next),id+' and '+next);});
 const places=ids.map(id=>M.items[id].options.indexOf(right(id)));assert.ok(places.every((p,i)=>i<2||p!==places[i-1]||p!==places[i-2]),'the same place three times in a row');
 // Every method is offered where it does not help as well, so its name alone never gives it away.
 for(const u of UNITS.filter(u=>!BANKS.algebra.units.includes(u)))assert.ok(ids.some(id=>right(id)!==u.id&&M.items[id].options.includes(u.id)),u.id);
});

test('choices are saved apart from the answers, and a record that was changed is refused',()=>{
 const rec=K.fresh(),[a,b]=ids;
 assert.equal(K.chooseMethod(rec,BANKS,M,a,UNITS.find(u=>!M.items[a].options.includes(u.id)).id),null,'a method that was not offered');assert.equal(K.chooseMethod(rec,BANKS,M,'g08','twoways'),null);assert.equal(rec.methods,undefined,'nothing is written for it');
 assert.deepEqual(K.chooseMethod(rec,BANKS,M,a,wrong(a),at(1,'09:00')),{choice:wrong(a),right:false,version:M.version,bank:bankOf(a).version,at:at(1,'09:00')});
 K.chooseMethod(rec,BANKS,M,a,right(a),at(1,'09:01'));K.chooseMethod(rec,BANKS,M,b,right(b),at(1,'09:02'));
 assert.deepEqual(rec.banks,{},'no answer is written');const saved=copy(rec);assert.deepEqual(K.hydrate(copy(saved),BANKS,M),saved);
 const old=K.fresh();assert.ok(K.hydrate(copy(old),BANKS,M),'a record from before these rounds');
 assert.equal(K.hydrate(copy(saved),BANKS),null,'not read without the questions');
 const bad=[r=>{r.methods.answers[a][0].right=true;},r=>{r.methods.answers[a][0].choice='nothing';},r=>{r.methods.answers[a][0].version='contest-methods-0';},r=>{r.methods.answers[a][0].bank='contest-thinking-1';},r=>{r.methods.answers[a][0].at='yesterday';},r=>{r.methods.answers[a]=[];},r=>{r.methods.answers.x99=r.methods.answers[a];},r=>{r.methods.answers=null;},r=>{r.methods=[];},r=>{r.methods.met={[a]:[{bank:'contest-thinking-1',at:at(1,'09:00')}]};},r=>{r.methods.met={[a]:[]};}];
 for(const change of bad){const r=copy(saved);change(r);assert.equal(K.hydrate(r,BANKS,M),null,String(change));}
});

test('the first choice counts, and problems met before it are counted apart',()=>{
 const rec=K.fresh(),[a,b,c,d]=M.rounds[2].problems,ex=M.rounds[0].problems[0],all=[a,b,c,d];
 K.chooseMethod(rec,BANKS,M,a,wrong(a),at(2,'10:00'));K.chooseMethod(rec,BANKS,M,a,right(a),at(2,'10:01'));
 // b was practised the day before, and the example was read; c is practised only afterwards.
 K.practise(rec,bankOf(b),b,{choice:PROBLEMS[b].answer,sure:95}).at=at(1,'10:00');K.chooseMethod(rec,BANKS,M,b,right(b),at(2,'10:02'));
 K.chooseMethod(rec,BANKS,M,c,right(c),at(2,'10:03'));K.practise(rec,bankOf(c),c,{choice:PROBLEMS[c].answer,sure:95}).at=at(3,'10:00');
 const s=K.methodSummary(rec,BANKS,all);assert.deepEqual([s.total,s.done,s.right,s.fresh],[4,3,2,{count:2,right:1}]);assert.deepEqual(s.rows.map(r=>[r.id,r.right,r.seen]),[[a,false,null],[b,true,'practice'],[c,true,null],[d,null,null]]);
 K.example(rec,bankOf(ex),ex,{shown:2});rec.banks[bankOf(ex).id].examples[ex].at=at(1,'11:00');K.chooseMethod(rec,BANKS,M,ex,right(ex),at(2,'11:00'));assert.equal(K.methodSummary(rec,BANKS,[ex]).rows[0].seen,'example');
 // A round started over: the choices go, and that the problems were met stays, with the time of the first meeting.
 assert.equal(K.clearMethods(rec,M.rounds[3].problems),false,'nothing to clear');assert.equal(K.clearMethods(rec,M.rounds[2].problems),true);assert.deepEqual(Object.keys(rec.methods.answers),[ex]);
 assert.deepEqual(rec.methods.met[a],[{bank:bankOf(a).version,at:at(2,'10:00')}]);assert.ok(K.hydrate(copy(rec),BANKS,M));
 K.chooseMethod(rec,BANKS,M,a,right(a),at(4,'10:00'));const again=K.methodSummary(rec,BANKS,all);assert.deepEqual([again.done,again.right,again.fresh.count,again.rows[0].seen],[1,1,0,'method']);
 // A second clearing keeps the earlier time.
 K.clearMethods(rec,[a]);assert.deepEqual(rec.methods.met[a],[{bank:bankOf(a).version,at:at(2,'10:00')}]);
});

test('a timed set says which of its problems were met in the method rounds',()=>{
 const rec=K.fresh(),bank=BANKS.thinking,set=bank.sets[0],[a,b,c]=set.problems;
 K.chooseMethod(rec,BANKS,M,a,wrong(a),at(1,'09:00'));K.chooseMethod(rec,BANKS,M,b,right(b),at(1,'09:01'));K.clearMethods(rec,[b]);
 K.practise(rec,bank,b,{choice:PROBLEMS[b].answer,sure:95}).at=at(1,'09:30');K.chooseMethod(rec,BANKS,M,c,right(c),at(3,'09:00'));
 const run=K.startSet(rec,bank,set.id,at(2,'10:00'));K.finishSet(run,at(2,'10:05'));
 const seen=K.seenBefore(rec,bank,run);assert.deepEqual(seen,{[a]:'method',[b]:'practice'},'practice is named first; a choice made after the start does not count');
 const report=K.setReport(bank,run,seen);assert.equal(report.fresh.count,set.problems.length-2);assert.match(K.metText(report),/^You had met 2 of these \d+ problems before this set \(1 in practice and 1 in the method rounds\)\./);
 assert.match(K.markdown(rec,BANKS,M),/Met before in the method rounds\./);
 // Worked examples are not in timed sets, so rounds 1 and 2 leave the sets as they are.
 const used=new Set(Object.values(BANKS).flatMap(x=>x.sets.flatMap(s=>s.problems)));assert.ok(M.rounds.slice(0,2).every(r=>r.problems.every(id=>!used.has(id))));
});

test('finding the method and working it out are told apart',()=>{
 const rec=K.fresh(),[a,b,c,d,e,f]=M.rounds[2].problems,answer=(id,ok,blank=false)=>K.practise(rec,bankOf(id),id,{choice:ok?PROBLEMS[id].answer:K.LETTERS.find(x=>x!==PROBLEMS[id].answer),sure:95,blank});
 for(const[id,found,ok]of[[a,1,1],[b,1,0],[c,0,1],[d,0,0]]){K.chooseMethod(rec,BANKS,M,id,found?right(id):wrong(id));answer(id,ok);}
 K.chooseMethod(rec,BANKS,M,b,wrong(b));answer(b,true);// later tries do not count
 K.chooseMethod(rec,BANKS,M,e,right(e));answer(e,true,true);// a blank is not a right answer
 K.chooseMethod(rec,BANKS,M,f,right(f));// no answer yet
 const n=x=>x.map(y=>y.id).sort(),r=K.methodCompare(rec,BANKS);assert.equal(r.count,5);assert.deepEqual([n(r.both),n(r.method),n(r.answer),n(r.neither)],[[a],[b,e].sort(),[c],[d]]);
 const md=K.markdown(rec,BANKS,M);assert.match(md,/## Choose the method first/);assert.match(md,/### Round 3: 4 of 6 right on the first choice/);assert.match(md,/5 practice problems have both[\s\S]*- Method right, answer right: 1\n- Method right, answer wrong or blank: 2\n- Method not found, answer right: 1\n- Neither: 1\n/);
 assert.doesNotMatch(K.markdown(K.fresh(),BANKS,M),/Choose the method/);assert.doesNotMatch(md,/undefined/);
});

test('the stand-in bank has no method rounds, and the engine works without them',()=>{
 assert.equal(FIX.METHODS,undefined);const rec=K.fresh();K.practise(rec,FIX.BANKS.thinking,'f02',{choice:'C',sure:95});
 assert.ok(K.hydrate(copy(rec),FIX.BANKS,null));assert.match(K.markdown(rec,FIX.BANKS),/Problem 2/);
});
