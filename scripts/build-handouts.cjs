'use strict';
// The free handout pages, handouts/<subject>/. The lists come from content/handouts/<subject>.json.
//   node scripts/build-handouts.cjs                       rebuild the pages from the lists and the PDFs in handouts/
//   node scripts/build-handouts.cjs --from <folder>       first copy the PDFs from a copy of the owner's handouts repository
//   After copying, run node scripts/check-handout-lessons.cjs --write: the lesson lists link to pages of the PDFs.
// The PDFs are copied byte for byte under a web address of their own. Only the file name changes.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..'),SUBJECTS=['calculus','statistics','linear-algebra'];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const load=id=>JSON.parse(fs.readFileSync(path.join(root,'content/handouts',id+'.json'),'utf8'));
const files=S=>[...S.handouts,...S.exams.flatMap(e=>e.key?[e.exam,e.key]:[e.exam])];
const sum=(S,key)=>S.handouts.reduce((n,h)=>n+(h[key]||0),0);
const COPY={
 calculus:{
  heading:'Free AP Calculus handouts',
  intro:'Twelve PDF handouts for AP Calculus, from limits to power series. Handouts 1 to 8 cover Calculus AB, and Handouts 9 to 12 add the topics that only Calculus BC has. They are free, and you do not need an account.',
  how:['Every lesson starts with a plain explanation. Worked examples with short checks, common mistakes and a practice set follow. The answers and a quick-reference summary are at the back.','Start with Handout 1 if you have never studied calculus, and work through the handouts in order. Each one opens with a toolkit of the earlier rules and algebra it uses.'],
  groups:{AB:'Calculus AB',BC:'Calculus BC'},unit:'lesson',
  exams:'Two midterms and a final exam for Calculus AB, and a final exam for Calculus BC. Each one takes about two hours, and the answer key is a separate file.',
  screen:'Try the main ideas of calculus with graphs you can move.',
  links:[['../../modules/ad01/dist/','Start Calculus'],['../../modules/ad01/dist/think/','Think in motion']],
  nav:['../../modules/ad01/dist/','Calculus activities'],
  notice:'AP® is a trademark registered by the College Board, which is not affiliated with, and does not endorse, these handouts.'},
 statistics:{
  heading:'Free statistics handouts',
  intro:'Ten PDF handouts for a first course in statistics, from reading a graph to chi-square tests and regression. They are free, and you do not need an account.',
  how:['After each new idea there is a worked example with every step shown, and then a checkpoint of practice problems that go from easy to hard. A mixed practice set, a one-page summary and full answers are at the end.','Start with Handout 1. It assumes no statistics, and the later handouts build on the earlier ones.'],
  unit:'part',
  exams:'Two midterms and a final exam. Each one takes about two hours, and the answers are at the back of the same file.',
  screen:'Work with data and graphs yourself while you read.',
  links:[['../../modules/ae01/dist/','Start Statistics'],['../../courses/probability/','Start Probability']],
  nav:['../../modules/ae01/dist/','Statistics activities']},
 'linear-algebra':{
  heading:'Free linear algebra handouts',
  intro:'Eight PDF handouts for a first course in linear algebra, from solving two equations to the singular value decomposition. They are free, and you do not need an account.',
  how:['Every section starts with a picture of the idea. The definition, the worked examples and a set of practice problems follow. Problems are marked as warm-up, core skill or challenge, and the answers with worked solutions are in the back half.','Start with Handout 1 if you are new to the subject. You need to be able to solve two equations in two unknowns, graph a line and work with fractions. A few parts of Handout 5 use the derivative of a polynomial, and you can skip them.'],
  unit:'section',
  exams:'Two midterms and a final exam. Each one takes two hours, and the answer key with a marking scheme is a separate file.',
  screen:'Move the vectors and matrices yourself while you read Handouts 1 to 4.',
  links:[['../../modules/ab01/dist/','Start Linear Algebra'],['../../modules/ab01/dist/matrix.html','Open the Matrix Explorer'],['../../intuition/#transforms','Test your intuition']],
  nav:['../../modules/ab01/dist/','Linear Algebra activities']}
};
// Some subjects have topic pages, built by build-topics.cjs, which reads this file too.
const topics=id=>{const file=path.join(root,'content/topics',id+'.cjs');if(!fs.existsSync(file))return '';
 return `<section aria-labelledby="topic-heading"><h2 id="topic-heading">Read one topic on the web</h2>
<p>These short pages each explain one topic, with a worked example and practice problems with answers.</p>
<p class="q-link-row">${require(file).map(t=>`<a class="q-link-button" href="${t.id}/">${esc(t.link)} ${arrow}</a>`).join('')}</p></section>\n`;};
const arrow='<span aria-hidden="true">→</span>',out='<span aria-hidden="true">↗</span>';
function build(id){
 const S=load(id),T=COPY[id],folder=path.join(root,'handouts',S.folder);
 const mb=file=>(fs.statSync(path.join(folder,file)).size/1e6).toFixed(1).replace(/^0\.0$/,'0.1');
 const facts=(doc,parts=[])=>[doc.pages+' pages',...parts,`PDF,&nbsp;${mb(doc.file)}&nbsp;MB`].join(' · ');
 // The hidden part names the document, so a list of links or a search engine can tell the buttons apart.
 const buttons=(doc,download,open,name,also='')=>{const hidden=text=>text?`<span class="handout-hidden">: ${esc(text)}</span>`:'';return `<p class="q-link-row"><a class="q-link-button handout-download" href="${doc.file}" download>${esc(download)}${hidden(also)}</a><a class="q-link-button" href="${doc.file}" target="_blank" rel="noopener">${esc(open)}${hidden(name)} ${out}</a></p>`;};
 const at=(h,page,text)=>`<a class="handout-page" href="${h.file}#page=${page}" target="_blank" rel="noopener"><span>${esc(text)}</span> <span class="handout-at">page ${page}</span></a>`;
 const lessons=h=>`<details class="handout-lessons"><summary>See the ${h.lessons.length} ${T.unit}s<span class="handout-hidden"> of handout ${h.number}</span></summary><ol>${h.lessons.map(([title,page])=>`<li>${at(h,page,title)}</li>`).join('')}</ol><p>${at(h,h.answers,'Answers')}</p></details>`;
 const card=h=>`<li class="handout" id="handout-${h.number}"><h3><span class="handout-number">Handout ${h.number}${h.group?' · '+esc(T.groups[h.group]):''}</span> ${esc(h.title)}</h3><p>${esc(h.topics)}</p><p class="handout-facts">${facts(h,[h.examples+' worked examples',...(h.problems?[h.problems+' practice problems']:[])])}</p>${buttons(h,'Download handout '+h.number,'Open in the browser','handout '+h.number+', '+h.title,h.title)}${lessons(h)}</li>`;
 const exam=e=>`<li class="handout"><h3>${esc(e.title)}</h3><p>Covers ${esc(e.covers)}.</p>`+(e.key
  ?`<p class="handout-facts">Exam: ${facts(e.exam)}</p>${buttons(e.exam,'Download '+e.title,'Open the exam',e.title)}<p class="handout-facts">Answer key: ${facts(e.key)}</p>${buttons(e.key,'Download the answer key','Open the answer key',e.title,e.title)}`
  :`<p class="handout-facts">Exam and answers: ${facts(e.exam)}</p>${buttons(e.exam,'Download '+e.title,'Open in the browser',e.title)}`)+'</li>';
 const totals=[sum(S,'pages').toLocaleString('en-US')+' pages',sum(S,'examples')+' worked examples',sum(S,'problems')?sum(S,'problems')+' practice problems, all with answers':'practice problems with answers',S.exams.length+' practice exams'].join(' · ');
 const others=SUBJECTS.filter(s=>s!==id).map(s=>{const O=load(s);return `<a class="q-link-button" href="../${O.folder}/">${esc(O.subject)} · ${O.handouts.length} handouts ${arrow}</a>`;}).join('');
 const nav=`<nav><a href="../../?view=courses">All subjects</a> <a href="${T.nav[0]}">${esc(T.nav[1])}</a></nav>`;
 const main=`<main>
<h1>${esc(T.heading)}</h1>
<p>${esc(T.intro)}</p>
<p class="handout-totals">${totals}</p>
<section aria-labelledby="how-heading"><h2 id="how-heading">How each handout works</h2>
${T.how.map(p=>`<p>${esc(p)}</p>`).join('\n')}</section>
<section aria-labelledby="download-heading"><h2 id="download-heading">Download the handouts</h2>
<p>Under each handout you can open a list of its ${T.unit}s. Choose a title to open the PDF at that page. If your browser opens the first page instead, go to the page number in the list.</p>
<ol class="handout-list">
${S.handouts.map(card).join('\n')}
</ol></section>
${topics(id)}<section aria-labelledby="exam-heading"><h2 id="exam-heading">Practice exams</h2>
<p>${esc(T.exams)}</p>
<ul class="handout-list">
${S.exams.map(exam).join('\n')}
</ul></section>
<section aria-labelledby="screen-heading"><h2 id="screen-heading">Try the ideas on the screen</h2>
<p>${esc(T.screen)}</p>
<p class="q-link-row">${T.links.map(([href,text])=>`<a class="q-link-button" href="${href}">${esc(text)} ${arrow}</a>`).join('')}</p></section>
<section aria-labelledby="more-heading"><h2 id="more-heading">Handouts for other subjects</h2>
<p class="q-link-row">${others}</p></section>
<section aria-labelledby="use-heading"><h2 id="use-heading">Using the handouts</h2>
<p>You may print these handouts and exams and share them, unchanged, for study and teaching. Please do not sell them.</p>
<p>They were written with the help of an AI tool. If you find a mistake, email <a href="mailto:hello@quidence.com?subject=${encodeURIComponent(S.subject+' handouts')}">hello@quidence.com</a> with the handout or exam and the page number.</p>
<p>The PDFs do not work well with screen readers yet, because the formulas have no text descriptions.</p>${T.notice?`\n<p>${esc(T.notice)}</p>`:''}</section>
</main>`;
 return{nav,main};
}
function write(from){
 for(const id of SUBJECTS){
  const S=load(id),folder=path.join(root,'handouts',S.folder);fs.mkdirSync(folder,{recursive:true});
  if(from)for(const doc of files(S))fs.copyFileSync(path.join(from,doc.original),path.join(folder,doc.file));
  const page=path.join(folder,'index.html');
  // A new page starts from the linear algebra page. The title, the description and the versions of the shared files are set by the other build scripts.
  const html=fs.readFileSync(fs.existsSync(page)?page:path.join(root,'handouts/linear-algebra/index.html'),'utf8'),{nav,main}=build(id);
  fs.writeFileSync(page,html.replace(/<nav>[\s\S]*?<\/nav>/,()=>nav).replace(/<main>[\s\S]*<\/main>/,()=>main));
 }
}
if(require.main===module){const i=process.argv.indexOf('--from');write(i>0?path.resolve(process.argv[i+1]):null);}
module.exports={SUBJECTS,COPY,load,files,sum,build};
