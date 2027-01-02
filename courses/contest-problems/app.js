'use strict';
// Contest Problem Solving. Worked examples are revealed one step at a time; practice problems take a choice, how
// sure the learner is, and an answer-or-blank decision; timed sets are scored with the 6 / 1.5 / 0 rule.
// The saved record follows the course pattern: a record that cannot be read, or that another tab changed, is never
// overwritten. New work is then kept on screen and can be exported, and the saved original can be exported as it is.
// There are several banks (thinking, geometry, remainder and algebra problems). Each keeps its own answers in the record, but
// only one timed set runs at a time, so there is a single clock.
// "Choose the method first" mixes banks: the learner reads a problem and chooses the method to start with. These
// choices have their own place in the record, apart from the answers.
const K=QuidenceContest,B=QuidenceContestBank,F=QuidenceCheckFlow,M=B.METHODS||null,BANK_IDS=Object.keys(B.BANKS),KEY='quidence_contest_problems_v1';
const storage={getItem:k=>(window.QuidenceStorage||window.localStorage).getItem(k),setItem:(k,v)=>(window.QuidenceStorage||window.localStorage).setItem(k,v),removeItem:k=>(window.QuidenceStorage||window.localStorage).removeItem(k)};
const $=id=>document.getElementById(id),esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// Text with a power whose exponent is a power itself, written 2^(3^n) or 2^(3²): Unicode has no raised ⁿ above a raised
// ³, so the page draws it raised twice. The written form stays in the page as hidden text, for copying, searching and
// exports, and a screen reader hears it in words. Every other power is written with Unicode superscripts.
const BARE=/^(\d+|[a-z])$/,sup=(a,b)=>`<i data-t="${a}"></i><sup><i data-t="${b}"></i></sup>`;
function power(all,base,exp){
 const square=exp.match(/^(\d+|[a-z])²$/),two=exp.split('^');
 const inner=square?sup(square[1],'2'):two.length===2&&two.every(x=>BARE.test(x))?sup(...two):null;if(!inner)return all;
 const words=square?square[1]+' squared':two.join(' to the power ');
 return`<span class="pow" role="img" aria-label="${base} to the power of (${words})"><span class="pow-src">${all}</span><i data-t="${base}"></i><sup>${inner}</sup></span>`;
}
const text=s=>esc(s).replace(/(\d+|\b[a-z])\^\(([^()]*)\)/g,power);
let BANK,ORDER,PRACTICE;
function useBank(id){BANK=B.BANKS[id];ORDER=BANK.units.flatMap(u=>u.problems);PRACTICE=ORDER.filter(x=>BANK.problems[x].kind==='practice');}
useBank(BANK_IDS[0]);
const bankOf=id=>BANK_IDS.find(b=>Object.hasOwn(B.BANKS[b].problems,id))||null;
// The banks that the method rounds draw from, and their names in a sentence: "thinking, geometry and remainder problems".
const METHOD_BANKS=M?BANK_IDS.filter(b=>M.rounds.some(r=>r.problems.some(id=>bankOf(id)===b))):[];
const bankNames=ids=>K.joined(ids.map(id=>B.BANKS[id].title.toLowerCase().replace(/ problems$/,'')))+' problems';
const methodMix=()=>`${METHOD_BANKS.length===BANK_IDS.length?'All ':''}${METHOD_BANKS.length} banks, mixed`;
let rec=K.fresh(),view={kind:'problem',id:ORDER[0]},drafts={},setDrafts={},hintOpen={},retry={},answerOpen={},methodDraft={},methodAgain={},methodOpen={},toastTimer,tick=null;
let storeAvailable=true,blockedOriginal=null,lastStored=null,saveBlocked=false,blockedReason='unreadable',unsaved=false;

const unitOf=id=>BANK.units.find(u=>u.problems.includes(id));
const tierOf=u=>BANK.tiers.find(t=>t.id===u.tier);
const bankRec=()=>rec.banks[BANK.id]||{practice:{},examples:{},sets:[]};
const openRun=()=>K.openSet(rec,BANK);
// The open timed set in any bank, with the bank it belongs to.
function openAny(){for(const id of BANK_IDS){const run=K.openSet(rec,B.BANKS[id]);if(run)return{bank:id,run};}return null;}
const bankOfRun=run=>BANK_IDS.find(id=>rec.banks[id]?.sets.includes(run))||BANK.id;
const runById=id=>bankRec().sets.find(r=>r.id===id)||null;
const fmt=x=>Number.isInteger(x)?String(x):String(x);
const chance=s=>`${s.n} in ${s.d}`;
const clock=sec=>`${Math.floor(sec/60)}:${String(sec%60).padStart(2,'0')}`;
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').hidden=true,3500);}
function announce(text){$('announce').textContent='';setTimeout(()=>$('announce').textContent=text,30);}
function status(text){$('save-status').textContent=text;}

// ---- Saving ----
function blockedMessage(){return blockedReason==='conflict'?'Saved work changed in another tab. Export your current work before reloading; new answers are not saved.':'The saved record could not be read. Export your current work and the saved original before resetting; new answers are not saved.';}
// Another tab may write the same content in a different key order; only a change in content is a conflict.
function canonical(v){return Array.isArray(v)?'['+v.map(canonical).join(',')+']':v&&typeof v==='object'?'{'+Object.keys(v).sort().map(k=>JSON.stringify(k)+':'+canonical(v[k])).join(',')+'}':JSON.stringify(v);}
function sameRecord(a,b){if(a===b)return true;if(a===null||b===null)return false;try{return canonical(JSON.parse(a))===canonical(JSON.parse(b));}catch{return false;}}
function persist(){
 if(saveBlocked){status(blockedMessage());return;}
 try{const live=storage.getItem(KEY);if(!sameRecord(live,lastStored)){blockedOriginal=live;lastStored=live;saveBlocked=true;blockedReason='conflict';status(blockedMessage());return;}
  const text=JSON.stringify(rec);storage.setItem(KEY,text);lastStored=text;storeAvailable=true;unsaved=false;status('Saved on this device.');}
 catch{storeAvailable=false;status('This browser could not save your work. Export it to keep a copy.');}
}
function changed(){unsaved=true;persist();}
function restore(){
 let raw;try{raw=storage.getItem(KEY);}catch{storeAvailable=false;status('This browser does not allow saving here. Export your work to keep a copy.');return;}
 lastStored=raw;if(raw===null)return;let data=null;try{data=JSON.parse(raw);}catch{}
 const ok=K.hydrate(data,B.BANKS,M);if(!ok){blockedOriginal=raw;saveBlocked=true;blockedReason='unreadable';status(blockedMessage());return;}
 rec=ok;
}

