(function(root){
'use strict';
// Bookkeeping for the Financial Accounting course: the accounts, the postings and the statements they lead to.
// No drawing and no page code here, so every total shown on the course can be recomputed by a test.
// Amounts are whole dollars.

// The side on which an account goes up. Contra accounts are taken away from their group, so they go up on the other side.
const TYPES={
 asset:{name:'Asset',up:'debit',group:'assets',sign:1},
 contraAsset:{name:'Taken away from an asset',up:'credit',group:'assets',sign:-1},
 liability:{name:'Liability',up:'credit',group:'liabilities',sign:1},
 equity:{name:'Owner’s equity',up:'credit',group:'equity',sign:1},
 contraEquity:{name:'Taken away from owner’s equity',up:'debit',group:'equity',sign:-1},
 revenue:{name:'Revenue',up:'credit',group:'equity',sign:1},
 expense:{name:'Expense',up:'debit',group:'equity',sign:-1}
};
const ACCOUNTS={
 cash:{name:'Cash',type:'asset',plain:'coins and paper money, and money in the bank'},
 receivable:{name:'Accounts Receivable',type:'asset',plain:'money that customers still owe the shop'},
 supplies:{name:'Supplies',type:'asset',plain:'small things kept to be used up, such as cables, strings or glue'},
 prepaidRent:{name:'Prepaid Rent',type:'asset',plain:'rent paid for time that has not passed yet'},
 equipment:{name:'Equipment',type:'asset',plain:'tools, stands and workbenches that are used for years'},
 accumulated:{name:'Accumulated Depreciation',type:'contraAsset',plain:'the part of the equipment’s cost already counted as an expense'},
 payable:{name:'Accounts Payable',type:'liability',plain:'suppliers’ bills that the shop still has to pay'},
 wagesPayable:{name:'Wages Payable',type:'liability',plain:'pay that the helper has earned and not received yet'},
 interestPayable:{name:'Interest Payable',type:'liability',plain:'interest that has built up and is not paid yet'},
 unearned:{name:'Unearned Revenue',type:'liability',plain:'work that customers have paid for and the shop still owes them'},
 note:{name:'Note Payable',type:'liability',plain:'the bank loan'},
 capital:{name:'Owner’s Capital',type:'equity',plain:'what the owner has put into the shop'},
 withdrawals:{name:'Owner’s Withdrawals',type:'contraEquity',plain:'what the owner has taken out for personal use'},
 revenue:{name:'Repair Revenue',type:'revenue',plain:'what the shop earns by doing repairs'},
 rent:{name:'Rent Expense',type:'expense',plain:'the cost of rented time that is used up'},
 suppliesUsed:{name:'Supplies Expense',type:'expense',plain:'the cost of the supplies used up'},
 wages:{name:'Wages Expense',type:'expense',plain:'the cost of the helper’s work'},
 depreciation:{name:'Depreciation Expense',type:'expense',plain:'the part of the equipment’s cost that belongs to this month'},
 interest:{name:'Interest Expense',type:'expense',plain:'the cost of borrowing for the time that has passed'},
 // Lessons 7 and 8 bring these accounts in, so part 2 of the practice does not offer them. Part 7 names the two it needs.
 bankFees:{name:'Bank Fees Expense',type:'expense',plain:'what the bank charges for keeping the account',lessonOnly:true},
 allowance:{name:'Allowance for Doubtful Accounts',type:'contraAsset',plain:'the part of what customers owe that the shop expects never to receive',lessonOnly:true},
 badDebt:{name:'Bad Debt Expense',type:'expense',plain:'the cost of bills that customers will never pay',lessonOnly:true}
};
// plain says what an account holds, in everyday words.
const IDS=Object.keys(ACCOUNTS);
const typeOf=id=>TYPES[ACCOUNTS[id].type];
const other=side=>side==='debit'?'credit':'debit';
// The side that records an account going up or down.
const sideFor=(id,direction)=>direction==='up'?typeOf(id).up:other(typeOf(id).up);
const directionFor=(id,side)=>side===typeOf(id).up?'up':'down';

// An entry is {lines:[{account,side,amount}],cash?}. cash names the kind of activity when the entry moves cash:
// 'operating', 'investing' or 'financing'.
const line=(account,side,amount)=>({account,side,amount});
const entry=(debit,credit,amount,cash)=>({lines:[line(debit,'debit',amount),line(credit,'credit',amount)],...(cash?{cash}:{})});
const total=(e,side)=>e.lines.filter(l=>l.side===side).reduce((s,l)=>s+l.amount,0);
const balanced=e=>total(e,'debit')===total(e,'credit');

// Balances, each measured in the direction in which its account goes up.
function balances(entries){
 const b=Object.fromEntries(IDS.map(id=>[id,0]));
 for(const e of entries)for(const l of e.lines)b[l.account]+=l.side===typeOf(l.account).up?l.amount:-l.amount;
 return b;
}
function totals(entries){
 const b=balances(entries),t={assets:0,liabilities:0,equity:0};
 for(const id of IDS)t[typeOf(id).group]+=typeOf(id).sign*b[id];
 return t;
}
// The trial balance: every balance on its own side. Equal totals mean that debits equal credits, and no more than that.
function trialBalance(entries){
 const b=balances(entries),rows=IDS.filter(id=>b[id]!==0).map(id=>({account:id,side:b[id]>0?typeOf(id).up:other(typeOf(id).up),amount:Math.abs(b[id])}));
 const sum=side=>rows.filter(r=>r.side===side).reduce((s,r)=>s+r.amount,0);
 return{rows,debit:sum('debit'),credit:sum('credit')};
}
const ofType=(b,type)=>IDS.filter(id=>ACCOUNTS[id].type===type&&b[id]!==0).map(id=>({account:id,amount:b[id]}));
const add=rows=>rows.reduce((s,r)=>s+r.amount,0);
function incomeStatement(entries){
 const b=balances(entries),revenue=ofType(b,'revenue'),expenses=ofType(b,'expense');
 return{revenue,expenses,totalRevenue:add(revenue),totalExpenses:add(expenses),netIncome:add(revenue)-add(expenses)};
}
// The business in this course opens during the month, so its owner's equity starts at 0.
function equityStatement(entries){
 const b=balances(entries),netIncome=incomeStatement(entries).netIncome;
 return{invested:b.capital,netIncome,withdrawals:b.withdrawals,ending:b.capital+netIncome-b.withdrawals};
}
function balanceSheet(entries){
 const b=balances(entries),assets=[...ofType(b,'asset'),...ofType(b,'contraAsset').map(r=>({...r,amount:-r.amount}))],liabilities=ofType(b,'liability'),equity=equityStatement(entries).ending;
 return{assets,liabilities,equity,totalAssets:add(assets),totalLiabilities:add(liabilities),totalClaims:add(liabilities)+equity};
}
const ACTIVITIES=['operating','investing','financing'];
function cashFlow(entries){
 const flow={operating:0,investing:0,financing:0};
 for(const e of entries){const moved=e.lines.filter(l=>l.account==='cash').reduce((s,l)=>s+(l.side==='debit'?l.amount:-l.amount),0);if(moved){if(!ACTIVITIES.includes(e.cash))throw new Error('An entry that moves cash needs its kind of activity');flow[e.cash]+=moved;}}
 return{...flow,change:flow.operating+flow.investing+flow.financing};
}

// Closing the books at the end of a period. The accounts that count one period (revenue, expenses and withdrawals) are
// emptied into the owner's capital, each by writing its balance on its other side. A part with nothing in it has no entry.
const PERIOD_TYPES=['revenue','expense','contraEquity'];
const countsOnePeriod=id=>PERIOD_TYPES.includes(ACCOUNTS[id].type);
function closingEntries(entries){
 const b=balances(entries),out={};
 for(const [part,type]of[['revenue','revenue'],['expenses','expense'],['withdrawals','contraEquity']]){
  const emptied=IDS.filter(id=>ACCOUNTS[id].type===type&&b[id]!==0).map(id=>line(id,other(typeOf(id).up),b[id]));if(!emptied.length)continue;
  const capital=line('capital',other(emptied[0].side),add(emptied.map(l=>({amount:l.amount}))));
  out[part]={lines:capital.side==='debit'?[capital,...emptied]:[...emptied,capital]};
 }
 return out;
}

// What a reader looks at for the next twelve months. The note of this course is a loan that runs for years, so neither it
// nor the equipment belongs here.
const CURRENT={assets:['cash','receivable','allowance','supplies','prepaidRent'],liabilities:['payable','wagesPayable','interestPayable','unearned']};
function currentPart(entries){
 const b=balances(entries),part=ids=>ids.filter(id=>b[id]!==0).map(id=>({account:id,amount:typeOf(id).sign*b[id]})),assets=part(CURRENT.assets),liabilities=part(CURRENT.liabilities);
 return{assets,liabilities,totalAssets:add(assets),totalLiabilities:add(liabilities)};
}

// A dollar amount as the course writes it, with a true minus sign (U+2212).
const money=n=>(n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US');
const api={TYPES,ACCOUNTS,IDS,ACTIVITIES,typeOf,other,sideFor,directionFor,line,entry,total,balanced,balances,totals,trialBalance,incomeStatement,equityStatement,balanceSheet,cashFlow,countsOnePeriod,closingEntries,currentPart,money};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceAccountingCore=api;
})(typeof window==='undefined'?globalThis:window);
