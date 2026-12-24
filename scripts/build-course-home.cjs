'use strict';
const fs=require('node:fs'),path=require('node:path'),{GROUPS,COURSES,CROSS}=require('../assets/course-catalog.js');
const root=path.join(__dirname,'..'),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function card(id,c){
 const challenge=c.challenge?`<a class="challenge-link" href="${c.challenge}">Test your understanding · ${c.challengeCount} ${id==='ac01'?'questions':'problems'} →</a>`:'';
 const foundation=c.foundation&&c.foundation!==c.challenge?`<a class="foundation-link" href="${c.foundation}">${esc(c.foundationCardLabel||'Check foundations · 15 questions →')}</a>`:'';
 // A missing activity gets a short note in its place, so Classic's aligned card rows have no unexplained gaps.
 // Several missing activities share one list; "later" lists only those after the check rows.
 const missing=[c.projectOnly&&!c.lessonCount&&'Lessons',!c.foundation&&'Foundation check',!c.challenge&&'Understanding check',c.group==='school'&&!c.project&&!c.projectOnly&&'Field projects',!c.intuition&&'Intuition Lab activity'].filter(Boolean);
 const unavailable=missing.length>1?[c.challenge?'later':c.project?'checks':'course','<strong>Not available yet</strong><ul>'+missing.map(name=>'<li>'+name+'</li>').join('')+'</ul>']:missing.length?[{Lessons:'lessons','Foundation check':'foundation','Understanding check':'check','Field projects':'later','Intuition Lab activity':'intuition'}[missing[0]],missing[0]+': not available yet']:null;
 const project=c.project&&(!c.projectOnly||c.lessonCount)?`<a class="project-link" href="${c.project}">${c.projectLabel?esc(c.projectLabel):c.projectCount===2?'Explore two field projects →':'Explore '+c.projectCount+' proof projects →'}</a>`:'';
 return`<article class="subject-card ${c.group==='school'?'school':({af01:'precalculus',ad01:'calculus',ae01:'statistics',ab01:'linear',ac01:'game','physics-1':'physics','physics-2':'physics','integrated-science':'physics',quantitative:'statistics',algorithms:'algorithms','contest-problems':'contest'}[id]||'')}" data-subject="${id}" data-course-state="${c.planned?'planned':'available'}"><div class="card-top"><span class="topic-label">${esc(c.title.toUpperCase())}</span><span class="version">${c.planned?'Planned':esc(c.kindLabel||(c.projectOnly?(c.lessonCount?'Lessons and guided projects':'Guided projects'):'Introductory activities'))}</span></div><img class="subject-picture" src="assets/illustrations/${c.illustration}.svg" alt="${esc(c.title)} illustration" width="320" height="164"><h3>${esc(c.title)}</h3>${c.badge?`<span class="course-bridge-label">${esc(c.badge)}</span>`:''}<p>${esc(c.description)}</p><a class="subject-link" href="${c.course}">${c.planned?'View course outline':c.projectOnly&&!c.lessonCount?'Explore coordinate projects':'Start '+esc(c.title)} <span aria-hidden="true">→</span></a>${foundation||challenge}<details class="card-more" open><summary>More activities &amp; scope</summary>${foundation?challenge:''}${project}${c.intuition?`<a class="intuition-link" data-no-translate href="${c.intuition}">Test your intuition${c.intuitionQuestions?' · '+c.intuitionQuestions.length+' questions':''} →</a>`:''}${unavailable?`<div class="availability-note" data-unavailable="${unavailable[0]}">${unavailable[1]}</div>`:''}<p class="scope-note">${esc(c.scope)}</p></details></article>`;
}
// A cross-disciplinary card names the courses it draws on instead of listing a course's activities.
function crossCard(id,p){
 return`<article class="subject-card cross" data-subject="${id}" data-category="cross" data-course-state="available"><div class="card-top"><span class="topic-label">CROSS-DISCIPLINARY</span><span class="version">${esc('Guided project · '+p.stepCount+' steps')}</span></div><img class="subject-picture" src="assets/illustrations/${p.illustration}.svg" alt="${esc(p.title)} illustration" width="320" height="164"><h3>${esc(p.title)}</h3><span class="course-bridge-label">${esc(p.subjects.map(s=>COURSES[s].title).join(' · '))}</span><p>${esc(p.description)}</p><a class="subject-link" href="${p.course}">Start the project <span aria-hidden="true">→</span></a><details class="card-more" open><summary>More activities &amp; scope</summary>${p.related?`<a class="cross-related" href="${p.related}">Related Intuition Lab activity →</a>`:''}<p class="scope-note">${esc(p.scope)}</p></details></article>`;
}
const LEVELS=[
 {id:'middle',title:'Middle School',courses:['pre-algebra','integrated-science']},
 {id:'high',title:'High School',courses:['algebra-1','geometry','algebra-2','basic-logic','af01','coordinate-geometry','physics-1','physics-2']},
 {id:'college',title:'College Level',courses:['ad01','ae01','probability','quantitative','ab01','number-theory','discrete-math','ac01']}
];
function replaceRegion(html,name,content){
 const start='<!-- '+name+'_START -->',end='<!-- '+name+'_END -->';
 const a=html.indexOf(start),b=html.indexOf(end);
 if(a<0||b<a)throw Error('Homepage region is missing: '+name);
 return html.slice(0,a+start.length)+'\n'+content+'\n'+html.slice(b);
}
const handouts=require('./build-handouts.cjs');
const handoutLinks=handouts.SUBJECTS.map(id=>{const S=handouts.load(id);return `<a class="q-link-button handouts-link" href="handouts/${S.folder}/">${S.subject} · ${S.handouts.length} handouts <span aria-hidden="true">→</span></a>`;}).join('');
function build(){
 const file=path.join(root,'index.html');let html=fs.readFileSync(file,'utf8');
 const choices=GROUPS.map(group=>`<div class="learning-course-group"><p class="choice-group-label">${esc(group.title)}</p><div class="learning-subject-buttons" role="group" aria-label="${esc(group.title)}">${Object.entries(COURSES).filter(([,course])=>course.group===group.id&&!course.planned).map(([id,course])=>`<button type="button" data-learning-subject="${id}" aria-pressed="${id==='pre-algebra'}"${id.startsWith('physics-')?' data-compact-physics data-no-translate':''}>${esc(course.title)}</button>`).join('')}</div></div>`).join('');
 html=replaceRegion(html,'SUBJECT_CHOICES',choices);
 html=replaceRegion(html,'REQUEST_SUBJECTS',Object.entries(COURSES).map(([id,c])=>`<option value="${id}">${esc(c.title)}</option>`).join(''));
 const cards=LEVELS.map(level=>`<section class="catalogue-group" aria-labelledby="${level.id}-heading"><div class="group-heading"><h2 id="${level.id}-heading">${esc(level.title)}</h2></div><div class="subject-grid">${level.courses.map(id=>card(id,COURSES[id])).join('\n')}</div></section>`).join('\n')
  // Computer Science and Contest Preparation each span several levels, so Classic gives each its own section instead of one level.
  +GROUPS.filter(group=>['cs','contest'].includes(group.id)).map(group=>`\n<section class="catalogue-group ${group.id}-group" aria-labelledby="${group.id}-heading"><div class="group-heading"><h2 id="${group.id}-heading">${esc(group.title)}</h2><p>${esc(group.description)}</p></div><div class="subject-grid">${Object.entries(COURSES).filter(([,c])=>c.group===group.id).map(([id,c])=>card(id,c)).join('\n')}</div></section>`).join('')
  +`\n<section class="catalogue-group cross-group" aria-labelledby="cross-heading"><div class="group-heading"><h2 id="cross-heading">${esc(CROSS.title)}</h2><p>${esc(CROSS.description)}</p></div><div class="subject-grid">${Object.entries(CROSS.projects).map(([id,p])=>crossCard(id,p)).join('\n')}</div></section>`;
 html=replaceRegion(html,'COURSE_CARDS',cards+'<p class="catalogue-handouts"><span>Free PDF handouts and practice exams</span>'+handoutLinks+'</p><p class="catalogue-scope">Fifteen mathematics courses, three science courses, one computer science course and one contest preparation course · 94 diagnostic problems, 22 field projects, two Coordinate Geometry projects, 11 Number Theory, 10 Discrete Mathematics and 10 Probability proof projects, two Game Theory projects and one case study, four cross-disciplinary projects, 16 step-by-step algorithms, 24 integrated science lessons, 12 quantitative reasoning lessons with quick rounds, 48 contest problems with six timed sets, and separate 15-question foundation checks in eighteen tracks. Coordinate Geometry, Number Theory, Discrete Mathematics, Probability and the cross-disciplinary projects keep separate project notebooks, and Algorithms and Contest Problem Solving keep their own records; explanations and proofs remain pending review.</p><p class="closing-note">You can start with any course. This choice does not assign you a level.</p>');
 fs.writeFileSync(file,html);
}
function buildVersioned(){build();require('./build-seo.cjs').buildSEO();require('./version-activity-assets.cjs').versionActivities();require('./build-seo.cjs').buildSEO();}
if(require.main===module)buildVersioned();module.exports={build:buildVersioned,card,crossCard};
