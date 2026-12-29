'use strict';
const test=require('node:test'),assert=require('node:assert/strict');
const B=require('../assets/foundation-bank.js'),E=require('../assets/foundation-engine.js'),S=require('../assets/report-store.js');
function answer(t,reason='I used the given quantities and checked my calculation.'){return{...E.blank(t),values:Object.fromEntries(t.fields.map(f=>[f.id,f.kind==='multi'?[...f.answer]:String(f.answer)])),explanation:reason};}
function complete(module){const p=E.fresh(),s=E.createSession(p,module);for(const t of E.tasks(s)){E.edit(s,t,answer(t));assert.equal(E.submit(s,t).ok,true);}s.view='report';s.events.push({type:'report_opened',at:new Date().toISOString()});return{p,s};}
test('an answer is saved with or without a reason, never incomplete; uncertainty is missing evidence with a retained reason',()=>{
 const p=E.fresh(),s=E.createSession(p,'aa01'),t=E.task(s);const a=answer(t,' ');E.edit(s,t,a);assert.equal(E.submit(s,t).ok,true);assert.equal(E.last(s,t).objective.state,'matched');let o=E.observations(s)[0];assert.equal(o.explanationWritten,false);assert.equal(o.attempts,1);
 // The reason written next is part of the same answer; a changed answer is another attempt.
 E.edit(s,t,{...a,explanation:'I compared them on a number line.'});assert.equal(E.submit(s,t).ok,true);o=E.observations(s)[0];assert.equal(o.explanationWritten,true);assert.equal(o.attempts,1);assert.equal(E.record(s,t).submissions[0].answer.explanation,' ','The first saved answer is not rewritten');
 assert.equal(E.answerShown(s,t),false);assert.equal(E.last(s,t).feedbackSeen,false);E.showAnswer(s,t);E.showAnswer(s,t);assert.equal(s.events.filter(e=>e.type==='answer_shown').length,1);assert(E.hydrate(JSON.parse(JSON.stringify(p))),'The record with an opened answer still loads');
 a.explanation='I do not understand how to compare negatives.';a.values.greater='';E.edit(s,t,a);assert.equal(E.submit(s,t).ok,false);a.unsure=true;E.edit(s,t,a);assert.equal(E.submit(s,t).ok,true);assert.equal(E.last(s,t).objective.state,'unsure');assert.equal(E.last(s,t).answer.explanation,a.explanation);assert.equal(E.last(s,t).feedbackSeen,true,'Saved after the answer was opened');
});
test('signed decimal and fraction input is equivalent without executing expressions or accepting zero denominators',()=>{assert.equal(E.numeric('−3/4'),-.75);assert.equal(E.numeric(' 2 / -3 '),-2/3);assert.equal(E.numeric('.5'),.5);for(const text of ['','1/0','NaN','Infinity','2+3','alert(1)','1e999'])assert.equal(E.numeric(text),null);const t=B.MODULES.aa01.tasks[2],a=answer(t);a.values.sum='3/4';assert.equal(E.evaluate(t,a).state,'matched');a.values.sum='';assert.equal(E.evaluate(t,a).state,'recheck');});
test('all nine completed sessions restore and export the exact questions, original reasons, and support context',()=>{
 for(const module of Object.keys(B.MODULES)){const{p,s}=complete(module);assert.ok(E.hydrate(p));assert.equal(E.done(s),true);const out=E.portable(s);assert.equal(out.taskDefinitions.length,15);assert.equal(out.observations.length,15);assert.ok(out.observations.every(x=>x.explanationReview===null));assert.match(E.markdown(s),/teacher or tutor/);assert.match(E.markdown(s),/Reasoning prompt:/);assert.match(E.markdown(s),/Other help reported:/);}
});
test('revisions preserve first answers, earlier feedback and attempt-specific human reviews',()=>{
 const{p,s}=complete('ad01'),t=E.tasks(s)[0],first=JSON.stringify(s.records[t.id].submissions[0]);assert.ok(E.review(s,t,2,'The explanation separates nearby values from the point.'));const revised=answer(t,'我重新检查了附近的规则。');revised.values.limit='5';revised.otherHelp=true;s.view='task';E.edit(s,t,revised);assert.equal(E.done(s),false);assert.equal(E.submit(s,t).ok,true);assert.equal(E.last(s,t).feedbackSeen,true);assert.equal(E.last(s,t).answer.otherHelp,true);assert.equal(E.last(s,t).objective.state,'recheck');assert.equal(E.latestReview(s,t),null);assert.equal(JSON.stringify(s.records[t.id].submissions[0]),first);assert.equal(s.records[t.id].reviews.length,1);assert.ok(E.hydrate(p));
});
test('separate checks and subjects keep previous reports and unfinished drafts',()=>{const{p,s}=complete('ab01');const before=JSON.stringify(s);const second=E.createSession(p,'ab01'),t=E.task(second);E.edit(second,t,{...E.blank(t),explanation:'I am still working on the horizontal change.'});const third=E.createSession(p,'ac01');assert.equal(p.modules.ab01.sessions.length,2);assert.equal(p.modules.ac01.sessions.length,1);assert.equal(JSON.stringify(p.modules.ab01.sessions[0]),before);assert.notEqual(second.id,third.id);const restored=E.hydrate(p);assert.equal(E.session(restored,'ab01').records[t.id].draft.explanation,'I am still working on the horizontal change.');});
test('impossible state, altered scoring, duplicate sessions and invalid reviews are rejected without modifying the input',()=>{const{p}=complete('ac01');for(const edit of [x=>x.modules.ac01.sessions[0].records['ac-f01'].submissions[0].objective.state='recheck',x=>x.modules.ac01.active='missing',x=>x.modules.ac01.sessions.push(x.modules.ac01.sessions[0]),x=>x.bankVersion='other',x=>x.modules.ac01.sessions[0].records['ac-f01'].reviews.push({submission:99,points:2,note:'invalid',at:new Date().toISOString()})]){const bad=structuredClone(p);edit(bad);const before=JSON.stringify(bad);assert.equal(E.hydrate(bad),null);assert.equal(JSON.stringify(bad),before);}const incomplete=E.fresh();E.createSession(incomplete,'aa01').view='report';assert.equal(E.hydrate(incomplete),null);});
test('report archive keeps all subjects and immutable revisions while avoiding timestamp-only duplicates',()=>{
 const map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};
 for(const module of Object.keys(B.MODULES)){const{s}=complete(module),payload=E.portable(s);assert.equal(S.save(module,payload,s.id,storage).ok,true);payload.exportedAt='changed timestamp';assert.equal(S.save(module,payload,s.id,storage).changed,false);payload.session.records[E.tasks(s)[0].id].submissions[0].answer.explanation='A later report explanation.';assert.equal(S.save(module,payload,s.id,storage).changed,true);}
 const archive=S.read(storage).data;assert.equal(archive.items.length,18);assert.ok(archive.items.every(x=>x.versions.length===2));assert.ok(archive.items.every(x=>x.versions[0].payload.session.records[x.versions[0].payload.taskDefinitions[0].id].submissions[0].answer.explanation!=='A later report explanation.'));
});
test('unreadable report data and full storage are preserved with an explicit failure result',()=>{const map=new Map([[S.KEY,'{corrupt']]),storage={getItem:k=>map.get(k),setItem:(k,v)=>map.set(k,v)};assert.equal(S.save('aa01',{test:1},'sample',storage).ok,false);assert.equal(map.get(S.KEY),'{corrupt');const denied={getItem:()=>null,setItem(){throw Error('quota');}};assert.equal(S.save('aa01',{test:1},'sample',denied).ok,false);});
test('next checks retain explanation concerns and support conditions without inventing a weakness for matching answers',()=>{
 const{s}=complete('ab01'),last=E.tasks(s).at(-1);assert.deepEqual(E.nextChecks(s),[]);assert.equal(E.review(s,last,0,'The answer matches, but the reason does not check both equations.'),true);let next=E.nextChecks(s);assert.deepEqual(next.map(o=>o.id),[last.id]);assert.match(next[0].followupReasons.join(' '),/local explanation review/);
 const revised=answer(last,'Both equations now check.');revised.otherHelp=true;E.edit(s,last,revised);E.submit(s,last);assert.equal(E.latestReview(s,last),null);next=E.nextChecks(s);assert.match(next.at(-1).followupReasons.join(' '),/Other help was reported/);assert.match(next.at(-1).followupReasons.join(' '),/after its answer or a report was opened/);assert.doesNotMatch(next.at(-1).followupReasons.join(' '),/asks for a revised reason/);
 for(const module of Object.keys(B.MODULES)){const session=complete(module).s,report=E.portable(session);assert.equal(report.scopeReview.groups.length,5);assert.ok(report.scopeReview.notChecked.length);assert.ok(report.scopeReview.suppliedInformation.every(x=>E.tasks(session).some(t=>t.id===x.task)));assert.match(E.markdown(session),/Not checked in these 15 questions/);}
});

