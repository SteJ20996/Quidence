'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const Element=require('./foundation-dom.cjs'),B=require('../assets/foundation-bank.js'),E=require('../assets/foundation-engine.js'),S=require('../assets/report-store.js'),{shownAsWritten}=require('./as-written.cjs');
const rootPath=path.resolve(__dirname,'..');
function harness(module='aa01',map=new Map(),options={}){
 const host=new Element('main',{id:'foundation-test'});host.clientWidth=options.width||620;
 const body=new Element('body'),blobs=[],downloads=[],storage={getItem:k=>map.get(k)||null,setItem:(k,v)=>{if(options.failSaving)throw Error('quota');map.set(k,v);}};
 const document={body,getElementById:id=>host.id===id?host:host.querySelector('#'+id),createElement:tag=>{const el=new Element(tag);if(tag==='a')el.click=()=>downloads.push(el.download);return el;}};
 const window={localStorage:options.windowStorage||storage,document,navigator:{}},context={window,document,localStorage:storage,Blob,URL:{createObjectURL:b=>{blobs.push(b);return'blob:'+blobs.length;},revokeObjectURL(){}},setTimeout:f=>f()};
 vm.createContext(context);vm.runInContext(require('node:fs').readFileSync(require.resolve('../assets/check-flow.js'),'utf8'),context);for(const file of ['subject-foundations.js','additional-foundations.js','foundation-bank.js','foundation-extension.js','foundation-engine.js','foundation-graphs.js','report-tools.js','report-store.js','foundation-app.js','report-viewer.js'])vm.runInContext(fs.readFileSync(path.join(rootPath,'assets',file),'utf8'),context,{filename:file});
 const controller=window.QuidenceFoundationApp.mount(host,{module,storage});
 function click(action,index){const b=host.all().find(x=>x.dataset.fAction===action&&(index===undefined||x.dataset.index===String(index)));assert.ok(b,'Missing action '+action);if(!b.disabled)host.events.click({target:b,preventDefault(){}});}
 function input(selector,value){const el=host.querySelector(selector);assert.ok(el,'Missing input '+selector);if(typeof value==='boolean')el.checked=value;else el.value=String(value);host.events.input({target:el});}
 function fill(t,reason='I checked the given numbers and the relevant relationship.'){for(const f of t.fields){if(f.kind==='number')input('[data-f-field="'+f.id+'"]',f.answer);else for(const value of f.kind==='multi'?f.answer:[f.answer]){const el=host.querySelectorAll('[data-f-field="'+f.id+'"]').find(x=>Number(x.dataset.fOption)===f.options.findIndex(o=>o.value===value));assert.ok(el);el.checked=true;host.events.input({target:el});}}input('[data-f-explanation]',reason);}
 const submit=()=>host.events.submit({target:host.querySelector('[data-f-answer]'),preventDefault(){}});
 return{host,controller,window,document,map,storage,blobs,downloads,click,input,fill,submit,context};
}
function finish(h,module){h.click('resume');for(const t of B.MODULES[module].tasks){h.fill(t);h.submit();h.submit();}}
test('all 150 active entry questions can be answered through actual controls, then restore and export complete reports',async()=>{
 for(const module of Object.keys(B.MODULES)){const h=harness(module);finish(h,module);assert.equal(h.controller.current().view,'report');assert.equal(E.done(h.controller.current()),true);assert.ok(E.hydrate(JSON.parse(h.map.get(E.SCHEMA))));assert.ok(S.read(h.storage).data.items.some(x=>x.module===module));h.click('export-md');h.click('export-json');assert.equal(h.downloads.length,2);assert.match(await h.blobs[0].text(),/Student explanation:/);assert.equal(JSON.parse(await h.blobs[1].text()).taskDefinitions.length,15);const restored=harness(module,h.map);assert.equal(restored.controller.current().view,'report');assert.equal(S.read(restored.storage).data.items[0].versions.length,1);}
});
test('the first Check asks for a reason and the second goes on without one; uncertain explanations are retained without being marked incorrect',()=>{
 const h=harness();h.click('resume');const t=B.MODULES.aa01.tasks[0];h.fill(t,' ');h.submit();assert.match(h.host.innerHTML,/Now say why, in a sentence or a calculation\./);assert.match(h.host.innerHTML,/Want to see the answer\?/);assert.equal(h.controller.current().records[t.id].submissions.length,1,'The answer is saved at the first Check');assert.equal(h.controller.current().index,0);assert.equal(h.host.querySelector('[data-f-action="next"]'),null);assert.doesNotMatch(h.host.innerHTML,/\(optional\)|\(required\)|must (?:write|explain)/i);
 const quick=harness();quick.click('resume');quick.fill(t,'');quick.submit();quick.submit();assert.equal(quick.controller.current().index,1,'The second Check goes on without a reason');assert.equal(E.last(quick.controller.current(),t).answer.explanation,'');assert.equal(E.evidenceSummary(quick.controller.current()).explanations.none,B.MODULES.aa01.tasks.length);
 // A reason written after the first Check belongs to the same answer.
 const late=harness();late.click('resume');late.fill(t,'');late.submit();late.input('[data-f-explanation]','−2 is above −3.');late.submit();assert.equal(late.controller.current().index,1);assert.equal(late.controller.current().records[t.id].submissions.length,2);assert.equal(E.attempts(late.controller.current(),t),1);
 // The answer opens at once where the question is, and the record says so.
 const ask=harness();ask.click('resume');ask.fill(t);ask.submit();assert.match(ask.host.innerHTML,/Answer and reason saved\./);const link=ask.host.querySelector('[data-q-answer]');assert.ok(link);ask.host.events.click({target:link,preventDefault(){}});assert.match(ask.host.innerHTML,/id="q-answer"/);assert.equal(ask.controller.current().index,0);assert.match(ask.host.innerHTML,/Next question →/);const again=harness('aa01',ask.map);assert.match(again.host.innerHTML,/id="q-answer"/,'An opened answer is still open after a reload');
 ask.input('[data-f-explanation]','A second look.');ask.submit();assert.equal(ask.controller.current().index,1);assert.equal(E.last(ask.controller.current(),t).feedbackSeen,true,'Work saved after the answer opened is marked');
 h.input('[data-f-unsure]',true);h.input('[data-f-explanation]','I am unsure about comparing negative values.');h.submit();assert.equal(h.controller.current().records[t.id].submissions.at(-1).objective.state,'unsure');assert.equal(h.host.querySelector('[data-f-action="report"]')?.disabled??true,true);assert.equal(h.controller.current().index,1);
});
test('edits invalidate completion while preserving earlier answers and local explanation reviews',()=>{
 const h=harness('ad01');finish(h,'ad01');const first=JSON.stringify(h.controller.current().records['ad-f01'].submissions[0]);
 const form=h.host.querySelector('[data-f-review]');form.querySelector('[name="points"]').value='2';form.querySelector('[name="note"]').value='The reason separates nearby outputs from the filled point.';h.host.events.submit({target:form,preventDefault(){}});assert.equal(h.controller.current().records['ad-f01'].reviews[0].points,2);
 h.click('jump',0);h.input('[data-f-field="limit"]',5);h.input('[data-f-explanation]','<img src=x onerror=alert(1)> I reconsidered the point value.');assert.equal(E.done(h.controller.current()),false);h.submit();assert.equal(h.controller.current().records['ad-f01'].submissions.at(-1).feedbackSeen,true);assert.equal(JSON.stringify(h.controller.current().records['ad-f01'].submissions[0]),first);h.click('report');assert.match(h.host.innerHTML,/&lt;img/);assert.doesNotMatch(h.host.innerHTML,/<img src=x/);assert.equal(E.latestReview(h.controller.current(),B.MODULES.ad01.tasks[0]),null);
});
test('new sessions, subject changes, draft resume, and saved report viewing retain the previous evidence',()=>{
 const h=harness('aa01');finish(h,'aa01');const original=h.controller.current().id;h.click('new');assert.notEqual(h.controller.current().id,original);h.click('resume');h.input('[data-f-explanation]','A draft that is not submitted yet.');h.controller.select('ab01');h.click('resume');h.input('[data-f-explanation]','A separate vector draft.');const restored=harness('aa01',h.map);assert.match(restored.host.innerHTML,/A draft that is not submitted yet/);assert.equal(restored.controller.portfolio().modules.ab01.sessions[0].records['ab-f01'].draft.explanation,'A separate vector draft.');
 const viewer=new Element('main');h.window.QuidenceReportViewer.mount(viewer,{storage:h.storage});assert.match(viewer.innerHTML,/Secondary-school math/);const b=viewer.querySelector('[data-r-action="open"]');viewer.events.click({target:b,preventDefault(){}});assert.match(viewer.innerHTML,/Markdown report for an AI tutor/);assert.match(viewer.innerHTML,/Student explanation|checked the given numbers/);
});
test('corrupt portfolios are preserved through cancel; unavailable storage still permits in-memory answers',()=>{
 const map=new Map([[E.SCHEMA,'{bad']]),h=harness('aa01',map);assert.match(h.host.innerHTML,/kept unchanged/);h.click('replace');h.click('cancel-replace');assert.equal(map.get(E.SCHEMA),'{bad');h.click('confirm-replace');assert.ok(E.hydrate(JSON.parse(map.get(E.SCHEMA))));const denied=harness('aa01',new Map(),{failSaving:true});denied.click('resume');denied.fill(B.MODULES.aa01.tasks[0]);denied.submit();assert.equal(denied.controller.current().records['aa-f01'].submissions.length,1);assert.match(denied.host.innerHTML,/Browser saving is unavailable/);
});
test('injected storage also receives report copies and unfamiliar legacy report fields do not break the viewer',()=>{
 const separate=new Map(),h=harness('ab01',new Map(),{windowStorage:{getItem:k=>separate.get(k)||null,setItem:(k,v)=>separate.set(k,v)}});finish(h,'ab01');assert.equal(S.read(h.storage).data.items.length,1);assert.equal(separate.size,0);
 S.save('aa01',{observations:{legacy:true},records:{}},'older',h.storage);const viewer=new Element('main');h.window.QuidenceReportViewer.mount(viewer,{storage:h.storage});const button=viewer.querySelectorAll('[data-r-action="open"]').find(x=>x.dataset.report==='aa01:older');viewer.events.click({target:button,preventDefault(){}});assert.match(viewer.innerHTML,/Markdown report for an AI tutor/);
});
test('report follow-ups include a late explanation concern and disclose untested scope rather than defaulting to the first questions',()=>{
 const h=harness('ab01');finish(h,'ab01');const section=()=>h.host.innerHTML.match(/<section class="f-next">([\s\S]*?)<\/section>/)[1];assert.match(section(),/No specific follow-up was selected/);assert.doesNotMatch(section(),/Read a moved arrow/);assert.match(h.host.innerHTML,/Not checked in these 15 questions/);assert.match(h.host.innerHTML,/Nullspace, rank, basis/);
 const form=h.host.querySelectorAll('[data-f-review]').at(-1);form.querySelector('[name="points"]').value='0';form.querySelector('[name="note"]').value='The numerical pair matches but both substitutions need explanation.';h.host.events.submit({target:form,preventDefault(){}});assert.match(section(),/Satisfy both equations/);assert.match(section(),/local explanation review/);assert.doesNotMatch(section(),/Read a moved arrow/);const copy=S.read(h.storage).data.items[0].versions.at(-1).payload;assert.equal(copy.recommendedFollowups[0].id,'ab-f15');assert.ok(copy.scopeReview.notChecked.length);
});
test('homepage whitespace, all course entries, existing checks, report pages, and local assets resolve',()=>{
 const homepage=fs.readFileSync(path.join(rootPath,'index.html'),'utf8'),heading=homepage.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)[1].replace(/<[^>]*>/g,'');assert.match(heading,/like to start/);assert.equal([...homepage.matchAll(/class="subject-link"/g)].length,25);assert.equal([...homepage.matchAll(/class="foundation-link"/g)].length,19);assert.match(homepage,/teacher or tutor/);assert.match(homepage,/does not automatically verify every written step/);assert.match(homepage,/saved in this browser/);
 for(const file of ['index.html','foundations/index.html','reports/index.html',...Object.values(B.MODULES).map(m=>path.relative(rootPath,path.resolve(rootPath,'foundations',m.course))+ '/index.html'),'modules/ab01/dist/vectors.html']){const source=fs.readFileSync(path.join(rootPath,file),'utf8');for(const m of source.matchAll(/(?:href|src)="([^"]+)"/g)){if(/^(?:https?:|mailto:|data:|#)/.test(m[1]))continue;const target=m[1].split(/[?#]/)[0];assert.ok(fs.existsSync(path.resolve(rootPath,path.dirname(file),target)),file+' → '+target);}if(file.startsWith('modules/')&&!file.includes('/ac01/'))assert.ok(source.indexOf('report-store.js')<source.indexOf(source.includes('course-app.js')?'course-app.js':'src="app.js')||source.includes('learning.js'));}
});
test('all active further questions run through controls, preserve completed entry reports, and restore the correct question count',async()=>{
 for(const module of Object.keys(require('../assets/foundation-extension.js').MODULES)){
  const h=harness(module);finish(h,module);const entry=h.controller.current(),entrySnapshot=JSON.stringify(entry),entryId=entry.id;
  h.click('followup');assert.equal(h.controller.current().check,'followup');const items=E.tasks(h.controller.current());assert.equal(items.length,module==='ac01'?6:8);assert.match(h.host.innerHTML,new RegExp(items.length+' QUESTIONS'));
  h.click('resume');for(const t of items){h.fill(t,t.reason+' I checked the calculation.');h.submit();h.submit();}
  assert.equal(h.controller.current().view,'report');assert.equal(E.done(h.controller.current()),true);assert.match(h.host.innerHTML,/Further foundation check/);assert.match(h.host.innerHTML,/Fixed components and separate explanation reviews/);assert.equal(JSON.stringify(h.controller.portfolio().modules[module].sessions[0]),entrySnapshot);assert.equal(S.read(h.storage).data.items.length,2);
  h.click('export-json');const payload=JSON.parse(await h.blobs.at(-1).text());assert.equal(payload.bankVersion,'cluevera-foundation-followups-1');assert.equal(payload.taskDefinitions.length,items.length);assert.ok(payload.observations.every(o=>o.components.every(c=>c.state==='matched')));
  const restored=harness(module,h.map);assert.equal(restored.controller.current().check,'followup');assert.equal(restored.controller.current().view,'report');restored.click('history');assert.equal(restored.controller.current().id,entryId);assert.equal(E.tasks(restored.controller.current()).length,15);assert.match(restored.host.innerHTML,/Entry foundation check/);
 }
});
test('switching checks resumes a further draft and retains its attempt-specific review history',()=>{
 const h=harness('ad01');h.click('followup');const id=h.controller.current().id;h.click('resume');h.fill(E.task(h.controller.current()),'I factored the expression for nearby values.');h.submit();h.submit();h.input('[data-f-explanation]','A difference-quotient draft.');h.click('intro');h.click('entry');assert.equal(E.tasks(h.controller.current()).length,15);h.click('followup');assert.equal(h.controller.current().id,id);h.click('resume');assert.match(h.host.innerHTML,/A difference-quotient draft/);
 const items=E.tasks(h.controller.current());for(const t of items){h.click('jump',items.indexOf(t));h.fill(t);h.submit();}h.click('report');const t=items[0],form=h.host.querySelector('[data-f-review]');form.querySelector('[name="points"]').value='2';form.querySelector('[name="note"]').value='The reason separates the nearby rule and defined point.';h.host.events.submit({target:form,preventDefault(){}});assert.match(h.host.innerHTML,/local review: key connection explained/);const before=JSON.stringify(h.controller.current().records[t.id].reviews);
 h.click('jump',0);h.input('[data-f-field="limit"]',9);h.input('[data-f-explanation]','I now used the point value instead.');h.submit();h.click('report');assert.equal(E.latestReview(h.controller.current(),t),null);assert.equal(JSON.stringify(h.controller.current().records[t.id].reviews),before);assert.equal(E.evidenceSummary(h.controller.current()).explanations.connected,0);assert.match(h.host.innerHTML,/explanation review remains open/);
});
test('reports show matching parts beside an incorrect part and leave explanation scoring open until a local review',()=>{
 const h=harness('ab01');h.click('resume');for(const[i,t]of B.MODULES.ab01.tasks.entries()){h.fill(t,'A brief unreviewed reason.');if(i===0)h.input('[data-f-field="x"]',99);h.submit();h.submit();}
 const first=h.host.innerHTML.match(/<article>([\s\S]*?)<\/article>/)[1];assert.match(first,/Horizontal change: needs another check/);assert.match(first,/Vertical change: matched/);assert.match(first,/explanation review remains open/);assert.match(h.host.innerHTML,/1 need another check/);assert.match(h.host.innerHTML,/15 pending/);assert.doesNotMatch(h.host.innerHTML,/100%|mastery score:|grade: A/);
 const form=h.host.querySelector('[data-f-review]');form.querySelector('[name="points"]').value='1';form.querySelector('[name="note"]').value='Vertical movement is explained; the horizontal subtraction needs checking.';h.host.events.submit({target:form,preventDefault(){}});assert.match(h.host.innerHTML,/local review: part of the connection explained/);assert.match(h.host.innerHTML,/14 pending/);assert.match(h.host.innerHTML,/1 partly explained/);
 const viewer=new Element('main');h.window.QuidenceReportViewer.mount(viewer,{storage:h.storage});assert.match(viewer.innerHTML,/Entry foundation check/);viewer.events.click({target:viewer.querySelector('[data-r-action="open"]'),preventDefault(){}});assert.match(viewer.innerHTML,/Horizontal change: needs another check/);assert.match(viewer.innerHTML,/Vertical change: matched/);assert.match(viewer.innerHTML,/Local explanation review: part of the connection explained/);
});


