(function(root){
'use strict';
// Contest Problem Solving: scoring, the answer-or-blank decision, calibration, saved records and exports.
// The scoring is the AMC 10 rule used since 2007: 6 points for a right answer, 1.5 for a blank and 0 for a wrong
// answer. Nothing here changes a learner's answers; a saved record is checked against the bank it was made with.
const SCHEMA='quidence_contest_problems_v1',LETTERS=['A','B','C','D','E'],POINTS={right:6,blank:1.5,wrong:0};
// How sure a learner can say they are, as exact chances. "I ruled out k choices" treats the rest as equally likely.
const SURE=[
 {value:20,n:1,d:5,label:'A blind guess among all five'},
 {value:25,n:1,d:4,label:'I ruled out one choice'},
 {value:33,n:1,d:3,label:'I ruled out two choices'},
 {value:50,n:1,d:2,label:'I am down to two choices'},
 {value:75,n:3,d:4,label:'I worked it out, but I am not sure'},
 {value:95,n:19,d:20,label:'I worked it out and checked it'}];
const sureOf=v=>SURE.find(s=>s.value===v)||null;
const round2=x=>Math.round(x*100)/100;
// Points an answer is worth on average at this level of sureness: 6 × p. A blank is worth 1.5 for certain.
function expected(v){const s=sureOf(v);return s?round2(POINTS.right*s.n/s.d):null;}
// Answer when 6p > 1.5, that is p > 1/4; leave it blank when p < 1/4; at exactly 1/4 both are worth 1.5 on average.
function decision(v){const s=sureOf(v);if(!s)return null;return 4*s.n>s.d?'answer':4*s.n<s.d?'blank':'either';}
function verdict(choice,blank,answer){return blank||choice===null?'blank':choice===answer?'right':'wrong';}
const pointsFor=v=>POINTS[v];
const object=x=>x!==null&&typeof x==='object'&&!Array.isArray(x);
const stamp=()=>new Date().toISOString();
const validDate=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));

// The problems a saved attempt refers to: the current bank, or an earlier version kept in its history.
function versions(bank){return[bank.version,...Object.keys(bank.history||{})];}
function problemsOf(bank,version){return version===bank.version?bank.problems:bank.history?.[version]?.problems||null;}
function problem(bank,version,id){return problemsOf(bank,version)?.[id]||null;}
function setsOf(bank,version){return version===bank.version?bank.sets:bank.history?.[version]?.sets||null;}

// One response to one problem: a choice or none, how sure, and whether it is left blank on the answer sheet.
// A blank may keep a private best guess, so the learner can later see whether answering would have paid.
function response(input){
 if(!object(input))return null;const choice=input.choice===null||input.choice===undefined?null:input.choice,blank=choice===null?true:input.blank===true,sure=choice===null?null:input.sure;
 if(choice!==null&&!LETTERS.includes(choice))return null;if(choice!==null&&!sureOf(sure))return null;
 return{choice,sure,blank};
}
function validResponse(r){return object(r)&&Object.keys(r).length===3&&(r.choice===null?r.sure===null&&r.blank===true:LETTERS.includes(r.choice)&&!!sureOf(r.sure)&&typeof r.blank==='boolean');}

function fresh(){return{schema:SCHEMA,createdAt:stamp(),banks:{}};}
function bankRecord(rec,bank){return rec.banks[bank.id]||(rec.banks[bank.id]={practice:{},examples:{},sets:[]});}

// A practice attempt. Every attempt is kept; the first one is the one progress counts.
function practise(rec,bank,id,input,hint=false){
 const p=bank.problems[id],r=response(input);if(!p||p.kind!=='practice'||!r)return null;
 const v=verdict(r.choice,r.blank,p.answer),a={...r,hint:!!hint,verdict:v,points:pointsFor(v),version:bank.version,at:stamp()};
 const b=bankRecord(rec,bank);(b.practice[id]||(b.practice[id]=[])).push(a);return a;
}
// A worked example: how many steps the learner has shown, and an optional unscored first guess.
function example(rec,bank,id,{shown,guess}={}){
 const p=bank.problems[id];if(!p||p.kind!=='example')return null;const b=bankRecord(rec,bank),old=b.examples[id]||{shown:0,guess:null};
 const next={shown:Math.max(old.shown,Math.min(p.steps.length,Number.isInteger(shown)?shown:old.shown)),guess:guess===undefined?old.guess:guess,version:bank.version,at:stamp()};
 if(next.guess!==null&&!LETTERS.includes(next.guess))return null;b.examples[id]=next;return next;
}

