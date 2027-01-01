'use strict';
// The public samples of the courses that can be locked with a code, and the script that holds their full text.
// Each file below is published as a sample. Its full text goes into worker-release/, which Cloudflare runs and never
// serves as a file, so an unusual spelling of an address can only ever reach the sample.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto');
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
const COURSES={
 accounting:{title:'Financial Accounting',href:'/courses/accounting/',secret:'CODE_ACCOUNTING'},
 'cross-disciplinary':{title:'Cross-disciplinary Projects',href:'/cross-disciplinary/',secret:'CODE_CROSS_DISCIPLINARY'}
};
const OPEN=1; // how many lessons, or projects, of a course everyone can use
const script=(name,value)=>`(function(root){'use strict';root.${name}=${value};})(window);\n`;
const literal=value=>JSON.stringify(value).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029');
// A locked lesson keeps its name, its goal and what a saved record needs to be checked; none of its text or questions.
const bare=t=>({id:t.id,...(t.replaces?{replaces:t.replaces}:{})}),bareSet=s=>({predict:bare(s.predict),checks:s.checks.map(bare)});
function lockedLesson(l){return{id:l.id,short:l.short,title:l.title,goal:l.goal,locked:true,defaults:l.defaults,controls:l.controls.map(c=>c.options?{name:c.name,options:c.options.map(([v])=>[v,''])}:{name:c.name,min:c.min,max:c.max,step:c.step}),...bareSet(l),...(l.again?{again:bareSet(l.again)}:{})};}
function accountingLessons(){
 const course=require('../assets/accounting-content.js').create(),open=course.LESSONS.slice(0,OPEN),ids=new Set(open.flatMap(l=>[l,l.again].filter(Boolean)).flatMap(s=>[s.predict,...s.checks]).flatMap(t=>[t.id,...(t.replaces||[])]));
 return script('QuidenceAccountingContent',`{create:()=>JSON.parse(${literal(JSON.stringify({...course,SAMPLE:{open:OPEN},LESSONS:course.LESSONS.map((l,i)=>i<OPEN?l:lockedLesson(l)),RETIRED:course.RETIRED.filter(t=>ids.has(t.id))}))})}`);
}
function accountingPractice(){
 const parts=require('../assets/books-practice.js').PARTS.map(([,name])=>name.replace(/^\d+\. /,''));
 return`(function(root){'use strict';
// A browser without the course code gets this in place of the practice. Work saved in the practice is not touched.
const host=document.getElementById('books-practice');if(!host)return;host.removeAttribute('aria-labelledby');host.classList.remove('card');
host.innerHTML=root.QuidenceCourseCode.card(${literal({id:'practice-code',title:'Keep a shop’s books for a month',text:`The practice has ${['zero','one','two','three','four','five','six','seven','eight','nine'][parts.length]} parts. They open with the same code as the lessons.`,items:parts})});
})(window);\n`;
}
function accountingProjects(){
 const bank=require('../assets/accounting-project-bank.js'),m=bank.PROJECTS.accounting;
 return script('QuidenceAccountingProjects',literal({VERSION:bank.VERSION,PROJECTS:{accounting:{title:m.title,course:m.course,diagnostics:m.diagnostics,prerequisite:m.prerequisite,scope:m.scope,groups:m.groups,notChecked:m.notChecked,tasks:[],locked:{course:'accounting',titles:m.tasks.map(t=>t.title)}}}}));
}
function crossProjects(){
 const keep=['id','order','name','title','level','difficulty','lab','subjects','topic','prompt'];
 return JSON.stringify(JSON.parse(read('cross-disciplinary/data.json')).map((p,i)=>i<OPEN?p:{...Object.fromEntries(keep.map(k=>[k,p[k]])),locked:true,stepCount:p.steps.length,steps:[]}));
}
const FILES={
 'assets/accounting-content.js':{course:'accounting',sample:accountingLessons},
 'assets/accounting-books.js':{course:'accounting',sample:()=>script('QuidenceAccountingBooks','{}')},
 'assets/books-practice.js':{course:'accounting',sample:accountingPractice},
 'assets/accounting-project-bank.js':{course:'accounting',sample:accountingProjects},
 'cross-disciplinary/data.json':{course:'cross-disciplinary',sample:crossProjects}
};
const samples=()=>Object.fromEntries(Object.entries(FILES).map(([file,f])=>[file,f.sample()]));
const TYPES={'.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8'};
function full(){return Object.fromEntries(Object.entries(FILES).map(([file,f])=>{const body=read(file);return['/'+file,{course:f.course,type:TYPES[path.extname(file)],etag:'"'+createHash('sha256').update(body).digest('hex').slice(0,20)+'"',body}];}));}
// wrangler.jsonc names this file as the Worker's script; Wrangler bundles it with worker/course-codes.mjs.
function workerSource(from){return`import {createHandler} from ${JSON.stringify(from)};\nexport default createHandler(${literal({courses:COURSES,files:full()})});\n`;}
module.exports={COURSES,FILES,OPEN,samples,full,workerSource};
