'use strict';
// Human review of the contest problems. The AI-assisted screenings in review/source-decisions/ clear nothing; this file
// holds what a person decides after reading a problem next to its screening: the order of the review packet, the shape
// of the decisions record, and how a decision reaches the source ledger. A decision belongs to the fingerprint it was
// made on, so editing a problem sends it back to "not-cleared" until it is reviewed again.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const FILE='review/source-decisions/contest-human-review.json';
const SCHEMA='quidence-human-review-1';
const SCREENINGS={
 credited:'review/source-decisions/2026-12-03-contest-problems.json',
 thinking:'review/source-decisions/2026-12-03-contest-new-problems.json',
 geometry:'review/source-decisions/2026-12-03-contest-geometry-problems.json',
 remainders:'review/source-decisions/2027-01-01-contest-remainder-problems.json',
 algebra:'review/source-decisions/2027-01-01-contest-algebra-problems.json'
};
const DECISIONS=['keep','revise','withdraw'];
const DIFFICULTY=['as-labelled','easier','harder','not-judged'];
const NOTE_MAX=1000;
const STATUS={keep:'human-review-keep',revise:'human-review-revise',withdraw:'human-review-withdraw'};

// The problems a reviewer should read first, most important first, each with the reason taken from the screenings.
const LOOK_FIRST=[
 ['geometry','g24','The geometry screening asks a reviewer to read this one first. A ball from a corner of a table with corner pockets is one of the most common settings for reflection problems; no problem found has the same path and question.'],
 ['thinking','t02','Names 2023 AMC 10A Problem 25 as the source of its method, and shares one answer choice, 1/2, with it.'],
 ['thinking','t14','Names 2020 AMC 10B Problem 11. It shares that problem\'s kind of setting, two people each picking a random subset of one list; the screening calls it the nearest case among the kept problems.'],
 ['thinking','t05','Counting strings with no two equal neighbors is a standard use of the method. The screening found no version with the same setup and question and asks a reviewer to look.'],
 ['thinking','t17','A repeated game between two players is a standard setting for this method. The screening found no version with the same setup and question and asks a reviewer to look.'],
 ['thinking','t06','Counting the numbers free of 2, 3 and 5 is a standard exercise with many versions; none with this range and question was found.'],
 ['thinking','t18','The chance of landing exactly on a number with steps of 1 or 2 is a known result in several forms; no version with this setup was found.'],
 ['remainders','r06','The set of all remainders that the powers of 2 leave by one fixed number is the setting of a well-known contest problem, which asks for their sum. This one asks how many of them never come back; the screening asks a reviewer to look.'],
 ['remainders','r22','Digits just before the decimal point of a high power of a number with a root are a standard use of the method. The screening found no version with the same setup and question and asks a reviewer to look.'],
 ['algebra','a30','Two different numbers for which x + k/x has the same value are the setting of well-known contest problems, which ask for their product. This one gives one of the two speeds and asks for the other; the screening asks a reviewer to look.'],
 ['algebra','a10','A sum of a product and two numbers, completed to a product, is a standard use of the method. The screening found no version with crossings and name signs and asks a reviewer to look.']
];

const read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));

// Geometry first after the problems to read first: the search compared words and could not compare figures, so its
// screening is the weaker one. Then the algebra problems, the newest, the remainder problems and the thinking problems.
// Within each bank, problems go by number; problems that stand in no unit come last.
function order(BANKS){
 const first=LOOK_FIRST.map(([bank,id,why])=>({bank,id,lookFirst:why})),seen=new Set(first.map(x=>x.id));
 const rest=bank=>Object.keys(BANKS[bank].problems).filter(id=>!seen.has(id)).sort((a,b)=>BANKS[bank].problems[a].n-BANKS[bank].problems[b].n).map(id=>({bank,id,lookFirst:null}));
 return[...first,...rest('geometry'),...rest('algebra'),...rest('remainders'),...rest('thinking')];
}

// The screening entry of each problem, matched by fingerprint as tests/contest-problems.test.cjs requires.
function screening(bank,task,fingerprint){
 if(task.idea){
  const rec=read(SCREENINGS.credited),it=rec.items.find(i=>i.outcome==='kept'&&i.current?.taskId===task.id&&i.current.fingerprint===fingerprint);
  if(!it)return null;
  return{record:SCREENINGS.credited,credited:{name:it.source.name,page:it.source.page,copyright:it.source.copyright,same:it.comparison.same,changed:it.comparison.changed,sharedChoices:it.comparison.sharedChoices},reasons:it.reasons,changesAfterReview:it.current.changesAfterReview,queries:[],nearest:null};
 }
 const file=SCREENINGS[bank],it=read(file).items.find(i=>i.taskId===task.id&&i.fingerprint===fingerprint&&i.outcome==='kept');
 return it?{record:file,credited:null,queries:it.queries,nearest:it.nearest,reasons:it.reasons}:null;
}

