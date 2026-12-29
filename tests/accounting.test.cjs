'use strict';
// Financial Accounting (courses/accounting/): the bookkeeping behind the page, every state of the four models, every
// question of the lessons and every answer of the practice. The keys below are written out a second time by hand, so a
// slip in the course and a slip here would have to agree. They check arithmetic and consistency; whether an event is
// classified as an accounting teacher would do it is a matter for a human review (review/accounting-pilot-20261228.md).
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../assets/accounting-core.js'),M=require('../assets/accounting-models.js'),B=require('../assets/accounting-books.js'),P=require('../assets/books-practice.js'),C=require('../courses/accounting/content.js');
const harness=require('./course-dom.cjs'),root=path.join(__dirname,'..');
const NOW='2026-12-28T12:00:00.000Z',L=C.LESSONS;
const clean=(html,where)=>{assert.doesNotMatch(html,/undefined|NaN|Infinity|\[object/,where);assert.doesNotMatch(html,/[>\s(]-\$?\d/,where+': a hyphen shown as a minus sign');};

// Debit, credit, dollars and what happens to owner's equity, for each event of March.
const MARCH={b1:['cash','capital',6000,'up'],b2:['cash','note',3000,'same'],b3:['equipment','cash',2400,'same'],b4:['prepaidRent','cash',1800,'same'],b5:['supplies','payable',500,'same'],b6:['cash','revenue',900,'up'],b7:['receivable','revenue',1200,'up'],b8:['cash','unearned',800,'same'],b9:['payable','cash',300,'same'],b10:['cash','receivable',700,'same'],b11:['wages','cash',600,'down'],b12:['withdrawals','cash',400,'down'],b13:['rent','prepaidRent',1800/3,'down'],b14:['suppliesUsed','supplies',500-180,'down'],b15:['wages','wagesPayable',3*50,'down'],b16:['depreciation','accumulated',2400/48,'down'],b17:['interest','interestPayable',3000*5/1000,'down']};
// What is wrong, the entry that should have been written, and April's net income as written minus as it should be.
const APRIL={m1:['account','wagesPayable','cash',150,-150],m2:['none','unearned','revenue',800,0],m3:['swapped','supplies','payable',350,0],m4:['amount','cash','revenue',640,460-640],m5:['account','cash','receivable',500,500],m6:['account','equipment','cash',900,-900],m7:['none','withdrawals','cash',300,0],m8:['account','cash','unearned',250,250],m9:['amount','rent','prepaidRent',600,600-1800],m10:['swapped','wages','wagesPayable',200,200+200]};
const HAVE_OR_OWE={s1:'asset',s2:'liability',s3:'asset',s4:'liability',s5:'asset',s6:'liability',s7:'asset',s8:'liability',s9:'asset',s10:'neither',s11:'neither',s12:'neither'};

test('each kind of account goes up on its own side, and accounts named receivable and payable are what lesson 1 says',()=>{
 const up=type=>A.TYPES[type].up;
 assert.deepEqual(['asset','expense','contraEquity'].map(up),['debit','debit','debit']);assert.deepEqual(['liability','equity','revenue','contraAsset'].map(up),['credit','credit','credit','credit']);
 for(const id of A.IDS){const a=A.ACCOUNTS[id];if(/Receivable|Prepaid/.test(a.name))assert.equal(a.type,'asset',id);if(/Payable|Unearned/.test(a.name))assert.equal(a.type,'liability',id);
  for(const d of['up','down'])assert.equal(A.directionFor(id,A.sideFor(id,d)),d,id);assert(a.plain.length>10,id+' says what it holds');}
});
test('the seventeen March entries match a key written by hand, and the books they make agree with each other',()=>{
 assert.deepEqual(B.ENTRIES.map(x=>x.id),Object.keys(MARCH));
 for(const x of B.ENTRIES){const [debit,credit,amount,equity]=MARCH[x.id],[d,c]=x.entry.lines;
  assert.deepEqual([d.account,d.side,c.account,c.side,d.amount,c.amount],[debit,'debit',credit,'credit',amount,amount],x.id);assert.equal(B.equityMove(x),equity,x.id);
  assert.equal(!!x.entry.cash,debit==='cash'||credit==='cash',x.id+' names its cash activity when cash moves');}
 const e=B.ENTRIES.map(x=>x.entry),b=A.balances(e);
 // Balances added up by hand from the texts of the events.
 assert.deepEqual(b,{cash:6000+3000-2400-1800+900+800-300+700-600-400,receivable:1200-700,supplies:180,prepaidRent:1200,equipment:2400,accumulated:50,payable:200,wagesPayable:150,interestPayable:15,unearned:800,note:3000,capital:6000,withdrawals:400,revenue:2100,rent:600,suppliesUsed:320,wages:750,depreciation:50,interest:15});
 const i=A.incomeStatement(e),s=A.balanceSheet(e),q=A.equityStatement(e),c=A.cashFlow(e),t=A.trialBalance(e);
 assert.deepEqual([i.totalRevenue,i.totalExpenses,i.netIncome],[2100,1735,365]);assert.equal(q.ending,6000+365-400);
 assert.deepEqual([s.totalAssets,s.totalLiabilities,s.equity,s.totalClaims],[10130,4165,5965,10130]);
 assert.deepEqual([c.operating,c.investing,c.financing,c.change],[900-1800+800-300+700-600,-2400,6000+3000-400,b.cash]);assert.equal(t.debit,12315);assert.equal(t.credit,12315);
 for(let n=1;n<=e.length;n++){const x=A.totals(e.slice(0,n)),y=A.trialBalance(e.slice(0,n));assert.equal(x.assets,x.liabilities+x.equity);assert.equal(y.debit,y.credit);assert.equal(A.equityStatement(e.slice(0,n)).ending,x.equity);for(const v of Object.values(A.balances(e.slice(0,n))))assert(v>=0,'no account runs below zero');}
 assert.throws(()=>A.cashFlow([A.entry('cash','capital',5)]),/activity/);
});
test('the April mistakes match a key written by hand: what is wrong, the right entry and the effect on net income',()=>{
 assert.deepEqual(B.MISTAKES.map(x=>x.id),Object.keys(APRIL));
 for(const m of B.MISTAKES){const [what,debit,credit,amount,off]=APRIL[m.id],right=m.right||m.is,[d,c]=right.lines;
  assert.deepEqual([d.account,c.account,d.amount,c.amount],[debit,credit,amount,amount],m.id);assert.equal(m.what,what,m.id);assert.equal(!m.right,what==='none',m.id);assert.equal(B.incomeOff(m),off,m.id);assert.equal(B.incomeAnswer(m),off>0?'high':off<0?'low':'right',m.id);assert(A.balanced(m.is)&&A.balanced(right),m.id);
  if(!m.right)continue;const w=m.is.lines,differ=[0,1].filter(k=>w[k].account!==right.lines[k].account);
  if(what==='account'){assert.equal(differ.length,1,m.id);assert.equal(w[0].amount,amount,m.id);}
  if(what==='swapped')assert.deepEqual([w[0].account,w[1].account,w[0].amount],[credit,debit,amount],m.id);
  if(what==='amount'){assert.equal(differ.length,0,m.id);assert.notEqual(w[0].amount,amount,m.id);}
  clean(M.effectText(M.effects([],m.is,m.right)),m.id);}
 // Every kind of mistake appears, entries with nothing wrong appear, and each answer about net income is needed.
 for(const [k]of B.FAULTS)assert(B.MISTAKES.some(m=>m.what===k),k);for(const [k]of B.INCOME)assert(B.MISTAKES.some(m=>B.incomeAnswer(m)===k),k);
});
test('the sorting round matches a key written by hand and uses all three answers',()=>{
 assert.deepEqual(Object.fromEntries(B.SORT.map(s=>[s.id,s.answer])),HAVE_OR_OWE);for(const [k]of B.KINDS)assert(B.SORT.filter(s=>s.answer===k).length>=3,k);
});
test('every state of the four models draws, balances and shows no broken number',()=>{
 let states=0;
 L.forEach((l,index)=>{const values=l.controls.map(c=>c.options?c.options.map(o=>Array.isArray(o)?o[0]:o.value):Array.from({length:Math.round((c.max-c.min)/c.step)+1},(_,k)=>c.min+k*c.step));
  const each=(k,s)=>{if(k<values.length){for(const v of values[k])each(k+1,{...s,[l.controls[k].name]:v});return;}
   const x=M.model(index,s),where=l.id+' '+JSON.stringify(s);states++;for(const part of[x.graph,x.readout,x.formula,x.note]){assert(part,where);clean(part,where);}
   if(index===1){const e=M.monthEntries(s),b=A.balanceSheet(e),i=A.incomeStatement(e),paid=s.revenue*s.collected/100;assert.equal(i.netIncome,s.revenue-s.expenses,where);assert.equal(A.cashFlow(e).operating,paid-s.expenses,where);assert.equal(A.cashFlow(e).change,8000+paid-s.expenses-s.equipment,where);assert(A.cashFlow(e).change>=0,where);assert.equal(b.totalAssets,b.totalClaims,where);assert.equal(b.equity,8000+i.netIncome,where);}
   if(index===2){const t=A.trialBalance([M.OPEN,M.recorded(s)]);assert.equal(t.debit===t.credit,s.how!=='half',where);assert.match(x.graph,s.how==='half'?/catches this mistake/:s.how==='right'?/the entry is right/:/does not catch this mistake/,where);}
   if(index===3){const r=M.monthRows(s),sum=k=>r.reduce((n,m)=>n+m[k],0);assert.equal(sum('cash'),s.amount,where);assert(Math.abs(sum('recorded')-s.amount)<1e-9,where);assert.equal(r.at(-1).waiting,0,where);assert(r.every(m=>m.waiting>=0),where);}
  };each(0,{});});
 assert(states>4000,states+' states');
 // Lesson 1: each event at its smallest and largest amount leaves the two sides equal and no account below zero.
 for(const k of Object.keys(M.EVENTS))for(const amount of[100,1000]){const e=[M.OPEN,M.entryFor(k,amount)],t=A.totals(e);assert.equal(t.assets,t.liabilities+t.equity,k);for(const v of Object.values(A.balances(e)))assert(v>=0,k);}
 // The wrong account of lesson 3 is wrong, and still balances.
 for(const [k,[side,account]]of Object.entries(M.WRONG))assert.notEqual(M.EVENTS[k][side],account,k);
});
test('the numbers that the lessons quote come out of their models',()=>{
 const text=i=>L[i].steps.map(s=>s.text+' '+s.try).join(' '),t=A.totals([M.OPEN]);
 assert.deepEqual([t.assets,t.liabilities,t.equity],[8000,3000,5000]);assert.match(text(0),/\$8,000 of assets and owes \$3,000, so owner’s equity is \$5,000/);
 const e=M.monthEntries(L[1].defaults);assert.equal(A.incomeStatement(e).netIncome,1500);assert.equal(A.equityStatement(e).ending,9500);assert.equal(A.cashFlow(e).operating,-500);assert.equal(A.balances(e).receivable,2000);
 assert.match(text(1),/net income is \$1,500, and owner’s equity ends the month at \$9,500/);assert.match(text(1),/Operating cash is −\$500/);
});
test('the twelve lesson questions have one right answer each, recomputed where there is a number',()=>{
 const all=L.flatMap(l=>[l.predict,...l.checks]);assert.equal(L.length,4);assert.equal(all.length,12);assert.equal(new Set(all.map(q=>q.id)).size,12);
 const place=[0,0,0];for(const q of all){const right=q.options.filter(o=>q.correct.includes(o.id));assert.equal(q.options.length,3,q.id);assert.equal(right.length,1,q.id);assert(q.explanation.length>40,q.id);place[q.options.indexOf(right[0])]++;}
 for(const n of place)assert(n>=3&&n<=5,'the right answer moves around: '+place);
 const said=q=>q.options.find(o=>q.correct.includes(o.id)).label,d=n=>'$'+n.toLocaleString('en-US');
 assert.equal(said(all[1]),d((12000-1000)-(5000-1000)));assert(said(all[3]).includes(d(5000-3000))&&said(all[3]).includes(d(3000-2000)));assert.equal(said(all[5]),d(9000+1200-500));assert(said(all[10]).includes(d(2400-3*200)));
});
test('the lessons run from the prediction to the report through the shared course page',()=>{
 const h=harness('accounting');
 for(const [i,l]of h.C.LESSONS.entries()){
  h.click('open',i);h.choose(l.predict.correct[0]);h.input('explanation','Because the shop owes it.');h.submit();h.submit();
  assert.equal(h.app.querySelector('#lab-graphs'),null,'the model waits for a prediction');
  for(let j=0;j<4;j++){h.click('skip-step-prediction');const drawn=h.app.querySelector('#lab-graphs').innerHTML;assert.match(drawn,/books-table/);clean(drawn+h.app.innerHTML,`lesson ${i+1}, step ${j+1}`);h.click('next-step');}
  for(const q of l.checks){h.choose(q.correct[0]);h.input('explanation','My reason.');h.submit();clean(h.app.innerHTML,q.id);h.submit();}
  clean(h.app.innerHTML,`lesson ${i+1}, review`);h.click('continue');}
 assert.equal(h.saved().view,'summary');assert(h.E.hydrate(h.saved()));clean(h.app.innerHTML,'summary');
});

const answer=(x,level='sides',change={})=>({equity:B.equityMove(x),lines:x.entry.lines.map((l,i)=>({account:l.account,direction:A.directionFor(l.account,l.side),...(level==='sides'?{side:l.side}:{}),...(change[i]||{})})),amount:B.amountOf(x)});
test('the check accepts each entry in either order and names the first part that is wrong',()=>{
 let kinds=new Set;
 for(const level of['effects','sides'])for(const x of B.ENTRIES){const a=answer(x,level);
  assert.deepEqual(B.diagnose(x,a,level),{ok:true},x.id);assert.deepEqual(B.diagnose(x,{...a,lines:[...a.lines].reverse()},level),{ok:true},x.id+' reversed');
  const used=x.entry.lines.map(l=>l.account);
  for(const i of[0,1])for(const id of A.IDS)if(!used.includes(id)){const r=B.diagnose(x,answer(x,level,{[i]:{account:id}}),level);assert.equal(r.ok,false);assert.equal(r.line,i,`${x.id} ${id}`);assert(['account','period'].includes(r.kind));assert(r.message.startsWith(A.ACCOUNTS[id].name),r.message);kinds.add(r.kind);if(x.traps[id])assert.equal(r.message,A.ACCOUNTS[id].name+': '+x.traps[id][1]);}
  for(const i of[0,1]){const l=a.lines[i],turned=B.diagnose(x,answer(x,level,{[i]:{direction:l.direction==='up'?'down':'up'}}),level);assert.deepEqual([turned.ok,turned.kind,turned.line],[false,'direction',i],x.id);kinds.add(turned.kind);
   if(level==='sides'){const side=B.diagnose(x,answer(x,level,{[i]:{side:A.other(l.side)}}),level);assert.deepEqual([side.ok,side.kind,side.line],[false,'side',i],x.id);assert.match(side.message,/Only its side is wrong/);kinds.add(side.kind);}}
  if(level==='sides'){const both=B.diagnose(x,{...a,lines:a.lines.map(l=>({...l,side:A.other(l.side)}))},level);assert.equal(both.kind,'side');assert.match(both.message,/both sides are swapped/);}
  const same=B.diagnose(x,answer(x,level,{1:{account:used[0]}}),level);assert.match(same.message,/same account/);
  const off=B.diagnose(x,{...a,amount:B.amountOf(x)+1},level);if(x.ask){assert.equal(off.kind,'amount',x.id);assert(off.message.endsWith(x.amountHint));kinds.add('amount');}else assert.equal(off.ok,true,x.id+' gives its amount');
  assert.equal(B.diagnose(x,{...a,lines:[a.lines[0],{}]},level),null,'an unfinished answer is not checked');}
 assert.deepEqual([...kinds].sort(),Object.keys(B.KIND_TITLE).sort());
 for(const x of B.ENTRIES)for(const [id,[kind,message]]of Object.entries(x.traps)){assert(A.ACCOUNTS[id],`${x.id} ${id}`);assert(['account','period'].includes(kind));assert(!x.entry.lines.some(l=>l.account===id),`${x.id}: ${id} is a right account`);assert(message.length>20);}
});
test('amounts are read as a learner writes them',()=>{
 for(const [s,n]of[['600',600],['$600',600],['1,200',1200],[' 15.00 ',15],['0.5',.5]])assert.equal(B.parseAmount(s),n,s);for(const s of['','abc','-5','6e2','1/2','600 dollars',null])assert.equal(B.parseAmount(s),null,String(s));
});

const run=(answers,items,make)=>({set:B.SET,startedAt:NOW,answers:items.slice(0,answers).map((x,i)=>({item:x.id,reason:'The shop has it.',unsure:false,at:NOW,...make(x,i)}))});
function full(level='sides'){const r=B.fresh();r.sort.push(run(12,B.SORT,s=>({choice:s.answer})));r.mistakes.push(run(10,B.MISTAKES,m=>({what:m.what,income:B.incomeAnswer(m)})));
 r.books.push({set:B.SET,level,startedAt:NOW,actions:B.ENTRIES.map(x=>({type:'try',entry:x.id,at:NOW,...answer(x,level)}))});return r;}
test('a record keeps the answers only, and results are worked out from it',()=>{
 const r=full(),again=B.hydrate(JSON.stringify(r));assert.deepEqual(again,r);assert.doesNotMatch(JSON.stringify(r),/correct|score/);
 const s=B.summary(r.books[0]);assert.deepEqual([s.posted,s.first,s.shown,s.equity,s.asked],[17,17,0,17,17]);
 // One wrong try, then a shown entry, then the rest.
 const wrong=B.fresh(),tryOf=(x,change)=>({type:'try',entry:x.id,at:NOW,...answer(x,'sides',change)});
 wrong.books.push({set:B.SET,level:'sides',startedAt:NOW,actions:[tryOf(B.ENTRIES[0]),tryOf(B.ENTRIES[1],{1:{account:'revenue'}}),{type:'show',entry:'b2',at:NOW},tryOf(B.ENTRIES[2])]});
 const w=B.summary(B.hydrate(wrong).books[0]);assert.deepEqual([w.posted,w.first,w.shown,w.kinds.account],[3,2,1,1]);
});
test('a record that does not fit is refused as a whole',()=>{
 const broken=[r=>{r.schema='other';},r=>{r.version=2;},r=>{r.sort='';},r=>{r.sort[0].set=2;},r=>{r.sort[0].answers[0].choice='both';},r=>{r.sort[0].answers[0].item='s2';},r=>{r.sort[0].answers[0].reason=null;},r=>{delete r.sort[0].answers[0].reason;},r=>{r.sort[0].answers[0].shownAt='soon';},r=>{r.sort[0].answers[0].reason='x'.repeat(B.TEXT_LIMIT+1);},r=>{r.sort[0].answers.push(r.sort[0].answers[0]);},r=>{r.mistakes[0].answers[0].income='up';},r=>{r.books[0].level='hard';},r=>{r.books[0].actions[0].entry='b2';},r=>{r.books[0].actions[0].lines.pop();},r=>{r.books[0].actions[0].equity='';},r=>{r.books[0].actions[0].at='soon';},r=>{r.books[0].actions[0].lines[0].account='constructor';},r=>{r.books[0].actions[0].type='edit';}];
 for(const [i,change]of broken.entries()){const r=full();change(r);assert.equal(B.hydrate(r),null,'change '+i);}
 for(const x of['{broken','null','[]',null,undefined,5])assert.equal(B.hydrate(x),null);
});
test('the panel shows each question, check and result, and writes nothing a learner typed as markup',()=>{
 const empty=B.fresh();for(const part of['sort','books','mistakes'])clean(P.view(empty,{part}),part);
 for(const n of[0,1,5,12]){const r=B.fresh();r.sort.push(run(n,B.SORT,(s,i)=>({choice:i===2?'neither':s.answer})));const html=P.view(r,{part:'sort'});clean(html,'sort '+n);assert.match(html,n===12?/11 of 12 right/:new RegExp(`${n+1} of 12`));if(n&&n<12){const asked=P.view(r,{part:'sort',answered:true}),open=P.view(r,{part:'sort',answered:true,shown:true});clean(asked,'sort answered');clean(open,'sort answer opened');assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"/,'The answer waits until the learner asks');assert.match(open,/id="q-answer"/);}}
 B.MISTAKES.forEach((m,i)=>{const r=B.fresh();r.mistakes.push(run(i+1,B.MISTAKES,x=>({what:x.what,income:B.incomeAnswer(x)})));const html=P.view(r,{part:'mistakes',answered:true,shown:true});clean(html,m.id);assert.match(html,/Right\./);assert.equal(/What should have been written/.test(html),!!m.right,m.id);
  // The effect named under the right entry agrees with the answer about net income.
  const off=B.incomeOff(m);if(off)assert(html.includes(`et income is ${A.money(Math.abs(off))} too ${off>0?'high':'low'}`),m.id);});
 for(const level of['effects','sides'])for(let n=0;n<=17;n++){const r=full(level);r.books[0].actions=r.books[0].actions.slice(0,n);const html=P.view(r,{part:'books'});clean(html,'books '+n);assert.match(html,n===17?/The books for March are finished/:new RegExp(`Event ${n+1} of 17`));assert.equal(/Which side\?/.test(html),n<17&&level==='sides');if(n)clean(P.view(r,{part:'books',answered:{type:'try',index:n-1}}),'posted '+n);}
 const done=P.view(full(),{part:'books'});for(const s of['$365','$300','10,130','5,965'])assert(done.includes(s),s);
 const evil=B.fresh();evil.sort.push(run(1,B.SORT,()=>({choice:'asset',reason:'<img src=x onerror=alert(1)>'})));for(const shown of[false,true])assert.doesNotMatch(P.view(evil,{part:'sort',answered:true,shown}),/<img/);
 // A reason is asked for after an answer without one, and an answer never waits for it.
 const quiet=B.fresh();quiet.sort.push(run(1,B.SORT,()=>({choice:'asset',reason:''})));assert(B.hydrate(quiet),'An answer without a reason is a full answer');assert.match(P.view(quiet,{part:'sort',answered:true}),/Now say why/);assert.doesNotMatch(P.view(quiet,{part:'sort'}),/optional|required/i);
});
test('a saved record from another tab, an unreadable one and blocked storage are never written over',()=>{
 const host=()=>({innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]}),click=(h,name)=>h.events.click({target:{closest:s=>s==='[data-bp]'?{dataset:{bp:name}}:null},preventDefault(){}}),box=map=>({getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,v)});
 const map=new Map,one=host(),two=host(),a=P.mount(one,box(map)),b=P.mount(two,box(map));click(one,'start-sort');const saved=map.get(B.SCHEMA);assert(B.hydrate(saved));click(two,'start-sort');assert.equal(b.ui.saving,'conflict');assert.equal(map.get(B.SCHEMA),saved);assert.match(two.innerHTML,/changed in another tab/);assert.equal(a.ui.saving,undefined);
 const bad=new Map([[B.SCHEMA,'{broken']]),h=host();P.mount(h,box(bad));click(h,'start-sort');assert.equal(bad.get(B.SCHEMA),'{broken');assert.match(h.innerHTML,/could not be read/);
 const off=host();P.mount(off,{getItem(){throw Error('no');},setItem(){throw Error('no');}});click(off,'start-sort');assert.match(off.innerHTML,/cannot save the practice/);
});
test('the page, the catalogue, the cloud copy and the search settings know the course',()=>{
 const page=fs.readFileSync(path.join(root,'courses/accounting/index.html'),'utf8'),order=['accounting-core.js','accounting-content.js','accounting-models.js','accounting-books.js','books-practice.js'].map(f=>page.indexOf(f));
 assert(order.every(n=>n>0),'every script is on the page');assert(order[0]<order[2]&&order[0]<order[3]&&order[3]<order[4]&&order[2]<order[4],'each script comes after what it needs');assert.match(page,/id="books-practice"/);
 const c=require('../assets/course-catalog.js').COURSES.accounting;assert.equal(c.lessonCount,4);assert.match(c.scope,/not been reviewed by an accounting teacher/);assert.equal(c.project,undefined);assert.equal(c.challenge,undefined);
 const sync=fs.readFileSync(path.join(root,'assets/sync-policy.js'),'utf8');assert(sync.includes(B.SCHEMA));assert(sync.includes('accounting_beta01_session_v1'));
});