test('foundation bank 2 revises only bl-f10, and a check saved with bank 1 keeps its original question and answers',()=>{
 const V1='cluevera-foundations-1',old=B.HISTORY[V1],V2=B.HISTORY['cluevera-foundations-2'],X=require('../assets/foundation-extension.js');
 assert.ok(V2,'bank 2 is kept in the history');
 // Every other question, and every module's settings, is carried over as published.
 for(const[id,m]of Object.entries(old)){const now=V2[id];assert.deepEqual({...now,tasks:null},{...m,tasks:null},id);
  for(const t of m.tasks){const u=now.tasks.find(x=>x.id===t.id);if(t.id!=='bl-f10'){assert.deepEqual(u,t,t.id);continue;}
   const{prompt,solution,...rest}=u,{prompt:p0,solution:s0,...rest0}=t;assert.deepEqual(rest,rest0,'fields and answers are unchanged');assert.notEqual(prompt,p0);assert.notEqual(solution,s0);}}
 const t0=old['basic-logic'].tasks.find(t=>t.id==='bl-f10'),t1=V2['basic-logic'].tasks.find(t=>t.id==='bl-f10');
 assert.match(t0.prompt,/^A sign says, “Children under 12 ride free\.”/);assert.match(t1.prompt,/in full: “Children under 12 ride free; everyone else pays\.”/);assert.match(t1.solution,/sufficient condition for riding free, not a necessary one/);
 // A Basic Logic check taken before this change: its record names bank 1.
 const E1=E.forBank({VERSION:V1,MODULES:old,SOURCE_FILES:B.SOURCE_FILES},X,E.settings),p=E1.fresh(),s=E1.createSession(p,'basic-logic');
 for(const t of E1.tasks(s)){E1.edit(s,t,answer(t,t.id==='bl-f10'?'My own words about the sign, kept exactly.':undefined));assert.equal(E1.submit(s,t).ok,true);if(t.id==='bl-f10')break;}
 const saved=JSON.parse(JSON.stringify(p)),restored=E.hydrate(saved);assert(restored,'a bank 1 record is accepted');
 const r=restored.modules['basic-logic'].sessions[0];assert.equal(r.bankVersion,V1);assert.deepEqual(restored.modules['basic-logic'],saved.modules['basic-logic'],'answers are not rewritten');
 const shown=E.tasks(r).find(t=>t.id==='bl-f10');assert.equal(shown.prompt,t0.prompt,'the saved check still shows the question it was taken with');
 assert.equal(E.last(r,shown).answer.explanation,'My own words about the sign, kept exactly.');
 // A new check uses the current bank, which keeps the revised question.
 const n=E.createSession(restored,'basic-logic');assert.equal(n.bankVersion,B.VERSION);assert.equal(E.tasks(n).find(t=>t.id==='bl-f10').prompt,t1.prompt);
});
test('foundation bank 3 rewords only the first sentence of p2-f08\'s solution; checks saved with bank 2 keep the published one',()=>{
 const V2='cluevera-foundations-2',old=B.HISTORY[V2],V3=B.HISTORY['cluevera-foundations-3'],X=require('../assets/foundation-extension.js');
 assert.ok(V3,'bank 3 is kept in the history');
 for(const[id,m]of Object.entries(old)){const now=V3[id];assert.deepEqual({...now,tasks:null},{...m,tasks:null},id);
  for(const t of m.tasks){const u=now.tasks.find(x=>x.id===t.id);if(t.id!=='p2-f08'){assert.deepEqual(u,t,t.id);continue;}
   const{solution,...rest}=u,{solution:s0,...rest0}=t;assert.deepEqual(rest,rest0,'prompt, fields and answers are unchanged');
   assert.match(s0,/^1\/Req = 1\/6 \+ 1\/3 = 1\/2, so Req = 2 Ω\. /);assert.match(solution,/^The reciprocals add: 1\/6 \+ 1\/3 = 1\/2, so Req = 2 Ω\. /);
   assert.equal(solution.replace(/^The reciprocals add: /,''),s0.replace(/^1\/Req = /,''),'only the opening words change');}}
 // A Physics 2 check taken with bank 2 still shows the solution it was given; a new check shows the reworded one.
 const E2=E.forBank({VERSION:V2,MODULES:old,SOURCE_FILES:B.SOURCE_FILES},X,E.settings),p=E2.fresh(),s=E2.createSession(p,'physics-2');
 for(const t of E2.tasks(s)){E2.edit(s,t,answer(t,t.id==='p2-f08'?'Kept as I wrote it.':undefined));assert.equal(E2.submit(s,t).ok,true);if(t.id==='p2-f08')break;}
 const saved=JSON.parse(JSON.stringify(p)),restored=E.hydrate(saved);assert(restored,'a bank 2 record is accepted');
 const r=restored.modules['physics-2'].sessions[0];assert.equal(r.bankVersion,V2);assert.deepEqual(restored.modules['physics-2'],saved.modules['physics-2'],'answers are not rewritten');
 const shown=E.tasks(r).find(t=>t.id==='p2-f08');assert.match(shown.solution,/^1\/Req = /,'the saved check keeps the published solution');assert.equal(E.last(r,shown).answer.explanation,'Kept as I wrote it.');
 const n=E.createSession(restored,'physics-2');assert.equal(n.bankVersion,B.VERSION);assert.match(E.tasks(n).find(t=>t.id==='p2-f08').solution,/^The reciprocals add: /);
});
test('foundation bank 4 divides with ÷ in ae-f09\'s prompt only; checks saved with bank 3 keep the published one',()=>{
 const V3='cluevera-foundations-3',old=B.HISTORY[V3],X=require('../assets/foundation-extension.js');
 assert.equal(B.VERSION,'cluevera-foundations-4');assert.deepEqual(Object.keys(B.HISTORY),['cluevera-foundations-1','cluevera-foundations-2',V3]);
 for(const[id,m]of Object.entries(old)){const now=B.MODULES[id];assert.deepEqual({...now,tasks:null},{...m,tasks:null},id);
  for(const t of m.tasks){const u=now.tasks.find(x=>x.id===t.id);if(t.id!=='ae-f09'){assert.deepEqual(u,t,t.id);continue;}
   const{prompt,...rest}=u,{prompt:p0,...rest0}=t;assert.deepEqual(rest,rest0,'fields, answers and solution are unchanged');
   assert.match(p0,/Find z = \(score − mean\)\/standard deviation\.$/);assert.match(prompt,/Find z = \(score − mean\) ÷ standard deviation\.$/);
   assert.equal(prompt.replace(' ÷ ','/'),p0,'only the division sign changes');}}
 // A Statistics check taken with bank 3 still shows the prompt it was given; a new check shows the ÷ one.
 const E3=E.forBank({VERSION:V3,MODULES:old,SOURCE_FILES:B.SOURCE_FILES},X,E.settings),p=E3.fresh(),s=E3.createSession(p,'ae01');
 for(const t of E3.tasks(s)){E3.edit(s,t,answer(t,t.id==='ae-f09'?'Kept as I wrote it.':undefined));assert.equal(E3.submit(s,t).ok,true);if(t.id==='ae-f09')break;}
 const saved=JSON.parse(JSON.stringify(p)),restored=E.hydrate(saved);assert(restored,'a bank 3 record is accepted');
 const r=restored.modules.ae01.sessions[0];assert.equal(r.bankVersion,V3);assert.deepEqual(restored.modules.ae01,saved.modules.ae01,'answers are not rewritten');
 const shown=E.tasks(r).find(t=>t.id==='ae-f09');assert.match(shown.prompt,/\(score − mean\)\/standard deviation/,'the saved check keeps the published prompt');assert.equal(E.last(r,shown).answer.explanation,'Kept as I wrote it.');
 const n=E.createSession(restored,'ae01');assert.equal(n.bankVersion,B.VERSION);assert.match(E.tasks(n).find(t=>t.id==='ae-f09').prompt,/\(score − mean\) ÷ standard deviation/);
});
test('a learner checks an explanation against four questions; the answer and explanation are never changed',()=>{
 const p=E.fresh(),s=E.createSession(p,'aa01'),t=E.task(s),all={answers:'yes',steps:'partly',why:'notyet',enough:'yes'};
 assert.equal(E.selfCheck(s,t,all),false,'nothing to check before an answer is saved');
 E.edit(s,t,answer(t,'Because −3 is further left on the number line.'));assert.equal(E.submit(s,t).ok,true);
 const before=JSON.stringify(E.record(s,t).submissions);
 assert.equal(E.selfCheck(s,t,{answers:'yes',steps:'partly',why:'notyet'}),false,'all four questions need an answer');
 assert.equal(E.selfCheck(s,t,{...all,why:'maybe'}),false,'only yes, partly or not yet');
 assert.equal(E.selfCheck(s,t,all,'x'.repeat(2001)),false,'a note has a length limit');
 assert.equal(E.selfCheck(s,t,all,'  I did not say why the number line order works.  '),true);
 assert.deepEqual(E.latestSelfCheck(s,t).marks,all);assert.equal(E.latestSelfCheck(s,t).note,'I did not say why the number line order works.');assert.equal(E.latestSelfCheck(s,t).submission,1);
 assert.equal(E.selfCheck(s,t,{...all,why:'yes'}),true,'a later check is added, the earlier one kept');assert.equal(E.record(s,t).selfChecks.length,2);assert.equal(E.latestSelfCheck(s,t).marks.why,'yes');
 assert.equal(JSON.stringify(E.record(s,t).submissions),before,'the saved answer and explanation are unchanged');
 // Records with and without self-checks both restore; a malformed check is refused like any malformed record.
 const saved=JSON.parse(JSON.stringify(p));assert.deepEqual(E.hydrate(saved),saved);
 const plain=JSON.parse(JSON.stringify(p));delete plain.modules.aa01.sessions[0].records[t.id].selfChecks;assert.ok(E.hydrate(plain),'a record from before self-checks restores');
 const bad=JSON.parse(JSON.stringify(p));bad.modules.aa01.sessions[0].records[t.id].selfChecks[0].marks.why='great';assert.equal(E.hydrate(bad),null);
 const late=JSON.parse(JSON.stringify(p));late.modules.aa01.sessions[0].records[t.id].selfChecks[0].submission=2;assert.equal(E.hydrate(late),null,'a check names an attempt that exists');
 // The export lists the checks, with the learner's note quoted as written.
 const md=E.exportBundle?E.exportBundle(s).markdown:E.markdown?E.markdown(s):null;
 if(md!==null){assert.match(md,/Self-check of attempt 1: It answers what the question asks: yes; Each step holds under the given conditions: partly; It says why: the rule, idea or relationship behind each step: not yet; The steps are enough to reach the answer: yes/);assert.match(md,/I did not say why the number line order works\./);}
});
