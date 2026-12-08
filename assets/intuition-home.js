(function(){'use strict';
const home=document.getElementById('quidence-home'),host=document.getElementById('intuition-view');if(!home||!host)return;
const D=window.IntuitionData,ids={multiply:'pre-algebra',plans:'algebra-1',perimeter:'geometry',views:'geometry',fair:'coordinate-geometry',square:'algebra-2',cards:'basic-logic',waves:'af01',sphere:'ad01',groups:'ae01',tosses:'probability',halves:'algorithms',transforms:'ab01',primes:'number-theory',regions:'discrete-math',choices:'ac01',apex:'physics-1',circuit:'physics-2',melt:'integrated-science',patterns:'quantitative'};
const copy={
 en:{name:'Intuition Lab',eyebrow:'PREDICT · EXPLORE · CHECK · REVISIT',title:'Does your intuition hold up?',lead:'Start with a hunch. Give it a fair test.',note:'Your first guess is not scored. Use a model, a calculation or a proof to decide what holds—and when.',groups:['All subjects','School Mathematics','Further Mathematics','Science','Computer Science'],filterLabel:'Filter explorations',random:'Pick a question for me',start:'Make a prediction',resume:'Continue exploring',time:'5–10 min',reason:'A good reason matters more than a lucky guess.',guide:'How an investigation works',kicker:'Field notes',noteTitle:'A note',records:'Your learning records stay in this browser.',
  steps:[['Predict','Choose an answer and give your reason. It is not scored.'],['Explore','Change the model and note what you see.'],['Check','Use the idea on a new value.'],['Revisit','Decide whether your first reason still holds.']],
  notes:{school:'Familiar rules worth a second look.',further:'Claims to test with models, data and proofs.',science:'Predictions about motion, circuits and heat.',cs:'How the work grows when the input grows.'}}};
const GROUPS=['school','further','science','cs'];
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));let filter='all';
function locale(){return 'en';}
// Each appearance draws its own composition; an unknown value falls back to the default appearance.
function appearance(){const value=document.documentElement.dataset.uiTheme;return ['classic','paper','atlas','studio'].includes(value)?value:'studio';}
function saved(){try{return JSON.parse(window.QuidenceStorage.getItem('quidence_intuition_v1')||'{}').activities||{};}catch{return {};}}
function started(record){return Boolean((Array.isArray(record?.attempts)?record.attempts.at(-1):null)?.original);}
function picture(d,lang,theme){
 // Geometry has two questions; the second has its own drawing, so the two cards do not repeat one picture.
 const subject=ids[d.id],art=d.id==='views'?'geometry-views':subject;
 if(theme==='paper'&&window.QuidencePaperArt)return window.QuidencePaperArt.icon(art);
 if(theme==='atlas'&&window.QuidenceAtlasArt)return window.QuidenceAtlasArt.icon(art,'qi-atlas');
 const course=window.QuidenceCourseCatalog.COURSES[subject],special=['sphere','groups','transforms','views'].includes(d.id);
 return `<img src="assets/${special?'intuition-'+d.id+'.svg':'illustrations/'+course.illustration+'.svg'}" alt="" width="320" height="164" loading="lazy">`;
}
function card(d,lang,c,theme,progress){
 // Classic and Atlas put the cards under a heading for each group, so a card's title is an h3 there; Paper and Studio
 // show one grid under the page's h1, so it is an h2.
 const h=theme==='classic'||theme==='atlas'?'h3':'h2';
 const subject=window.QuidenceCourseCatalog.COURSES[ids[d.id]].title,arrow={classic:'→',atlas:'›'}[theme]||'↗';
 return `<a class="qi-card" href="intuition/#${d.id}" data-intuition-activity="${d.id}" data-intuition-subject="${ids[d.id]}"><span class="qi-card-art" aria-hidden="true">${picture(d,lang,theme)}</span><span class="qi-card-copy"><span class="qi-eyebrow">${e(subject)}</span><${h}>${e(d.title[lang])}</${h}><span class="qi-card-meta">${c.time} · ${c.reason}</span><span class="qi-card-action">${started(progress[d.id])?c.resume:c.start} <i aria-hidden="true">${arrow}</i></span></span></a>`;
}
function filters(c,theme,shown){
 // Paper Explorer reuses the category drawings already placed in its subject tabs.
 const drawing=group=>home.querySelector('#subject-categories [data-category="'+group+'"] .q-paper-category-icon svg')?.outerHTML;
 const icon=group=>theme==='paper'&&group!=='all'&&drawing(group)?'<span class="qi-filter-icon" aria-hidden="true">'+drawing(group)+'</span>':'';
 return `<div class="qi-filters" role="group" aria-label="${c.filterLabel}">${['all',...GROUPS].map((g,i)=>`<button type="button" data-intuition-filter="${g}" aria-pressed="${filter===g}">${icon(g)}<span>${c.groups[i]}</span></button>`).join('')}</div><p class="qi-count">${count(shown,filter!=='all')}</p>`;
}
// Geometry has two questions, so subjects and questions are counted apart.
function count(items,shown){const subjects=new Set(items.map(d=>d.subject)).size,questions=items.length;return (subjects===1?'1 subject':subjects+' subjects')+(shown?' shown':'')+' · '+(questions===1?'1 question':questions+' questions')+' worth investigating';}
function grouped(items,render,c){
 return GROUPS.filter(g=>items.some(d=>d.group===g)).map(g=>`<section class="qi-group" data-intuition-group="${g}" aria-labelledby="qi-group-${g}"><div class="qi-group-heading"><h2 id="qi-group-${g}">${c.groups[GROUPS.indexOf(g)+1]}</h2><p>${c.notes[g]}</p></div><div class="qi-grid">${items.filter(d=>d.group===g).map(render).join('')}</div></section>`).join('');
}
function intro(c,art=''){return `<header class="qi-intro"><div class="qi-intro-copy"><p class="qi-eyebrow">${c.eyebrow}</p><h1 id="intuition-title">${c.title}</h1><p class="qi-lead">${c.lead}</p><p class="qi-note">${c.note}</p></div>${art}</header>`;}
function steps(c){return `<ol class="qi-steps">${c.steps.map(([title,text],i)=>`<li><span class="qi-step-number" aria-hidden="true">${i+1}</span><span class="qi-step-copy"><strong>${title}</strong> <span>${text}</span></span></li>`).join('')}</ol>`;}
function guide(c,lang,random,theme){
 const button=`<a class="qi-random" href="intuition/#${random.id}">${c.random} <span aria-hidden="true">${theme==='paper'?'↗':'→'}</span></a>`;
 if(theme==='classic')return `<aside class="qi-guide" aria-labelledby="qi-guide-title"><h2 id="qi-guide-title">${c.guide}</h2>${steps(c)}${button}</aside>`;
 if(theme==='paper')return `<aside class="qi-guide" aria-labelledby="qi-guide-title"><div class="qi-shelf" aria-hidden="true"></div><div class="qi-guide-card"><div class="qi-guide-body"><h2 id="qi-guide-title">${c.guide}</h2>${steps(c)}${button}</div></div><a class="qi-records" href="records/">${c.records}</a></aside>`;
 const book='<svg viewBox="0 0 44 40" aria-hidden="true" fill="none" stroke="currentColor"><path d="M22 7Q12 0 3 5v28q11-5 19 2 8-7 19-2V5Q32 0 22 7v28M7 10q7-3 11 1m-11 5q7-3 11 1m-11 5q7-3 11 1m8-11q5-4 11-1m-11 7q5-4 11-1m-11 7q5-4 11-1"/></svg>';
 return `<aside class="qi-guide" aria-labelledby="qi-guide-title"><div class="qi-guide-card"><div class="qi-guide-body"><p class="qi-kicker">${window.QuidenceAtlasArt?.compass()||''}<span>${c.kicker}</span></p><h2 id="qi-guide-title">${c.guide}</h2>${steps(c)}${button}</div><a class="qi-records" href="records/">${book}<span><span class="qi-records-title">${c.noteTitle}</span>${c.records}</span></a><div class="qi-books" aria-hidden="true"></div></div></aside>`;
}
function render(){
 const lang=locale(),c=copy[lang],theme=appearance(),progress=saved();
 home.querySelector('[data-home-view="intuition"]').textContent=c.name;
 // A course with several questions (Geometry) keeps its built link to the lab's list, which says how many.
 for(const subjectCard of home.querySelectorAll('.subject-card')){const a=subjectCard.querySelector('.intuition-link'),course=window.QuidenceCourseCatalog.COURSES[subjectCard.dataset.subject];if(a&&course?.intuition&&!course.intuitionQuestions){a.textContent='Test your intuition →';a.href=course.intuition;}}
 // Classic shows every group in its own section, so it has no filter.
 if(theme==='classic')filter='all';
 const random=D[Math.floor(Math.random()*D.length)],items=D.filter(d=>filter==='all'||d.group===filter),cardFor=d=>card(d,lang,c,theme,progress);
 host.dataset.qiTheme=theme;
 if(theme==='classic')host.innerHTML=intro(c)+guide(c,lang,random,theme)+`<div class="qi-main">${grouped(items,cardFor,c)}</div>`;
 else if(theme==='paper')host.innerHTML=`<div class="qi-layout">${intro(c)}<div class="qi-main">${filters(c,theme,items)}<div class="qi-grid">${items.map(cardFor).join('')}</div></div>${guide(c,lang,random,theme)}</div>`;
 else if(theme==='atlas')host.innerHTML=`<div class="qi-layout">${intro(c,'<div class="qi-intro-art" aria-hidden="true"></div>')}<div class="qi-main">${filters(c,theme,items)}${grouped(items,cardFor,c)}</div>${guide(c,lang,random,theme)}</div>`;
 else host.innerHTML=intro(c,`<a class="qi-random" href="intuition/#${random.id}">${c.random} ↗</a><div class="qi-intro-art" aria-hidden="true">${window.QuidenceStudioArt?.shapes()||''}</div>`)+filters(c,theme,items)+`<div class="qi-grid">${items.map(cardFor).join('')}</div>`;
 host.querySelectorAll('[data-intuition-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.intuitionFilter;render();host.querySelector('[data-intuition-filter="'+filter+'"]')?.focus();}));
}
render();document.addEventListener('quidence:theme',render);document.addEventListener('quidence:home-view',event=>{if(event.detail.view==='intuition')render();});window.addEventListener('pageshow',()=>{if(home.dataset.homeView==='intuition')render();});
})();
