const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),crypto=require('node:crypto');
const Element=require('./learning-dom.cjs');
const KEY='ab01_beta02_matrix_session_v1',LEGACY='aa01_2_beta01_draft_v1';
function harness(saved,{saving=true,start=true,hash=''}={}){
 const body=new Element('body');
 body.innerHTML='<button id="orientation-link"></button><a id="matrix-link"></a><a id="vector-link"></a><main id="learning-app"></main><span id="learning-storage"></span>';
 const registry={},store=new Map([[LEGACY,'untouched legacy record']]),blobs=[],frames=[],timers=[];
 if(saved!==undefined)store.set(KEY,saved);
 const document={body,getElementById:id=>body.querySelector('#'+id),querySelector:s=>body.querySelector(s),querySelectorAll:s=>body.querySelectorAll(s),createElement:t=>new Element(t),modelContext:{registerTool(t,options){registry[t.name]=t;options?.signal.addEventListener('abort',()=>{if(registry[t.name]===t)delete registry[t.name];});}}};
 const context={AbortController,performance:{now:()=>0},requestAnimationFrame:f=>(frames.push(f),frames.length),cancelAnimationFrame(){},document,localStorage:{getItem:k=>store.get(k)||null,setItem(k,v){if(!saving)throw Error('Saving denied');store.set(k,v);}},crypto,structuredClone,console,Blob,URL:{createObjectURL:b=>(blobs.push(b),'blob:test'),revokeObjectURL(){}},setTimeout:f=>(timers.push(f),timers.length),clearTimeout(){},window:{location:{hash,pathname:'/',search:''},scrollTo(){},matchMedia:()=>({matches:true})}};
 context.window.document=document;context.window.localStorage=context.localStorage;vm.createContext(context);vm.runInContext(require('node:fs').readFileSync(require('node:path').join(__dirname,'../../../assets/check-flow.js'),'utf8'),context);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../../../assets/report-tools.js'),'utf8'),context);vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,'../../../assets/report-store.js'),'utf8'),context);
 for(const file of ['matrix-methods.js','matrix-guide-engine.js','matrix-guide.js','learning-engine.js','student-materials.js','learning-advice.js','learning.js'])vm.runInContext(fs.readFileSync('dist/'+file,'utf8'),context);
 if(start&&!registry.read_ab01_learning.execute({}).blockedLoad&&registry.read_ab01_learning.execute({}).phase==='intro'&&!hash)document.getElementById('begin-learning').click();
 return{document,registry,store,blobs,frames,timers,E:context.window.AB01Learning,state:()=>JSON.parse(store.get(KEY)),read:()=>registry.read_ab01_learning.execute({}),stage:a=>registry.stage_ab01_learning_answer.execute(a),submit:()=>registry.submit_ab01_learning_answer.execute({}),show:i=>registry.show_matrix_walkthrough_step.execute({step:i}),click:id=>{const e=document.getElementById(id);assert(e,'Missing '+id);e.click();},input(id,value){const e=document.getElementById(id);assert(e,'Missing '+id);e.value=String(value);e.oninput({target:e});}};
}
function canonical(t){return{...(t.kind!=='choice'?{values:Array.from(t.answer)}:{}),...(t.options?{choice:t.kind==='choice'?t.answer:t.choiceAnswer}:{})};}
function completePre(h){for(const t of h.E.TASKS.pre){h.stage(canonical(t));h.submit();h.click('submit');}}
function completeLesson(h){for(let i=0;i<4;i++)h.show(i);h.input('checkpoint-x',2);h.input('checkpoint-y',2);h.click('checkpoint-submit');for(let i=4;i<7;i++)h.show(i);h.click('lesson-next');}
function answerPhase(h,phase){for(const t of h.E.TASKS[phase]){h.stage(canonical(t));h.submit();h.click('submit');}}
(async()=>{
 let h=harness(undefined,{start:false});
 assert.equal(h.read().phase,'intro');assert.equal(h.read().taskId,null);assert.deepEqual(h.state().records,{});
 assert(h.document.getElementById('learning-app').innerHTML.includes('Why are we starting'));
 assert.throws(()=>h.stage({values:[2,-1]}),'An introduction must not accept a hidden task answer.');
 h.click('explore-materials');assert.equal(h.read().view,'applications');assert.equal(h.state().stage,'intro');
 assert(h.state().priorExposure.some(e=>e.module==='applications'&&e.topic==='graphics'));
 h.document.querySelector('[data-material-topic="neural"]').click();
 h.document.querySelector('[data-example-step="3"]').click();
 assert(h.document.getElementById('material-example').innerHTML.includes('(3, 0)'));
 assert.deepEqual(h.state().records,{},'Reading an application must not add assessment evidence.');
 h.click('materials-back');h.click('begin-learning');assert.equal(h.read().phase,'pre');
 h.stage({values:[2,-1]});h.submit();assert.equal(h.state().records['pre-1'].submissions[0].support.priorInstruction,true);
 h=harness();
 assert.equal(h.read().phase,'pre');assert.equal(h.state().priorExposure.length,0,'Neutral orientation alone is not mathematical instruction.');assert.equal(h.submit().ok,false,'Blank coordinates must not become zero.');
 const before=h.store.get(KEY);assert.throws(()=>h.stage({values:[Infinity,0]}));assert.equal(h.store.get(KEY),before);
 assert.equal(h.document.getElementById('hint'),null);
 h.stage({values:[2,-1]});h.submit();
 assert.equal(h.read().evidence.pre[0].first,undefined,'The page tool must not expose correctness during a no-feedback check.');
 h.input('answer-0','');h.click('submit');assert.equal(h.state().index,0);assert.equal(h.state().records['pre-1'].status,'draft');
 assert.equal(h.submit().ok,false);h.stage({values:[2,-1]});h.submit();h.click('submit');
 h.click('skip');h.click('not-studied');
 assert.equal(h.state().stage,'lesson');assert.equal(h.state().records['pre-2'].status,'skipped');assert.equal(h.state().records['pre-3'].status,'not-studied');
 assert.equal(h.document.getElementById('matrix-methods').hidden,true);assert.throws(()=>h.show(6),'The guide page tool must follow the same prediction gate as the visible buttons.');
 for(let i=0;i<4;i++)h.show(i);
 assert.equal(h.document.getElementById('guide-next').disabled,true);
 h.click('checkpoint-submit');assert.equal(h.state().lesson.checkpoint.attempts.length,0);
 h.input('checkpoint-x',2);h.input('checkpoint-y',1);h.click('checkpoint-submit');
 assert.equal(h.state().lesson.checkpoint.attempts[0].correct,false);assert.equal(h.document.getElementById('guide-next').disabled,false,'A recorded attempt opens the worked explanation even when incorrect.');
 h.click('checkpoint-hint');h.input('checkpoint-y',2);h.click('checkpoint-submit');
 assert.equal(h.state().lesson.checkpoint.attempts[1].support.priorFeedback,true);
 assert.equal(h.state().lesson.checkpoint.attempts[1].support.hint,true);
 h=harness(h.store.get(KEY));assert.equal(h.read().phase,'lesson');assert.equal(h.registry.read_matrix_walkthrough.execute({}).step,3,'Resume the viewed step.');
 for(let i=4;i<7;i++)h.show(i);assert.equal(h.document.getElementById('matrix-methods').hidden,false);assert(h.document.getElementById('matrix-methods').innerHTML.includes('Three inputs, two outputs'));
 h.input('checkpoint-y','');assert(h.document.getElementById('lesson-next').disabled);h.click('lesson-next');assert.equal(h.state().stage,'lesson');
 h.input('checkpoint-y',2);h.click('checkpoint-submit');h.click('lesson-next');
 assert.equal(h.state().stage,'practice');assert.equal(h.registry.show_matrix_walkthrough_step,undefined,'Dispose lesson tools when leaving the lesson.');
 h.click('hint');h.stage({values:[0,0]});h.submit();
 assert(h.document.getElementById('task-feedback'));
 h.input('answer-0',2);h.input('answer-1',1);h.submit();
 const p=h.state().records['practice-1'];
 assert.equal(p.submissions.length,2);assert.equal(p.submissions[0].score['Column coordinates'],false);assert.equal(p.submissions[1].score['Column coordinates'],true);
 assert.equal(p.submissions[0].support.systemHint,true);assert.equal(p.submissions[0].support.feedbackBeforeThisSubmission,false);assert.equal(p.submissions[1].support.feedbackBeforeThisSubmission,true);
 h.click('submit');h.stage({values:[5,2],choice:0,explanation:'I keep the original counts.',otherHelp:true});h.submit();h.click('submit');
 assert.equal(h.state().stage,'post');assert.equal(h.document.getElementById('hint'),null);assert.equal(h.document.getElementById('task-feedback'),null);
 h.click('matrix-link');h.stage({values:[-1,0]});h.submit();h.click('submit');
 assert.equal(h.state().records['post-1'].submissions[0].support.moduleOpenedInPhase,true);
 h.store.set('cluevera_learning_goal_v1',JSON.stringify({schema:'cluevera_learning_goal_v1',subject:'ab01',text:'Connect matrix columns to the picture.',includeInReport:true}));
 h.stage({values:[5,1],choice:0,explanation:'2*2+1*1=5; 0*2+1*1=1'});h.submit();assert.equal(h.read().evidence.post[1].last,undefined);h.click('submit');h.click('skip');
 assert.equal(h.state().stage,'report');assert.equal(JSON.parse(h.store.get('cluevera_saved_reports_v1')).items[0].module,'ab01');
 const originalAnswers=JSON.stringify(h.state().records),practice=h.document.querySelector('[data-coach-review="coefficients"]'),solution=h.document.querySelector('[data-coach-solution="coefficients"]');
 practice.open=true;practice.ontoggle();solution.open=true;solution.ontoggle();
 assert(h.state().events.some(e=>e.type==='suggested_practice_solution_viewed'&&e.targetId==='coefficients'));
 assert.equal(JSON.stringify(h.state().records),originalAnswers,'Opening advice or its worked practice must not create a scored answer.');
 h.click('coach-directions');assert.equal(h.read().view,'applications');h.click('materials-back');h.click('begin-learning');assert.equal(h.state().stage,'report');
 assert(h.document.getElementById('start-delayed').disabled);h.click('start-delayed');assert.equal(h.state().stage,'report');
 h.click('export-json');const full=JSON.parse(await h.blobs.at(-1).text());
 assert.equal(full.learningRequest.text,'Connect matrix columns to the picture.');assert.equal(full.learningAdvice.version,'matrix-advice-0.2.1');assert(full.learningAdvice.priorityTargetIds.includes('coefficients'));assert(h.document.getElementById('learning-app').innerHTML.includes('numerical output matched but the coefficient choice did not'));
 assert.equal(full.project,'AB01');assert.equal(full.version,'2');assert.equal(full.taskDefinitions.length,8);assert(full.taskDefinitions.every(t=>!t.id.startsWith('delay-')));assert.equal(full.pendingLaterCheck.referenceSolutionsIncluded,false);
 assert.equal(full.phaseEvidence.pre[1].status,'skipped');assert.equal(full.phaseEvidence.pre[2].status,'not-studied');
 assert.equal(full.phaseEvidence.practice[0].first['Column coordinates'],false);assert.equal(full.phaseEvidence.practice[0].last['Column coordinates'],true);
 assert.equal(full.records['post-2'].answer.explanation,'2*2+1*1=5; 0*2+1*1=1');assert.equal(Object.keys(full.phaseEvidence.post[1].last).length,2,'Free reasoning is preserved for review, not graded by keywords.');assert.equal(full.phaseEvidence.post[1].last['Output calculation'],true);assert.equal(full.phaseEvidence.post[1].last['Preserved coefficients'],false);
 assert.equal(full.phaseEvidence.post[2].last,null);assert.equal(full.lesson.checkpoint.attempts.length,3);
 assert(full.records['practice-2'].submissions[0].answer.explanation.includes('counts'));
 assert(full.records['practice-2'].submissions[0].support.otherHelpReported);
 h.click('export-md');const md=await h.blobs.at(-1).text();assert(md.includes('# Linear Algebra Foundations'));assert(md.includes('## Your learning focus'));assert(md.includes('Connect matrix columns to the picture.'));assert(md.includes('Submission 2'));assert(md.includes('human review'));assert(md.includes('## Suggested next steps'));assert(md.includes('original coefficients'));
 for(const task of h.E.TASKS.delayed){assert(!md.includes(task.prompt));assert(!md.includes(task.solution));assert(!h.document.getElementById('learning-app').innerHTML.includes(task.solution));}
 const oldPost=JSON.stringify(h.state().records['post-2']);
 const saved=h.state();saved.completedAt=new Date(Date.now()-86400001).toISOString();h=harness(JSON.stringify(saved));
 assert.equal(h.document.getElementById('start-delayed').disabled,false);h.click('start-delayed');assert.equal(h.state().stage,'delayed');
 assert.equal(h.document.getElementById('hint'),null);answerPhase(h,'delayed');assert.equal(h.state().stage,'report');assert(h.state().delayedCompletedAt);
 assert.equal(JSON.stringify(h.state().records['post-2']),oldPost,'A delayed check must preserve earlier responses.');
 assert(h.document.getElementById('start-delayed').disabled);assert.equal(h.store.get(LEGACY),'untouched legacy record');
 h=harness(h.store.get(KEY));assert.equal(h.state().stage,'report');assert.equal(h.read().evidence.delayed[1].last['Output calculation'],true);
 h.click('export-json');const laterExport=JSON.parse(await h.blobs.at(-1).text());assert.equal(laterExport.taskDefinitions.length,10);assert.equal(laterExport.pendingLaterCheck.referenceSolutionsIncluded,true);assert.equal(laterExport.pendingLaterCheck.count,0);assert.equal(laterExport.records['delay-1'].submissions[0].support.referenceExposurePossible,false);
 const completed=h.store.get(KEY);h.click('orientation-link');assert.equal(h.read().view,'orientation');assert.equal(h.state().stage,'report');
 h.click('begin-learning');assert.equal(h.state().stage,'report');assert.equal(h.read().view,'report');
 h=harness(completed,{hash:'#start'});assert.equal(h.read().view,'orientation');assert.equal(h.state().stage,'report');h.click('begin-learning');assert.equal(h.state().stage,'report');
 const oldSession=JSON.parse(completed);delete oldSession.orientationViewedAt;delete oldSession.reportReferencePolicy;oldSession.priorExposure=oldSession.priorExposure.filter(e=>e.module!=='applications');
 h=harness(JSON.stringify(oldSession));assert.equal(h.state().stage,'report','A pre-orientation Beta 0.2 session must still resume.');assert.equal(JSON.stringify(h.state().records),JSON.stringify(oldSession.records));h.click('export-json');const legacyExport=JSON.parse(await h.blobs.at(-1).text());assert(legacyExport.learningAdvice.targets.find(t=>t.id==='calculation').evidence.some(e=>e.phase==='delayed'&&e.referenceExposurePossible));assert(h.document.getElementById('learning-app').innerHTML.includes('prior reference-answer exposure unclear'));
 const legacyPending=JSON.parse(completed);delete legacyPending.reportReferencePolicy;delete legacyPending.delayedCompletedAt;delete legacyPending.records['delay-1'];delete legacyPending.records['delay-2'];h=harness(JSON.stringify(legacyPending));h.click('start-delayed');answerPhase(h,'delayed');assert(h.state().records['delay-1'].submissions[0].support.referenceExposurePossible);assert.equal(JSON.stringify(h.state().records['post-2']),oldPost);
 h=harness(undefined,{start:false,hash:'#applications'});assert.equal(h.read().view,'applications');assert(h.state().priorExposure.some(e=>e.module==='applications'));

 h=harness();completePre(h);h.show(3);const press=s=>{const e=h.document.querySelector(s);assert(e,'Missing '+s);e.click();};press('[data-q-over]');press('[data-q-keep]');assert.equal(h.state().stage,'lesson');
 press('[data-q-over]');press('[data-q-clear]');assert.equal(h.state().stage,'intro');assert.deepEqual(h.state().lesson.visited,[],'Disposing the old guide must not write steps into the new session.');assert.equal(h.store.get(LEGACY),'untouched legacy record');
 // Going back: reached parts and tasks open again with what was saved, and the times of the first visit stay.
 h=harness();completePre(h);completeLesson(h);const tried=Array.from(h.E.TASKS.practice);h.stage(canonical(tried[0]));h.submit();h.click('submit');assert.equal(h.state().index,1);
 const times=JSON.stringify(h.state().phaseStartedAt);press('[data-q-back]');assert.equal(h.state().index,0);assert.equal(h.document.querySelector('[data-q-go="2"]')?.disabled??true,true,'Tasks that were not reached stay closed');press('[data-q-back]');assert.equal(h.state().stage,'lesson');press('[data-phase="pre"]');assert.equal(h.state().stage,'pre');assert.equal(h.state().index,0);
 h.stage({values:[2,1]});press('[data-phase="practice"]');assert.equal(h.state().index,1,'The part opens at the first open task');assert.equal(h.state().records['pre-1'].submissions.length,2);assert.equal(h.state().records['pre-1'].submissions[1].support.priorInstruction,true,'A later change to a starting task is recorded as made after the lesson');assert.equal(JSON.stringify(h.state().phaseStartedAt),times);
 for(const t of tried.slice(1)){h.stage(canonical(t));h.submit();h.click('submit');}answerPhase(h,'post');const finishedAt=h.state().completedAt;press('[data-phase="post"]');for(const t of h.E.TASKS.post)h.click('submit');assert.equal(h.state().stage,'report');assert.equal(h.state().completedAt,finishedAt,'Looking back does not move the later check');
 assert.equal(harness(h.store.get(KEY),{start:false}).state().stage,'report');
 h=harness();h.click('matrix-link');h.stage({values:[2,-1]});h.submit();assert(h.state().records['pre-1'].submissions[0].support.priorInstruction,'Opening teaching before the pre-check is recorded as exposure.');
 h=harness();completePre(h);completeLesson(h);answerPhase(h,'practice');answerPhase(h,'post');assert.equal(h.state().stage,'report');
 // Check, reason and answer: the first Check stays and asks why, the link opens the answer at once, the second goes on.
 const page=()=>h.document.getElementById('learning-app').innerHTML;h=harness();h.stage({values:[2,1]});h.click('submit');assert.equal(h.state().index,0);assert(page().includes('Now say why, in a sentence or a calculation.'));assert(page().includes('Want to see the answer?'));assert(!page().includes('id="q-answer"'));
 h.document.querySelector('[data-q-answer]').click();assert(page().includes('id="q-answer"'));assert(page().includes('Not this time.'));assert.equal(h.state().index,0);h.click('submit');assert.equal(h.state().index,1);assert.equal(h.state().records['pre-1'].submissions.length,1);
 h.stage(canonical(h.E.TASKS.pre[1]));h.click('submit');h.click('submit');assert.equal(h.state().index,2,'No reason is needed to go on');assert.equal(h.state().records['pre-2'].submissions[0].support.answersOpenedInPhase,true,'An opened answer counts as help for the rest of the check.');
 h=harness('{unreadable');assert(h.read().blockedLoad);assert.equal(h.store.get(KEY),'{unreadable');assert.throws(()=>h.stage({values:[2,-1]}));h.click('download-raw');assert.equal(await h.blobs.at(-1).text(),'{unreadable');
 h=harness(undefined,{saving:false});assert(h.document.getElementById('learning-storage').textContent.includes('unavailable'));h.stage({values:[2,-1]});assert.equal(h.submit().ok,true,'Session remains usable when browser saving fails.');
 // The checkpoint asks for the exact point (2, 2); (2.004, 1.996) is not it.
 h=harness();completePre(h);for(let i=0;i<4;i++)h.show(i);h.input('checkpoint-x',2.004);h.input('checkpoint-y',1.996);h.click('checkpoint-submit');assert.equal(h.state().lesson.checkpoint.attempts.at(-1).correct,false,'2.004 is not 2');
 h.input('checkpoint-x',2);h.input('checkpoint-y',2);h.click('checkpoint-submit');assert.equal(h.state().lesson.checkpoint.attempts.at(-1).correct,true);
 console.log('PASS: complete and mixed learning flows, no-feedback gating, lesson prediction gate/resume, answer revisions, support history, separated report/export, delayed check, old-record preservation, reset, corrupt records and saving failure. DOM fixtures; real browser visual QA remains unavailable.');
})().catch(e=>{console.error(e);process.exit(1);});