// Timed sets. A set is started, answered and finished; an unfinished set can be resumed after a reload.
// A learner who gets extra time in contests can take a set with time and a half or double time, and anyone can turn
// the limit off (time 0): the clock then counts up and nothing ends the set but the learner. The record keeps only the
// limit in seconds, null without one, so the time a set was taken with is read back from it.
const TIMES=[1,1.5,2,0],TIME_WORDS={1:'standard time',1.5:'time and a half',2:'double time',0:'no time limit'};
const limitFor=(def,time)=>time===0?null:Math.round(def.minutes*60*time);
function timeOf(run,def){return TIMES.find(t=>run.limit===limitFor(def,t))??null;}
// Minutes as the page says them: 22.5 is "22½".
function minutesText(m){return Number.isInteger(m)?String(m):Math.floor(m)+'½';}
function startSet(rec,bank,setId,now=stamp(),time=1){
 const s=bank.sets.find(x=>x.id===setId);if(!s||!TIMES.includes(time))return null;const b=bankRecord(rec,bank);if(b.sets.some(x=>!x.finishedAt))return null;
 const run={id:setId+':'+now,set:setId,version:bank.version,problems:[...s.problems],limit:limitFor(s,time),startedAt:now,finishedAt:null,answers:{}};b.sets.push(run);return run;
}
function openSet(rec,bank){return rec.banks[bank.id]?.sets.find(x=>!x.finishedAt)||null;}
// Starting an open set over: no answers, and the clock from the beginning. The set keeps count, because its problems have
// been read by then, and its report says so.
function restartSet(run,now=stamp()){if(!run||run.finishedAt)return false;Object.assign(run,{id:run.set+':'+now,startedAt:now,answers:{},restarts:(run.restarts||0)+1});return true;}
// Clearing the practice of a bank: every attempt and every opened example goes. Which problems were met, and when, stays,
// because the reports of timed sets tell a first meeting from a second one.
function clearPractice(rec,bank){
 const b=rec.banks[bank.id];if(!b)return false;
 for(const[id,attempts]of Object.entries(b.practice))for(const a of attempts){const list=((b.met||(b.met={}))[id]||(b.met[id]=[])),old=list.find(m=>m.version===a.version);if(!old)list.push({version:a.version,at:a.at});else if(Date.parse(a.at)<Date.parse(old.at))old.at=a.at;}
 b.practice={};b.examples={};return true;
}
function answerSet(run,id,input){if(!run||run.finishedAt||!run.problems.includes(id))return false;const r=response(input);if(!r)return false;run.answers[id]=r;return true;}
function clearAnswer(run,id){if(!run||run.finishedAt||!run.problems.includes(id))return false;delete run.answers[id];return true;}
function finishSet(run,now=stamp()){if(!run||run.finishedAt)return false;run.finishedAt=now;return true;}
// Seconds taken and seconds left at a given moment. Time runs on while the page is closed, as it would in a real
// sitting. A set without a time limit never runs out.
function elapsed(run,now=Date.now()){return Math.max(0,Math.floor((now-Date.parse(run.startedAt))/1000));}
function remaining(run,now=Date.now()){return run.limit===null?Infinity:Math.max(0,run.limit-elapsed(run,now));}

