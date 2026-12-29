'use strict';
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),Catalog=require('../assets/course-catalog.js'),Map=require('../assets/knowledge-map.js'),Data=require('../assets/knowledge-map-data.js'),F=require('../assets/foundation-bank.js'),SEO=require('../assets/seo-config.js');
test('the restored Game Theory entry opens actual lessons and its available foundation check',()=>{
 const c=Catalog.COURSES.ac01;
 assert.deepEqual(Map.courseCandidates(1,['gametheory']),['gametheory']);
 assert(Data.courses.some(x=>x.id==='gametheory'&&x.module==='ac01'));
 assert.equal(F.MODULES.ac01.tasks.length,15);
 assert.equal(c.challenge,'checks/?module=ac01');assert.equal(c.originalChallenge,c.foundation);
 assert.equal(SEO.resolve('/foundations/?module=ac01').noindex,false);
 for(const route of ['/diagnostics/?module=ac01','/projects/?module=ac01'])assert.equal(SEO.resolve(route).noindex,true);
 const home=fs.readFileSync(path.join(root,'index.html'),'utf8');
 assert.match(home,/data-learning-subject="ac01"/);
 assert.match(home,/data-subject="ac01"/);
 const card=home.match(/<article[^>]*data-subject="ac01"[\s\S]*?<\/article>/)[0];
 assert(card.includes(c.course));assert.match(card,/foundations\/\?module=ac01/);
 assert.doesNotMatch(card,/href="undefined"|href="projects\/|diagnostics\//);
 assert(card.includes(c.project));assert.equal(c.projectCount,2);assert.equal(c.caseCount,1);assert.equal(SEO.resolve('/'+c.project).noindex,false);
});
test('restoring AC01 preserves its original question definitions, scoring, and record protocol',()=>{
 const archived=path.join(root,'archive/retired-subjects/game-theory/dist');
 const read=(folder,file)=>fs.readFileSync(path.join(folder,file),'utf8').trimEnd(),live=path.join(root,'modules/ac01/dist');
 assert.equal(read(live,'content.js'),read(archived,'content.js'));
 // The engine has gained the learner's request to see an answer (review/check-and-answer-flow-20261229.md) and to start a
 // lesson over (review/go-back-and-start-over-20261229.md). Every line it had is still there, in the same order, apart from the note in the export and the list of names it offers.
 const now=read(live,'engine.js').split('\n');let at=0;
 for(const line of read(archived,'engine.js').split('\n')){if(/^const api=|^ return\{\.\.\.clone\(state\),taskDefinitions/.test(line))continue;const found=now.indexOf(line,at);assert(found>=0,'Changed engine line: '+line.slice(0,120));at=found+1;}
 const E=require('../modules/ac01/dist/engine.js'),Old=require(path.join(archived,'engine.js'));
 // The same answers get the same result, and a session saved by the archived engine still loads as it was.
 const session=Old.fresh();
 for(const task of Object.values(Old.TASKS))for(const choice of [...task.options.map(o=>o.id),'unsure']){const answer={choices:[choice],explanation:'',otherHelp:false};assert.equal(E.score(task,answer),Old.score(task,answer),task.id+' '+choice);Old.update(session,task.id,answer);assert(Old.submit(session,task.id,'check'));}
 assert.deepEqual(JSON.parse(JSON.stringify(E.hydrate(JSON.parse(JSON.stringify(session))))),JSON.parse(JSON.stringify(session)));
 assert.equal(E.SCHEMA,'ac01_beta01_session_v1');
 assert(E.hydrate(E.fresh()));
 const entry=fs.readFileSync(path.join(root,'modules/ac01/dist/index.html'),'utf8');
 assert.doesNotMatch(entry,/sync-client\.js/);
 assert.match(entry,/local-records\.js/);
 assert.match(entry,/id="app" lang="en" data-no-translate/);
 const release=require('../scripts/build-static-release.cjs');
 for(const file of ['index.html','app.js','content.js','engine.js','style.css'])assert(release.files().includes('modules/ac01/dist/'+file));
 assert(!release.files().some(file=>file.startsWith('archive/')));
});
