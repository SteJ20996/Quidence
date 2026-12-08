(function(root){
'use strict';
// The quantities named in each published physics question, for drawing its fractions and subscripts
// (assets/fractions.js reads them from data-frac-letters; foundation-app.js puts them on the question and the report).
// A published question is never edited in place (tests/published-banks.test.cjs). These names change only how the page
// draws the question's text, never the text, the answers or a saved record, so they live here, keyed by question id, and
// apply to every published version of that question. Lessons carry the same list in their own quantities field.
//
// A name with more than one character is a quantity whose subscript is written as plain letters or digits after its first
// letter: Req is R with the subscript eq, v0 is v with 0. It is drawn with its subscript wherever it stands as a whole
// word in the question, and counts as one quantity in a fraction (V/Req).
// A single letter is listed only where it stands over another letter in a fraction (I = V/R, E = kQ/r²). One named letter
// over another is drawn as a fraction; every other letter over a letter is read as a unit (N/m, N/C) and keeps its slash.
// Never list both letters of a unit written in the same question (m and s in m/s): that unit would be drawn as a fraction.
// tests/quantity-names.test.cjs checks that every name occurs in its question and that no unit is drawn as a fraction.
const ITEMS={
 // Introductory Physics.
 'ph-c02':'Fnet',
 'ph-p01':'m Fnet tstop',
 // Physics 1.
 'p1-f04':'Fnet',
 'p1-f09':'Wnet',
 'p1-f11':'τnet',
 'p1-f13':'pg',
 'p1-f14':'Fb',
 'p1-f15':'A1 A2 v1 v2',
 'p1-c01':'Fnet',
 'p1-c02':'Ki Kf vf',
 'p1-c04':'ωf',
 'p1-c06':'Fb pg',
 'p1-p01':'a m Fnet Fmin tstop v0 vf Ki Kf',
 'p1-p02':'Fb pg',
 // Physics 2.
 'p2-f02':'Wout',
 'p2-f06':'Enew Eold',
 'p2-f07':'V Req R1 R2',
 'p2-f08':'V Req R1 R2 Itotal',
 'p2-f14':'n1 n2 θ1 θ2',
 'p2-f15':'Kmax',
 'p2-c01':'Wout Tfinal',
 'p2-c02':'k Q r',
 'p2-c03':'V R Req R1 R2',
 'p2-c05':'hi',
 'p2-c06':'W h Ephoton Kmax f0',
 'p2-p02':'Kmax Req'
};
const api={ITEMS};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceQuantityNames=api;
})(typeof window==='undefined'?globalThis:window);
