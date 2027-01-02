(function(){
'use strict';
const C=window.QuidenceCourseContent,E=window.QuidenceCourseEngine,G=window.QuidenceCourseGraphs,F=window.QuidenceCheckFlow;
const app=document.getElementById('app'),KEY=E.SCHEMA,lessonCount=C.LESSONS.length,lessonWord=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty','twenty-one','twenty-two','twenty-three','twenty-four'][lessonCount]||String(lessonCount),lessonHeading=lessonWord[0].toUpperCase()+lessonWord.slice(1);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let state=E.fresh(),saving=true,blocked=false,raw='',hasStored=false,notice='',checkedId=null,step=0,motion=null,motionFrame=0;
try{raw=(window.QuidenceStorage||window.localStorage).getItem(KEY)||'';if(raw){const loaded=E.hydrate(JSON.parse(raw));if(loaded)state=loaded;else blocked=true;}}
catch{if(raw)blocked=true;else saving=false;}
hasStored=!!raw;
// Without its course code a browser gets a sample of the course (C.SAMPLE): the first lesson, and the names of the others.
// A record with answers from the locked lessons cannot be checked against the sample, so it is kept as it is.
const Code=window.QuidenceCourseCode,sample=!!C.SAMPLE,openLessons=sample?C.LESSONS.filter(l=>!l.locked).length:lessonCount;
function codeCard(title,text,level){return Code.card({id:'course-code',title,text,level});}
function sampleCard(){return codeCard('Open all '+lessonWord+' lessons',`Lesson ${openLessons===1?'1 is':'1 to '+openLessons+' are'} open to everyone. The other lessons, the practice and the field projects open with a course code. No code yet? Ask the person who told you about this course.`);}
const lesson=()=>C.LESSONS[state.lessonIndex];
// The questions the lesson asks now. A lesson with a second set changes over when it is cleared.
const asked=(index=state.lessonIndex)=>E.questions(state,index);
const currentTask=()=>state.view==='lesson'?(state.stage==='predict'?asked().predict:state.stage==='check'?asked().checks[state.questionIndex]:null):null;
// The quantities a lesson names, for the fraction renderer: V/Ri is a fraction and Ri has a subscript (see
// assets/quantity-names.js). The lesson view carries them on #app; lists of lessons carry them on each lesson's row.
const named=l=>l.quantities?` data-frac-letters="${esc(l.quantities)}"`:'';
const button=(action,label,cls='',extra='')=>`<button class="btn ${cls}" data-action="${action}" ${extra}>${label}</button>`;
function save(){
 const started=hasStored||state.view!=='orientation'||Object.keys(state.records).length>0||state.events.length>0;
 if(!blocked&&started)try{(window.QuidenceStorage||window.localStorage).setItem(KEY,JSON.stringify(state));hasStored=true;}catch{saving=false;}
 document.getElementById('storage-note').textContent=!saving?'Browser saving is unavailable. Keep this tab open to finish.':hasStored?'Progress stays in this browser. No account needed.':'When you start, progress will be saved in this browser. No account needed.';
}
function nav(){return`<nav class="lesson-nav" aria-label="Subject lessons">${button('home','Start here','quiet')}${C.LESSONS.map((l,i)=>`${C.UNITS&&l.unit&&(i===0||C.LESSONS[i-1].unit!==l.unit)?`<span class="lesson-unit">${esc(C.UNITS.find(u=>u.id===l.unit)?.title||'')}</span>`:''}<button class="lesson-link ${state.view==='lesson'&&state.lessonIndex===i?'active':''}" data-action="open" data-index="${i}" ${state.view==='lesson'&&state.lessonIndex===i?'aria-current="page"':''}><span class="lesson-number">${E.lessonDone(state,i)?'✓':i+1}</span>${esc(l.short)}${l.locked?` ${Code.LOCK}<span class="course-lock-text"> (course code needed)</span>`:''}</button>`).join('')}${button('summary','My summary','quiet',E.allDone(state)?'':'disabled')}</nav>`;}
// Going back: every part of a lesson that was reached opens again, with what was saved in it.
const PHASES=[['predict','First thought'],['learn','Explore & learn'],['check','Fresh questions'],['review','Feedback']];
const answered=t=>!!E.answered(state,t);
function reached(id){const l=asked(),learned=state.lessons[state.lessonIndex].seenSteps.length===4;return id==='predict'||answered(l.predict)&&(id==='learn'||learned&&(id==='check'||l.checks.every(answered)));}
function phases(){return`<ol class="phase-path" aria-label="Current lesson phases">${PHASES.map(([id,name],i)=>state.stage===id?`<li class="current" aria-current="step">${name}</li>`:reached(id)?`<li class="open">${button('phase',`${i+1} · ${name}`,'q-trail-button',`data-phase="${id}"`)}</li>`:`<li>${name}</li>`).join('')}</ol>`;}
function trail(){
 const l=asked(),asking=state.stage==='check';
 return F.trail({back:asking?(state.questionIndex?F.BACK:'← Back to the steps'):state.stage==='review'&&F.BACK,over:E.started(state,state.lessonIndex)&&F.OVER,name:'Questions in this lesson',at:asking?state.questionIndex:-1,items:asking?l.checks.map((t,i)=>({done:answered(t),open:i===0||answered(l.checks[i-1])})):[]});
}
// An answer changed after it was saved is saved again on the way out, so nothing on the page is lost.
function leave(){const t=currentTask(),r=t&&state.records[t.id];checkedId=null;notice='';if(r?.submissions.length&&r.status==='draft')E.submit(state,t.id,state.stage);}
function openPart(id,question){
 leave();if(!reached(id))return;
 if(id==='review')showReview();else{state.stage=id;step=0;if(id==='check')state.questionIndex=question??Math.max(0,asked().checks.findIndex(t=>!answered(t)));}
 render(true);
}
function goBack(){if(state.stage==='review')openPart('check',1);else if(state.stage==='check'&&state.questionIndex)openPart('check',0);else openPart(state.stage==='check'?'learn':'predict');}
const NEXT_QUESTIONS={same:'',new:' That question and the two at the end will be new ones; the lesson in between is the same.',seen:' That question and the two at the end will come from the other set, which you have had before.'};
function clearLesson(){
 F.startOver({title:`Clear lesson ${state.lessonIndex+1} and start over?`,clears:'This clears the answers, reasons and predictions you saved in this lesson. You begin again with your first thought.'+NEXT_QUESTIONS[E.nextQuestions(state,state.lessonIndex)],keeps:'Your other lessons stay as they are.'},()=>{checkedId=null;notice='';step=0;E.clearLesson(state,state.lessonIndex);render(true);});
}
// A record from before a lesson was added says so once its new lessons are waiting.
function added(){const ids=state.events.filter(e=>e.type==='lessons_added').flatMap(e=>e.lessons||[]);return ids.map(id=>C.LESSONS.findIndex(l=>l.id===id)).some(i=>i>=0&&!E.lessonDone(state,i))?'<p class="course-update" role="status">A new lesson was added after you started. Your earlier answers and reasons are unchanged, and so are reports you saved or exported.</p>':'';}
// An optional notice, such as a safety note, shown on the course page and on the lessons that name it.
function courseNotice(n,id){return n?`<aside class="card course-notice" role="note" aria-labelledby="${id}"><p class="eyebrow">${esc(n.eyebrow)}</p><h2 id="${id}">${esc(n.title)}</h2>${n.paragraphs.map(p=>`<p>${esc(p)}</p>`).join('')}${n.link?`<p><a class="q-link-button" href="${esc(n.link.href)}" target="_blank" rel="noopener">${esc(n.link.label)} ↗</a></p>`:''}</aside>`:'';}
function orientation(){return`<section class="hero course-hero"><h1><span class="eyebrow">${esc(C.eyebrow)}</span> ${C.headline.split('\n').map(esc).join('<br>')}</h1><p class="lead">${esc(C.lead)}</p><div class="actions">${button('start',Object.keys(state.records).length?'Resume learning →':'Start exploring →','primary')}<span class="tiny">${esc(C.prerequisite)}</span></div>${C.bridge?`<p class="course-bridge"><a href="${esc(C.bridge.href)}"${C.bridge.href[0]==='#'?'':' target="_blank" rel="noopener"'}>${esc(C.bridge.label)}</a></p>`:''}${added()}</section>${sample?sampleCard():''}${courseNotice(C.notice,'course-notice-title')}<section class="orientation-grid"><article class="card"><p class="eyebrow">HOW IT WORKS</p><h2>Predict. Explore. Explain.</h2><ol class="simple-list"><li>Give a first thought and say why. “I’m not sure” is welcome.</li><li>Explore four short steps with interactive diagrams.</li><li>Answer two new questions and say why. You can see each answer as soon as you have checked yours.</li></ol><p class="muted">Use a calculation, a sentence, or describe where you got stuck. Graphs include text and numerical readouts. Written explanations need review; entering text does not earn an automatic explanation score.</p></article><article class="card"><p class="eyebrow">WHAT YOU’LL CONNECT</p><h2>${lessonHeading} starting points.</h2><ul class="topic-list">${C.LESSONS.map((l,i)=>`<li${named(l)}><span>${i+1}</span><div>${esc(l.short)}<small>${esc(l.goal)}</small></div></li>`).join('')}</ul></article></section><p class="privacy-note">${esc(C.scope)} No sign-up needed. Your progress stays in this browser; export your report after all ${lessonWord} lessons.</p>`;}
// Where Check leads once an answer is saved: the button's words, and how the note finishes “press Check again …”.
function nextStep(){return state.stage==='predict'?{nextLabel:'Explore the idea →',next:'to explore the idea'}:state.questionIndex===0?{nextLabel:'Next question →',next:'for the next question'}:{nextLabel:'See the feedback →',next:'to see the feedback'};}
function flow(t){
 const r=E.record(state,t.id),s=r.submissions.at(-1);
 return{...nextStep(),reason:!!r.draft.explanation.trim(),shown:!!s&&E.answerShown(state,t.id),answer:s?F.answer({result:s.result,lines:[['Answer',t.options.filter(o=>t.correct.includes(o.id)).map(o=>o.label).join('; ')]],body:'<p>'+esc(t.explanation)+'</p>'}):''};
}
function taskHtml(t){
 const r=E.record(state,t.id),pre=state.stage==='predict',f=flow(t);
 return`<section class="card task-card"><p class="eyebrow">${pre?'BEFORE THIS LESSON':`NEW SITUATION · QUESTION ${state.questionIndex+1} OF 2`}</p><h2>${pre?'What do you think?':'Try the idea yourself.'}</h2><p class="muted">${pre?'Make a first prediction before the lesson. Once you have checked it, you can see the answer.':'Use this new situation. Once you have checked your answer, you can see ours.'}</p>${isEarlier(t.id)?'<p class="tiny">You began an earlier wording of this question, shown here as you saw it.</p>':''}<div class="task-layout ${t.graph?'':'text-task'}">${t.graph?`<div class="task-stimulus">${G.task(t.graph)}</div>`:''}<form id="answer-form"><fieldset><legend>${esc(t.prompt)}</legend><div class="answer-options">${E.choiceOptions(state,t).map(({option:o,value})=>`<label class="answer-option"><input type="radio" name="choice" value="${value}" ${r.draft.choices.includes(o.id)?'checked':''}><span>${esc(o.label)}</span></label>`).join('')}</div></fieldset><label class="explanation-label" for="explanation">Explain your thinking</label><p class="review-text tiny">An equation, a calculation or a short explanation all count. Quidence checks the fixed answer parts and saves your reasoning for a teacher or tutor. A reviewer should judge the ${esc(C.reviewFocus||'mathematics')}, not grammar, keywords or answer length.</p><textarea id="explanation" name="explanation" rows="3" maxlength="3000"${r.submissions.length&&!f.shown&&!f.reason?' class="q-why-due"':''} placeholder="Show a calculation, explain your choice, or describe what is unclear.">${esc(r.draft.explanation)}</textarea><label class="help-label"><input type="checkbox" name="otherHelp" ${r.draft.otherHelp?'checked':''}> I used other help on this question.</label>${r.submissions.length?F.panel(f):''}<div class="actions"><button type="submit" class="btn primary" data-q-check${r.submissions.length&&!f.shown?' aria-describedby="q-check-note"':''}>${F.button(f)}</button></div><p id="answer-status" class="status" role="status">${esc(notice)}</p></form></div></section>`;
}
function select(name,label,options,value){return`<label class="control-label" for="lab-${name}">${label}<select id="lab-${name}" data-lab="${name}">${options.map(([v,t])=>`<option value="${v}" ${String(value)===String(v)?'selected':''}>${t}</option>`).join('')}</select></label>`;}
function slider(name,label,min,max,inc,value){return`<label class="control-label" for="lab-${name}">${label}<span class="range-row"><input id="lab-${name}" data-lab="${name}" type="range" min="${min}" max="${max}" step="${inc}" value="${value}"><output id="out-${name}" for="lab-${name}">${value}</output></span></label>`;}
// Which steps of this lesson have a saved (or skipped) prediction. A part of the model that answers the prediction of a
// later step waits for it (assets/accounting-models.js, assets/science-models.js), and so does a control with a step in
// `from`: it appears once that step, or one after it, is predicted.
const predicted=()=>lesson().steps.map((_,k)=>!!state.lessons[state.lessonIndex].stepPredictions?.[k]);
const openControls=()=>lesson().controls.filter(c=>!c.from||!C.predictFirst||predicted().slice(c.from-1).some(Boolean));
function controls(){return openControls().map(c=>c.options?`<label class="control-label${c.wide?' wide':''}" for="lab-${c.name}">${esc(c.label)}<select id="lab-${c.name}" data-lab="${c.name}" ${c.numeric?'data-numeric="true"':''}>${c.options.map(([v,t])=>`<option value="${v}" ${String(state.labs[state.lessonIndex][c.name])===String(v)?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`:slider(c.name,esc(c.label),c.min,c.max,c.step,state.labs[state.lessonIndex][c.name])).join('');}
function explorer(){return`<article class="card explorer"><p class="eyebrow">CHANGE · COMPARE · EXPLAIN</p><h2>Explore the example.</h2><div class="lab-controls">${controls()}</div>${lesson().motion?`<div class="motion-controls"><button type="button" class="btn primary" id="play-motion" data-action="play-motion" aria-pressed="false">Play animation</button><p id="motion-note" class="tiny" role="status">Watch the change, then pause or use a control.</p></div>`:''}<div id="live-readout" class="lab-readout" role="status" aria-live="polite" aria-atomic="true"></div><div id="lab-graphs"></div><div id="lab-formula" class="formula-box"></div><p id="lab-note" class="tiny"></p>${openControls().length?`<p class="tiny">Controls explore the example; they do not submit an answer.</p>${button('reset-lab','Reset this example','quiet small')}`:''}</article>`;}
function activityHtml(s,predicted){
 if(!s.activity)return`<h3>Try this</h3><p>${esc(s.try)}</p>`;
 const a=s.activity;
 return`<h3>Your activity</h3><ol class="simple-list activity-list">${[['predict','Predict first'],['test','Test and compare'],['explain','Explain with evidence']].filter(([key])=>!(predicted&&key==='predict')).map(([key,label])=>`<li><span class="activity-label">${label}</span>${esc(a[key])}</li>`).join('')}</ol>${a.hint?`<details class="activity-hint"><summary>Need a starting hint?</summary><p>${esc(a.hint)}</p></details>`:''}`;
}
// A photograph stored with the site (the Content Security Policy allows only the site's own images), always shown
// with its credit, licence and a link to the page where the licence was checked.
function photoHtml(p){if(!p)return'';return`<figure class="lesson-photo"><img src="${esc(p.src)}" alt="${esc(p.alt)}" width="${p.width}" height="${p.height}" loading="lazy" decoding="async"><figcaption>${esc(p.caption)} <span class="photo-credit">${esc(p.label||'Photo')}: ${esc(p.credit)} · ${esc(p.license)} · <a href="${esc(p.source)}" target="_blank" rel="noopener" aria-label="Source page for this image (opens in a new tab)">source ↗</a></span></figcaption></figure>`;}
// Courses that ask before telling (C.predictFirst) open each step with its prediction. The step's text and the model
// appear once the learner saves a prediction or says they are not sure; only then does the step count as opened. Until
// then the learner sees nothing else of the step, so a question that needs a word or a number first brings it in `given`.
function stepPrediction(){const p=state.lessons[state.lessonIndex].stepPredictions;return p?p[step]:null;}
function predictFirstStep(s){return!!(C.predictFirst&&s.activity);}
// A step's question can be replaced by a new one. A saved prediction stays with the question it answered: the record
// notes the version, and one without a version answered the first. Everything that shows a prediction asks here which
// question and answer belong to it.
const askedStep=(a,p)=>p&&(a.earlier||[]).find(e=>e.version===(p.version||1))||a;
function stepPredictHtml(a){return`<div class="step-predict"><p class="activity-label">Predict first</p>${a.given?`<p class="step-predict-given">${esc(a.given)}</p>`:''}<p class="step-predict-question">${esc(a.predict)}</p><label for="step-prediction">Your prediction: a word, a number or a sentence</label><textarea id="step-prediction" name="stepPrediction" rows="2" maxlength="500"></textarea><p id="step-predict-status" class="tiny" role="status"></p><div class="actions">${button('save-step-prediction','Save my prediction and open the model','primary')}${button('skip-step-prediction','I’m not sure yet','quiet')}</div><p class="tiny">Not scored. Once you have predicted, the explanation and the model open, and you can see the answer.</p></div>`;}
const replacedNote=(a,p)=>askedStep(a,p)===a?'':'<p class="tiny">This step asked a different question when you answered. It is shown here as you saw it.</p>';
function savedPredictionHtml(p,a){return`<div class="step-prediction-saved"><p class="activity-label">Your prediction</p><p class="step-prediction-asked">${esc(askedStep(a,p).predict)}</p><p>${p.unsure?'Not sure yet.':`<span class="student-work" data-no-translate>${esc(p.text)}</span>`}</p>${replacedNote(a,p)}</div>`;}
function waitingExplorer(){return`<article class="card explorer explorer-waiting"><p class="eyebrow">CHANGE · COMPARE · EXPLAIN</p><h2>The model opens after your prediction.</h2><p class="tiny">Make a guess first, even an unsure one. Comparing it with the model shows you what to look for.</p></article>`;}
// The answer to a step's prediction, offered on the same terms as the answers to the questions: a link once the prediction
// is saved, and the answer at once when it is chosen. The record notes it, so it stays open when the learner comes back.
function stepAnswerShown(){return state.events.some(e=>e.type==='step_answer_shown'&&e.lesson===lesson().id&&e.step===step);}
function stepAnswerHtml(a){return F.panel({asks:false,key:'step',shown:stepAnswerShown(),answer:F.answer({key:'step',lines:[['Answer',a.answer.short]],body:`<p>${esc(a.answer.why)}</p>`})});}
function openStepAnswer(){E.log(state,'step_answer_shown',{lesson:lesson().id,step});render();F.settle(app,'step');}
// Where a short answer and its reason stand in one line, a short answer without a full stop gets one.
const closed=text=>/[.!?]$/.test(text)?text:text+'.';
// The predictions saved in a lesson's steps, for its feedback page and the report.
function stepPredictionsHtml(index){const l=C.LESSONS[index],p=state.lessons[index].stepPredictions;if(!p||!p.some(Boolean))return'';
 return`<div class="first-thought step-predictions"><h3>Your predictions in the lesson steps</h3><ol class="simple-list">${l.steps.map((s,k)=>p[k]?`<li><strong>${esc(askedStep(s.activity,p[k]).predict)}</strong> ${p[k].unsure?'Not sure yet.':`<span class="student-work" data-no-translate>${esc(p[k].text)}</span>`}${replacedNote(s.activity,p[k])}<p class="step-prediction-answer">Answer: <strong>${esc(closed(askedStep(s.activity,p[k]).answer.short))}</strong> ${esc(askedStep(s.activity,p[k]).answer.why)}</p></li>`:'').join('')}</ol><p class="tiny">Saved before each step’s model opened. Compare each one with its answer.</p></div>`;}
// The version of a question that was answered: the current wording, or an earlier wording it replaces. Answers are
// always shown with the wording they answered.
const isEarlier=id=>(C.RETIRED||[]).some(t=>t.id===id);
function shown(t){const id=E.answered(state,t)||t.id;return{id,task:E.TASKS[id],earlier:isEarlier(id)};}
function earlierNote(v){return v.earlier?'<p class="tiny">You answered an earlier wording of this question, shown here as you saw it.</p>':'';}
function learnHtml(){
 const l=lesson(),s=l.steps[step],gate=predictFirstStep(s),saved=gate?stepPrediction():null,waiting=gate&&!saved,seen=state.lessons[state.lessonIndex].seenSteps;
 if(!waiting&&!seen.includes(step)){seen.push(step);E.log(state,'lesson_step_viewed',{lesson:l.id,step});}
 const body=waiting?stepPredictHtml(s.activity):`${saved?savedPredictionHtml(saved,s.activity)+stepAnswerHtml(askedStep(s.activity,saved)):''}${s.text.split('\n').map(x=>`<p class="lesson-text">${esc(x)}</p>`).join('')}${photoHtml(s.photo)}<div class="try-note">${activityHtml(s,!!saved)}</div>`;
 return`<section class="learning-grid"><article class="card lesson-copy"><p class="eyebrow">STEP ${step+1} OF 4</p><div class="step-tabs" role="group" aria-label="Worked lesson steps">${l.steps.map((_,i)=>`<button data-action="step" data-index="${i}" class="step-dot ${step===i?'active':''}" aria-label="Read step ${i+1}" ${step===i?'aria-current="step"':''}>${i+1}</button>`).join('')}</div><h2>${esc(s.title)}</h2>${body}<div class="actions">${button('prev-step',step===0?'← Your first thought':'← Previous','quiet')}${button('next-step',step<3?'Next step →':'Try fresh questions →','primary',step===3&&seen.length<4?'disabled':'')}</div><p class="tiny">${seen.length} of 4 steps opened.${C.predictFirst?' A step opens after you predict or say you are not sure.':''} Take time to compare the model and its numerical readouts.</p></article>${waiting?waitingExplorer():explorer()}</section>`;
}
function motionSpec(){const spec=lesson().motion;return spec?{...spec,start:state.labs[state.lessonIndex][spec.key]}:null;}
function updateMotionButton(){
 const b=document.getElementById('play-motion');if(!b)return;
 const spec=motionSpec();
 b.textContent=motion?'Pause animation':Math.abs(spec.start-spec.end)<.00001?'Replay animation':'Play animation';
 b.setAttribute('aria-pressed',motion?'true':'false');
}
function stopMotion(reason='paused',persist=true){
 if(motionFrame){cancelAnimationFrame(motionFrame);motionFrame=0;}
 if(!motion)return;
 const previous=motion;motion=null;
 E.log(state,reason==='completed'?'graph_animation_completed':'graph_animation_paused',{lesson:C.LESSONS[previous.lessonIndex].id,reason,settings:{...state.labs[previous.lessonIndex]}});
 const readout=document.getElementById('live-readout');if(readout)readout.setAttribute('aria-live','polite');
 const note=document.getElementById('motion-note');if(note)note.textContent=reason==='completed'?'Animation finished. Compare the values or change a control.':'Animation paused. Use the controls or press Play to continue.';
 updateMotionButton();if(persist&&!blocked)save();
}
function applyMotionValue(spec,value){
 const c=lesson().controls.find(c=>c.name===spec.key);
 value=Math.max(c.min,Math.min(c.max,c.min+Math.round((value-c.min)/c.step)*c.step));
 state.labs[state.lessonIndex][spec.key]=Number(value.toFixed(8));
 const input=document.getElementById('lab-'+spec.key);if(input)input.value=String(state.labs[state.lessonIndex][spec.key]);updateExplorer();
}
function playMotion(){
 if(motion){stopMotion('paused');return;}
 if(blocked||state.view!=='lesson'||state.stage!=='learn')return;
 const spec=motionSpec();if(!spec)return;if(Math.abs(spec.start-spec.end)<.00001)spec.start=spec.replay;
 motion={...spec,lessonIndex:state.lessonIndex,startedAt:null};
 E.log(state,'graph_animation_started',{lesson:lesson().id,settings:{...state.labs[state.lessonIndex]}});
 const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 if(reduced){applyMotionValue(spec,spec.end);stopMotion('completed');return;}
 const readout=document.getElementById('live-readout');if(readout)readout.setAttribute('aria-live','off');
 const note=document.getElementById('motion-note');if(note)note.textContent='Animation playing. Pause whenever you want to inspect a value.';
 updateMotionButton();save();
 function frame(time){
  if(!motion)return;
  if(state.view!=='lesson'||state.stage!=='learn'||state.lessonIndex!==motion.lessonIndex){stopMotion('navigation');return;}
  if(motion.startedAt===null)motion.startedAt=time;
  const progress=Math.min(1,Math.max(0,(time-motion.startedAt)/4500)),eased=progress*progress*(3-2*progress);
  const value=spec.key==='h'?spec.start*Math.pow(spec.end/spec.start,eased):spec.start+(spec.end-spec.start)*eased;
  applyMotionValue(spec,value);
  if(progress<1)motionFrame=requestAnimationFrame(frame);else stopMotion('completed');
 }
 motionFrame=requestAnimationFrame(frame);
}
if(window.addEventListener)window.addEventListener('pagehide',()=>stopMotion('pagehide'));
if(document.addEventListener)document.addEventListener('visibilitychange',()=>{if(document.hidden)stopMotion('hidden');});
function updateExplorer(){
 if(state.view!=='lesson'||state.stage!=='learn'||blocked||!document.getElementById('lab-graphs'))return;
 const l=state.labs[state.lessonIndex],rendered=G.lab(C.MODULE,state.lessonIndex,l,C.predictFirst?predicted():undefined);
 document.getElementById('lab-graphs').innerHTML=rendered.graph;
 document.getElementById('live-readout').textContent=rendered.readout;
 document.getElementById('lab-formula').textContent=rendered.formula;
 document.getElementById('lab-note').textContent=rendered.note;
 if(/^physics-[12]$/.test(C.MODULE))document.getElementById('lab-note').textContent+=' Numerical readouts are rounded to three significant figures; calculations keep full precision.';
 for(const [name,value]of Object.entries(l)){const out=document.getElementById('out-'+name);if(out)out.textContent=String(value);}
 updateMotionButton();
}
const resultLabel=result=>result==='correct'?'Correct on this question':result==='unsure'?'Not sure yet':'Revisit this idea';
function answerText(t,a){return a.choices.map(id=>id==='unsure'?'I’m not sure yet':t.options.find(o=>o.id===id)?.label||id).join('; ');}
function reviewHtml(){
 const l=lesson(),q=asked(),pv=shown(q.predict),initial=state.records[pv.id].submissions[0];
 return`<section class="card review"><p class="eyebrow">LESSON ${state.lessonIndex+1} · FEEDBACK</p><h2>What does your work show?</h2><div class="first-thought"><h3>Your first saved prediction</h3>${earlierNote(pv)}<p>${esc(answerText(pv.task,initial.answer))}</p><p class="tiny">${resultLabel(initial.result)}. ${initial.support.lessonSeen?'An earlier lesson visit was recorded before this prediction.':'Saved before opening this lesson.'}</p><p>${esc(pv.task.explanation)}</p></div>${stepPredictionsHtml(state.lessonIndex)}<h3>Fresh questions after instruction</h3>${q.checks.map((c,i)=>{const v=shown(c),t=v.task,r=state.records[v.id],s=E.last(state,v.id);return`<article class="feedback-item"><span class="feedback-label ${s.result==='correct'?'correct':'revisit'}">${resultLabel(s.result)}</span><h4>${i+1}. ${esc(t.prompt)}</h4>${earlierNote(v)}<p class="answer-line">Your answer: ${esc(answerText(t,s.answer))}</p><p>${esc(t.explanation)}</p>${s.answer.explanation?`<p class="written-answer"><span>Your explanation:</span> <span class="student-work" data-no-translate>${esc(s.answer.explanation)}</span></p>`:''}<p class="tiny">${s.support.otherHelp?'Other help was reported. ':''}${s.support.feedbackSeen?'This submission followed the answer or earlier feedback. ':''}${(n=>n+' saved attempt'+(n===1?'':'s'))(E.attempts(state,v.id))}; earlier answers remain in your history.</p>${button('revise','Revise this question','quiet small',`data-index="${i}"`)}</article>`;}).join('')}<div class="next-step-note"><h3>A useful next step</h3><p>${esc(l.next)}</p>${G.investigation?G.investigation(C.MODULE,state.lessonIndex):''}</div><p class="tiny">Feedback on these questions, rather than a course grade. Written explanations are saved for human review.</p><div class="actions">${button('relearn','Reopen the lesson','quiet')}${button('continue',E.allDone(state)?'See my summary →':state.lessonIndex<lessonCount-1?'Continue to the next lesson →':'Visit an unfinished lesson →','primary')}</div></section>`;
}
function summaryHtml(){return`<section class="summary-heading"><p class="eyebrow">YOUR ${lessonWord.toUpperCase()}-LESSON SUMMARY</p><h1>${(C.summaryHeadline||'Connect the picture\nto the mathematics.').split('\n').map(esc).join('<br>')}</h1><p class="lead">First predictions and questions after instruction are separate observations. These activities give you starting points for practice, rather than a complete measure of this subject.</p></section><div class="card"><div class="table-wrap"><table class="summary-table"><thead><tr><th scope="col">Concept</th><th scope="col">First saved prediction</th><th scope="col">Fresh questions</th></tr></thead><tbody>${C.LESSONS.map((l,i)=>`<tr${named(l)}><th scope="row">${esc(l.short)}</th><td>${resultLabel(state.records[shown(asked(i).predict).id].submissions[0].result)}</td><td>${asked(i).checks.map(t=>resultLabel(E.last(state,shown(t).id).result)).join('<br>')}${button('open','View feedback','quiet small',`data-index="${i}"`)}</td></tr>`).join('')}</tbody></table></div><p class="tiny">History includes first attempts, revisions, answers and feedback you opened, and self-reported help. Written explanations are saved and are not automatically scored.</p><div class="actions">${button('export-json','Download answer history','primary')}${button('export-md','Download readable summary')}${button('print','Print summary','quiet')}</div></div><section class="card next-steps"><h2>Practice the connections</h2><ul>${C.LESSONS.map(l=>`<li${named(l)}>${esc(l.short)}: ${esc(l.next)}</li>`).join('')}</ul></section>`;}
function render(focus=false){
 stopMotion('navigation',false);
 if(blocked&&sample){app.innerHTML=codeCard('Your saved work is still here','It includes lessons that need the course code, so it opens again once you enter the code. Nothing in it has been changed.',1)+`<div class="actions">${button('raw','Download saved record')}</div>`;return;}
 if(state.view==='lesson'&&lesson().locked)state.view='orientation';
 if(blocked){app.innerHTML=`<section class="card recovery"><h1>Your saved session needs attention.</h1><p>It could not be read and has been kept unchanged. Download a copy before replacing it.</p><div class="actions">${button('raw','Download saved record','primary')}${button('reset-blocked','Replace with a new session')}</div></section><dialog id="reset-dialog"><h2>Replace the unreadable ${esc(C.TITLE)} record?</h2><p>Download the record first if you want to keep it.</p><div class="actions">${button('cancel-reset','Keep it')}${button('confirm-reset','Replace record','primary')}</div></dialog>`;return;}
 const names=state.view==='lesson'&&lesson().quantities;if(names)app.dataset.fracLetters=names;else delete app.dataset.fracLetters;
 app.innerHTML=nav()+(state.view==='orientation'?orientation():state.view==='summary'?summaryHtml():`<section class="lesson-heading"><p class="eyebrow">LESSON ${state.lessonIndex+1} OF ${lessonCount}</p><h1>${esc(lesson().title)}</h1><p class="muted">${esc(lesson().goal)}</p>${lesson().segment?`<p class="tiny lesson-standards">California ${esc(lesson().segment.replace(/^Grade/,'grade'))} · builds toward ${esc(lesson().pe.join(', '))}</p>`:''}${phases()}</section>`+(lesson().notice&&C.notice?courseNotice({...C.notice,paragraphs:[lesson().notice]},'lesson-notice-title'):'')+(state.stage==='learn'?learnHtml():state.stage==='review'?reviewHtml():taskHtml(currentTask()))+trail());
 if(state.view==='summary'&&window.QuidenceReportStore){const saved=window.QuidenceReportStore.save(C.MODULE,{...E.exportRecord(state),reportText:markdown()},state.createdAt);window.QuidenceReportStore.appendNotice(app,saved,{reportsHref:C.reportsHref});}
 const form=document.getElementById('answer-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();check();});
 updateExplorer();save();
 if(focus){const heading=app.querySelector('h1');if(heading){heading.tabIndex=-1;heading.focus();}window.scrollTo({top:0,behavior:'instant'});}
}
// Check: the first press saves the answer and stays, so the learner can write why or open the answer; the next goes on.
function check(){
 const t=currentTask(),r=E.record(state,t.id),first=r.status!=='submitted'&&checkedId!==t.id&&!(r.submissions.length&&E.answerShown(state,t.id));
 if(r.status!=='submitted'&&!E.submit(state,t.id,state.stage)){notice='Choose an answer or “I’m not sure yet” first.';document.getElementById('answer-status').textContent=notice;return;}
 notice='';checkedId=t.id;
 if(first){render();F.settle(app,false);return;}
 checkedId=null;
 if(state.stage==='predict'){state.stage='learn';step=0;}else if(state.questionIndex===0)state.questionIndex=1;else showReview();
 render(true);
}
function openAnswer(){
 const t=currentTask(),r=t&&E.record(state,t.id);if(!r||!r.submissions.length)return;
 if(r.status!=='submitted')E.submit(state,t.id,state.stage);
 if(E.showAnswer(state,t.id)){notice='';render();F.settle(app,true);}
}
function showReview(){state.stage='review';state.lessons[state.lessonIndex].reviewed=true;[asked().predict,...asked().checks].forEach(t=>E.record(state,E.answered(state,t)||t.id).feedbackSeen=true);E.log(state,'feedback_viewed',{lesson:lesson().id});}
function openLesson(index){
 if(C.LESSONS[index].locked){checkedId=null;notice='';state.view='orientation';render();Code.focus('course-code');return;}
 checkedId=null; state.lessonIndex=index;state.view='lesson';const l=lesson(),q=asked();step=0;notice='';
 if(!E.answered(state,q.predict))state.stage='predict';
 else if(E.lessonDone(state,index))state.stage='review';
 else if(state.lessons[index].seenSteps.length===4){state.stage='check';state.questionIndex=q.checks.findIndex(t=>!E.answered(state,t));if(state.questionIndex<0)showReview();}
 else state.stage='learn';
 E.log(state,'lesson_opened',{lesson:l.id});render(true);
}
app.addEventListener('input',event=>{
 const target=event.target;
 if(target.dataset.lab){
  stopMotion('control',false);
  const name=target.dataset.lab;state.labs[state.lessonIndex][name]=target.type==='checkbox'?target.checked:target.tagName==='SELECT'&&!target.dataset.numeric?target.value:Number(target.value);
  updateExplorer();save();return;
 }
 if(!target.closest('#answer-form'))return;
 const t=currentTask();if(!t)return;const form=document.getElementById('answer-form'),r=E.record(state,t.id);
 E.update(state,t.id,{choices:Array.from(form.querySelectorAll('[name="choice"]:checked')).map(x=>E.choiceOptions(state,t).find(o=>o.value===x.value)?.option.id||'invalid-choice'),explanation:form.querySelector('[name="explanation"]').value,otherHelp:form.querySelector('[name="otherHelp"]').checked});
 if(target.name==='explanation')target.classList.remove('q-why-due');
 notice='';document.getElementById('answer-status').textContent='';save();
});
app.addEventListener('change',event=>{if(event.target.dataset.lab){E.log(state,'graph_explored',{lesson:lesson().id,control:event.target.dataset.lab,settings:{...state.labs[state.lessonIndex]}});save();}});
function download(name,content,mime){if(mime==='text/markdown') content=window.QuidenceI18n?.markdown(content)||content;const url=URL.createObjectURL(new Blob([content],{type:mime})),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function reportPayload(){const payload={...E.exportRecord(state),reportText:markdown()};return window.QuidenceReportStore.prepare(C.MODULE,payload,state.createdAt);}
function markdown(){
 let s='# '+C.TITLE+'\n\n'+`Session started: ${state.createdAt}\n\n`+'Initial predictions and checks after instruction are separate observations. Written explanations need human review. Fixed choices do not establish subject mastery.\n\n';
 s+='AI tutor request: '+window.QuidenceReportStore.HANDOFF+'\n\nScope: '+C.scope+'\n\n';
 for(const [li,l] of C.LESSONS.entries()){s+=`## ${l.short}\n\n`;const sp=state.lessons[li].stepPredictions;if(sp&&sp.some(Boolean)){s+='### Predictions in the lesson steps (saved before each model opened)\n\n';l.steps.forEach((st,k)=>{if(!sp[k])return;const a=askedStep(st.activity,sp[k]);s+=`- ${a.predict}${a===st.activity?'':' (earlier question)'} ${sp[k].unsure?'Not sure yet.':sp[k].text}\n  Answer: ${closed(a.answer.short)} ${a.answer.why}\n`;});s+='\n';}for(const c of [asked(li).predict,...asked(li).checks]){const v=shown(c),t=v.task;s+=`### ${c===asked(li).predict?'Initial prediction':'Fresh question'}: ${t.prompt}${v.earlier?' (earlier wording)':''}\n\n`;state.records[v.id].submissions.forEach((r,i)=>{s+=`Attempt ${i+1}: ${answerText(t,r.answer)}\n\nResult: ${resultLabel(r.result)}\n\nSupport: lesson seen=${r.support.lessonSeen}; answer or feedback already seen=${r.support.feedbackSeen}; other help reported=${r.support.otherHelp}\n\n`;if(r.answer.explanation)s+=`Explanation (not automatically scored):\n\n${r.answer.explanation.split('\n').map(line=>'> '+line).join('\n')}\n\n`;});s+=`${t.explanation}\n\n`;}s+=`Next step: ${l.next}\n\n`;}
 return s;
}
app.addEventListener('click',event=>{
 if(event.target.closest('[data-q-answer]')&&!blocked){if(state.stage==='learn')openStepAnswer();else openAnswer();return;}
 const go=!blocked&&event.target.closest('[data-q-back],[data-q-go],[data-q-over]');
 if(go){if(go.disabled)return;if(go.hasAttribute('data-q-back'))goBack();else if(go.hasAttribute('data-q-go'))openPart('check',Number(go.dataset.qGo));else clearLesson();return;}
 const b=event.target.closest('[data-action]');if(!b||b.disabled)return;const action=b.dataset.action,i=Number(b.dataset.index);notice='';
 if(action==='raw'){download('Quidence_'+C.TITLE.replace(/\W+/g,'_')+'_Saved_Record.json',raw,'application/json');return;}
 if(action==='reset-blocked'){document.getElementById('reset-dialog').showModal();return;}
 if(action==='cancel-reset'){document.getElementById('reset-dialog').close();return;}
 if(action==='confirm-reset'){state=E.fresh();blocked=false;raw='';hasStored=true;step=0;render(true);return;}
 if(blocked)return;
 if(action==='play-motion'){playMotion();return;}
 stopMotion('navigation',false);
 leave();
 if(action==='home')state.view='orientation';
 else if(action==='start')state.view='lesson';
 else if(action==='open'){openLesson(i);return;}
 else if(action==='summary'){if(!E.allDone(state))return;state.view='summary';}
 else if(action==='save-step-prediction'||action==='skip-step-prediction'){
  if(stepPrediction())return;
  const field=document.getElementById('step-prediction'),text=action==='save-step-prediction'&&field?field.value.trim().slice(0,500):'';
  if(action==='save-step-prediction'&&!text){const status=document.getElementById('step-predict-status');if(status)status.textContent='Write a prediction, or choose “I’m not sure yet”.';if(field)field.focus();return;}
  const ls=state.lessons[state.lessonIndex];ls.stepPredictions=ls.stepPredictions||[null,null,null,null];
  const {version}=lesson().steps[step].activity,asked=version?{version}:{};
  ls.stepPredictions[step]={text,unsure:!text,at:new Date().toISOString(),...asked};E.log(state,'step_prediction_saved',{lesson:lesson().id,step,unsure:!text,...asked});
 }
 else if(action==='step')step=i;
 else if(action==='prev-step'){if(step>0)step--;else state.stage='predict';}
 else if(action==='next-step'){if(step<3)step++;else if(state.lessons[state.lessonIndex].seenSteps.length===4){state.stage='check';state.questionIndex=0;}}
 else if(action==='reset-lab'){state.labs[state.lessonIndex]=E.defaultLabs()[state.lessonIndex];render();document.getElementById('lab-'+openControls()[0].name).focus();return;}
 else if(action==='phase'){openPart(b.dataset.phase);return;}
 else if(action==='relearn'){state.stage='learn';step=0;}
 else if(action==='revise'){state.stage='check';state.questionIndex=i;}
 else if(action==='continue'){if(E.allDone(state))state.view='summary';else{const next=state.lessonIndex<lessonCount-1?state.lessonIndex+1:C.LESSONS.findIndex((_,j)=>!E.lessonDone(state,j));openLesson(next);return;}}
 else if(action==='export-json'){download('Quidence_'+C.TITLE.replace(/\W+/g,'_')+'_Answer_History.json',JSON.stringify(reportPayload(),null,2),'application/json');return;}
 else if(action==='export-md'){download('Quidence_'+C.TITLE.replace(/\W+/g,'_')+'_Learning_Summary.md',window.QuidenceReportTools.markdown(C.TITLE,reportPayload()),'text/markdown');return;}
 else if(action==='print'){try{const ok=window.QuidenceReportTools.openPrint(window.QuidenceReportTools.printable(document.title,reportPayload()));notice=ok?'The report opened in a new tab. Print / save as PDF there.':'Allow pop-ups or download the readable report.';}catch{notice='The report tab could not open. Download the readable report.';}render();return;}
 else return;
 const local=state.stage==='learn'&&['step','prev-step','next-step','save-step-prediction','skip-step-prediction'].includes(action);
 render(!local);if(local){const h=app.querySelector('h2');h.tabIndex=-1;h.focus();}
});
render();
})();

