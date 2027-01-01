'use strict';
// Stacked fractions are drawn on screen only. These tests check which written forms count as fractions.
const test=require('node:test'),assert=require('node:assert/strict');
const F=require('../assets/fractions.js');
const show=s=>F.find(s).map(f=>[f.num,f.den]);

test('numbers, letters and bracketed expressions written with a slash are found, with their extent',()=>{
 const cases=[
  ['P = 2/3',[['2','3']]],['−3/4 and 0.3/0.1',[['3','4'],['0.3','0.1']]],['44/120 = 11/30',[['44','120'],['11','30']]],
  ['n/2',[['n','2']]],['σ/√n',[['σ','√n']]],['1.4/√16',[['1.4','√16']]],['Dₙ/n!',[['Dₙ','n!']]],['x̄/n',[['x̄','n']]],['T = 2π/k',[['2π','k']]],
  ['(n + 1)/(n + 2)',[['n + 1','n + 2']]],['by only 4(n + 1)/(n + 2).',[['4(n + 1)','n + 2']]],['n(n + 1)/2',[['n(n + 1)','2']]],
  ['(O − E)²/E',[['(O − E)²','E']]],['P(A ∩ B)/P(B)',[['P(A ∩ B)','P(B)']]],['[f(v) − f(u)]/(v − u)',[['f(v) − f(u)','v − u']]],
  ['P(X ≥ a) ≤ E[X]/a.',[['E[X]','a']]],['e⁻¹ = Σ (−1)ᵏ/k!',[['(−1)ᵏ','k!']]],['K=mv²/2',[['mv²','2']]],['|emf|=|ΔΦ|/Δt',[['|ΔΦ|','Δt']]],
  ['gcd(a/g, b/g) = 1',[['a','g'],['b','g']]],['x/y',[['x','y']]],['area is bh/2',[['bh','2']]],['u=(1,1)/sqrt(2)',[['(1,1)','sqrt(2)']]],['(5/6)⁵',[['5','6']]],
  // Outer fractions win; the inner n/2 stays written with a slash inside the numerator.
  ['C(n, n/2) / 2ⁿ',[['C(n, n/2)','2ⁿ']]],
  // A number before two or three lowercase letters is a product, as the numerator or the denominator.
  ['d = 2ab/(a + b + c)',[['2ab','a + b + c']]],['d = 2ab/c = 2 · 136 · 120/255',[['2ab','c'],['120','255']]],['k · 2ab/D.',[['2ab','D']]],['1/4nk',[['1','4nk']]],
  // Factors side by side belong to the numerator.
  ['P(S | +) = P(+ | S)P(S) / (P(+ | S)P(S) + P(+ | not S)P(not S))',[['P(+ | S)P(S)','P(+ | S)P(S) + P(+ | not S)P(not S)']]],
 ];
 for(const [s,want]of cases)assert.deepEqual(show(s),want,s);
});

test('units, words, labels, dates, paths, counters and unclear forms keep the slash',()=>{
 for(const s of ['6 m/s','g = 10 m/s²','3 km/h','kg·m/s','items/100 m','objetos/100 m','2 rad/s','16 N/m','1000 kg/m³','c = 4186 J/(kg·K)','2000 J/kg·K','30 Wh/20 W','min/lap','$/player','cm²/s',
  'and/or','heat and/or sound','Top/Left','A Early/B Late','the 8-letter E/N words','V/R','overlap / club total','Period / π','Print / save as PDF','distance/time',
  '2026/11/01','11/1/2026, 7:42 PM','../../ad01/dist/','courses/probability/','https://x.org/a/b','01 / 12','3 / 12 recorded','8 × 5 / 2 = 20',
  'log₁₀ 2 / log₁₀(10/9)'.replace('(10/9)',''),'a/b(c)','1/2(n + 1)','P(A | Bⱼ)P(Bⱼ) / Σ P(A | Bₖ)P(Bₖ)','3/4ths','E/N',
  // Letters after a number that are a unit, an ordinal, a time or a size are not a product.
  '30km/h','5mm/s','2nd/3rd','1st/2nd','10am/2pm','16px/1.5','3/4th','1/3rds'])
  assert.deepEqual(F.find(s),[],s);
 // A function written with a space keeps the slash beside it, while the fraction inside its bracket is still drawn.
 assert.deepEqual(show('log₁₀ 2 / log₁₀(10/9)'),[['10','9']]);
});

