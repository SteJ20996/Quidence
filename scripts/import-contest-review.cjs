'use strict';
// Copies decisions made on the contest-problem review page into review/source-decisions/contest-human-review.json,
// then rebuilds the source ledger so that each decided problem shows its decision.
//   node scripts/import-contest-review.cjs <export.json | folder> --reviewer "Name" [--dry-run]
// The input is the file the page's "Download decisions" button saves, or a folder of the page's decision documents
// (one <taskId>.json per problem, as the artifact database tools save them). The page stores only opaque account ids,
// so the reviewer's name is given here. A decision made on an earlier version of a problem is refused.
const fs=require('node:fs'),path=require('node:path'),{spawnSync}=require('node:child_process');
const R=require('./contest-review.cjs'),root=path.resolve(__dirname,'..');

// Reads either input shape into a list of {taskId, fingerprint, decision, difficulty, note, at, day}.
function readInput(input){
 const unwrap=x=>x&&typeof x==='object'&&x.data&&typeof x.data==='object'&&!x.decision?x.data:x;
 if(fs.statSync(input).isDirectory()){
  const files=[];
  const walk=d=>{for(const f of fs.readdirSync(d)){const p=path.join(d,f);if(fs.statSync(p).isDirectory())walk(p);else if(f.endsWith('.json'))files.push(p);}};
  walk(input);
  return files.map(f=>({taskId:path.basename(f,'.json'),...unwrap(JSON.parse(fs.readFileSync(f,'utf8')))}));
 }
 const x=JSON.parse(fs.readFileSync(input,'utf8'));
 if(x.schema!=='quidence-review-export-1'||!Array.isArray(x.decisions))throw new Error('Not a decisions file saved from the review page.');
 return x.decisions;
}

// The page saves a local date with each decision; older entries carry only a timestamp.
const withDay=list=>list.map(x=>({...x,at:typeof x.day==='string'&&/^\d{4}-\d\d-\d\d$/.test(x.day)?x.day:x.at}));

function main(argv){
 const input=argv.find(a=>!a.startsWith('--')&&argv[argv.indexOf(a)-1]!=='--reviewer'),i=argv.indexOf('--reviewer'),reviewer=i>=0?argv[i+1]:null,dry=argv.includes('--dry-run');
 if(!input||!reviewer||!reviewer.trim()){console.error('Usage: node scripts/import-contest-review.cjs <export.json | folder> --reviewer "Name" [--dry-run]');return 2;}
 const {record,added,refused,same}=R.merge(R.load(),withDay(readInput(input)),{reviewer:reviewer.trim(),packet:R.packet()});
 for(const r of refused)console.error('Refused '+(r.taskId||'(no id)')+': '+r.why);
 console.log(JSON.stringify({added:added.map(d=>d.taskId+':'+d.decision),alreadyRecorded:same,refused:refused.length,dryRun:dry}));
 if(dry||!added.length)return refused.length?1:0;
 fs.writeFileSync(path.join(root,R.FILE),JSON.stringify(record,null,1)+'\n');
 const ledger=spawnSync(process.execPath,[path.join(__dirname,'build-source-ledger.cjs')],{stdio:'inherit'});
 return ledger.status||(refused.length?1:0);
}

if(require.main===module)process.exitCode=main(process.argv.slice(2));
module.exports={readInput,withDay,main};
