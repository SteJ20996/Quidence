'use strict';
// The human review of the contest problems: the review packet, the decisions record, importing decisions from the
// review page, and how a decision reaches the source ledger.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const R=require('../scripts/contest-review.cjs'),{build}=require('../scripts/build-contest-review-packet.cjs'),{readInput,withDay}=require('../scripts/import-contest-review.cjs');
const {BANKS,FIGURES}=require('../courses/contest-problems/bank.js');
const root=path.join(__dirname,'..'),LEDGER=JSON.parse(fs.readFileSync(path.join(root,'review/source-ledger.json'),'utf8'));
const PACKET=R.packet(),byId=new Map(PACKET.map(p=>[p.id,p]));
const decision=(id,over={})=>({taskId:id,fingerprint:byId.get(id).fingerprint,decision:'keep',difficulty:'as-labelled',note:'',at:'2026-12-04T10:00:00.000Z',...over});

test('the packet holds every problem once, the ones to read first at the front',()=>{
 const all=Object.values(BANKS).flatMap(b=>Object.keys(b.problems));
 assert.equal(PACKET.length,104);assert.deepEqual([...PACKET.map(p=>p.id)].sort(),[...all].sort());
 assert.deepEqual(PACKET.slice(0,11).map(p=>p.id),['g24','t02','t14','t05','t17','t06','t18','r06','r22','a30','a10']);
 assert.ok(PACKET.slice(0,11).every(p=>p.lookFirst&&p.lookFirst.length>40));
 assert.ok(PACKET.slice(11).every(p=>p.lookFirst===null));
 // Then geometry, whose screening could not compare figures, the algebra problems, the remainder problems and the
 // thinking problems, each bank by number.
 assert.deepEqual(PACKET.slice(11,34).map(p=>p.id),Array.from({length:23},(_,i)=>'g'+String(i+1).padStart(2,'0')));
 assert.deepEqual(PACKET.slice(34).map(p=>p.bank),[...Array(30).fill('algebra'),...Array(22).fill('remainders'),...Array(18).fill('thinking')]);
 for(const part of[PACKET.slice(34,64),PACKET.slice(64,86),PACKET.slice(86)]){const ns=part.map(p=>p.n);assert.deepEqual(ns,[...ns].sort((a,b)=>a-b));}
});