test('across the authored text of every subject, no unit is drawn as a fraction and each fraction covers its own text',()=>{
 // Every string in the subject banks, foundations, course data and project sources.
 const fs=require('node:fs'),path=require('node:path'),root=path.join(__dirname,'..'),texts=new Set();
 const walk=v=>{if(typeof v==='string')texts.add(v);else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk);};
 global.window=globalThis;
 for(const f of fs.readdirSync(path.join(root,'assets')).filter(f=>/(bank|foundation|content|catalog|knowledge-map-data|cartoon-map-data)[^/]*\.js$/.test(f)&&!/-v\d+\.js$/.test(f)&&f!=='foundation-start.js'))walk(require(path.join(root,'assets',f)));
 for(const f of ['intuition/data.js','courses/algorithms/core.js','content/probability/projects.cjs','content/discrete-math/projects.cjs','content/cross-disciplinary/projects.cjs','modules/ac01/dist/projects/content.js'])walk(require(path.join(root,f)));
 for(const f of ['courses/number-theory/data.json','courses/discrete-math/data.json','courses/probability/data.json','cross-disciplinary/data.json'])walk(JSON.parse(fs.readFileSync(path.join(root,f),'utf8')));
 // Multi-letter unit words; single-letter units such as m/s are checked by name in the test above.
 const unit=/^(?:km|kg·m|kg|rad|Wh|Pa|min|items|\$)$/;let found=0;
 for(const s of texts){if(!s.includes('/'))continue;for(const f of F.find(s)){
  found++;assert.equal(s.slice(f.start,f.end),f.text);
  assert.ok(!unit.test(f.num.trim())||/\d/.test(f.den),'unit drawn as a fraction: '+f.text+' in '+s.slice(0,80));
  // A plain number over a unit symbol would be a quantity such as 5/s; none is drawn.
  assert.ok(!(/^\d+(?:\.\d+)?$/.test(f.num)&&/^(?:s|h|s²|m|m²|m³|K|kg·K|kg|lap|player)$/.test(f.den.trim())),'number over a unit: '+f.text+' in '+s.slice(0,80));
 }}
 assert.ok(texts.size>9000&&found>1000,'texts '+texts.size+', fractions found: '+found);
});

// Square roots are drawn with a bar over what they cover, on screen only, by the same module.
const root=s=>F.roots(s).map(r=>r.inner);
const shape=s=>F.pieces(s,false).map(p=>p.kind==='text'?p.text:p.kind==='root'?'√['+shape(p.inner)+']':'['+F.pieces(p.num,true).map(q=>q.kind==='root'?'√['+q.inner+']':q.text).join('')+' over '+F.pieces(p.den,true).map(q=>q.kind==='root'?'√['+q.inner+']':q.text).join('')+']').join('');

test('a root covers a bracketed group without its brackets, a whole number, or one letter with its marks',()=>{
 const cases=[
  ['√(L² + R² + F²), and',['L² + R² + F²']],['√3 ≈ 1.73',['3']],['√2, √3, √5.',['2','3','5']],['√462,400 = 680',['462,400']],['√0.25 = 0.5',['0.25']],
  ['√n, so',['n']],['√x̄ and √σ²',['x̄','σ']],['√nₖ',['nₖ']],['2√2 × 3√2',['2','2']],['√((1 − 1/4)² + 4²)',['(1 − 1/4)² + 4²']],
  // A number followed by a letter roots only the number; a bracket closes the root before its exponent.
  ['y = √3x',['3']],['√6(6−u²)',['6']],['√(x)²',['x']],['√[a + b]',['a + b']],
 ];
 for(const [s,want]of cases)assert.deepEqual(root(s),want,s);
 // A sign before a space, a word, an empty or unclosed bracket, or nothing stays as written.
 for(const s of ['√ 2','√mean','√()','√(1 + 2','√','x√'])assert.deepEqual(F.roots(s),[],s);
});