// ---- Route ----
function problemState(id){
 const p=BANK.problems[id],b=bankRec();
 if(p.kind==='example'){const e=b.examples[id];return e&&e.shown>=p.steps.length?['Worked example · read','right']:e&&e.shown?[`Worked example · ${e.shown} of ${p.steps.length} steps`,'']:['Worked example',''];}
 const a=b.practice[id]?.[0];if(!a)return['Practice',''];
 return a.verdict==='right'?['Right · 6 points','right']:a.verdict==='wrong'?['Wrong · 0 points','wrong']:['Blank · 1.5 points',''];
}
function renderBanks(){
 const el=$('banks');if(BANK_IDS.length<2){el.hidden=true;el.innerHTML='';return;}
 el.hidden=false;el.innerHTML=`<span class="bank-label" id="bank-label">Problem bank</span>`+BANK_IDS.map(id=>{const b=B.BANKS[id],n=b.units.reduce((s,u)=>s+u.problems.length,0);return`<button data-bank="${id}" aria-pressed="${id===BANK.id}"><span>${esc(b.title)}</span><small>${n} problems${K.unseenIds(b).length?` + ${K.unseenIds(b).length} kept back`:''} · ${b.units.length} units</small></button>`;}).join('');
}
function renderRoute(){
 $('route-eyebrow').textContent=BANK.title.toUpperCase();
 const cur=view.kind==='problem'?view.id:null,tried=PRACTICE.filter(id=>bankRec().practice[id]).length;
 $('route').innerHTML=`<p class="route-tier">${tried} of ${PRACTICE.length} practice problems tried</p>`+BANK.tiers.map(t=>`<p class="route-tier">${esc(t.title.toUpperCase())} · ${esc(t.like)}</p>`+BANK.units.filter(u=>u.tier===t.id).map(u=>`<div class="route-unit"><p class="route-unit-name">${esc(u.title)}</p>`+u.problems.map(id=>{const p=BANK.problems[id],[sub,cls]=problemState(id);return`<button class="route-item" data-problem="${id}" aria-current="${id===cur}"><span class="route-number">${p.n}</span><span><span class="route-name">${esc(p.title)}</span><span class="route-sub ${cls}">${esc(sub)}</span></span></button>`;}).join('')+'</div>').join('')).join('');
 $('problem-select').innerHTML=BANK.units.map((u,i)=>`<optgroup label="Unit ${i+1}: ${esc(u.title)}">`+u.problems.map(id=>{const p=BANK.problems[id];return`<option value="${id}"${id===cur?' selected':''}>${p.n}. ${esc(p.title)} (${esc(problemState(id)[0])})</option>`;}).join('')+'</optgroup>').join('')+(M?`<option value="methods"${view.kind==='methods'?' selected':''}>Choose the method first</option>`:'')+`<option value="sets"${cur||view.kind==='methods'?'':' selected'}>Timed sets</option>`;
}

// ---- Shared pieces ----
function figure(p){return p.figure&&B.FIGURES[p.figure]?`<div class="figure">${B.FIGURES[p.figure]()}</div>`:'';}
function statement(p){return`<p class="statement">${text(p.text)}</p>`+figure(p);}
function choiceList(p,{name=null,picked=null,mark=false,disabled=false}={}){
 return`<fieldset class="choices"><legend>${name?'Choose an answer':'Answer choices'}</legend>`+p.choices.map((c,i)=>{const L=K.LETTERS[i],cls=mark&&L===p.answer?' answer':mark&&L===picked?' mine-wrong':'';
  return name?`<label class="choice${cls}"><input type="radio" name="${name}" value="${L}"${picked===L?' checked':''}${disabled?' disabled':''}><b>(${L})</b><span>${text(c)}</span></label>`:`<div class="choice static${cls}"><b>(${L})</b><span>${text(c)}</span></div>`;}).join('')+'</fieldset>';
}
function sureList(name,picked){
 return`<fieldset class="sure"><legend>How sure are you?</legend>`+K.SURE.map(s=>`<label class="choice"><input type="radio" name="${name}" value="${s.value}"${picked===s.value?' checked':''}><span>${esc(s.label)}</span><small>about ${chance(s)}</small></label>`).join('')+'</fieldset>';
}
function ruleText(v){
 const s=K.sureOf(v),d=K.decision(v);
 return`At this level (about ${chance(s)}), an answer is worth 6 × ${s.n}/${s.d} = ${fmt(K.expected(v))} points on average, and a blank is worth 1.5. `+(d==='answer'?'The 1/4 rule says: answer.':d==='blank'?'The 1/4 rule says: leave it blank.':'Both are worth 1.5 on average, so either choice is fine.');
}
function solution(p){
 return`<div class="steps">${p.steps.map(([label,body])=>`<div class="step"><p class="step-label">${esc(label)}</p><p>${text(body)}</p></div>`).join('')}</div>`+answerLine(p)+tail(p);
}
function answerLine(p){return`<p class="takeaway"><b>Answer</b>(${p.answer}) ${text(p.choices[K.LETTERS.indexOf(p.answer)])}</p>`;}
function tail(p){
 return`<p class="trap"><b>Trap</b>${text(p.trap)}</p><p class="takeaway"><b>Takeaway</b>${text(p.takeaway)}</p>`+(p.idea?`<p class="source">The method is also used in ${esc(p.idea.source)}, a different problem; see “About these problems”.</p>`:'');
}

// ---- Unit head ----
function renderUnitHead(){
 if(view.kind==='methods'){renderMethodHead();return;}
 if(view.kind!=='problem'){$('unit-head').hidden=true;return;}
 const u=unitOf(view.id),t=tierOf(u),i=BANK.units.indexOf(u),first=u.problems[0]===view.id;
 $('unit-head').hidden=false;
 $('unit-head').innerHTML=`<div class="unit-meta"><span class="badge">${esc(t.title)}</span><span class="badge gray">${esc(t.like)}</span><span class="badge gray">Unit ${i+1} of ${BANK.units.length}</span></div><h2>${esc(u.title)}</h2><p>${text(t.lead)}</p><details class="think"${first?' open':''}><summary>Think first: three ideas for this unit</summary><ul>${u.think.map(x=>`<li>${text(x)}</li>`).join('')}</ul></details>`;
}

// ---- Worked example ----
function renderExample(p){
 const e=bankRec().examples[p.id]||{shown:0,guess:null},shown=e.shown,done=shown>=p.steps.length;
 const guess=`<div class="actions" role="group" aria-label="Your first guess">${K.LETTERS.map(L=>`<button data-guess="${L}" aria-pressed="${e.guess===L}"${shown?' disabled':''}>(${L})</button>`).join('')}</div>`;
 let html=`<div class="kicker"><span>WORKED EXAMPLE · PROBLEM ${p.n}</span><span>${shown} of ${p.steps.length} steps shown</span></div><h3>${esc(p.title)}</h3>${statement(p)}${choiceList(p,{mark:done})}`;
 html+=`<p class="next-prompt">${shown?'Your first guess, before any step: '+(e.guess?`(${e.guess}).`:'none.'):'Before you read the solution, pick a first guess if you like. It is not scored; it locks when the first step opens.'}</p>${shown?'':guess}`;
 html+=`<div class="steps">${p.steps.slice(0,shown).map(([label,body])=>`<div class="step"><p class="step-label">${esc(label)}</p><p>${text(body)}</p></div>`).join('')}</div>`;
 if(!done)html+=`<p class="next-prompt">${shown?'What would you do next? Think it through, then open the next step.':'How would you start? Think for a minute, then open the first step.'}</p><div class="actions"><button class="primary" id="next-step">Show step ${shown+1} of ${p.steps.length}: ${esc(p.steps[shown][0])}</button>${shown<p.steps.length-1?'<button id="all-steps">Show all the steps</button>':''}</div>`;
 else html+=answerLine(p)+(e.guess?`<p class="next-prompt">Your first guess was (${e.guess}): ${e.guess===p.answer?'right.':'not this one.'}</p>`:'')+tail(p);
 return html;
}