test('what a learner or a reviewer typed is shown as written, on a question that names its quantities and in its saved report',()=>{
 // Physics 2 names V, Req, R1, R2 and Itotal for this question, so the page would draw V/Req and Req in its own text.
 const h=harness('physics-2'),tasks=B.MODULES['physics-2'].tasks,at=tasks.findIndex(t=>t.id==='p2-f08');
 h.click('resume');h.click('jump',at);
 h.input('[data-f-field="resistance"]','2,4/3');h.input('[data-f-explanation]','First try.');h.submit();assert.match(h.host.innerHTML,/Check your number format/);shownAsWritten(h.host.innerHTML,'2,4/3','a number typed with a comma');
 h.click('jump',0);
 const said='I used V/Req, so Req = R1R2/(R1+R2) and about 1/2 of Itotal.';
 for(const t of tasks){h.fill(t,said);h.submit();h.submit();}
 assert.equal(h.controller.current().view,'report');
 const form=()=>h.host.querySelector('[data-f-self="p2-f08"]');
 for(const k of ['answers','steps','why','enough'])form().all().find(e=>e.attrs.name===k&&e.attrs.value==='yes').checked=true;
 form().querySelector('[name="note"]').value='Check V/Req against 1/R1 + 1/R2.';h.host.events.submit({target:form(),preventDefault(){}});
 const review=h.host.querySelectorAll('[data-f-review]').find(f=>f.dataset.fReview==='p2-f08');
 review.querySelector('[name="points"]').value='1';review.querySelector('[name="note"]').value='Req = R1R2/(R1+R2) holds; say why V/Req is the total.';h.host.events.submit({target:review,preventDefault(){}});
 const html=h.host.innerHTML;
 assert.ok(shownAsWritten(html,said,'an explanation')>=2,'the explanation shows in the report and in its attempt');
 shownAsWritten(html,'Check V/Req against 1/R1 + 1/R2.','a self-check note');
 shownAsWritten(html,'Req = R1R2/(R1+R2) holds; say why V/Req is the total.','an explanation review note');
 const viewer=new Element('main');h.window.QuidenceReportViewer.mount(viewer,{storage:h.storage});viewer.events.click({target:viewer.querySelector('[data-r-action="open"]'),preventDefault(){}});
 shownAsWritten(viewer.innerHTML,said,'an explanation in the saved report');
 shownAsWritten(viewer.innerHTML,'Req = R1R2/(R1+R2) holds; say why V/Req is the total.','an explanation review note in the saved report');
});