test('each packet entry carries its ledger fingerprint and the screening that kept it',()=>{
 const ledger=new Map(LEDGER.items.filter(i=>i.family==='contest-problem').map(i=>[i.taskId,i]));
 for(const p of PACKET){
  assert.equal(p.fingerprint,ledger.get(p.id).fingerprint,p.id);assert.equal(p.ledgerId,ledger.get(p.id).id);
  assert.ok(p.screening,p.id+' has a screening entry');assert.ok(fs.existsSync(path.join(root,p.screening.record)));
  assert.ok(p.text&&p.title&&p.unit.title,p.id);
  if(p.bank==='geometry')assert.equal(typeof FIGURES[p.figure],'function',p.id+' has a figure');
  if(p.screening.credited){
   assert.match(p.screening.credited.page,/^https:\/\/artofproblemsolving\.com\/wiki\//);assert.equal(p.screening.credited.copyright,'MAA');
  }else assert.ok(p.screening.nearest.found&&p.screening.nearest.differs&&p.screening.queries.length,p.id);
 }
 assert.deepEqual(PACKET.filter(p=>p.screening.credited).map(p=>p.id).sort(),['t02','t14']);
});

test('the review page is built with its figures and a script that parses',()=>{
 const {page,data}=build(),keys=new Set(PACKET.map(p=>p.figure).filter(Boolean));
 assert.deepEqual(JSON.parse(data),PACKET);
 assert.equal((page.match(/<template id="fig-/g)||[]).length,keys.size);
 assert.ok(!page.includes('<!--FIGURES-->')&&!page.includes('/*FIGURE_CSS*/'));
 assert.match(page,/\n\.fig-path\{/);assert.doesNotMatch(page,/\.figure\{max-width:100%\}/,'the phone rule of the contest page stays out');
 assert.match(page,/<title>Contest Problem Review<\/title>/);
 const scripts=[...page.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
 assert.equal(scripts.length,1);assert.doesNotThrow(()=>new Function(scripts[0]));
 // Values from packet.json and the database are set as text; the page has no innerHTML sink.
 assert.doesNotMatch(scripts[0],/innerHTML|insertAdjacentHTML|outerHTML/);
});

test('the decisions record is valid, and no problem in the banks stands withdrawn',()=>{
 const rec=R.load();
 assert.equal(rec.schema,R.SCHEMA);assert.ok(Array.isArray(rec.decisions));
 for(const d of rec.decisions){assert.deepEqual(R.problems(d),[],JSON.stringify(d));assert.ok(byId.has(d.taskId)||!d.taskId,d.taskId);}
 for(const p of PACKET){const d=R.current(rec.decisions,p.id,p.fingerprint);assert.notEqual(d&&d.decision,'withdraw',p.id+' was withdrawn by a reviewer: remove it from the bank');}
});

test('importing keeps decisions on current problems and refuses the rest',()=>{
 const empty={schema:R.SCHEMA,decisions:[]};
 const incoming=[decision('g24'),decision('t02',{decision:'revise',note:'Use coins.'}),decision('t05',{decision:'withdraw'}),decision('t06',{fingerprint:'0'.repeat(64)}),{...decision('t01'),taskId:'x99'},decision('g01',{decision:'maybe'})];
 const {record,added,refused}=R.merge(empty,incoming,{reviewer:'A. Reviewer',packet:PACKET});
 assert.deepEqual(added.map(d=>d.taskId),['g24','t02']);
 assert.deepEqual(refused.map(r=>r.taskId),['t05','t06','x99','g01']);
 assert.match(refused[0].why,/needs a note/);assert.match(refused[1].why,/earlier version/);
 assert.deepEqual(added[0],{taskId:'g24',ledgerId:'contest-problem:contest-problems:g24',bankVersion:'contest-geometry-1',fingerprint:byId.get('g24').fingerprint,decision:'keep',difficulty:'as-labelled',note:'',reviewer:'A. Reviewer',date:'2026-12-04'});
 // A second import of the same decisions adds nothing; a changed decision is added after the first.
 const again=R.merge(record,incoming.slice(0,2),{reviewer:'A. Reviewer',packet:PACKET});
 assert.equal(again.added.length,0);assert.deepEqual(again.same,['g24','t02']);
 const changed=R.merge(record,[decision('t02',{at:'2026-12-05T09:00:00Z'})],{reviewer:'A. Reviewer',packet:PACKET});
 assert.equal(changed.record.decisions.length,3);
 assert.equal(R.current(changed.record.decisions,'t02',byId.get('t02').fingerprint).decision,'keep');
 // The page's local date is preferred to the UTC timestamp.
 assert.equal(withDay([{at:'2026-12-05T02:00:00Z',day:'2026-12-04'}])[0].at,'2026-12-04');
 // A reviewer's name is required, and nothing from the page's account ids reaches the record.
 assert.ok(R.merge(empty,[decision('g24')],{reviewer:' ',packet:PACKET}).refused.length===1);
 assert.ok(!JSON.stringify(record).includes('u_'));
});

test('a decision reaches the ledger only on the fingerprint it was made on',()=>{
 const fp=byId.get('g24').fingerprint,keep={taskId:'g24',fingerprint:fp,decision:'keep',difficulty:'harder',note:'',reviewer:'A. Reviewer',date:'2026-12-04'};
 const s=R.sourceReview([keep],'g24',fp,R.SCREENINGS.geometry);
 assert.equal(s.status,'human-review-keep');assert.equal(s.reviewer,'A. Reviewer');assert.deepEqual(s.evidence,[R.SCREENINGS.geometry,R.FILE]);
 assert.match(s.next,/Not a legal clearance/);
 assert.equal(R.sourceReview([keep],'g24','b'.repeat(64),R.SCREENINGS.geometry),null,'an edited problem is undecided');
 const later={...keep,decision:'revise',note:'Change the table to 3 by 1.',date:'2026-12-06'};
 assert.equal(R.sourceReview([later,keep],'g24',fp,'x').status,'human-review-revise');
 // The ledger as committed agrees with the record.
 const rec=R.load();
 for(const i of LEDGER.items.filter(i=>i.family==='contest-problem')){const d=R.current(rec.decisions,i.taskId,i.fingerprint);assert.equal(i.sourceReview.status,d?R.STATUS[d.decision]:'not-cleared',i.taskId);}
});

test('decisions are read from the page download or from saved documents',()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'contest-review-'));
 try{
  const file=path.join(dir,'export.json');
  fs.writeFileSync(file,JSON.stringify({schema:'quidence-review-export-1',decisions:[decision('g24')]}));
  assert.deepEqual(readInput(file).map(d=>d.taskId),['g24']);
  fs.writeFileSync(path.join(dir,'bad.json'),JSON.stringify({decisions:[]}));
  assert.throws(()=>readInput(path.join(dir,'bad.json')),/Not a decisions file/);
  const docs=path.join(dir,'docs','decisions');fs.mkdirSync(docs,{recursive:true});
  const {taskId,...body}=decision('t14',{by:'u_x',history:[]});
  fs.writeFileSync(path.join(docs,'t14.json'),JSON.stringify(body));
  fs.writeFileSync(path.join(docs,'t17.json'),JSON.stringify({data:decision('t17')}));
  assert.deepEqual(readInput(path.join(dir,'docs')).map(d=>d.taskId+':'+d.decision).sort(),['t14:keep','t17:keep']);
 }finally{fs.rmSync(dir,{recursive:true,force:true});}
});