// ---- Practice ----
function renderPractice(p){
 const atts=bankRec().practice[p.id]||[],last=atts.at(-1),run=openRun();
 let html=`<div class="kicker"><span>PRACTICE · PROBLEM ${p.n}</span><span>${atts.length?`${atts.length} attempt${atts.length>1?'s':''} · the first one counts`:'Not tried yet'}</span></div><h3>${esc(p.title)}</h3>${statement(p)}`;
 if(run&&run.problems.includes(p.id))return html+`<p class="rule">This problem is in your timed set. Answer it there; its solution opens when the set is finished.</p><div class="actions"><button class="primary" data-go="set">Back to the timed set</button></div>`;
 const open=!!answerOpen[p.id],next=ORDER[ORDER.indexOf(p.id)+1];
 if(last&&!retry[p.id])return html+choiceList(p,{mark:open,picked:last.choice})+result(p,last)+attemptList(atts)+F.panel({asks:false,shown:open,answer:F.answer({result:last.verdict==='right'?'correct':last.verdict==='wrong'?'revisit':'open',title:`The answer is (${p.answer}).`,body:solution(p),level:4})})+`<div class="actions">${next?`<button class="primary" data-problem="${next}" data-q-check>Next problem →</button>`:''}<button id="retry">Try it again</button></div>`;
 const d=drafts[p.id]||{choice:null,sure:null};
 html+=choiceList(p,{name:'choice',picked:d.choice});
 if(d.choice)html+=sureList('sure',d.sure);
 if(d.sure)html+=`<p class="rule">${esc(ruleText(d.sure))}</p>`;
 if(hintOpen[p.id])html+=`<p class="hint"><b>Ask yourself:</b> ${text(p.hint)}</p>`;
 html+=`<div class="actions"><button class="primary" id="submit"${d.choice&&d.sure?'':' disabled'}>Check${d.choice?` (${d.choice})`:''}</button><button id="blank">Leave it blank</button>${hintOpen[p.id]?'':'<button id="hint">Show a hint</button>'}${retry[p.id]?'<button id="cancel-retry">Keep my last attempt</button>':''}</div>`;
 html+=`<p class="note">${d.choice&&d.sure?'If you leave it blank, your choice is kept as a private guess, so you can see whether answering would have paid.':'Pick a choice and say how sure you are to check it. You can also leave it blank for 1.5 points.'}${hintOpen[p.id]?'':' Using the hint is noted in your record.'}</p>`;
 return html;
}
function result(p,a){
 const s=a.choice===null?null:K.sureOf(a.sure),d=s?K.decision(a.sure):null;
 let head,body=[];
 if(a.verdict==='right'){head='Right: 6 points.';}
 else if(a.verdict==='wrong'){head='Not this time: 0 points.';body.push('A blank would have given 1.5 points.');}
 else{head='Left blank: 1.5 points.';if(a.choice)body.push(`Your private guess (${a.choice}) was ${a.choice===p.answer?'right: answering would have given 6 points.':'wrong: answering would have given 0 points.'}`);}
 if(s){const said=`You said “${s.label}” (about ${chance(s)}).`;const answered=!a.blank;
  body.push(said+' '+(d==='either'?'At that level an answer and a blank are worth the same on average.':(d==='answer')===answered?`Following the 1/4 rule, you ${answered?'answered':'left it blank'}.`:`The 1/4 rule says ${d==='answer'?'answer':'leave it blank'} at that level; you ${answered?'answered':'left it blank'}.`));}
 if(a.hint)body.push('You used the hint.');
 return`<div class="result ${a.verdict}" id="result" tabindex="-1"><strong>${esc(head)}</strong>${body.map(t=>`<p>${esc(t)}</p>`).join('')}</div>`;
}
function attemptList(atts){
 if(atts.length<2)return'';
 return`<ol class="history">${atts.map(a=>`<li>${a.choice===null?'Blank':a.blank?`Blank, private guess (${a.choice})`:`(${a.choice})`}${a.sure?`, “${esc(K.sureOf(a.sure).label)}”`:''}: ${a.verdict}, ${a.points} points${a.hint?', with the hint':''}</li>`).join('')}</ol>`;
}

// ---- Timed sets ----
function renderSetsCard(){
 const o=openAny(),done=bankRec().sets.filter(r=>r.finishedAt).slice().reverse();
 let html=`<span class="eyebrow">PRACTICE LIKE THE CONTEST</span><h2 id="sets-title">Timed sets</h2><p>A clock, an answer sheet and the 6 / 1.5 / 0 scoring. Say how sure you are for every answer: the report compares your choices with the 1/4 rule and shows how often each level of sureness was right. ${BANK.sets.some(s=>s.unseen)?`“${esc(BANK.sets.find(s=>s.unseen).title)}” has problems that are nowhere else on this page. The other sets reuse the practice problems, so the report keeps apart the points on any you have already met.`:'The sets reuse the practice problems, so the report keeps apart the points on any you have already met.'} The clock keeps running if you close the page. When you start, you can choose time and a half, double time or no time limit.</p>`;
 html+=`<div class="set-list">${BANK.sets.map(s=>`<div class="set-item"><h3>${esc(s.title)}</h3><p>${esc(s.lead)}</p><p>${s.problems.length} problems · ${s.minutes} minutes</p><div class="actions">${o?o.bank===BANK.id&&o.run.set===s.id?'<button class="primary" data-go="set">Back to this set</button>':'<button disabled>Finish your open set first</button>':`<button class="primary" data-start="${s.id}">Start</button>`}</div></div>`).join('')}</div>`;
 if(done.length)html+=`<div class="past"><p class="next-prompt">Finished sets</p><ul>${done.map(r=>{const def=K.setsOf(BANK,r.version).find(x=>x.id===r.set),rep=K.setReport(BANK,r);return`<li>${esc(def.title)}${rep.time!==null&&rep.time!==1?` (${K.TIME_WORDS[rep.time]})`:''}, ${esc(r.finishedAt.slice(0,16).replace('T',' '))} UTC: ${rep.points} of ${rep.max} points · <button class="text-button" data-report="${esc(r.id)}">See the report</button></li>`;}).join('')}</ul></div>`;
 $('sets').innerHTML=html;$('sets').hidden=view.kind==='set'||view.kind==='methods';
}
function renderBanner(){
 const o=openAny();if(!o){$('set-banner').innerHTML='';return;}
 const run=o.run,bank=B.BANKS[o.bank],def=K.setsOf(bank,run.version).find(x=>x.id===run.set),left=K.remaining(run),n=Object.keys(run.answers).length;
 $('set-banner').innerHTML=`<div class="set-banner"><span><b>${esc(def.title)}</b>${BANK_IDS.length>1?` · ${esc(bank.title)}`:''} · ${n} of ${run.problems.length} answered</span>${timerHtml(run)}<span>${view.kind==='set'?'<button id="finish">Finish now</button>':'<button data-go="set">Back to the set</button>'}</span></div>`;
}
// The clock in the banner: time left, or the time taken when the set has no limit.
function timerHtml(run){
 if(run.limit===null)return`<span class="timer" role="timer" aria-label="Time taken, no time limit">${clock(K.elapsed(run))} taken</span>`;
 const left=K.remaining(run);return`<span class="timer${left<120?' low':''}" role="timer" aria-label="Time left">${clock(left)}</span>`;
}
function timeLabel(run,def){const t=K.timeOf(run,def);return t===0?'no time limit':`${K.minutesText(run.limit/60)} minutes${t===1?'':` (${K.TIME_WORDS[t]})`}`;}
function renderSet(run){
 const def=K.setsOf(BANK,run.version).find(x=>x.id===run.set);
 let html=`<div class="kicker"><span>TIMED SET</span><span>${run.problems.length} problems · ${timeLabel(run,def)}</span></div><h2 class="work-title">${esc(def.title)}</h2><p class="next-prompt">An answer is saved once you pick a choice and say how sure you are. Tick “leave it blank” to score 1.5 instead; your choice is then kept as a private guess.</p>`;
 run.problems.forEach((id,i)=>{const p=K.problem(BANK,run.version,id),a=run.answers[id],d=setDrafts[id]||{},choice=a?a.choice:d.choice??null,sure=a?a.sure:null;
  html+=`<section class="set-problem" data-set-problem="${id}" aria-label="Question ${i+1}"><div class="kicker"><span>QUESTION ${i+1} OF ${run.problems.length}</span><span>${a?a.blank?'Blank':'Answered':choice?'Choose how sure you are':'Not answered'}</span></div>${statement(p)}${choiceList(p,{name:'set-'+id,picked:choice})}`;
  if(choice)html+=sureList('setsure-'+id,sure);
  if(a&&a.choice)html+=`<label class="blank-box"><input type="checkbox" data-blank="${id}"${a.blank?' checked':''}> Leave it blank on the answer sheet (1.5 points)</label>`;
  if(choice)html+=`<div class="actions"><button data-clear="${id}">Clear my answer</button></div>`;
  html+='</section>';});
 html+=`<div class="pager"><span class="note">Unanswered problems count as blanks.</span><button class="primary" id="finish-bottom">Finish the set</button></div>`+F.trail({over:Object.keys(run.answers).length+Object.keys(setDrafts).length>0&&F.OVER});
 return html;
}
// After a set of new problems: which method each problem needed, next to the learner's practice on that method.
function unseenHtml(run){
 const rows=K.unseenReport(rec,BANK,run);if(!rows)return'';
 const right=rows.filter(x=>x.verdict==='right').length,again=rows.filter(x=>x.verdict!=='right');
 return`<h3 class="next-prompt" id="method-report">Which method it was</h3><p class="note">You got ${right} of ${rows.length} right without being told the method. In practice the method is named, so compare: right in practice but not here can mean that you know the method but did not see that it fits.</p><table class="report-table method-table"><thead><tr><th>Method</th><th>In practice, first tries</th><th class="here">Here</th></tr></thead><tbody>${rows.map(x=>`<tr><td>${esc(x.method)}<small>${x.n}. ${esc(x.title)}</small></td><td>${K.triedText(x)}</td><td class="here v-${x.verdict}">${x.verdict}</td></tr>`).join('')}</tbody></table>${again.length?`<p class="note">Worked examples to read again:</p><div class="compare-list plain"><span>${again.map(x=>`<button class="text-button" data-open="${x.example}">${esc(x.method)}</button>`).join('')}</span></div>`:''}<p class="note last">One problem for each method says little. Take it as a hint where to go on, not as a measurement.</p>`;
}
function renderReport(run){
 const def=K.setsOf(BANK,run.version).find(x=>x.id===run.set),r=K.setReport(BANK,run,K.seenBefore(rec,BANK,run)),c=r.calibration,ruleWord={answer:'answer',blank:'blank',either:'either'},seenWord=k=>'met '+K.SEEN[k];
 let html=`<div class="kicker"><span>REPORT</span><span>Finished ${esc(run.finishedAt.slice(0,16).replace('T',' '))} UTC</span></div><h2 class="work-title">${esc(def.title)}</h2>`;
 html+=`<div class="stats"><div><span>${fmt(r.points)}</span>of ${r.max} points</div><div><span>${r.right}</span>right · ${r.wrong} wrong · ${r.blank} blank</div><div><span>${fmt(r.rulePoints)}</span>points with the 1/4 rule</div></div>`;
 if(K.timeText(r))html+=`<p class="note" id="time-note">${esc(K.timeText(r))}</p>`;
 if(K.restartText(r))html+=`<p class="note" id="restart-note">${esc(K.restartText(r))}</p>`;
 if(r.fresh.count<r.rows.length)html+=`<p class="met-note" id="met-note">${esc(K.metText(r))}</p>`;
 html+=`<p class="note">“With the 1/4 rule” keeps your choices and your own sureness, but answers exactly when the sureness is above 1/4 and leaves a blank when it is below. It tests your answer-or-blank decisions against your own judgement, not against hindsight.</p>`;
 html+=`<table class="report-table"><thead><tr><th>Problem</th><th>Your answer</th><th>How sure</th><th>Result</th><th>1/4 rule</th></tr></thead><tbody>${r.rows.map(x=>`<tr${x.seen?' class="met"':''}><td>${x.n}. ${esc(x.title)}${x.seen?`<span class="met-tag">${seenWord(x.seen)}</span>`:''}</td><td>${x.choice===null?'—':x.blank?`blank (${x.choice})`:`(${x.choice})`}</td><td>${x.sure?esc(K.sureOf(x.sure).label):'—'}</td><td class="v-${x.verdict}">${x.verdict}, ${fmt(x.points)}</td><td>${ruleWord[x.rule]}, ${fmt(x.rulePoints)}</td></tr>`).join('')}</tbody></table>`;
 html+=unseenHtml(run);
 if(c.count)html+=`<p class="next-prompt">How sure, and how often right</p><ul class="calib">${c.levels.map(l=>`<li>${esc(l.label)} (about ${chance(K.sureOf(l.value))}): ${l.right} of ${l.count} right</li>`).join('')}</ul><p class="note">Brier score ${c.brier} over ${c.count} answers. It is the average of (sureness − result)², where the result is 1 for right and 0 for wrong: 0 is perfect, and saying “a blind guess” every time scores about 0.16. A handful of answers says little; look for a pattern over several sets.</p>`;
 html+=r.rows.map(x=>{const p=K.problem(BANK,run.version,x.id);return`<details class="report-solution"><summary>Solution: ${x.n}. ${esc(x.title)}</summary><div>${statement(p)}${solution(p)}</div></details>`;}).join('');
 html+=`<div class="pager"><button data-go="problems">Back to the problems</button>${!openAny()&&BANK.sets.some(s=>s.id===run.set)?`<button data-start="${esc(run.set)}">Take this set again</button>`:''}</div>`;
 return html;
}

