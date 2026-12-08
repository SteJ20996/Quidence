(function(root,factory){const api=factory(root);if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceFractions=api;})(typeof window==='undefined'?globalThis:window,root=>{
'use strict';
// Draws written fractions such as 2/3, n/2, σ/√n and (n + 1)/(n + 2) stacked, and square roots such as √2 and
// √(6² + 8²) with a bar over what they cover, on screen only.
// Text, translations, answers, records and exports keep the written form; it stays in the page
// as visually hidden text, so copying, searching and screen readers still get “2/3” and “√(6² + 8²)”.
// Units such as km/h and m/s², words such as and/or, dates, paths and counters keep the slash.
// A question can name the letters that stand for its quantities (see names()); a named quantity whose subscript is
// written as plain letters or digits, such as Req or v0, is drawn with its subscript.

const SUP='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ⁿⁱᵃᵇᶜᵈᵉᶠᵍʰʲᵏˡᵐᵒᵖʳˢᵗᵘᵛʷˣʸᶻ',SUB='₀₁₂₃₄₅₆₇₈₉ₙₖᵢⱼₘₓ',GREEK='αβγδεζηθικλμνξπρστυφχψωΓΔΘΛΞΦΨΩ';// Σ and Π are sum and product signs, not letters.
const OPEN={'(':')','[':']'},CLOSE={')':'(',']':'['};
const isDigit=c=>c>='0'&&c<='9',isLatin=c=>/^[A-Za-z]$/.test(c||''),isGreek=c=>!!c&&GREEK.includes(c);
// Marks that belong to the letter or number before them, including combining accents such as the bar in x̄.
const isMark=c=>!!c&&(SUP.includes(c)||SUB.includes(c)||c==='!'||c==='′'||(c>='\u0300'&&c<='\u036f'));
// letters names what stands for a quantity in a question: a space-separated list such as 'V R N Req R1', or true for
// every letter. A one-letter name makes that letter a quantity, and one quantity over another is a fraction (V/R);
// any other letter over a letter is read as a unit (N/m) and keeps its slash. A longer name is a quantity whose
// subscript is written after its first letter, as plain letters or digits (Req is R with the subscript eq, v0 is v
// with 0) or after an underscore (R_eq). It counts as one quantity in a fraction (V/Req) and is drawn with its
// subscript. Two or three named letters side by side are a product (kQ).
const ALL={all:true,one:new Set(),sym:[]},NONE={all:false,one:new Set(),sym:[]},NAMED=new Map();
function names(letters){
 if(letters===true)return ALL;if(typeof letters!=='string'||!letters.trim())return NONE;
 let n=NAMED.get(letters);if(n)return n;const list=letters.trim().split(/\s+/);
 n={all:false,one:new Set(list.filter(x=>x.length===1)),sym:list.filter(x=>/^[A-Za-zα-ωΑ-Ω]_?[A-Za-z0-9]+$/.test(x)).sort((a,b)=>b.length-a.length)};
 NAMED.set(letters,n);return n;
}
// The named quantity with a written subscript that starts at s[i] as a whole token, if any. A number before it is a
// factor (2ωf). Named quantities written side by side are a product and each is one (A1v1 = A2v2); after says that one
// ends right before s[i].
function symbolAt(s,i,nm,after=false){
 if(!nm.sym.length||!after&&i>0&&(isLatin(s[i-1])||isGreek(s[i-1])||s[i-1]==='_'))return null;
 for(const x of nm.sym){
  if(!s.startsWith(x,i))continue;const c=s[i+x.length];
  if(!isLatin(c)&&!isGreek(c)&&!isDigit(c)&&c!=='_'||symbolAt(s,i+x.length,nm,true))return x;
 }
 return null;
}
// Function names that may stand before a bracket: C(n, k), P(A), E(X), Var(X), SD(x̄), log(x), sin(x).
const FUNCTIONS=new Set(['C','P','E','Var','SD','DE','sd','f','g','h','log','ln','sin','cos','tan','sqrt','max','min','gcd','lcm','mcd','mcm','R','T','M','S','D','N','F','G']);

// An operand made of one token: a number, or one letter (Latin or Greek) with optional number in front,
// marks after it (superscripts, subscripts, !, ′) and an optional root sign before it.
function tokenRight(s,i,nm=NONE){
 let j=i,root=false;if(OPEN[s[j]])return group(s,j,false);if(s[j]==='√'){root=true;j++;if(OPEN[s[j]])return group(s,j,root);}
 const start=j;let digits=0;while(isDigit(s[j])||(s[j]==='.'&&isDigit(s[j+1])&&digits)){digits++;j++;}
 // A named quantity with a written subscript (Req, v0) is one operand.
 const sym=!digits&&symbolAt(s,j,nm);
 if(sym){j+=sym.length;while(isMark(s[j]))j++;if(isLatin(s[j])||isDigit(s[j]))return null;const text=s.slice(i,j);return{start:i,end:j,text,show:text,math:root,named:true};}
 let letters=0,greek=0,inner=0;while(isLatin(s[j])||isGreek(s[j])||(letters&&isMark(s[j])&&(isLatin(s[j+1])||isGreek(s[j+1])))){if(isGreek(s[j]))greek++;if(isMark(s[j]))inner++;else letters++;j++;}
 // A function name may carry a subscript before its bracket: log₁₀(10/9).
 if(letters>1&&!digits&&FUNCTIONS.has(s.slice(start,j))){let k=j;while(SUB.includes(s[k]||'x'))k++;if(OPEN[s[k]])return call(s,start,k,root);}
 // Two or more letters form a product rather than a word when a Greek letter or a mark shows it (nσ², mv₀², mv²),
 // and two lowercase letters do too unless they are a unit (bh, ab, but not km or kg).
 const pair=letters===2&&!digits&&/^[a-z]{2}$/.test(s.slice(start,j))&&!UNITS.has(s.slice(start,j));
 // A number before two or three lowercase letters is a product too (2ab, 4nk), unless the letters are a unit (3km),
 // an ordinal (2nd) or a time or size (10am, 12px).
 const word=s.slice(start+digits,j),coefficient=digits>0&&!greek&&!inner&&/^[a-z]{2,3}$/.test(word)&&!UNITS.has(word)&&!NOT_FACTORS.has(word);
 // Two or three letters that are each named as a quantity are a product (kQ).
 if(letters>1&&letters<=3&&!digits&&!inner&&[...word].every(c=>nm.one.has(c))){while(isMark(s[j]))j++;if(isLatin(s[j])||isDigit(s[j]))return null;const text=s.slice(i,j);return{start:i,end:j,text,show:text,math:root,named:true};}
 if(letters>1&&(greek||inner||isMark(s[j])||pair||coefficient)&&letters<=3){let marks=0;while(isMark(s[j])){marks++;j++;}if(isLatin(s[j])||isDigit(s[j]))return null;const text=s.slice(i,j);if(!greek&&!inner&&UNITS.has(text.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+$/,'')))return null;return{start:i,end:j,text,show:text,math:true};}
 if(letters>1&&!digits){// A word: only a known function directly followed by a bracket counts.
  const name=s.slice(start,j);if(FUNCTIONS.has(name)&&s[j]==='(')return call(s,start,j,root);return null;}
 if(letters===1&&s[j]==='('&&!digits&&FUNCTIONS.has(s[j-1]))return call(s,start,j,root);
 if(!digits&&!letters)return null;if(letters>1)return null;
 let marks=0,strong=false;while(isMark(s[j])){if(!SUP.includes(s[j]))strong=true;marks++;j++;}
 if(isLatin(s[j])||isDigit(s[j])||(s[j]==='.'&&isDigit(s[j+1])))return null;
 // A lone letter counts as mathematics when it is Greek or carries a subscript, a factorial or an accent (x̄);
 // a superscript alone does not, because units are written that way (m/s²).
 const text=s.slice(i,j);return{start:i,end:j,text,show:text,math:root||digits>0||letters===1&&(isGreek(s[j-1-marks])||strong),named:!digits&&letters===1&&(nm.all||nm.one.has(s[start]))};
}
function group(s,open,root){// A bracketed group from s[open] = '(' or '['; returns its end after closing marks.
 const close=OPEN[s[open]];let depth=0,j=open;for(;j<s.length;j++){if(s[j]===s[open])depth++;else if(s[j]===close){depth--;if(!depth)break;}}
 if(depth||j>=s.length)return null;j++;let marks=0;while(isMark(s[j])){marks++;j++;}
 const start=root?open-1:open,inner=s.slice(open+1,j-1-marks);
 // A bracket of units joined by a dot, as in J/(kg·K), is a unit.
 // Outer brackets are dropped when stacked, except around a pair such as (1, 1).
 return{start,end:j,text:s.slice(start,j),show:!root&&!marks&&!inner.includes(',')?inner:s.slice(start,j),math:true,group:true,unit:/^[A-Za-zΩμ]+(?:[·⋅][A-Za-zΩμ]+)+$/.test(inner)};
}
function call(s,start,open,root){const g=group(s,open,false);if(!g)return null;const b=root?start-1:start;return{start:b,end:g.end,text:s.slice(b,g.end),show:s.slice(b,g.end),math:true,group:true};}
// The same operand read leftwards from the character before the slash at s[i].
function tokenLeft(s,i,nm=NONE){
 let j=i;while(j>=0&&isMark(s[j]))j--;
 if(s[j]==='|'){// An absolute value |ΔΦ| before the slash, with a number or one letter in front of it as a factor (k|Q|, A|ΔB|).
  const k=s.lastIndexOf('|',j-1);if(k<0||j-k<2)return null;let b=k;
  if(isLatin(s[b-1])||isGreek(s[b-1]))b--;else while(isDigit(s[b-1])||s[b-1]==='.'&&isDigit(s[b-2]))b--;
  // A word or mark right before it, or a decimal point before the factor (2k|Q|, .5|v|), leaves the whole as written.
  if(b>0&&(/[\w/]/.test(s[b-1])||isGreek(s[b-1])||isMark(s[b-1])||b<k&&s[b-1]==='.'))return null;
  return{start:b,end:i+1,text:s.slice(b,i+1),show:s.slice(b,i+1),math:true,group:true};
 }
 if(CLOSE[s[j]]){// A bracket, possibly a function call or a coefficient: 4(n + 1), n(n + 1), C(n, k), E[X].
  const open=CLOSE[s[j]];let depth=0,k=j;for(;k>=0;k--){if(s[k]===s[j])depth++;else if(s[k]===open){depth--;if(!depth)break;}}
  if(k<0)return null;let b=k;while(b>0&&(isLatin(s[b-1])||isGreek(s[b-1])||isDigit(s[b-1])||s[b-1]==='.'||SUB.includes(s[b-1])))b--;
  const head=s.slice(b,k),name=head.replace(/[₀-₉]+$/,'');
  if(head&&!(/^\d+(?:\.\d+)?$/.test(head)||FUNCTIONS.has(name)||/^[A-Za-zα-ωΑ-Ω]$/.test(head)))return null;
  if(b>0&&(s[b-1]==='√'))b--;
  // Factors written side by side belong to the numerator: P(+ | S)P(S).
  let product=false;while(b>0&&CLOSE[s[b-1]]){const prev=tokenLeft(s,b-1,nm);if(!prev)return null;b=prev.start;product=true;}
  if(b>0&&/[\w/]/.test(s[b-1]))return null;
  const marks=i-j,inner=s.slice(k+1,j);
  return{start:b,end:i+1,text:s.slice(b,i+1),show:!head&&!product&&s[b]!=='√'&&!marks&&!inner.includes(',')?inner:s.slice(b,i+1),math:true,group:true,unit:!head&&!product&&/^[A-Za-zΩμ]+(?:[·⋅][A-Za-zΩμ]+)+$/.test(inner)};
 }
 let b=j;while(b>=0&&(isDigit(s[b])||s[b]==='.'||isLatin(s[b])||isGreek(s[b])||s[b]==='_'&&b>0&&isLatin(s[b-1])))b--;b++;
 if(b>j)return null;if(b>0&&s[b-1]==='√')b--;
 if(b>0&&(/[\w/.√]/.test(s[b-1])||isMark(s[b-1])))return null;
 const t=tokenRight(s,b,nm);if(!t||t.end!==i+1)return null;return t;
}
// Unit symbols written with two or three letters; with a superscript they stay units (cm²/s).
const UNITS=new Set(['km','kg','cm','mm','ms','Wh','kW','kWh','mL','Hz','Pa','min','mol','lb','ft','mi','yd','oz','in','hr']);
// Letters after a number that are not factors of a product: ordinals, times of day and sizes.
const NOT_FACTORS=new Set(['st','nd','rd','th','sts','nds','rds','ths','am','pm','px','pt','em','rem','dpi','fps','bit']);
// Lowercase letter pairs that are a unit or a word rather than a fraction.
const LETTER_PAIRS=new Set(['m/s','y/o','o/y','e/o','a/o']);
// Every fraction in a string, outermost first, as {start, end, num, den, text}.
// letters names the quantities (see names()). One named quantity over another is a fraction (V/R, V/Req); any other
// letter over a letter is read as a unit (N/m, J/s) and keeps its slash.
function find(s,letters){
 const out=[],nm=names(letters);
 for(let i=0;i<s.length;i++){
  if(s[i]!=='/')continue;
  if(s[i+1]==='/'||s[i-1]==='/')continue;
  const spaced=s[i-1]===' '&&s[i+1]===' ';if(!spaced&&(s[i-1]===' '||s[i+1]===' '))continue;
  const left=tokenLeft(s,spaced?i-2:i-1,nm),right=tokenRight(s,spaced?i+2:i+1,nm);
  if(!left||!right)continue;
  if(left.unit||right.unit)continue;
  // A factor right after the denominator, as in a/b(c), makes the extent unclear: keep the slash.
  if(OPEN[s[right.end]])continue;
  // A function written with a space, such as log₁₀ 2 / log₁₀(10/9), applies to more than the token beside the slash.
  if(/[A-Za-z₀-₉] $/.test(s.slice(Math.max(0,left.start-2),left.start))&&/(?:log|ln|sin|cos|tan)[₀-₉]* $/.test(s.slice(Math.max(0,left.start-8),left.start)))continue;
  // A chain such as a date 11/1/2026, or a path, is not a fraction.
  if(s[right.end]==='/'||s[left.start-1]==='/')continue;
  // Letters on both sides with nothing mathematical is how units and labels are written (m/s, N/m, E/N):
  // keep the slash, except for two lowercase letters such as a/d or v/f, which are fractions.
  if(!left.math&&!right.math){const pair=left.text+'/'+right.text;if(!(left.named&&right.named)&&(!/^[a-z]\/[a-z]$/.test(pair)||LETTER_PAIRS.has(pair)))continue;}
  // Spaced slashes join bigger terms, never bare counters such as “3 / 12”.
  if(spaced&&!(left.group||right.group))continue;
  // A minus sign before the numerator is not part of it and stays in front of the fraction.
  out.push({start:left.start,end:right.end,num:left.show,den:right.show,text:s.slice(left.start,right.end)});
 }
 // Keep outer fractions; an inner one such as n/2 inside C(n, n/2) / 2ⁿ stays written with a slash.
 out.sort((a,b)=>a.start-b.start||b.end-a.end);const kept=[];
 for(const f of out){const last=kept.at(-1);if(last&&f.start<last.end){if(f.end-f.start>last.end-last.start&&f.start>=last.start){kept[kept.length-1]=f;}continue;}kept.push(f);}
 return kept;
}
// Every square root in a string, as {start, end, inner, text}. The root sign covers a bracketed group, whose brackets
// the bar replaces (√(6² + 8²)); a whole number, with thousands separators (√2, √462,400); or one letter with any
// subscript or accent after it (√n, √x̄). A number followed by a letter, as in √3x, roots only the number.
function roots(s){
 const out=[];
 for(let i=0;i<s.length;i++){
  if(s[i]!=='√')continue;let j=i+1;
  if(OPEN[s[j]]){
   let depth=0,k=j;for(;k<s.length;k++){if(s[k]===s[j])depth++;else if(s[k]===OPEN[s[j]]){depth--;if(!depth)break;}}
   if(k>=s.length||k===j+1)continue;out.push({start:i,end:k+1,inner:s.slice(j+1,k),text:s.slice(i,k+1)});i=k;continue;
  }
  if(isDigit(s[j])){
   while(isDigit(s[j])||(s[j]==='.'||s[j]===',')&&isDigit(s[j+1])&&(s[j]==='.'||/^\d{3}(?!\d)/.test(s.slice(j+1))))j++;
  }else if(isLatin(s[j])||isGreek(s[j])){
   j++;while(SUB.includes(s[j]||'x')||(s[j]>='̀'&&s[j]<='ͯ'))j++;
   // A word after the sign, as in “√mean”, is not one letter.
   if(isLatin(s[j])||isGreek(s[j]))continue;
  }else continue;
  out.push({start:i,end:j,inner:s.slice(i+1,j),text:s.slice(i,j)});i=j-1;
 }
 return out;
}
// Every named quantity with a written subscript in a string, as {start, end, base, sub, text}.
function symbols(s,nm){
 const out=[];if(!nm.sym.length)return out;
 for(let i=0,end=-1;i<s.length;i++){const x=symbolAt(s,i,nm,i===end);if(x){out.push({start:i,end:i+x.length,base:x[0],sub:x.slice(x[1]==='_'?2:1),text:x});end=i+x.length;i=end-1;}}
 return out;
}
// A string split into plain text, fractions and roots, outermost first: a fraction inside a root is drawn (√(m/k)),
// and so is a root inside a fraction (σ/√n), but a fraction inside a fraction keeps its slash.
function pieces(s,inFraction,letters){
 const marks=[...(inFraction?[]:find(s,letters).map(f=>({...f,kind:'frac'}))),...roots(s).map(r=>({...r,kind:'root'})),...symbols(s,names(letters)).map(x=>({...x,kind:'sym'}))];
 marks.sort((a,b)=>a.start-b.start||b.end-a.end);const kept=[];
 for(const m of marks){const last=kept.at(-1);if(last&&m.start<last.end)continue;kept.push(m);}
 const out=[];let last=0;
 for(const m of kept){if(m.start>last)out.push({kind:'text',text:s.slice(last,m.start)});out.push(m);last=m.end;}
 if(last<s.length)out.push({kind:'text',text:s.slice(last)});
 return out;
}

// ---- Browser drawing -------------------------------------------------------
// Never drawn: form fields, charts, code, a learner's own words, and counters such as “2/4 responses”. Text a learner
// typed is marked student-work and a reviewer's note data-no-frac; tests/as-written.cjs checks the pages that show them.
const SKIP='input,textarea,select,option,script,style,noscript,svg,math,pre,code,blockquote,[contenteditable],[data-no-frac],.student-work,.f-quote,.f-answer-text,[data-progress],.area-count,[data-session],.q-frac-run';
// Everything drawn comes from data attributes on empty elements, so the page text keeps the written form (2/3, √(m/k));
// the empty alternative text keeps screen readers on that written form, which stays in the page as hidden text.
// The root sign is a drawn hook whose top meets the bar over the radicand, so it fits any font and any height.
const HOOK="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 24' preserveAspectRatio='none'%3E%3Cg fill='none' stroke='%23000'%3E%3Cpath d='M.6 14.6 2.9 13.2' stroke-width='1.4'/%3E%3Cpath d='M2.6 12.9 6.1 22.9' stroke-width='2.4'/%3E%3Cpath d='M5.7 23.4 11.3.7H12' stroke-width='1.4'/%3E%3C/g%3E%3C/svg%3E\") 0 0/100% 100% no-repeat";
const CSS='.q-frac{display:inline-flex;flex-direction:column;vertical-align:middle;text-align:center;line-height:1.08;font-size:.88em;margin:0 .12em;position:relative;max-width:100%}'
 +'.q-frac::before,.q-frac-n{display:block;padding:0 .2em .1em;border-bottom:.075em solid currentColor;white-space:normal;overflow-wrap:anywhere}'
 +'.q-frac::after,.q-frac-d{display:block;padding:.1em .2em 0;white-space:normal;overflow-wrap:anywhere}'
 +'.q-frac::before{content:attr(data-n);content:attr(data-n) / ""}.q-frac::after{content:attr(data-d);content:attr(data-d) / ""}'
 +'.q-frac.q-frac-x::before,.q-frac.q-frac-x::after{content:none}'
 +'.q-t::before{content:attr(data-t);content:attr(data-t) / ""}'
 +'.q-root{position:relative;display:inline-block;padding-left:.6em;margin:0 .05em;line-height:1.12;white-space:nowrap}'
 +'.q-root::before{content:"";position:absolute;left:0;top:0;bottom:0;width:.62em;background:currentColor;-webkit-mask:'+HOOK+';mask:'+HOOK+';-webkit-print-color-adjust:exact;print-color-adjust:exact}'
 +'.q-root-in{display:inline-block;border-top:.075em solid currentColor;padding:.1em .1em 0 .04em}'
 +'@media (forced-colors:active){.q-root::before{forced-color-adjust:none;background:CanvasText}}'
 // A subscript sits below the line without making the line taller.
 +'.q-sym{white-space:nowrap}.q-sub{font-size:.72em;vertical-align:-.3em;line-height:0}'
 +'.q-frac-src{position:absolute;width:1px;height:1px;margin:-1px;padding:0;border:0;overflow:hidden;clip-path:inset(50%);white-space:nowrap}'
 // A root sits in the line, so its hidden text stays in the line too: copying “√3 ≈ 1.73” gives no line breaks.
 +'.q-root>.q-frac-src{position:static;display:inline-block;vertical-align:baseline;margin:0 -1px 0 0}';
function style(doc){if(doc.getElementById('q-frac-style'))return;const el=doc.createElement('style');el.id='q-frac-style';el.textContent=CSS;(doc.head||doc.documentElement).append(el);}
const runs=new Set();
// A fraction or root keeps its written form as hidden text when it stands on its own; inside another, the outer one's does.
function hidden(doc,box,text){const src=doc.createElement('span');src.className='q-frac-src';src.textContent=text;box.append(src);}
function drawn(doc,list,inFraction,letters){
 const frag=doc.createDocumentFragment();
 for(const p of list){
  if(p.kind==='text'){const t=doc.createElement('span');t.className='q-t';t.dataset.t=p.text;frag.append(t);}
  else frag.append(p.kind==='frac'?fraction(doc,p,false,letters):p.kind==='sym'?symbol(doc,p,false):radical(doc,p,false,inFraction,letters));
 }
 return frag;
}
function fraction(doc,f,own,letters){
 const box=doc.createElement('span');box.className='q-frac';box.dataset.n=f.num;box.dataset.d=f.den;if(own)hidden(doc,box,f.text);
 // A numerator or denominator with a root or a subscript in it is drawn piece by piece; otherwise from its data attribute.
 const nm=names(letters);
 if(roots(f.num).length||roots(f.den).length||symbols(f.num,nm).length||symbols(f.den,nm).length){
  box.classList.add('q-frac-x');
  for(const [cls,part] of [['q-frac-n',f.num],['q-frac-d',f.den]]){const el=doc.createElement('span');el.className=cls;el.setAttribute('aria-hidden','true');el.append(drawn(doc,pieces(part,true,letters),true,letters));box.append(el);}
 }
 return box;
}
// A quantity with its subscript. In the page's own text the letters stay text, so copying and screen readers get the
// written form (Req; an underscore stays as hidden text); inside a drawn fraction or root they are drawn like the rest of it.
function symbol(doc,x,own){
 const box=doc.createElement('span');box.className='q-sym';const sub=doc.createElement('span');sub.className='q-sub';
 if(own){box.append(x.base);if(x.text[1]==='_')hidden(doc,box,'_');sub.textContent=x.sub;box.append(sub);return box;}
 const base=doc.createElement('span');base.className='q-t';base.dataset.t=x.base;sub.classList.add('q-t');sub.dataset.t=x.sub;box.append(base,sub);return box;
}
function radical(doc,r,own,inFraction,letters){
 const box=doc.createElement('span');box.className='q-root';box.dataset.r=r.inner;if(own)hidden(doc,box,r.text);
 const under=doc.createElement('span');under.className='q-root-in';under.setAttribute('aria-hidden','true');under.append(drawn(doc,pieces(r.inner,inFraction,letters),inFraction,letters));
 box.append(under);return box;
}
function draw(node){
 // A question lists the letters that stand for its quantities in data-frac-letters.
 const letters=node.parentElement.closest('[data-frac-letters]')?.getAttribute('data-frac-letters')||'',parts=pieces(node.data,false,letters);if(!parts.some(p=>p.kind!=='text'))return null;
 const doc=node.ownerDocument,run=doc.createElement('span');run.className='q-frac-run';run.setAttribute('data-no-translate','');
 for(const p of parts)run.append(p.kind==='text'?p.text:p.kind==='frac'?fraction(doc,p,true,letters):p.kind==='sym'?symbol(doc,p,true):radical(doc,p,true,false,letters));
 run.__source=node;node.replaceWith(run);runs.add(run);return run;
}
function render(scope){
 const doc=scope?.ownerDocument||scope;if(!doc?.createTreeWalker||!scope)return 0;style(doc);
 const walker=doc.createTreeWalker(scope,4),nodes=[];let n;
 // Under a question that names quantities with written subscripts, text without a slash is drawn for those too.
 const subscripts=[...doc.querySelectorAll('[data-frac-letters]')].some(el=>names(el.getAttribute('data-frac-letters')).sym.length);
 const named=n=>symbols(n.data,names(n.parentElement.closest('[data-frac-letters]')?.getAttribute('data-frac-letters'))).length>0;
 while((n=walker.nextNode()))if(n.parentElement&&(n.data.includes('/')||n.data.includes('√')||subscripts&&named(n))&&!n.parentElement.closest(SKIP))nodes.push(n);
 let count=0;for(const node of nodes)if(draw(node))count++;return count;
}
// Puts back the original text nodes, so that translation sees exactly what it wrote.
function revert(){for(const run of runs){if(run.isConnected&&run.__source)run.replaceWith(run.__source);}runs.clear();}
let observer=null,pending=false;
function start(){
 if(!root.document||observer)return;
 // Pages with the shared translation module draw fractions after each translation pass.
 if(root.QuidenceI18nFractions){render(root.document.body);return;}
 const run=()=>{pending=false;observer.disconnect();render(root.document.body);observer.observe(root.document.body,{childList:true,subtree:true,characterData:true});};
 observer=new MutationObserver(()=>{if(!pending){pending=true;root.queueMicrotask(run);}});run();
}
if(root.document){if(root.document.readyState==='loading')root.document.addEventListener('DOMContentLoaded',start,{once:true});else start();}
return{find,roots,pieces,symbols:(s,letters)=>symbols(s,names(letters)),render,revert};
});
