(function(root){
'use strict';
// The box where a course code is entered. It is shown only by the samples that the server sends to a browser without
// the code (scripts/build-course-samples.cjs); the full course never calls it.
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const LOCK='<svg class="course-lock" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" focusable="false"><rect x="2.5" y="7" width="11" height="7.5" rx="1.6" fill="currentColor"/><path d="M5 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
function form(id,open='Open the course',label='Course code'){return`<form class="course-code-form" data-course-code novalidate><label for="${esc(id)}-input">${esc(label)}</label><div class="course-code-row"><input id="${esc(id)}-input" name="code" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="60" aria-describedby="${esc(id)}-status"><button type="submit" class="btn primary">${esc(open)}</button></div><p id="${esc(id)}-status" class="course-code-status" role="status"></p></form>`;}
// {id, title, text, items, open, note, level}
function card(o){const h='h'+(o.level||2);return`<section class="card course-code" id="${esc(o.id)}" aria-labelledby="${esc(o.id)}-title"><p class="eyebrow">${LOCK} COURSE CODE</p><${h} id="${esc(o.id)}-title">${esc(o.title)}</${h}><p>${esc(o.text)}</p>${o.items?`<ul class="course-code-items">${o.items.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}${form(o.id,o.open)}<p class="tiny">${esc(o.note||'You enter the code once in each browser. It also opens what is added later. No name or email address is needed.')}</p></section>`;}
const SAY={code:'That code did not open anything. Check each letter and number, then try again.',empty:'Type the code first.',setup:'Codes cannot be checked right now. Please try again later.',net:'The code could not be checked. Check your connection and try again. Your saved work is not affected.'};
async function send(el){
 const input=el.querySelector('[name="code"]'),button=el.querySelector('button'),status=el.querySelector('[role="status"]');
 const say=(text,bad)=>{status.textContent=text;input.toggleAttribute('aria-invalid',!!bad);if(bad){input.setAttribute('aria-invalid','true');input.focus();}};
 if(!input.value.trim()){say(SAY.empty,true);return;}
 button.disabled=true;say('Checking the code…');
 try{
  const r=await fetch('/api/course-code',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({code:input.value})});
  const body=await r.json().catch(()=>({}));
  if(r.ok&&body.course){
   // A code for another course works too: it opens that course, and the learner is sent there.
   const there=new URL(body.href,location.origin);
   if(el.closest('[data-course-code-for]')?.dataset.courseCodeFor===body.course||location.pathname===there.pathname){say('The code is right. Opening…');location.reload();return;}
   status.textContent='This code opens '+body.title+'. ';const a=document.createElement('a');a.href=there.pathname;a.textContent='Go to '+body.title+' →';status.append(a);button.disabled=false;return;
  }
  say(r.status===403?SAY.code:SAY.setup,r.status===403);
 }catch{say(SAY.net);}
 button.disabled=false;
}
if(root.document)document.addEventListener('submit',e=>{const el=e.target.closest?.('[data-course-code]');if(el){e.preventDefault();e.stopImmediatePropagation();send(el);}},true);
const api={card,form,LOCK,focus(id){const el=document.getElementById(id);el?.scrollIntoView({block:'center',behavior:'instant'});el?.querySelector('input')?.focus({preventScroll:true});}};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceCourseCode=api;
})(typeof window==='undefined'?globalThis:window);