// ---- Choose the method first ----
const shortName=title=>title.split(':')[0];
const methodTitle=id=>K.methodUnit(B.BANKS,id).title;
const methodChoices=id=>rec.methods?.answers[id]||[];
const inOpenSet=id=>!!openAny()?.run.problems.includes(id);
// The first problem without a choice: in this round, or from the beginning when no round is given.
function methodStart(round=null){
 const rounds=round===null?M.rounds.map((_,i)=>i):[round];
 for(const i of rounds){const at=M.rounds[i].problems.findIndex(id=>!methodChoices(id).length&&!inOpenSet(id));if(at>=0)return{kind:'methods',round:i,at};}
 return{kind:'methods',round:round??M.rounds.length-1,end:true};
}
function renderMethodCard(){
 const el=$('method-card');el.hidden=!M;if(!M)return;
 const s=K.methodSummary(rec,B.BANKS,M.rounds.flatMap(r=>r.problems)),next=methodStart(),here=view.kind==='methods';
 el.innerHTML=`<div><span class="eyebrow">${methodMix().toUpperCase()}</span><h2>Choose the method first</h2><p>In a contest nobody tells you which method a problem needs. Read a problem, choose the method you would start with, and see at once why it fits or not. You do not work out the answer.</p></div><div class="method-go"><p>${s.done?`${s.done} of ${s.total} done · ${s.right} right on the first choice`:`${s.total} problems in ${M.rounds.length} rounds`}</p>${here?'<button data-go="problems">Back to the problems</button>':`<button class="primary" data-go="methods">${!s.done?'Start with round 1':next.end?'See how it went':`Go on with ${esc(M.rounds[next.round].title.toLowerCase())}`}</button>`}</div>`;
}
function renderMethodHead(){
 const round=M.rounds[view.round];
 $('unit-head').hidden=false;
 $('unit-head').innerHTML=`<div class="unit-meta"><span class="badge">${methodMix()}</span><span class="badge gray">${esc(round.title)} of ${M.rounds.length}</span></div><h2>Choose the method first</h2><p>Read the problem and choose the method you would start with. You do not need to work out the answer.</p><details class="think"><summary>How these rounds work</summary><ul><li>Each problem has four methods to choose from. One of them is the way in, and the other three do not help there.</li><li>In its own bank, a problem stands under the name of its method. Here the name is hidden, so you practice finding the method.</li><li>Your first choice counts. You can choose again as often as you like.</li><li>Rounds 1 and 2 use the worked examples, and rounds 3 to 6 the practice problems. Timed sets use the practice problems too, so a set tells you which of its problems you have met here.</li>${METHOD_BANKS.length<BANK_IDS.length?`<li>The rounds use the ${bankNames(METHOD_BANKS)}. The ${bankNames(BANK_IDS.filter(b=>!METHOD_BANKS.includes(b)))} are not in them.</li>`:''}</ul></details><div class="round-row" role="group" aria-label="Rounds">${M.rounds.map((r,i)=>{const s=K.methodSummary(rec,B.BANKS,r.problems);return`<button data-round="${i}" aria-pressed="${i===view.round}"><span>${esc(r.title)}</span><small>${s.done===s.total?`${s.right} of ${s.total} right`:s.done?`${s.done} of ${s.total} done`:'not started'}</small></button>`;}).join('')}</div>`;
}
function methodTrail(){
 const round=M.rounds[view.round],done=round.problems.map(id=>methodChoices(id).length>0),any=done.some(Boolean);
 return F.trail({items:round.problems.map((id,i)=>({done:done[i],open:true,label:'Problem '+(i+1)})),at:view.end?-1:view.at,what:'Problem',name:'Problems in this round',back:!view.end&&view.at>0?'← Previous problem':false,report:!view.end&&done.every(Boolean),over:any&&F.OVER});
}
// The right method, the clue in the problem that points to it, and why the others do not fit. The reason against the
// learner's own choice already stands above.
function methodAnswer(p,bank,item,a){
 const others=item.options.filter(o=>o!==p.unit&&o!==a.choice);
 return F.answer({result:a.right?'correct':'revisit',title:'The method: '+shortName(methodTitle(p.unit))+'.',level:4,body:`<p class="takeaway"><b>The clue</b>${text(item.clue)}</p><p class="next-prompt">Why the other ${others.length===2?'two':'three'} do not help here</p><ul class="why-list">${others.map(o=>`<li><b>${esc(shortName(methodTitle(o)))}.</b> ${text(item.why[o])}</li>`).join('')}</ul><div class="actions"><button data-open="${p.id}">${p.kind==='example'?'Read the worked example':'Work out this problem'}: ${esc(bank.title)}, ${p.n}</button></div>`});
}
function renderMethod(){
 const round=M.rounds[view.round],id=round.problems[view.at],bank=K.bankWith(B.BANKS,id),list=methodChoices(id),last=list.at(-1),p=last?K.problem(bank,last.bank,id):bank.problems[id],item=K.methodItem(M,last?last.version:M.version,id);
 let html=`<div class="kicker"><span>${esc(round.title.toUpperCase())} · PROBLEM ${view.at+1} OF ${round.problems.length}</span><span>${list.length?`${list.length} choice${list.length>1?'s':''} · the first one counts`:'Not tried yet'}</span></div><h3>Problem ${view.at+1}: which method would you start with?</h3>${statement(p)}`;
 const nextAt=view.at+1<round.problems.length,next=`<button class="primary" data-method-next data-q-check>${nextAt?'Next problem →':'See how the round went →'}</button>`;
 if(inOpenSet(id)&&(!last||methodAgain[id]))return html+`<p class="rule">This problem is in your timed set. You can choose its method here when the set is finished.</p><div class="actions"><button class="primary" data-go="set">Back to the timed set</button>${next.replace('class="primary" ','')}</div>`+methodTrail();
 if(!last||methodAgain[id]){
  const it=K.methodItem(M,M.version,id),picked=methodDraft[id]||null;
  return html+`<fieldset class="choices"><legend>Choose a method</legend>${it.options.map(o=>`<label class="choice"><input type="radio" name="method" value="${o}"${picked===o?' checked':''}><span>${esc(methodTitle(o))}</span></label>`).join('')}</fieldset><div class="actions"><button class="primary" data-method-check${picked?'':' disabled'}>Check</button>${methodAgain[id]?'<button data-method-keep>Keep my last choice</button>':''}</div><details class="think"><summary>What do these four methods do?</summary><ul>${it.options.map(o=>`<li><b>${esc(shortName(methodTitle(o)))}.</b> ${text(K.methodUnit(B.BANKS,o).think[0])}</li>`).join('')}</ul></details>`+methodTrail();
 }
 const open=last.right||!!methodOpen[id];
 html+=`<div class="choices" role="group" aria-label="The four methods">${item.options.map(o=>`<div class="choice static${open&&o===p.unit?' answer':o===last.choice&&!last.right?' mine-wrong':''}"><span>${esc(methodTitle(o))}</span>${o===last.choice?'<small>your choice</small>':''}</div>`).join('')}</div>`;
 html+=`<div class="result ${last.right?'right':'wrong'}" id="result" tabindex="-1"><strong>${last.right?'Yes, start with this method.':'This method does not help here.'}</strong>${last.right?'':`<p>${text(item.why[last.choice])}</p>`}${list.length>1?`<p>Your first choice counts: “${esc(shortName(methodTitle(list[0].choice)))}”, ${list[0].right?'right':'not right'}.</p>`:''}</div>`;
 html+=F.panel({asks:false,shown:open,answer:methodAnswer(p,bank,item,last)})+`<div class="actions">${next}${last.right?'':'<button data-method-again>Choose again</button>'}</div>`;
 return html+methodTrail();
}
// Finding a method against carrying it out, over the practice problems that have both.
function compareHtml(level){
 const c=K.methodCompare(rec,B.BANKS),h=`<h${level}>Finding the method, and working it out</h${level}>`;
 if(!c.count)return h+'<p class="note">In its own bank, a practice problem names its method, so your answer there shows whether you can carry it out. Here the name is hidden, so your choice shows whether you can find it. To compare the two, do the same problem in both places: here in rounds 3 to 6, and in its own bank.</p>';
 return h+`<p class="note">In its own bank, a practice problem names its method, so your answer there shows whether you can carry it out. Here the name is hidden, so your choice shows whether you can find it. ${c.count} practice problem${c.count===1?' has':'s have'} both, each time the first one. A few problems say little; look for a pattern.</p><ul class="compare-list">${K.COMPARE.filter(([k])=>c[k].length).map(([k,label,advice])=>`<li><b>${label}: ${c[k].length}.</b> ${advice}${k==='both'?'':`<span>${c[k].map(x=>`<button class="text-button" data-open="${x.id}">${esc(B.BANKS[x.bank].title)}, ${x.n}. ${esc(x.title)}</button>`).join('')}</span>`}</li>`).join('')}</ul>`;
}
function renderMethodEnd(){
 const round=M.rounds[view.round],s=K.methodSummary(rec,B.BANKS,round.problems),left=s.total-s.done,nextRound=view.round+1<M.rounds.length;
 let html=`<div class="kicker"><span>${esc(round.title.toUpperCase())}</span><span>${s.done} of ${s.total} done</span></div><h3>${esc(round.title)}: how it went</h3><div class="stats"><div><span>${s.right} of ${s.done}</span>right on the first choice</div><div><span>${s.fresh.right} of ${s.fresh.count}</span>right on problems you had not met before</div><div><span>${left}</span>still to do</div></div>`;
 if(s.fresh.count<s.done)html+=`<p class="met-note">You had met ${s.done-s.fresh.count} of these problems before you chose. There the method is named, so finding it again is easier.</p>`;
 html+=`<table class="report-table method-table"><thead><tr><th>Problem</th><th>Your first choice</th><th>The method that fits</th></tr></thead><tbody>${s.rows.map((x,i)=>`<tr${x.seen?' class="met"':''}><td>${i+1}. ${esc(x.title)}${x.seen?`<span class="met-tag">met ${K.SEEN[x.seen]}</span>`:''}</td><td class="${x.right===null?'v-blank':x.right?'v-right':'v-wrong'}">${x.choice===null?'not done yet':esc(shortName(methodTitle(x.choice)))+(x.right?' ✓':'')}</td><td>${x.choice===null?'—':x.right?'the same':esc(shortName(methodTitle(x.fits)))}</td></tr>`).join('')}</tbody></table>`;
 const start=methodStart(view.round);
 html+=`<div class="actions">${left&&!start.end?'<button class="primary" data-method-rest>Do the rest of this round</button>':''}${nextRound?`<button${left&&!start.end?'':' class="primary"'} data-round="${view.round+1}">Go to ${esc(M.rounds[view.round+1].title.toLowerCase())} →</button>`:''}</div>`;
 return html+compareHtml(3)+methodTrail();
}

