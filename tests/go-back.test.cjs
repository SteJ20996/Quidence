'use strict';
// Going back to questions already done, and clearing a practice to do it again
// (review/go-back-and-start-over-20261229.md): the shared controls, the three lesson engines, a lesson page, the
// foundation checks and the contest record. Each page's own suite plays the rest.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const F=require('../assets/check-flow.js'),Element=require('./foundation-dom.cjs'),lesson=require('./course-dom.cjs');
const copy=x=>JSON.parse(JSON.stringify(x));
test('the row of questions: done and reached ones open, later ones stay closed, and an empty row draws nothing',()=>{
 const html=F.trail({at:1,items:[{done:true,open:true},{done:false,open:true,label:'Question 2: <b>'},{done:false,open:false}]});
 assert.match(html,/← Previous question/);assert.match(html,/Clear and start over/);assert.match(html,/data-q-go="0" aria-label="Question 1, done">1<span aria-hidden="true"> ✓<\/span>/);
 assert.match(html,/data-q-go="1" aria-label="Question 2: &lt;b&gt;" aria-current="step">2</);assert.match(html,/data-q-go="2" aria-label="Question 3" disabled>3</);
 assert.doesNotMatch(F.trail({at:0,items:[{open:true}]}),/data-q-back/);assert.match(F.trail({at:0,report:true}),/Back to my report/);assert.equal(F.trail({over:false}),'');
 assert.doesNotMatch(html,/optional/i);
});
test('starting over asks first, says what goes and what stays, and clears only after a yes',()=>{
 const body=new Element('body'),before=globalThis.document;globalThis.document={body,activeElement:null,createElement:t=>new Element(t)};let times=0;
 try{
  F.startOver({title:'Clear this?',clears:'A <goes>.',keeps:'B stays.'},()=>times++);const box=body.children[0];assert.equal(box.open,true);assert.match(box.innerHTML,/A &lt;goes&gt;\./);assert.match(box.innerHTML,/B stays\./);
  assert(box.innerHTML.indexOf('Keep my answers')<box.innerHTML.indexOf('data-q-clear'),'The safe choice comes first');box.querySelector('[data-q-keep]').onclick();assert.equal(box.open,false);assert.equal(times,0);
  box.querySelector('[data-q-clear]').onclick();assert.equal(times,1);box.events.close();assert.equal(body.children.length,0);
 }finally{if(before===undefined)delete globalThis.document;else globalThis.document=before;}
});
const ENGINES={
 'shared course engine':()=>{const C=require('../courses/accounting/content.js');return{C,E:require('../assets/course-engine.js').create(C)};},
 Calculus:()=>({C:require('../modules/ad01/dist/content.js'),E:require('../modules/ad01/dist/engine.js')}),
 'Game Theory':()=>({C:require('../modules/ac01/dist/content.js'),E:require('../modules/ac01/dist/engine.js')})};