// The problems a learner had already met before a moment: a practice attempt shows the answer, and a finished set
// shows its report with the solutions. Sets reuse practice problems, so points on these are not a fresh test.
// Only the same statement and choices count: a problem rewritten in a later bank version is new. Returns
// {id: 'practice' | 'set'} for the problems met, practice first when both apply.
function metBefore(rec,bank,ids,version,before){
 const b=rec.banks[bank.id],met={};if(!b)return met;
 const same=(v,id)=>{const p=problem(bank,v,id),q=problem(bank,version,id);return!!p&&!!q&&p.text===q.text&&JSON.stringify(p.choices)===JSON.stringify(q.choices);};
 for(const id of ids){
  if([...(b.practice[id]||[]),...(b.met?.[id]||[])].some(a=>Date.parse(a.at)<before&&same(a.version,id)))met[id]='practice';
  else if(b.sets.some(r=>r.finishedAt&&Date.parse(r.finishedAt)<=before&&r.problems.includes(id)&&same(r.version,id)))met[id]='set';
 }
 return met;
}
function seenBefore(rec,bank,run){return metBefore(rec,bank,run.problems,run.version,Date.parse(run.startedAt));}

// The report of a finished set: points, what the 1/4 rule says for each answer, and how well-calibrated the
// sureness was. "Following the rule" uses the learner's own sureness; it is a model, not hindsight.
// With `seen` (from seenBefore), each row says whether the problem was met before, and `fresh` gives the points on
// the problems that were not.
function setReport(bank,run,seen={}){
 const def=setsOf(bank,run.version)?.find(x=>x.id===run.set),time=def?timeOf(run,def):null;
 const rows=run.problems.map(id=>{const p=problem(bank,run.version,id),r=run.answers[id]||{choice:null,sure:null,blank:true},v=verdict(r.choice,r.blank,p.answer),rule=r.choice===null?'blank':decision(r.sure);
  const ruleBlank=r.choice===null||rule==='blank'||(rule==='either'&&r.blank),ruleVerdict=ruleBlank?'blank':r.choice===p.answer?'right':'wrong';
  return{id,n:p.n,title:p.title,answer:p.answer,choice:r.choice,sure:r.sure,blank:r.blank,verdict:v,points:pointsFor(v),expected:r.choice===null?null:expected(r.sure),rule,rulePoints:pointsFor(ruleVerdict),guessRight:r.choice!==null&&r.choice===p.answer,seen:seen[id]||null};});
 const total=rows.reduce((s,r)=>s+r.points,0),ruleTotal=rows.reduce((s,r)=>s+r.rulePoints,0),unseen=rows.filter(r=>!r.seen);
 const took=run.finishedAt?Math.max(1,Math.round((Date.parse(run.finishedAt)-Date.parse(run.startedAt))/60000)):null;
 return{rows,time,restarts:run.restarts||0,minutes:run.limit===null?null:run.limit/60,standardMinutes:def?def.minutes:null,took,points:total,max:rows.length*POINTS.right,rulePoints:ruleTotal,fresh:{count:unseen.length,points:unseen.reduce((s,r)=>s+r.points,0),max:unseen.length*POINTS.right},right:rows.filter(r=>r.verdict==='right').length,wrong:rows.filter(r=>r.verdict==='wrong').length,blank:rows.filter(r=>r.verdict==='blank').length,calibration:calibration(rows.filter(r=>r.choice!==null).map(r=>({sure:r.sure,right:r.guessRight})))};
}
// For each level of sureness: how often the chosen answer was right. The Brier score is the mean of (p − outcome)²:
// 0 is perfect, and always saying 20% on a five-choice problem you have no idea about scores 0.16 on average.
function calibration(list){
 const done=list.filter(x=>sureOf(x.sure)&&typeof x.right==='boolean');if(!done.length)return{count:0,levels:[],brier:null};
 const levels=SURE.map(s=>({value:s.value,label:s.label,count:done.filter(x=>x.sure===s.value).length,right:done.filter(x=>x.sure===s.value&&x.right).length})).filter(l=>l.count);
 const brier=done.reduce((t,x)=>{const s=sureOf(x.sure);return t+(s.n/s.d-(x.right?1:0))**2;},0)/done.length;
 return{count:done.length,levels,brier:Math.round(brier*1000)/1000};
}
// All first practice attempts and all answers in finished sets, for an overall calibration.
function overall(rec,bank){
 const b=rec.banks[bank.id];if(!b)return calibration([]);const list=[];
 for(const[id,attempts]of Object.entries(b.practice)){const a=attempts[0],p=problem(bank,a.version,id);if(a.choice!==null&&p)list.push({sure:a.sure,right:a.choice===p.answer});}
 for(const run of b.sets.filter(x=>x.finishedAt))for(const[id,r]of Object.entries(run.answers)){const p=problem(bank,run.version,id);if(r.choice!==null&&p)list.push({sure:r.sure,right:r.choice===p.answer});}
 return calibration(list);
}

