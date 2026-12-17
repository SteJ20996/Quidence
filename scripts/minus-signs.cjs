'use strict';
// A number shown to a reader takes a true minus sign (U+2212), as the course text writes one: −3, x = −2.5, (−4).
// JavaScript writes a hyphen-minus (U+002D), so a figure, readout or label built straight from a number shows "-3"
// (review/minus-signs-20261216.md). tests/minus-signs.test.cjs and scripts/test-minus-signs-browser.cjs read drawings
// with the first two functions below. tests/minus-signs.test.cjs reads lesson, question and page text with the last
// three.

// A hyphen-minus used as the sign of a number: before a digit, at the start or after a space, a bracket or an
// operator. A hyphen between digits (a date such as 2026-12-16), inside a word or a name (x-axis, QP-50) or between
// spaced words is something else, and is left to the text's own review. Each finding is the text around it.
const SIGN=/(^|[\s(\[{=+×÷*/,:;<>≤≥±−^·→|≈≠])-(?=\.?\d)/g;
function hyphenNegatives(text){
 const s=String(text),out=[];
 for(const m of s.matchAll(SIGN)){const i=m.index+m[1].length;out.push(s.slice(Math.max(0,i-30),i+14).replace(/\s+/g,' ').trim());}
 return out;
}

// The text a reader sees or hears in an HTML or SVG string: the text between tags (SVG text, titles and descriptions
// among it) and the aria-label, aria-description, aria-valuetext, alt and title attributes. Path data and the other
// attributes are geometry, which keeps the hyphen-minus SVG needs, and are not read. A tag starts with a letter, so
// "x < 3 and y > 2" in a sentence stays text.
const ENTITY={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",minus:'−',nbsp:' '};
const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(m,e)=>e[0]!=='#'?ENTITY[e.toLowerCase()]??m:String.fromCodePoint(/^#x/i.test(e)?parseInt(e.slice(2),16):Number(e.slice(1))));
function readerText(html){
 const s=String(html??''),parts=[];
 for(const m of s.matchAll(/\s(?:aria-label|aria-description|aria-valuetext|alt|title)="([^"]*)"/g))parts.push(decode(m[1]));
 for(const t of s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi,' ').replace(/<\/?[A-Za-z!?][^<>]*>/g,'\n').split('\n'))if(t.trim())parts.push(decode(t));
 return parts;
}

// A hyphen-minus written for a minus in text a reader reads: lessons, questions and page prose. It is a minus as the
// sign of a number, a one-letter name, a bracket or a root (−3, −x, −(a + b), 10^−3, −√2), and between two terms,
// spaced (x − 2, 5 − 3, (a + b) − c) or not (3x−2, x−2, (x + 1)−2, x²−1). A hyphen in a word, a name or an id
// (x-axis, t-test, QP-50, aa-f11, 3D-printed), in a date or a range of numbers (2026-12-16, 1-5, 10:30-11:00), and a
// dash between words are left alone. VALUE stands for a value a script puts into a sentence (a template's ${…}), so
// "to -${n}" is found: it shows "to -3". Each finding is the text around the hyphen.
const VALUE='\uE000',LETTER='A-Za-zα-ωΑ-Ω',NAME=`[${LETTER}](?![${LETTER}])`,TERM=`(?:\\.?\\d|${NAME}|[(√])`;
const MINUS=[
 new RegExp(`(?:^|[\\s(\\[{=+×÷*/,:;<>≤≥±−^·→|≈≠])-(?=${TERM}|${VALUE})`,'g'),
 new RegExp(`(?:\\d|[)\\]}²³′]|(?:^|[^${LETTER}])[${LETTER}]) +- +(?=${TERM}|${VALUE})`,'g'),
 new RegExp(`(?:\\d[${LETTER}]|(?:^|[^${LETTER}\\d])[${LETTER}]|[)\\]}²³′])-(?=${TERM})`,'g')];
function hyphenMinuses(text){
 const s=String(text),at=new Set();
 for(const rule of MINUS)for(const m of s.matchAll(rule))at.add(m.index+m[0].lastIndexOf('-'));
 return [...at].sort((a,b)=>a-b).map(i=>s.slice(Math.max(0,i-30),i+14).replaceAll(VALUE,'${…}').replace(/\s+/g,' ').trim());
}

// The text a reader reads in a page or in a string of HTML: readerText, without what is not prose (code, keyboard
// input, sample output, and text areas, which hold a learner's own text), and with the descriptions a search engine
// or a shared link shows.
function pageText(html){
 const s=String(html??'').replace(/<!--[\s\S]*?-->/g,' ').replace(/<(code|pre|kbd|samp|textarea)\b[\s\S]*?<\/\1>/gi,' '),parts=[];
 for(const m of s.matchAll(/<meta\s[^>]*?(?:name|property)="(?:description|og:title|og:description|twitter:title|twitter:description)"[^>]*?\scontent="([^"]*)"/g))parts.push(decode(m[1]));
 return parts.concat(readerText(s));
}

// The strings a script's source writes, as the script holds them: '…' and "…" with their escapes read, and `…` with
// each ${…} written as VALUE (the strings inside ${…} are listed too). Comments and regular expressions are passed
// over. A slash after a name, a number, a string or a closing bracket divides; anywhere else it starts a regular
// expression. A quoted string or a regular expression never holds a line break, so meeting one means the reader has
// lost its place in the code. It then throws, naming the file and the line, rather than read code as text.
const ESCAPES={n:'\n',t:'\t',r:'\r',b:'\b',f:'\f',v:'\v',0:'\0'};
const unescape=s=>s.replace(/\\(?:u\{([0-9a-fA-F]+)\}|u([0-9a-fA-F]{4})|x([0-9a-fA-F]{2})|(\r\n|[\s\S]))/g,(m,a,b,x,c)=>a||b||x?String.fromCodePoint(parseInt(a||b||x,16)):/^[\r\n]/.test(c)?'':ESCAPES[c]??c);
const KEYWORD=/^(?:return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else|yield|await)$/;
function literals(source,file='a script'){
 const s=String(source),n=s.length,out=[],word=/[A-Za-z_$\u0080-￿][\w$\u0080-￿]*/y,number=/\d[\w.]*/y;
 let i=0,value=false;// value: the last token ends a value, so a slash after it divides
 const lost=what=>new Error(`literals(): lost its place in ${file} at line ${s.slice(0,i).split('\n').length}: ${what}`);
 const quoted=q=>{let t='';for(i++;;i++){const c=s[i];
  if(c===undefined||c==='\n'||c==='\r')throw lost('a string runs into a line break');
  if(c==='\\'){const step=s.startsWith('\r\n',i+1)?3:2;t+=s.slice(i,i+step);i+=step-1;continue;}
  if(c===q){i++;return unescape(t);}t+=c;}};
 const template=()=>{let t='';for(i++;;){const c=s[i];
  if(c===undefined)throw lost('a template is not closed');
  if(c==='\\'){t+=s.slice(i,i+2);i+=2;continue;}
  if(c==='`'){i++;return unescape(t);}
  if(c==='$'&&s[i+1]==='{'){i+=2;code(true);t+=VALUE;continue;}
  t+=c;i++;}};
 const regex=()=>{let inClass=false;for(i++;;i++){const c=s[i];
  if(c===undefined||c==='\n'||c==='\r')throw lost('a regular expression runs into a line break');
  if(c==='\\')i++;else if(c==='[')inClass=true;else if(c===']')inClass=false;else if(c==='/'&&!inClass)break;}
  for(i++;i<n&&/[a-z]/i.test(s[i]);)i++;};
 function code(inTemplate){
  let depth=0;
  while(i<n){
   const c=s[i],d=s[i+1];
   if(c==='/'&&d==='/'){const e=s.indexOf('\n',i);i=e<0?n:e;continue;}
   if(c==='/'&&d==='*'){const e=s.indexOf('*/',i+2);if(e<0)throw lost('a comment is not closed');i=e+2;continue;}
   if(c==='\''||c==='"'){out.push(quoted(c));value=true;continue;}
   if(c==='`'){out.push(template());value=true;continue;}
   if(c==='/'){if(value){i++;value=false;}else{regex();value=true;}continue;}
   if(c==='}'&&inTemplate&&depth===0){i++;return;}
   word.lastIndex=i;let m=word.exec(s);if(m){i+=m[0].length;value=!KEYWORD.test(m[0]);continue;}
   number.lastIndex=i;m=number.exec(s);if(m){i+=m[0].length;value=true;continue;}
   if(c==='{'){depth++;value=false;}else if(c==='}'){depth--;value=true;}else if(c===')'||c===']')value=true;else if(!/\s/.test(c))value=false;
   i++;
  }
  if(inTemplate)throw lost('a template value is not closed');
 }
 code(false);
 return out;
}

module.exports={hyphenNegatives,readerText,hyphenMinuses,pageText,literals};
