'use strict';
// A number shown to a reader takes a true minus sign (U+2212), as the course text writes one: −3, x = −2.5, (−4).
// JavaScript writes a hyphen-minus (U+002D), so a figure, readout or label built straight from a number shows "-3"
// (review/minus-signs-20261216.md). tests/minus-signs.test.cjs and scripts/test-minus-signs-browser.cjs both read text
// with these two functions.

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
// among it) and the aria-label, alt and title attributes. Path data and the other attributes are geometry, which keeps
// the hyphen-minus SVG needs, and are not read.
const ENTITY={amp:'&',lt:'<',gt:'>',quot:'"',apos:"'",minus:'−',nbsp:' '};
const decode=s=>s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi,(m,e)=>e[0]!=='#'?ENTITY[e.toLowerCase()]??m:String.fromCodePoint(/^#x/i.test(e)?parseInt(e.slice(2),16):Number(e.slice(1))));
function readerText(html){
 const s=String(html??''),parts=[];
 for(const m of s.matchAll(/\s(?:aria-label|alt|title)="([^"]*)"/g))parts.push(decode(m[1]));
 for(const t of s.replace(/<(script|style)\b[\s\S]*?<\/\1>/gi,' ').replace(/<[^>]*>/g,'\n').split('\n'))if(t.trim())parts.push(decode(t));
 return parts;
}

module.exports={hyphenNegatives,readerText};
