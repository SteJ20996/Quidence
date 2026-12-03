'use strict';
// Inventory and change detection, not an originality or copyright clearance test.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),digest=x=>createHash('sha256').update(x).digest('hex');
function stable(value){if(Array.isArray(value))return value.map(stable);if(value&&typeof value==='object')return Object.fromEntries(Object.keys(value).sort().filter(k=>k!=='provenance').map(k=>[k,stable(value[k])]));return value;}
function build(){
 const items=[],active=new Set([...Object.keys(require('../assets/course-catalog.js').COURSES),'cross-disciplinary','contest-problems']);
 function add(family,module,task,sourceFiles,extra={}){
  const id=family+':'+module+':'+task.id;
  items.push({id,family,module,taskId:task.id,title:task.title||task.prompt,bankVersion:extra.bankVersion||task.version||null,availability:module==='aa01'||active.has(module)?'active':'historical-only',fingerprint:digest(JSON.stringify(stable(task))),fingerprintScope:'task definition excluding provenance label',sourceFiles:sourceFiles.map(file=>({path:file,sha256:digest(fs.readFileSync(path.join(root,file)))})),sourceReview:{status:'not-cleared',reviewer:null,evidence:[],next:'Compare wording, scene, data, solution and every diagram against known inspirations; document human edits and permissions where needed.'},mathematicsReview:{status:'not-human-certified',automatedReference:extra.automatedReference||null},...extra});
 }
 for(const[family,file,audit]of [['diagnostic','assets/challenge-bank.js','review/challenge-math-audit.json'],['project','assets/project-bank.js','review/project-math-audit.json'],['foundation','assets/foundation-bank.js',null],['followup','assets/foundation-extension.js',null]]){
  const bank=require(path.join(root,file));for(const[module,m]of Object.entries(bank.MODULES))for(const task of m.tasks)add(family,module,task,bank.SOURCE_FILES||(family==='foundation'?[file,'assets/subject-foundations.js']:[file]),{bankVersion:bank.VERSION,automatedReference:audit});
 }
 for(const task of JSON.parse(fs.readFileSync(path.join(root,'courses/number-theory/data.json'),'utf8')))add('number-theory-project','number-theory',task,['content/number-theory/source-v2.md','courses/number-theory/data.json'],{bankVersion:'number-theory-v2',automatedReference:'review/number-theory-validation-20261010.json'});
 for(const task of JSON.parse(fs.readFileSync(path.join(root,'courses/discrete-math/data.json'),'utf8')))add('discrete-math-project','discrete-math',task,['content/discrete-math/projects.cjs','courses/discrete-math/data.json'],{bankVersion:'discrete-math-v1',automatedReference:'tests/discrete-math.test.cjs'});
 for(const task of JSON.parse(fs.readFileSync(path.join(root,'courses/probability/data.json'),'utf8')))add('probability-project','probability',task,['content/probability/projects.cjs','courses/probability/data.json'],{bankVersion:'probability-v1',automatedReference:'tests/probability.test.cjs'});
 for(const task of JSON.parse(fs.readFileSync(path.join(root,'cross-disciplinary/data.json'),'utf8')))add('cross-disciplinary-project','cross-disciplinary',task,['content/cross-disciplinary/projects.cjs','cross-disciplinary/data.json'],{bankVersion:'cross-disciplinary-v1',automatedReference:'tests/cross-disciplinary.test.cjs'});
 // Contest problems are written from problem-solving methods. Two name the contest problem whose method they borrow;
 // the rights screening of 2026-12-03 withdrew the rest of the first bank, and the new problems were screened against a
 // public problem collection before they were added, as were the geometry problems. The screenings are preliminary,
 // so no item is cleared by them.
 const contest=require('../courses/contest-problems/bank.js');
 for(const bank of Object.values(contest.BANKS))for(const id of bank.units.flatMap(u=>u.problems)){const task=bank.problems[id];
  // The geometry problems and their figures are in geometry.js, and were screened in their own record.
  if(bank.id==='geometry'){add('contest-problem','contest-problems',task,['courses/contest-problems/geometry.js'],{bankVersion:bank.version,automatedReference:'tests/contest-problems.test.cjs',sourceConcern:'Written for Quidence from a geometry method, with a figure drawn from its own numbers. Preliminary AI-assisted screening against a public problem collection in review/source-decisions/2026-12-03-contest-geometry-problems.json found no problem with the same setup and question; the search could not compare figures, so a human reviewer must still check the statement and the figure against known sources and record a decision.'});continue;}
  add('contest-problem','contest-problems',task,['courses/contest-problems/bank.js'],{bankVersion:bank.version,automatedReference:'tests/contest-problems.test.cjs',sourceConcern:task.idea?'Shares a method with '+task.idea.source+' (© MAA) and asks a different question. Preliminary AI-assisted screening in review/source-decisions/2026-12-03-contest-problems.json; a human reviewer must still compare statement, numbers, choices, solution and figure and record a decision.':'Written for Quidence from a problem-solving method. Preliminary AI-assisted screening against a public problem collection in review/source-decisions/2026-12-03-contest-new-problems.json found no problem with the same setup and question; a human reviewer must still check it against known sources and record a decision.'});}
 const school=require('../assets/school-course-content.js');
 for(const module of [...school.IDS,'ad01','ae01','af01']){
  const file=school.IDS.includes(module)?'assets/school-course-content.js':`modules/${module}/dist/content.js`,content=school.IDS.includes(module)?school.create(module):require(path.join(root,file));
  for(const lesson of content.LESSONS)for(const task of [lesson.predict,...lesson.checks])add('lesson',module,task,[file,'assets/course-models.js','assets/course-graphs.js'],{bankVersion:content.VERSION});
 }
 const intuition=require('../intuition/data.js'),courseFor={multiply:'pre-algebra',plans:'algebra-1',perimeter:'geometry',fair:'coordinate-geometry',square:'algebra-2',cards:'basic-logic',waves:'af01',sphere:'ad01',groups:'ae01',tosses:'probability',halves:'algorithms',transforms:'ab01',primes:'number-theory',regions:'discrete-math',choices:'ac01',apex:'physics-1',circuit:'physics-2',melt:'integrated-science',patterns:'quantitative'};
 for(const task of intuition)add('intuition',courseFor[task.id],task,['intuition/data.js','intuition/math.js'],{bankVersion:'intuition-v1',automatedReference:'tests/intuition.test.cjs'});
 const projects=require('../modules/ac01/dist/projects/content.js');for(const task of projects.ACTIVITIES)add('game-theory-project','ac01',task,['modules/ac01/dist/projects/content.js','modules/ac01/dist/projects/core.js'],{bankVersion:projects.VERSION,automatedReference:'tests/game-projects.test.cjs'});
 const game=require('../modules/ac01/dist/content.js');for(const lesson of game.LESSONS)for(const task of [lesson.predict,...lesson.checks])add('lesson','ac01',task,['modules/ac01/dist/content.js','modules/ac01/dist/engine.js'],{bankVersion:game.VERSION});
 const physics=require('../courses/physics/content.js');
 for(const lesson of physics.LESSONS)for(const task of [lesson.predict,...lesson.checks])add('lesson','physics',task,['courses/physics/content.js','assets/physics-models.js'],{bankVersion:physics.VERSION});
 for(const module of ['physics-1','physics-2']){const physics=require('../courses/'+module+'/content.js');for(const lesson of physics.LESSONS)for(const task of [lesson.predict,...lesson.checks])add('lesson',module,task,['courses/'+module+'/content.js','assets/physics-foundation-content.js','courses/physics/content.js','assets/physics-foundation-models.js'],{bankVersion:physics.VERSION});}
 const linear=require('../modules/ab01/dist/learning-engine.js');for(const[stage,tasks]of Object.entries(linear.TASKS))for(const task of tasks)add('matrix-'+stage,'ab01',task,['modules/ab01/dist/learning-engine.js']);
 const adaptive=require('../modules/aa01/dist/adaptive.js');for(const[id,task]of Object.entries(adaptive.tasks))add('algebra-adaptive','aa01',{id,...task},['modules/aa01/dist/adaptive.js','modules/aa01/dist/app.js']);
 const h=require('../modules/aa01/tests/workspace.cjs').load({expose:'window.testOnly={state,goto};'}),api=h.api;
 for(const id of [...api.state.queue,'QN']){
  if(!api.state.queue.includes(id))api.state.queue.push(id);api.goto(api.state.queue.indexOf(id));
  const lead=h.app.innerHTML.match(/<p class="lead">([\s\S]*?)<\/p>/)?.[1]||id;
  add('visual-algebra','aa01',{id,prompt:lead},['modules/aa01/dist/app.js','modules/aa01/dist/integrated.js','modules/aa01/dist/geometry.js'],{fingerprintScope:'rendered lead prompt; full-file hashes cover remaining fields and figures',sourceConcern:['C11','QP','QN'].includes(id)?'Q11/P4 candidates trace to D01/D08; earlier mixed-source B01/B08 inspirations are unresolved. Compare against the original PDF; new code is not rights clearance.':null});
 }
 return{schema:'quidence-source-review-1',date:'2026-10-08',status:'inventory-only',interpretation:'No item is cleared by generation, mathematical tests, a fingerprint or an originality label. Human contribution, source comparison and any required permission remain unverified. Review records must be retained separately when this snapshot is rebuilt.',scope:'Active structured task banks, course checks, matrix learning tasks, adaptive algebra and visual-algebra main prompts. Retired foundation/followup definitions retained and marked historical-only. Not a complete inventory of tutorial prose, all interactive matrix guides, external links, logos or archived files.',items:items.sort((a,b)=>a.id.localeCompare(b.id))};
}
const target=path.join(root,'review/source-ledger.json');
if(require.main===module){require('./build-coordinate-ledger.cjs').build(process.argv.includes('--check'));const text=JSON.stringify(build(),null,2)+'\n';if(process.argv.includes('--check')){if(!fs.existsSync(target)||fs.readFileSync(target,'utf8')!==text){console.error('Source inventory is stale; rebuild and review changed entries.');process.exitCode=1;}}else{fs.writeFileSync(target,text);console.log(JSON.stringify({items:JSON.parse(text).items.length,output:'review/source-ledger.json'}));}}
module.exports={build};