// ---- Rendering ----
function render(){
 const run=openRun();if(view.kind==='set'&&!run)view={kind:'problem',id:ORDER[0]};
 renderBanks();renderMethodCard();renderRoute();renderUnitHead();renderBanner();renderSetsCard();
 const w=$('work');
 if(view.kind==='set')w.innerHTML=renderSet(run);
 else if(view.kind==='methods')w.innerHTML=view.end?renderMethodEnd():renderMethod();
 else if(view.kind==='report'){const r=runById(view.run);w.innerHTML=r?renderReport(r):'';}
 else{const p=BANK.problems[view.id],i=ORDER.indexOf(view.id);
  w.innerHTML=(p.kind==='example'?renderExample(p):renderPractice(p))+`<div class="pager"><button data-problem="${ORDER[i-1]||''}"${i?'':' disabled'}>← Previous</button><button data-problem="${ORDER[i+1]||''}"${i<ORDER.length-1?'':' disabled'}>Next →</button></div>`+F.trail({over:Object.keys(bankRec().practice).length+Object.keys(bankRec().examples).length>0&&F.OVER});}
 syncTimer();
}
// scroll brings the new view into sight; moveFocus puts keyboard and screen-reader focus on its heading, since the
// button that was pressed is usually gone after the render. The problem list keeps its focus: arrow keys change it.
function go(next,scroll=true,moveFocus=scroll){
 if(next.kind==='set'){const o=openAny();if(o)useBank(o.bank);}
 view=next;if(next.kind==='problem')history.replaceState(null,'','#'+next.id);else if(next.kind==='methods')history.replaceState(null,'','#methods');else history.replaceState(null,'',location.pathname+location.search);
 render();if(scroll)($(next.kind==='set'?'set-banner':next.kind==='methods'&&next.head?'unit-head':'work')).scrollIntoView({block:'start'});
 const h=moveFocus&&$('work').querySelector('h2,h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}
}
// Spoken warnings before time runs out, once each as the clock passes them; a set shorter than a warning skips it.
const WARNINGS=[[300,'5 minutes left.'],[60,'1 minute left.']];
let lastLeft=null;
function warn(run,left){
 if(lastLeft!==null&&run.limit!==null)for(const[at,text]of WARNINGS)if(run.limit>at&&lastLeft>at&&left<=at){announce(text);toast(text);}
 lastLeft=left;
}
function syncTimer(){
 if(!openAny()){clearInterval(tick);tick=null;lastLeft=null;return;}
 if(!tick){lastLeft=K.remaining(openAny().run);tick=setInterval(()=>{const o=openAny();if(!o){clearInterval(tick);tick=null;lastLeft=null;return;}const r=o.run,left=K.remaining(r);if(left<=0){finish(r,true);return;}warn(r,left);
  const t=document.querySelector('.timer');if(t){if(r.limit===null)t.textContent=clock(K.elapsed(r))+' taken';else{t.textContent=clock(left);t.classList.toggle('low',left<120);}}},1000);}
}
function finish(run,timeUp=false){
 const end=timeUp?new Date(Math.min(Date.now(),Date.parse(run.startedAt)+run.limit*1000)).toISOString():new Date().toISOString();
 K.finishSet(run,end);setDrafts={};changed();if($('modal').open)$('modal').close();useBank(bankOfRun(run));go({kind:'report',run:run.id});
 const msg=timeUp?'Time is up. Here is your report.':'Set finished. Here is your report.';toast(msg);announce(msg);
}

// ---- Dialogs ----
// The time a set is taken with. Contests give some students extra time, often time and a half or double time; practice
// should match it. Without a limit the clock counts up.
function timeChoice(s){
 const label=t=>t===0?'No time limit':`${K.TIME_WORDS[t][0].toUpperCase()+K.TIME_WORDS[t].slice(1)}: ${K.minutesText(s.minutes*t)} minutes`;
 return`<fieldset class="sure time-choice"><legend>Time</legend>${K.TIMES.map(t=>`<label class="choice"><input type="radio" name="set-time" value="${t}"${t===1?' checked':''}><span>${label(t)}</span></label>`).join('')}</fieldset><p class="note">If you get extra time in contests, practice with the same extra time. Without a limit the clock counts up, and the report says how long you took.</p>`;
}
function showModal(title,body){$('modal-title').textContent=title;$('modal-body').innerHTML=body;if(!$('modal').open)$('modal').showModal();}
function showAbout(){
 showModal('About these problems',`<p>These problems are for students preparing for contests such as the AMC 10. AMC is a trademark of the Mathematical Association of America (MAA); Quidence is not affiliated with, sponsored by or endorsed by the MAA.</p>
<h3>Scoring and the 1/4 rule</h3><p>The AMC 10 has used this scoring since 2007: 6 points for a right answer, 1.5 for a blank and 0 for a wrong answer. If you think your answer is right with chance p, answering is worth 6p points on average and a blank is worth 1.5, so answering pays on average exactly when p is more than 1/4. A blind guess among five choices is worth 6 × 1/5 = 1.2, less than a blank. Rule out one choice and it is worth 1.5, the same as a blank; rule out two and it is worth 2. Rules can change, so check the current contest rules with the MAA.</p>
<p>The sureness levels treat the choices you have not ruled out as equally likely. That is a model: a choice you merely dislike is not ruled out.</p>
<h3>Where the problems come from</h3><p>The problems are written for Quidence. Each bank has one unit for each of eight methods: problem-solving methods for the thinking problems, geometry methods for the geometry problems, ways to find the remainder of a very large number for the remainder problems, and ways to do less work for the algebra problems. ${BANK_IDS.reduce((n,b)=>n+K.unseenIds(B.BANKS[b]).length,0)} algebra problems are in no unit. You meet them only in the timed set “New problems, method not named”, so that you can test yourself on problems you have not seen. Before a problem was added, it was compared with a large public collection of contest and textbook problems, so that it shares only a method with the problems found there. The methods themselves are common to many contest problems. The comparison searched the problems' words; it could not compare figures.</p>
<p>Two problems borrow their method from a particular contest problem but ask a different question about a different setting. That contest problem is named below, for credit and for more practice with the same method; it is © MAA, and the Art of Problem Solving wiki has its statement and community solutions.</p>
<ul>${BANK_IDS.flatMap(b=>Object.values(B.BANKS[b].problems).filter(p=>p.idea).map(p=>({p,b}))).map(({p,b})=>`<li>${BANK_IDS.length>1?esc(B.BANKS[b].title)+', ':''}${p.n}. ${esc(p.title)}: the method also appears in <a href="https://artofproblemsolving.com/wiki/index.php/${esc(p.idea.page)}" target="_blank" rel="noopener">${esc(p.idea.source)}</a></li>`).join('')}</ul>
${M?`<h3>Choose the method first</h3><p>These rounds use ${M.rounds.reduce((n,r)=>n+r.problems.length,0)} of the ${METHOD_BANKS.reduce((n,id)=>n+Object.keys(B.BANKS[id].problems).length,0)} ${bankNames(METHOD_BANKS)}. The others are left out because no method stands out as the way in. For each problem, three methods that do not help were chosen by hand, each with a reason. Many problems can be solved in more than one way. Where a second method was found to work, it was left out of the choices. If you find one that works all the same, trust your own solution.</p>`:''}
<h3>How the answers were checked</h3><p>Every answer is recomputed by a program from the problem itself, and each problem is checked to have exactly one correct choice. The thinking problems are checked by trying every case where possible; the geometry problems by placing the figure on coordinates and computing the answer there; the remainder problems by working out the number itself, or by following its remainders one factor at a time; the algebra problems by trying every case, by running the story step by step, or by solving the equations exactly. The problems have not yet been tried with learners, so the tiers are a first estimate of difficulty.</p>`);
}
function bankSummary(bank){
 const b=rec.banks[bank.id]||{practice:{},examples:{},sets:[]},order=bank.units.flatMap(u=>u.problems),practice=order.filter(id=>bank.problems[id].kind==='practice');
 const firsts=practice.map(id=>b.practice[id]?.[0]).filter(Boolean),right=firsts.filter(a=>a.verdict==='right').length,points=firsts.reduce((s,a)=>s+a.points,0);
 const read=order.filter(id=>bank.problems[id].kind==='example'&&(b.examples[id]?.shown||0)>=bank.problems[id].steps.length).length,examples=order.length-practice.length,done=b.sets.filter(r=>r.finishedAt),sets=done.filter(r=>r.limit!==null).length,untimed=done.length-sets,c=K.overall(rec,bank);
 return`${BANK_IDS.length>1?`<h3>${esc(bank.title)}</h3>`:''}<div class="stats"><div><span>${firsts.length}</span>of ${practice.length} practice problems tried</div><div><span>${right}</span>right on the first try · ${fmt(points)} of ${firsts.length*6} points</div><div><span>${sets}</span>timed sets finished${untimed?` · ${untimed} without a time limit`:''} · ${read} of ${examples} examples read</div></div>
${c.count?`<${BANK_IDS.length>1?'h4':'h3'}>How sure, and how often right</${BANK_IDS.length>1?'h4':'h3'}><ul>${c.levels.map(l=>`<li>${esc(l.label)}: ${l.right} of ${l.count} right</li>`).join('')}</ul><p>Brier score ${c.brier} over ${c.count} first attempts and set answers (0 is perfect).</p>`:''}`;
}
function methodSessionHtml(){
 const s=K.methodSummary(rec,B.BANKS,M.rounds.flatMap(r=>r.problems));
 return`<h3>Choose the method first</h3><div class="stats"><div><span>${s.done}</span>of ${s.total} problems done</div><div><span>${s.right}</span>right on the first choice</div><div><span>${s.fresh.right} of ${s.fresh.count}</span>right on problems you had not met before</div></div>${compareHtml(4)}`;
}
function showSession(){
 showModal('Your contest practice',`<p>A record of the answers you gave. Points show how a contest would have scored them; they do not measure readiness for a contest, and these problems have not yet been tried with learners.</p>
${BANK_IDS.map(id=>bankSummary(B.BANKS[id])).join('')}
${M?methodSessionHtml():''}
${saveBlocked?`<p>${esc(blockedMessage())}</p>`:''}
<div class="modal-actions"><button class="primary" id="export">Export my work (Markdown)</button><button id="export-json">Export the record (JSON)</button>${blockedOriginal!==null?'<button id="export-original">Export the saved original separately</button>':''}<button id="reset-open">Reset Contest Problem Solving</button></div>`);
}
function download(text,name,type){try{const a=document.createElement('a'),url=URL.createObjectURL(new Blob([text],{type}));a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);return true;}catch{toast('The download could not start. Your work is still on screen.');return false;}}
function exportNotes(){const head=saveBlocked||!storeAvailable?'> This export includes work that could not be saved in this browser. The previously saved record is kept separately.\n\n':'';if(download(head+K.markdown(rec,B.BANKS,M),'Quidence-contest-problems.md','text/markdown;charset=utf-8'))toast('Your work has been exported.');}
function exportJSON(){if(download(JSON.stringify(rec,null,1),'Quidence-contest-problems.json','application/json'))toast('The record has been exported.');}
function exportOriginal(){if(blockedOriginal===null)return;let json=true;try{JSON.parse(blockedOriginal);}catch{json=false;}if(download(blockedOriginal,'Quidence-contest-problems-saved-original.'+(json?'json':'txt'),json?'application/json':'text/plain;charset=utf-8'))toast('The saved original has been exported as it was.');}
function reset(){
 try{const live=storage.getItem(KEY);if(!sameRecord(live,lastStored)){toast('Saved work changed in another tab. Reload before resetting.');return;}storage.removeItem(KEY);}catch{toast('The saved record could not be cleared. Your work is kept.');return;}
 rec=K.fresh();lastStored=null;saveBlocked=false;blockedOriginal=null;unsaved=false;drafts={};setDrafts={};hintOpen={};retry={};methodDraft={};methodAgain={};methodOpen={};$('modal').close();go({kind:'problem',id:ORDER[0]});status('Your work stays on this device.');toast('Contest Problem Solving has been reset.');
}

