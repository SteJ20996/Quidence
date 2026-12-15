'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
// The preliminary source decisions of 2026-10-07 (review/source-decisions/) screened 40 diagnostic problems and 16
// projects. Each entry keeps the fingerprint it was written for. When a definition changes, the entry gets a `current`
// block with the new fingerprint and a recheck (review/source-decisions/README.md). This test fails until it has one,
// so a change cannot skip the recheck. Fingerprints are computed as in scripts/build-source-ledger.cjs.
const root=path.join(__dirname,'..'),read=file=>JSON.parse(fs.readFileSync(path.join(root,file),'utf8'));
const stable=v=>Array.isArray(v)?v.map(stable):v&&typeof v==='object'?Object.fromEntries(Object.keys(v).sort().filter(k=>k!=='provenance').map(k=>[k,stable(v[k])])):v;
const fingerprint=t=>createHash('sha256').update(JSON.stringify(stable(t))).digest('hex');
const BANKS={diagnostic:require('../assets/challenge-bank.js'),project:require('../assets/project-bank.js')};
const versions=family=>[...Object.keys(BANKS[family].HISTORY),BANKS[family].VERSION];
function definition(family,module,id,version){
 const B=BANKS[family],modules=version===B.VERSION?B.MODULES:B.HISTORY[version];assert(modules,'the '+family+' bank has no version '+version);
 const t=modules[module]?.tasks.find(x=>x.id===id);assert(t,id+' is not in '+version);return t;
}
test('every entry of the 2026-10-07 preliminary source decisions matches its item, or has a recheck for the change',()=>{
 const decisions=read('review/source-decisions/2026-10-07-structured-preliminary.json'),ledger=new Map(read('review/source-ledger.json').items.map(i=>[i.id,i]));
 assert.equal(decisions.items.length,56);
 for(const e of decisions.items){
  const[family,module,id]=e.ledgerId.split(':'),now=ledger.get(e.ledgerId);assert.equal(id,e.taskId);assert(now,e.ledgerId+' is not in the source inventory');
  assert.equal(e.status,'preliminary-not-cleared',id);
  // The reviewed fingerprint is that of the definition in the version the entry names.
  assert.equal(fingerprint(definition(family,module,id,e.bankVersion)),e.reviewedFingerprint,id+': the reviewed fingerprint');
  const c=e.current;
  if(!c){assert.equal(now.fingerprint,e.reviewedFingerprint,id+' changed after its screening: add a current block with a recheck');continue;}
  // A current block names the first version that holds the definition now in the bank, its fingerprint and a recheck.
  assert.equal(c.taskId,id);assert.equal(c.fingerprint,now.fingerprint,id+' changed again after its recheck');assert.notEqual(c.fingerprint,e.reviewedFingerprint,id);
  const order=versions(family),i=order.indexOf(c.bankVersion);assert(i>order.indexOf(e.bankVersion),id+': the current version comes after the reviewed one');
  assert.equal(fingerprint(definition(family,module,id,c.bankVersion)),c.fingerprint,id+': the current version holds this definition');
  assert.notEqual(fingerprint(definition(family,module,id,order[i-1])),c.fingerprint,id+': the current version is the first to hold it');
  assert.ok(c.changesAfterReview.length>80,id);assert.match(c.recheck.date,/^\d{4}-\d{2}-\d{2}$/);assert.match(c.recheck.preparedBy,/Not legal advice/);
  assert.ok(c.recheck.method.length>80&&c.recheck.outcome.length>80,id);assert.equal(c.recheck.humanReviewer,null,id+': a recheck is not a human decision');
 }
});
