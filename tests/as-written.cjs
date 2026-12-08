'use strict';
// Text that a learner or a reviewer typed is shown as written. The fraction renderer (assets/fractions.js) leaves an
// element alone when it is, or sits inside, one listed in its SKIP selector. A learner's work is marked with the
// student-work class (the reports also use f-quote and f-answer-text) and a reviewer's note with data-no-frac.
// shownAsWritten finds every place a saved text appears in a page's markup and checks that each one sits directly in such
// an element. A form field's own value is not shown as text: inside a tag it is skipped, and a textarea is in SKIP.
const assert=require('node:assert/strict');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AS_WRITTEN=/^<(?:textarea|pre)\b|^<[a-z]+\b[^>]*\sclass="(?:[^"]*\s)?(?:student-work|f-quote|f-answer-text)(?:\s[^"]*)?"|^<[a-z]+\b[^>]*\sdata-no-frac(?:[\s=>]|$)/;
function shownAsWritten(html,text,label){
 const t=esc(text);let shown=0;
 for(let i=html.indexOf(t);i>=0;i=html.indexOf(t,i+1)){
  const close=html.lastIndexOf('>',i);if(html.lastIndexOf('<',i)>close)continue;
  const tag=html.slice(html.lastIndexOf('<',close),close+1);
  assert.match(tag,AS_WRITTEN,label+' would be redrawn by the fraction renderer: it sits in '+tag);shown++;
 }
 assert.ok(shown,label+' is not shown');
 return shown;
}
module.exports={shownAsWritten};