// A saved record is used only if every part of it is well formed and agrees with the bank version it names.
// Anything else is refused as a whole, so the app can keep the original text and offer it for download.
function hydrate(data,banks){
 try{
  if(!object(data)||data.schema!==SCHEMA||!validDate(data.createdAt)||!object(data.banks))return null;
  for(const[bankId,b]of Object.entries(data.banks)){
   const bank=banks[bankId];if(!bank||!object(b)||!object(b.practice)||!object(b.examples)||!Array.isArray(b.sets))return null;
   for(const[id,attempts]of Object.entries(b.practice)){
    if(!Array.isArray(attempts)||!attempts.length)return null;
    for(const a of attempts){
     if(!object(a)||!versions(bank).includes(a.version))return null;const p=problem(bank,a.version,id);if(!p||p.kind!=='practice')return null;
     const{hint,verdict:v,points,version,at,...r}=a;if(!validResponse(r)||typeof hint!=='boolean'||v!==verdict(r.choice,r.blank,p.answer)||points!==pointsFor(v)||!validDate(at))return null;
    }
   }
   for(const[id,e]of Object.entries(b.examples)){
    if(!object(e)||!versions(bank).includes(e.version))return null;const p=problem(bank,e.version,id);
    if(!p||p.kind!=='example'||!Number.isInteger(e.shown)||e.shown<0||e.shown>p.steps.length||!(e.guess===null||LETTERS.includes(e.guess))||!validDate(e.at))return null;
   }
   if(b.met!==undefined&&!object(b.met))return null;
   for(const[id,list]of Object.entries(b.met||{}))if(!Array.isArray(list)||!list.length||list.some(m=>!object(m)||!versions(bank).includes(m.version)||problem(bank,m.version,id)?.kind!=='practice'||!validDate(m.at)))return null;
   let open=0;
   for(const run of b.sets){
    if(!object(run)||!versions(bank).includes(run.version)||typeof run.id!=='string'||!validDate(run.startedAt)||!(run.finishedAt===null||validDate(run.finishedAt)))return null;
    const def=setsOf(bank,run.version)?.find(x=>x.id===run.set);if(!def||JSON.stringify(run.problems)!==JSON.stringify(def.problems)||timeOf(run,def)===null||!object(run.answers))return null;
    for(const[id,r]of Object.entries(run.answers))if(!run.problems.includes(id)||!validResponse(r))return null;
    if(run.restarts!==undefined&&!(Number.isInteger(run.restarts)&&run.restarts>0))return null;
    if(!run.finishedAt)open++;
   }
   if(open>1)return null;
  }
  return data;
 }catch{return null;}
}

// One sentence on the problems met before a set, for the report and the export.
// The line a report shows when a set was taken with extra time.
// Time 0 is a real value, so the checks compare with null and 1 rather than test truth.
function timeText(r){
 if(r.time===null||r.time===1)return'';
 if(r.time===0)return`Taken with no time limit${r.took?`, in ${r.took} minute${r.took===1?'':'s'}`:''}. The standard time is ${minutesText(r.standardMinutes)} minutes.`;
 return`Taken with ${TIME_WORDS[r.time]}: ${minutesText(r.minutes)} minutes instead of ${minutesText(r.standardMinutes)}.`;
}
function restartText(r){return r.restarts?`You started this set over ${r.restarts===1?'once':r.restarts+' times'}, so you had read its problems before the clock started.`:'';}
function metText(r){
 const met=r.rows.length-r.fresh.count,practice=r.rows.filter(x=>x.seen==='practice').length,earlier=met-practice;
 const where=[practice?`${practice} in practice`:'',earlier?`${earlier} in an earlier set`:''].filter(Boolean).join(' and ');
 if(!met)return'';if(!r.fresh.count)return`You had met all ${met} problems before this set (${where}), so these points are practice, not a fresh test.`;
 return`You had met ${met} of these ${r.rows.length} problems before this set (${where}). On the other ${r.fresh.count}: ${r.fresh.points} of ${r.fresh.max} points.`;
}