for(const[name,load]of Object.entries(ENGINES))test(name+': clearing a lesson removes its answers only, and later answers are not reported as first thoughts',()=>{
 const{C,E}=load(),state=E.fresh(),ids=i=>[C.LESSONS[i].predict.id,...C.LESSONS[i].checks.map(t=>t.id)],answer={choices:['unsure'],explanation:'Because.',otherHelp:false};
 for(const i of[0,1]){state.lessonIndex=i;state.lessons[i].seenSteps=[0,1];for(const id of ids(i)){E.update(state,id,copy(answer));assert(E.submit(state,id,id===ids(i)[0]?'predict':'check'));}}
 E.showAnswer?.(state,ids(0)[1]);const other=JSON.stringify(ids(1).map(id=>state.records[id]));
 assert.equal(E.started(state,0),true);E.clearLesson(state,0);
 assert(ids(0).every(id=>!state.records[id]),'The answers of the lesson are gone');assert.equal(JSON.stringify(ids(1).map(id=>state.records[id])),other,'The other lesson is as it was');
 assert.deepEqual(state.lessons[0].seenSteps,[]);assert.equal(state.stage,'predict');assert.equal(E.started(state,0),false);
 assert(E.hydrate(copy(state)),'The record still loads');assert.equal(state.events.filter(e=>e.type==='lesson_cleared').length,1);
 E.update(state,ids(0)[0],copy(answer));assert(E.submit(state,ids(0)[0],'predict'));assert.equal(state.records[ids(0)[0]].submissions[0].support.lessonSeen,true,'The lesson had been read before this first thought');
 assert(E.hydrate(copy(state)));const bad=copy(state);bad.events.find(e=>e.type==='lesson_cleared').feedbackSeen='all';assert.equal(E.hydrate(bad),null);
});
test('a lesson page: earlier questions and parts open again with what was saved, and the lesson can be cleared',()=>{
 const h=lesson('accounting'),press=(s,where=h.app)=>{const e=where.querySelector(s);assert(e,'Missing '+s);if(e.onclick)e.onclick();else h.app.events.click({target:e,preventDefault(){}});};
 const go=()=>{h.submit();h.submit();};h.click('start');h.choose('unsure');h.input('explanation','First idea.');go();for(let i=0;i<4;i++){h.app.querySelector('[data-action="skip-step-prediction"]')&&h.click('skip-step-prediction');h.click('next-step');}
 h.choose('unsure');go();assert.equal(h.saved().questionIndex,1);press('[data-q-back]');assert.equal(h.saved().questionIndex,0);assert.match(h.app.innerHTML,/Answer (?:and reason )?saved\./);
 press('[data-phase="predict"]');assert.equal(h.saved().stage,'predict');assert.equal(h.app.querySelector('[name="explanation"]').value,'First idea.');
 // An answer changed on the way is saved as its latest version, so the record always loads.
 h.input('explanation','A second idea.');press('[data-phase="check"]');assert(h.E.hydrate(h.saved()));assert.equal(h.saved().records[h.C.LESSONS[0].predict.id].submissions.at(-1).answer.explanation,'A second idea.');
 press('[data-q-over]');const box=h.document.body.children.at(-1);assert.match(box.innerHTML,/Clear lesson 1 and start over\?/);press('[data-q-keep]',box);assert(h.saved().records[h.C.LESSONS[0].predict.id]);press('[data-q-clear]',box);
 assert.equal(h.saved().stage,'predict');assert.equal(h.saved().records[h.C.LESSONS[0].predict.id]?.submissions.length||0,0);assert.equal(h.app.querySelector('[name="explanation"]').value,'');assert(h.E.hydrate(h.saved()));
});
test('a foundation check: every question opens from the row, and starting over keeps the earlier check',()=>{
 const B=require('../assets/foundation-bank.js'),E=require('../assets/foundation-engine.js'),host=new Element('main'),body=new Element('body'),map=new Map(),storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>map.set(k,v)};host.clientWidth=620;
 const document={body,getElementById:id=>host.querySelector('#'+id),createElement:t=>new Element(t)},window={localStorage:storage,document,navigator:{}},context={window,document,localStorage:storage,Blob,URL,setTimeout:f=>f()};vm.createContext(context);
 for(const file of['check-flow.js','subject-foundations.js','additional-foundations.js','foundation-bank.js','foundation-extension.js','foundation-engine.js','foundation-graphs.js','report-tools.js','report-store.js','foundation-app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,'../assets',file),'utf8'),context,{filename:file});
 const c=window.QuidenceFoundationApp.mount(host,{module:'aa01',storage}),press=s=>{const e=host.querySelector(s);assert(e,'Missing '+s);host.events.click({target:e,preventDefault(){}});},n=B.MODULES.aa01.tasks.length;
 press('[data-f-action="resume"]');assert.equal(host.querySelectorAll('[data-q-go]').length,n);assert.equal(host.querySelector('[data-q-over]'),null,'Nothing to clear yet');
 const reason=host.querySelector('[data-f-explanation]');host.querySelector('[data-f-unsure]').checked=true;host.events.input({target:host.querySelector('[data-f-unsure]')});reason.value='Not yet.';host.events.input({target:reason});const send=()=>host.events.submit({target:host.querySelector('[data-f-answer]'),preventDefault(){}});send();send();
 press('[data-q-go="4"]');assert.equal(c.current().index,4);press('[data-q-go="0"]');assert.equal(c.current().index,0);assert.match(host.innerHTML,/Question 1: [^"]*, done/);const old=c.current().id;
 press('[data-q-over]');body.children.at(-1).querySelector('[data-q-clear]').onclick();assert.notEqual(c.current().id,old);assert.equal(c.current().view,'task');assert.equal(c.current().index,0);assert.equal(host.querySelector('[data-f-explanation]').value,'');
 const saved=JSON.parse(map.get(E.SCHEMA));assert(E.hydrate(copy(saved)));assert.equal(saved.modules.aa01.sessions.length,2);assert.equal(saved.modules.aa01.sessions[0].records[B.MODULES.aa01.tasks[0].id].submissions.length,1);
});
test('contest practice: a cleared bank still knows which problems were met, and a set that was started over says so',()=>{
 const K=require('../courses/contest-problems/core.js'),{BANKS}=require('../courses/contest-problems/bank.js'),BANK=BANKS.thinking,rec=K.fresh(),at=t=>'2026-12-28T'+t+':00.000Z',id=BANK.sets[0].problems[0];
 K.practise(rec,BANK,id,{choice:'A',sure:50});rec.banks.thinking.practice[id][0].at=at('09:00');K.practise(rec,BANK,id,{choice:'B',sure:50});K.example(rec,BANK,Object.keys(BANK.problems).find(x=>BANK.problems[x].kind==='example'),{shown:1});
 const run=K.startSet(rec,BANK,BANK.sets[0].id,at('10:00'));K.answerSet(run,id,{choice:'C',sure:50});
 assert.equal(K.clearPractice(rec,BANK),true);const b=rec.banks.thinking;assert.deepEqual(b.practice,{});assert.deepEqual(b.examples,{});assert.equal(b.sets.length,1,'The timed set stays');assert(run.answers[id]);assert.equal(b.met[id][0].at,at('09:00'));assert.equal(b.met[id].length,1);
 assert.deepEqual(K.seenBefore(rec,BANK,run),{[id]:'practice'},'The report of the set still tells a first meeting from a second one');assert(K.hydrate(copy(rec),BANKS));
 assert.equal(K.restartSet(run,at('10:05')),true);assert.deepEqual(run.answers,{});assert.equal(run.startedAt,at('10:05'));assert.equal(run.restarts,1);assert.equal(K.remaining(run,Date.parse(at('10:06'))),run.limit-60);assert(K.hydrate(copy(rec),BANKS));
 K.finishSet(run,at('10:09'));assert.equal(K.restartSet(run),false,'A finished set is not changed');assert.match(K.restartText(K.setReport(BANK,run)),/^You started this set over once/);assert.match(K.markdown(rec,BANKS),/You started this set over once/);
 for(const change of[r=>{r.banks.thinking.met[id]=[];},r=>{r.banks.thinking.met[id][0].at='x';},r=>{r.banks.thinking.met.nothing=[{version:BANK.version,at:at('09:00')}];},r=>{r.banks.thinking.sets[0].restarts=0;}]){const r=copy(rec);change(r);assert.equal(K.hydrate(r,BANKS),null,String(change));}
});

test('a question answered in an earlier wording opens again as it was answered, and can be saved again',()=>{
 // Integrated Science replaced most of its questions. Here a learner answered lesson 1 before that.
 const map=new Map(),C=require('../courses/integrated-science/content.js');let h=lesson('integrated-science',map);h.click('start');
 const press=s=>{const b=h.app.querySelector(s);assert(b,s);h.app.events.click({target:b});},asks=()=>/<legend>(.*?)<\/legend>/.exec(h.app.innerHTML)[1].replace(/&amp;/g,'&'),L=C.LESSONS[0],all=[L.predict,...L.checks],old=all.map(t=>h.E.TASKS[t.replaces?.[0]||t.id]),i=old.findIndex((t,k)=>k&&t.id!==all[k].id),at=new Date().toISOString();
 assert.notEqual(old[0].id,L.predict.id);assert(i>0);
 const put=(state,t,status,k,choices=['1'])=>{const answer={choices,explanation:'Old reason '+k,otherHelp:false};state.records[t.id]={draft:answer,status,feedbackSeen:false,submissions:status==='draft'&&k==='draft'?[]:[{at,answer:{...answer,choices:['1']},result:'revisit',support:{phase:k?'check':'predict',lessonSeen:k!==0,feedbackSeen:false,otherHelp:false}}]};};
 const open=state=>{map.set(h.E.SCHEMA,JSON.stringify(state));h=lesson('integrated-science',map);h.click('open',0);return h;};
 const done=h.saved();old.forEach((t,k)=>put(done,t,'submitted',k));done.lessons[0]={seenSteps:[0,1,2,3],reviewed:true};open(done);assert.equal(h.saved().stage,'review');
 // Back to the first thought: the old wording, with the answer and the reason that were saved.
 press('[data-phase="predict"]');assert.equal(asks(),old[0].prompt);assert.equal(h.app.querySelector('[name="explanation"]').value,'Old reason 0');assert.match(h.app.innerHTML,/earlier wording of this question/);
 h.choose('0',old[0]);h.input('explanation','A better reason.');h.submit();const kept=h.saved().records;assert.equal(kept[old[0].id].submissions.length,2);assert.equal(kept[old[0].id].submissions[1].result,'correct');assert.equal(kept[L.predict.id]?.submissions.length||0,0);assert(h.E.hydrate(h.saved()));
 press('[data-phase="review"]');assert.match(h.app.innerHTML,/You answered an earlier wording of this question/);
 // An answer that was checked, or only begun, before the change waits in the wording it was given to.
 for(const kind of['draft','checked']){const half=JSON.parse(JSON.stringify(done));for(const t of old)delete half.records[t.id];put(half,old[0],'draft',kind);half.lessons[0]={seenSteps:[],reviewed:false};half.view='orientation';half.stage='predict';open(half);
  assert.equal(asks(),old[0].prompt,kind);assert.equal(h.app.querySelector('[name="explanation"]').value,'Old reason '+kind);h.submit();assert.equal(h.saved().records[old[0].id].status,'submitted');}
 // Clearing the lesson leads to the current wording. The first look at an empty question does not hold on to the old one.
 h.E.clearLesson(done,0);open(done);assert.equal(asks(),L.predict.prompt);
 const looked=JSON.parse(JSON.stringify(done));looked.records[old[0].id]={draft:{choices:[],explanation:'',otherHelp:false},status:'draft',feedbackSeen:false,submissions:[]};open(looked);assert.equal(asks(),L.predict.prompt);
});
