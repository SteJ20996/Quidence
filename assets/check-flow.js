(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceCheckFlow=api;})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
// How every question on the site is checked (review/check-and-answer-flow-20261229.md):
// 1. The first Check saves the answer. If no reason is written, the page asks for one; it never blocks on it.
// 2. From then on a link offers the answer. Choosing it shows the answer at once, while the question is still in mind.
// 3. The second Check goes on, with or without a reason. Once the answer is open, the button says where it goes.
// Pages keep their own records and scoring; the words, the link and the answer box are shared here.
const CHECK='Check',ASK='Want to see the answer?',WHY='Now say why, in a sentence or a calculation.',WRITE='Write what you think first, even one line.';
const VERDICT={correct:'Your answer is right.',revisit:'Not this time.',unsure:'Here is the answer.',mixed:'Part of your answer is right.',open:'Here is the answer.'};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
// next completes "press Check again …": for example "for the next question".
// button: how the page names its button, where that is not Check. blank: the writing is the whole answer, and there is none yet.
function noteText({reason=false,next='for the next question',button=CHECK,blank=false}={}){
 if(blank)return['',WRITE,'Then press '+button+' again '+next+'.'];
 return reason?['Answer and reason saved.','','Press '+button+' again '+next+'.']:['Answer saved.',WHY,'Then press '+button+' again '+next+'.'];
}
function note(options){const [saved,why,then]=noteText(options);return'<p class="q-check-note" id="q-check-note"'+(why?' data-why="missing"':'')+'>'+(saved?saved+' ':'')+(why?'<strong>'+why+'</strong> ':'')+then+'</p>';}
// key: tells the links and boxes apart on a page that shows more than one question.
function link(key=''){return'<button type="button" class="q-answer-link" data-q-answer="'+esc(key)+'">'+ASK+'</button>';}
const boxId=key=>'q-answer'+(key?'-'+key:'');
// lines: [[label, text], …] for the right values; body is trusted HTML from the page that owns the question.
function answer({result='open',title,lines=[],body='',level=3,key=''}={}){
 const id=esc(boxId(key));
 return'<section class="q-answer" id="'+id+'" tabindex="-1" aria-labelledby="'+id+'-title" data-result="'+esc(result)+'"><h'+level+' id="'+id+'-title">'+esc(title||VERDICT[result]||VERDICT.open)+'</h'+level+'>'+lines.map(([label,text])=>'<p class="q-answer-line"><span>'+esc(label)+(/[?:.…]$/.test(label)?'':':')+'</span> <strong>'+esc(text)+'</strong></p>').join('')+body+'</section>';
}
// A right value as a reader would write it: whole and short decimals as they are, a simple ratio as a fraction with its
// decimal, very large or small values as a power of ten, and anything else rounded to five significant figures.
function number(n){
 const sign=n<0?'−':'',x=Math.abs(n),plain=String(x);if(!Number.isFinite(n))return String(n);
 const power=x?Math.floor(Math.log10(x)+1e-12):0;
 if(power>=7&&!(Number.isInteger(x)&&power<9)||power<=-4){const m=Number((x/10**power).toPrecision(4));return sign+m+' × 10'+String(power).replace(/[-\d]/g,c=>c==='-'?'⁻':'⁰¹²³⁴⁵⁶⁷⁸⁹'[c]);}
 if(plain.length<=8)return sign+plain;
 const short=Number(x.toPrecision(5));
 for(let q=2;q<=90;q++){const p=Math.round(x*q);if(Math.abs(p/q-x)<1e-12*Math.max(1,x))return sign+p+'/'+q+' (about '+sign+short+')';}
 return'about '+sign+short;
}
// A right value as the project pages store it: a whole number, a fraction or a long decimal, as text.
function value(text){
 const t=String(text),parts=t.match(/^(-?\d+)\/(\d+)$/);
 if(t.length<=12)return t.replace('-','−');
 return number(parts?Number(parts[1])/Number(parts[2]):Number(t));
}
// asks: false on pages with no place for a reason: the link comes alone, and the button goes on after one Check.
function panel(options={}){return'<div class="q-check-flow">'+(options.shown?options.answer:(options.asks===false?'':note(options))+link(options.key))+'</div>';}
const button=(options={})=>options.shown||options.asks===false?options.nextLabel||'Next question →':CHECK;
// After a page draws itself again: the answer takes the focus when it has just opened; otherwise Check keeps it, and
// reads the note out, so a second press needs no search. opened: true, or the key of the answer.
function settle(host,opened){
 const box=opened&&host.querySelector('#'+boxId(opened===true?'':opened));
 if(box){box.focus?.({preventScroll:true});box.scrollIntoView?.({block:'nearest'});return;}
 const press=host.querySelector('[data-q-check]');if(!press)return;
 press.focus?.({preventScroll:true});host.querySelector('.q-check-flow')?.scrollIntoView?.({block:'nearest'});
}
// Going back, and starting over (review/go-back-and-start-over-20261229.md). Every practice shows its questions as a row
// of numbers: the ones already done open again with the answer that was saved. Starting over always asks first, and says
// what is cleared and what is kept. Pages decide what a question is and what clearing means; the controls are the same.
const BACK='← Previous question',REPORT='Back to my report →',OVER='Clear and start over';
const small=(attribute,text,extra='')=>'<button type="button" class="q-trail-button" '+attribute+extra+'>'+text+'</button>';
// items: one for each question, {done, open, label}. at: the one on the screen. what: how one of them is called.
// back: the words on the way back, or false where there is nothing before this question. report: true once a report has
// been reached, so that a look at an earlier question leads back to it. over: false where it cannot be cleared.
function trail({items=[],at=0,what='Question',name='Questions in this practice',back=at>0?BACK:false,report=false,over=OVER}={}){
 const row=items.map((x,i)=>'<li>'+small('data-q-go="'+i+'"',(i+1)+(x.done?'<span aria-hidden="true"> ✓</span>':''),' aria-label="'+esc(x.label||what+' '+(i+1))+(x.done?', done':'')+'"'+(i===at?' aria-current="step"':'')+(x.open||i===at?'':' disabled'))+'</li>').join('');
 return back||row||report||over?'<div class="q-trail">'+(back?small('data-q-back',esc(back)):'')+(row?'<nav aria-label="'+esc(name)+'"><ol>'+row+'</ol></nav>':'')+(report?small('data-q-report',REPORT):'')+(over?small('data-q-over',esc(over)):'')+'</div>':'';
}
// clears and keeps: one sentence each. go runs only after the learner says so.
function startOver({title='Clear your answers and start over?',clears='',keeps='',yes=OVER,no='Keep my answers'}={},go){
 const page=globalThis.document,box=page.createElement('dialog'),opener=page.activeElement;
 box.className='q-over';box.setAttribute('aria-labelledby','q-over-title');
 box.innerHTML='<h2 id="q-over-title">'+esc(title)+'</h2>'+[clears,keeps].filter(Boolean).map(p=>'<p>'+esc(p)+'</p>').join('')+'<div class="q-over-actions">'+small('data-q-keep',esc(no))+small('data-q-clear',esc(yes))+'</div>';
 box.addEventListener('close',()=>box.remove());page.body.appendChild(box);
 box.querySelector('[data-q-keep]').onclick=()=>{box.close();opener?.focus?.();};
 box.querySelector('[data-q-clear]').onclick=()=>{box.close();go();};
 box.showModal();
}
return{CHECK,ASK,WHY,WRITE,VERDICT,BACK,REPORT,OVER,noteText,note,link,answer,number,value,panel,button,settle,trail,startOver};
});
