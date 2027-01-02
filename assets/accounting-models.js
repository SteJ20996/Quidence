(function(root){
'use strict';
// The eight explorable models of the Financial Accounting course, and the statement tables that its practice shares.
// Every number comes from assets/accounting-core.js. Tables are HTML, so they reflow on a phone and can be read aloud.
const A=typeof module==='object'&&module.exports?require('./accounting-core.js'):root.QuidenceAccountingCore;
const M=typeof module==='object'&&module.exports?require('./course-models.js'):root.QuidenceCourseModels;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {ACCOUNTS,money}=A,COLOR={assets:'#087f76',liabilities:'#b4441f',equity:'#6542c0'},TAKES='#8f5a12';
// Amounts inside tables carry no dollar sign; the caption says that they are dollars.
const plainAmount=n=>(n<0?'−':'')+Math.abs(n).toLocaleString('en-US'),signed=n=>(n>0?'+':'')+plainAmount(n);

// Rows: {head} starts a group, {total:true} closes one, and an ordinary row is {label, note?, cells:[…]}.
function books(caption,headers,rows,kind=''){
 const cells=r=>r.cells.map(c=>`<td>${typeof c==='number'?plainAmount(c):c&&typeof c==='object'?c.html:esc(c??'')}</td>`).join('');
 return`<div class="table-wrap"><table class="summary-table books-table${kind?' '+kind:''}"><caption>${esc(caption)}</caption><thead><tr>${headers.map(h=>`<th scope="col">${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>r.head?`<tr class="books-head"><th scope="rowgroup" colspan="${headers.length}">${esc(r.head)}</th></tr>`:`<tr${r.total?' class="books-total"':''}><th scope="row">${esc(r.label)}${r.link?` <span class="books-link">link ${r.link}</span>`:''}${r.note?`<small>${esc(r.note)}</small>`:''}</th>${cells(r)}</tr>`).join('')}</tbody></table></div>`;
}
const figure=(html,caption)=>`<figure class="graph-figure books-figure">${html}<figcaption>${esc(caption)}</figcaption></figure>`;
const key=items=>`<div class="course-model-legend">${items.map(([color,label])=>`<span><i class="books-key" style="background:${color}"></i>${esc(label)}</span>`).join('')}</div>`;

// The statements of a set of entries. The practice shows the same tables for the learner's own month.
const lines=rows=>rows.map(r=>({label:ACCOUNTS[r.account].name,cells:[r.amount]}));
const resultName=n=>n<0?'Net loss':'Net income';
function incomeTable(entries,caption,links){const s=A.incomeStatement(entries);
 return books(caption,['Line','Dollars'],[{head:'Revenue: what the shop earned'},...lines(s.revenue),{head:'Expenses: what it used up to earn it'},...lines(s.expenses),{label:'Total expenses',cells:[s.totalExpenses],total:true},{label:resultName(s.netIncome),cells:[s.netIncome],total:true,link:links?1:0}],'statement');}
function equityRows(entries,links){const s=A.equityStatement(entries),rows=[{label:'Put in by the owner',cells:[s.invested]},{label:resultName(s.netIncome),cells:[s.netIncome],link:links?1:0}];if(s.withdrawals)rows.push({label:'Taken out by the owner',cells:[-s.withdrawals]});return[...rows,{label:'Owner’s equity',cells:[s.ending],total:true}];}
function balanceTable(entries,caption,links){const s=A.balanceSheet(entries);
 return books(caption,['Line','Dollars'],[{head:'Assets: what the shop has'},...lines(s.assets).map((r,i)=>s.assets[i].account==='cash'&&links?{...r,link:2}:r),{label:'Total assets',cells:[s.totalAssets],total:true},{head:'Liabilities: what it owes'},...(s.liabilities.length?lines(s.liabilities):[{label:'None',cells:[0]}]),{label:'Total liabilities',cells:[s.totalLiabilities],total:true},{head:'Owner’s equity: what is left'},...equityRows(entries,links),{label:'Liabilities + owner’s equity',cells:[s.totalClaims],total:true}],'statement');}
function cashTable(entries,caption,links){const s=A.cashFlow(entries);
 return books(caption,['Line','Dollars'],[{label:'Operating',note:'everyday work',cells:[s.operating]},{label:'Investing',note:'things used for years',cells:[s.investing]},{label:'Financing',note:'the owner’s money, and loans',cells:[s.financing]},{label:'Cash at the end',note:'the shop started with none',cells:[s.change],total:true,link:links?2:0}],'statement');}

// The two statements about a stretch of time stand beside the one about a moment.
const beside=(left,right)=>`<div class="books-statements"><div>${left}</div><div>${right}</div></div>`;

// The shop as lessons 1 and 3 find it: $8,000 of assets, $3,000 owed, $5,000 for the owner. Every account can
// take any event at its largest amount without going below zero.
const OPEN={lines:[A.line('cash','debit',2300),A.line('receivable','debit',1200),A.line('supplies','debit',1000),A.line('equipment','debit',3500),A.line('payable','credit',1000),A.line('note','credit',2000),A.line('capital','credit',5000)]};
const EVENTS={
 invest:{debit:'cash',credit:'capital',say:'The owner’s money becomes the shop’s cash, and all of it belongs to the owner.'},
 borrow:{debit:'cash',credit:'note',say:'The shop has more cash and owes the bank just as much more. Nothing is left over for the owner.'},
 equip:{debit:'equipment',credit:'cash',say:'One asset is swapped for another. Total assets stay the same.'},
 account:{debit:'supplies',credit:'payable',say:'The shop has more supplies and owes the supplier for all of them.'},
 paySupplier:{debit:'payable',credit:'cash',say:'The shop has less cash and owes less. The supplies were counted when they arrived.'},
 repairCash:{debit:'cash',credit:'revenue',say:'The shop earned this money and owes nothing for it, so all of it belongs to the owner.'},
 repairBill:{debit:'receivable',credit:'revenue',say:'The work is done, so it is earned. The customer now owes the shop.'},
 collect:{debit:'cash',credit:'receivable',say:'One asset becomes another: money owed to the shop turns into cash. The revenue was counted when the repair was done.'},
 rent:{debit:'rent',credit:'cash',say:'The cash is gone, and the time in the shop is used up. That is an expense, and it makes the owner’s part smaller.'},
 withdraw:{debit:'withdrawals',credit:'cash',say:'The owner’s part gets smaller. It is not an expense, because it did not help the shop do repairs.'}
};
const entryFor=(event,amount)=>A.entry(EVENTS[event].debit,EVENTS[event].credit,amount);

function equation(s){
 const event=s.event==='repair'?'repairCash':s.event,after=[OPEN,entryFor(event,s.amount)],b=A.totals([OPEN]),t=A.totals(after),x=A.balances([OPEN]),y=A.balances(after);
 const base=262,unit=205/9000,h=v=>v*unit,W=104;
 const bar=(left,from,value,color)=>{const top=base-h(from+value),height=h(value)-(from?2:0);return`<rect x="${left}" y="${top.toFixed(1)}" width="${W}" height="${height.toFixed(1)}" fill="${color}" data-gl-within=""/><text x="${left+W/2}" y="${(top+height/2+5).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${esc(money(value))}</text>`;};
 const pair=(left,v,label)=>bar(left,0,v.assets,COLOR.assets)+bar(left+W+4,0,v.liabilities,COLOR.liabilities)+bar(left+W+4,v.liabilities,v.equity,COLOR.equity)+`<text x="${left+W+2}" y="286" text-anchor="middle" class="axis-label" data-gl-hang="">${label}</text>`;
 const body=`<path d="M18 ${base}H502" stroke="#8391a5"/>`+pair(32,b,'Before')+pair(276,t,'After');
 const picture=M.graphic('The two sides of the accounting equation',`Before: assets ${money(b.assets)}, liabilities ${money(b.liabilities)}, owner’s equity ${money(b.equity)}. After: assets ${money(t.assets)}, liabilities ${money(t.liabilities)}, owner’s equity ${money(t.equity)}. In each pair the two bars are the same height.`,body);
 const row=id=>({label:ACCOUNTS[id].name,note:ACCOUNTS[id].plain,cells:[x[id],y[id]-x[id]?signed(y[id]-x[id]):'0',y[id]]}),sum=(label,group)=>({label,cells:[b[group],t[group]-b[group]?signed(t[group]-b[group]):'0',t[group]],total:true});
 const table=books('The shop before and after, in dollars',['Account','Before','Change','After'],[{head:'Assets: what the shop has'},...['cash','receivable','supplies','equipment'].map(row),sum('Total assets','assets'),{head:'Liabilities: what the shop owes'},...['payable','note'].map(row),sum('Total liabilities','liabilities'),{head:'What is left for the owner'},sum('Owner’s equity','equity')],'four');
 return{graph:key([[COLOR.assets,'Assets'],[COLOR.liabilities,'Liabilities'],[COLOR.equity,'Owner’s equity']])+picture+figure(table,'Accounts named “receivable” are assets, and accounts named “payable” are liabilities.'),
  readout:`Assets = ${money(t.assets)} · Liabilities = ${money(t.liabilities)} · Owner’s equity = ${money(t.equity)}`,formula:`Assets = liabilities + owner’s equity: ${money(t.assets)} = ${money(t.liabilities)} + ${money(t.equity)}`,note:EVENTS[event].say};
}

// A shop's first month, with one lump of revenue and one of expenses.
function monthEntries(s){
 const paid=s.revenue*s.collected/100,owed=s.revenue-paid,out=[A.entry('cash','capital',8000,'financing')];
 if(paid)out.push(A.entry('cash','revenue',paid,'operating'));if(owed)out.push(A.entry('receivable','revenue',owed));
 if(s.expenses)out.push(A.entry('rent','cash',s.expenses,'operating'));if(s.equipment)out.push(A.entry('equipment','cash',s.equipment,'investing'));return out;
}
function threeStatements(s){
 const e=monthEntries(s),i=A.incomeStatement(e),c=A.cashFlow(e),b=A.balanceSheet(e),t=A.balances(e);
 const income=books('Income statement, for the whole month',['Line','Dollars'],[{label:'Revenue',note:'repairs done',cells:[i.totalRevenue]},{label:'Expenses',cells:[-i.totalExpenses]},{label:resultName(i.netIncome),cells:[i.netIncome],total:true,link:1}],'statement');
 const html=beside(income+cashTable(e,'Cash flow statement, for the whole month',true),balanceTable(e,'Balance sheet, at the end of the last day',true));
 return{graph:figure(html,'Amounts are in dollars. Link 1: net income, or a net loss, goes into owner’s equity. Link 2: the cash at the end is the cash on the balance sheet.'),
  readout:`${resultName(i.netIncome)} = ${money(i.netIncome)} · Cash from operating = ${money(c.operating)} · Cash at the end = ${money(c.change)} · Owed by customers = ${money(t.receivable)}`,
  formula:`Revenue − expenses = net income: ${money(i.totalRevenue)} − ${money(i.totalExpenses)} = ${money(i.netIncome)}`,
  note:`Total assets of ${money(b.totalAssets)} equal liabilities plus owner’s equity, whatever you choose. A month has many separate events; the model adds them together.`};
}

// One wrong account for each event of lesson 3: a mistake that beginners do make, and that still balances.
const WRONG={repairCash:['credit','receivable'],repairBill:['debit','cash'],collect:['credit','revenue'],account:['credit','cash'],paySupplier:['debit','suppliesUsed'],rent:['debit','prepaidRent'],invest:['credit','revenue'],withdraw:['debit','wages']};
function recorded(s){
 const right=entryFor(s.event,s.amount);
 if(s.how==='swapped')return{lines:right.lines.map(l=>({...l,side:A.other(l.side)}))};
 if(s.how==='half')return{lines:right.lines.slice(0,1)};
 if(s.how==='account'){const [side,account]=WRONG[s.event];return{lines:right.lines.map(l=>l.side===side?{...l,account}:l)};}
 return right;
}
const journal=(caption,entry)=>books(caption,['Account','Debit (left)','Credit (right)'],entry.lines.map(l=>({label:ACCOUNTS[l.account].name,cells:l.side==='debit'?[l.amount,'']:['',l.amount]})),'three');
function tAccount(id,open,entry){
 const start=A.balances([open])[id],end=A.balances([open,entry])[id],up=A.typeOf(id).up,cell=(side,text)=>side==='debit'?[text,'']:['',text],rows=[];
 rows.push({label:'Start',cells:start?cell(up,start):cell(up,0)});
 for(const l of entry.lines.filter(l=>l.account===id))rows.push({label:'This entry',cells:cell(l.side,{html:`<strong>${plainAmount(l.amount)}</strong>`})});
 rows.push({label:'Balance',cells:cell(end<0?A.other(up):up,Math.abs(end)),total:true});
 return books(ACCOUNTS[id].name,['Line','Debit (left)','Credit (right)'],rows,'three t-account');
}
// What a mistake does to the totals, compared with the right entry. When no total is off, the accounts themselves are.
function effects(open,wrong,right){
 const totals=e=>{const all=e?[...open,e]:open;return{...A.totals(all),income:A.incomeStatement(all).netIncome};},x=totals(wrong),y=totals(right);
 const off=[['net income','income'],['assets','assets'],['liabilities','liabilities'],['owner’s equity','equity']].map(([name,k])=>({name,key:k,by:x[k]-y[k]})).filter(o=>o.by);
 if(off.length)return off;
 const p=A.balances(wrong?[...open,wrong]:open),q=A.balances(right?[...open,right]:open);
 return A.IDS.map(id=>({name:ACCOUNTS[id].name,key:id,account:true,by:p[id]-q[id]})).filter(o=>o.by);
}
const listed=xs=>xs.length>1?xs.slice(0,-1).join(', ')+' and '+xs.at(-1):xs[0];
const isOff=o=>`${o.name} ${o.name==='assets'||o.name==='liabilities'?'are':'is'} ${money(Math.abs(o.by))} too ${o.by>0?'high':'low'}`;
function effectText(off){
 if(!off.length)return'Every total is right.';
 const text=listed(off.map(isOff))+'.';
 return off[0].account?`The totals of the statements are right, but ${text}`:text.charAt(0).toUpperCase()+text.slice(1);
}
function debitsCredits(s){
 const right=entryFor(s.event,s.amount),is=recorded(s),t=A.trialBalance([OPEN,is]),same=t.debit===t.credit,wrong=s.how!=='right';
 const ids=[...new Set([...is.lines,...right.lines].map(l=>l.account))];
 const trial=books('Trial balance of all accounts, in dollars',['Line','Debit (left)','Credit (right)'],[{label:'Total',cells:[t.debit,t.credit],total:true}],'three');
 const html=`<div class="books-statements">${journal('What was written, in dollars',is)}${wrong?journal('What should have been written',right):''}</div><div class="books-statements t-accounts">${ids.map(id=>tAccount(id,OPEN,is)).join('')}</div>${trial}`;
 const verdict=same?(wrong?'The totals agree, although the entry is wrong. The trial balance does not catch this mistake.':'The totals agree, and the entry is right.'):`The totals differ by ${money(Math.abs(t.debit-t.credit))}, so something is wrong. The trial balance catches this mistake.`;
 return{graph:figure(html,verdict),readout:`Debits = ${money(t.debit)} · Credits = ${money(t.credit)} · Trial balance = ${same?'totals agree':'totals differ'}`,
  formula:right.lines.map(l=>{const d=A.directionFor(l.account,l.side);return`${ACCOUNTS[l.account].name} goes ${d}: ${l.side}`;}).join('. ')+'.',
  note:wrong?(s.how==='half'?'With only one side written, the books say what changed but not what else changed with it.':'The result: '+effectText(effects([OPEN],is,right))):EVENTS[s.event].say};
}

const MONTHS=['March','April','May','June'];
// What each month's books show: cash that moved, the revenue or expense recorded, and what waits on the balance sheet.
function monthRows(s){
 const later=s.months,rows=MONTHS.map((month,i)=>{let cash=0,recorded=0;
  if(s.situation==='later'){cash=i===later?s.amount:0;recorded=i===0?s.amount:0;}
  if(s.situation==='advance'){cash=i===0?s.amount:0;recorded=i===later?s.amount:0;}
  if(s.situation==='rent'){cash=i===0?s.amount:0;recorded=i<later?s.amount/later:0;}
  if(s.situation==='wages'){cash=i===later?s.amount:0;recorded=i===0?s.amount:0;}
  return{month,cash,recorded};});
 let waiting=0;for(const r of rows){waiting+=Math.abs(r.cash-r.recorded)*((s.situation==='later'||s.situation==='wages')===(r.recorded>r.cash)?1:-1);r.waiting=waiting;}
 return rows;
}
const CASES={
 later:{cash:'Cash received',word:'Revenue recorded',wait:'Accounts Receivable',kind:'an asset',say:'The work is done in March, so all of the revenue belongs to March.'},
 advance:{cash:'Cash received',word:'Revenue recorded',wait:'Unearned Revenue',kind:'a liability',say:'Until the repairs are done, the shop owes the customer the work.'},
 rent:{cash:'Cash paid',word:'Expense recorded',wait:'Prepaid Rent',kind:'an asset',say:'Each month uses up an equal part of the rent, and that part becomes an expense.'},
 wages:{cash:'Cash paid',word:'Expense recorded',wait:'Wages Payable',kind:'a liability',say:'The shop used the helper’s work in March, so all of the expense belongs to March.'}
};
function rightMonth(s){
 const c=CASES[s.situation],rows=monthRows(s),left=78,base=238,unit=190/1200,group=106,W=34;
 let b='';for(const y of[0,300,600,900,1200])b+=`<path d="M${left} ${base-y*unit}H502" stroke="${y?'#e4e8ef':'#8391a5'}"/><text x="${left-8}" y="${base-y*unit+5}" text-anchor="end" class="tick" data-gl-thin="${y%600?0:1}">${y.toLocaleString('en-US')}</text>`;
 rows.forEach((r,i)=>{const mid=left+group*(i+.5),bar=(x,v,color,label)=>v?`<rect x="${x}" y="${(base-v*unit).toFixed(1)}" width="${W}" height="${(v*unit).toFixed(1)}" fill="${color}"><title>${esc(`${r.month}: ${label.toLowerCase()} ${money(v)}`)}</title></rect>`:'';
  b+=bar(mid-W-1,r.cash,COLOR.assets,c.cash)+bar(mid+1,r.recorded,COLOR.equity,c.word)+`<text x="${mid}" y="262" text-anchor="middle" class="tick">${r.month}</text>`;});
 b+=`<text x="${left}" y="28" class="axis-label">Dollars</text>`;
 const list=(k)=>rows.filter(r=>r[k]).map(r=>r.month),waits=rows.filter(r=>r.waiting);
 const picture=M.graphic(`${c.cash} and ${c.word.toLowerCase()}, month by month`,`${c.cash}: ${rows.filter(r=>r.cash).map(r=>money(r.cash)+' in '+r.month).join(', ')}. ${c.word}: ${rows.filter(r=>r.recorded).map(r=>money(r.recorded)+' in '+r.month).join(', ')}.`,b);
 const table=books(`Each month, in dollars. Waiting: ${c.wait} at the end of the month`,['Month','Cash',c.word.split(' ')[0],'Waiting'],rows.map(r=>({label:r.month,cells:[r.cash,r.recorded,r.waiting]})),'months');
 return{graph:key([[COLOR.assets,c.cash],[COLOR.equity,c.word]])+picture+figure(table,`${c.wait} is ${c.kind}. ${waits.length?'It holds the amount until the other half of the story happens.':'Nothing is left waiting at the end of any month here.'}`),
  readout:`${c.cash} = ${list('cash').join(', ')} · ${c.word} = ${list('recorded').join(', ')} · ${c.wait}, end of March = ${money(rows[0].waiting)}`,
  formula:s.situation==='rent'?`${money(s.amount)} ÷ ${s.months} ${s.months===1?'month':'months'} = ${money(s.amount/s.months)} of rent expense a month`:`${c.word} in ${list('recorded')[0]}: ${money(s.amount)}. ${c.cash} in ${list('cash')[0]}: ${money(s.amount)}.`,note:c.say};
}
// Lesson 5: a shop at the end of April. Its month is one lump of revenue, rent, wages and what the owner took out.
const APRIL_START={lines:[A.line('cash','debit',5000),A.line('equipment','debit',3000),A.line('note','credit',2000),A.line('capital','credit',6000)]};
const RENT=1000,CLOSING=['before','revenue','expenses','all'];
const aprilEntries=s=>[APRIL_START,A.entry('cash','revenue',s.revenue,'operating'),A.entry('rent','cash',RENT,'operating'),A.entry('wages','cash',s.wages,'operating'),A.entry('withdrawals','cash',s.withdrawals,'financing')];
// The closing entries written so far, in their order.
function closed(s){const c=A.closingEntries(aprilEntries(s));return[c.revenue,c.expenses,c.withdrawals].slice(0,CLOSING.indexOf(s.stage));}
// What the shop does in May, whatever happened to April's accounts.
const MAY=[A.entry('cash','revenue',3500,'operating'),A.entry('rent','cash',RENT,'operating'),A.entry('wages','cash',1200,'operating'),A.entry('withdrawals','cash',400,'financing')];
const CLOSING_TEXT={revenue:'Closing entry for revenue',expenses:'Closing entry for the expenses',all:'Closing entry for the withdrawals'};
// Two parts of this model answer a later step's prediction: what the balance sheet says (step 3) and the accounts one
// month later (step 4). While the page says that such a step is not predicted yet, its part stays closed.
function closing(s,predicted){
 const open=step=>!predicted||!!predicted[step-1];
 const april=aprilEntries(s),done=closed(s),now=[...april,...done],x=A.balances(april),y=A.balances(now),equity=A.balanceSheet(now).equity,net=A.incomeStatement(april).netIncome;
 // A long name takes two lines, 34 units apart: a 12 px line on a 320 px phone is 30 to 32 units high.
 const base=224,unit=184/12000,W=58,names={revenue:'Revenue',rent:'Rent',wages:'Wages',withdrawals:'Taken|out',capital:'Owner’s|Capital'},adds=id=>id==='revenue'||id==='capital';
 const bar=(id,mid)=>{const h=y[id]*unit,was=x[id]*unit,color=adds(id)?COLOR.equity:TAKES,gone=id!=='capital'&&!y[id],top=base-(gone?was:h);
  return(gone?`<rect x="${mid-W/2}" y="${top.toFixed(1)}" width="${W}" height="${was.toFixed(1)}" fill="none" stroke="${color}" stroke-width="1.5" stroke-dasharray="4 4"/>`:`<rect x="${mid-W/2}" y="${top.toFixed(1)}" width="${W}" height="${h.toFixed(1)}" fill="${color}"/>`)
   +`<text x="${mid}" y="${(top-8).toFixed(1)}" text-anchor="middle" font-size="15" font-weight="700" fill="${color}">${esc(money(y[id]))}</text>`+names[id].split('|').map((word,k)=>`<text x="${mid}" y="${248+k*34}" text-anchor="middle" class="axis-label"${k?'':' data-gl-hang=""'}>${word}</text>`).join('');};
 const body=`<path d="M18 ${base}H362M388 ${base}H502" stroke="#8391a5"/>`+['revenue','rent','wages','withdrawals'].map((id,i)=>bar(id,62+i*86)).join('')+bar('capital',445);
 const picture=M.graphic('April’s accounts beside Owner’s Capital',`Revenue ${money(y.revenue)}, rent ${money(y.rent)}, wages ${money(y.wages)}, taken out by the owner ${money(y.withdrawals)}. Owner’s Capital ${money(y.capital)}.${done.length?' A dashed outline shows an amount that has been moved.':''}`,body);
 const row=id=>({label:ACCOUNTS[id].name,cells:[x[id],y[id]]});
 const accounts=books('All accounts on April 30, in dollars',['Account','Before closing','Now'],[{head:'Permanent: carry on into May'},...['cash','equipment','note','capital'].map(row),{head:'Temporary: have to start May at zero'},...['revenue','rent','wages','withdrawals'].map(row)],'three');
 const entryTable=done.length?journal(CLOSING_TEXT[s.stage]+', in dollars',done.at(-1)):'';
 const may=A.incomeStatement(MAY),shown=A.incomeStatement([...now,...MAY]),took=[MAY,[...now,...MAY]].map(e=>A.balances(e).withdrawals),same=shown.netIncome===may.netIncome&&took[0]===took[1];
 const next=books('On May 31, before May is closed, in dollars',['Line','In May','In the accounts'],[{label:'Repair revenue',cells:[may.totalRevenue,shown.totalRevenue]},{label:'Expenses',cells:[may.totalExpenses,shown.totalExpenses]},{label:'Net income',cells:[may.netIncome,shown.netIncome],total:true},{label:'Taken out by the owner',cells:took}],'three');
 const result=resultName(net).toLowerCase(),say={before:'Owner’s Capital still shows the amount from the start of April.'+(open(3)?' The balance sheet also adds the revenue and subtracts the expenses and withdrawals that are not closed yet, so its owner’s equity is already right.':''),revenue:'All of April’s revenue is now in Owner’s Capital. No expense has been taken away from it yet.',expenses:`So far, Owner’s Capital has gone ${net<0?'down':net?'up':'neither up nor down'}${net?` by ${money(Math.abs(net))}: the ${result} of April`:''}.`,all:'Only the permanent accounts still hold an amount. May’s revenue and expenses start from zero.'};
 return{graph:key([[COLOR.equity,'Owner’s Capital, and what adds to it'],[TAKES,'What takes away from it']])+picture+(open(4)?figure(entryTable+accounts+next,same?'May’s statements can be made straight from the accounts.':'If nothing more is closed, the accounts mix April with May.'):figure(entryTable+accounts,'Step 4 adds one more table here: the same accounts at the end of May.')),
  readout:`Owner’s Capital = ${money(y.capital)}${open(3)?` · Owner’s equity on the balance sheet = ${money(equity)}`:''} · Cash = ${money(y.cash)}`,
  formula:`Owner’s Capital when everything is closed: ${money(x.capital)} ${net<0?'−':'+'} ${money(Math.abs(net))} − ${money(s.withdrawals)} = ${money(x.capital+net-s.withdrawals)}`,note:say[s.stage]};
}
// Lesson 6: two shops at the end of June, each with the balance sheet it started the month with and one lump for each
// kind of June event. The names are directions, so that neither shop is anybody's.
const NORTH={start:{lines:[A.line('cash','debit',3000),A.line('supplies','debit',500),A.line('equipment','debit',24000),A.line('accumulated','credit',6000),A.line('payable','credit',8000),A.line('note','credit',8000),A.line('capital','credit',5500)]},
 june:()=>[A.entry('cash','revenue',14000,'operating'),A.entry('receivable','revenue',6000),A.entry('rent','cash',3000,'operating'),A.entry('wages','cash',10000,'operating'),A.entry('wages','wagesPayable',2000),A.entry('suppliesUsed','cash',2500,'operating'),A.entry('depreciation','accumulated',500)]};
const SOUTH={start:{lines:[A.line('cash','debit',4000),A.line('supplies','debit',500),A.line('equipment','debit',9000),A.line('accumulated','credit',3000),A.line('payable','credit',1500),A.line('capital','credit',9000)]},
 june:s=>{const paid=s.revenue*s.collected/100,owed=s.revenue-paid,out=[];if(paid)out.push(A.entry('cash','revenue',paid,'operating'));if(owed)out.push(A.entry('receivable','revenue',owed));
  return[...out,A.entry('rent','cash',1000,'operating'),A.entry('wages','cash',1500,'operating'),A.entry('wages','wagesPayable',500),A.entry('suppliesUsed','cash',1000,'operating'),A.entry('depreciation','accumulated',500)];}};
// What a reader works out from one shop's statements. The walk from net income to cash is taken from the accounts, and a
// test checks that it ends at the operating line of the cash flow statement.
function readShop(shop,s){
 const june=shop.june(s),all=[shop.start,...june],i=A.incomeStatement(june),c=A.currentPart(all),b=A.balances(june),cash=A.balances(all).cash;
 return{june,all,revenue:i.totalRevenue,expenses:i.totalExpenses,net:i.netIncome,margin:i.netIncome/i.totalRevenue,cash,soon:c.totalAssets,due:c.totalLiabilities,parts:c,ratio:c.totalAssets/c.totalLiabilities,uncollected:b.receivable,depreciation:b.accumulated,unpaid:b.wagesPayable,operating:A.cashFlow(june).operating};
}
// One decimal place, half up; the division leaves noise in the last binary digits, so 28.75 may arrive as 28.749999….
const exact=n=>Number(n.toFixed(9)),tenth=n=>(n<0?'−':'')+String(Math.round(exact(Math.abs(n)*10))/10),percent=share=>tenth(share*100)+'%';
// “= 25%” when that is all of it, “≈ 35.7%” when it is rounded.
const equals=share=>`${Number.isInteger(exact(share*1000))?'=':'≈'} ${percent(share)}`;
// Rows of flat bars. Names stand on the left and amounts in a column on the right, so no label can meet a bar.
// A row is {name, say, from, to, color, open?}: the bar runs between two values, and `open` is the part drawn as an outline.
function flat(groups,zero,right=404){
 let y=30,b='';
 for(const g of groups){const px=v=>zero+v/g.max*(right-zero);b+=`<text x="14" y="${y}" class="axis-label" font-weight="700">${esc(g.title)}</text>`;const top=y+14;
  g.rows.forEach((r,k)=>{y+=36;const lo=px(Math.min(r.from||0,r.to)),hi=px(Math.max(r.from||0,r.to)),rect=(x,w,open)=>w>0?`<rect x="${x.toFixed(1)}" y="${y-15}" width="${w.toFixed(1)}" height="20" ${open?`fill="none" stroke="${r.color}" stroke-width="2"`:`fill="${r.color}"`}/>`:'',solid=r.open===undefined?hi:px(r.solid);
   b+=rect(lo,solid-lo)+(r.open?rect(solid+3,hi-solid-4,true):'')+(r.next!==undefined?`<path d="M${px(r.next).toFixed(1)} ${y+5}V${y+21}" stroke="#8391a5" stroke-dasharray="3 3"/>`:'')
    +`<text x="14" y="${y}" class="tick">${esc(r.name)}</text><text x="508" y="${y}" text-anchor="end" font-size="15" font-weight="700" fill="${r.color}">${esc(r.say)}</text>`;});
  b+=`<path d="M${zero} ${top}V${y+10}" stroke="#8391a5"/>`;y+=48;}
 return b;
}
function reading(s){
 const n=readShop(NORTH,s),o=readShop(SOUTH,s),worth=s.worth,left=o.net-worth,counted=left/o.revenue,purple=COLOR.equity,line=(label,a,b,extra)=>({label,cells:[a,b],...extra});
 // The scales are fixed, so a bar gets longer or shorter only when its amount changes. The largest share is 43.75%, and
 // the smallest is −12.5%, or −57.5% with the owner’s work counted.
 const shares=(title,a,b)=>({title,max:.4375,rows:[{name:'North',to:a,say:percent(a),color:purple},{name:'South',to:b,say:percent(b),color:purple}]});
 const net=x=>`${x<0?'a net loss':'net income'} of ${money(Math.abs(x))}`,compare=(a,b,what)=>Math.abs(a-b)<1e-9?`Both shops have the same ${what}.`:`${a>b?'North':'South'} has the higher ${what}.`;
 if(s.look==='soon'){
  const rows=x=>[{name:'Has',to:x.soon,solid:x.cash,open:true,say:money(x.soon),color:COLOR.assets},{name:'Must pay',to:x.due,say:money(x.due),color:COLOR.liabilities}],title=(name,x)=>`${name}: ${plainAmount(x.soon)} ÷ ${plainAmount(x.due)} = ${tenth(x.ratio)}`;
  const picture=M.graphic('What is due within a year',[['North',n],['South',o]].map(([name,x])=>`${name} has ${money(x.soon)} of current assets (${money(x.cash)} of it is cash) and ${money(x.due)} of current liabilities.`).join(' '),flat([{title:title('North',n),max:10000,rows:rows(n)},{title:title('South',o),max:10000,rows:rows(o)}],150,392),{height:250});
  const at=(x,group,id)=>x.parts[group].find(r=>r.account===id)?.amount||0,ids=group=>[...new Set([...n.parts[group],...o.parts[group]].map(r=>r.account))];
  const table=books('From the balance sheets for June 30, in dollars',['Line','North','South'],[{head:'Current assets'},...ids('assets').map(id=>line(ACCOUNTS[id].name,at(n,'assets',id),at(o,'assets',id))),line('Total',n.soon,o.soon,{total:true}),{head:'Current liabilities'},...ids('liabilities').map(id=>line(ACCOUNTS[id].name,at(n,'liabilities',id),at(o,'liabilities',id))),line('Total',n.due,o.due,{total:true}),line('Current ratio',tenth(n.ratio),tenth(o.ratio),{total:true})],'three');
  return{graph:key([[COLOR.assets,'Cash'],[COLOR.liabilities,'Current liabilities']]).replace('</div>',`<span><i class="books-key" style="border:2px solid ${COLOR.assets};box-sizing:border-box"></i>Other current assets</span></div>`)+picture+figure(table,'Equipment is not in this table, and neither is North’s bank loan, which is due in three years.'),
   readout:`Current ratio: North = ${tenth(n.ratio)} · South = ${tenth(o.ratio)}`,formula:`Current ratio = current assets ÷ current liabilities. South: ${plainAmount(o.soon)} ÷ ${plainAmount(o.due)} = ${tenth(o.ratio)}`,
   note:o.cash<o.due?`South has ${money(o.cash)} of cash and must soon pay ${money(o.due)}. It needs its customers to pay in time, and the ratio does not show that.`:`South could pay its ${money(o.due)} from its cash alone.`};
 }
 if(s.look==='cash'){
  const a=o.net,b=a-o.uncollected,c=b+o.depreciation,d=c+o.unpaid,step=(name,from,to)=>({name,from,to,say:signed(to-from).replace(/^([+−]?)/,'$1$'),color:TAKES,next:to});
  const picture=M.graphic('From South’s net income to its cash from operating activities',`Start with ${net(a)}. Not collected yet: subtract ${money(o.uncollected)}. Depreciation: add ${money(o.depreciation)}. Wages not paid yet: add ${money(o.unpaid)}. The result is ${money(d)}.`,flat([{title:'South, June',max:4500,rows:[{name:'Net income',to:a,say:money(a),color:purple,next:a},step('Not collected',a,b),step('Depreciation',b,c),step('Wages owed',c,d),{name:'Cash',to:d,say:money(d),color:COLOR.assets}]}],294),{height:232});
  const table=books('From net income to cash in June, in dollars',['Line','North','South'],[line('Net income',n.net,o.net),line('Repairs that customers have not paid for yet',-n.uncollected,-o.uncollected,{note:'revenue, but no cash yet'}),line('Depreciation',n.depreciation,o.depreciation,{note:'an expense, but no cash in June'}),line('Wages not paid yet',n.unpaid,o.unpaid,{note:'an expense, but no cash yet'}),line('Cash from operating activities',n.operating,o.operating,{total:true})],'three');
  return{graph:picture+figure(table,'The last line is also the operating line of each shop’s cash flow statement. Nothing else is needed. When June began, customers owed the shops nothing, and the shops owed no wages. Supplies and Accounts Payable were the same on June 30 as on June 1.'),readout:`South: ${resultName(a).toLowerCase()} = ${money(a)} · cash from operating activities = ${money(o.operating)}`,
   formula:`${money(a)} − ${money(o.uncollected)} + ${money(o.depreciation)} + ${money(o.unpaid)} = ${money(o.operating)}`,note:o.uncollected?`Customers still owe South ${money(o.uncollected)} for June. When they pay sooner, this amount gets smaller and the cash gets larger. Net income does not change.`:'Every June customer has paid. Cash is higher than net income, because two of the expenses did not cost any cash in June.'};
 }
 if(s.look==='work'){
  const picture=M.graphic('Net income as a share of revenue, without and with the owner’s work',`On the statements: North ${percent(n.margin)}, South ${percent(o.margin)}. With ${money(worth)} counted for the work of South’s owner: North ${percent(n.margin)}, South ${percent(counted)}.`,flat([shares('On the statements',n.margin,o.margin),shares('With the owner’s work',n.margin,counted)],280),{height:250});
  const table=books('June, in dollars. The second line is not on any statement',['Line','North','South'],[line('Net income on the statement',n.net,o.net),line('Pay for the owner’s work',0,-worth,{note:'North already pays for all its repairs'}),line('What would be left',n.net,left,{total:true}),line('As a share of revenue',percent(n.margin),percent(counted),{total:true})],'three');
  return{graph:picture+figure(table,'A reader cannot find this pay in the statements. It has to be asked for, or estimated.'),readout:`With ${money(worth)} counted for the owner’s work: North ${equals(n.margin)} · South ${equals(counted)}`,formula:`South: (${plainAmount(o.net)} − ${plainAmount(worth)}) ÷ ${plainAmount(o.revenue)} ${equals(counted)}`,note:`On the statements: ${compare(n.margin,o.margin,'share')} With ${money(worth)} counted for the owner’s work: ${compare(n.margin,counted,'share')}`};
 }
 const picture=M.graphic('Net income in dollars and as a share of revenue',`Net income: North ${money(n.net)}, South ${money(o.net)}. As a share of revenue: North ${percent(n.margin)}, South ${percent(o.margin)}.`,flat([{title:'In dollars',max:3500,rows:[{name:'North',to:n.net,say:money(n.net),color:purple},{name:'South',to:o.net,say:money(o.net),color:purple}]},shares('As a share of revenue',n.margin,o.margin)],178),{height:250});
 const table=books('Income statements for June, in dollars',['Line','North','South'],[line('Revenue',n.revenue,o.revenue),line('Expenses',-n.expenses,-o.expenses),line(o.net<0?'Net income or net loss':'Net income',n.net,o.net,{total:true}),line('Net profit margin',percent(n.margin),percent(o.margin),{total:true})],'three');
 return{graph:picture+figure(table,'South’s expenses stay at $4,500 here, whatever its revenue is.'),readout:`Net profit margin: North ${equals(n.margin)} · South ${equals(o.margin)}`,formula:`Net profit margin = net income ÷ revenue. South: ${plainAmount(o.net)} ÷ ${plainAmount(o.revenue)} ${equals(o.margin)}`,note:`${compare(n.net,o.net,'net income')} ${compare(n.margin,o.margin,'net profit margin')}`};
}
// Lesson 7: July in a shop that puts all of its cash into one bank account. A line has an amount in the shop's books, in
// the bank's record or in both; `entry` is what the shop wrote for it. The shop's Cash comes from its entries, and the
// bank's balance from the bank's lines, so the two are worked out separately.
const BANK='#2f5f9e',JULY_START={lines:[A.line('cash','debit',600),A.line('receivable','debit',300),A.line('equipment','debit',3000),A.line('payable','credit',700),A.line('capital','credit',3200)]};
const SLIP={cost:320,wrote:230},DEPOSIT=350,FEE=20,UNKNOWN=75,JULY_RENT=900;
function julyLines(s){
 const paid=(account,amount)=>A.entry(account,'cash',amount,'operating'),wrote=s.wrong==='digits'?SLIP.wrote:SLIP.cost,both=(name,amount,entry)=>({name,shop:amount,bank:amount,entry});
 return[both('Repairs, paid by customers',2870,A.entry('cash','revenue',2870,'operating')),both('Rent',-JULY_RENT,paid(s.wrong==='account'?'suppliesUsed':'rent',JULY_RENT)),both('Wages',-1200,paid('wages',1200)),
  {name:'Supplies, paid by debit card',shop:-wrote,bank:-SLIP.cost,entry:paid('supplies',wrote)},
  {name:'Check to a supplier',note:'mailed on July 30',shop:-s.check,entry:paid('payable',s.check)},
  {name:'Deposit',note:'left at the bank late on July 31',shop:DEPOSIT,entry:A.entry('cash','revenue',DEPOSIT,'operating')},
  {name:'A customer’s payment',note:'sent straight to the bank',bank:s.transfer},{name:'Bank fee for July',bank:-FEE},
  ...(s.wrong==='unknown'?[{name:'Payment to a name that nobody in the shop knows',bank:-UNKNOWN}]:[])];
}
function reconcile(s){
 const lines=julyLines(s),written=[JULY_START,...lines.filter(l=>l.entry).map(l=>l.entry)],missing=[A.entry('cash','receivable',s.transfer,'operating'),A.entry('bankFees','cash',FEE,'operating')],cash=list=>A.balances(list).cash;
 const shop=cash(written),bank=cash([JULY_START])+lines.reduce((sum,l)=>sum+(l.bank||0),0),shopRight=cash([...written,...missing]),bankRight=bank+DEPOSIT-s.check;
 return{lines,written,missing,fix:A.entry('supplies','cash',SLIP.cost-SLIP.wrote,'operating'),shop,bank,shopRight,bankRight,gap:shopRight-bankRight};
}
function bankCheck(s){
 const r=reconcile(s),{shop,bank,shopRight,bankRight,gap}=r,apart=money(Math.abs(gap)),amount=v=>v===undefined?'no line':v,max=1700,row=(name,to,color,extra)=>({name,to,say:money(to),color,...extra}),step=(name,from,to)=>({name,from,to,say:(to<from?'−':'+')+money(Math.abs(to-from)),color:TAKES,next:to});
 const walk=(title,color,first,from,steps,last)=>{let at=from;return{title,max,rows:[row(first,from,color,{next:from}),...steps.map(([name,by])=>step(name,at,at+=by)),row(last,at,color)]};};
 if(s.look==='bank'){
  const picture=M.graphic('The balance on the bank statement, corrected on paper',`The bank statement says ${money(bank)}. Add the deposit of ${money(DEPOSIT)}. Subtract the check for ${money(s.check)}. The corrected balance is ${money(bankRight)}. The shop’s books say ${money(shop)}.`,flat([walk('The bank’s side',BANK,'Statement',bank,[['Deposit',DEPOSIT],['Check',-s.check]],'Corrected'),{title:'The shop’s side',max,rows:[row('Books',shop,COLOR.assets)]}],160),{height:290});
  const table=books('The bank’s side on July 31, in dollars',['Line','Dollars'],[{label:'Balance on the bank statement',cells:[bank]},{label:'Deposit in transit',note:'the bank counts it on August 1',cells:[DEPOSIT]},{label:'Outstanding check',note:'the supplier still has it',cells:[-s.check]},{label:'The bank’s corrected balance',cells:[bankRight],total:true}],'statement');
  return{graph:picture+figure(table,'This is a calculation on paper. Neither the bank nor the shop writes an entry for it.'),readout:`Bank statement = ${money(bank)} · Bank’s corrected balance = ${money(bankRight)} · Shop’s books = ${money(shop)}`,formula:`Statement + deposit in transit − outstanding check: ${plainAmount(bank)} + ${plainAmount(DEPOSIT)} − ${plainAmount(s.check)} = ${plainAmount(bankRight)}`,note:'The shop wrote the deposit and the check into its books in July. The bank will show the deposit on its next statement, and the check when the supplier takes it to a bank.'};
 }
 if(s.look==='books'){
  const lower=A.incomeStatement(r.written).netIncome-A.incomeStatement([...r.written,...r.missing]).netIncome;
  const picture=M.graphic('The shop’s Cash account, before and after the missing entries',`The shop’s books say ${money(shop)}. Add the customer’s payment of ${money(s.transfer)}. Subtract the bank fee of ${money(FEE)}. Now they say ${money(shopRight)}. The bank’s corrected balance is ${money(bankRight)}.`,flat([walk('The shop’s side',COLOR.assets,'Before',shop,[['Payment',s.transfer],['Bank fee',-FEE]],'After'),{title:'The bank’s side',max,rows:[row('Corrected',bankRight,BANK)]}],160),{height:290});
  const table=books('The shop’s side on July 31, in dollars',['Line','Dollars'],[{label:'Cash in the shop’s books',cells:[shop]},{label:'The customer’s payment',cells:[s.transfer]},{label:'The bank fee',cells:[-FEE]},{label:'Cash after both entries',cells:[shopRight],total:true}],'statement');
  return{graph:picture+figure(beside(journal('Entry for the customer’s payment',r.missing[0]),journal('Entry for the bank fee',r.missing[1]))+table,'Both entries go into the shop’s books. The bank wrote these two lines in July.'),readout:`Cash in the shop’s books: before = ${money(shop)} · after = ${money(shopRight)}`,formula:`Books + customer’s payment − bank fee: ${plainAmount(shop)} + ${plainAmount(s.transfer)} − ${FEE} = ${plainAmount(shopRight)}`,note:`${gap?`The bank’s corrected balance is ${money(bankRight)}, so the two sides are still ${apart} apart.`:`The bank’s corrected balance is ${money(bankRight)} too.`} The two entries raise Cash by ${money(shopRight-shop)}, but they lower July’s net income by ${money(lower)}, the bank fee. The customer’s payment is not revenue now: the shop recorded the revenue when it did the work.`};
 }
 if(s.look==='left'){
  const top=Math.max(shopRight,bankRight),side=(name,to,color)=>to===top?row(name,to,color):row(name,top,color,{solid:to,open:true,say:money(to)});
  const picture=M.graphic('Both sides after their corrections',`The shop’s books: ${money(shopRight)}. The bank: ${money(bankRight)}. ${gap?`A gap of ${apart} is left.`:'The two sides agree.'}`,flat([{title:gap?`Still ${apart} apart`:'The two sides agree',max,rows:[side('Shop',shopRight,COLOR.assets),side('Bank',bankRight,BANK)]}],110),{height:122});
  const table=books('The whole bank reconciliation for July 31, in dollars',['Line','Shop','Bank'],[{label:'Before',cells:[shop,bank]},{label:'Deposit in transit',cells:['',DEPOSIT]},{label:'Outstanding check',cells:['',-s.check]},{label:'The customer’s payment',cells:[s.transfer,'']},{label:'The bank fee',cells:[-FEE,'']},{label:'Corrected',cells:[shopRight,bankRight],total:true}],'three');
  const odd={none:'',digits:books('A line with two different amounts',['Line','Shop','Bank'],[{label:'Supplies, paid by debit card',cells:[-SLIP.wrote,-SLIP.cost]}],'three')+journal('The entry that corrects it, in dollars',r.fix),unknown:books('A line that nobody can explain',['Line','Shop','Bank'],[{label:'Payment to a name that nobody in the shop knows',cells:['no line',-UNKNOWN]}],'three'),
   account:books('Where the $900 of rent was written, in dollars',['Account','Written','Should be'],['rent','suppliesUsed'].map((id,i)=>({label:ACCOUNTS[id].name,cells:[A.balances(r.written)[id],i?0:JULY_RENT]})),'three')+journal('The entry that corrects it, in dollars',A.entry('rent','suppliesUsed',JULY_RENT))}[s.wrong];
  const say={none:'Every difference has been explained.',digits:`The receipt says ${money(SLIP.cost)}, so the shop corrects its own entry. After that, both sides show ${money(A.balances([...r.written,...r.missing,r.fix]).cash)}.`,unknown:`There is no entry yet. First the shop asks the bank what the ${money(UNKNOWN)} is. If the bank made a mistake, the bank’s side is corrected. If the shop forgot to write down a payment, the shop writes the entry now.`,account:'Cash is right, so this comparison does not find the mistake. The shop has to find it in another way, for example by comparing each expense with the month before.'}[s.wrong];
  return{graph:picture+figure(table+odd,say),readout:`After both corrections: shop’s books = ${money(shopRight)} · bank = ${money(bankRight)} · gap = ${apart}`,formula:`Shop’s side: ${plainAmount(shop)} + ${plainAmount(s.transfer)} − ${FEE} = ${plainAmount(shopRight)}. Bank’s side: ${plainAmount(bank)} + ${plainAmount(DEPOSIT)} − ${plainAmount(s.check)} = ${plainAmount(bankRight)}.`,note:gap?`The ${gap>0?'shop’s books show':'bank shows'} ${apart} more. ${s.wrong==='digits'?'The line with two different amounts explains it.':'The line that only the bank has explains it.'}`:'The two sides agree. The amount of cash has been explained, and nothing more than that.'};
 }
 const picture=M.graphic('Cash on July 31 in the two records',`The shop’s books: ${money(shop)}. The bank statement: ${money(bank)}.`,flat([{title:'Cash on July 31',max,rows:[row('Shop',shop,COLOR.assets),row('Bank',bank,BANK)]}],110),{height:122});
 const table=books('July in both records, in dollars',['Line','Shop','Bank'],[{label:'Cash on July 1',cells:[600,600]},...r.lines.map(l=>({label:l.name,note:l.note,cells:[amount(l.shop),amount(l.bank)]})),{label:'Cash on July 31',cells:[shop,bank],total:true}],'three');
 return{graph:picture+figure(table,'“No line” means that this record does not show it by the end of July 31.'),readout:`Shop’s books = ${money(shop)} · Bank statement = ${money(bank)} · Difference = ${money(Math.abs(bank-shop))}`,formula:`${bank<shop?'Books − statement':'Statement − books'}: ${plainAmount(Math.max(bank,shop))} − ${plainAmount(Math.min(bank,shop))} = ${plainAmount(Math.abs(bank-shop))}`,note:shop===bank?'The two balances are equal by chance: the lines that differ cancel each other out. Neither balance is right yet, and both sides still need their corrections.':'A line that appears in both records with the same amount cannot make the two balances different. Look at the other lines.'};
}
// Lesson 8: October and November in a shop that sends bills. Customers still owe $6,000 on October 31, and one of them
// never pays. The two ways of writing the loss start from the same month of entries and differ only in theirs.
const OWED=6000,OCTOBER={start:{lines:[A.line('cash','debit',5000),A.line('equipment','debit',3000),A.line('capital','credit',8000)]},
 entries:[A.entry('cash','revenue',3000,'operating'),A.entry('receivable','revenue',OWED),A.entry('rent','cash',900,'operating'),A.entry('wages','cash',4800,'operating'),A.entry('suppliesUsed','cash',1500,'operating')]};
function unpaidBills(s){
 const share=n=>n*s.rate/100,worked=8200,november=[A.entry('receivable','revenue',worked),A.entry('cash','receivable',OWED+worked-s.lost-s.later,'operating'),A.entry('rent','cash',900,'operating'),A.entry('wages','cash',4500,'operating'),A.entry('suppliesUsed','cash',1200,'operating')];
 const estimate=A.entry('badDebt','allowance',share(OWED)),giveUp=A.entry('allowance','receivable',s.lost),waited=A.entry('badDebt','receivable',s.lost),left=A.balances([estimate,giveUp]).allowance,needed=share(s.later),again=A.entry('badDebt','allowance',needed-left);
 return{october:OCTOBER.entries,november,estimate,giveUp,waited,left,needed,again,wait:{october:OCTOBER.entries,november:[...november,waited]},plan:{october:[...OCTOBER.entries,estimate],november:[...november,giveUp,again]}};
}
function neverPaid(s){
 const r=unpaidBills(s),net=list=>A.incomeStatement(list).netIncome,row=(name,to,color,extra)=>({name,to,say:money(to),color,...extra}),less=(name,from,by)=>({name,from,to:from-by,say:'−'+money(by),color:TAKES,next:from-by}),allowance=ACCOUNTS.allowance.name;
 // What customers owe, what the shop expects to lose of it, and what is left.
 const expected=(title,bills,held)=>({title,max:OWED,rows:[row('Owed',bills,COLOR.assets,{next:bills}),less('Allowance',bills,held),row('Expected',bills-held,COLOR.assets)]});
 const months=(caption,way)=>{const [a,b]=[way.october,way.november].map(A.incomeStatement),lost=x=>x.expenses.find(e=>e.account==='badDebt')?.amount||0;
  return books(caption,['Line','Oct.','Nov.'],[{label:'Repairs done',cells:[a.totalRevenue,b.totalRevenue]},{label:'Rent, wages and supplies',cells:[lost(a)-a.totalExpenses,lost(b)-b.totalExpenses]},{label:ACCOUNTS.badDebt.name,cells:[-lost(a),-lost(b)]},{label:'Net income',cells:[a.netIncome,b.netIncome],total:true}],'three');};
 if(s.look==='estimate'){
  const plain=net(r.october),now=net(r.plan.october),loss=r.estimate.lines[0].amount,sheet=list=>{const b=A.balances([OCTOBER.start,...list]);return[b.cash,b.receivable,-b.allowance,b.receivable-b.allowance,net(list)];},[x,y]=[sheet(r.october),sheet(r.plan.october)],line=(label,i,extra)=>({label,cells:[x[i],y[i]],...extra});
  const picture=M.graphic('What the estimate changes on October 31',`Customers owe ${money(OWED)}. Subtract the allowance of ${money(loss)}. The shop expects to receive ${money(OWED-loss)}. October’s net income falls from ${money(plain)} to ${money(now)}.`,flat([expected('What customers owe',OWED,loss),{title:'October’s net income',max:OWED,rows:[row('Before',plain,COLOR.equity,{next:plain}),less('Estimate',plain,loss),row('After',now,COLOR.equity)]}],160),{height:310});
  const table=books('October 31, in dollars',['Line','Before','After'],[line('Cash',0),line(ACCOUNTS.receivable.name,1),line(allowance,2,{note:'taken away from Accounts Receivable'}),line('Expected from customers',3,{total:true}),line('October’s net income',4,{total:true})],'three');
  return{graph:picture+figure(journal('Entry on October 31, in dollars',r.estimate)+table,'“Before” and “after” mean before and after this one entry.'),readout:`Expected from customers = ${money(OWED-loss)} · October’s net income = ${money(now)}`,formula:`Expected loss: ${s.rate}% of ${plainAmount(OWED)} = ${plainAmount(loss)}. Expected from customers: ${plainAmount(OWED)} − ${plainAmount(loss)} = ${plainAmount(OWED-loss)}.`,note:`Cash stays at ${money(x[0])}, because nothing is paid. The allowance is not a debt, and it is not money that the shop has put aside. It only shows the part of the ${money(OWED)} that the shop does not expect to receive.`};
 }
 if(s.look==='giveup'){
  const loss=r.estimate.lines[0].amount,bills=OWED-s.lost,right=OWED-loss;
  const picture=M.graphic('What customers owe before and after one bill is written off',`Before: customers owe ${money(OWED)}, the allowance is ${money(loss)}, and the shop expects ${money(right)}. After: customers owe ${money(bills)}, the allowance is ${money(r.left)}, and the shop expects ${money(bills-r.left)}.`,flat([expected('Before the entry',OWED,loss),expected('After the entry',bills,r.left)],160),{height:310});
  const table=books('What the entry changes, in dollars',['Line','Before','After'],[{label:ACCOUNTS.receivable.name,cells:[OWED,bills]},{label:allowance,cells:[-loss,-r.left],note:'taken away from Accounts Receivable'},{label:'Expected from customers',cells:[right,bills-r.left],total:true}],'three');
  return{graph:picture+figure(journal('Entry on November 20, in dollars',r.giveUp)+table,'To show what this one entry does, November’s payments and new bills are left out.'),readout:`Expected from customers: before = ${money(right)} · after = ${money(bills-r.left)}`,formula:`Before: ${plainAmount(OWED)} − ${plainAmount(loss)} = ${plainAmount(right)}. After: ${plainAmount(bills)} − ${plainAmount(r.left)} = ${plainAmount(bills-r.left)}.`,note:`Neither account in this entry is an expense, so this entry does not change November’s net income. Cash is not in it either. ${r.left?`${money(r.left)} is left in the allowance, for other bills that may never be paid.`:'The allowance is used up now.'}`};
 }
 if(s.look==='again'){
  const more=r.again.lines[0].amount;
  const picture=M.graphic('The allowance on November 30',`The allowance should be ${money(r.needed)}. ${money(r.left)} is still in it. The entry adds ${money(more)}.`,flat([{title:'Allowance on November 30',max:640,rows:[row('Needed',r.needed,COLOR.assets),row('Still in it',r.left,COLOR.assets,{next:r.left}),{name:'Entry',from:r.left,to:r.needed,say:'+'+money(more),color:TAKES}]}],160),{height:158});
  return{graph:picture+figure(journal('Entry on November 30, in dollars',r.again)+months('Both months with an estimate, in dollars',r.plan),`Each month’s Bad Debt Expense is what the shop added to the allowance at the end of that month. In both months together that is ${money(r.estimate.lines[0].amount+more)}: ${money(s.lost)} was written off, and ${money(r.needed)} is in the allowance for bills that are not paid yet.`),readout:`Allowance: needed = ${money(r.needed)} · still in it = ${money(r.left)} · entry = ${money(more)}`,formula:`${s.rate}% of ${plainAmount(s.later)} = ${plainAmount(r.needed)}. Then ${plainAmount(r.needed)} − ${plainAmount(r.left)} = ${plainAmount(more)}.`,
   note:`On October 31 the shop expected to lose ${money(r.estimate.lines[0].amount)}, and since then it has written off ${money(s.lost)}. ${r.left?`The ${money(r.left)} that is left makes this entry smaller.`:'Nothing is left that could make this entry smaller.'}${more===s.lost?' The entry is as large as the bill that was written off, but only because customers owe as much as they did on October 31.':''}`};
 }
 const early=net(r.wait.october),late=net(r.wait.november);
 const picture=M.graphic('Net income when the shop waits',`October: net income of ${money(early)}. November: ${money(late+s.lost)} before the write-off. Subtract ${money(s.lost)}. Net income is ${money(late)}.`,flat([{title:'October',max:2000,rows:[row('Net income',early,COLOR.equity)]},{title:'November',max:2000,rows:[row('Before',late+s.lost,COLOR.equity,{next:late+s.lost}),less('Write-off',late+s.lost,s.lost),row('Net income',late,COLOR.equity)]}],160),{height:238});
 return{graph:picture+figure(months('Both months without an estimate, in dollars',r.wait)+journal('Entry on November 20, in dollars',r.waited),`The repair for this bill is part of October’s ${money(A.incomeStatement(r.october).totalRevenue)}.`),readout:`Net income without an estimate: October = ${money(early)} · November = ${money(late)}`,formula:`November: 8,200 − 6,600 − ${plainAmount(s.lost)} = ${plainAmount(late)}`,note:`October’s statements were finished on November 1. They show that customers owe ${money(OWED)}, as if all of it would come in.`};
}
// predicted, if given, says for each step of the lesson whether its prediction is saved. Without it every part is shown.
function model(index,s,predicted){return[equation,threeStatements,debitsCredits,rightMonth,closing,reading,bankCheck,neverPaid][index](s,predicted);}
const api={model,books,figure,incomeTable,balanceTable,cashTable,journal,beside,effects,effectText,plainAmount,OPEN,EVENTS,WRONG,entryFor,recorded,monthEntries,monthRows,CASES,aprilEntries,closed,CLOSING,MAY,NORTH,SOUTH,readShop,reconcile,OCTOBER,unpaidBills};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceAccountingModels=api;
})(typeof window==='undefined'?globalThis:window);