// Starting over asks first. In a timed set it clears the set; on a problem it clears the practice of this bank.
function startOver(){
 if(view.kind==='methods'){
  const round=M.rounds[view.round],n=round.problems.filter(id=>methodChoices(id).length).length;
  F.startOver({title:`Clear ${round.title.toLowerCase()} and start over?`,clears:`This clears your choices for ${n} problem${n>1?'s':''} in ${round.title.toLowerCase()}.`,keeps:'The other rounds, your practice and your timed sets stay as they are.'},()=>{K.clearMethods(rec,round.problems);for(const id of round.problems){delete methodDraft[id];delete methodAgain[id];delete methodOpen[id];}changed();go({kind:'methods',round:view.round,at:0});toast(round.title+' has been cleared.');});return;}
 const run=view.kind==='set'&&openRun(),n=Object.keys(bankRec().practice).length;
 if(run){F.startOver({title:'Clear this set and start over?',clears:'This clears your answers, and the clock starts again from the beginning.',keeps:'The report will say that you started over, because you have read these problems by now.'},()=>{K.restartSet(run);setDrafts={};lastLeft=null;changed();go({kind:'set'});announce('The set has started over.');});return;}
 F.startOver({title:'Clear your practice and start over?',clears:`This clears ${n?`your answers to ${n} practice problem${n>1?'s':''}`:'the steps you opened'} in ${BANK.title}, and closes the worked examples again.`,keeps:`Your timed sets${BANK_IDS.length>1?`${M?',':' and'} the other bank${BANK_IDS.length>2?'s':''}`:''}${M?' and your choices of method':''} stay as they are.`},()=>{K.clearPractice(rec,BANK);for(const id of ORDER){delete drafts[id];delete hintOpen[id];delete retry[id];delete answerOpen[id];}changed();go({kind:'problem',id:ORDER[0]});toast('Your practice has been cleared.');});
}