test('roots and fractions nest: a fraction under a root, a root in a fraction, and no fraction inside a fraction',()=>{
 const cases=[
  ['σ/√n','[σ over √[n]]'],['1.4/√16','[1.4 over √[16]]'],['T = 2π√(m/k) here','T = 2π√[[m over k]] here'],['√3t/2 = 5','[√[3]t over 2] = 5'],
  ['√(1 − h²/18)','√[1 − [h² over 18]]'],['√(9/16 + 27/16) = 3/2','√[[9 over 16] + [27 over 16]] = [3 over 2]'],
  ['√((1 − 1/4)² + (√3 − √3/4)²) =','√[(1 − [1 over 4])² + (√[3] − [√[3] over 4])²] ='],
  ['C(n, n/2) / √2ⁿ','[C(n, n/2) over √[2]ⁿ]'],['plain 2/3 and m/s','plain [2 over 3] and m/s'],
  // A fraction inside a fraction keeps its slash, even when a part is one whole fraction: a second bar inside
  // the first is hard to find in a line of text (review/fraction-survey-20261207.md, 2026-12-08).
  ['(3/4)/(5/4) = 3/5','[3/4 over 5/4] = [3 over 5]'],['1/(1/3) = 3','[1 over 1/3] = 3'],['2π/(π/6)=12','[2π over π/6]=12'],
  ['(1 − 4/9)/(1 + 4/9)','[1 − 4/9 over 1 + 4/9]'],
 ];
 for(const [s,want]of cases)assert.equal(shape(s),want,s);
});

test('a number or one letter before an absolute value is a factor in the numerator; a longer product keeps the slash',()=>{
 const cases=[
  ['E = k|Q|/r².',[['k|Q|','r²']]],['|emf| = A|ΔB|/Δt.',[['A|ΔB|','Δt']]],['2|x|/3',[['2|x|','3']]],['0.5|v|/t',[['0.5|v|','t']]],
  // Δ before the bars is the change in |v|, so it belongs over Δt with them.
  ['Δ|v|/Δt',[['Δ|v|','Δt']]],['|x|/2',[['|x|','2']]],['P(|X|/n)',[['|X|','n']]],
 ];
 for(const [s,want]of cases)assert.deepEqual(show(s),want,s);
 // Two letters, a number before a letter, a decimal point before the factor, or a letter with a mark stay as written, as kQ/r and k₁Q/r do.
 for(const s of ['ab|x|/2','3k|q|/d','.5|v|/t','a.5|x|/2','x²|y|/2','k′|Q|/r','k₁|Q|/r'])assert.deepEqual(F.find(s),[],s);
});

test('across the authored text of every subject, each root covers its own text and stays within its sentence',()=>{
 const fs=require('node:fs'),path=require('node:path'),rootDir=path.join(__dirname,'..'),texts=new Set();
 const walk=v=>{if(typeof v==='string')texts.add(v);else if(Array.isArray(v))v.forEach(walk);else if(v&&typeof v==='object')Object.values(v).forEach(walk);};
 global.window=globalThis;
 for(const f of fs.readdirSync(path.join(rootDir,'assets')).filter(f=>/(bank|foundation|content|catalog|models)[^/]*\.js$/.test(f)&&!/-v\d+\.js$/.test(f)&&f!=='foundation-start.js'))walk(require(path.join(rootDir,'assets',f)));
 for(const f of ['intuition/data.js','courses/contest-problems/geometry.js','courses/contest-problems/remainders.js','courses/contest-problems/algebra.js','courses/contest-problems/methods.js','courses/algorithms/core.js','content/probability/projects.cjs','content/discrete-math/projects.cjs','content/cross-disciplinary/projects.cjs','modules/ac01/dist/projects/content.js'])walk(require(path.join(rootDir,f)));
 for(const f of ['courses/number-theory/data.json','courses/discrete-math/data.json','courses/probability/data.json','cross-disciplinary/data.json'])walk(JSON.parse(fs.readFileSync(path.join(rootDir,f),'utf8')));
 let found=0,signs=0;
 // Roots under a root are drawn inside it, so they are counted there.
 const check=(s,top)=>{for(const r of F.roots(s)){
  found++;assert.equal(s.slice(r.start,r.end),r.text);assert.ok(r.inner.trim()===r.inner&&r.inner.length,'root edge: '+r.text+' in '+top.slice(0,80));
  // A root never reaches past the end of a sentence or across a line.
  assert.ok(!/[.;:?!]\s|\n/.test(r.inner),'root runs on: '+r.text+' in '+top.slice(0,80));check(r.inner,top);
 }};
 for(const s of texts){if(!s.includes('√'))continue;signs+=[...s].filter(c=>c==='√').length;check(s,s);}
 // Every written root sign is drawn.
 assert.ok(found>150&&found===signs,'root signs '+signs+', roots drawn '+found);
});

