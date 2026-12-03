(function(root){
'use strict';
// Contest Problem Solving: the problem banks. A problem may borrow a method from a published contest problem, named
// in `idea`, but asks a different question about a different setting. A problem that keeps a contest problem's setup
// and question with new names or numbers is not used: the rights review of 2026-12-03 withdrew 23 such problems
// (review/source-decisions/2026-12-03-contest-problems.json). Published problems are never edited in place: a
// revision gets a new bank version, and the old problems move into `history` so saved attempts keep their wording.
// Text is plain Unicode. Steps are [label, text] pairs, shown one at a time.

// Small figures, drawn as SVG with the shared label fitter (data-fit-labels). No current problem uses one.
const FIGURES={};

const THINKING={
 id:'thinking',version:'contest-thinking-2',title:'Thinking problems',
 lead:'The best contest problems look long but have a short way in: a mirror that pairs the outcomes, or a count split into small pieces. These problems are in 2 units, from easier to harder.',
 tiers:[
  {id:'A',title:'Tier A',like:'like contest problems 1–10',lead:'Warm-up ideas: one good observation turns a long count into a short one. Before you count, look for a mirror.'},
  {id:'B',title:'Tier B',like:'like contest problems 11–20',lead:'Middle problems: decide what to track, then add it up one piece at a time.'}],
 units:[
  {id:'symmetry',tier:'A',title:'Symmetry: pair each outcome with its mirror',problems:['t01'],think:[
   'If a change of the outcome keeps every chance the same (for a die, x → 7 − x), then two events that it swaps have the same probability.',
   'When two players are in exactly the same position, P(A > B) = P(B > A). So P(A > B) = (1 − P(tie)) ÷ 2, and only the tie needs counting.',
   'Two independent copies of the same random number tie with chance P(X = s)² added over every value s.']},
  {id:'expected',tier:'B',title:'Expected value: add it up one piece at a time',problems:['t02'],think:[
   'The expected value of a sum is the sum of the expected values, even when the pieces depend on each other.',
   'For an expected count, write the count as a sum of 0-or-1 pieces, one per object. Each piece contributes its probability.',
   'When two choices are independent, the chance that both happen is the product of their chances.']}],
 problems:{
  t01:{n:1,kind:'practice',unit:'symmetry',title:'Who rolls higher?',idea:{source:'2023 AMC 10A Problem 25',page:'2023_AMC_10A_Problems/Problem_25',how:'idea'},
   text:'Two players each roll a pair of fair six-sided dice and add their own two numbers. What is the probability that the first player\'s total is greater than the second player\'s total?',
   choices:['73/648','575/1296','1/2','721/1296','1223/1296'],answer:'B',
   hint:'The two players are in exactly the same position. How does P(first higher) compare with P(second higher)? What is left to count?',
   steps:[['Notice','Only three things can happen: the first total is higher, the second is higher, or they tie. The players roll in exactly the same way, so "first higher" and "second higher" have the same probability.'],
    ['Plan','So P(first higher) = (1 − P(tie)) ÷ 2. Only the tie needs counting.'],
    ['Work it out','Out of 36 rolls, the totals 2, 3, …, 12 come up 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1 times. Both players get total s with chance (count/36)². The squares add to 1 + 4 + 9 + 16 + 25 + 36 + 25 + 16 + 9 + 4 + 1 = 146, so P(tie) = 146/1296. Then P(first higher) = (1296 − 146)/1296 ÷ 2 = 575/1296.'],
    ['Check','The answer should be a little below 1/2, because ties take part of the chance. 575/1296 ≈ 0.44 fits.']],
   trap:'1/2 (C) ignores ties. 721/1296 (D) is P(first ≥ second): it gives all the ties to the first player. 73/648 (A) is the chance of a tie itself.',
   takeaway:'When two sides are in the same position, P(A > B) = (1 − P(tie)) ÷ 2. It works for any game in which both sides play by the same rules.'},
  t02:{n:2,kind:'practice',unit:'expected',title:'Dishes in common',idea:{source:'2020 AMC 10B Problem 11',page:'2020_AMC_10B_Problems/Problem_11',how:'idea'},
   text:'A menu lists 12 dishes. Hana picks 4 of the dishes at random, and Theo, independently, picks 5 of the dishes at random. What is the expected number of dishes that both of them pick?',
   choices:['1','4/3','3/2','8/5','5/3'],answer:'E',
   hint:'Look at one dish only. What is the chance that both Hana and Theo pick it?',
   steps:[['Notice','The number of shared dishes is a sum of 12 small counts, one for each dish: 1 if both pick that dish and 0 if not.'],
    ['Work it out','For one dish, Hana picks it with chance 4/12 = 1/3, and Theo with chance 5/12, independently. Both pick it with chance 1/3 × 5/12 = 5/36. Adding over the 12 dishes: 12 × 5/36 = 5/3.'],
    ['Another way','Look from Hana\'s side. Each of her 4 dishes is also among Theo\'s with chance 5/12, so the expected overlap is 4 × 5/12 = 5/3 ✓.']],
   trap:'You do not need the chances of exactly 0, 1, 2, 3 or 4 shared dishes. 4/3 (B) = 4 × 4/12 uses Hana\'s number twice instead of Theo\'s 5.',
   takeaway:'Expected count = sum of the probabilities of the single events. You never need the full distribution.'}},
 // Timed sets are fixed lists, so a saved set can always be rebuilt and scored exactly.
 sets:[
  {id:'pace',title:'Contest pace',problems:['t01','t02'],minutes:6,lead:'Both practice problems in 6 minutes: 3 minutes each, the pace of a 25-problem contest in 75 minutes.'}],
 // Version contest-thinking-1 (25 problems) was only on a preview of the change that added this section, and 23 of
 // its problems were withdrawn by the rights review. It is not kept here on purpose: a saved record that names it is
 // refused, left exactly as it is in storage, and can be exported.
 history:{}
};

const BANKS={thinking:THINKING};
for(const bank of Object.values(BANKS))for(const[id,p]of Object.entries(bank.problems))p.id=id;
const api={BANKS,FIGURES};
root.QuidenceContestBank=api;if(typeof module==='object'&&module.exports)module.exports=api;
})(typeof window==='undefined'?globalThis:window);
