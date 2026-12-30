(function(root){
'use strict';
// The five explorable models of the Financial Accounting course, and the statement tables that its practice shares.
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
function closing(s){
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
 const result=resultName(net).toLowerCase(),say={before:'Owner’s Capital still shows the amount from the start of April. The balance sheet also adds the revenue and subtracts the expenses and withdrawals that are not closed yet, so its owner’s equity is already right.',revenue:'All of April’s revenue is now in Owner’s Capital. No expense has been taken away from it yet.',expenses:`So far, Owner’s Capital has gone ${net<0?'down':net?'up':'neither up nor down'}${net?` by ${money(Math.abs(net))}: the ${result} of April`:''}.`,all:'Only the permanent accounts still hold an amount. May’s revenue and expenses start from zero.'};
 return{graph:key([[COLOR.equity,'Owner’s Capital, and what adds to it'],[TAKES,'What takes away from it']])+picture+figure(entryTable+accounts+next,same?'May’s statements can be made straight from the accounts.':'If nothing more is closed, the accounts mix April with May.'),
  readout:`Owner’s Capital = ${money(y.capital)} · Owner’s equity on the balance sheet = ${money(equity)} · Cash = ${money(y.cash)}`,
  formula:`Owner’s Capital when everything is closed: ${money(x.capital)} ${net<0?'−':'+'} ${money(Math.abs(net))} − ${money(s.withdrawals)} = ${money(x.capital+net-s.withdrawals)}`,note:say[s.stage]};
}
function model(index,s){return[equation,threeStatements,debitsCredits,rightMonth,closing][index](s);}
const api={model,books,figure,incomeTable,balanceTable,cashTable,journal,beside,effects,effectText,plainAmount,OPEN,EVENTS,WRONG,entryFor,recorded,monthEntries,monthRows,CASES,aprilEntries,closed,CLOSING,MAY};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceAccountingModels=api;
})(typeof window==='undefined'?globalThis:window);