test('letters named as quantities make one letter over another a fraction; every other letter pair keeps its slash',()=>{
 const found=(s,letters)=>F.find(s,letters).map(f=>f.text);
 // A question that names V, R and N as quantities draws V/R and R/N.
 assert.deepEqual(found('I_total = N(V/R) = N A     R_eq = R/N','V R N'),['V/R','R/N']);
 // A letter not named stays a unit: J/s, N/m and m/s keep their slash even beside named letters.
 for(const s of ['150 J/s × t','k = N/m','v = 10 m/s'])assert.deepEqual(found(s,'V R N'),[],s);
 // Without names, one capital over another is a unit or a label (V/R, E/N); two lowercase letters stay fractions (a/d).
 assert.deepEqual(found('V/R and E/N'),[]);assert.deepEqual(found('a/d'),['a/d']);
 // true names every letter.
 assert.deepEqual(found('V/R',true),['V/R']);
});
test('a quantity named with a written subscript is drawn with it as a whole word and is one quantity in a fraction',()=>{
 const found=(s,letters)=>F.find(s,letters).map(f=>f.text),subs=(s,letters)=>F.symbols(s,letters).map(x=>x.base+'_'+x.sub);
 // Req is R with the subscript eq, R1 is R with 1, and R_eq is R with eq written after an underscore.
 assert.deepEqual(subs('Use Req = R1 + R2 and I = V/Req.','V Req R1 R2'),['R_eq','R_1','R_2','R_eq']);
 assert.deepEqual(found('Use Req = R1 + R2 and I = V/Req.','V Req R1 R2'),['V/Req']);
 assert.deepEqual(found('Use 1/Req = 1/R1 + 1/R2 and Itotal = V/Req.','V Req R1 R2 Itotal'),['1/Req','1/R1','1/R2','V/Req']);
 assert.deepEqual(subs('I_total = N(V/R) = N A     R_eq = R/N','V R N I_total R_eq'),['I_total','R_eq']);
 assert.deepEqual(found('I_total = N(V/R) = N A     R_eq = R/N','V R N I_total R_eq'),['V/R','R/N']);
 assert.deepEqual(F.symbols('R_eq','R_eq').map(x=>[x.text,x.base,x.sub]),[['R_eq','R','eq']]);
 // Only a whole word counts: a longer word, a longer number or another letter around it leaves it as written.
 assert.deepEqual(subs('R1x, xR1, R12, R1_a and Req2','R1 Req'),[]);
 // A power, a bracket or punctuation may follow it, and a number before it is a factor (0.2ωf).
 assert.deepEqual(subs('R1², (R1), R1. and 0.2ωf so ωf = 8','R1 ωf'),['R_1','R_1','R_1','ω_f','ω_f']);
 // Named quantities side by side are a product: A1v1 = A2v2. A letter that is not named breaks the product.
 assert.deepEqual(subs('Use A1v1 = A2v2.','A1 A2 v1 v2'),['A_1','v_1','A_2','v_2']);
 assert.deepEqual(subs('A1vx and A1v1x','A1 v1'),[]);
 // Without names, nothing is a subscript and a letter over a longer word keeps its slash.
 assert.deepEqual(subs('Req = R1 + R2',''),[]);assert.deepEqual(found('I = V/Req and 1/Req'),[]);
 // In a page, the pieces of a sentence carry the subscript as its own kind.
 assert.deepEqual(F.pieces('so Req = 2 Ω',false,'Req').map(p=>p.kind+':'+(p.kind==='sym'?p.base+'|'+p.sub:p.text)),['text:so ','sym:R|eq','text: = 2 Ω']);
});
test('named letters side by side are a product in a fraction, and a unit keeps its slash beside named letters',()=>{
 const found=(s,letters)=>F.find(s,letters).map(f=>f.text);
 assert.deepEqual(found('E=kQ/r², V=kQ/r relative to infinity','k Q r'),['kQ/r²','kQ/r']);
 // Every letter of a product must be named.
 assert.deepEqual(found('E=kQ/r²','k r'),[]);
 // Units stay units: N·m²/C², m/s and N/C, with one of their letters named or not.
 assert.deepEqual(found('k = 9×10⁹ N·m²/C² and 200 N/C','k Q r'),[]);
 assert.deepEqual(found('Use a=Fnet/m at 3 m/s and 2 m/s²','a m Fnet'),['Fnet/m']);
 assert.deepEqual(found('threshold frequency f0=W/h','W h f0'),['W/h']);assert.deepEqual(found('3 W/h'),[]);
 // A named quantity over a number, and a minus sign that stays in front of the fraction.
 assert.deepEqual(F.find('distance=(v0+0)tstop/2 and tstop=−v0/a','a v0 tstop').map(f=>[f.num,f.den]),[['tstop','2'],['v0','a']]);
 assert.deepEqual(found('If r doubles, what is Enew/Eold?','Enew Eold'),['Enew/Eold']);
});
