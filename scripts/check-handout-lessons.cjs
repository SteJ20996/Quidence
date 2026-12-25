'use strict';
// Checks the lesson lists in content/handouts/*.json against the PDFs: each title must be the numbered heading on the page the list gives.
//   node scripts/check-handout-lessons.cjs            check only
//   node scripts/check-handout-lessons.cjs --write    also record the checked PDFs, after a PDF was replaced
// Needs pdftotext (poppler-utils). npm test compares only the recorded SHA-256, so it needs no extra program.
const fs=require('node:fs'),path=require('node:path'),{createHash}=require('node:crypto'),{spawnSync}=require('node:child_process');
const handouts=require('./build-handouts.cjs'),root=path.resolve(__dirname,'..');
// Superscripts, primes and typographic signs come out of a PDF in several forms, so only letters and digits are compared.
const letters=s=>s.normalize('NFKC').toLowerCase().replace(/[^a-z0-9]/g,'');
const sha=file=>createHash('sha256').update(fs.readFileSync(file)).digest('hex');
const pdf=(S,h)=>path.join(root,'handouts',S.folder,h.file);
function pages(file){
 const run=spawnSync('pdftotext',['-layout',file,'-'],{encoding:'utf8',maxBuffer:1<<28});
 if(run.error||run.status!==0)throw Error('pdftotext failed for '+file+': '+(run.error?.message||run.stderr));
 return run.stdout.split('\f').map(page=>page.split('\n').map(letters).filter(Boolean));
}
// A heading is a whole line, or two or three whole lines when it is long.
const heading=(page,text)=>(page||[]).some((_,i)=>[1,2,3].some(n=>page.slice(i,i+n).join('')===text));
function problems(S,h,text=pages(pdf(S,h))){
 const full={calculus:(n,t)=>t,statistics:(n,t)=>'part'+n+t,'linear-algebra':(n,t)=>n+t}[S.folder],wrong=[];
 h.lessons.forEach(([title,number],i)=>{
  const page=text[number-1],n=i+1;
  if(!heading(page,full(n,letters(title)))||S.folder==='calculus'&&!page.includes('lesson'+n))wrong.push(`${h.file} p. ${number}: “${title}” is not heading ${n} on this page`);
 });
 if(!text[h.answers-1]?.some(line=>/^answers(andsolutions|withsteps|andworkedsolutions)$/.test(line)))wrong.push(`${h.file} p. ${h.answers}: the answers do not start on this page`);
 return wrong;
}
if(require.main===module){
 const write=process.argv.includes('--write'),wrong=[];let lessons=0;
 for(const id of handouts.SUBJECTS){
  const S=handouts.load(id),file=path.join(root,'content/handouts',id+'.json');let source=fs.readFileSync(file,'utf8');
  for(const h of S.handouts){
   const bad=problems(S,h);wrong.push(...bad);lessons+=h.lessons.length;
   if(!bad.length)source=source.replace(h.lessonsCheckedIn,sha(pdf(S,h)));
  }
  if(write)fs.writeFileSync(file,source);
 }
 console.log(wrong.length?wrong.join('\n'):`All ${lessons} titles are on their pages.`);
 process.exitCode=wrong.length?1:0;
}
module.exports={problems,letters,sha,pdf};
