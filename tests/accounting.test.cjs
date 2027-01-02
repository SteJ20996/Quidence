'use strict';
// Financial Accounting (courses/accounting/): the bookkeeping behind the page, every state of the eight models, every
// question of the lessons and every answer of the practice. The keys below are written out a second time by hand, so a
// slip in the course and a slip here would have to agree. They check arithmetic and consistency; whether an event is
// classified as an accounting teacher would do it is a matter for a human review (review/accounting-pilot-20261228.md).
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path');
const A=require('../assets/accounting-core.js'),M=require('../assets/accounting-models.js'),B=require('../assets/accounting-books.js'),P=require('../assets/books-practice.js'),C=require('../courses/accounting/content.js');
const harness=require('./course-dom.cjs'),root=path.join(__dirname,'..');
const NOW='2026-12-28T12:00:00.000Z',L=C.LESSONS;
const clean=(html,where)=>{assert.doesNotMatch(html,/undefined|NaN|Infinity|\[object/,where);assert.doesNotMatch(html,/[>\s(]-\$?\d/,where+': a hyphen shown as a minus sign');};

// Debit, credit, dollars and what happens to owner's equity, for each event of March and, in the second set, of June.
const MARCH={b1:['cash','capital',6000,'up'],b2:['cash','note',3000,'same'],b3:['equipment','cash',2400,'same'],b4:['prepaidRent','cash',1800,'same'],b5:['supplies','payable',500,'same'],b6:['cash','revenue',900,'up'],b7:['receivable','revenue',1200,'up'],b8:['cash','unearned',800,'same'],b9:['payable','cash',300,'same'],b10:['cash','receivable',700,'same'],b11:['wages','cash',600,'down'],b12:['withdrawals','cash',400,'down'],b13:['rent','prepaidRent',1800/3,'down'],b14:['suppliesUsed','supplies',500-180,'down'],b15:['wages','wagesPayable',3*50,'down'],b16:['depreciation','accumulated',2400/48,'down'],b17:['interest','interestPayable',3000*5/1000,'down']};
// What is wrong, the entry that should have been written, and the month's net income as written minus as it should be.
const JUNE={d1:['cash','capital',5000,'up'],d2:['equipment','capital',1800,'up'],d3:['cash','note',4000,'same'],d4:['prepaidRent','cash',1000,'same'],d5:['supplies','payable',640,'same'],d6:['cash','unearned',1500,'same'],d7:['receivable','revenue',750,'up'],d8:['cash','revenue',1100,'up'],d9:['payable','cash',640,'same'],d10:['cash','receivable',450,'same'],d11:['withdrawals','cash',550,'down'],d12:['unearned','revenue',4*1500/10,'up'],d13:['rent','prepaidRent',1000/2,'down'],d14:['suppliesUsed','supplies',640-230,'down'],d15:['wages','wagesPayable',6*60,'down'],d16:['depreciation','accumulated',1800/60,'down'],d17:['interest','interestPayable',4000*6/1000,'down']};
const APRIL={m1:['account','wagesPayable','cash',150,-150],m2:['none','unearned','revenue',800,0],m3:['swapped','supplies','payable',350,0],m4:['amount','cash','revenue',640,460-640],m5:['account','cash','receivable',500,500],m6:['account','equipment','cash',900,-900],m7:['none','withdrawals','cash',300,0],m8:['account','cash','unearned',250,250],m9:['amount','rent','prepaidRent',600,600-1800],m10:['swapped','wages','wagesPayable',200,200+200]};
const JULY={n1:['none','cash','receivable',300,0],n2:['swapped','supplies','cash',300,0],n3:['account','cash','capital',1000,1000],n4:['account','cash','unearned',350,0],n5:['account','withdrawals','cash',400,-400],n6:['amount','unearned','revenue',3*150,(10-4)*150-3*150],n7:['none','rent','prepaidRent',500,0],n8:['amount','suppliesUsed','supplies',230+300-180,(230+300-180)-180],n9:['swapped','depreciation','accumulated',30,30+30],n10:['account','note','cash',400,-400]};
const HAVE_OR_OWE={s1:'asset',s2:'liability',s3:'asset',s4:'liability',s5:'asset',s6:'liability',s7:'asset',s8:'liability',s9:'asset',s10:'neither',s11:'neither',s12:'neither'};
const HAVE_OR_OWE_2={t1:'asset',t2:'liability',t3:'neither',t4:'asset',t5:'liability',t6:'asset',t7:'liability',t8:'asset',t9:'neither',t10:'liability',t11:'asset',t12:'neither'};
const [ONE,TWO]=B.SETS,KEYS=[[ONE,MARCH,APRIL,HAVE_OR_OWE],[TWO,JUNE,JULY,HAVE_OR_OWE_2]];

test('each kind of account goes up on its own side, and accounts named receivable and payable are what lesson 1 says',()=>{
 const up=type=>A.TYPES[type].up;
 assert.deepEqual(['asset','expense','contraEquity'].map(up),['debit','debit','debit']);assert.deepEqual(['liability','equity','revenue','contraAsset'].map(up),['credit','credit','credit','credit']);
 for(const id of A.IDS){const a=A.ACCOUNTS[id];if(/Receivable|Prepaid/.test(a.name))assert.equal(a.type,'asset',id);if(/Payable|Unearned/.test(a.name))assert.equal(a.type,'liability',id);
  for(const d of['up','down'])assert.equal(A.directionFor(id,A.sideFor(id,d)),d,id);assert(a.plain.length>10,id+' says what it holds');}
});
test('the seventeen entries of each month match a key written by hand, and the books they make agree with each other',()=>{
 for(const [set,month]of KEYS)assert.deepEqual(set.books.map(x=>x.id),Object.keys(month));
 for(const [set,month]of KEYS)for(const x of set.books){const [debit,credit,amount,equity]=month[x.id],[d,c]=x.entry.lines;
  assert.deepEqual([d.account,d.side,c.account,c.side,d.amount,c.amount],[debit,'debit',credit,'credit',amount,amount],x.id);assert.equal(B.equityMove(x),equity,x.id);
  assert.equal(!!x.entry.cash,debit==='cash'||credit==='cash',x.id+' names its cash activity when cash moves');}
 const e=ONE.books.map(x=>x.entry),b=A.balances(e);
 // Balances added up by hand from the texts of the events.
 assert.deepEqual(b,{cash:6000+3000-2400-1800+900+800-300+700-600-400,receivable:1200-700,supplies:180,prepaidRent:1200,equipment:2400,accumulated:50,payable:200,wagesPayable:150,interestPayable:15,unearned:800,note:3000,capital:6000,withdrawals:400,revenue:2100,rent:600,suppliesUsed:320,wages:750,depreciation:50,interest:15,bankFees:0,allowance:0,badDebt:0});
 const i=A.incomeStatement(e),s=A.balanceSheet(e),q=A.equityStatement(e),c=A.cashFlow(e),t=A.trialBalance(e);
 assert.deepEqual([i.totalRevenue,i.totalExpenses,i.netIncome],[2100,1735,365]);assert.equal(q.ending,6000+365-400);
 assert.deepEqual([s.totalAssets,s.totalLiabilities,s.equity,s.totalClaims],[10130,4165,5965,10130]);
 assert.deepEqual([c.operating,c.investing,c.financing,c.change],[900-1800+800-300+700-600,-2400,6000+3000-400,b.cash]);assert.equal(t.debit,12315);assert.equal(t.credit,12315);
 // June, added up by hand in the same way. Here everyday work brings in more cash than the shop earns.
 const f=TWO.books.map(x=>x.entry),g=A.balances(f);
 assert.deepEqual(g,{cash:5000+4000-1000+1500+1100-640+450-550,receivable:750-450,supplies:230,prepaidRent:500,equipment:1800,accumulated:30,payable:0,wagesPayable:360,interestPayable:24,unearned:1500-600,note:4000,capital:5000+1800,withdrawals:550,revenue:750+1100+600,rent:500,suppliesUsed:410,wages:360,depreciation:30,interest:24,bankFees:0,allowance:0,badDebt:0});
 const j=A.incomeStatement(f),k=A.balanceSheet(f),m=A.cashFlow(f),u=A.trialBalance(f);
 assert.deepEqual([j.totalRevenue,j.totalExpenses,j.netIncome],[2450,1324,1126]);assert.equal(A.equityStatement(f).ending,6800+1126-550);
 assert.deepEqual([k.totalAssets,k.totalLiabilities,k.equity,k.totalClaims],[12660,5284,7376,12660]);
 assert.deepEqual([m.operating,m.investing,m.financing,m.change],[-1000+1500+1100-640+450,0,5000+4000-550,9860]);assert.equal(u.debit,14564);assert.equal(u.credit,14564);
 for(const e of KEYS.map(([set])=>set.books.map(x=>x.entry)))for(let n=1;n<=e.length;n++){const x=A.totals(e.slice(0,n)),y=A.trialBalance(e.slice(0,n));assert.equal(x.assets,x.liabilities+x.equity);assert.equal(y.debit,y.credit);assert.equal(A.equityStatement(e.slice(0,n)).ending,x.equity);for(const v of Object.values(A.balances(e.slice(0,n))))assert(v>=0,'no account runs below zero');}
 assert.throws(()=>A.cashFlow([A.entry('cash','capital',5)]),/activity/);
});
test('the mistakes of each following month match a key written by hand: what is wrong, the right entry and the effect on net income',()=>{
 for(const [set,,wrong]of KEYS)assert.deepEqual(set.mistakes.map(x=>x.id),Object.keys(wrong));
 for(const [set,,wrong]of KEYS)for(const m of set.mistakes){const [what,debit,credit,amount,off]=wrong[m.id],right=m.right||m.is,[d,c]=right.lines;
  assert.deepEqual([d.account,c.account,d.amount,c.amount],[debit,credit,amount,amount],m.id);assert.equal(m.what,what,m.id);assert.equal(!m.right,what==='none',m.id);assert.equal(B.incomeOff(m),off,m.id);assert.equal(B.incomeAnswer(m),off>0?'high':off<0?'low':'right',m.id);assert(A.balanced(m.is)&&A.balanced(right),m.id);
  if(!m.right)continue;const w=m.is.lines,differ=[0,1].filter(k=>w[k].account!==right.lines[k].account);
  if(what==='account'){assert.equal(differ.length,1,m.id);assert.equal(w[0].amount,amount,m.id);}
  if(what==='swapped')assert.deepEqual([w[0].account,w[1].account,w[0].amount],[credit,debit,amount],m.id);
  if(what==='amount'){assert.equal(differ.length,0,m.id);assert.notEqual(w[0].amount,amount,m.id);}
  clean(M.effectText(M.effects([],m.is,m.right)),m.id);}
 // Every kind of mistake appears, entries with nothing wrong appear, and each answer about net income is needed.
 for(const {mistakes}of B.SETS){for(const [k]of B.FAULTS)assert(mistakes.some(m=>m.what===k),k);for(const [k]of B.INCOME)assert(mistakes.some(m=>B.incomeAnswer(m)===k),k);}
});
test('each sorting round matches a key written by hand and uses all three answers',()=>{
 for(const [set,,,key]of KEYS){assert.deepEqual(Object.fromEntries(set.sort.map(s=>[s.id,s.answer])),key);for(const [k]of B.KINDS)assert(set.sort.filter(s=>s.answer===k).length>=3,k);}
});
test('the second set is as long as the first and repeats none of its questions, and a part changes over each time',()=>{
 for(const part of['sort','books','mistakes'])assert.equal(ONE[part].length,TWO[part].length,part);
 const all=B.SETS.flatMap(s=>[...s.sort,...s.books,...s.mistakes]);for(const k of['id','text'])assert.equal(new Set(all.map(x=>x[k])).size,2*(12+17+10),k);
 // A question names the shop and the owner of its own set only.
 for(const [set,other]of[[ONE,TWO],[TWO,ONE]]){const said=JSON.stringify([set.sort,set.books,set.mistakes]);for(const word of[other.shop.owner,other.shop.name])assert(!said.includes(word),word);}
 for(const [set]of KEYS)for(const x of set.books)assert(x.date.startsWith(set.month+' '),x.id);for(const [set]of KEYS)for(const x of set.mistakes)assert(x.date.startsWith(set.next+' '),x.id);
 assert.deepEqual([[],[{set:1}],[{set:1},{set:1}],[{set:1},{set:2}]].map(B.nextSet),[1,2,2,1]);
});
test('every state of the eight models draws, balances and shows no broken number',()=>{
 let states=0;
 L.forEach((l,index)=>{const values=l.controls.map(c=>c.options?c.options.map(o=>Array.isArray(o)?o[0]:o.value):Array.from({length:Math.round((c.max-c.min)/c.step)+1},(_,k)=>c.min+k*c.step));
  const each=(k,s)=>{if(k<values.length){for(const v of values[k])each(k+1,{...s,[l.controls[k].name]:v});return;}
   const x=M.model(index,s),where=l.id+' '+JSON.stringify(s);states++;for(const part of[x.graph,x.readout,x.formula,x.note]){assert(part,where);clean(part,where);}
   if(index===1){const e=M.monthEntries(s),b=A.balanceSheet(e),i=A.incomeStatement(e),paid=s.revenue*s.collected/100;assert.equal(i.netIncome,s.revenue-s.expenses,where);assert.equal(A.cashFlow(e).operating,paid-s.expenses,where);assert.equal(A.cashFlow(e).change,8000+paid-s.expenses-s.equipment,where);assert(A.cashFlow(e).change>=0,where);assert.equal(b.totalAssets,b.totalClaims,where);assert.equal(b.equity,8000+i.netIncome,where);}
   if(index===2){const t=A.trialBalance([M.OPEN,M.recorded(s)]);assert.equal(t.debit===t.credit,s.how!=='half',where);assert.match(x.graph,s.how==='half'?/catches this mistake/:s.how==='right'?/the entry is right/:/does not catch this mistake/,where);}
   if(index===3){const r=M.monthRows(s),sum=k=>r.reduce((n,m)=>n+m[k],0);assert.equal(sum('cash'),s.amount,where);assert(Math.abs(sum('recorded')-s.amount)<1e-9,where);assert.equal(r.at(-1).waiting,0,where);assert(r.every(m=>m.waiting>=0),where);}
   if(index===4){const april=M.aprilEntries(s),done=M.closed(s),now=[...april,...done],b=A.balances(now),net=s.revenue-1000-s.wages,at=M.CLOSING.indexOf(s.stage),t=A.trialBalance(now);
    // Closing moves amounts inside the owner's part. The totals of the balance sheet and the cash never change.
    assert.equal(done.length,at,where);assert(done.every(A.balanced),where);assert.equal(t.debit,t.credit,where);assert.deepEqual(A.totals(now),A.totals(april),where);assert.equal(A.balanceSheet(now).equity,6000+net-s.withdrawals,where);assert.equal(b.cash,5000+net-s.withdrawals,where);assert(b.cash>=0,where);
    assert.equal(b.capital,6000+[0,s.revenue,net,net-s.withdrawals][at],where);// What the text says about the balance sheet at every stage: Owner's Capital and everything that is not closed yet.
    assert.equal(b.capital+b.revenue-b.rent-b.wages-b.withdrawals,A.balanceSheet(now).equity,where);
    assert.deepEqual([b.revenue,b.rent,b.wages,b.withdrawals],[at<1?s.revenue:0,at<2?1000:0,at<2?s.wages:0,at<3?s.withdrawals:0],where);
    assert.equal(/can be made straight from the accounts/.test(x.graph),at===3,where);assert.equal(/Closing entry for/.test(x.graph),at>0,where);}
   if(index===5){const net=s.revenue-4500,paid=s.revenue*s.collected/100,n=M.readShop(M.NORTH,s),o=M.readShop(M.SOUTH,s);
    // Both shops worked out by hand from the events in the lesson, and against the statements of the core.
    assert.deepEqual([n.revenue,n.net,n.margin,n.soon,n.due,n.ratio,n.cash,n.operating],[20000,2000,.1,8000,10000,.8,1500,-1500],where);assert.deepEqual([o.revenue,o.expenses,o.net,o.soon,o.due,o.cash,o.operating],[s.revenue,4500,net,1000+s.revenue,2000,500+paid,paid-3500],where);
    for(const x of[n,o]){assert.equal(x.net-x.uncollected+x.depreciation+x.unpaid,x.operating,where);assert(x.cash>=0,where);const t=A.totals(x.all);assert.equal(t.assets,t.liabilities+t.equity,where);assert(x.all.every(A.balanced),where);}
    assert.equal(o.uncollected,s.revenue-paid,where);assert(!/Note Payable|Equipment\b(?! is not)/.test(x.graph),where);
    // Names stand left of every bar and amounts right of it, in every state.
    const bars=[...x.graph.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(m=>[Number(m[1]),Number(m[1])+Number(m[2])]);assert(bars.length>=3,where);for(const [a,b]of bars)assert(a>=104&&b<=404.1,where+' '+a+' '+b);
    // Percentages from whole numbers, half up: 1000 times the share is an integer or it is marked as rounded.
    const pct=(a,b)=>{const t=1000*Math.abs(a);return(t%b?'≈ ':'= ')+(a<0?'−':'')+Math.floor((2*t+b)/(2*b))/10+'%';};if(s.look==='share')for(const y of[x.readout,x.formula])assert(y.endsWith(' '+pct(net,s.revenue)),where+y);if(s.look==='work'){const left=net-s.worth;for(const y of[x.readout,x.formula])assert(y.endsWith(' '+pct(left,s.revenue)),where+y);assert.equal(/counted for the owner’s work: Both shops have the same share\.$/.test(x.note),Math.abs(left/s.revenue-.1)<1e-9,where);}
    if(s.look==='soon')assert.equal(/needs its customers to pay in time/.test(x.note),500+paid<2000,where);}
   if(index===6){const r=M.reconcile(s),off=s.wrong==='digits'?90:0,gone=s.wrong==='unknown'?75:0,shop=600+2870-900-1200-320+350-s.check+off,bank=600+2870-900-1200-320+s.transfer-20-gone,right=600+2870-900-1200-320+350-s.check+s.transfer-20;
    // Both records by hand, from the lines that the lesson names. The bank never has the deposit or the check, and the shop never the payment or the fee.
    assert.deepEqual([r.shop,r.bank,r.shopRight,r.bankRight,r.gap],[shop,bank,right+off,right-gone,off+gone],where);assert(Math.min(shop,bank,right-gone)>=0&&Math.max(shop,bank,right+off)<=1700,where);
    assert.equal(r.lines.reduce((n,l)=>n+(l.shop||0),600),shop,where);assert([...r.written,...r.missing,r.fix].every(A.balanced),where);assert.equal(r.lines.filter(l=>l.shop===undefined||l.bank===undefined).length,gone?5:4,where);assert.equal(r.lines.filter(l=>l.shop!==undefined&&l.bank!==undefined&&l.shop!==l.bank).length,off?1:0,where);
    for(const l of r.lines)assert.equal(!!l.entry,l.shop!==undefined,where+l.name);const b=A.balances([...r.written,...r.missing]);for(const v of Object.values(b))assert(v>=0,where);
    // Neither missing entry is revenue, and the one that corrects the slip closes the gap.
    assert.equal(b.revenue,2870+350,where);assert.equal(b.receivable,300-s.transfer,where);assert.equal(b.bankFees,20,where);assert.deepEqual([b.rent,b.suppliesUsed],s.wrong==='account'?[0,900]:[900,0],where);if(off)assert.equal(A.balances([...r.written,...r.missing,r.fix]).cash,right,where);
    if(s.look==='left')assert.equal(/The two sides agree/.test(x.graph)&&/The two sides agree\./.test(x.note),off+gone===0,where);if(s.look==='lines'){assert.equal((x.graph.match(/>no line</g)||[]).length,gone?5:4,where);assert.equal(/equal by chance/.test(x.note),shop===bank,where);if(shop===bank)assert.notEqual(shop,right,where);}assert.equal(/Bank Fees Expense/.test(x.graph),s.look==='books',where);if(s.look==='books'){assert(x.note.includes(`raise Cash by ${A.money(s.transfer-20)}, but they lower July’s net income by $20, the bank fee`),where);}
    const bars=[...x.graph.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(m=>[Number(m[1]),Number(m[1])+Number(m[2])]);assert(bars.length>=2,where);for(const [a,c]of bars)assert(a>=108&&c<=404.1,where+' '+a+' '+c);}
   if(index===7){const r=M.unpaidBills(s),loss=6000*s.rate/100,left=loss-s.lost,needed=s.later*s.rate/100,all=w=>[M.OCTOBER.start,...w.october,...w.november],net=w=>['october','november'].map(k=>A.incomeStatement(w[k]).netIncome),b=A.balances(all(r.plan)),i=A.balances([M.OCTOBER.start,...r.plan.october]);
    // Both months by hand: 9,000 − 7,200 and 8,200 − 6,600, less the loss in the month in which each way writes it.
    assert.deepEqual(net(r.wait),[1800,1600-s.lost],where);assert.deepEqual(net(r.plan),[1800-loss,1600-(needed-left)],where);assert.deepEqual([r.left,r.needed],[left,needed],where);
    for(const n of[loss,left,needed,needed-left])assert(Number.isInteger(n)&&n>=0,where+' '+n);assert(needed>left,where+': the November entry has to add something');
    assert.deepEqual([i.cash,i.receivable,i.allowance],[800,6000,loss],where);assert.deepEqual([b.receivable,b.allowance],[s.later,needed],where);assert.equal(b.cash,800+6000+8200-s.lost-s.later-6600,where);assert(b.cash>=0,where);
    // Without an estimate the cash and the unpaid bills end the same; only the allowance is missing.
    const z=A.balances(all(r.wait));assert.deepEqual([z.cash,z.receivable,z.allowance],[b.cash,s.later,0],where);for(const w of[r.wait,r.plan]){const t=A.totals(all(w));assert.equal(t.assets,t.liabilities+t.equity,where);assert(all(w).every(A.balanced),where);}
    const shown={wait:['October = '+A.money(1800)+' · November = '+A.money(1600-s.lost)],estimate:[A.money(6000-loss)+' · October’s net income = '+A.money(1800-loss)],giveup:['before = '+A.money(6000-loss)+' · after = '+A.money(6000-loss)],again:['needed = '+A.money(needed)+' · still in it = '+A.money(left)+' · entry = '+A.money(needed-left)]}[s.look][0];assert(x.readout.endsWith(shown),where+x.readout);
    assert.equal(/used up now/.test(x.note),s.look==='giveup'&&left===0,where);assert.equal(/Nothing is left that/.test(x.note),s.look==='again'&&left===0,where);assert.equal(/only because customers owe as much/.test(x.note),s.look==='again'&&needed-left===s.lost,where);if(/only because/.test(x.note))assert.equal(s.later,6000,where);
    const bars=[...x.graph.matchAll(/<rect x="([\d.]+)" y="[\d.]+" width="([\d.]+)"/g)].map(m=>[Number(m[1]),Number(m[1])+Number(m[2])]);assert(bars.length>=2,where);for(const [a,c]of bars)assert(a>=160&&c<=404.1,where+' '+a+' '+c);
    // The picture: every amount beside a bar, and the length of the bar, which is measured against the longest one.
    const drawn={wait:[1800,1600,-s.lost,1600-s.lost],estimate:[6000,-loss,6000-loss,1800,-loss,1800-loss],giveup:[6000,-loss,6000-loss,6000-s.lost,-left,6000-loss],again:[needed,left,needed-left]}[s.look],picture=x.graph.match(/<svg[\s\S]*?<\/svg>/)[0];
    assert.deepEqual([...picture.matchAll(/>([−+]?)\$([\d,]+)</g)].map(m=>Number(m[2].replace(',',''))*(m[1]==='−'?-1:1)),drawn,where);assert.equal(bars.length,drawn.filter(n=>n).length,where);
    if(s.look==='again'){assert.equal(loss+needed-left,s.lost+needed,where);assert(x.graph.includes(`In both months together that is ${A.money(s.lost+needed)}: ${A.money(s.lost)} was written off, and ${A.money(needed)} is in the allowance`),where);}
    const size=drawn.filter(n=>n).map(Math.abs),long=size.indexOf(Math.max(...size)),unit=(bars[long][1]-bars[long][0])/size[long];for(const [i,[a,c]]of bars.entries())assert(Math.abs(c-a-size[i]*unit)<.2,where+' bar '+i);}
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
 assert.match(text(1),/net income is \$1,500, and owner’s equity ends the month at \$9,500/);assert.match(text(1),/Cash from operating is −\$500/);
 // Lesson 5: the closing entries it describes, the $7,500 it ends with, and what is left in the accounts one month later.
 const d=L[4].defaults,april=M.aprilEntries(d),end=M.closed({...d,stage:'all'}),[first,second,third]=end.map(e=>e.lines.map(l=>[l.account,l.side,l.amount]));
 assert.deepEqual(first,[['revenue','debit',4500],['capital','credit',4500]]);assert.deepEqual(second,[['capital','debit',2500],['rent','credit',1000],['wages','credit',1500]]);assert.deepEqual(third,[['capital','debit',500],['withdrawals','credit',500]]);
 assert.equal(A.balanceSheet(april).equity,7500);assert.equal(A.balances([...april,...end]).capital,7500);assert.match(text(4),/holds the \$6,000 from the start of April, plus \$2,000 of net income, minus the \$500 taken out: \$7,500/);assert.match(text(4),/credits Rent Expense \$1,000 and Wages Expense \$1,500, and debits Owner’s Capital \$2,500/);assert(text(4).includes('“On May 31, before May is closed”'));assert.match(text(4),/adds the revenue that is not closed yet, and subtracts the expenses and withdrawals that are not closed yet/);assert.match(M.model(4,d).graph,/On May 31, before May is closed/);assert(M.model(4,d).readout.startsWith('Owner’s Capital = '));assert.match(text(4),/Owner’s equity on the balance sheet is the owner’s whole part, and for April 30 it was \$7,500 already before the closing/);assert.match(text(4),/starts with the \$6,000 that Owner’s Capital still showed then/);assert.equal(A.balances(april).capital,6000);assert.match(text(4),/from the \$6,000 it started with/);
 assert.equal(A.balances(M.MAY).revenue,3500);assert.equal(A.balances([...april,...M.MAY]).revenue,8000);assert.match(text(4),/did \$4,500 of repairs in April and does \$3,500 in May/);
 for(const [v,label]of L[4].controls[0].options)if(v!=='expenses')assert(text(4).includes('“'+label+'”')||v==='revenue'&&text(4).includes('“Revenue is closed”'),label);assert(text(4).includes('“Revenue and expenses are closed”'));
 // Lesson 6: the two shops as it describes them, and what its try-outs lead to.
 const g=L[5].defaults,north=M.readShop(M.NORTH,g),south=M.readShop(M.SOUTH,g),at=x=>M.readShop(M.SOUTH,{...g,...x}),k=n=>n.toLocaleString('en-US');
 for(const [name,x]of[['North',north],['South',south]])for(const said of[`${name} has $${k(x.revenue)} of revenue and $${k(x.net)} of net income`,`${name}: ${k(x.net)} ÷ ${k(x.revenue)} = ${x.margin*100}%`,`${name}: ${k(x.soon)} ÷ ${k(x.due)} = ${x.ratio}`])assert(text(5).includes(said),said);
 assert.deepEqual([south.net,south.uncollected,south.depreciation,south.unpaid,south.operating],[1500,1500,500,500,1000]);assert.match(text(5),/net income for June, \$1,500\. Customers have not paid for \$1,500 of June’s repairs yet\..*\s\$1,500 away\.\s.*\$500 of depreciation .*\sAnother \$500 is wages .*\sTogether: 1,500 − 1,500 \+ 500 \+ 500 = 1,000\. The result, \$1,000, is the cash from operating activities/s);assert(text(5).includes(`so its expenses are $${k(south.expenses)}`));
 assert.equal(at({revenue:5000}).margin,north.margin);assert(at({revenue:4000}).net<0);assert.equal(at({collected:0}).ratio,south.ratio);assert(at({collected:0}).cash<at({collected:0}).due);assert(at({collected:50}).operating<0&&at({collected:100}).operating>0);
 assert.equal((south.net-900)/south.revenue,north.margin);assert.match(L[5].steps[3].activity.predict,/\$1,200 a month/);assert.equal(g.worth,0,'the first view must not show what step 4 asks the learner to predict');
 for(const s of L[5].steps.slice(1))assert(s.activity.test.startsWith('Press “Reset this example”'),'a step starts from the numbers in its text, whatever the last one changed');for(const x of[M.NORTH,M.SOUTH]){const b=A.balances([x.start]),now=A.balances([x.start,...x.june(g)]);assert.deepEqual([b.receivable,b.wagesPayable,b.supplies-now.supplies,b.payable-now.payable],[0,0,0,0]);}assert((south.net-1200)/south.revenue<north.margin);assert.match(L[5].steps[0].activity.hint,new RegExp('\\$'+k(south.expenses)));
 for(const [,label]of L[5].controls[0].options)assert(text(5).includes('“'+label+'”'),label);
 // Lesson 7: the two balances, both corrections and both mistakes as it describes them, and what its try-outs lead to.
 const w=L[6].defaults,rec=x=>M.reconcile({...w,...x}),r=rec({}),money=A.money,said=(...xs)=>{for(const x of xs)assert(text(6).includes(x),x);};
 said(`Only the fee changes July’s net income, which goes down by ${money(-A.incomeStatement(r.missing).netIncome)}.`);
 assert.deepEqual([r.shop,r.bank,r.shopRight,r.bankRight],[1000,1150,1100,1100]);assert.notEqual((r.shop+r.bank)/2,r.shopRight,'the corrected amount must not look like the average of the two');for(const l of r.lines)assert(![r.bank-r.shop,r.shop,r.bank,r.shopRight].includes(Math.abs(l.shop??l.bank)),'no line may look like the whole difference or like a balance: '+l.name);
 // Every way to add, subtract or leave out the four lines: a wrong one must not lead to the difference or to the corrected balance. One does, with all four on the bank’s side and every sign turned round.
 const lucky=[],sign=[-1,0,1];for(const a of sign)for(const b of sign)for(const c of sign)for(const e of sign){const v=350*a+400*b+120*c+20*e,way=[a,b,c,e].join();if(v===r.bank-r.shop&&way!=='-1,1,1,-1')lucky.push('difference '+way);if(r.bank+v===r.bankRight&&way!=='1,-1,0,0')lucky.push('bank '+way);if(r.shop+v===r.shopRight&&way!=='0,0,1,-1')lucky.push('shop '+way);}assert.deepEqual(lucky,['bank -1,1,-1,1']);
 said(`the shop’s books say ${money(r.shop)}, and the bank statement says ${money(r.bank)}`,`${k(r.bank)} + 350 − ${w.check} = ${k(r.bankRight)}`,`from ${money(r.shop)} to ${k(r.shop)} + ${w.transfer} − 20 = ${money(r.shopRight)}`,`For the payment: debit Cash ${money(w.transfer)}, credit Accounts Receivable ${money(w.transfer)}. For the fee: debit Bank Fees Expense $20, credit Cash $20.`,`wrote $230 for supplies that cost $320, the gap is ${money(rec({wrong:'digits'}).gap)}`,`the bank took out ${money(rec({wrong:'unknown'}).gap)} and nobody`,'Find the four lines that appear in only one record.','the two entries raise Cash by $100.','“'+L[6].controls[3].label+'”');
 assert.deepEqual(r.missing.map(e=>e.lines.map(l=>[l.account,l.side,l.amount])),[[['cash','debit',120],['receivable','credit',120]],[['bankFees','debit',20],['cash','credit',20]]]);
 const more=rec({check:600});assert.deepEqual([more.shop,more.bank,more.bankRight],[800,1150,900],'step 2: only the statement stays the same');assert.equal(rec({transfer:240}).shopRight,1220);assert.equal(rec({wrong:'account'}).gap,0);
 for(const s of L[6].steps.slice(2))assert(s.activity.test.startsWith('Press “Reset this example”'));for(const [,label]of L[6].controls[0].options)assert(text(6).includes('“'+label+'”'),label);
 // Lesson 8: the loss, the estimate, the write-off and the next estimate as it describes them, and what its try-outs lead to.
 const y=L[7].defaults,bills=x=>M.unpaidBills({...y,...x}),u=bills({}),says=(...xs)=>{for(const x of xs)assert(text(7).includes(x),x);},pairs=e=>e.lines.map(l=>[l.account,l.side,l.amount]),income=(w,x={})=>['october','november'].map(k=>A.incomeStatement(bills(x)[w][k]).netIncome);
 assert.deepEqual(pairs(u.waited),[['badDebt','debit',240],['receivable','credit',240]]);assert.deepEqual(pairs(u.estimate),[['badDebt','debit',300],['allowance','credit',300]]);assert.deepEqual(pairs(u.giveUp),[['allowance','debit',240],['receivable','credit',240]]);assert.deepEqual(pairs(u.again),[['badDebt','debit',190],['allowance','credit',190]]);
 says('does $9,000 of repairs in October','still owe $6,000','debit Bad Debt Expense $240, credit Accounts Receivable $240','about $5 of every $100','5% of $6,000, which is $300','for example when the customer is in bankruptcy','debit Bad Debt Expense $300, credit Allowance for Doubtful Accounts $300','this account has a newer name, “allowance for credit losses”','6,000 − 300 = $5,700','debit Allowance for Doubtful Accounts $240, credit Accounts Receivable $240','from $6,000 to $5,760, and the allowance goes down from $300 to $60','customers owe $5,000','the allowance should now be $250','$60 from October is still in it','When it finished them on November 1');
 // What the text says about a wrong estimate: the next entry makes up for the difference, dollar for dollar.
 for(const lost of[120,160,200])assert.equal(bills({lost}).again.lines[0].amount-u.again.lines[0].amount,lost-240);
 assert.equal(A.incomeStatement(u.october).totalRevenue,9000);assert.equal(6000-240,5760);assert.deepEqual([u.left,u.needed],[60,250]);assert.doesNotMatch(text(7),/\$190|1,800|1,360|1,500|1,410/,'step 4 and the comparison of the months ask for these');
 // No way to add, subtract or leave out the amounts of step 4 but the right one leads to the entry, and none of them is as large as it.
 const wrong=[];for(const a of[-1,0,1])for(const b of[-1,0,1])for(const c of[-1,0,1])for(const e of[-1,0,1])if([250*a+60*b+240*c+300*e].includes(190)&&[a,b,c,e].join()!=='1,-1,0,0')wrong.push([a,b,c,e].join());assert.deepEqual(wrong,['1,0,1,-1'],'this one is the same calculation: 300 − 240 is the 60');
 assert.deepEqual([income('wait'),income('wait',{lost:120})],[[1800,1360],[1800,1480]],'step 1: only November changes');assert.deepEqual([income('plan'),income('plan',{rate:8})].map(x=>x[0]),[1500,1320]);assert.equal(bills({later:8000}).again.lines[0].amount,340);assert.equal(bills({lost:120}).again.lines[0].amount,70);
 assert(L[7].steps[3].activity.test.startsWith('Press “Reset this example”'));for(const [,label]of L[7].controls[0].options)assert(text(7).includes('“'+label+'”'),label);
 // An allowance counts against what is due within a year, and no other lesson has one.
 const soon=A.currentPart([M.OCTOBER.start,...u.plan.october]);assert.equal(soon.totalAssets,800+6000-300);assert.deepEqual(soon.assets.map(r=>[r.account,r.amount]),[['cash',800],['receivable',6000],['allowance',-300]]);
 // Only lessons 7 and 8 use these accounts; the practice does not offer them.
 assert.deepEqual(A.IDS.filter(id=>A.ACCOUNTS[id].lessonOnly),['bankFees','allowance','badDebt']);const keeping=P.view({...B.fresh(),books:[{set:1,level:'effects',startedAt:NOW,actions:[]}]},{part:'books'});assert.match(keeping,/Interest Expense/);assert.doesNotMatch(keeping,/Bank Fees|Bad Debt|Doubtful/);
});
test('a prediction can be answered with what the learner has read before it',()=>{
 // A step opens with its title, its given facts and its question. The text and the model come afterwards, so a word that only
 // this step explains has to be in the given facts. A title or a goal only names it, so they do not count.
 const terms=['owner’s equity','revenue','expense','net income','income statement','balance sheet','debit','credit','trial balance','closing entries','share','current ratio','corrected balance','allowance','North','South','bank statement'],low=x=>x.toLowerCase();
 let read='';const open=[];L.forEach((l,i)=>{l.steps.forEach((s,j)=>{const a=s.activity,known=low(read+' '+(a.given||''));for(const t of terms)if(low(a.predict).includes(low(t))&&!known.includes(low(t)))open.push(`${i+1}.${j+1} ${t}`);
  for(const [said]of a.predict.matchAll(/(?<=\bthe )\$[\d,]+/g))if(!(a.given||'').includes(said)&&a.predict.split(said).length<3)open.push(`${i+1}.${j+1} ${said}`);read+=' '+[a.given||'',s.text].join(' ');});});
 assert.deepEqual(open,[]);
 const given=(i,j)=>L[i-1].steps[j-1].activity.given;assert.deepEqual(L.flatMap((l,i)=>l.steps.flatMap((s,j)=>s.activity.given?[i+1+'.'+(j+1)]:[])),['1.4','2.1','2.4','3.1','3.4','5.3','6.1','6.2','6.3','6.4','7.2','7.3','7.4','8.1','8.2','8.3','8.4']);
 const says=(i,j,...xs)=>{for(const x of xs)assert(given(i,j).includes(x),`${i}.${j} ${x}`);},k=n=>'$'+n.toLocaleString('en-US'),north=M.readShop(M.NORTH,L[5].defaults),south=M.readShop(M.SOUTH,L[5].defaults),r=M.reconcile(L[6].defaults),u=M.unpaidBills(L[7].defaults);
 says(6,1,`North has ${k(north.revenue)} of revenue and ${k(north.net)} of net income. So its share is ${north.margin*100}%`,`South has ${k(south.revenue)} of revenue, ${k(south.expenses)} of expenses and ${k(south.net)} of net income, so its share is ${south.margin*100}%`);
 says(6,3,`does ${k(south.revenue)} of repairs in June. Its expenses are ${k(south.expenses)}, and it pays ${k(south.revenue-south.uncollected-south.operating)} of them`);says(6,4,`${k(north.revenue)} of revenue and ${k(north.net)}`,`${k(south.revenue)} of revenue and ${k(south.net)}`);
 const amount=name=>k(Math.abs(r.lines.find(l=>name.test(l.name)).shop??r.lines.find(l=>name.test(l.name)).bank));says(7,2,`the ${amount(/check/i)} check, and ${amount(/deposit/i)} that`);says(7,3,`paid ${amount(/payment/i)} of`,`a fee of ${amount(/fee/i)}`);
 assert.equal(A.incomeStatement(u.october).totalRevenue,9000);says(8,1,'does $9,000 of repairs','still owe $6,000');says(8,2,`lose ${k(u.estimate.lines[0].amount)} of the $6,000`);says(8,3,`loss of ${k(u.estimate.lines[0].amount)}`,`a bill of ${k(u.giveUp.lines[0].amount)}`);says(8,4,`owe the shop ${k(L[7].defaults.later)}`,`lose ${L[7].defaults.rate}%`);
 // The facts stop before the answer.
 for(const [i,j,no]of[[5,3,/April|clos|Capital|same/i],[6,3,/500 (more|less)|uses? (it )?up/],[7,2,/1,100|books would/],[7,3,/net income|\$100/],[8,1,/too high|never/],[8,2,/not a debt|nobody is owed/],[8,3,/5,760|5,700|\$60|November’s/],[8,4,/\$60|\$190|\$250/]])assert.doesNotMatch(given(i,j),no,`${i}.${j}`);
});
test('no lesson text is one long block, and no sentence runs on',()=>{
 const words=x=>x.trim().split(/\s+/).length;for(const [i,l]of L.entries())for(const [j,s]of l.steps.entries()){for(const p of s.text.split('\n')){assert(p&&p===p.trim(),`${i+1}.${j+1} has an empty or untrimmed paragraph`);assert(words(p)<=80,`${i+1}.${j+1}: ${words(p)} words in one paragraph`);for(const x of p.split(/(?<=[.?!)])\s+(?=[A-Z“(])/))assert(words(x)<=36,`${i+1}.${j+1}: ${words(x)} words in one sentence: ${x}`);}}
});
test('the twenty-four questions of each lesson set have one right answer each, recomputed where there is a number',()=>{
 const all=L.flatMap(l=>[l.predict,...l.checks]),more=L.flatMap(l=>[l.again.predict,...l.again.checks]);assert.equal(L.length,8);for(const k of['id','prompt'])assert.equal(new Set([...all,...more].map(q=>q[k])).size,48);
 for(const list of[all,more]){assert.equal(list.length,24);const place=[0,0,0];for(const q of list){const right=q.options.filter(o=>q.correct.includes(o.id));assert.equal(q.options.length,3,q.id);assert.equal(right.length,1,q.id);assert(q.explanation.length>40,q.id);place[q.options.indexOf(right[0])]++;}
 for(const n of place)assert(n>=7&&n<=9,'the right answer moves around: '+place);}
 const said=q=>q.options.find(o=>q.correct.includes(o.id)).label,d=n=>'$'+n.toLocaleString('en-US');
 assert.equal(said(all[1]),d((12000-1000)-(5000-1000)));assert(said(all[3]).includes(d(5000-3000))&&said(all[3]).includes(d(3000-2000)));assert.equal(said(all[5]),d(9000+1200-500));assert(said(all[10]).includes(d(2400-3*200)));
 assert(said(more[0]).startsWith('Assets and liabilities both go up'));assert.equal(said(more[1]),d(10000+500-4000));assert.match(said(more[2]),/student still has to pay/);
 assert(said(more[3]).includes('Net income is '+d(3000-2000))&&said(more[3]).includes('down by '+d(2000+1500-3000)));assert.match(said(more[4]),/liability.*financing/);assert.equal(said(more[5]),d(7000-400+1000));
 assert.match(said(more[6]),/right-hand side/);assert.equal(said(more[7]),'Debit Owner’s Withdrawals $300, credit Cash $300');assert(said(more[8]).includes('differ by '+d(500-50)));
 assert.match(said(more[9]),/^In August/);assert(said(more[10]).startsWith(d(900-900/3)+' of Unearned Revenue, a liability'));assert.equal(said(more[11]),`Net income and assets are both ${d(1200/6)} too high.`);
 // Lesson 5. Each wrong amount is what one mistake leads to: leaving out the withdrawal or the expenses, or, with a net
 // loss, the loss itself or its sign; and in May, reading one month of the account only.
 const labels=q=>['0','1','2'].map(x=>q.options.find(o=>o.id===x).label);assert.equal(said(all[12]),'Cash $3,200 and Repair Revenue $0');assert.deepEqual(labels(all[13]),[7000+6000-4500-800,7000+6000-4500,7000+6000-800].map(d));
 const [debit,credit]=A.closingEntries([A.entry('rent','cash',900,'operating')]).expenses.lines;assert.equal(said(all[14]),`Debit ${A.ACCOUNTS[debit.account].name} ${d(debit.amount)}, credit ${A.ACCOUNTS[credit.account].name} ${d(credit.amount)}`);
 assert.match(said(more[12]),/^Accounts Payable/);assert.deepEqual(['payable','wages','withdrawals'].map(A.countsOnePeriod),[false,true,true]);assert.deepEqual(labels(more[13]),[4000+1500-1900,4000,4000-1500+1900].map(d));assert.deepEqual(labels(more[14]),[3000+2500,2500,3000].map(d));
 // Lesson 6. A wrong amount leaves out a step, takes one the wrong way round, or divides by the wrong number.
 const keeps=(name,kept,took)=>`${name}, which keeps $${kept/took*100} of each $100`;assert.deepEqual(labels(all[15]),[keeps('Truck B',300,1200),'Truck A, which keeps $50 of each $100','Truck B, which keeps $30 of each $100']);assert(300/1200>500/5000);
 assert.deepEqual(labels(all[16]),[(2000+4000)/3000,(2000+4000+6000)/3000,(2000+4000)/(3000+5000)].map(String));assert.notEqual(Math.round((2000+4000+6000)/(3000+5000)*10),20,'counting everything must not lead to the right answer');assert.deepEqual(labels(all[17]),[2000-900+300,2000-900-300,2000+900-300].map(d));
 assert.deepEqual(labels(more[15]),[`No, it will be ${d(4000-1500-1000)} short.`,`No, it will be ${d(4000-1500)} short.`,`Yes, and it will have ${d(1500+1000+6000-4000)} left.`]);const pc=(a,b)=>a/b*100+'%';assert.deepEqual(labels(more[16]),[`It fell from ${pc(10000,50000)} to ${pc(12000,80000)}.`,`It rose from ${pc(10000,50000)} to ${pc(12000,50000)}.`,`It fell from ${pc(10000,50000)} to ${pc(10000,80000)}.`]);
 const june=[A.entry('cash','revenue',6000,'operating')],own=[...june,A.entry('withdrawals','cash',2000,'financing')],hired=[...june,A.entry('wages','cash',2000,'operating')];assert.equal(A.incomeStatement(hired).netIncome-A.incomeStatement(own).netIncome,-2000);assert.equal(said(more[17]),'It would be $2,000 lower.');
 // Lesson 7. A wrong amount copies the other side, counts something twice, or takes a correction the wrong way round.
 assert.deepEqual(labels(all[18]),[500,560,500-60].map(d));assert.equal(560-60,500);assert.deepEqual(labels(all[19]),[3400+500-700,3400+500-700-15,3400-500+700].map(d));assert.match(said(all[20]),/that a customer sent to the bank$/);
 assert.equal(said(more[18]),'Add $200 to its own list, and take away $30.');assert.match(more[18].prompt,/\$2,000 in the bank\. The bank says \$2,170/);assert.equal(2000+200-30,2170);assert.deepEqual(labels(more[19]),[4200+400-30,5220,4200+400-30-650].map(d));assert.equal(5220-650,4200+400-30);
 // Of the three mistakes, only the wrong account leaves Cash as it should be.
 const paidBill=(id,n)=>A.balances([A.entry('cash','capital',500,'financing'),...(n?[A.entry(id,'cash',n,'operating')]:[])]).cash;assert.deepEqual([paidBill('rent',60),paidBill('wages',80),paidBill('wages',0)].map(n=>n===paidBill('wages',60)),[true,false,false]);assert.match(said(more[20]),/as \$60 of rent\.$/);assert.match(more[20].prompt,/the bank has already taken the \$60/,'an unpaid check could hide the other two mistakes');
 for(const q of[all[18],more[18]])assert.doesNotMatch(q.prompt+q.options.map(o=>o.label).join(),/reconcil|statement|transit|outstanding|balance|debit|credit|entry/i);
 for(const q of[all[18],all[19],all[20],more[18],more[19],more[20]]){const n=q.options.map(o=>o.label.length);assert(Math.max(...n)<=1.5*Math.min(...n),q.id+': '+n);}
 // Lesson 8. A wrong amount leaves out the loss, takes it off the wrong number or twice, or forgets what is in the allowance.
 assert.match(all[21].prompt,/calendars to 40 neighbors, one to each, for \$10.*about 1 neighbor in 20/);assert.deepEqual(labels(all[21]),[[40*10*19/20,'keep all 40 names on the list for now'],[40*10,'cross off a name when somebody does not pay'],[40*10*19/20,'cross two names off the list now']].map(([n,what])=>`Expect ${d(n)}, and ${what}.`));assert.equal(40/20,2);
 const first=A.entry('badDebt','allowance',8000*4/100),words=e=>`Debit ${A.ACCOUNTS[e.lines[0].account].name} ${d(e.lines[0].amount)}, credit ${A.ACCOUNTS[e.lines[1].account].name} ${d(e.lines[1].amount)}`;assert.deepEqual(labels(all[22]),[first,A.entry('allowance','receivable',320),A.entry('badDebt','receivable',320)].map(words));
 assert.deepEqual(labels(all[23]),[[4000-150,(4000-150)-(200-150)],[4000-150,4000-200-150],[4000,4000-200-150]].map(([a,b])=>`Customers owe ${d(a)}, and the shop expects to receive ${d(b)}.`));assert.equal(4000-200,(4000-150)-(200-150));
 assert.deepEqual(labels(more[21]),[3000*9/10-1800,3000-1800,(3000-1800)*9/10].map(d));assert.deepEqual(labels(more[22]),[0,350,500-350].map(d));assert.equal(A.incomeStatement([A.entry('allowance','receivable',350)]).netIncome,0);assert.deepEqual(labels(more[23]),[7000*3/100-80,7000*3/100,7000*3/100+80].map(d));
 // Two halves in one choice: the two halves that appear most often do not together make the right one.
 const common=(q,split)=>{const h=q.options.map(o=>o.label.split(split)),top=i=>{const n=h.map(x=>h.filter(y=>y[i]===x[i]).length);return n.every(k=>k===n[0])?null:h[n.indexOf(Math.max(...n))][i];};return[0,1].map(top);};
 for(const [q,split]of[[all[21],', and '],[all[22],', credit '],[all[23],', and ']]){const c=common(q,split),right=said(q).split(split);assert.notDeepEqual(c,right,q.id);}
 for(const q of[all[21],more[21]])assert.doesNotMatch(q.prompt+q.options.map(o=>o.label).join(),/allowance|bad debt|write.?off|expense|receivable|revenue|net income|debit|credit|entry|balance/i);
 // The two questions asked before lesson 6 use no word that it is there to explain.
 for(const q of[all[15],more[15]])assert.doesNotMatch(q.prompt+q.options.map(o=>o.label).join(),/margin|ratio|current (?:asset|liabilit)|net income|revenue|expense|asset|liabilit/i);
 // The right answer is never the only choice with, or the only one without, a reason beside it. In the second set and in
 // the six questions with new choices no choice has one.
 const why=o=>/because|, so /.test(o.label);
 for(const q of[...all,...more]){const right=why(q.options.find(o=>q.correct.includes(o.id)));assert(q.options.filter(o=>why(o)===right).length>1,q.id);if(more.includes(q)||q.replaces)assert(!q.options.some(why),q.id);}
});
// Two questions have a third version (below); here the second one stands in its place, as it was published.
const OLD=Object.fromEntries(C.RETIRED.map(t=>[t.id,t])),second=t=>t.replaces?.length>1?OLD[t.replaces.at(-2)]:t,FIRST=C.RETIRED.filter(t=>!t.replaces),NEWER=L.flatMap(l=>[l.predict,...l.checks,l.again.predict,...l.again.checks]).map(second).filter(t=>t.replaces);
const CHOICES=['l1-q1','l1-q2','l2-q1','l2-q3','l3-q3','l4-q2'].map(x=>'accounting-'+x),REVISED=NEWER.filter(t=>CHOICES.includes(t.replaces[0])),frozen=list=>require('node:crypto').createHash('sha256').update(JSON.stringify(list)).digest('hex');
test('six questions of the first set have new choices: the numbers and the place of the right answer stay, and the published wording is frozen',()=>{
 assert.deepEqual(REVISED.map(t=>t.id),CHOICES.map(x=>x+'-r2'));
 for(const t of REVISED){const old=OLD[t.replaces[0]];assert.equal(t.id,old.id+'-r2');assert.equal(t.sameQuestion,true);assert.equal(t.prompt.replace(' that starts that day',''),old.prompt);assert.equal(t.prompt===old.prompt,t.id!=='accounting-l4-q2-r2');assert.deepEqual(t.options.map(o=>o.id),old.options.map(o=>o.id));assert.deepEqual(t.correct,old.correct);assert.notDeepEqual(t.options,old.options);
  const reason=o=>/because|, so /.test(o.label);assert(old.options.every(o=>reason(o)!==old.correct.includes(o.id)),old.id+' could be answered from its form');
  // No choice stands out by its length either.
  const n=t.options.map(o=>o.label.length);assert(Math.max(...n)<=1.5*Math.min(...n),t.id+': '+n);}
 const says=(i,x)=>REVISED[i].options.find(o=>o.id===x).label,d=n=>'$'+n.toLocaleString('en-US');
 // Each wrong amount is what one mistake leads to: forgetting that the payment also lowers cash, or that it also lowers the debt;
 assert.deepEqual([says(1,'1'),says(1,'2')],[d(12000-(5000-1000)),d(12000-1000-5000)]);
 // counting only cash, or taking profit for cash; forgetting the withdrawal, or the month's net income;
 assert.deepEqual([says(2,'1'),says(2,'2')],['Net income is −$1,000, and everyday work made cash go down by $1,000.','Net income is $2,000, and everyday work made cash go up by $2,000.']);assert.deepEqual([says(3,'1'),says(3,'2')],[d(9000+1200),d(9000-500)]);
 // forgetting the adjusting entry, or counting two months from October 1 to December 31.
 assert.deepEqual([says(5,'1'),says(5,'2')],[2400,2400-2*200].map(n=>d(n)+' of Prepaid Insurance'));
 assert.equal(frozen(FIRST.filter(t=>CHOICES.includes(t.id))),'73e2a9a56bde8e94fb27acafdbf807a228688f15314b2bc8fa356f1aa5efe487');
});
test('three hard sentences are simpler in four questions; everything else about them stays, and the published wording is frozen',()=>{
 const simpler=NEWER.filter(t=>!REVISED.includes(t)),label=(t,x)=>t.options.find(o=>o.id===x).label;assert.deepEqual(simpler.map(t=>t.id),['l1-q3','l4-q1','l4-q3','l4-set2-q1'].map(x=>'accounting-'+x+'-r2'));assert.equal(FIRST.length,NEWER.length);
 for(const t of simpler){const old=OLD[t.replaces[0]];assert.equal(t.sameQuestion,true);assert.equal(t.explanation,old.explanation);assert.deepEqual(t.correct,old.correct);assert.deepEqual(t.options.map(o=>o.id),old.options.map(o=>o.id));}
 const [repair,band,wages,lawn]=simpler,was=t=>OLD[t.replaces[0]];
 assert.equal(repair.prompt,was(repair).prompt);assert.deepEqual(repair.options.filter(o=>o.id!=='0'),was(repair).options.filter(o=>o.id!=='0'));assert.equal(label(was(repair),'0'),'A repair that a customer has already paid $150 for and the shop has not done yet');assert.equal(label(repair,'0'),'A $150 repair that a customer has already paid for, but the shop has not done yet');
 assert.equal(band.prompt,was(band).prompt.replace('When is the $1,000 revenue?','When does the $1,000 count as revenue?'));assert.equal(lawn.prompt,was(lawn).prompt.replace('when is the $120 revenue?','when does the $120 count as revenue?'));for(const t of[band,lawn]){assert.notEqual(t.prompt,was(t).prompt);assert.deepEqual(t.options,was(t).options);}
 assert.equal(wages.prompt,was(wages).prompt.replace('has earned and not yet been paid','has earned but has not been paid yet'));assert.notEqual(wages.prompt,was(wages).prompt);assert.deepEqual(wages.options.filter(o=>o.id!=='1'),was(wages).options.filter(o=>o.id!=='1'));assert.equal(label(wages,'1'),'Nothing is wrong with them.');
 assert.equal(frozen(FIRST),'82116e040f4fcf71b35e668f9c1c0a895459ee24b5576a5cfc00390f0fbe588a');
});
test('the question asked before lesson 1 uses everyday words, says the same as the version before it, and gives the terms in its explanation',()=>{
 const t=L[0].predict,was=OLD['accounting-l1-q1-r2'],label=(x,id)=>x.options.find(o=>o.id===id).label;
 assert.deepEqual([t.id,t.replaces,t.sameQuestion,t.correct],['accounting-l1-q1-r3',['accounting-l1-q1-r2','accounting-l1-q1'],true,was.correct]);assert.deepEqual(t.options.map(o=>o.id),was.options.map(o=>o.id));assert.deepEqual(C.RETIRED.filter(x=>x.replaces).map(x=>x.id),['accounting-l1-q1-r2','accounting-l2-q1-r2']);assert(t.prompt.startsWith('A shop borrows $2,000 from a bank.'));
 // No word that the lesson is there to explain. Everything it does explain is in the explanation.
 const terms=/asset|liabilit|equity|debit|credit|account|payable|receivable|revenue|expense|net income|balance sheet/i;assert.doesNotMatch(t.prompt+t.options.map(o=>o.label).join(),terms);assert.match(was.options.map(o=>o.label).join(),terms);for(const w of ['assets','liabilities','owner’s equity'])assert(t.explanation.includes(w),w);
 // Each choice says in plain words what its place in the earlier version said, worked out from the choice itself:
 // what the shop has, what it owes, and what is left for the owner.
 const plain=s=>({has:/has \$2,000 more/.test(s)?1:0,owes:/owes \$2,000 more/.test(s)?1:0,left:/richer/.test(s)?1:/poorer/.test(s)?-1:0}),said=s=>{const up=/^(.*?) (?:both )?go up/.exec(s)[1];return{has:/assets/i.test(up)?1:0,owes:/liabilities/i.test(up)?1:0,left:/equity/.test(up)?1:/equity goes down/.test(s)?-1:0};};
 for(const o of t.options)assert.deepEqual(plain(o.label),said(label(was,o.id)),o.label);
 // The right one is what the loan does in the books.
 const loan=[A.entry('cash','note',2000,'financing')],s=A.balanceSheet(loan);assert.deepEqual([s.totalAssets,s.totalLiabilities,s.equity],[2000,2000,0]);assert.deepEqual(plain(label(t,'0')),{has:1,owes:1,left:0});
 const n=t.options.map(o=>o.label.length);assert(Math.max(...n)<=1.5*Math.min(...n));
});
test('the question asked before lesson 2 uses everyday words too, keeps its numbers, and names net income only in its explanation',()=>{
 const t=L[1].predict,was=OLD['accounting-l2-q1-r2'],label=(x,id)=>x.options.find(o=>o.id===id).label,amounts=s=>s.match(/\$[\d,]+/g);
 assert.deepEqual([t.id,t.replaces,t.sameQuestion,t.correct],['accounting-l2-q1-r3',['accounting-l2-q1-r2','accounting-l2-q1'],true,was.correct]);assert.deepEqual(t.options.map(o=>o.id),was.options.map(o=>o.id));assert.deepEqual(amounts(t.prompt),amounts(was.prompt));
 // "Profit" is left out as well: counting only the money received, a loss could be defended.
 const terms=/net income|net loss|profit|revenue|expense|income statement|receivable|operating|asset|liabilit|equity/i;assert.doesNotMatch(t.prompt+t.options.map(o=>o.label).join(),terms);assert.match(was.options.map(o=>o.label).join(),terms);assert(t.explanation.includes('is called net income, or profit'));
 // Each choice gives the same two results as its place in the earlier version.
 const n=s=>Number(s.replace(/[$,]/g,'')),plain=s=>{const m=/^The owner is (\$[\d,]+) (richer|poorer), and the shop has (\$[\d,]+) (more|less) cash\.$/.exec(s);return[m[2]==='richer'?n(m[1]):-n(m[1]),m[4]==='more'?n(m[3]):-n(m[3])];},
  said=s=>{const m=/^Net income is (−?)(\$[\d,]+), and everyday work made cash go (up|down) by (\$[\d,]+)\.$/.exec(s);return[m[1]?-n(m[2]):n(m[2]),m[3]==='up'?n(m[4]):-n(m[4])];};
 for(const o of t.options)assert.deepEqual(plain(o.label),said(label(was,o.id)),o.label);
 // The right one is what the books say, for the owner's part as for cash.
 const month=[A.entry('cash','revenue',2000,'operating'),A.entry('receivable','revenue',3000),A.entry('wages','cash',3000,'operating')],s=A.balanceSheet(month);assert.equal(A.incomeStatement(month).netIncome,2000);assert.deepEqual(plain(label(t,'0')),[s.equity,A.balances(month).cash]);
 const k=t.options.map(o=>o.label.length);assert(Math.max(...k)<=1.5*Math.min(...k));
});
test('answers saved under each earlier version keep the choices they were given to, also after going back, and clearing leads to the new ones',()=>{
 const l=L[0],old=[l.predict,...l.checks].map(t=>OLD[t.replaces?.at(-1)]||t),at=new Date().toISOString(),has=(h,s)=>h.app.innerHTML.includes(s),wrong=old[0].options.find(o=>o.id==='1').label;
 const h1=harness('accounting');h1.click('start');const done=h1.saved(),{E}=h1;done.contentVersion='accounting-1';done.lessons.length=done.labs.length=4;
 old.forEach((t,k)=>{const answer={choices:[k?'0':'1'],explanation:'Reason '+k,otherHelp:false};done.records[t.id]={draft:answer,status:'submitted',feedbackSeen:true,submissions:[{at,answer,result:k?'correct':'revisit',support:{phase:k?'check':'predict',lessonSeen:k>0,feedbackSeen:false,otherHelp:false}}]};});
 delete done.records[l.predict.id];Object.assign(done,{view:'lesson',lessonIndex:0,stage:'review',questionIndex:1});done.lessons[0]={seenSteps:[0,1,2,3],reviewed:true};
 const load=state=>harness('accounting',new Map([[E.SCHEMA,JSON.stringify(state)]])),press=(h,s)=>{const b=h.app.querySelector(s);assert(b,s);h.app.events.click({target:b});};
 const up=E.hydrate(done);assert(up);assert.equal(up.contentVersion,C.VERSION);assert.deepEqual(up.records,done.records);assert.equal(E.lessonDone(up,0),true);assert.deepEqual([up.events.at(-1).type,up.events.at(-1).lessons],['lessons_added',L.slice(4).map(l=>l.id)]);
 // The version after that: new choices in the first two questions, and the old sentence in the third.
 const mixed=JSON.parse(JSON.stringify(done)),mine=[second(l.predict),l.checks[0],old[2]];mixed.contentVersion='accounting-2';mine.forEach((t,k)=>{mixed.records[t.id]=JSON.parse(JSON.stringify(done.records[old[k].id]));if(t!==old[k])delete mixed.records[old[k].id];});
 const m=load(mixed);assert.deepEqual(E.hydrate(mixed).records,mixed.records);assert(has(m,old[2].options.find(o=>o.id==='0').label));assert(!has(m,wrong));assert.equal((m.app.innerHTML.match(/You answered an earlier wording of this question/g)||[]).length,2);assert.equal(E.questions(E.hydrate(mixed),0).checks[1].id,old[2].id);
 const h=load(done);assert(has(h,wrong));assert.match(h.app.innerHTML,/You answered an earlier wording of this question/);
 press(h,'[data-phase="predict"]');assert(has(h,wrong));assert.equal(h.app.querySelector('[name="explanation"]').value,'Reason 0');assert.match(h.app.innerHTML,/You began an earlier wording of this question/);
 // Half done: the answered question stays as it was, and the next one is asked with its new choices.
 const half=JSON.parse(JSON.stringify(done));delete half.records[old[1].id];delete half.records[old[2].id];Object.assign(half,{stage:'check',questionIndex:0});half.lessons[0].reviewed=false;const g=load(half);assert(has(g,'$8,000</span>'));assert(!has(g,'because cash went down'));
 // Cleared once, the lesson asks its second set; cleared again, the first set with its new choices, whose answers have been seen.
 const s=E.hydrate(done);E.clearLesson(s,0);assert.equal(E.questions(s,0).predict.id,l.again.predict.id);E.clearLesson(s,0);assert.equal(E.questions(s,0).predict.id,l.predict.id);
 const c=load(s);assert(!has(c,wrong));c.choose('0',l.predict);c.submit();assert.equal(c.saved().records[l.predict.id].submissions[0].support.feedbackSeen,true);assert(E.hydrate(c.saved()));
});
test('lessons 5 to 8 are added after the four published lessons, which stay as they were, and a finished record goes on with them',()=>{
 const asked=l=>[l.predict,...l.checks,l.again.predict,...l.again.checks];
 assert.deepEqual(L.map(l=>frozen(asked(l).map(second)).slice(0,12)),['9a58e26b2cf6','733e93c03ade','3350c0f57a19','d03674c2df23','83797a678d57','7a01d485663f','a5a2852e7bdd','f05a67f736ac'],'a published question is changed only as a new version (REVISED)');assert.deepEqual([0,1].map(i=>frozen(L[i].predict).slice(0,12)),['6851b91fdd5f','23f8b5bca74f']);
 const h=harness('accounting'),{E}=h,s=E.fresh();
 for(const [i,l]of L.slice(0,4).entries()){for(const [k,t]of[l.predict,...l.checks].map(second).entries()){E.update(s,t.id,{choices:[t.correct[0]],explanation:'Reason '+k,otherHelp:false});assert(E.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
 // The record as version 3 saved it: four lessons, all done, on the summary.
 const done=JSON.parse(JSON.stringify(s));Object.assign(done,{contentVersion:'accounting-3',view:'summary',lessonIndex:3,stage:'review',questionIndex:1});done.lessons.length=done.labs.length=4;
 const up=E.hydrate(done);assert(up,'a finished record was rejected');assert.equal(up.contentVersion,C.VERSION);assert.deepEqual(up.records,done.records);assert.deepEqual(up.lessons.slice(0,4),done.lessons);assert.deepEqual(up.labs.slice(0,4),done.labs);assert.deepEqual(up.events.slice(0,-1),done.events);
 assert.deepEqual([up.view,up.lessonIndex,up.stage],['orientation',4,'predict']);assert.deepEqual(L.map((_,i)=>E.lessonDone(up,i)),[true,true,true,true,false,false,false,false]);assert.deepEqual(E.hydrate(JSON.parse(JSON.stringify(up))),up);
 const g=harness('accounting',new Map([[E.SCHEMA,JSON.stringify(done)]]));assert.match(g.app.innerHTML,/Closing the month/);clean(g.app.innerHTML,'finished record');g.click('open',4);assert(g.app.innerHTML.includes(L[4].predict.prompt));
 // One that says it is finished and is not stays refused.
 const bad=JSON.parse(JSON.stringify(done));bad.lessons[2].reviewed=false;assert.equal(E.hydrate(bad),null);
});
// The question before lesson 1 changed after version 4, the one before lesson 2 after version 5, and none after version 6.
for(const [version,at]of[['accounting-4',0],['accounting-5',1]])test('a record of all five lessons from '+version+' opens after a question changed and lessons 6 to 8 were added: finished, half done or only begun, with the wording it was given',()=>{
 const {E}=harness('accounting'),s=E.fresh(),q=L[at].predict,asked=t=>L.findIndex(l=>l.predict===t)<at&&L.some(l=>l.predict===t)?t:second(t),was=second(q),load=r=>harness('accounting',new Map([[E.SCHEMA,JSON.stringify(r)]])),has=(h,x)=>h.app.innerHTML.includes(x),mine=was.options.find(o=>o.id==='1').label,mark=/an earlier wording of this question/;
 for(const [i,l]of L.slice(0,5).entries()){for(const [k,t]of[l.predict,...l.checks].map(asked).entries()){E.update(s,t.id,{choices:[i!==at||k?t.correct[0]:'1'],explanation:'Reason '+i+k,otherHelp:false});assert(E.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
 Object.assign(s,{contentVersion:version,view:'summary',lessonIndex:4,stage:'review',questionIndex:1});s.lessons.length=s.labs.length=5;
 // Finished: every answer as it was, and the start page leads to the new lesson.
 const up=E.hydrate(s);assert(up);assert.equal(up.contentVersion,C.VERSION);assert.deepEqual([up.view,up.lessonIndex,up.stage],['orientation',5,'predict']);assert.deepEqual(up.records,s.records);assert.deepEqual([up.events.at(-1).type,up.events.at(-1).lessons],['lessons_added',[L[5].id,L[6].id,L[7].id]]);assert.deepEqual(L.map((_,i)=>E.lessonDone(up,i)),[true,true,true,true,true,false,false,false]);const f=load(s);clean(f.app.innerHTML,'finished');f.click('open',at);assert(has(f,mine));assert(!has(f,q.prompt));assert.match(f.app.innerHTML,mark);
 // Only a choice was made, and nothing checked: the old wording waits with it. Only looked at: the new wording.
 const some=(record)=>{const r=E.fresh();r.contentVersion=version;r.lessons.length=r.labs.length=5;Object.assign(r,{view:'lesson',lessonIndex:at});if(record)r.records[was.id]=record;return r;};
 const draft=load(some({draft:{choices:['1'],explanation:'',otherHelp:false},status:'draft',feedbackSeen:false,submissions:[]}));assert(has(draft,mine));assert.match(draft.app.innerHTML,mark);
 for(const h of[load(some({draft:{choices:[],explanation:'',otherHelp:false},status:'draft',feedbackSeen:false,submissions:[]})),load(some())]){assert(has(h,q.prompt));assert(!has(h,mine));assert.doesNotMatch(h.app.innerHTML,mark);}
 // Cleared twice, the lesson asks the new wording. The answer was open before, so it counts as seen.
 up.records[was.id].feedbackSeen=true;E.clearLesson(up,at);E.clearLesson(up,at);assert.equal(E.questions(up,at).predict.id,q.id);assert.equal(E.record(up,q.id).feedbackSeen,true);
});
test('a record of all five lessons from accounting-6 keeps every answer and goes on with lesson 6, and one that claims to be finished and is not stays refused',()=>{
 const {E}=harness('accounting'),s=E.fresh();
 for(const [i,l]of L.slice(0,5).entries()){for(const [k,t]of[l.predict,...l.checks].entries()){E.update(s,t.id,{choices:[t.correct[0]],explanation:'Reason '+i+k,otherHelp:false});assert(E.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
 Object.assign(s,{contentVersion:'accounting-6',view:'summary',lessonIndex:4,stage:'review',questionIndex:1});s.lessons.length=s.labs.length=5;
 const up=E.hydrate(s);assert(up);assert.deepEqual(up.records,s.records);assert.deepEqual(up.lessons.slice(0,5),s.lessons);assert.deepEqual(up.labs.slice(0,5),s.labs);assert.deepEqual(up.labs[5],L[5].defaults);assert.deepEqual([up.view,up.lessonIndex,up.stage],['orientation',5,'predict']);assert.deepEqual(E.hydrate(JSON.parse(JSON.stringify(up))),up);
 const h=harness('accounting',new Map([[E.SCHEMA,JSON.stringify(s)]]));assert.match(h.app.innerHTML,/Reading the statements/);assert.doesNotMatch(h.app.innerHTML,/an earlier wording/);clean(h.app.innerHTML,'five lessons');h.click('open',5);assert(h.app.innerHTML.includes(L[5].predict.prompt));
 const bad=JSON.parse(JSON.stringify(s));bad.lessons[4].reviewed=false;assert.equal(E.hydrate(bad),null);
});
test('a record of all six lessons from accounting-7 keeps every answer and goes on with lesson 7, and one that claims to be finished and is not stays refused',()=>{
 const {E}=harness('accounting'),s=E.fresh();
 for(const [i,l]of L.slice(0,6).entries()){for(const [k,t]of[l.predict,...l.checks].entries()){E.update(s,t.id,{choices:[t.correct[0]],explanation:'Reason '+i+k,otherHelp:false});assert(E.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
 Object.assign(s,{contentVersion:'accounting-7',view:'summary',lessonIndex:5,stage:'review',questionIndex:1});s.lessons.length=s.labs.length=6;s.labs[5]={...s.labs[5],worth:900};
 const up=E.hydrate(s);assert(up);assert.deepEqual(up.records,s.records);assert.deepEqual(up.lessons.slice(0,6),s.lessons);assert.deepEqual(up.labs.slice(0,6),s.labs);assert.deepEqual(up.labs[6],L[6].defaults);assert.deepEqual([up.view,up.lessonIndex,up.stage],['orientation',6,'predict']);assert.deepEqual(up.events.at(-1).lessons,[L[6].id,L[7].id]);assert.deepEqual(E.hydrate(JSON.parse(JSON.stringify(up))),up);
 const h=harness('accounting',new Map([[E.SCHEMA,JSON.stringify(s)]]));assert.match(h.app.innerHTML,/Checking cash with the bank/);assert.doesNotMatch(h.app.innerHTML,/an earlier wording/);clean(h.app.innerHTML,'six lessons');h.click('open',6);assert(h.app.innerHTML.includes(L[6].predict.prompt));
 // Half way through lesson 6, the place is kept.
 const half=JSON.parse(JSON.stringify(s));Object.assign(half,{view:'lesson',stage:'check',questionIndex:1});half.lessons[5].reviewed=false;delete half.records[L[5].checks[1].id];const on=E.hydrate(half);assert.deepEqual([on.view,on.lessonIndex,on.stage,on.questionIndex],['lesson',5,'check',1]);assert.deepEqual(on.records,half.records);
 const bad=JSON.parse(JSON.stringify(s));bad.lessons[5].reviewed=false;assert.equal(E.hydrate(bad),null);
});
test('a record of all seven lessons from accounting-8 keeps every answer and goes on with lesson 8, and one that claims to be finished and is not stays refused',()=>{
 const {E}=harness('accounting'),s=E.fresh();
 for(const [i,l]of L.slice(0,7).entries()){for(const [k,t]of[l.predict,...l.checks].entries()){E.update(s,t.id,{choices:[t.correct[0]],explanation:'Reason '+i+k,otherHelp:false});assert(E.submit(s,t.id,k?'check':'predict'));}s.lessons[i]={seenSteps:[0,1,2,3],reviewed:true};}
 Object.assign(s,{contentVersion:'accounting-8',view:'summary',lessonIndex:6,stage:'review',questionIndex:1});s.lessons.length=s.labs.length=7;s.labs[6]={...s.labs[6],wrong:'digits'};
 const up=E.hydrate(s);assert(up);assert.equal(up.contentVersion,C.VERSION);assert.deepEqual(up.records,s.records);assert.deepEqual(up.lessons.slice(0,7),s.lessons);assert.deepEqual(up.labs.slice(0,7),s.labs);assert.deepEqual(up.labs[7],L[7].defaults);assert.deepEqual([up.view,up.lessonIndex,up.stage],['orientation',7,'predict']);assert.deepEqual(up.events.at(-1).lessons,[L[7].id]);assert.deepEqual(E.hydrate(JSON.parse(JSON.stringify(up))),up);
 const h=harness('accounting',new Map([[E.SCHEMA,JSON.stringify(s)]]));assert.match(h.app.innerHTML,/Customers who never pay/);assert.doesNotMatch(h.app.innerHTML,/an earlier wording/);clean(h.app.innerHTML,'seven lessons');h.click('open',7);assert(h.app.innerHTML.includes(L[7].predict.prompt));
 // Half way through lesson 7, the place is kept.
 const half=JSON.parse(JSON.stringify(s));Object.assign(half,{view:'lesson',stage:'check',questionIndex:1});half.lessons[6].reviewed=false;delete half.records[L[6].checks[1].id];const on=E.hydrate(half);assert.deepEqual([on.view,on.lessonIndex,on.stage,on.questionIndex],['lesson',6,'check',1]);assert.deepEqual(on.records,half.records);
 const bad=JSON.parse(JSON.stringify(s));bad.lessons[6].reviewed=false;assert.equal(E.hydrate(bad),null);
});
test('closing the books of either practice month leaves the permanent accounts only, and Owner’s Capital with the owner’s equity of the balance sheet',()=>{
 for(const [set,equity]of[[ONE,5965],[TWO,7376]]){const e=set.books.map(x=>x.entry),c=A.closingEntries(e),after=[...e,...Object.values(c)],b=A.balances(after);
  assert.deepEqual(Object.keys(c),['revenue','expenses','withdrawals']);assert.equal(b.capital,equity);assert.equal(A.balanceSheet(e).equity,equity);assert.equal(A.balanceSheet(after).equity,equity);assert.deepEqual(A.cashFlow(after),A.cashFlow(e));
  for(const id of A.IDS)if(A.countsOnePeriod(id))assert.equal(b[id],0,id);else if(id!=='capital')assert.equal(b[id],A.balances(e)[id],id);assert.deepEqual(A.closingEntries(after),{});}
 assert.match(P.view(full(),{part:'books'}),/In part 6 you close these books, so that April can begin\. Lesson 5 explains how\./);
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

test('a cleared lesson asks its second set, comes back to the first one after that, and earlier records keep loading',()=>{
 const h=harness('accounting'),{E}=h,first=L[0],press=(s,where=h.app)=>{const e=where.querySelector(s);assert(e,'Missing '+s);if(e.onclick)e.onclick();else h.app.events.click({target:e,preventDefault(){}});};
 const play=q=>{assert(h.app.innerHTML.includes(q.predict.prompt),q.predict.id);h.choose(q.predict.correct[0],q.predict);h.submit();h.submit();for(let j=0;j<4;j++){h.click('skip-step-prediction');h.click('next-step');}for(const t of q.checks){assert(h.app.innerHTML.includes(t.prompt),t.id);h.choose(t.correct[0],t);h.submit();h.submit();}for(const t of[q.predict,...q.checks])assert(h.app.innerHTML.includes(t.explanation.slice(0,40)),t.id+' in the review');};
 const clear=words=>{press('[data-q-over]');const box=h.document.body.children.at(-1);assert.match(box.innerHTML,words);press('[data-q-clear]',box);assert(E.hydrate(h.saved()));};
 h.click('open',0);play(first);assert.equal(E.setNumber(h.saved(),0),0);
 clear(/will be new ones; the lesson in between is the same/);assert.equal(E.setNumber(h.saved(),0),1);assert.equal(E.setNumber(h.saved(),1),0,'the other lessons stay where they were');
 play(first.again);const s=h.saved();assert.equal(E.lessonDone(s,0),true);assert.deepEqual(Object.keys(s.records).sort(),[first.again.predict,...first.again.checks].map(t=>t.id).sort());assert.equal(s.records[first.again.checks[0].id].submissions[0].support.feedbackSeen,false,'its answers had not been seen before');assert(E.hydrate(s));
 clear(/come from the other set, which you have had before/);assert.equal(E.setNumber(h.saved(),0),0);play(first);assert.equal(h.saved().records[first.checks[0].id].submissions[0].support.feedbackSeen,true,'this time they had been');assert(E.hydrate(h.saved()));
 // Finishing the course after that: the summary, its report and the export name the questions that were answered.
 clear(/had before/);play(first.again);h.click('continue');for(const l of L.slice(1)){play(l);h.click('continue');}assert.equal(h.saved().view,'summary');h.click('export-md');h.click('export-json');assert.equal(E.exportRecord(h.saved()).taskDefinitions[0].again.predict.id,first.again.predict.id);
 // A lesson cleared before it had a second set names none: it goes on with the questions answered since then.
 const old=h.saved(),entry=old.events.find(e=>e.type==='lesson_cleared');delete entry.set;for(const t of[first.again.predict,...first.again.checks])delete old.records[t.id];
 for(const t of[first.predict,...first.checks]){E.update(old,t.id,{choices:[t.correct[0]],explanation:'',otherHelp:false});E.submit(old,t.id,'check');}
 assert(E.hydrate(old));assert.equal(E.setNumber(old,0),0);assert.equal(E.nextQuestions(old,0),'new');E.clearLesson(old,0);assert.equal(E.setNumber(old,0),1);assert(E.hydrate(old));
 for(const set of[2,'1',null]){const bad=h.saved();bad.events.find(e=>e.type==='lesson_cleared').set=set;assert.equal(E.hydrate(bad),null,String(set));}
});

const answer=(x,level='sides',change={})=>({equity:B.equityMove(x),lines:x.entry.lines.map((l,i)=>({account:l.account,direction:A.directionFor(l.account,l.side),...(level==='sides'?{side:l.side}:{}),...(change[i]||{})})),amount:B.amountOf(x)});
test('the check accepts each entry in either order and names the first part that is wrong',()=>{
 let kinds=new Set;
 for(const level of['effects','sides'])for(const x of B.SETS.flatMap(s=>s.books)){const a=answer(x,level);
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
 for(const x of B.SETS.flatMap(s=>s.books))for(const [id,[kind,message]]of Object.entries(x.traps)){assert(A.ACCOUNTS[id],`${x.id} ${id}`);assert(['account','period'].includes(kind));assert(!x.entry.lines.some(l=>l.account===id),`${x.id}: ${id} is a right account`);assert(message.length>20);}
});
test('amounts are read as a learner writes them',()=>{
 for(const [s,n]of[['600',600],['$600',600],['1,200',1200],[' 15.00 ',15],['0.5',.5]])assert.equal(B.parseAmount(s),n,s);for(const s of['','abc','-5','6e2','1/2','600 dollars',null])assert.equal(B.parseAmount(s),null,String(s));
});

const run=(answers,items,make)=>({set:B.SETS.find(s=>[s.sort,s.mistakes,s.read,s.cash,s.close,s.owed].includes(items)).set,startedAt:NOW,answers:items.slice(0,answers).map((x,i)=>({item:x.id,reason:'The shop has it.',unsure:false,at:NOW,...make(x,i)}))});
// The right answer to a question about the statements, as a learner would type or choose it.
const solved=x=>({answer:x.starts?B.closing(x.of).starts.join(' '):B.offered(x)?{...B.entryKey(x),amount:A.money(B.entryKey(x).amount)}:x.marks?B.alone(x.marks).join(' '):x.options?x.answer:x.id[1]==='2'?String(Math.round(x.value)):x.id[1]==='5'?x.value.toFixed(1):A.money(x.value)});
function full(level='sides',set=ONE){const r=B.fresh();r.sort.push(run(12,set.sort,s=>({choice:s.answer})));r.mistakes.push(run(10,set.mistakes,m=>({what:m.what,income:B.incomeAnswer(m)})));r.read.push(run(9,set.read,solved));r.cash.push(run(9,set.cash,solved));r.close.push(run(9,set.close,solved));r.owed.push(run(9,set.owed,solved));
 r.books.push({set:set.set,level,startedAt:NOW,actions:set.books.map(x=>({type:'try',entry:x.id,at:NOW,...answer(x,level)}))});return r;}
test('a record keeps the answers only, and results are worked out from it',()=>{
 for(const set of B.SETS){const r=full('sides',set),again=B.hydrate(JSON.stringify(r));assert.deepEqual(again,r);assert.doesNotMatch(JSON.stringify(r),/correct|score/);
  const s=B.summary(r.books[0]);assert.deepEqual([s.posted,s.first,s.shown,s.equity,s.asked],[17,17,0,17,17]);}
 // One wrong try, then a shown entry, then the rest.
 const wrong=B.fresh(),tryOf=(x,change)=>({type:'try',entry:x.id,at:NOW,...answer(x,'sides',change)});
 wrong.books.push({set:1,level:'sides',startedAt:NOW,actions:[tryOf(ONE.books[0]),tryOf(ONE.books[1],{1:{account:'revenue'}}),{type:'show',entry:'b2',at:NOW},tryOf(ONE.books[2])]});
 const w=B.summary(B.hydrate(wrong).books[0]);assert.deepEqual([w.posted,w.first,w.shown,w.kinds.account],[3,2,1,1]);
});
test('a record that does not fit is refused as a whole',()=>{
 const broken=[r=>{r.schema='other';},r=>{r.version=2;},r=>{r.sort='';},r=>{r.sort[0].set=2;},r=>{r.books[0].set=2;},r=>{r.mistakes[0].set=3;},r=>{delete r.sort[0].set;},r=>{r.sort[0].answers[0].choice='both';},r=>{r.sort[0].answers[0].item='s2';},r=>{r.sort[0].answers[0].reason=null;},r=>{delete r.sort[0].answers[0].reason;},r=>{r.sort[0].answers[0].shownAt='soon';},r=>{r.sort[0].answers[0].reason='x'.repeat(B.TEXT_LIMIT+1);},r=>{r.sort[0].answers.push(r.sort[0].answers[0]);},r=>{r.mistakes[0].answers[0].income='up';},r=>{r.books[0].level='hard';},r=>{r.books[0].actions[0].entry='b2';},r=>{r.books[0].actions[0].lines.pop();},r=>{r.books[0].actions[0].equity='';},r=>{r.books[0].actions[0].at='soon';},r=>{r.books[0].actions[0].lines[0].account='constructor';},r=>{r.books[0].actions[0].type='edit';},r=>{r.read='';},r=>{r.read=null;},r=>{r.cash='';},r=>{r.cash=null;},r=>{r.cash[0].set=2;},r=>{r.cash[0].answers[1].answer='s5';},r=>{r.cash[0].answers[2].answer='much';},r=>{r.close='';},r=>{r.close=null;},r=>{r.close[0].set=2;},r=>{r.close[0].answers[0].answer='revenue cash';},r=>{r.close[0].answers[1].answer='2100';},r=>{r.close[0].answers[1].answer.credit='revenue';},r=>{r.close[0].answers[1].answer.debit='note';},r=>{r.close[0].answers[1].answer.amount=2100;},r=>{r.close[0].answers[1].answer.amount='all';},r=>{r.close[0].answers[4].answer='much';},r=>{r.owed='';},r=>{r.owed=null;},r=>{r.owed[0].set=2;},r=>{r.owed[0].answers[0].answer='much';},r=>{r.owed[0].answers[1].answer='120';},r=>{r.owed[0].answers[1].answer.debit='capital';},r=>{r.owed[0].answers[1].answer.debit='allowance';},r=>{r.owed[0].answers[1].answer.amount=120;},r=>{r.owed[0].answers[1].answer.amount='';},r=>{r.owed[0].answers[3].answer='net';},r=>{r.read[0].set=2;},r=>{r.read[0].answers[0].answer='up';},r=>{r.read[0].answers[1].answer='many';},r=>{r.read[0].answers[1].answer=17;},r=>{r.read[0].answers[1].answer='1'.repeat(41);},r=>{r.read[0].answers.push(r.read[0].answers[0]);}];
 for(const [i,change]of broken.entries()){const r=full();change(r);assert.equal(B.hydrate(r),null,'change '+i);}
 for(const x of['{broken','null','[]',null,undefined,5])assert.equal(B.hydrate(x),null);
});
test('the panel shows each question, check and result, and writes nothing a learner typed as markup',()=>{
 const empty=B.fresh();for(const part of['sort','books','mistakes','read','cash','close','owed'])clean(P.view(empty,{part}),part);
 for(const set of B.SETS)for(const n of[0,1,5,12]){const r=B.fresh();r.sort.push(run(n,set.sort,(s,i)=>({choice:i!==2?s.answer:s.answer==='asset'?'neither':'asset'})));const html=P.view(r,{part:'sort'});clean(html,'sort '+n);assert.match(html,n===12?/11 of 12 right/:new RegExp(`${n+1} of 12`));if(n&&n<12){const asked=P.view(r,{part:'sort',at:n-1}),open=P.view(r,{part:'sort',at:n-1,shown:true});clean(asked,'sort answered');clean(open,'sort answer opened');assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"/,'The answer waits until the learner asks');assert.match(open,/id="q-answer"/);}}
 for(const set of B.SETS)set.mistakes.forEach((m,i)=>{const r=B.fresh();r.mistakes.push(run(i+1,set.mistakes,x=>({what:x.what,income:B.incomeAnswer(x)})));const html=P.view(r,{part:'mistakes',at:i,shown:true});clean(html,m.id);assert.match(html,/Right\./);assert.equal(/What should have been written/.test(html),!!m.right,m.id);
  // The effect named under the right entry agrees with the answer about net income.
  const off=B.incomeOff(m);if(off)assert(html.includes(`et income is ${A.money(Math.abs(off))} too ${off>0?'high':'low'}`),m.id);});
 for(const set of B.SETS)for(const level of['effects','sides'])for(let n=0;n<=17;n++){const r=full(level,set);r.books[0].actions=r.books[0].actions.slice(0,n);const html=P.view(r,{part:'books'});clean(html,'books '+n);assert.match(html,n===17?new RegExp(`The books for ${set.month} are finished`):new RegExp(`Event ${n+1} of 17`));assert(html.includes(set.shop.name));assert.equal(/Which side\?/.test(html),n<17&&level==='sides');if(n)clean(P.view(r,{part:'books',at:n-1}),'posted '+n);}
 const done=P.view(full(),{part:'books'});for(const s of['made $365 in March, but its everyday work used up $300 of cash','10,130','5,965','Balance sheet, March 31'])assert(done.includes(s),s);
 const june=P.view(full('sides',TWO),{part:'books'});for(const s of['made $1,126 in June, and its everyday work brought in $1,410 of cash','12,660','7,376','Balance sheet, June 30'])assert(june.includes(s),s);
 // Where the next round goes: to new questions the first time, and back to the earlier ones after that.
 for(const part of['sort','books','mistakes','read','cash','close','owed']){const once=full(),twice=full();twice[part].push(full('sides',TWO)[part][0]);assert.match(P.view(once,{part}),/(?:new questions, about another shop|another shop, with new events): Cedar Row/,part);const back=P.view(twice,{part});assert.match(back,/(?:goes back to the questions about|the books of) Pebble Lane/,part);for(const s of B.SETS)assert(back.includes(`<small>${s.shop.name}`),'the list of rounds says which questions they had');}
 assert.match(P.view(full('sides',TWO),{part:'mistakes',at:0}),/July’s net income is…/);
 const evil=B.fresh();evil.sort.push(run(1,ONE.sort,()=>({choice:'asset',reason:'<img src=x onerror=alert(1)>'})));for(const shown of[false,true])assert.doesNotMatch(P.view(evil,{part:'sort',at:0,shown}),/<img/);
 // A reason is asked for after an answer without one, and an answer never waits for it.
 const quiet=B.fresh();quiet.sort.push(run(1,ONE.sort,()=>({choice:'asset',reason:''})));assert(B.hydrate(quiet),'An answer without a reason is a full answer');assert.match(P.view(quiet,{part:'sort',at:0}),/Now say why/);assert.doesNotMatch(P.view(quiet,{part:'sort'}),/optional|required/i);
});
// Part 4. The key is written by hand here, and every number is worked out again from the entries of the month.
const READ_KEY=[['operating',17,'this',1165,6.7,'revenue','rent',45,'late'],['income',46,'other',1284,8.5,'cash','orchestra',226,'price']];
const figures=set=>{const e=set.books.map(x=>x.entry),i=A.incomeStatement(e),b=A.balances(e),c=A.cashFlow(e),current=b.cash+b.receivable+b.supplies+b.prepaidRent,due=b.payable+b.wagesPayable+b.interestPayable+b.unearned;return{e,i,b,c,current,due};};
test('the nine questions of each month match a key written by hand, and every number comes out of the statements',()=>{
 B.SETS.forEach((set,k)=>{const q=set.read,{i,b,c,current,due}=figures(set),net=i.netIncome,rev=i.totalRevenue,[,share,,owed,ratio,,,work]=q;
  assert.deepEqual(q.map(x=>x.id),READ_KEY[k].map((_,n)=>'rt'[k]+(n+1)));q.forEach((x,n)=>{const key=READ_KEY[k][n];assert.equal(B.readRight(x,String(key)),true,x.id);assert(x.text.length<330&&x.why.length>40,x.id);
   if(x.options){assert.equal(x.answer,key);const ids=x.options.map(o=>o[0]);assert.equal(new Set(ids).size,ids.length);assert.deepEqual(x.slips.map(s=>s[0]).sort(),ids.filter(v=>v!==x.answer).sort(),x.id+': every other choice has its message');}
   else for(const [v,say]of x.slips){assert(Math.abs(v-x.value)>2*x.within,`${x.id}: ${v} would count as right`);const typed=x.within===0?String(v):v.toFixed(x.within<.1?1:0);assert.equal(B.readSlip(x,typed),say,`${x.id} ${typed}`);}});
  assert(Math.abs(share.value-100*net/rev)<1e-9);assert.equal(owed.value,due);assert.equal(ratio.value,current/due);assert.equal(A.currentPart(set.books.map(x=>x.entry)).assets.reduce((n,x)=>n+x.amount,0),current);
  // What each known mistake gives.
  const has=(x,list)=>assert.deepEqual(x.slips.map(s=>Math.round(s[0]*1e6)/1e6).sort(),list.map(v=>Math.round(v*1e6)/1e6).sort(),x.id),all=A.balanceSheet(set.books.map(x=>x.entry)).totalAssets,loan=b.note,out=b.withdrawals;
  has(share,[100*i.totalExpenses/rev,100*net/i.totalExpenses,rev/net,...(k?[100*c.operating/rev]:[])]);
  has(owed,[due+loan,due-b.unearned,due-b.interestPayable,due-b.interestPayable-b.unearned]);
  has(ratio,[all/due,(all+b.accumulated)/due,current/(due+loan),b.cash/due,due/current]);
  const pay=[320,900][k];assert(work.text.includes('$'+pay));assert.equal(work.value,net-pay);has(work,[net-out,net-out-pay,net+pay,net,...(k?[]:[net+c.operating])]);
  // The numbers that are quoted in the choices and the explanations.
  const said=(x,list)=>{const text=[x.why,...(x.options||[]).map(o=>o[1]),...x.slips.map(s=>s[1])].join(' ');for(const n of list)assert(text.includes(typeof n==='number'?A.money(n).replace('-','−'):n),`${x.id}: ${n}`);};
  said(q[0],[rev,net,c.operating,b.cash,...(k?[]:[b.capital+loan])]);said(share,[net,rev]);said(owed,[b.wagesPayable,b.interestPayable,b.unearned,due,...(k?[]:[b.payable])]);said(ratio,[b.cash,b.receivable,b.supplies,b.prepaidRent,current,due,...(k?[]:[-c.operating,b.capital+loan])]);said(work,[net,pay,out,net-pay]);
  said(q[8],k?[b.equipment,b.accumulated,b.equipment-b.accumulated,b.suppliesUsed,b.receivable,b.wagesPayable]:[b.receivable,loan,b.rent,b.capital]);
  // The way from net income to cash: what the seventh question compares.
  const way={receivable:-b.receivable,supplies:-b.supplies,rent:-b.prepaidRent,depreciation:b.depreciation,payable:b.payable,wages:b.wagesPayable,interest:b.interestPayable,unearned:b.unearned};assert.equal(net+Object.values(way).reduce((n,v)=>n+v,0),c.operating);
  assert.equal(Math.sign(c.operating-net),k?1:-1);const same=Object.entries(way).filter(([,v])=>Math.sign(v)===(k?1:-1)).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).map(x=>x[0]);assert.deepEqual(same.slice(0,2),k?['unearned','wages']:['rent','receivable']);said(q[6],k?[b.unearned,b.wagesPayable,b.receivable]:[b.prepaidRent,b.receivable,b.unearned]);
  // The other shop of question 3.
  const [r2,n2]=[[5000,700],[9000,4500]][k];assert(q[2].text.includes(A.money(r2))&&q[2].text.includes(A.money(n2)));assert.equal(n2/r2>net/rev,!!k);assert(n2>net);said(q[2],[100*n2/r2,k?'about $46':'about $17']);});
 // Question 6, posted as an entry of the next month: what it does to revenue and to cash.
 assert.equal(figures(ONE).b.unearned,800);assert.equal(figures(TWO).b.receivable,300);
 const next=[{lines:[A.line('unearned','debit',800),A.line('revenue','credit',800)]},{lines:[A.line('cash','debit',300),A.line('receivable','credit',300)],cash:'operating'}].map(x=>[A.incomeStatement([x]).totalRevenue,x.cash?A.cashFlow([x]).operating:0]);assert.deepEqual(next,[[800,0],[0,300]]);
 // Most of the cash came from the owner and the bank.
 assert(figures(ONE).c.operating<0);const j=figures(TWO).c;assert(j.financing>j.operating);
});
test('numbers are read as a learner writes them, near answers count, and a wrong one brings the message that fits it',()=>{
 for(const [s,n]of[['17',17],['$17',17],['17.38',17.38],['1,165',1165],[' $ 65 ',65],['-35',-35],['−35',-35],['−$35',-35],['- 35',-35],['6.678',6.678]])assert.equal(B.parseNumber(s),n,s);for(const s of['','abc','17 dollars','1/2','6e2','--3',null])assert.equal(B.parseNumber(s),null,String(s));
 const [,share,,owed,ratio,,,work]=ONE.read;for(const s of['17','17.4','17.38','$17'])assert(B.readRight(share,s),s);for(const s of['16','18','83'])assert(!B.readRight(share,s),s);for(const s of['6.7','6.68','6.678'])assert(B.readRight(ratio,s),s);for(const s of['6.6','6.8','7'])assert(!B.readRight(ratio,s),s);assert(!B.readRight(owed,'1166'));
 assert.match(B.readSlip(owed,'$4,165'),/counts the loan/);assert.match(B.readSlip(work,'−35'),/\$400 that Noor took out/);assert.equal(B.readSlip(owed,'7'),'');assert.equal(B.readSlip(owed,'1165'),'');assert.match(B.readSlip(ONE.read[0],'income'),/no cash moved/);
});
test('part 4 shows the statements that part 2 ends with, takes the month that was finished last, and leaves records from before it as they are',()=>{
 for(const set of B.SETS)for(let n=0;n<=9;n++){const r=B.fresh();r.read.push(run(n,set.read,solved));const html=P.view(r,{part:'read'});clean(html,'read '+n);assert.match(html,n===9?/9 of 9 right/:new RegExp(`${n+1} of 9`));assert.equal(html.includes('Balance sheet, '+set.ends),n<9);
  if(n){const x=set.read[n-1],asked=P.view(r,{part:'read',at:n-1}),open=P.view(r,{part:'read',at:n-1,shown:true});clean(asked,x.id);clean(open,x.id);assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"/);assert.match(open,/Right\./);assert(open.includes(P.view(r,{part:'read',at:n-1}).match(/<p class="quick-prompt"[^>]*>[^<]*/)[0]));
   for(const [v,say]of x.slips){const w=JSON.parse(JSON.stringify(r)),typed=x.options?v:x.within===0?String(v):v.toFixed(x.within<.1?1:0);w.read[0].answers[n-1].answer=typed;assert(B.hydrate(w),x.id+typed);const miss=P.view(w,{part:'read',at:n-1,shown:true});clean(miss,x.id+typed);assert.match(miss,/Not yet\./);assert(miss.includes(say.replace(/&/g,'&amp;')),x.id+typed);if(n===9)assert.match(P.view(w,{part:'read'}),/8 of 9 right/);}}}
 // Nothing says "optional", and the answer is never on the screen before it is asked for.
 assert.doesNotMatch(P.view(full(),{part:'read'})+P.view(B.fresh(),{part:'read'}),/optional/i);
 // Which month comes next: the one finished last in part 2, then the other one.
 const books=(...sets)=>sets.map(s=>full('effects',s).books[0]),half=full('effects',TWO).books[0];half.actions=half.actions.slice(0,5);const next=(b,...r)=>B.nextFor({...B.fresh(),books:b,read:r.map(set=>({set}))},'read');
 assert.deepEqual([next([]),next(books(ONE)),next(books(ONE,TWO)),next([...books(ONE),half]),next(books(ONE,TWO),1),next(books(ONE),1),next(books(ONE,TWO),2),next([],1)],[1,1,2,1,2,2,1,2]);
 assert.equal(B.nextFor(full(),'sort'),2);
 // Somebody who has not kept these books yet is told that the statements show their result.
 const told=/If you want to work them out yourself first/;assert.match(P.view(B.fresh(),{part:'read'}),told);assert.match(P.view({...B.fresh(),books:[half]},{part:'read'}),told);assert.doesNotMatch(P.view({...B.fresh(),books:books(TWO)},{part:'read'}),told);assert.match(P.view({...B.fresh(),books:books(TWO)},{part:'read'}),/Cedar Row/);
 assert.match(P.view(full(),{part:'books'}),/data-bp="go-read"/);
 // A record that was saved before part 4: every answer stays, and nothing is written until the learner does something.
 const old=full();for(const part of['read','cash','close','owed'])delete old[part];const text=JSON.stringify(old),map=new Map([[B.SCHEMA,text]]),host={innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]},up=B.hydrate(text);assert.deepEqual(up,{...old,read:[],cash:[],close:[],owed:[]});
 const panel=P.mount(host,{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)});assert.equal(panel.ui.saving,undefined);assert.equal(map.get(B.SCHEMA),text);assert.match(host.innerHTML,/12 of 12 right/);
 const press=(k,v)=>host.events.click({target:{closest:s=>s==='[data-'+k+']'?{dataset:{[k==='bp'?'bp':'bpPart']:v}}:null},preventDefault(){}});press('bp-part','read');press('bp','start-read');const now=JSON.parse(map.get(B.SCHEMA));assert.deepEqual([now.sort,now.books,now.mistakes],[old.sort,old.books,old.mistakes]);assert.deepEqual(now.read.map(r=>[r.set,r.answers.length]),[[1,0]]);
 // What was published in the other parts has not changed.
 const {createHash}=require('crypto'),print=x=>createHash('sha256').update(JSON.stringify(x)).digest('hex').slice(0,12);assert.deepEqual(B.SETS.map(s=>[s.sort,s.books,s.mistakes,s.read,s.cash,s.close].map(print)),[["aae30fe27b37","df197017e33e","49ee244303b3","d27bc4cbffde","63c37c424984","ad141d2ebac7"],["1287f898ceac","1ca0f8569238","33b5a9c78f4e","355668c92757","97b2152fed01","93082fcb1ffe"]]);
});
// Part 5. The key is written by hand here: the lines that are in one record only, and what each question comes to.
const CASH_KEY=[['s5 s6 b5 b6','add',6255,'receivable',6075,'may12','rest',855,'account'],['s5 s6 b2 b5 b7 b8','nothing',9870,'fee',9955,'out','ask','bank','owed']];
const total=lines=>lines.reduce((n,l)=>n+l.amount,0);
test('the two records of each month add up, and every line but those of the key has its partner in the other record',()=>{
 B.SETS.forEach((set,k)=>{const m=set.cash[0].marks,{shop,bank}=m,all=B.linesOf(m),line=id=>all.find(l=>l.id===id),day=l=>Number(l.date.split(' ')[1]);
  for(const r of[shop,bank]){assert.equal(r.start+total(r.lines),r.end);const days=r.lines.map(day);assert.deepEqual(days,[...days].sort((a,b)=>a-b));assert(r.lines.every(l=>l.date.startsWith(m.month+' ')));}
  assert.equal(new Set(all.map(l=>l.id)).size,all.length);assert.equal(all.filter(l=>!l.pair).map(l=>l.id).join(' '),CASH_KEY[k][0]);assert.deepEqual(B.uneven(m),k?[]:['s3','b3']);
  for(const l of shop.lines.filter(x=>x.pair)){const o=line(l.pair);assert(bank.lines.includes(o)&&o.pair===l.id,l.id);assert(day(o)>=day(l),l.id);assert.equal(o.text,l.text.split(',')[0],l.id);if(l.id!=='s3'||k)assert.equal(o.amount,l.amount,l.id);}
  // August begins with a check of July on its way to the bank; May begins with nothing on its way.
  assert.equal(bank.start-shop.start,k?-line('b2').amount:0);
  assert.notEqual(m.month,set.month);assert.notEqual(m.month,set.next);});
});
test('the nine questions of part 5 match a key written by hand, and every number comes out of the two records',()=>{
 B.SETS.forEach((set,k)=>{const q=set.cash,m=q[0].marks,{shop,bank}=m,line=id=>B.linesOf(m).find(l=>l.id===id).amount,[check,deposit]=[line('s5'),line('s6')],[paid,fee]=k?[line('b5'),line('b8')]:[line('b5'),line('b6')],way=check+deposit,news=paid+fee,b=bank.end,s=shop.end,odd=k?line('b7'):line('b3')-line('s3');
  assert.deepEqual(q.map(x=>x.id),CASH_KEY[k].map((_,n)=>'ck'[k]+(n+1)));
  q.forEach((x,n)=>{const key=CASH_KEY[k][n];assert.equal(B.readRight(x,String(key)),true,x.id);assert(x.text.length<330&&x.why.length>40,x.id);
   if(x.options){assert.equal(x.answer,key);const ids=x.options.map(o=>o[0]);assert.equal(new Set(ids).size,4);assert.deepEqual(x.slips.map(v=>v[0]).sort(),ids.filter(v=>v!==x.answer).sort(),x.id+': every other choice has its message');}
   else if(!x.marks){assert.equal(new Set(x.slips.map(v=>v[0])).size,x.slips.length,x.id);for(const [v,say]of x.slips){assert.notEqual(v,x.value,x.id);assert.equal(B.readSlip(x,String(v)),say);}assert.equal(x.shown,A.money(x.value));assert(x.why.includes('= '+x.shown.slice(1)),x.id);}});
  const [,,corrected,,books,,,last]=q,has=(x,list)=>{for(const v of list)assert(x.slips.some(y=>y[0]===v),x.id+': '+v);assert.deepEqual([...new Set(list)].sort(),x.slips.map(y=>y[0]).sort(),x.id);};
  assert.equal(corrected.value,b+way);assert.equal(books.value,s+news);assert.equal(corrected.value-books.value,odd,'what is left between the two sides');
  has(corrected,[b,b+deposit,b+check,b-way,b+deposit-check,b-deposit+check,b+way+fee,b+way+paid,b+way+news,s,s+way,...(k?[b+way+line('b2'),b+way-odd]:[])]);
  has(books,[s,s+paid,s+fee,s+paid-fee,s-news,s-paid+fee,b,b+news,b+way,s+news+way,...(k?[s+news+line('b2')]:[])].filter(v=>v!==books.value));
  if(k){assert.equal(books.value,b+way-odd,'the two sides agree');assert(last.why.includes(A.money(b+way).slice(1)+' + '+-odd+' = '+A.money(books.value).slice(1)));}
  else{assert.equal(books.value+odd,corrected.value);const net=700,entries=[A.entry('cash','receivable',paid,'operating'),A.entry('bankFees','cash',-fee,'operating'),A.entry('cash','revenue',odd,'operating')],income=l=>A.incomeStatement(l).netIncome;
   assert.equal(last.value,net+income(entries));assert.equal(s+entries.reduce((n,e)=>n+A.balances([e]).cash,0),corrected.value);has(last,[net,net+paid+fee+odd,net+paid-fee+odd,net+paid+fee,net+odd,net+fee,net+fee-odd,net-fee+odd]);}
  // What each mistake does to Cash in the books, as its message says it; null where no amount is given.
  const off=k?{digits:500-50,card:null,drawer:null,owed:0}:{twice:null,digits:280-820,lost:null,account:0},limits=q[8];assert.deepEqual(Object.keys(off).sort(),limits.options.map(o=>o[0]).sort());assert.equal(off[limits.answer],0);
  for(const [id,say]of limits.slips)assert(off[id]===null?/too low|the books would not|the statement would still not have it/.test(say):say.includes(A.money(Math.abs(off[id]))+' too '+(off[id]<0?'low':'high')),id);
  // Every dollar amount that is written anywhere in these questions is one of the numbers of the month.
  const known=new Set([...B.linesOf(m).map(l=>Math.abs(l.amount)),s,b,shop.start,bank.start,corrected.value,books.value,...(k?[]:[last.value]),Math.abs(odd),paid+fee,...(k?[50,450]:[700,820,540])]),said=JSON.stringify(q.map(x=>[x.text,x.why,x.shown||'',x.options||[],x.slips||[]].flat(3).filter(v=>typeof v==='string')));
  for(const [,v]of said.matchAll(/\$([\d,]+)/g))assert(known.has(Number(v.replace(/,/g,''))),set.shop.name+': $'+v);
  for(const [,x,y,z]of said.matchAll(/([\d,]+(?: [+−] [\d,]+)*) ([+−]) ([\d,]+) = /g)){const terms=(x+' '+y+' '+z).replace(/,/g,'').replace(/−/g,'-').replace(/ /g,''),answer=said.slice(said.indexOf(x+' '+y+' '+z+' = ')+(x+' '+y+' '+z+' = ').length).match(/^[\d,]+/)[0];assert.equal(terms.match(/[+-]?\d+/g).reduce((n,t)=>n+Number(t),0),Number(answer.replace(/,/g,'')),terms);}});
});
test('lines are marked in the order of the records; a pair with two amounts may be marked, and a wrong mark is named',()=>{
 const [one,two]=B.SETS.map(s=>s.cash[0]);
 for(const [text,ok]of[['s5 s6 b5 b6',true],['s3 s5 s6 b3 b5 b6',true],['s3 s5 s6 b5 b6',true],['s5 s6 b5',false],['s2 s5 s6 b5 b6',false],['s1',false]]){assert(B.readable(one,text),text);assert.equal(B.readRight(one,text),ok,text);}
 for(const text of['','s6 s5','s5 s5','s9','s5  s6',' s5','5975',undefined,null])assert.equal(B.readable(one,text),false,String(text));
 assert.equal(B.readSlip(one,'s5 s6 b5 b6'),'');assert.equal(B.readSlip(two,CASH_KEY[1][0]),'');
 assert.match(B.readSlip(one,'s3 s5 s6 b3 b5 b6'),/^You also marked the deposit of May 12\./);assert.match(B.readSlip(one,'s2 s5 b2'),/^You found 1 of the 4 lines\. 2 lines that you marked are in both records: “Check 21, to a supplier”, May 8; “Check 21”, May 11\./);assert.match(B.readSlip(two,'s1'),/^You found 0 of the 6 lines\. One line that you marked is in both records/);
 const r=full();for(const bad of['s6 s5','s5 b9','']){const w=JSON.parse(JSON.stringify(r));w.cash[0].answers[0].answer=bad;assert.equal(B.hydrate(w),null,bad);}
});
test('part 5 shows the two records with every question, never an answer before it is asked for, and leaves older records as they are',()=>{
 for(const set of B.SETS){const m=set.cash[0].marks;for(let n=0;n<=9;n++){const r=B.fresh();r.cash.push(run(n,set.cash,solved));const html=P.view(r,{part:'cash'});clean(html,'cash '+n);assert.match(html,n===9?/9 of 9 right/:new RegExp(`${n+1} of 9`));assert.equal((html.match(/<table/g)||[]).length,n<9?2:1,'the records, or the list of rounds');assert.equal((html.match(/type="checkbox" name="bp-answer"/g)||[]).length,n?0:B.linesOf(m).length);assert.doesNotMatch(html,/· only here/);
  if(n){const x=set.cash[n-1],asked=P.view(r,{part:'cash',at:n-1}),open=P.view(r,{part:'cash',at:n-1,shown:true});clean(asked,x.id);clean(open,x.id);assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"|· only here/);assert.match(open,/Right\./);assert.equal((open.match(/· only here/g)||[]).length,n===1?B.alone(m).length:0);
   for(const [v,say]of x.marks?[['s1',B.readSlip(x,'s1')]]:x.slips){const w=JSON.parse(JSON.stringify(r));w.cash[0].answers[n-1].answer=String(v);assert(B.hydrate(w),x.id+v);const miss=P.view(w,{part:'cash',at:n-1,shown:true});clean(miss,x.id+v);assert.match(miss,/Not yet\./);assert(miss.includes(say.replace(/&/g,'&amp;')),x.id+v);if(n===9)assert.match(P.view(w,{part:'cash'}),/8 of 9 right/);}}}}
 assert.doesNotMatch(P.view(full(),{part:'cash'})+P.view(B.fresh(),{part:'cash'}),/optional/i);
 // It begins with the first shop, whatever was read before, and then goes to the other one.
 assert.deepEqual([B.nextFor(B.fresh(),'cash'),B.nextFor({...B.fresh(),books:full('effects',TWO).books},'cash'),B.nextFor(full(),'cash'),B.nextFor(full('sides',TWO),'cash')],[1,1,2,1]);
 assert.match(P.view(full(),{part:'read'}),/data-bp="go-cash"/);assert.match(P.view(B.fresh(),{part:'cash'}),/keeps all of its cash in one bank account\. At the end of May/);
 // The fee of the bank is named in part 5, and is still not an account of part 2.
 assert.doesNotMatch(P.view({...B.fresh(),books:[{set:1,level:'effects',startedAt:NOW,actions:[]}]},{part:'books'}),/Bank Fees/);
 // A record that was saved before part 5: nothing is written until the learner does something, and every answer stays.
 const old=full();for(const part of['cash','close','owed'])delete old[part];const text=JSON.stringify(old),map=new Map([[B.SCHEMA,text]]),host={innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]};assert.deepEqual(B.hydrate(text),{...old,cash:[],close:[],owed:[]});
 P.mount(host,{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)});assert.equal(map.get(B.SCHEMA),text);
 const press=(k,v)=>host.events.click({target:{closest:s=>s==='[data-'+k+']'?{dataset:{[k==='bp'?'bp':'bpPart']:v}}:null},preventDefault(){}});press('bp-part','cash');assert.equal(map.get(B.SCHEMA),text);press('bp','start-cash');const now=JSON.parse(map.get(B.SCHEMA));for(const part of['sort','books','mistakes','read'])assert.deepEqual(now[part],old[part],part);assert.deepEqual(now.cash.map(r=>[r.set,r.answers.length]),[[1,0]]);
});
// Part 6. The key is written by hand here: which accounts start again, the three entries, and what each question comes to.
const STARTS='withdrawals revenue rent suppliesUsed wages depreciation interest';
const CLOSE_KEY=[[STARTS,['revenue','capital',2100],['capital','expenses',1735],['capital','withdrawals',400],5965,'capital',0,'turned',6165],[STARTS,['revenue','capital',2450],['capital','expenses',1324],['capital','withdrawals',550],7376,'equity','adjusting','left',6576]];
const entryOf=([debit,credit,amount])=>({debit,credit,amount:String(amount)});
test('the nine questions of part 6 match a key written by hand, and every number comes out of the books of part 2',()=>{
 B.SETS.forEach((set,k)=>{const q=set.close,e=set.books.map(x=>x.entry),b=A.balances(e),i=A.incomeStatement(e),r=i.totalRevenue,x=i.totalExpenses,w=b.withdrawals,a=b.capital,net=r-x,end=a+net-w,c=B.closing(set.set);
  assert.deepEqual(q.map(y=>y.id),CLOSE_KEY[k].map((_,n)=>'hj'[k]+(n+1)));assert(q.every(y=>y.of===set.set));
  assert.deepEqual(c.starts,c.accounts.filter(id=>['revenue','expense','contraEquity'].includes(A.ACCOUNTS[id].type)));assert.equal(c.accounts.length,k?18:19);
  q.forEach((y,n)=>{const key=CLOSE_KEY[k][n],given=Array.isArray(key)?entryOf(key):String(key);assert(B.readable(y,given),y.id);assert.equal(B.readRight(y,given),true,y.id);assert.equal(B.readSlip(y,given),'',y.id);assert(y.text.length<330&&y.why.length>40,y.id);
   if(y.options){assert.equal(y.answer,key);const ids=y.options.map(o=>o[0]);assert.equal(new Set(ids).size,4);assert.deepEqual(y.slips.map(v=>v[0]).sort(),ids.filter(v=>v!==y.answer).sort(),y.id+': every other choice has its message');}
   else if(y.close){assert.deepEqual(B.closeKey(y),{debit:key[0],credit:key[1],amount:key[2]});for(const [v,say]of y.slips){assert.notEqual(v,key[2]);assert.equal(B.readSlip(y,entryOf([key[0],key[1],v])),say,y.id+v);}}
   else if(!y.starts){assert.equal(new Set(y.slips.map(v=>v[0])).size,y.slips.length,y.id);for(const [v,say]of y.slips){assert.notEqual(v,y.value,y.id);assert.equal(B.readSlip(y,String(v)),say);}assert.equal(y.shown,A.money(y.value));}});
  const has=(y,list)=>assert.deepEqual([...new Set(list)].sort(),y.slips.map(v=>v[0]).sort(),y.id),late=b.depreciation+b.interest;
  has(q[1],[net,a,r+b.unearned]);has(q[2],[x+w,x-late,x-b.depreciation,x-b.interest,net,r,...(k?[b.rent+b.suppliesUsed]:[])]);has(q[3],[net]);
  assert.equal(q[4].value,end);has(q[4],[a,end+w,end+x,end-r,end+2*w,end+2*x,a+r+x+w,a-r+x+w,a-r-x-w,net,a+r,...(k?[net-w]:[net-w,w-net])]);
  // What the closing changes, and what it leaves alone: the same four amounts, before and after.
  const all=[...e,...c.steps],after=A.balances(all),same={cash:after.cash===b.cash,debts:A.totals(all).liabilities===A.totals(e).liabilities,equity:A.balanceSheet(all).equity===A.balanceSheet(e).equity,capital:after.capital===a,drawn:after.withdrawals===w,revenue:after.revenue===r};
  assert.deepEqual(q[5].options.filter(([id])=>same[id]===!!k).map(o=>o[0]),[q[5].answer]);
  assert.deepEqual([A.incomeStatement(all).netIncome,A.incomeStatement(all).totalRevenue],[0,0]);if(!k){assert.equal(q[6].value,0);has(q[6],[net,end,r,b.unearned]);}
  // The helper's list: what each choice would leave in the account, and the one that fits what the list shows.
  const [id,held]=k?['withdrawals',w]:['wages',b.wages],left=n=>A.balances([...e,...(n?[{lines:[A.line('capital',n>0?'debit':'credit',Math.abs(n)*held),A.line(id,n>0?'credit':'debit',Math.abs(n)*held)]}]:[])])[id],shown=A.balances(B.helped(q[7])),ways=k?{fine:0,turned:left(-1),expenses:left(1),left:left(0)}:{left:left(0),turned:left(-1),twice:left(2),fine:0};
  assert.deepEqual(Object.keys(ways),q[7].options.map(o=>o[0]));assert.deepEqual(Object.keys(ways).filter(v=>ways[v]===shown[id]),[q[7].answer]);assert.equal(shown.capital-end,k?w:2*held);assert(A.balanced({lines:A.trialBalance(B.helped(q[7])).rows}));
  for(const v of A.IDS)if(v!==id&&v!=='capital')assert.equal(shown[v],after[v],v);if(k)assert(q[7].slips.some(([v,s])=>v==='turned'&&s.includes(A.money(ways.turned))));else assert.deepEqual([ways.twice,ways.turned],[-held,2*held]);
  // The next month, closed in the same way.
  const [earned,spent,took]=k?[1000,1500,300]:[1900,1200,500],month=[A.entry('cash','revenue',earned,'operating'),A.entry('wages','cash',spent,'operating'),A.entry('withdrawals','cash',took,'financing')],last=[...all,...month],net2=earned-spent,closed=A.balances([...last,...Object.values(A.closingEntries(last))]).capital;
  assert.equal(A.balances(last).capital,end);assert.equal(closed,q[8].value);
  has(q[8],[end,closed+took,closed+spent,closed-earned,closed+2*took,a+net2-took,net2-took,net2,...(k?[end-net2-took]:[])]);
  // Every dollar amount that is written anywhere in these questions is one of the numbers of the month, and every sum is right.
  const known=new Set([...Object.values(b),r,x,net,end,2*held,-net2,earned,spent,took,closed]),said=JSON.stringify(q.map(y=>[y.text,y.why,y.shown||'',y.options||[],y.slips||[]].flat(3).filter(v=>typeof v==='string')));
  for(const [,v]of said.matchAll(/\$([\d,]+)/g))assert(known.has(Number(v.replace(/,/g,''))),set.shop.name+': $'+v);let sums=0;
  for(const [,l,v]of said.matchAll(/((?:[\d,]+ [+−] )+[\d,]+) = ([\d,]+)/g)){sums++;assert.equal(l.replace(/,/g,'').replace(/−/g,'-').replace(/ /g,'').match(/[+-]?\d+/g).reduce((n,t)=>n+Number(t),0),Number(v.replace(/,/g,'')),l);}assert.equal(sums,3,set.shop.name);});
});
test('a closing entry is checked for its accounts, its sides and its amount, and each mistake is named',()=>{
 const [,rev,exp,drawn]=ONE.close,say=(y,...e)=>B.readSlip(y,entryOf(e));
 for(const y of[rev,exp,drawn]){const {debit,credit,amount}=B.closeKey(y);assert.match(say(y,credit,debit,amount),/^These are the right accounts, on the wrong sides\./,y.id);assert.match(say(y,debit,credit,amount+1),/^Both accounts are right, each on its own side\. Look at the amount again\.$/,y.id);
  for(const t of['$'+amount,amount.toLocaleString('en-US'),amount+'.00'])assert.equal(B.readRight(y,{debit,credit,amount:t}),true,t);
  // Every pair of accounts but the right one is wrong and brings a message.
  for(const [p]of B.CLOSERS)for(const [q]of B.CLOSERS){const g=entryOf([p,q,amount]);assert.equal(B.readable(y,g),p!==q,p+q);if(p!==q){const right=p===debit&&q===credit;assert.equal(B.readRight(y,g),right,y.id+p+q);assert.equal(B.readSlip(y,g).length>20,!right,y.id+p+q);}}}
 assert.match(say(rev,'capital','revenue',2100),/Repair Revenue holds its amount on the credit side/);assert.match(say(exp,'expenses','capital',1735),/The five expense accounts hold their amounts on the debit side/);
 assert.match(say(exp,'cash','expenses',1735),/No money moves/);assert.match(say(exp,'revenue','expenses',1735),/That account is missing here/);assert.match(say(drawn,'capital','expenses',400),/has to empty Owner’s Withdrawals/);
 for(const bad of[undefined,null,'2100',{},{debit:'revenue',credit:'capital'},{debit:'revenue',credit:'capital',amount:''},{debit:'revenue',credit:'capital',amount:'-2100'},{debit:'constructor',credit:'capital',amount:'1'},{debit:'revenue',credit:'capital',amount:'1'.repeat(41)}])assert.equal(B.readable(rev,bad),false,JSON.stringify(bad));
});
test('accounts are marked in the order of the list, and what was missed or marked too much is named',()=>{
 const y=ONE.close[0],all=B.closing(1).accounts;for(const bad of['','revenue withdrawals','revenue revenue','bankFees',' revenue',undefined])assert.equal(B.readable(y,bad),false,String(bad));
 for(const id of B.closing(1).starts){const less=STARTS.split(' ').filter(v=>v!==id).join(' ');assert(B.readable(y,less));assert.equal(B.readRight(y,less),false,id);assert.match(B.readSlip(y,less),/^You found 6 of the 7 accounts\./);assert.equal(/Owner’s Withdrawals is one of them/.test(B.readSlip(y,less)),id==='withdrawals');}
 for(const id of all.filter(v=>!STARTS.split(' ').includes(v))){const more=all.filter(v=>v===id||STARTS.split(' ').includes(v)).join(' ');assert.equal(B.readRight(y,more),false,id);assert(B.readSlip(y,more).startsWith('One account that you marked carries on: '+A.ACCOUNTS[id].name+' ('),id);}
 assert.match(B.readSlip(y,all.join(' ')),/^12 accounts that you marked carry on, among them Cash/);
});
test('part 6 shows the accounts as they are at each question, never an answer before it is asked for, and leaves older records as they are',()=>{
 const zero=html=>(html.match(/<small>closed<\/small>/g)||[]).length,tables=html=>(html.match(/<table/g)||[]).length;
 B.SETS.forEach((set,k)=>{const say=n=>A.money(n).slice(1),[,[,,r],[,,x],[,,w],end]=CLOSE_KEY[k],a=k?6800:6000;for(let n=0;n<=9;n++){const rec=B.fresh();rec.close.push(run(n,set.close,solved));const html=P.view(rec,{part:'close'});clean(html,'close '+n);assert.match(html,n===9?/9 of 9 right/:new RegExp(`${n+1} of 9`));
   assert.equal((html.match(/type="checkbox" name="bp-answer"/g)||[]).length,n?0:B.closing(set.set).accounts.length);assert.doesNotMatch(html,/starts again/);assert.equal(tables(html),n===9?2:k&&n===6?0:1);assert.equal(zero(html),[0,0,1,6,0,7,k?0:7,0,7,0][n],'emptied accounts at question '+(n+1));
   const books=html.slice(html.indexOf('<h3 class="books-heading">'));if(n===2)assert(books.includes(`<td>${say(a+r)}</td>`)&&!html.includes(say(x)));if(n===3)assert(books.includes(`<td>${say(end+w)}</td>`));if(n<=4)assert(!html.includes(say(end)),'the new amount is not on the page before it is asked for: '+n);if(n===4)for(const v of[a,r,x,w])assert(books.includes(`<td>${say(v)}</td>`));if(n===7)assert(books.includes(k?'<td>550</td>':'<td>1,500</td>'));if(n===8)assert(books.includes('The accounts after the closing of '+set.month));if(n===9){assert(html.includes('The books when '+set.next+' begins'));assert.equal((html.match(/Withdrawals|Expense<|Repair Revenue</g)||[]).length,0,'only permanent accounts are left');}
   if(n){const y=set.close[n-1],asked=P.view(rec,{part:'close',at:n-1}),open=P.view(rec,{part:'close',at:n-1,shown:true});clean(asked,y.id);clean(open,y.id);assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"|starts again/);assert.match(open,/Right\./);assert.equal((open.match(/starts again/g)||[]).length,n===1?7:0);assert.equal(tables(open)-tables(asked),y.close?1:0,'the entry is written out');
    if(y.close)assert.equal((open.match(/<option value="[a-z]+" selected>/g)||[]).length,2);
    const wrong=y.starts?[['revenue',B.readSlip(y,'revenue')]]:y.close?y.slips.map(([v,s])=>[{...B.closeKey(y),amount:String(v)},s]):y.slips.map(([v,s])=>[String(v),s]);
    for(const [v,s]of wrong){const m=JSON.parse(JSON.stringify(rec));m.close[0].answers[n-1].answer=v;assert(B.hydrate(m),y.id);const miss=P.view(m,{part:'close',at:n-1,shown:true});clean(miss,y.id);assert.match(miss,/Not yet\./);assert(miss.includes(s.replace(/&/g,'&amp;')),y.id);if(n===9)assert.match(P.view(m,{part:'close'}),/8 of 9 right/);}}}});
 assert.doesNotMatch(P.view(full(),{part:'close'})+P.view(B.fresh(),{part:'close'}),/optional/i);
 // Like part 4, it takes the month that was finished last in part 2, then the other one.
 const books=(...sets)=>sets.map(s=>full('effects',s).books[0]),next=(b,...r)=>B.nextFor({...B.fresh(),books:b,close:r.map(set=>({set}))},'close');
 assert.deepEqual([next([]),next(books(ONE)),next(books(ONE,TWO)),next(books(ONE,TWO),2),next(books(ONE),1),next([],1)],[1,1,2,1,2,2]);
 const told=/These are the books that you can keep yourself in part 2/;assert.match(P.view(B.fresh(),{part:'close'}),told);assert.doesNotMatch(P.view({...B.fresh(),books:books(TWO)},{part:'close'}),told);assert.match(P.view({...B.fresh(),books:books(TWO)},{part:'close'}),/June is over at Cedar Row/);
 for(const part of['books','cash'])assert.match(P.view(full(),{part}),/data-bp="go-close"/,part);
 // What a learner typed as an amount is never written as markup.
 const evil=B.fresh();evil.close.push(run(2,ONE.close,y=>y.close?{answer:{debit:'revenue',credit:'capital',amount:'"><img src=x>'}}:solved(y)));assert.equal(B.hydrate(evil),null);assert.doesNotMatch(P.view(evil,{part:'close',at:1}),/<img/);
 // A record that was saved before part 6: nothing is written until the learner does something, and every answer stays.
 const old=full();delete old.close;delete old.owed;const text=JSON.stringify(old),map=new Map([[B.SCHEMA,text]]),host={innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]};assert.deepEqual(B.hydrate(text),{...old,close:[],owed:[]});
 P.mount(host,{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)});assert.equal(map.get(B.SCHEMA),text);
 const press=(k,v)=>host.events.click({target:{closest:s=>s==='[data-'+k+']'?{dataset:{[k==='bp'?'bp':'bpPart']:v}}:null},preventDefault(){}});press('bp-part','close');assert.equal(map.get(B.SCHEMA),text);press('bp','start-close');const now=JSON.parse(map.get(B.SCHEMA));for(const part of['sort','books','mistakes','read','cash'])assert.deepEqual(now[part],old[part],part);assert.deepEqual(now.close.map(r=>[r.set,r.answers.length]),[[1,0]]);
});
// Part 7. The key is written by hand here: what each question comes to, and each entry as debit, credit and amount.
const OWED_KEY=[[120,['badDebt','allowance',120],2280,'assets',['allowance','receivable',85],2280,'owed',['badDebt','allowance',55],['receivable','allowance',85]],[140,['badDebt','allowance',140],'part',1460,['allowance','receivable',95],'expected','late',45,['cash','receivable',40]]];
// What the two accounts say after some of the shop's entries, on top of the bills that customers have not paid.
const owing=(set,entries,all=set.unpaid.bills.reduce((n,b)=>n+b[2],0))=>{const b=A.balances([A.entry('receivable','revenue',all),...entries]);return{owed:b.receivable,allowance:b.allowance,expected:b.receivable-b.allowance,loss:b.badDebt};};
test('the nine questions of part 7 match a key written by hand, and every number comes out of the bills and the entries',()=>{
 B.SETS.forEach((set,k)=>{const q=set.owed,u=set.unpaid,key=OWED_KEY[k],e=u.entries.map(x=>x[2]),[est,off,again]=e.map(x=>x.lines[0].amount),named=u.bills.filter(b=>k?/café|band/.test(b[0]):/hotel/.test(b[0])).map(b=>b[2]);
  const all=u.bills.reduce((n,b)=>n+b[2],0),[part,each]=k?[2,50]:[5,100],later=k?3000:1800,at=n=>owing(set,e.slice(0,n)),before=at(1),after=at(2);
  assert.deepEqual(q.map(y=>y.id),key.map((_,n)=>'uv'[k]+(n+1)));assert(q.every(y=>y.of===set.set));
  q.forEach((y,n)=>{const right=key[n],given=Array.isArray(right)?entryOf(right):String(right);assert(B.readable(y,given),y.id);assert.equal(B.readRight(y,given),true,y.id);assert.equal(B.readSlip(y,given),'',y.id);assert(y.text.length<330&&y.why.length>40,y.id);
   if(y.options){assert.equal(y.answer,right);const ids=y.options.map(o=>o[0]);assert.equal(new Set(ids).size,4);assert.deepEqual(y.slips.map(v=>v[0]).sort(),ids.filter(v=>v!==y.answer).sort(),y.id+': every other choice has its message');}
   else{assert.equal(new Set(y.slips.map(v=>v[0])).size,y.slips.length,y.id);const value=Array.isArray(right)?right[2]:right;for(const [v,say]of y.slips){assert.notEqual(v,value,y.id);assert.equal(B.readSlip(y,Array.isArray(right)?entryOf([right[0],right[1],v]):String(v)),say,y.id+v);}if(!Array.isArray(right)){assert.equal(y.value,right);assert.equal(y.shown,A.money(y.value));}}});
  // The estimate, the bills that are written off, and what is missing at the end of the next month.
  assert.equal(est,all*part/each);assert.equal(off,named.reduce((n,v)=>n+v,0));assert.equal(named.length,k?2:1);assert.equal(again,later*part/each-(est-off));assert(est-off>0,'nothing here needs an allowance below zero');
  assert(q[0].text.includes(`of every $${each}`)&&q[0].text.includes(`about $${part} `));assert(k||q[7].text.includes(A.money(later)));assert.deepEqual(after,{owed:all-off,allowance:est-off,expected:before.expected,loss:est});
  const has=(y,list)=>assert.deepEqual([...new Set(list)].sort(),y.slips.map(v=>v[0]).sort(),y.id);
  has(q[0],[part,all*part/1000*(k?2:1),all*part*10/each,all-est,all/each,k?all/20:all/part]);has(q[1],[all-est,all]);
  if(!k){has(q[2],[all,all+est,est]);has(q[5],[all-off-est,all-off,all-(est-off),all-off+est-off,all,est-off]);has(q[4],[est,all,est-off]);has(q[7],[90,est-off,90+est-off,off,90-off,est-90,est,later,later-90]);has(q[8],[]);
   // June's statements with the estimate and without it: the two halves of each choice, and which of them are lower by it.
   const month=[A.entry('receivable','revenue',all),A.entry('cash','revenue',700,'operating'),A.entry('wages','cash',500,'operating')],say=x=>{const b=A.balances(x);return{'Net income':A.incomeStatement(x).netIncome,'the total of the assets':A.totals(x).assets,'what customers owe':b.receivable,Cash:b.cash,'Repair Revenue':b.revenue};},w=say([...month,e[0]]),o=say(month);
   assert.deepEqual(q[3].options.filter(([,l])=>l.split(' and ').every(h=>o[h]-w[h]===est)).map(x=>x[0]),[q[3].answer]);assert(q[3].options.every(([,l])=>l.split(' and ').every(h=>h in o)));
   const slip=owing(set,[e[0],q[6].helper[1]]);assert.deepEqual({income:slip.loss-est,...slip},{income:off,owed:all-off,allowance:est,expected:all-off-est,loss:est+off});
   assert.deepEqual(q[6].options.map(x=>x[0]).filter(id=>id==='income'?slip.loss===after.loss:slip[id]===after[id]),[q[6].answer]);assert.equal(q[6].helper[0],q[4].post);}
  else{const [earned,spent]=[5900,4300];assert.equal(q[3].value,earned-spent-est);has(q[3],[earned-spent,earned-spent+est,earned-est,spent+est]);has(q[4],[...named,est,all,est-off]);
   assert.deepEqual(q[5].options.map(x=>x[0]).filter(id=>id!=='bills'&&before[id]===after[id]),[q[5].answer]);
   // A shop that waits: nothing in September, and the two bills in October.
   assert.deepEqual(q[6].options.filter(([,l])=>l===`September $0, October $${off}`).map(x=>x[0]),[q[6].answer]);assert.deepEqual(q[6].options.map(x=>x[1]),[[est,off],[off,0],[est,0],[0,off]].map(([a,b])=>`September $${a}, October $${b}`));
   const wrong=q[7].helper[1].lines[0].amount;assert.equal(wrong,later*part/each);assert.equal(wrong-again,q[7].value);assert.equal(q[7].helper[0],2);has(q[7],[wrong,again,off,est-wrong,wrong+est-off,0]);has(q[8],[off,named[0]]);}
  // The bill that comes back and is paid leaves both accounts as they would be without it.
  const back=e[3].lines[0].amount;assert.equal(back,named.at(-1));assert.deepEqual(e[3].lines.map(l=>[l.account,l.side]),[['receivable','debit'],['allowance','credit']]);
  // In a choice with two halves, the halves that appear most often do not together make the right one.
  const y=q[k?6:3],split=k?', ':' and ',h=y.options.map(o=>o[1].split(split)),often=v=>h.flat().filter(x=>x.toLowerCase()===v.toLowerCase()).length,score=h.map(x=>often(x[0])+often(x[1])),mine=score[y.options.findIndex(o=>o[0]===y.answer)];assert(score.some((v,n)=>v>=mine&&y.options[n][0]!==y.answer),y.id);
  // Every dollar amount and every sum that is written anywhere in these questions is right.
  const known=new Set([est,off,again,...named,all,later,later*part/each,est-off,part,each,...(k?[5900,4300,2.5]:[]),before.expected,after.owed,...(k?[q[3].value]:[]),10,20,50,100,500,1000,0]),said=JSON.stringify(q.map(x=>[x.text,x.why,x.shown||'',x.sides||'',x.traps||[],x.options||[],x.slips||[]].flat(3).filter(v=>typeof v==='string')));
  for(const [,v]of said.matchAll(/\$([\d,]+(?:\.\d+)?)/g))assert(known.has(Number(v.replace(/,/g,''))),set.shop.name+': $'+v);let sums=0;
  for(const [,l,v]of said.matchAll(/((?:[\d,]+ [+−×] )+[\d,]+) = ([\d,]+)/g)){sums++;const [a,...rest]=l.replace(/,/g,'').split(/ (?=[+−×])/);assert.equal(rest.reduce((n,t)=>t[0]==='×'?n*t.slice(2):t[0]==='+'?n+Number(t.slice(2)):n-t.slice(2),Number(a)),Number(v.replace(/,/g,'')),l);}assert.equal(sums,k?10:9,set.shop.name);});
});
test('an entry of part 7 is checked for its accounts, its sides and its amount, and each mistake is named',()=>{
 const say=(y,...e)=>B.readSlip(y,entryOf(e));
 for(const set of B.SETS)for(const y of set.owed.filter(x=>x.post!==undefined)){const {debit,credit,amount}=B.entryKey(y);assert.deepEqual(B.offered(y),B.WAITING);assert(say(y,credit,debit,amount).startsWith('These are the right accounts, on the wrong sides. '),y.id);assert.match(say(y,debit,credit,amount+1),/^Both accounts are right, each on its own side\. Look at the amount again\.$/,y.id);
  for(const t of['$'+amount,amount+'.00',' '+amount])assert.equal(B.readRight(y,{debit,credit,amount:t}),true,t);
  // Every pair of accounts but the right one is wrong and brings a message. The accounts with a message of their own are the three that do not belong here.
  for(const [p]of B.WAITING)for(const [q]of B.WAITING){const g=entryOf([p,q,amount]);assert.equal(B.readable(y,g),p!==q,p+q);if(p!==q){const right=p===debit&&q===credit;assert.equal(B.readRight(y,g),right,y.id+p+q);assert.equal(B.readSlip(y,g).length>20,!right,y.id+p+q);}}
  assert.deepEqual(y.traps.map(t=>t[0]).sort(),B.WAITING.map(w=>w[0]).filter(id=>id!==debit&&id!==credit).sort(),y.id);}
 const [,estimate,,,off,,,,back]=ONE.owed,paid=TWO.owed[8];
 assert.match(say(estimate,'badDebt','receivable',120),/^Nobody knows yet which bills/);assert.match(say(off,'badDebt','receivable',85),/already counted a loss like this one/);assert.match(say(back,'cash','receivable',85),/^Cash belongs to the second entry/);assert.match(say(back,'allowance','receivable',85),/entry of July 6 once more/);assert.match(say(paid,'cash','revenue',45),/already counted the revenue/);
 for(const bad of[undefined,null,'120',{},{debit:'badDebt',credit:'allowance'},{debit:'badDebt',credit:'allowance',amount:''},{debit:'badDebt',credit:'allowance',amount:'-120'},{debit:'constructor',credit:'allowance',amount:'1'},{debit:'capital',credit:'allowance',amount:'1'},{debit:'badDebt',credit:'allowance',amount:'1'.repeat(41)}])assert.equal(B.readable(estimate,bad),false,JSON.stringify(bad));
 // The accounts of part 6 are not on offer here, and the ones of part 7 are not on offer there.
 assert.equal(B.readable(ONE.close[1],entryOf(['revenue','allowance',2100])),false);
});
test('part 7 shows the bills or the accounts as they are at each question, never an answer before it is asked for, and leaves older records as they are',()=>{
 const tables=html=>(html.match(/<caption>[^<]*/g)||[]).map(x=>x.slice(9)),BILLS=s=>`Bills that are not paid yet, ${s.unpaid.day}`,TWO_ACCOUNTS=['Accounts Receivable','Allowance for Doubtful Accounts'];
 B.SETS.forEach((set,k)=>{const shown=k?[[BILLS(set)],[BILLS(set)],[],[],[BILLS(set)],TWO_ACCOUNTS,[BILLS(set)],['What the helper wrote, in dollars',TWO_ACCOUNTS[1]],[]]:[[BILLS(set)],[BILLS(set)],TWO_ACCOUNTS,TWO_ACCOUNTS,[BILLS(set)],TWO_ACCOUNTS,['What the helper wrote, in dollars'],[TWO_ACCOUNTS[1]],[]];
  for(let n=0;n<=9;n++){const rec=B.fresh();rec.owed.push(run(n,set.owed,solved));const html=P.view(rec,{part:'owed'});clean(html,'owed '+n);assert.match(html,n===9?/9 of 9 right/:new RegExp(`${n+1} of 9`));
   if(n<9){const y=set.owed[n],[text,below]=[html.slice(0,html.indexOf('</form>')),html.slice(html.indexOf('</form>'))];assert.deepEqual(tables(html),shown[n],y.id);assert(text.includes(y.text));assert.equal(/ below\./.test(text.slice(0,text.indexOf('quick-prompt'))),shown[n].length>0,y.id);
    // The accounts show every entry that is in the books by then, and none that comes later.
    for(const id of['receivable','allowance']){const name=A.ACCOUNTS[id].name,at=html.indexOf('<caption>'+name);if(at<0)continue;const rows=[...html.slice(at,html.indexOf('</table>',at)).matchAll(/<th scope="row">([^<]*)/g)].map(m=>m[1]);assert.deepEqual(rows,[...(id==='receivable'?['Bills that are not paid yet']:[]),...set.unpaid.entries.slice(0,y.seen).filter(r=>r[2].lines.some(l=>l.account===id)).map(r=>r[1])],y.id+' '+id);assert.equal(y.seen,y.post??{u3:1,u4:1,u6:2,v6:2,v8:2}[y.id],y.id);}
    // The number that the question asks for is nowhere on the page, except where choosing it from the list is the task.
    const value=B.offered(y)?B.entryKey(y).amount:y.value;if(value&&!['u2','v2','u5','u9','v9'].includes(y.id))assert.doesNotMatch(html.replace(/<p class="muted">.*?<\/p>/s,''),new RegExp(`(?<![\\d,])${A.money(value).slice(1)}(?![\\d,])`),y.id);assert.doesNotMatch(below,/Not yet|id="q-answer"/);}
   if(n){const y=set.owed[n-1],asked=P.view(rec,{part:'owed',at:n-1}),open=P.view(rec,{part:'owed',at:n-1,shown:true});clean(asked,y.id);clean(open,y.id);assert.match(asked,/Want to see the answer\?/);assert.doesNotMatch(asked,/id="q-answer"/);assert.match(open,/Right\./);assert.equal(tables(open).length-tables(asked).length,B.offered(y)||y.helper?1:0,y.id+': the right entry is written out');
    if(B.offered(y))assert.equal((open.match(/<option value="[a-zA-Z]+" selected>/g)||[]).length,2);if(y.helper)assert(tables(open).includes('What should have been written, in dollars'));
    for(const [v,s]of y.slips){const m=JSON.parse(JSON.stringify(rec));m.owed[0].answers[n-1].answer=B.offered(y)?{...B.entryKey(y),amount:String(v)}:String(v);assert(B.hydrate(m),y.id);const miss=P.view(m,{part:'owed',at:n-1,shown:true});clean(miss,y.id);assert.match(miss,/Not yet\./);assert(miss.includes(s.replace(/&/g,'&amp;')),y.id);if(n===9)assert.match(P.view(m,{part:'owed'}),/8 of 9 right/);}}}});
 const intro=s=>P.view({...B.fresh(),owed:s===TWO?[run(9,TWO.owed,solved)]:[]},{part:'owed'});assert.match(intro(ONE),/follow these bills from June 30 until August/);assert.match(intro(TWO),/follow these bills from September 30 until November/);
 assert.doesNotMatch(P.view(full(),{part:'owed'})+P.view(B.fresh(),{part:'owed'}),/optional/i);assert.match(P.view(full(),{part:'close'}),/data-bp="go-owed"/);
 // The two shops take turns, whatever month was finished in part 2.
 assert.deepEqual([[],[1],[1,2]].map(r=>B.nextFor({...B.fresh(),books:full('effects',TWO).books,owed:r.map(set=>({set}))},'owed')),[1,2,1]);
 const evil=B.fresh();evil.owed.push(run(2,ONE.owed,y=>B.offered(y)?{answer:{debit:'badDebt',credit:'allowance',amount:'"><img src=x>'}}:solved(y)));assert.equal(B.hydrate(evil),null);assert.doesNotMatch(P.view(evil,{part:'owed',at:1}),/<img/);
 // A record that was saved before part 7: nothing is written until the learner does something, and every answer stays.
 const old=full();delete old.owed;const text=JSON.stringify(old),map=new Map([[B.SCHEMA,text]]),host={innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]};assert.deepEqual(B.hydrate(text),{...old,owed:[]});
 P.mount(host,{getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v)});assert.equal(map.get(B.SCHEMA),text);
 const press=(k,v)=>host.events.click({target:{closest:s=>s==='[data-'+k+']'?{dataset:{[k==='bp'?'bp':'bpPart']:v}}:null},preventDefault(){}});press('bp-part','owed');assert.equal(map.get(B.SCHEMA),text);press('bp','start-owed');const now=JSON.parse(map.get(B.SCHEMA));for(const part of['sort','books','mistakes','read','cash','close'])assert.deepEqual(now[part],old[part],part);assert.deepEqual(now.owed.map(r=>[r.set,r.answers.length]),[[1,0]]);
});
test('every item of the source inventory has an id of its own',()=>{
 const ids=JSON.parse(fs.readFileSync(path.join(root,'review/source-ledger.json'),'utf8')).items.map(x=>x.id);assert.equal(new Set(ids).size,ids.length);
 for(const s of B.SETS)for(const x of[...s.cash,...s.close,...s.owed])assert(ids.includes('accounting-practice:accounting:'+x.id),x.id);
});
// The examples before part 2: a key written by hand, and the panel at every stage in both levels.
const WORKED={w1:['equipment','cash',400,'same',2],w2:['supplies','payable',150,'same',1],w3:['cash','revenue',60,'up',0]};
const stage=(level,at,more={})=>P.view(B.fresh(),{part:'books',eg:{level,at,done:[],miss:[],draft:[],...more}}),words=html=>html.replace(/<dl class="books-glossary">.*?<\/dl>/gs,'').replace(/<[^>]+>/g,' ');
test('the three examples match a key written by hand, and are none of the events that follow',()=>{
 assert.deepEqual(Object.fromEntries(B.EXAMPLES.map(x=>[x.id,[x.entry.lines[0].account,x.entry.lines[1].account,B.amountOf(x),B.equityMove(x),x.given]])),WORKED);
 for(const x of B.EXAMPLES){assert(A.balanced(x.entry));assert(x.text.includes('$'+B.amountOf(x)),x.id);assert(!B.SETS.some(s=>s.books.some(y=>y.text===x.text||y.id===x.id)),x.id);
  for(const id of Object.keys(x.traps)){assert(A.ACCOUNTS[id],id);assert(!x.entry.lines.some(l=>l.account===id),id);}
  for(const level of['effects','sides'])assert.deepEqual(B.diagnose(x,answer(x,level),level),{ok:true});}
});
test('the examples go from worked out to the learner alone, and never name a side to someone who has not met debit and credit',()=>{
 const book=B.EXAMPLES;
 for(const level of['effects','sides'])for(const at of[0,1,2])for(const more of[{},{done:['read','right','right'],draft:[,,{equity:'up'}]},{done:['read','shown','shown'],draft:[,,{equity:'down'}]}]){const html=stage(level,at,more);clean(html,level+at);assert(html.includes(book[at].text));assert.equal(/debit|credit/i.test(words(html)),level==='sides',level+at);
  const fields=(html.match(/data-bp-account=/g)||[]).length;assert.equal(fields,at&&!more.done?2-book[at].given:0,level+at);}
 // What is still to be found is not on the screen: not in example 2, whose menu is left out here, and not in example 3.
 const open=at=>words(stage('sides',at).replace(/<select.*?<\/select>/gs,''));assert.doesNotMatch(open(1),/Accounts Payable/);assert.doesNotMatch(open(2),/Repair Revenue|earned/);assert.match(words(stage('sides',1,{done:['read','right']})),/Accounts Payable.*Liabilities go up with a credit/s);
 // A wrong answer names the part to look at and offers the answer; before the first check nothing does.
 const miss=B.diagnose(book[1],answer(book[1],'sides',{1:{account:'cash',direction:'down'}}),'sides'),wrong=stage('sides',1,{done:['read'],miss:[,miss]});assert.equal(miss.kind,'period');assert.match(wrong,/No cash has moved yet/);assert.match(wrong,/data-q-answer/);assert.doesNotMatch(stage('sides',1),/data-q-answer/);
 assert.match(stage('sides',2,{done:['read','right','shown'],draft:[,,{equity:'down'}]}),/You predicted that owner’s equity goes down\. It goes up\./);
 // The way out: to the books, or to the event that was waiting.
 const all={done:['read','right','right'],draft:[,,{equity:'up'}]};assert.match(stage('sides',2,all),/data-bp="start-books"/);assert.match(stage('sides',2,{...all,back:4}),/Back to event 5 →/);assert.doesNotMatch(stage('sides',2,{...all,back:4}),/start-books/);
 // They come first for somebody who has never kept the books, and stay at hand later.
 const start=P.view(B.fresh(),{part:'books'});assert.match(start,/class="btn primary" data-bp="examples"/);const going={...B.fresh(),books:[{set:1,level:'effects',startedAt:NOW,actions:[]}]};assert.match(P.view(going,{part:'books'}),/data-bp="examples"/);
});
test('what the examples say about the first answer holds for every event of both sets',()=>{
 const why={equity:'up',revenue:'up',contraEquity:'down',expense:'down'},all=[...B.EXAMPLES,...B.SETS.flatMap(s=>s.books)];assert.equal(all.length,37);
 for(const x of all){const reasons=x.entry.lines.filter(l=>why[A.ACCOUNTS[l.account].type]),move=B.equityMove(x);
  if(move==='same')assert.equal(reasons.length,0,x.id);
  else{assert.equal(reasons.length,1,x.id);assert.equal(why[A.ACCOUNTS[reasons[0].account].type],move,x.id);assert.equal(A.directionFor(reasons[0].account,reasons[0].side),'up',x.id);}}
});
test('looking at the examples saves nothing',()=>{
 const host={innerHTML:'',events:{},addEventListener(k,f){this.events[k]=f;},querySelector:()=>null,querySelectorAll:()=>[]},map=new Map,box={getItem:k=>map.has(k)?map.get(k):null,setItem:(k,v)=>map.set(k,v)},press=name=>host.events.click({target:{closest:s=>s==='[data-bp]'?{dataset:{bp:name}}:s==='[data-bp-part]'&&name==='books'?{dataset:{bpPart:'books'}}:null},preventDefault(){}});
 const panel=P.mount(host,box);press('books');press('examples');assert.match(host.innerHTML,/Example 1 of 3/);press('next');assert.match(host.innerHTML,/Example 2 of 3/);press('leave-examples');assert.match(host.innerHTML,/See three examples first/);
 assert.equal(map.size,0);assert.deepEqual(panel.record,B.fresh());
 press('start-books');assert.equal(map.size,1);const kept=map.get(B.SCHEMA);press('examples');press('leave-examples');assert.match(host.innerHTML,/Event 1 of 17/);assert.equal(map.get(B.SCHEMA),kept);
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
 const c=require('../assets/course-catalog.js').COURSES.accounting;assert.equal(c.lessonCount,L.length);assert.match(c.entryNote+c.scope,/^Eight lessons .*Eight introductory lessons/);assert.match(c.scope,/not been reviewed by an accounting teacher/);assert.equal(c.project,'projects/?module=accounting');assert.equal(c.projectCount,3);assert.equal(c.challenge,undefined);assert.match(page,/<a href="\.\.\/\.\.\/projects\/\?module=accounting[^"]*"[^>]*>Field projects/);assert.doesNotMatch(page,/diagnostics\//);
 const sync=fs.readFileSync(path.join(root,'assets/sync-policy.js'),'utf8');assert(sync.includes(B.SCHEMA));assert(sync.includes('accounting_beta01_session_v1'));
});