// The data of the review packet: the problems in reading order, with their statements, answers, solutions and
// screening, and the fingerprint a decision is recorded against. Fingerprints come from the source ledger, which
// scripts/test-all.cjs checks is up to date.
function packet(){
 const {BANKS}=require('../courses/contest-problems/bank.js'),ledger=read('review/source-ledger.json');
 const fp=new Map(ledger.items.filter(i=>i.family==='contest-problem').map(i=>[i.taskId,i]));
 return order(BANKS).map(({bank,id,lookFirst})=>{
  const b=BANKS[bank],p=b.problems[id],u=b.units.find(x=>x.id===p.unit),entry=fp.get(id);
  if(!entry)throw new Error('No ledger entry for '+id+'; rebuild the source ledger.');
  return{id,bank,bankTitle:b.title,bankVersion:b.version,ledgerId:entry.id,fingerprint:entry.fingerprint,n:p.n,kind:p.kind,unit:{id:u.id,tier:u.tier,title:u.title},title:p.title,text:p.text,choices:p.choices||[],answer:p.answer||null,hint:p.hint||null,steps:p.steps||[],trap:p.trap||null,takeaway:p.takeaway||null,figure:p.figure||null,lookFirst,screening:screening(bank,p,entry.fingerprint)};
 });
}

function load(){
 const file=path.join(root,FILE);
 return fs.existsSync(file)?JSON.parse(fs.readFileSync(file,'utf8')):{schema:SCHEMA,decisions:[]};
}

// One recorded decision. Returns a list of problems; empty when the entry is valid.
function problems(d){
 const out=[];
 if(!d||typeof d!=='object')return['not an object'];
 if(typeof d.taskId!=='string'||!/^[tgra]\d\d$/.test(d.taskId))out.push('taskId');
 if(typeof d.fingerprint!=='string'||!/^[0-9a-f]{64}$/.test(d.fingerprint))out.push('fingerprint');
 if(!DECISIONS.includes(d.decision))out.push('decision');
 if(d.difficulty!=null&&!DIFFICULTY.includes(d.difficulty))out.push('difficulty');
 if(typeof d.note!=='string'||d.note.length>NOTE_MAX)out.push('note');
 if(d.decision!=='keep'&&!d.note.trim())out.push('a revise or withdraw decision needs a note');
 if(typeof d.reviewer!=='string'||!d.reviewer.trim())out.push('reviewer');
 if(typeof d.date!=='string'||!/^\d{4}-\d\d-\d\d$/.test(d.date))out.push('date');
 return out;
}

// The decision in force for a problem as it is now: the latest one recorded on its current fingerprint.
function current(decisions,taskId,fingerprint){
 return decisions.filter(d=>d.taskId===taskId&&d.fingerprint===fingerprint).sort((a,b)=>a.date.localeCompare(b.date)).at(-1)||null;
}

// What the source ledger says about a contest problem. Without a decision on its current fingerprint it stays as the
// ledger builds it. A decision is a person's judgement after reading the problem and its screening; it is not a legal
// clearance, and no human-contribution or permission record has been made for these problems.
function sourceReview(decisions,taskId,fingerprint,screeningFile){
 const d=current(decisions,taskId,fingerprint);
 if(!d)return null;
 return{status:STATUS[d.decision],reviewer:d.reviewer,date:d.date,decision:d.decision,difficulty:d.difficulty||null,note:d.note,evidence:[screeningFile,FILE],next:d.decision==='keep'?'Kept by a human reviewer after reading the problem next to its screening. Not a legal clearance: no permission or human-contribution record has been made. A change to the problem changes its fingerprint and needs a new decision.':d.decision==='revise'?'Change the problem as the note says, screen the new version and record a new decision on its fingerprint.':'Remove the problem from the bank.'};
}

// Merge decisions from the review page into the record. Each incoming entry is {taskId, fingerprint, decision,
// difficulty, note, at}; the reviewer's name is given by whoever imports them, because the page stores only opaque
// viewer ids. A decision made on a fingerprint that is no longer current is refused, as is one already recorded.
function merge(record,incoming,{reviewer,packet:items}){
 const byId=new Map(items.map(p=>[p.id,p])),added=[],refused=[],same=[];
 for(const x of incoming){
  const p=byId.get(x&&x.taskId);
  if(!p){refused.push({taskId:x&&x.taskId,why:'not a problem in the banks'});continue;}
  if(x.fingerprint!==p.fingerprint){refused.push({taskId:p.id,why:'decided on an earlier version of the problem'});continue;}
  const at=typeof x.at==='string'&&/^\d{4}-\d\d-\d\d/.test(x.at)?x.at.slice(0,10):null;
  const d={taskId:p.id,ledgerId:p.ledgerId,bankVersion:p.bankVersion,fingerprint:p.fingerprint,decision:x.decision,difficulty:x.difficulty||null,note:typeof x.note==='string'?x.note.trim():'',reviewer,date:at};
  const bad=problems(d);
  if(bad.length){refused.push({taskId:p.id,why:bad.join(', ')});continue;}
  const last=current(record.decisions,d.taskId,d.fingerprint);
  if(last&&last.decision===d.decision&&last.difficulty===d.difficulty&&last.note===d.note&&last.reviewer===d.reviewer){same.push(d.taskId);continue;}
  added.push(d);
 }
 return{record:{...record,schema:SCHEMA,decisions:[...record.decisions,...added]},added,refused,same};
}

module.exports={FILE,SCHEMA,SCREENINGS,DECISIONS,DIFFICULTY,NOTE_MAX,STATUS,LOOK_FIRST,order,packet,load,problems,current,sourceReview,merge};