// ---- Events ----
document.addEventListener('change',e=>{
 const t=e.target;if(t.id==='problem-select'){if(t.value==='methods'){go({...methodStart(),head:true},true,false);return;}if(t.value==='sets'&&view.kind==='methods')go({kind:'problem',id:ORDER[0]},false);t.value==='sets'?($('sets').hidden=false,$('sets').scrollIntoView({block:'start'})):go({kind:'problem',id:t.value},true,false);return;}
 if(view.kind==='problem'&&(t.name==='choice'||t.name==='sure')){const d=drafts[view.id]||(drafts[view.id]={choice:null,sure:null});if(t.name==='choice')d.choice=t.value;else d.sure=Number(t.value);render();document.querySelector(`input[name="${t.name}"][value="${t.value}"]`)?.focus();return;}
 if(view.kind==='methods'&&t.name==='method'){methodDraft[M.rounds[view.round].problems[view.at]]=t.value;render();document.querySelector(`input[name="method"][value="${t.value}"]`)?.focus();return;}
 const run=openRun();if(!run||view.kind!=='set')return;
 const m=t.name?.match(/^(set|setsure)-(.+)$/);
 if(m&&run.problems.includes(m[2])){const id=m[2],a=run.answers[id];
  if(m[1]==='set'){if(a){K.answerSet(run,id,{choice:t.value,sure:a.sure,blank:a.blank});changed();}else setDrafts[id]={choice:t.value};}
  else{const choice=a?a.choice:setDrafts[id]?.choice;if(choice){K.answerSet(run,id,{choice,sure:Number(t.value),blank:a?a.blank:false});delete setDrafts[id];changed();}}
  render();document.querySelector(`input[name="${t.name}"][value="${t.value}"]`)?.focus();return;}
 if(t.dataset.blank){const a=run.answers[t.dataset.blank];if(a){K.answerSet(run,t.dataset.blank,{...a,blank:t.checked});changed();render();document.querySelector(`[data-blank="${t.dataset.blank}"]`)?.focus();}}
});
// The controls of a method round. True when the button was one of them.
function methodClick(b){
 const round=M.rounds[view.round],id=view.end?null:round.problems[view.at],d=b.dataset;
 if(d.qGo!==undefined){go({kind:'methods',round:view.round,at:Number(d.qGo)});return true;}
 if(d.qBack!==undefined){go({kind:'methods',round:view.round,at:view.at-1});return true;}
 if(d.qReport!==undefined){go({kind:'methods',round:view.round,end:true});return true;}
 if(d.methodRest!==undefined){go(methodStart(view.round));return true;}
 if(!id)return false;
 if(d.methodNext!==undefined){go(view.at+1<round.problems.length?{kind:'methods',round:view.round,at:view.at+1}:{kind:'methods',round:view.round,end:true});return true;}
 if(d.qAnswer!==undefined){methodOpen[id]=true;render();F.settle(document,true);return true;}
 if(d.methodAgain!==undefined){methodAgain[id]=true;delete methodDraft[id];render();document.querySelector('input[name="method"]')?.focus();return true;}
 if(d.methodKeep!==undefined){methodAgain[id]=false;delete methodDraft[id];render();$('result')?.focus();return true;}
 if(d.methodCheck!==undefined){const a=methodDraft[id]&&!inOpenSet(id)&&K.chooseMethod(rec,B.BANKS,M,id,methodDraft[id]);if(!a)return true;
  delete methodDraft[id];methodAgain[id]=false;methodOpen[id]=false;changed();render();$('result')?.focus();announce(a.right?'Yes, start with this method.':'This method does not help here.');return true;}
 return false;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||b.disabled)return;if(b.dataset.qOver!==undefined){startOver();return;}const id=view.kind==='problem'?view.id:null,p=id&&BANK.problems[id];
 if(b.dataset.open){if($('modal').open)$('modal').close();useBank(bankOf(b.dataset.open));go({kind:'problem',id:b.dataset.open});return;}
 if(b.dataset.round!==undefined){go(methodStart(Number(b.dataset.round)));return;}
 if(view.kind==='methods'&&methodClick(b))return;
 if(b.dataset.qAnswer!==undefined&&p){answerOpen[id]=true;render();F.settle(document,true);return;}
 if(b.dataset.bank){if(b.dataset.bank!==BANK.id&&B.BANKS[b.dataset.bank]){useBank(b.dataset.bank);go({kind:'problem',id:ORDER[0]},false);announce(BANK.title+': '+ORDER.length+' problems.');}return;}
 if(b.dataset.problem){go({kind:'problem',id:b.dataset.problem});return;}
 if(b.dataset.go){b.dataset.go==='methods'?go({...methodStart(),head:true}):b.dataset.go==='set'?go({kind:'set'}):go({kind:'problem',id:ORDER[0]});return;}
 if(b.dataset.report){go({kind:'report',run:b.dataset.report});return;}
 if(b.dataset.guess&&p){K.example(rec,BANK,id,{guess:b.dataset.guess});changed();render();return;}
 if(b.dataset.start){if(openAny()){toast('Finish your open set first.');return;}const s=BANK.sets.find(x=>x.id===b.dataset.start),seen=Object.values(K.metBefore(rec,BANK,s.problems,BANK.version,Date.now())),met=seen.length,tried=PRACTICE.filter(x=>bankRec().practice[x]).length;showModal('Start '+s.title+'?',`<p>${s.problems.length} problems. The clock keeps running if you close the page, and the solutions to these problems stay hidden until you finish.</p>${timeChoice(s)}${met?`<p class="met-note">You have already met ${met===s.problems.length?`all ${met}`:`${met} of these ${s.problems.length}`} problems in practice${seen.includes('method')?', in the method rounds':''} or an earlier set. The report shows your points on ${met===s.problems.length?'them':'the others'} separately${met===s.problems.length?', as practice rather than a fresh test':''}.</p>`:s.unseen?`<p class="met-note">These ${s.problems.length} problems are nowhere else on this page. You can meet them for the first time only once${tried<PRACTICE.length?`, so do the units first. So far you have tried ${tried} of the ${PRACTICE.length} practice problems`:''}.</p>`:''}<div class="modal-actions"><button class="primary" data-confirm-start="${s.id}">Start the clock</button><button id="close-dialog">Not now</button></div>`);return;}
 if(b.dataset.confirmStart){const time=Number(document.querySelector('input[name="set-time"]:checked')?.value??1),run=openAny()?null:K.startSet(rec,BANK,b.dataset.confirmStart,undefined,time);$('modal').close();if(run){changed();go({kind:'set'});announce(run.limit===null?'The set has started, with no time limit.':`The clock has started: ${K.minutesText(run.limit/60)} minutes.`);}return;}
 if(b.dataset.clear){const run=openRun();delete setDrafts[b.dataset.clear];if(run&&run.answers[b.dataset.clear]){K.clearAnswer(run,b.dataset.clear);changed();}render();return;}
 switch(b.id){
  case'next-step':{const e=bankRec().examples[id]||{shown:0};K.example(rec,BANK,id,{shown:e.shown+1});changed();render();document.querySelectorAll('.step')[e.shown]?.setAttribute('tabindex','-1');document.querySelectorAll('.step')[e.shown]?.focus();break;}
  case'all-steps':K.example(rec,BANK,id,{shown:p.steps.length});changed();render();break;
  case'hint':hintOpen[id]=true;render();document.querySelector('.hint')?.setAttribute('tabindex','-1');document.querySelector('.hint')?.focus();break;
  case'submit':case'blank':{const d=drafts[id]||{},input=b.id==='submit'?{choice:d.choice,sure:d.sure,blank:false}:d.choice&&d.sure?{choice:d.choice,sure:d.sure,blank:true}:{choice:null};
   const a=K.practise(rec,BANK,id,input,!!hintOpen[id]);if(!a)return;delete drafts[id];retry[id]=false;answerOpen[id]=false;changed();render();$('result')?.focus();announce(a.verdict==='right'?'Right: 6 points.':a.verdict==='wrong'?'Wrong: 0 points.':'Left blank: 1.5 points.');break;}
  case'retry':retry[id]=true;answerOpen[id]=false;render();break;
  case'cancel-retry':retry[id]=false;delete drafts[id];render();break;
  case'finish':case'finish-bottom':{const run=openAny()?.run;if(!run)return;const left=run.problems.length-Object.keys(run.answers).length;if(left)showModal('Finish the set?',`<p>${left} problem${left>1?'s are':' is'} not answered and will count as blank${left>1?'s':''}, 1.5 points each.</p><div class="modal-actions"><button class="primary" id="confirm-finish">Finish now</button><button id="close-dialog">Keep working</button></div>`);else finish(run);break;}
  case'confirm-finish':{const run=openAny()?.run;if(run)finish(run);break;}
  case'about':showAbout();break;
  case'session':case'review-session':showSession();break;
  case'close-modal':case'close-dialog':$('modal').close();break;
  case'export':exportNotes();break;
  case'export-json':exportJSON();break;
  case'export-original':exportOriginal();break;
  case'reset-open':showModal('Reset Contest Problem Solving?',`<p>This clears only your Contest Problem Solving answers${M?', your choices of method':''} and timed sets. You can export your work${blockedOriginal!==null?' and the saved original':''} first.</p><div class="modal-actions"><button id="export">Export my work</button>${blockedOriginal!==null?'<button id="export-original">Export the saved original separately</button>':''}<button class="primary" id="reset-confirm">Clear my answers</button><button id="session">Keep my work</button></div>`);break;
  case'reset-confirm':reset();break;
 }
});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&unsaved)persist();});
window.addEventListener('beforeunload',event=>{if(unsaved&&(saveBlocked||!storeAvailable)){event.preventDefault();event.returnValue='';}});
$('modal').addEventListener('click',e=>{if(e.target===$('modal')){const r=$('modal').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('modal').close();}});

function boot(){
 restore();
 const hash=location.hash.slice(1),hashBank=bankOf(hash);if(hashBank)useBank(hashBank);
 // A set whose time ran out while the page was closed is finished now, in whichever bank it is.
 let expired=false;
 for(const id of BANK_IDS){const run=K.openSet(rec,B.BANKS[id]);if(run&&K.remaining(run)<=0){finish(run,true);expired=true;}}
 if(!expired){const o=openAny();if(o)useBank(o.bank);view=o?{kind:'set'}:ORDER.includes(hash)?{kind:'problem',id:hash}:hash==='methods'&&M?methodStart():{kind:'problem',id:ORDER[0]};render();}
 $('loading').hidden=true;$('app').hidden=false;
}
boot();
