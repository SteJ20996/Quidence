(function(root){
'use strict';
// A stand-in problem bank for testing the Contest Problem Solving engine: worked examples, practice, a figure, timed
// sets and saved records. The problems are plain arithmetic, so the engine tests do not depend on the real bank,
// which is small while new problems are written. The browser test serves this file in place of the real bank.js.
const dots=()=>{let g='';for(let r=0;r<3;r++)for(let c=0;c<4;c++)g+=`<circle cx="${30+c*40}" cy="${30+r*40}" r="9" class="fig-dot"/>`;
 return`<svg viewBox="0 0 180 140" role="img" aria-label="Three rows of four dots" data-fit-labels>${g}<text x="90" y="134" text-anchor="middle">3 rows of 4</text></svg>`;};
const FIGURES={dots};
const idea={source:'Test fixture',page:'Test_fixture',how:'idea'};
const P=(n,kind,unit,title,text,choices,answer,extra)=>({n,kind,unit,title,idea,text,choices,answer,...extra});
const THINKING={
 id:'thinking',version:'fixture-1',title:'Fixture problems',lead:'Arithmetic stand-ins for the engine tests.',
 tiers:[{id:'A',title:'Tier A',like:'like contest problems 1–10',lead:'Adding.'},{id:'B',title:'Tier B',like:'like contest problems 11–20',lead:'Multiplying.'}],
 units:[
  {id:'add',tier:'A',title:'Adding and taking away',problems:['f01','f02','f03','f04'],think:['Count on from the larger number.','Taking away undoes adding.','Check the answer by working back.']},
  {id:'times',tier:'B',title:'Times tables',problems:['f05','f06','f07','f08'],think:['A product is a number of equal rows.','Swap the factors if that is easier.','Five times a number is half of ten times it.']}],
 problems:{
  f01:P(1,'example','add','Two and three','What is 2 + 3?',['4','5','6','7','8'],'B',{
   steps:[['Notice','Start at the larger number, 3.'],['Work it out','Count on two: 4, 5.'],['Check','5 − 3 = 2 ✓.']],
   trap:'6 (C) counts one too many.',takeaway:'Count on from the larger number.'}),
  f02:P(2,'practice','add','Four and four','What is 4 + 4?',['6','7','8','9','10'],'C',{hint:'Count on four from four.',
   steps:[['Work it out','4 + 4 = 8.'],['Check','8 − 4 = 4 ✓.']],trap:'9 (D) counts one too many.',takeaway:'Doubles are worth knowing by heart.'}),
  f03:P(3,'practice','add','Ten take away three','What is 10 − 3?',['6','7','8','13','30'],'B',{hint:'Count back three steps from ten.',
   steps:[['Work it out','Count back from 10: 9, 8, 7.'],['Check','7 + 3 = 10 ✓.']],trap:'13 (D) adds instead of taking away.',takeaway:'Taking away undoes adding.'}),
  f04:P(4,'practice','add','Nine and six','What is 9 + 6?',['13','14','15','16','17'],'C',{hint:'Make ten first: 9 + 1 = 10.',
   steps:[['Plan','Take 1 from the 6 to make 10.'],['Work it out','10 + 5 = 15.']],trap:'14 (B) loses the 1 that was moved.',takeaway:'Making ten first is quick and safe.'}),
  f05:P(5,'example','times','Rows of dots','The dots are in 3 rows of 4. How many dots are there?',['7','10','12','14','16'],'C',{figure:'dots',
   steps:[['Notice','Each row has 4 dots.'],['Work it out','3 rows of 4: 4 + 4 + 4 = 12.'],['Check','4 columns of 3 give 12 too ✓.']],
   trap:'7 (A) adds 3 and 4 instead of multiplying.',takeaway:'Equal rows make a product.'}),
  f06:P(6,'practice','times','Six sevens','What is 6 × 7?',['36','40','41','42','48'],'D',{hint:'Five sevens are 35.',
   steps:[['Work it out','5 × 7 = 35, and one more 7 makes 42.'],['Check','7 × 6 = 42 ✓.']],trap:'48 (E) is 6 × 8.',takeaway:'Build a hard fact from an easy one.'}),
  f07:P(7,'practice','times','Eight fives','What is 8 × 5?',['40','45','48','50','85'],'A',{hint:'Ten fives are 50.',
   steps:[['Work it out','8 × 10 = 80, and half of 80 is 40.'],['Check','5 × 8 = 40 ✓.']],trap:'85 (E) writes the factors side by side.',takeaway:'Five times a number is half of ten times it.'}),
  f08:P(8,'practice','times','Seven sevens','What is 7 × 7?',['42','45','47','49','56'],'D',{hint:'Six sevens are 42.',
   steps:[['Work it out','42 + 7 = 49.'],['Check','49 ÷ 7 = 7 ✓.']],trap:'56 (E) is 7 × 8.',takeaway:'Squares are worth knowing by heart.'})},
 sets:[
  {id:'six',title:'Six problems',problems:['f02','f03','f04','f06','f07','f08'],minutes:15,lead:'All six practice problems in 15 minutes.'},
  {id:'two',title:'Two problems',problems:['f07','f08'],minutes:6,lead:'Two practice problems in 6 minutes.'}],
 history:{}
};
const BANKS={thinking:THINKING};
for(const bank of Object.values(BANKS))for(const[id,p]of Object.entries(bank.problems))p.id=id;
const api={BANKS,FIGURES};
root.QuidenceContestBank=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
