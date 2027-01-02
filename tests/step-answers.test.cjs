'use strict';
// The answers to the "Predict first" questions of the accounting and Integrated Science lessons
// (review/step-answers-20270102.md): each of the 128 has one, its sums are right, the numbers it takes from a model are
// what that model shows at the settings the step names, and the page offers it only once a prediction is saved.
const test=require('node:test'),assert=require('node:assert/strict');
const Graphs=require('../assets/course-graphs.js'),harness=require('./course-dom.cjs'),F=require('../assets/check-flow.js');
const COURSES={accounting:require('../courses/accounting/content.js'),'integrated-science':require('../courses/integrated-science/content.js')};
const each=fn=>{for(const [course,C]of Object.entries(COURSES))C.LESSONS.forEach((l,i)=>l.steps.forEach((s,j)=>fn({course,l,i,j,s,a:s.activity,at:`${course} ${i+1}.${j+1}`})));};
const words=x=>x.trim().split(/\s+/).length;

test('each of the 128 predictions has a short answer and a reason, written for a beginner',()=>{
 let n=0;each(({l,a,at})=>{n++;assert.deepEqual(Object.keys(a.answer),['short','why'],at);const {short,why}=a.answer;
  for(const x of[short,why]){assert(x&&x===x.trim(),at);assert.doesNotMatch(x,/['"]|\s-\d|undefined|\s{2}/,at);}
  assert(words(short)<=14,`${at}: the short answer has ${words(short)} words`);assert(why.endsWith('.'),at);assert(words(why)<=60,`${at}: ${words(why)} words`);
  for(const x of why.split(/(?<=[.?!])\s+(?=[A-Z“½])/))assert(words(x)<=30,`${at}: ${words(x)} words in one sentence: ${x}`);
  assert.equal(l.answers,undefined,at+': the list of answers is not left on the lesson');});
 assert.equal(n,128);
});

// The key, written out a second time by hand and lesson by lesson, so an answer that is turned around or stands at the wrong step shows.
const KEY={accounting:[['$200','Not necessarily','stays the same','No.'],['balance sheet','$500 lower','No.','No.'],['debit side','debit','Accounts Receivable','still agree'],['March','No','$300','Yes.'],['Wages Expense','credit','worked in April','$8,000'],['No.','stays at 3.5','uses up $500','North'],['Only the shop','corrected balance','down by $20','agree'],['No.','owes nobody','Still $5,700','$190']],
 'integrated-science':[['No.','0.6','to 0.3','flat slab'],['No.','Boiling','twice','warms'],['10 °C','higher','Warmer','Probably not'],['On land','infrared','the same','example'],['Nine','vibrate','Oxygen','water'],['water in the soil','same number','food','stays the same'],['mirror image','Wider','8 million','Hot water'],['the same','190','eagles away','piglets'],['Twice','Four','SUV','same force'],['away from Earth','15 days','sunset','tilted'],['dark and pale clay mice','No.','More','No, not until'],['75 m','Shorter','Four','in the water'],['100 units','Eight','less energy','leaves as heat'],['cars, factories and plants','sunlight','Alaska','Into the ocean'],['Less','6%','more slowly','check one another'],['No.','quarter','No.','mutation'],['far above 37','a little above','Yes.','nervous system'],['About 6 °C','300 m','shrinks','poles'],['Water','352 g','takes energy','Methane'],['50 °C','20 °C','little','warms slowly'],['One','2+','Al₂O₃','Potassium'],['doubles','twice','high','slower in the cold'],['1.2 °C','two to three','Twice','distant past'],['100 times','From water molecules','decrease','sodium carbonate']]};
test('each short answer is the one a second, hand-written key gives',()=>{
 each(({course,i,j,a,at})=>assert(a.answer.short.includes(KEY[course][i][j]),`${at}: “${a.answer.short}” should say “${KEY[course][i][j]}”`));
});
test('every sum in an answer is right',()=>{
 // Reads "a × b + c = d" wherever it stands in an answer, with × and ÷ before + and −. The one sum with brackets is worked out below.
 const number=x=>x==='½'?.5:x==='¼'?.25:Number(x.replace(/[$,]/g,'')),run=text=>{const t=text.trim().split(/\s+/),out=[number(t[0])];for(let k=1;k<t.length;k+=2){const v=number(t[k+1]);if(t[k]==='×')out.push(out.pop()*v);else if(t[k]==='÷')out.push(out.pop()/v);else out.push(t[k]==='−'?-v:v);}return out.reduce((x,y)=>x+y,0);};
 const N='[$]?(?:\\d[\\d,]*(?:\\.\\d+)?|[½¼])',sum=new RegExp(`(${N}(?: [×÷+−] ${N})+) (=|is about) ([$−]*[\\d,]+(?:\\.(\\d+))?)(%)?`,'g');let found=0; const read=text=>text.replace('1 ÷ (1 − 0.5) = 2','');
 each(({a,at})=>{for(const [whole,left,sign,right,decimals='',percent]of read(a.answer.why).matchAll(sum)){found++;const want=(right.startsWith('−')?-1:1)*number(right.replace('−',''));assert(Math.abs(run(left)*(percent?100:1)-want)<(sign==='='?1e-9:.5*10**-decimals.length),`${at}: ${whole}`);}});
 assert.equal(found,31,'sums read: '+found);
 // Sums in words, in percent or to a limit, which the reader above leaves out. Each stands with the words it belongs to.
 const C=COURSES['integrated-science'].LESSONS,why=(i,j)=>C[i-1].steps[j-1].activity.answer.why;for(const [i,j,said,ok]of[[5,1,'2 carbon + 6 hydrogen + 1 oxygen = 9',2+6+1===9],[6,2,'Before: 12 in the carbon dioxide and 6 in the water, together 18. After: 6 in the sugar and 12 in the oxygen, together 18.',6*2+6===18&&6+6*2===18],[8,2,'Cutting 1,500 in half five times would leave about 47',Math.round(1500/2**5)===47],[10,2,'about 29.5 days, and full moon comes about halfway',Math.round(29.5/2)===15],[15,2,'3% + 3% = 6%',3+3===6],[16,2,'half of one half is one quarter',.5*.5===.25],[23,3,'1 ÷ (1 − 0.5) = 2',1/(1-.5)===2],[6,1,'had lost only about 2 ounces, while the tree had gained about 164 pounds',169-5===164],[24,1,'A fall of 0.1 means about 1.26 times as many',Math.abs(1.26**10-10)<.1]])assert(why(i,j).includes(said)&&ok,`${i}.${j}: ${said}`);
});

// Lesson and step: the model's settings where they are not the starting ones, what its readout has to say, and the same number in the answer.
const MODEL=[
 [1,2,{},/Surface area 600 µm² · Volume 1,000 µm³ · Ratio 0\.6 /,/0\.6/],[1,3,{side:5},/Ratio 1\.2 /,/= 1\.2/],[1,3,{side:20},/Ratio 0\.3 /,/= 0\.3/],[1,4,{side:6},/Ratio 1 /,/6 µm cube has a ratio of 1\./],[1,4,{shape:'flat'},/Ratio 1\.2 /,/10 µm wide but thin, has a ratio of 1\.2/],
 [3,1,{height:1,dewPoint:0},/Crest 10 °C/,/= 10/],[3,3,{},/Far side 30 °C/,/leaves the coast at 20 °C arrives at 30 °C/],[4,3,{co2:556},/about 3 °C/,/adds about 3 °C/],[4,3,{co2:1112},/about 6 °C/,/adds about 3 °C/],
 [5,2,{temperature:-20},/a solid at .* about 592 m/,/Even in a freezer, this motion does not stop/],[5,3,{substance:'oxygen',temperature:-100},/: a gas at/,/at −100 °C it is a gas/],[5,3,{substance:'carbon-dioxide',temperature:-100},/: a solid at/,/Carbon dioxide is still solid/],[5,3,{substance:'ethanol',temperature:-100},/: a liquid at/,/Ethanol is a liquid/],[5,4,{},/about 642 m/,/640 m/],[5,4,{substance:'carbon-dioxide'},/about 411 m/,/410 m/],
 [7,3,{rate:1.25,distance:100},/= 12\.5 km per million years .* about 8 million years old/,/12\.5 km per million years/],
 [8,2,{},/Year 10: 188 foxes/,/about 188 foxes/],[8,3,{plan:'remove'},/Back to 1,000 foxes in year 20/,/1,000 foxes again in year 20/],[8,3,{plan:'release'},/Year 40: 1 fox /,/almost none are left in year 40/],
 [9,1,{mass:1000},/1,000 kg at 50 km\/h .* kinetic energy 96\.5 kJ/,/twice the mass has twice the energy/],[9,1,{mass:2000},/2,000 kg at 50 km\/h .* kinetic energy 193 kJ/,/twice the mass has twice the energy/],[9,2,{},/Braking distance 13\.8 m/,/13\.8 m/],[9,2,{speed:100},/Braking distance 55\.1 m/,/55\.1 m/],[9,3,{mass:1000},/force 7 kN/,/three times the force/],[9,3,{mass:3000},/force 21 kN/,/three times the force/],
 [11,3,{},/1% at the start .* more than half from generation 95/,/start at 1% .* after 95 generations if the advantage is 5%/],[11,3,{advantage:1},/never more than half within 200 generations/,/more than 200 generations/],[12,1,{},/wavelength 75 m/,/= 75/],[12,2,{medium:'air'},/wavelength 17\.2 m/,/about 17 m/],[12,3,{amplitude:2},/energy 4 times/,/= 4/],
 [13,1,{},/Small meat-eaters 100 /,/which is 100/],[13,2,{},/Larger meat-eaters 10 /,/gets 80 units instead of 10/],[13,2,{efficiency:20},/Larger meat-eaters 80 /,/gets 80 units instead of 10/],[14,3,{station:'utqiagvik'},/swing about 18 ppm/,/18 ppm in Alaska/],[14,3,{station:'south-pole'},/swing about 1\.2 ppm/,/1\.2 ppm at the South Pole/],[15,2,{split:30},/\(5\.9%\)/,/5\.9%/],
 [17,1,{air:40,feedback:'none'},/40\.2 °C/,/about 40 °C after two hours/],[17,2,{air:40},/37\.7 °C/,/37\.7 °C/],[17,3,{air:0,feedback:'strong'},/36\.6 °C/,/36\.6 °C with strong/],[17,3,{air:0,feedback:'weak'},/33\.8 °C/,/33\.8 °C with weak/],[18,2,{warming:2},/moved up 308 m/,/0\.31 km/],
 [19,1,{},/100 g of methane .* \+ 225 g of water/,/leave the flame as water vapor/],[19,4,{},/54\.9 g/,/55 g of carbon dioxide for methane/],[19,4,{fuel:'octane'},/69\.4 g/,/69 g for octane/],[19,4,{fuel:'ethanol'},/71\.3 g/,/71 g for ethanol/],[20,2,{coldMass:400},/both at 40 °C/,/40 °C/],[20,3,{object:'iron'},/both at 25\.8 °C/,/26 °C/],
 [22,2,{},/10 °C warmer: 1\.92 × faster/,/1\.92 times/],[22,3,{barrier:'40',temperature:55},/: 4\.37 ×/,/4 times as large with 40/],[22,3,{barrier:'80',temperature:55},/: 19\.1 ×/,/19 times as large with 80/],[22,4,{barrier:'80',temperature:5},/: 0\.1 ×/,/one tenth/],
 [24,3,{},/21\.6% fewer/,/22% fewer at 420 ppm/],[24,4,{co2:1000,added:220},/Carbonate ions 264 /,/220 µmol/],[24,4,{co2:280},/Carbonate ions 262 /,/220 µmol/]];
test('a number that a science answer takes from the model is what the model shows',()=>{
 const C=COURSES['integrated-science'],seen=new Set();
 for(const [i,j,set,readout,answer]of MODEL){const l=C.LESSONS[i-1],at=`${i}.${j} ${JSON.stringify(set)}`,why=l.steps[j-1].activity.answer.why;for(const k of Object.keys(set))assert(k in l.defaults,at);
  assert.match(Graphs.lab('integrated-science',i-1,{...l.defaults,...set}).readout,readout,at);assert.match(why,answer,at);seen.add(i+'.'+j);}
 each(({course,i,j,a})=>{if(course==='integrated-science'&&/the model/i.test(a.answer.why)&&/\d/.test(a.answer.why)&&!seen.has(`${i+1}.${j+1}`))assert.deepEqual(`${i+1}.${j+1}`,'2.1','an answer that names the model is checked against it');});
 // 14.4 gives the model's yearly rise as a fact, and the question that 23.4 asked before takes its numbers from the model.
 const at=i=>Graphs.lab('integrated-science',i-1,C.LESSONS[i-1].defaults).readout;assert.match(at(14),/rise about 2\.5 ppm a year/);assert.match(C.LESSONS[13].steps[3].activity.given,/only about 2\.5 ppm a year/);assert.match(at(23),/adds 64\.3% of the round before .* 2\.8 times the first warming/);assert.match(C.LESSONS[22].steps[3].activity.earlier[0].answer.why,/64% .* 2\.8 times/);
 // 18.1 gives the cooling for each kilometer; the model uses it the other way round: how far up 2 °C of warming moves the band.
 const up=Graphs.lab('integrated-science',17,{...C.LESSONS[17].defaults,warming:2}).readout.match(/moved up (\d+) m/);assert(C.LESSONS[17].steps[0].activity.answer.why.includes(`about ${(2000/Number(up[1])).toFixed(1)} °C for each kilometer`));
 // 2.1 names no number of the model but its first rise; 10.2 and 24.1 are the same numbers as in the models they belong to.
 assert.match(Graphs.lab('integrated-science',9,{...C.LESSONS[9].defaults,day:15}).readout,/full moon/);
});
test('a number in an accounting answer is what the model of its lesson shows',()=>{
 const M=require('../assets/accounting-models.js'),L=COURSES.accounting.LESSONS,k=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US'),why=(i,j)=>{const a=L[i-1].steps[j-1].activity.answer;return a.short+' '+a.why;},says=(i,j,...xs)=>{for(const x of xs)assert(why(i,j).includes(x),`${i}.${j} should say ${x}`);};
 const shop=(x,set={})=>M.readShop(x,{...L[5].defaults,...set}),south=shop(M.SOUTH,{revenue:5000});says(6,1,k(south.net),south.margin*100+'%');assert.equal(south.margin,shop(M.NORTH).margin);
 const waits=shop(M.SOUTH,{collected:0});assert.equal(waits.ratio,shop(M.SOUTH).ratio);says(6,2,String(waits.ratio),k(waits.cash),k(waits.due));const half=shop(M.SOUTH,{collected:50});assert(half.operating<0);says(6,3,k(half.operating).replace('−',''),`= ${k(half.operating).replace('$','')}.`);
 const two=set=>Graphs.lab('accounting',1,{...L[1].defaults,...set}).readout,d=L[1].defaults,owed=k(d.revenue*(100-d.collected)/100);assert.match(two({}),/Net income = \$1,500 · Cash from operating = −\$500 /);assert.match(two({collected:100}),/Net income = \$1,500 · Cash from operating = \$1,500 /);says(2,4,owed+' more cash',owed+' less');assert(L[1].steps[3].activity.given.includes(`does ${k(d.revenue)} of repairs. Customers pay ${k(d.revenue*d.collected/100)} of that this month, and they will pay the other ${owed} next month.`));
 const A=require('../assets/accounting-core.js'),first=A.totals([M.OPEN]),cash=A.balances([M.OPEN]).cash;assert(cash<first.equity);says(1,2,`Before anything happens in the model, ${k(first.equity)} belongs to the owner, but the shop has only ${k(cash)} of cash.`,k(20000-9000));
 const c=L[4].defaults,april=M.aprilEntries(c),net=A.incomeStatement(april).netIncome,start=A.balances(april).capital,end=A.balances([...april,...M.closed({...c,stage:'all'})]).capital;assert.equal(A.balanceSheet(april).equity,end);says(5,3,`${k(net)} of net income`,`took out ${k(c.withdrawals)}`,`= ${k(end-start).slice(1)}.`,`already ${k(end)} before the closing`);assert(L[4].steps[2].activity.predict.includes(`from ${k(start)} to ${k(end)}. When did the owner’s part of the shop grow by this ${k(end-start)}:`));
 const u=M.unpaidBills(L[7].defaults);says(8,3,k(6000-u.giveUp.lines[0].amount),k(u.estimate.lines[0].amount-u.giveUp.lines[0].amount));says(8,4,k(u.again.lines[0].amount),k(L[7].defaults.later*L[7].defaults.rate/100));
});

// Plays the first lesson of a course up to its first step.
function begin(course){const map=new Map(),h=harness(course,map);h.click('start');h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();return h;}
const ask=h=>h.app.querySelector('[data-q-answer]'),open=h=>h.app.events.click({target:ask(h)}),shown=h=>h.app.querySelector('#q-answer-step'),events=h=>h.saved().events.filter(e=>e.type==='step_answer_shown');
for(const course of Object.keys(COURSES))test(course+': the answer is offered once a prediction is saved, opens at once, and stays open',()=>{
 const h=begin(course),L=h.C.LESSONS[0],esc=x=>x.replace(/&/g,'&amp;'),html=()=>h.app.innerHTML;
 assert(!ask(h),'no link before the prediction');assert(!html().includes(esc(L.steps[0].activity.answer.why)));h.click('save-step-prediction');assert(!ask(h),'an empty prediction opens nothing');
 h.input('stepPrediction','My own words');h.click('save-step-prediction');assert.equal(ask(h).textContent||F.ASK,F.ASK);assert(html().includes(F.ASK));assert(!shown(h)&&!html().includes(esc(L.steps[0].activity.answer.why)),'the answer waits until it is asked for');assert.equal(events(h).length,0);
 open(h);assert(shown(h));assert(!ask(h),'the link gives way to the answer');assert(html().includes('Here is the answer.')&&html().includes(esc(L.steps[0].activity.answer.short))&&html().includes(esc(L.steps[0].activity.answer.why)));assert(html().includes('My own words'),'the prediction stays beside it');
 assert.deepEqual(events(h).map(({at,...e})=>e),[{type:'step_answer_shown',lesson:L.id,step:0}]);
 // The next step has a question of its own; "I'm not sure yet" is offered the answer as well.
 h.click('next-step');assert(!ask(h)&&!shown(h));h.click('skip-step-prediction');assert(ask(h)&&!shown(h));
 h.click('prev-step');assert(shown(h),'an opened answer stays open');h.click('next-step');assert(ask(h)&&!shown(h),'and opens no other');
 const again=harness(course,h.map);assert(again.E.hydrate(h.saved()),'the record still opens');assert(shown(again)&&!ask(again),'step 1 comes back with its answer open');again.click('next-step');assert(ask(again)&&!shown(again),'and step 2 still offers its own');
 assert.doesNotMatch(html(),/optional/i);
});
test('the feedback and the report set each prediction beside its answer, and the record keeps only what the learner wrote',()=>{
 for(const course of Object.keys(COURSES)){const map=new Map(),h=harness(course,map),all=h.C.LESSONS;h.click('start');
  for(const [n,l]of all.entries()){if(n)h.click('continue');h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();
   for(let j=0;j<4;j++){if(j===1)h.click('skip-step-prediction');else{h.input('stepPrediction',`My own words ${n} ${j}`);h.click('save-step-prediction');}h.click('next-step');}
   assert(!h.app.innerHTML.includes('step-prediction-answer'),'not beside the questions that follow');
   for(const t of l.checks){h.choose(t.correct[0]);h.input('explanation','Because of '+t.id);h.submit();h.submit();}
   assert.equal(h.app.all().filter(x=>x.classList.contains('step-prediction-answer')).length,4,`${course} ${n+1}`);for(const s of l.steps)assert(h.app.innerHTML.includes(s.activity.answer.why),`${course} ${n+1}`);}
  h.click('continue');assert.equal(h.saved().view,'summary');const text=JSON.parse(map.get('cluevera_saved_reports_v1')).items[0].versions.at(-1).payload.reportText,record=JSON.stringify(h.saved());
  for(const [n,l]of all.entries())for(const [j,s]of l.steps.entries()){const {short,why}=s.activity.answer,said=j===1?'Not sure yet.':`My own words ${n} ${j}`;assert(text.includes(`- ${s.activity.predict} ${said}\n  Answer: ${/[.!?]$/.test(short)?short:short+'.'} ${why}\n`),`${course} ${n+1}.${j+1}`);assert(!record.includes(why),'answers are not copied into the record');}
  assert.deepEqual(h.saved().lessons.map(x=>x.stepPredictions.map(p=>p.text||p.unsure)),all.map((l,n)=>[0,1,2,3].map(j=>j===1?true:`My own words ${n} ${j}`)));assert(h.E.hydrate(h.saved()));}
});
test('clearing a lesson closes the answers that were opened in it, and no others',()=>{
 const C=COURSES['integrated-science'],E=require('../assets/course-engine.js').create(C),state=E.fresh();for(const n of[0,1])E.log(state,'step_answer_shown',{lesson:C.LESSONS[n].id,step:0});state.lessonIndex=0;
 E.clearLesson(state,0);assert.deepEqual(state.events.filter(e=>e.type==='step_answer_shown').map(e=>e.lesson),[C.LESSONS[1].id]);
});

// Questions that were replaced (review/step-questions-20270102.md). Whoever answered the earlier one keeps it, with its answer.
const FIRST=[['integrated-science',7,1,'If new seafloor forms at the ridge and moves away, where is the youngest rock?','At the ridge'],['integrated-science',14,1,'In which part of the year does the carbon dioxide in northern air fall?','From about May to September'],['integrated-science',24,2,'As carbon dioxide in the air rises, does seawater’s pH rise or fall?','It falls.']];
const MORE=[['accounting',2,4,'Net income is $1,500 this month. Must cash from operating be $1,500 too?','No.'],
 ['integrated-science',4,1,'If more energy comes in than goes out, what happens to Earth’s temperature?','It rises.'],['integrated-science',5,2,'Water is heated from 0 °C to 100 °C. Do its molecules move faster, slower or at the same speed?','Faster'],['integrated-science',6,1,'Where does most of the mass of dry wood come from: the soil, the water or the air?','The air'],['integrated-science',9,1,'A car’s speed doubles from 50 km/h to 100 km/h. How many times as much kinetic energy does it have?','Four times as much'],['integrated-science',11,1,'On a dark lava flow, which mice are more likely to survive and have young?','The dark mice'],['integrated-science',14,2,'When plants photosynthesize more than living things respire, does the carbon dioxide in the air go up or down?','Down'],['integrated-science',16,1,'Can a plant with purple flowers carry the white allele?','Yes.'],['integrated-science',18,1,'If the climate warms, will a species’ band of elevations move up or down?','Up'],['integrated-science',19,1,'Does burning 100 g of methane make more or less than 100 g of carbon dioxide?','More'],['integrated-science',24,1,'Surface seawater’s pH falls from 8.2 to 8.1. By what share does its hydrogen ion concentration rise?','By about 26%']];
// Two whose answer stood in the model of the lesson, which opens with step 1 (review/model-answers-early-20270102.md).
const THIRD=[['accounting',1,2,'A shop has $8,000 of assets and owes $3,000. How much of it belongs to the owner?','$5,000'],['accounting',5,3,'A shop writes its closing entries. Does its cash go up, go down or stay the same?','It stays the same.']];
// Four whose answer stood in the model or in an earlier text, and could not be kept back there.
const FOURTH=[['integrated-science',3,4,'Which side of the range would you expect to have taller forests?','The western side, which faces the wind'],['integrated-science',11,2,'Is the dark-fur mutation helpful, harmful or neutral?','It depends on the ground.'],['integrated-science',14,4,'Does the yearly cycle cancel out the long-term rise?','No.'],['integrated-science',23,4,'Why does the warming level off rather than grow forever?','Because each round adds less than the round before']];
const REPLACED=[...FIRST,...MORE,...THIRD,...FOURTH],stepOf=(course,i,j)=>COURSES[course].LESSONS[i-1].steps[j-1].activity;
test('the questions that were replaced are new ones, and the earlier wordings are kept unchanged',()=>{
 const found=[];each(({course,i,j,a})=>{if(a.earlier){found.push([course,i+1,j+1,a.earlier[0].predict,a.earlier[0].answer.short]);
  assert.equal(a.version,a.earlier.length+1);a.earlier.forEach((e,k)=>{assert.equal(e.version,k+1);assert(e.predict!==a.predict&&e.answer.why!==a.answer.why);});}else assert(!('version'in a)&&!('earlier'in a));});
 const sorted=x=>x.map(y=>JSON.stringify(y)).sort();assert.deepEqual(sorted(found),sorted(REPLACED));
 const sha=list=>require('node:crypto').createHash('sha256').update(JSON.stringify(list.map(([course,i,j])=>stepOf(course,i,j).earlier))).digest('hex');
 assert.equal(sha(FIRST),'fa3c86b843bfd0779a1461aa19e6be95b5df1196a22a9d50b8dd172ef9b03265','an earlier question or its answer was changed');
 assert.equal(sha(MORE),'5b99f0e0f7e1e91a6386eb5325bf3d4ab4f37098d7667191d47f22105c3fa98d','an earlier question or its answer was changed');
 assert.equal(sha(THIRD),'b26fe4fa5e9934f73a6b56b898468ad064c952fdb087a726e2a12ca5adf3e439','an earlier question or its answer was changed');
 assert.equal(sha(FOURTH),'39e3007ca9e4ef374ae06d094f140d5c79aec9ddb0caddf43c2963b093b984e6','an earlier question or its answer was changed');
 // What the learner has met before the question does not give its answer: the goal, the opening question of the lesson with
 // its choices and explanation, the earlier steps, and the title of the step itself.
 const NO=[['integrated-science',7,1,/mirror|symmetr|both sides/i],['integrated-science',14,1,/Mauna|cit(y|ies)|cars|factor|station|measure/i],['integrated-science',24,2,/H₂O|from the water|carbonic/i],['accounting',2,4,/already counted|counts? only once|next month’s net income|nothing new/i],
  ['integrated-science',4,1,/\bland\b|ocean|evaporat/i],['integrated-science',5,2,/\bice\b|vibrat|in place|solid/i],['integrated-science',6,1,/dried|furnace|wet|weigh/i],['integrated-science',9,1,/(twice|double|doubling) the mass|mass doubles/i],['integrated-science',11,1,/Florida|\btest|experiment|count/i],['integrated-science',14,2,/sunlight|light energy|stored?\b|wood/i],['integrated-science',16,1,/enough|hidden purple|dominant/i],['integrated-science',18,1,/6\.5|6 °C|kilometer/i],['integrated-science',19,1,/water|H₂O|hydrogen/i],['integrated-science',24,1,/\b100\b|factor|10 times/i],
  ['accounting',1,2,/pile|drawer|necessarily|all the assets/i],['accounting',5,3,/already|richer|poorer|up to date|before the closing|owner’s equity/i],
  ['integrated-science',3,4,/\bgenes?\b|garden|same plant|depends on/i],['integrated-science',11,2,/other genes?|another gene|several genes|different genes?|evolved|twice/i],['integrated-science',14,4,/tak(e|es|en) (it |carbon dioxide )?up|into the ocean|dissolv|\bsoil/i],['integrated-science',23,4,/\bpast\b|long ago|ice ages?|1800s|measurements|IPCC/i]];
 assert.deepEqual(sorted(NO.map(x=>x.slice(0,3))),sorted(REPLACED.map(x=>x.slice(0,3))));
 for(const [course,i,j,no]of NO){const l=COURSES[course].LESSONS[i-1];assert.doesNotMatch([l.predict.prompt,...l.predict.options.map(o=>o.label),l.predict.explanation,l.title,l.goal,...l.steps.slice(0,j-1).map(s=>[s.activity.given,s.text,s.activity.answer.short,s.activity.answer.why].join(' ')),l.steps[j-1].title].join(' '),no,`${course} ${i}.${j}`);}
});
const phase=(h,name)=>{if(h.saved().stage===name)return;const b=h.app.all().find(x=>x.dataset.action==='phase'&&x.dataset.phase===name);assert(b&&!b.disabled,name);h.app.events.click({target:b});};
const play=course=>{const map=new Map();return{map,h:harness(course,map)};},recordKey=(course,map)=>[...map].find(([,v])=>{try{return JSON.parse(v).lessons?.length===COURSES[course].LESSONS.length;}catch{return false;}})[0];
// Opens a step of a lesson whose opening question is answered.
function at(h,i,j){h.click('open',i-1);if(h.app.innerHTML.includes('answer-form')&&h.saved().stage==='predict'){h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();}for(let k=1;k<j;k++){if(h.app.innerHTML.includes('id="step-prediction"'))h.click('skip-step-prediction');h.click('next-step');}}
for(const [course,i,j,question,short]of REPLACED)test(`${course} ${i}.${j}: a prediction saved before the change stays with the question it answered`,()=>{
 const {map,h}=play(course),a=stepOf(course,i,j),old=a.earlier[0],html=()=>h.app.innerHTML;h.click('start');at(h,i,j);
 assert(html().includes(a.predict)&&!html().includes(question),'a learner who has not answered yet meets the new question');
 h.input('stepPrediction','My own words');h.click('save-step-prediction');const p=h.saved().lessons[i-1].stepPredictions[j-1];assert.equal(p.version,2);assert.equal(h.saved().events.filter(e=>e.type==='step_prediction_saved').at(-1).version,2);
 open(h);assert(html().includes(a.predict)&&html().includes(a.answer.why)&&!html().includes(question)&&!html().includes('different question'));
 // The same record as the page wrote it before the change: no version.
 const before=h.saved();delete before.lessons[i-1].stepPredictions[j-1].version;map.set(recordKey(course,map),JSON.stringify(before));
 const again=harness(course,map),page=()=>again.app.innerHTML;assert(again.E.hydrate(before),'the record still opens');if(again.saved().view!=='lesson')again.click('start');
 for(let k=0;k<4&&!page().includes(question);k++)again.click('step',j-1);
 assert(page().includes(question)&&page().includes('My own words')&&page().includes(old.answer.short)&&page().includes(old.answer.why),'the earlier question and its answer');
 assert(!page().includes(a.predict)&&!page().includes(a.answer.why),'and not the new ones');assert(page().includes('This step asked a different question when you answered.'));
 assert.deepEqual(again.saved().lessons[i-1].stepPredictions,before.lessons[i-1].stepPredictions,'the record is not rewritten');
 // Clearing the lesson brings the new question.
 again.E.clearLesson(before,i-1);assert.equal(before.lessons[i-1].stepPredictions,undefined);
});
for(const course of Object.keys(COURSES))test(course+': the feedback page and the report show earlier predictions with their own questions',()=>{
 const mine=REPLACED.filter(x=>x[0]===course),{map,h}=play(course),all=COURSES[course].LESSONS,isOld=new Map(mine.map(([,i,j,question])=>[i+'.'+j,question]));h.click('start');
 for(const [n,l]of all.entries()){if(n)h.click('continue');h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();
  for(let j=0;j<4;j++){h.input('stepPrediction',`My own words ${n} ${j}`);h.click('save-step-prediction');h.click('next-step');}for(const t of l.checks){h.choose(t.correct[0]);h.input('explanation','Because of '+t.id);h.submit();h.submit();}}
 const record=h.saved();assert.equal(record.lessons.flatMap(x=>x.stepPredictions).filter(p=>p.version).length,mine.length);
 for(const x of record.lessons)for(const p of x.stepPredictions)delete p.version;map.set(recordKey(course,map),JSON.stringify(record));
 const again=harness(course,map);if(again.saved().view!=='lesson')again.click('start');
 for(const n of new Set(mine.map(x=>x[1]-1))){again.click('open',n);phase(again,'review');const text=again.app.innerHTML;for(const [j,s]of all[n].steps.entries()){const q=isOld.get(`${n+1}.${j+1}`),a=q?s.activity.earlier[0]:s.activity;assert(text.includes(a.predict)&&text.includes(a.answer.why),`${n+1}.${j+1}`);if(q)assert(!text.includes(s.activity.predict)&&!text.includes(s.activity.answer.why),`${n+1}.${j+1}`);}assert.equal(text.split('This step asked a different question').length-1,mine.filter(x=>x[1]===n+1).length);}
 again.click('open',all.length-1);phase(again,'review');again.click('continue');assert.equal(again.saved().view,'summary');const report=JSON.parse(map.get('cluevera_saved_reports_v1')).items[0].versions.at(-1).payload.reportText;
 for(const [,i,j,question,short]of mine){const a=stepOf(course,i,j);assert(report.includes(`- ${question} (earlier question) My own words ${i-1} ${j-1}\n  Answer: ${/\.$/.test(short)?short:short+'.'} ${a.earlier[0].answer.why}\n`),`${i}.${j}`);assert(!report.includes(a.predict),`${i}.${j}`);}
 assert.equal(report.split('(earlier question)').length-1,mine.length);
});
// A lesson's model opens with its first step and stays for the others, so what it shows then must not answer a later prediction.
test('the closing model keeps back what answers steps 3 and 4 until they are predicted, and shows everything after that',()=>{
 const l=COURSES.accounting.LESSONS[4],plain=x=>[x.graph.replace(/<[^>]+>/g,' '),x.readout,x.formula,x.note].join(' '),show=(s,p)=>{const x=Graphs.lab('accounting',4,s,p);return{...x,graph:x.graph.replace(/model-\d+/g,'model')};},states=[];
 for(const [stage]of l.controls[0].options){states.push({...l.defaults,stage});for(const c of l.controls.slice(1))for(let v=c.min;v<=c.max;v+=c.step)states.push({...l.defaults,stage,[c.name]:v});}assert(states.length>60);
 const three=/balance sheet|owner’s equity|already/i,four=/May 31|In the accounts|mix April with May|straight from the accounts/;
 for(const s of states){const at=JSON.stringify(s),all=show(s);assert.match(plain(all),three,at);assert.match(plain(all),four,at);
  for(const p of[[true,false,false,false],[true,true,false,false]]){const x=plain(show(s,p));assert.doesNotMatch(x,three,at);assert.doesNotMatch(x,four,at);assert.match(x,/All accounts on April 30/);assert.match(x,/Step 4 adds one more table here: the same accounts at the end of May\./);}
  const at3=show(s,[true,true,true,false]);assert.match(plain(at3),three,at);assert.doesNotMatch(plain(at3),four,at);assert.equal(at3.readout,all.readout);assert.equal(at3.note,all.note);
  assert.deepEqual(show(s,[true,true,true,true]),all,at);assert.match(plain(show(s,[true,false,false,true])),four,at);assert.doesNotMatch(show(s,[true,false,false,true]).readout,three,at);}
 // The $8,000 that step 4 asks for stands nowhere before it, but for one stage in which Owner’s Capital happens to be $8,000.
 for(const stage of['before','revenue','all'])assert.doesNotMatch(plain(show({...l.defaults,stage},[true,true,true,false])),/8,000/,stage);
});
for(const how of['save-step-prediction','skip-step-prediction'])test('on the page the two parts open with their own steps: '+how,()=>{
 const {map,h}=play('accounting'),lab=(h)=>['lab-graphs','live-readout','lab-note'].map(id=>{const e=h.app.querySelector('#'+id);return e.innerHTML||e.textContent;}).join(' '),guess=()=>{if(how[1]==='a')h.input('stepPrediction','My own words');h.click(how);},seen=(page=h)=>[/balance sheet/.test(lab(page)),/May 31/.test(lab(page))];
 h.click('start');h.click('open',4);h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();
 const want=[[false,false],[false,false],[true,false],[true,true]];for(let j=0;j<4;j++){if(j)h.click('next-step');guess();assert.deepEqual(seen(),want[j],'step '+(j+1));}
 // They stay open for the earlier steps and after a reload, and close again with a cleared lesson.
 h.click('step',0);assert.deepEqual(seen(),[true,true]);const again=harness('accounting',map);if(again.saved().view!=='lesson')again.click('start');again.click('step',0);assert.deepEqual(seen(again),[true,true]);
 const record=again.saved();again.E.clearLesson(record,4);map.set(recordKey('accounting',map),JSON.stringify(record));const fresh=harness('accounting',map);if(fresh.saved().view!=='lesson')fresh.click('start');if(fresh.saved().lessonIndex!==4)fresh.click('open',4);if(fresh.saved().stage==='predict'){fresh.choose('unsure');fresh.input('explanation','First idea');fresh.submit();fresh.submit();}fresh.click('skip-step-prediction');assert.deepEqual(seen(fresh),[false,false]);
});
// Integrated Science. Lesson, step, and words that stand in the model only from that step on, at every setting
// (review/model-answers-early-20270102.md). Lines that say what a step adds are read apart from the rest.
const HELD=[[1,2,/ratio|each unit of volume/i],[2,2,/334|2,256|Energy for each stage|Boil the water away/],[3,3,/far side −?\d|dew point −?[\d.]+ °C(?! at the)|warms 10 °C|overstates|Far side/],[4,3,/doubling|log₂/],[6,2,/Atoms before and after/],[8,2,/eagles taking|taken by eagles|Eagles arrive|hunt/],[8,3,/plan|chance|released|captive|(?:below|back to) 1,000/i],
 [9,2,/distance|braking/i],[10,2,/14\.8|cos\(/],[10,3,/Rises at|Rising time/],[12,3,/energy/i],[15,2,/2 × rate|Expected share|Each lineage changed|\(−?[\d.]+%\)/],[16,2,/expected|1\/4|×|Punnett/i],[16,3,/count(ed|s)|sample/i],[18,2,/move[sd]? up|After [\d.]+ °C:/i],[18,3,/Area left|area is left|% of today|summit − bottom/],
 [19,3,/bond/i],[19,4,/per megajoule/],[22,2,/10 °C warmer/],[24,3,/CO₃²⁻|carbonate ion|less carbonate/i],[24,4,/sodium carbonate/i]];
const text=x=>[x.graph.replace(/<[^>]+>/g,' '),x.readout,x.formula,x.note].join(' ').replace(/\s+/g,' '),adds=/Step (\d) (?:adds|changes|draws|shows|compares|crosses) [^.]*\. ?/g;
// Every combination of a lesson's settings, or every setting of each control with the others at both ends.
function settings(l){const all=l.controls.map(c=>c.options?c.options.map(([v])=>v):Array.from({length:Math.round((c.max-c.min)/c.step)+1},(_,k)=>Number((c.min+k*c.step).toFixed(6)))),out=[];
 const walk=(k,s,lists)=>{if(k===lists.length){out.push(s);return;}for(const v of lists[k])walk(k+1,{...s,[l.controls[k].name]:v},lists);};
 if(all.reduce((n,v)=>n*v.length,1)<=400)walk(0,{...l.defaults},all);else for(let k=0;k<all.length;k++)walk(0,{...l.defaults},all.map((v,m)=>m===k?v:[...new Set([v[0],l.defaults[l.controls[m].name],v.at(-1)])]));return out;}
const P=(...on)=>[1,2,3,4].map(s=>on.includes(s));
for(const n of new Set(HELD.map(x=>x[0])))test(`science lesson ${n}: the model keeps back what answers a later prediction`,()=>{
 const l=COURSES['integrated-science'].LESSONS[n-1],parts=HELD.filter(x=>x[0]===n),same=x=>({...x,graph:x.graph.replace(/(model|clip|cloud)-\d+/g,'$1')}),show=(s,p)=>same(Graphs.lab('integrated-science',n-1,s,p)),seen=new Map(parts.map(([,step])=>[step,0]));
 // With chance on, lesson 8 draws 1,000 islands for each setting: fewer of them are read.
 const states=settings(l).filter((s,k)=>n!==8||s.chance==='off'||k%23===0);assert(states.length>=6);
 for(const s of states){const at=JSON.stringify(s),all=show(s);assert.doesNotMatch(text(all),adds,at);
  for(const [,step,words]of parts)if(words.test(text(all)))seen.set(step,seen.get(step)+1);
  for(let upTo=1;upTo<=4;upTo++){const open=show(s,P(...[1,2,3,4].slice(0,upTo))),said=text(open),rest=said.replace(adds,''),closed=parts.filter(([,step])=>step>upTo);
   assert.doesNotMatch(said,/undefined|NaN|null|  /,at);assert.deepEqual([...said.matchAll(adds)].map(m=>Number(m[1])),closed.map(x=>x[1]),at+' tells what each later step adds');
   for(const [,step,words]of closed)assert.doesNotMatch(rest,words,`${at}: step ${upTo} is open, step ${step} is not`);
   if(!closed.length)assert.deepEqual(open,all,at);}
  // A control that is not there yet changes nothing, whatever it was set to before.
  for(const c of l.controls.filter(c=>c.from))for(const v of c.options?c.options.map(([v])=>v):[c.min,c.max])if(v!==s[c.name])assert.deepEqual(show({...s,[c.name]:v},P(...[1,2,3,4].slice(0,c.from-1))),show(s,P(...[1,2,3,4].slice(0,c.from-1))),`${at}: ${c.name} ${v} before step ${c.from}`);
  // Whoever goes ahead to a later step finds everything that the step and the ones before it need.
  assert.deepEqual(show(s,P(1,4)),all,at);assert.deepEqual(show(s,P(4)),all,at);}
 for(const [step,count]of seen)assert(count>=states.length/4,`the words of step ${step} do appear later: ${count} of ${states.length}`);
});
test('the lines that say what a later step adds do not answer that step',()=>{
 // A second reader took the answer of 18.3 (the area shrinks) from a line that said "how much of its area is left".
 const lines=COURSES['integrated-science'].LESSONS.flatMap((l,i)=>[...Graphs.lab('integrated-science',i,l.defaults,P(1)).note.matchAll(adds)].map(m=>[i+1,Number(m[1]),m[0].trim()]));
 assert.deepEqual(lines.map(x=>x.slice(0,2)),HELD.map(x=>x.slice(0,2)));
 for(const [n,step,line]of lines){assert.doesNotMatch(line,/\b(left|shrink|smaller|larger|more|less|fewer|faster|slower|warmer|drier|higher|lower|same number|quarter|half|double|eagles away)\b(?! does)/i,line);const a=COURSES['integrated-science'].LESSONS[n-1].steps[step-1].activity.answer.short.replace(/\W+$/,'');assert(!line.toLowerCase().includes(a.toLowerCase()),line);}
});
test('before step 2 of lesson 16 the picture shows the two parents, not the square that answers step 2',()=>{
 const show=(a,b,p)=>Graphs.lab('integrated-science',15,{parent1:a,parent2:b,offspring:'20',sample:1},p),words=x=>x.graph.replace(/<[^>]+>/g,' ').replace(/\s+/g,' ');
 for(const a of['PP','Pp','pp'])for(const b of['PP','Pp','pp']){const x=show(a,b,P(1)),color=g=>g==='pp'?'white':'purple';assert.match(words(x),new RegExp(`First parent ${a}: ${color(a)} flowers\\. Second parent ${b}: ${color(b)} flowers\\.`));assert.equal((x.graph.match(/<rect /g)||[]).length,4,'two alleles for each parent');assert.equal((x.graph.match(/r="16" fill="#ffffff"/g)||[]).length,5*[a,b].filter(g=>g==='pp').length);
  // From step 2 on, one box for each pair of alleles, and never the parents' flowers.
  assert((show(a,b,P(1,2)).graph.match(/width="70" height="70"/g)||[]).length===4);assert.doesNotMatch(show(a,b,P(1,2)).graph,/Two parent plants/);}
});
test('a line that would show what is ahead is drawn only up to the setting until its step',()=>{
 const L=COURSES['integrated-science'].LESSONS,ends=x=>{const d=x.graph.match(/<path d="(M[^"]+)" clip-path/)[1].match(/-?[\d.]+ -?[\d.]+/g);return[Number(d[0].split(' ')[0]),Number(d.at(-1).split(' ')[0]),d.length];},dot=x=>Number(x.graph.match(/<circle cx="([\d.]+)"[^>]*r="5"/)[1]);
 for(const [n,key,step,values]of[[2,'energy',2,[20,50,60,200,400]],[4,'co2',3,[300,426,556,900]],[22,'temperature',2,[10,25,40]]])for(const v of values){const s={...L[n-1].defaults,[key]:v},shut=Graphs.lab('integrated-science',n-1,s,P(1)),open=Graphs.lab('integrated-science',n-1,s);
  assert(ends(shut)[1]<=dot(shut)+.1&&ends(shut)[1]>dot(shut)-2.5,`${n} ${v}: the line ends at the dot, ${ends(shut)[1]} and ${dot(shut)}`);assert(ends(open)[1]>dot(open)+2.5,`${n} ${v}: the whole line`);assert.deepEqual(Graphs.lab('integrated-science',n-1,s,P(1,step)).readout,open.readout);}
});
for(const how of['save-step-prediction','skip-step-prediction'])test('on the science page a control that answers a later step comes with that step: '+how,()=>{
 const L=COURSES['integrated-science'].LESSONS,late=L.flatMap((l,i)=>l.controls.filter(c=>c.from).map(c=>[i+1,c.name,c.from]));assert.deepEqual(late,[[8,'eagles',2],[8,'plan',3],[8,'start',3],[8,'chance',3],[9,'road',2],[9,'view',2],[16,'offspring',3],[16,'sample',3],[24,'added',4]]);
 for(const n of new Set(late.map(x=>x[0]))){const {map,h}=play('integrated-science'),l=L[n-1],names=(page=h)=>page.app.all().filter(x=>x.dataset.lab).map(x=>x.dataset.lab),want=upTo=>l.controls.filter(c=>!c.from||c.from<=upTo).map(c=>c.name),note=()=>h.app.querySelector('#lab-note').textContent;
  h.click('start');h.click('open',n-1);h.choose('unsure');h.input('explanation','First idea');h.submit();h.submit();
  for(let j=1;j<=4;j++){if(j>1)h.click('next-step');assert.deepEqual(names(),[],'the model waits');if(how[1]==='a')h.input('stepPrediction','My own words');h.click(how);assert.deepEqual(names(),want(j),`${n}.${j}`);assert.equal(/Step \d [a-z]+s /.test(note()),HELD.some(x=>x[0]===n&&x[1]>j),`${n}.${j}`);
   // Going back to the starting settings works with the controls that are there.
   const reset=h.app.all().some(x=>x.dataset.action==='reset-lab'),told=()=>/Controls explore the example/.test(h.app.innerHTML);assert.equal(reset,want(j).length>0,`${n}.${j} reset`);assert.equal(told(),reset);
   if(reset){h.click('reset-lab');assert.deepEqual(names(),want(j));assert.deepEqual(h.saved().labs[n-1],l.defaults);}}
  h.click('step',0);assert.deepEqual(names(),want(4));const again=harness('integrated-science',map);if(again.saved().view!=='lesson')again.click('start');again.click('step',0);assert.deepEqual(names(again),want(4),'after a reload');
 }
});
test('a lesson that was never opened starts with today’s settings, and an opened one keeps its own',()=>{
 // Lesson 15 used to start 30 million years after the split, where the count of differences answers step 2.
 const C=COURSES['integrated-science'],E=require('../assets/course-engine.js').create(C),n=14;assert.deepEqual(C.LESSONS[n].defaults,{split:0,rate:1});
 const before=E.fresh();before.labs[n]={split:30,rate:1};before.labs[n+1]={...before.labs[n+1],offspring:'100'};before.lessons[n+1].seenSteps=[0];const copy=JSON.stringify(before),now=E.hydrate(JSON.parse(copy));
 assert.deepEqual(now.labs[n],{split:0,rate:1});assert.equal(now.labs[n+1].offspring,'100');before.lessons[n].seenSteps=[0];assert.deepEqual(E.hydrate(before).labs[n],{split:30,rate:1});
 // A record that is damaged is still refused.
 for(const spoil of[r=>{delete r.lessons;},r=>{r.lessons[n]=null;},r=>{r.labs[n]=null;},r=>{r.lessons[n].seenSteps='';},r=>{r.labs[n+1]={};r.lessons=[];}]){const r=JSON.parse(copy);spoil(r);assert.equal(E.hydrate(r),null);}
});
test('a record may name only a version of the question that exists',()=>{
 const record=(course,i,j,version)=>{const E=require('../assets/course-engine.js').create(COURSES[course]),s=E.fresh();s.lessons[i-1].stepPredictions=[null,null,null,null];s.lessons[i-1].stepPredictions[j-1]={text:'x',unsure:false,at:new Date().toISOString(),...(version===undefined?{}:{version})};return E.hydrate(s);};
 for(const [course,i,j]of REPLACED){assert(record(course,i,j));assert(record(course,i,j,2));for(const bad of[0,1,3,-2,1.5,'2',null,true])assert.equal(record(course,i,j,bad),null,`${course} ${i}.${j} ${bad}`);}
 assert(record('integrated-science',7,2));assert.equal(record('integrated-science',7,2,2),null);assert(record('accounting',2,3));assert.equal(record('accounting',2,3,2),null);
});
test('a science prediction can be answered with what the learner has read before it',()=>{
 // As in accounting: a word that only its own step explains has to be in the facts before the question.
 const terms=['dew point','cloud base','carrying capacity','captive','mutation','amplitude','hertz','Hz','ridge','alleles','feedback','elevation','mole ','bond','valence','ion','concentration','pH','carbonate','larvae','hatchery','W/m²','ppm','round of','level 4','position','anatomy','photosynthesi','respir','swing','kJ/mol','potassium','balance','eclipse','condens','octane','advantage'],low=x=>x.toLowerCase(),L=COURSES['integrated-science'].LESSONS,open=[];
 // One lesson at a time: the lessons need not be done in order.
 L.forEach((l,i)=>{let read=[l.predict.prompt,...l.predict.options.map(o=>o.label)].join(' ');l.steps.forEach((s,j)=>{const a=s.activity,known=low(read+' '+(a.given||''));for(const t of terms)if(new RegExp('(?<![a-z])'+t.trim().replace(/[/]/g,'\\/')+(t.length<4?'(?![a-z])':''),'i').test(a.predict)&&!known.includes(low(t.trim())))open.push(`${i+1}.${j+1} ${t}`);read+=' '+[a.given||'',s.text,a.test].join(' ');});});
 assert.deepEqual(open,[]);
 // No list of terms can find every missing fact (an arrangement of electrons, the formula of an ion), so the steps that need one are named.
 assert.equal(L.flatMap((l,i)=>l.steps.map((x,j)=>x.activity.given?`${i+1}.${j+1}`:'')).filter(Boolean).join(' '),'1.2 2.1 2.2 2.4 3.1 3.2 3.3 3.4 4.1 4.3 5.1 5.3 5.4 6.1 6.4 7.1 7.4 8.1 8.2 8.3 9.3 10.1 10.3 10.4 11.1 11.2 11.3 12.1 12.2 12.3 13.2 14.1 14.2 14.3 14.4 15.2 15.4 16.1 16.2 17.1 17.2 18.1 19.1 19.2 19.3 19.4 20.3 21.1 21.2 21.3 21.4 22.1 22.2 23.1 23.3 23.4 24.1 24.2 24.3 24.4');
 const given=(i,j)=>L[i-1].steps[j-1].activity.given||'';
 // The facts stop before the answer.
 for(const [i,j,no]of[[1,2,/0\.6|600/],[2,1,/stops|melt|flat/],[2,2,/334|2,256|seven|boiling takes/],[2,4,/warm/],[3,1,/10 °C(?! for each)/],[3,2,/higher/],[3,3,/30 °C|warmer/],[5,1,/nine|9/],[7,1,/mirror|same|both|twin|pattern/],[8,1,/stay/],[8,2,/190|188/],[8,3,/better|faster/],[9,3,/three times/],[10,1,/far(ther)? side|facing away/],[10,3,/sunset/],[10,4,/tilt|5°/],[4,1,/land|ocean|water/],[6,1,/wet|count/],[11,1,/model|count/],[11,2,/New Mexico|other|different|another/],[3,4,/water|light|height|depend/],[14,4,/ocean|plant|soil|half/],[23,4,/past|\bice\b|1800|measure/],[14,2,/light|energy/],[12,1,/75|wavelength/],[12,2,/shorter/],[12,3,/four|square/],[16,1,/purple/],[16,2,/quarter|25/],[17,1,/rise|40/],[17,2,/37/],[18,1,/\d|average/],[19,1,/water|hydrogen|H₂O/],[19,2,/352/],[19,3,/takes energy|release/],[21,1,/\bone\b/],[21,2,/2\+|loses two/],[21,3,/Al₂O₃|two alum/],[22,1,/doubl|twice/],[23,1,/1\.2/],[23,3,/twice|½/],[24,1,/26|100|hundred/],[24,3,/fewer|decrease/],[24,4,/sodium carbonate/],[5,3,/is a gas|solid at/],[6,4,/same|sealed/],[7,4,/crack|vein|belt/],[14,1,/cit(y|ies)|cars|factor|far|clean/],[24,2,/water|acid|H₂/],[14,2,/\bup\b|\bdown\b(?! sugar)|less|more/],[14,3,/Alaska|18|1\.2/],[20,3,/iron|26|less energy/],[21,4,/farther|easier|violent/],[22,2,/twice|doubl|1\.92/]]){assert(given(i,j),`${i}.${j} has facts`);assert.doesNotMatch(given(i,j),no,`${i}.${j}`);}
});
test('no science title or goal says what its own prediction asks',()=>{
 const L=COURSES['integrated-science'].LESSONS,t=(i,j)=>L[i-1].steps[j-1].title;
 for(const [i,j,no]of[[2,3,/more/i],[4,2,/infrared/],[5,2,/motion/],[6,3,/food/i],[9,4,/equal/i],[11,1,/match/],[11,4,/needs/],[13,4,/cycle|flow/],[15,3,/different/],[17,3,/smaller/],[18,3,/out of/],[20,4,/stores/],[24,2,/acid/]])assert.doesNotMatch(t(i,j),no,`${i}.${j}`);
 for(const [i,no]of[[2,/stops rising/],[6,/not made or destroyed/],[14,/photosynthesis/],[15,/common ancestors/],[17,/close to its set point/],[18,/run out/],[23,/amplify/]])assert.doesNotMatch(L[i-1].goal,no,'goal '+i);
});