// A plain-text copy of the record, for a teacher or the learner's own files. The learner's answers are quoted as given.
function markdown(rec,banks){
 const sureText=v=>v===null?'':` (“${sureOf(v)?.label||v+'%'}”)`;
 let out='# Contest Problem Solving: saved work\n\nScoring used: 6 points for a right answer, 1.5 for a blank, 0 for a wrong answer.\n';
 for(const[bankId,b]of Object.entries(rec.banks)){
  const bank=banks[bankId];if(!bank)continue;out+='\n## '+bank.title+'\n';
  const ids=Object.keys(b.practice).sort((x,y)=>(problem(bank,b.practice[x][0].version,x)?.n||0)-(problem(bank,b.practice[y][0].version,y)?.n||0));
  if(ids.length){out+='\n### Practice problems\n';for(const id of ids)b.practice[id].forEach((a,i)=>{const p=problem(bank,a.version,id);out+=`- Problem ${p.n}, ${p.title}, attempt ${i+1}: `+(a.choice===null?'left blank':a.blank?`left blank, private guess (${a.choice})`+sureText(a.sure):`answered (${a.choice})`+sureText(a.sure))+`; ${a.verdict}, ${a.points} points`+(a.hint?'; used the hint':'')+'. Answer: ('+p.answer+').\n';});}
  for(const run of b.sets.filter(x=>x.finishedAt)){
   const def=setsOf(bank,run.version).find(x=>x.id===run.set),r=setReport(bank,run,seenBefore(rec,bank,run));
   out+=`\n### Timed set: ${def.title}, finished ${run.finishedAt.slice(0,16).replace('T',' ')} UTC\n\n${r.points} of ${r.max} points: ${r.right} right, ${r.wrong} wrong, ${r.blank} blank. Following the 1/4 rule with your own sureness: ${r.rulePoints} points.\n`;
   if(timeText(r))out+=`\n${timeText(r)}\n`;
   if(restartText(r))out+=`\n${restartText(r)}\n`;
   if(r.fresh.count<r.rows.length)out+=`\n${metText(r)}\n`;
   for(const row of r.rows)out+=`- Problem ${row.n}: `+(row.choice===null?'blank':row.blank?`blank, private guess (${row.choice})`+sureText(row.sure):`(${row.choice})`+sureText(row.sure))+`; ${row.verdict}, ${row.points} points. Answer: (${row.answer}).`+(row.seen?` Met before ${row.seen==='practice'?'in practice':'in an earlier set'}.`:'')+'\n';
  }
  const c=overall(rec,bank);if(c.count)out+=`\n### How sure, and how often right\n\n`+c.levels.map(l=>`- ${l.label}: ${l.right} of ${l.count} right`).join('\n')+`\n\nBrier score ${c.brier} over ${c.count} answers (0 is perfect).\n`;
 }
 return out;
}

const api={SCHEMA,LETTERS,POINTS,SURE,sureOf,expected,decision,verdict,pointsFor,versions,problem,problemsOf,setsOf,response,validResponse,fresh,bankRecord,practise,example,TIMES,TIME_WORDS,timeOf,minutesText,timeText,startSet,openSet,answerSet,clearAnswer,restartSet,clearPractice,finishSet,elapsed,remaining,metBefore,seenBefore,setReport,restartText,metText,calibration,overall,hydrate,markdown};
root.QuidenceContest=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
