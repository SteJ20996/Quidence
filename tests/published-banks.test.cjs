'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),crypto=require('node:crypto');
// A published question is never edited in place. A saved check, diagnostic, project or contest attempt reopens with
// the version it was taken with, so every version these banks have published, the current one included, must stay
// exactly as published. To change a question, publish a new version that carries the change (see
// review/foundation-versioning-20261203.md) and add its line here; never change a line that is already here. The
// provenance label is left out, as in the source inventory's fingerprints.
const BANKS={foundations:'../assets/foundation-bank.js',extension:'../assets/foundation-extension.js',challenges:'../assets/challenge-bank.js',projects:'../assets/project-bank.js'};
// A contest bank version is its problems and timed sets, the parts saved work is rebuilt from; a version of "Choose the
// method first" is its rounds and its questions. Its figures are drawn
// by code from their names and are not covered here.
const CONTEST='../courses/contest-problems/bank.js';
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).filter(k=>k!=='provenance').sort().map(k=>[k,stable(v[k])])):v;
const digest=modules=>crypto.createHash('sha256').update(JSON.stringify(stable(JSON.parse(JSON.stringify(modules))))).digest('hex').slice(0,16);
function published(){const out={};for(const[name,file]of Object.entries(BANKS)){const B=require(file);for(const[version,modules]of Object.entries({...(B.HISTORY||{}),[B.VERSION]:B.MODULES}))out[name+' '+version]=digest(modules);}
 for(const bank of Object.values(require(CONTEST).BANKS))for(const[version,v]of Object.entries({...(bank.history||{}),[bank.version]:bank}))out['contest '+version]=digest({problems:v.problems,sets:v.sets});
 const drill=require(CONTEST).METHODS;for(const[version,v]of Object.entries({...drill.history,[drill.version]:drill}))out['contest '+version]=digest({rounds:v.rounds,items:v.items});
 return out;}
const PUBLISHED=require('./fixtures/published-banks.json');
test('every published version of the foundation, diagnostic, project and contest banks is unchanged',()=>{
 const now=published();
 assert.deepEqual(Object.keys(PUBLISHED).filter(k=>now[k]!==PUBLISHED[k]),[],'these versions changed after they were published; publish a new version instead');
 assert.deepEqual(Object.keys(now).filter(k=>!PUBLISHED[k]),[],'a new version needs its line in tests/fixtures/published-banks.json');
});
module.exports={published};
