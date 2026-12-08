'use strict';
// Quantity names are display only: assets/quantity-names.js names the quantities in published questions, and a lesson
// names its own in its quantities field. The fraction renderer draws a named quantity with its subscript (Req) and one
// named letter over another as a fraction (V/R). These tests check that every listed question exists, that every name is
// used where it is listed, and that the fractions the names draw are exactly the reviewed ones, so that no unit is drawn.
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
global.window=globalThis;
const root=path.join(__dirname,'..');
const F=require('../assets/fractions.js'),{ITEMS}=require('../assets/quantity-names.js'),G=require('../assets/course-graphs.js');
// The text a reader sees: every string except ids, stored values, references and the names themselves.
const SKIP=/(?:^|\.)(?:id|value|correct|answer|answers|dependsOn|course|module|version|kind|quantities|provenance|defaults)(?:\.|$)/;
function strings(v,key='',out=[]){
 if(typeof v==='string'){if(!SKIP.test(key))out.push(v);}
 else if(Array.isArray(v))v.forEach((x,i)=>strings(x,key+'.'+i,out));
 else if(v&&typeof v==='object')for(const[k,x]of Object.entries(v))strings(x,key?key+'.'+k:k,out);
 return out;
}
// Lab text outside its pictures: the renderer leaves SVG text as written.
const labText=r=>[r.formula,r.readout,r.note,String(r.graph||'').replace(/<svg[\s\S]*?<\/svg>/g,' ').replace(/<[^>]+>/g,' ')].filter(Boolean);
// Every published version of every bank question, by id.
function questions(){
 const out=new Map();
 for(const f of ['foundation-bank','foundation-extension','challenge-bank','project-bank']){
  const B=require(path.join(root,'assets',f+'.js'));
  for(const mods of Object.values({...(B.HISTORY||{}),[B.VERSION]:B.MODULES}))for(const m of Object.values(mods||{}))for(const t of m.tasks||[]){
   if(!out.has(t.id))out.set(t.id,[]);out.get(t.id).push(...strings(t));
  }
 }
 return out;
}
// Every lesson that names quantities, with its own text and its lab's text at the lesson's starting settings.
function lessons(){
 const out=[],add=(module,C)=>C.LESSONS.forEach((l,i)=>{if(!l.quantities)return;let lab=[];try{lab=labText(G.lab(module,i,{...l.defaults}));}catch{}out.push({id:l.id,names:l.quantities,texts:[...strings(l),...lab]});});
 for(const c of fs.readdirSync(path.join(root,'courses'))){const f=path.join(root,'courses',c,'content.js');if(fs.existsSync(f)){const C=require(f);if(C.LESSONS)add(C.MODULE||c,C);}}
 add('af01',require('../modules/af01/dist/content.js'));
 return out;
}
// Intuition Lab questions name their quantities in the same way.
const intuition=()=>require('../intuition/data.js').filter(d=>d.quantities).map(d=>({id:'intuition:'+d.id,names:d.quantities,texts:strings(d)}));
const all=()=>{const q=questions();return[...Object.entries(ITEMS).map(([id,names])=>({id,names,texts:q.get(id)||[]})),...lessons(),...intuition()];};

test('every question in the table exists, and every name is used where it is listed',()=>{
 const q=questions();
 for(const id of Object.keys(ITEMS))assert.ok(q.has(id),'no published question '+id);
 const named=all();assert.ok(named.length>=36,'named questions and lessons: '+named.length);
 for(const{id,names,texts}of named){
  const list=names.trim().split(/\s+/);assert.equal(new Set(list).size,list.length,id+' repeats a name');
  for(const name of list){
   // A name with a subscript is drawn somewhere in the text; a single letter is needed for some fraction.
   const used=name.length>1?texts.some(s=>F.symbols(s,names).some(x=>x.text===name))
    :texts.some(s=>F.find(s,names).length!==F.find(s,list.filter(x=>x!==name).join(' ')).length);
   assert.ok(used,id+' lists '+name+' but never uses it');
  }
 }
});

test('the names draw exactly the reviewed fractions, and no unit',()=>{
 // Fractions that are drawn only because of the names, across every named question (all versions), lesson, lab and
 // Intuition Lab question. A new one must be read in its sentence and added here on purpose.
 const added=new Set();
 for(const{names,texts}of all())for(const s of texts){const before=new Set(F.find(s,'').map(f=>f.start+':'+f.text));for(const f of F.find(s,names))if(!before.has(f.start+':'+f.text))added.add(f.text);}
 assert.deepEqual([...added].sort(),['1/R1','1/R2','1/Req','C/n','Enew/Eold','Fnet/m','R/N','V/R','V/Req','V/Ri','W/h','kQ/r','kQ/r²','tstop/2','v0/a','y/A'].sort());
 // Units written in the same questions and lessons keep their slash.
 for(const{id,names,texts}of all())for(const s of texts)for(const f of F.find(s,names))
  assert.ok(!/^(?:m|s|N|C|J|W|V|A|K|kg|Pa|rad|kg·m|N·m²)$/.test(f.num)||!/^(?:s|s²|m|m²|m³|C|C²|kg|K|h)$/.test(f.den)||f.text==='W/h'&&id==='p2-c06','unit drawn as a fraction in '+id+': '+f.text);
});

test('the question pages load the table before the app, and the app puts the names on the question and the report',()=>{
 for(const page of ['foundations','diagnostics','projects']){
  const html=fs.readFileSync(path.join(root,page,'index.html'),'utf8');
  const names=html.indexOf('assets/quantity-names.js'),app=html.indexOf('assets/foundation-app.js');
  assert.ok(names>0&&names<app,page+' loads quantity-names.js before foundation-app.js');
 }
 const app=fs.readFileSync(path.join(root,'assets','foundation-app.js'),'utf8');
 assert.match(app,/<section class="f-question"'\+quantities\(t\)\+'>/);assert.match(app,/<article'\+quantities\(t\)\+'>/);
});
