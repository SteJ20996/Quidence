(function(root){
'use strict';
// The practice panel on the Financial Accounting page. view(record, ui) is a pure function of the saved record and the
// panel's temporary state (ui.at is the question on the screen once it has been answered); mount() wires it to the page
// and to the browser's storage. Attempts are only ever added.
const node=typeof module==='object'&&module.exports;
const B=node?require('./accounting-books.js'):root.QuidenceAccountingBooks,A=node?require('./accounting-core.js'):root.QuidenceAccountingCore,T=node?require('./accounting-models.js'):root.QuidenceAccountingModels,F=node?require('./check-flow.js'):root.QuidenceCheckFlow;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const {ACCOUNTS,money}=A,PARTS=[['sort','1. Have it or owe it?'],['books','2. Keep the books'],['mistakes','3. Find the mistake'],['read','4. Read the statements'],['cash','5. Check cash with the bank'],['close','6. Close the month'],['owed','7. Plan for unpaid bills']],ASKS=['read','cash','close','owed'];
const SHOW_AFTER=2;
const last=record=>part=>record[part].at(-1);
// The set a round is about, or the first set before there is one. Every question, name and month below comes from it.
const setOf=run=>B.bank(run?run.set:1),itemsOf=(part,run)=>setOf(run)[part];
// Where a part goes when it is started again: to the set that was not just used. fresh: nobody has seen it yet.
const upNext=(record,part)=>{const set=B.bank(B.nextFor(record,part));return{...set,fresh:!record[part].some(r=>r.set===set.set)};};
const day=s=>new Date(s).toLocaleDateString('en-US',{month:'short',day:'numeric'});
const label=(list,id)=>list.find(([k])=>k===id)?.[1]||'';
const RIGHT={sort:(a,item)=>a.choice===item.answer,mistakes:(a,item)=>a.what===item.what&&a.income===B.incomeAnswer(item),...Object.fromEntries(ASKS.map(k=>[k,(a,item)=>B.readRight(item,a.answer)]))};
const rightCount=(part,run)=>run.answers.filter((a,i)=>RIGHT[part](a,itemsOf(part,run)[i])).length;
// The questions of a round as a row of numbers: every one that was answered opens again, with its answer.
const trail=(count,done,at,over)=>F.trail({at,back:at!==0&&F.BACK,name:'Questions in this round',over:over&&F.OVER,items:Array.from({length:count},(_,k)=>({done:k<done,open:k<=done}))});
const EQUITY=[['up','It goes up'],['down','It goes down'],['same','It stays the same']],ASK_EQUITY='Predict first: what does this do to owner’s equity, the owner’s part of the shop?';

const radios=(name,legend,options,chosen,off,cls='quick-choices')=>`<fieldset class="${cls}"><legend>${esc(legend)}</legend>${options.map(([v,l])=>`<label class="answer-option"><input type="radio" name="${name}" value="${esc(v)}" ${chosen===v?'checked':''} ${off?'disabled':''}> ${esc(l)}</label>`).join('')}</fieldset>`;
const reason=(d,off,due)=>`<div class="books-reason"><label for="bp-reason">Why? One sentence is enough.</label><textarea id="bp-reason" name="bp-reason" rows="2" maxlength="${B.TEXT_LIMIT}"${due===undefined||!d.reason?.trim()||due?'':' readonly'}${due?' class="q-why-due"':''}>${esc(d.reason||'')}</textarea><label class="answer-option"><input type="checkbox" name="bp-unsure" ${d.unsure?'checked':''} ${off?'disabled':''}> I’m not sure yet</label></div>`;
const errorText=ui=>ui.error?`<p class="quick-error" role="alert">${esc(ui.error)}</p>`:'';
const action=(name,text,primary=true)=>`<button type="button" class="btn${primary?' primary':''}" data-bp="${name}">${esc(text)}</button>`;
const feedback=(good,title,html)=>`<div class="quick-feedback ${good?'good':'miss'}" tabindex="-1" data-bp-feedback><strong>${esc(title)}.</strong> ${html}</div>`;

function history(record,part){
 const done=record[part].filter(r=>part==='books'?B.progress(r).done:r.answers.length===itemsOf(part,r).length);
 if(!done.length)return'';
 const rows=done.slice(-6).reverse().map(r=>{if(part!=='books')return{label:day(r.startedAt),note:setOf(r).shop.name,cells:[`${rightCount(part,r)} of ${r.answers.length}`]};const s=B.summary(r);return{label:day(r.startedAt),note:setOf(r).shop.name+' · '+label(B.LEVELS,r.level),cells:[`${s.first} of ${itemsOf(part,r).length}`,s.shown]};});
 return`<details class="books-details"><summary>Rounds you have finished</summary>${T.books('Your last rounds',part==='books'?['Date','Right the first time','Shown']:['Date','Right'],rows,part==='books'?'three':'statement')}</details>`;
}

// The three statements that a month ends with.
const statements=(entries,when,sheet,flow=true)=>T.beside(T.incomeTable(entries,'Income statement, '+when)+(flow?T.cashTable(entries,'Cash flow statement, '+when):''),T.balanceTable(entries,sheet));
// Part 5: the two records of one month. d is there while the learner marks lines: each line then has a box of its own.
// open: the answer is on the screen, so the lines that are in one record only say so.
const cashRecord=(month,which,d,off,open)=>{
 const {start,end,lines}=month[which],alone=open?B.alone(month):[],edge=(label,note,amount,total)=>({label,note,cells:d?[amount,'']:[amount],total}),box=l=>({html:`<label class="books-mark"><input type="checkbox" name="bp-answer" value="${l.id}" aria-label="${esc(`${which==='shop'?'Only in the shop’s books':'Only on the bank statement'}: ${l.text}, ${l.date}`)}"${B.marked(d.answer).includes(l.id)?' checked':''}${off?' disabled':''}></label>`});
 return T.books(which==='shop'?`The shop’s books: Cash, ${month.month}`:`The bank statement, ${month.month}`,['Line','Dollars',...(d?['Only here?']:[])],[edge('Beginning',month.start,start),...lines.map(l=>({label:l.text,note:l.date+(alone.includes(l.id)?' · only here':''),cells:d?[l.amount,box(l)]:[l.amount]})),edge('End',month.end,end,true)],d?'three':'statement');
};
const cashRecords=(month,...more)=>T.beside(cashRecord(month,'shop',...more),cashRecord(month,'bank',...more));
// Part 6: the accounts of the month after the first steps of its closing. d is there while the learner marks accounts. An
// account that a closing entry has emptied stays in the list, at zero. open: the answer is on the screen.
const CLOSED=['before the closing','after the revenue is closed','after the revenue and the expenses are closed','after the closing'];
const accountList=(set,steps,d,off,open)=>{
 const c=B.closing(set.set),rows=A.trialBalance([...c.books,...c.steps.slice(0,steps)]),side=Object.fromEntries(A.trialBalance(c.books).rows.map(r=>[r.account,r.side])),box=id=>({html:`<label class="books-mark"><input type="checkbox" name="bp-answer" value="${id}" aria-label="${esc(`Starts ${set.next} at zero: ${ACCOUNTS[id].name}`)}"${B.marked(d.answer).includes(id)?' checked':''}${off?' disabled':''}></label>`});
 return T.books(`All accounts on ${set.ends}, ${CLOSED[steps]}`,['Account','Debit (left)','Credit (right)',...(d?['Zero?']:[])],[...c.accounts.map(id=>{const row=rows.rows.find(r=>r.account===id)||{side:side[id],amount:0},cells=row.side==='debit'?[row.amount,'']:['',row.amount];return{label:ACCOUNTS[id].name,note:row.amount?open&&c.starts.includes(id)?'starts again':'':'closed',cells:d?[...cells,box(id)]:cells};}),...(d?[]:[{label:'Total',cells:[rows.debit,rows.credit],total:true}])],d?'four':'three');
};
// The Owner's Capital account with its three closing entries. Its new amount is what the question asks for.
const capitalAccount=set=>{
 const c=B.closing(set.set),row=(label,l)=>({label,cells:l.side==='debit'?[l.amount,'']:['',l.amount]}),own=e=>e.lines.find(l=>l.account==='capital');
 return T.books(`Owner’s Capital on ${set.ends}`,['Line','Debit (left)','Credit (right)'],[row('Before the closing',A.trialBalance(c.books).rows.find(r=>r.account==='capital')),...['Revenue closed','Expenses closed','Withdrawals closed'].map((label,k)=>row(label,own(c.steps[k])))],'three');
};
// What stands below a question of part 6: the accounts as they are at that point, or the one account that it is about.
// After the closing only permanent accounts are left, so this list is a check of its own.
const trialAfter=(entries,set)=>{const t=A.trialBalance(entries);return T.books(`Trial balance on ${set.ends}, after the closing`,['Account','Debit (left)','Credit (right)'],[...t.rows.map(r=>({label:ACCOUNTS[r.account].name,cells:r.side==='debit'?[r.amount,'']:['',r.amount]})),{label:'Total',cells:[t.debit,t.credit],total:true}],'three');};
const closeBelow=(set,item)=>item.starts||item.order?'':item.turned||item.leftOut?`<h3 class="books-heading">The helper’s trial balance</h3>${trialAfter(B.helped(item),set)}`:item.capital?`<h3 class="books-heading">Owner’s Capital</h3>${capitalAccount(set)}`:`<h3 class="books-heading">${item.later?`The accounts after the closing of ${esc(set.month)}`:'The accounts now'}</h3>${accountList(set,item.close?['revenue','expenses','withdrawals'].indexOf(item.close):3)}`;
// An entry that the learner writes, in parts 6 and 7: an account on each side and one amount.
const entryFields=(a,item,off)=>`<div class="books-lines">${[['debit','Debit (left)'],['credit','Credit (right)']].map(([k,l])=>`<fieldset class="books-line"><legend>${l}</legend><label>Account<select name="bp-${k}" ${off?'disabled':''}>${choose(B.offered(item),a[k],'Choose an account')}</select></label></fieldset>`).join('')}</div><label class="quick-answer">${item.close==='expenses'?'Total amount ($)':'Amount ($)'}<input type="text" inputmode="decimal" autocomplete="off" maxlength="40" name="bp-amount" value="${esc(a.amount??'')}" ${off?'disabled':''}></label>`;
// Part 7: the list of bills, and the two accounts that the entries so far have changed. They are shown without a balance: what
// is left in them is what some of the questions are about.
const billList=({day,bills})=>T.books(`Bills that are not paid yet, ${day}`,['Customer, and day of the repair','Dollars'],[...bills.map(([label,note,amount])=>({label,note,cells:[amount]})),{label:'All bills',cells:[bills.reduce((n,b)=>n+b[2],0)],total:true}],'statement');
const unpaidAccount=({day,bills,entries},id,seen)=>{
 const side=(l,amount)=>l==='debit'?[amount,'']:['',amount],first=id==='receivable'?[{label:'Bills that are not paid yet',note:day,cells:side('debit',bills.reduce((n,b)=>n+b[2],0))}]:[];
 return T.books(ACCOUNTS[id].name,['Line','Debit (left)','Credit (right)'],[...first,...entries.slice(0,seen).flatMap(([note,label,x])=>x.lines.filter(l=>l.account===id).map(l=>({label,note,cells:side(l.side,l.amount)})))],'three');
};
const BELOW={bills:'The bills are',accounts:'The two accounts are',allowance:'The allowance account is',helper:'The helper’s entry is'};
function owedBelow(set,item){
 const u=set.unpaid,part=(title,html)=>`<h3 class="books-heading">${title}</h3>${html}`;
 if(item.below==='bills')return part('The bills',billList(u));
 if(item.below==='accounts')return part('The two accounts so far',T.beside(unpaidAccount(u,'receivable',item.seen),unpaidAccount(u,'allowance',item.seen)));
 const allowance=item.seen?part(item.helper?'The allowance before this entry':'The allowance so far',unpaidAccount(u,'allowance',item.seen)):'';
 return item.below==='helper'?part('The helper’s entry',T.journal('What the helper wrote, in dollars',item.helper[1]))+allowance:item.below?allowance:'';
}
const INTRO={
 sort:()=>'Twelve things in and around the shop. For each one, ask two questions. Is it the shop’s own, and still useful to it? Does the shop still have to pay or do something for someone? If both answers are no, it is neither one.',
 mistakes:set=>`Ten entries from the shop’s ${set.next} books, already written by someone else. Some are right. Look at each one on its own, as if everything else in the books were right. Say what is wrong, if anything, and what it does to ${set.next}’s net income.`,
 read:set=>`The books of ${set.shop.name} for ${set.month} are finished, and its three statements are ready. Nine questions ask what a reader can learn from them, and what they leave out. Lesson 6 explains the ideas.`,
 cash:set=>`${set.shop.name} keeps all of its cash in one bank account. At the end of ${set.cash[0].marks.month} it compares its own books with the bank statement. Nine questions go through this comparison step by step. Lesson 7 explains the ideas.`,
 close:set=>`${set.month} is over at ${set.shop.name}, the shop of ${set.shop.owner}, and its three statements are ready. Now you close the books, so that ${set.next} can begin. Nine questions take you through it. Lesson 5 explains the ideas. As in that lesson, each closing entry goes straight to Owner’s Capital.`,
 owed:set=>`Many customers of ${set.shop.name} pay later, and some of them never pay. Nine questions follow these bills from ${set.unpaid.day} until ${set.unpaid.until}: an estimate, a write-off, a new estimate, and a customer who pays after all. Lesson 8 explains the ideas.`
};
// Parts 1 and 3 to 7: one question at a time. The first Check saves the answer and asks for a reason if none is written; the
// second goes on. The answer opens as soon as the learner asks for it.
function quiz(record,ui,part){
 const run=last(record)(part),items=itemsOf(part,run),answered=ui.at!==undefined,open=run&&(run.answers.length<items.length||answered),set=run?setOf(run):upNext(record,part);
 if(!open){
  let result='';
  if(run){const n=rightCount(part,run),again=run.answers.map((a,i)=>({a,i})).filter(({a,i})=>!RIGHT[part](a,items[i])),next=upNext(record,part);
   result=`<div class="quick-result" tabindex="-1" data-bp-feedback><p><strong>${n} of ${items.length} right.</strong> ${again.length?'Read these again, then try another round:':part==='sort'?'You can go on to part 2.':'There is nothing to read again.'}</p>${again.length?`<ul class="books-again">${again.map(({i})=>`<li><strong>${esc(items[i].text)}</strong> ${esc(answerText(part,items[i]))} ${esc(items[i].why)}</li>`).join('')}</ul>`:''}<p>${next.fresh?`The next round has new questions, about another shop: ${esc(next.shop.name)}.`:`The next round goes back to the questions about ${esc(next.shop.name)}.`}</p></div>`;}
  const next=part==='sort'&&run?action('go-books','Go to part 2: keep the books',false):part==='read'&&run?action('go-cash','Go to part 5: check cash with the bank',false):part==='cash'&&run?action('go-close','Go to part 6: close the month',false):part==='close'&&run?action('go-owed','Go to part 7: plan for unpaid bills',false):'';
  const ahead=['read','close'].includes(part)&&!run&&!record.books.some(r=>r.set===set.set&&B.progress(r).done)?`<p>${part==='read'?'These are the statements that part 2 ends with. If you want to work them out yourself first, begin with part 2.':'These are the books that you can keep yourself in part 2. If you want to do that first, begin with part 2.'}</p>`:'';
  return`<p class="muted">${esc(INTRO[part](set))}</p>${ahead}${result}<div class="actions">${action('start-'+part,run?'Start another round':'Start')}${next}</div>${run?trail(items.length,items.length,-1):''}${part==='close'&&run?`<h3 class="books-heading">The books when ${esc(set.next)} begins</h3><p>Only permanent accounts are left in this list. If a temporary one were still in it, something would have gone wrong in the closing.</p><p>At work, “month-end close” often means all the jobs at the end of a month: checking the records, writing the adjusting entries and making the reports. This part was about the closing entries.</p>${trialAfter([...B.closing(set.set).books,...B.closing(set.set).steps],set)}`:''}${history(record,part)}`;
 }
 const i=answered?ui.at:run.answers.length,item=items[i],d=answered?run.answers[i]:ui.draft||{},off=answered,shown=answered&&(!!ui.shown||!!d.shownAt);
 const asks=ASKS.includes(part),question=asks?readQuestion(d,item,off,shown,set):part==='sort'?radios('bp-choice','For the shop, this is…',B.KINDS,d.choice,off):`${T.journal('What was written, in dollars',item.is)}${radios('bp-what','What is wrong?',B.FAULTS,d.what,off)}${radios('bp-income','With this entry as it is written, and everything else right, '+set.next+'’s net income is…',B.INCOME,d.income,off)}`;
 let check='';
 if(answered){const ok=RIGHT[part](d,item);const flow={next:i+1<items.length?'for the next one':'to see how it went',nextLabel:i+1<items.length?'Next →':'See how it went →',reason:!!d.reason.trim(),shown};
  flow.answer=shown?F.answer({result:ok?'correct':'revisit',title:ok?'Right.':part==='mistakes'&&d.what===item.what?'You found what is wrong. Look again at net income.':'Not yet.',body:`${asks&&B.readSlip(item,d.answer)?`<p>${esc(B.readSlip(item,d.answer))}</p>`:''}<p>${esc(answerText(part,item))} ${esc(item.why)}</p>${part==='mistakes'?corrected(item):item.close?T.journal('The closing entry, in dollars',B.closingEntry(item)):item.post!==undefined?T.journal('The entry, in dollars',B.postedEntry(item)):item.helper?T.journal('What should have been written, in dollars',set.unpaid.entries[item.helper[0]][2]):''}`}):'';
  check=F.panel(flow)+`<div class="actions"><button type="button" class="btn primary" data-bp="next" data-q-check${shown?'':' aria-describedby="q-check-note"'}>${F.button(flow)}</button></div>`;}
 return`<form data-bp-form novalidate><p class="tiny">${i+1} of ${items.length}${item.date?' · '+esc(item.date):part==='read'?' · The three statements are below.':part==='cash'&&!item.marks?' · The two records are below.':part==='close'&&!item.starts&&!item.order?` · The ${item.capital?'account is':item.options&&(item.turned||item.leftOut)?'trial balance is':'accounts are'} below.`:part==='owed'&&item.below?` · ${BELOW[item.below]} below.`:''}</p><p class="quick-prompt" id="bp-prompt" tabindex="-1">${esc(item.text)}</p>${question}${reason(d,off,answered?!shown&&!d.reason.trim():undefined)}${answered?check:`${errorText(ui)}<div class="actions">${action('check','Check')}</div>`}</form>${trail(items.length,run.answers.length,i,run.answers.length>0)}${part==='read'?`<h3 class="books-heading">The three statements</h3>${statements(set.books.map(x=>x.entry),'for '+set.month,'Balance sheet, '+set.ends)}`:part==='cash'&&!item.marks?`<h3 class="books-heading">The two records</h3>${cashRecords(items[0].marks)}`:part==='close'?closeBelow(set,item):part==='owed'?owedBelow(set,item):''}`;
}
const readQuestion=(d,item,off,open,set)=>item.starts?accountList(set,0,d,off,open):B.offered(item)?entryFields(d.answer||{},item,off):item.marks?cashRecords(item.marks,d,off,open):item.options?radios('bp-answer','Choose one answer',item.options,d.answer,off):`<label class="quick-answer">${esc(item.ask)}<input type="text" inputmode="decimal" autocomplete="off" maxlength="40" name="bp-answer" value="${esc(d.answer??'')}" ${off?'disabled':''}></label>`;
function answerText(part,item){
 if(part==='sort')return({asset:'It is an asset.',liability:'It is a liability.',neither:'It is neither one.'})[item.answer];
 if(B.offered(item)){const {debit,credit,amount}=B.entryKey(item),said=(verb,id)=>`${verb} ${id==='expenses'?'the five expense accounts, each by its own amount':`${label(B.offered(item),id)} ${money(amount)}`}.`;return`${said('Debit',debit)} ${said('Credit',credit)}`;}
 if(ASKS.includes(part)){const said=item.options?`“${label(item.options,item.answer)}”`:item.shown;return`The answer is ${said}${/[.?]”$/.test(said)?'':'.'}`;}
 const off=Math.abs(B.incomeOff(item)),k=B.incomeAnswer(item);
 return`${label(B.FAULTS,item.what)}, and net income is ${k==='right'?'right':`${money(off)} too ${k==='high'?'high':'low'}`}.`;
}
const corrected=item=>item.right?`${T.journal('What should have been written',item.right)}<p class="tiny">${esc(T.effectText(T.effects([],item.is,item.right)))}</p>`:'';

// Part 2: the accounts, grouped as they stand in the books.
const GROUPS=[['Assets: what the shop has',['asset','contraAsset']],['Liabilities: what it owes',['liability']],['Owner’s equity',['equity','contraEquity']],['Revenue',['revenue']],['Expenses',['expense']]];
const inGroup=types=>A.IDS.filter(id=>types.includes(ACCOUNTS[id].type)&&!ACCOUNTS[id].lessonOnly);
const options=chosen=>`<option value="">Choose an account</option>`+GROUPS.map(([g,types])=>`<optgroup label="${esc(g)}">${inGroup(types).map(id=>`<option value="${id}" ${chosen===id?'selected':''}>${esc(ACCOUNTS[id].name)}</option>`).join('')}</optgroup>`).join('');
const choose=(list,chosen,empty)=>`<option value="">${esc(empty)}</option>`+list.map(([v,l])=>`<option value="${v}" ${chosen===v?'selected':''}>${esc(l)}</option>`).join('');
const gloss=id=>Object.hasOwn(ACCOUNTS,id||'')?`Holds ${ACCOUNTS[id].plain}.`:'';
function lineFields(n,l,level,bad){
 return`<fieldset class="books-line${bad?' look-again':''}"><legend>${n?'Second account':'First account'}${bad?' · look again':''}</legend><label>Account<select name="bp-account-${n}" data-bp-account="${n}" aria-describedby="bp-gloss-${n}">${options(l.account)}</select></label><label>Up or down?<select name="bp-direction-${n}">${choose([['up','It goes up'],['down','It goes down']],l.direction,'Choose')}</select></label>${level==='sides'?`<label>Which side?<select name="bp-side-${n}">${choose([['debit','Debit (left)'],['credit','Credit (right)']],l.side,'Choose')}</select></label>`:''}<p class="tiny" id="bp-gloss-${n}">${esc(gloss(l.account))}</p></fieldset>`;
}
const glossary=()=>`<details class="books-details"><summary>What each account holds</summary><dl class="books-glossary">${GROUPS.map(([g,types])=>`<div><dt>${esc(g)}</dt>${inGroup(types).map(id=>`<dd><strong>${esc(ACCOUNTS[id].name)}</strong>: ${esc(ACCOUNTS[id].plain)}</dd>`).join('')}</div>`).join('')}</dl></details>`;
const entryText=item=>item.entry.lines.map(l=>`${ACCOUNTS[l.account].name} ${A.directionFor(l.account,l.side)}`).join(', ');
function posted(item,level){return level==='sides'?T.journal('The entry, in dollars',item.entry):`<p><strong>${esc(entryText(item))}</strong>, by ${esc(money(B.amountOf(item)))} each.</p>`;}
function soFar(entries,done,set){
 if(!entries.length)return'<p class="tiny">Nothing is posted yet. The books start empty.</p>';
 const t=A.totals(entries),tb=A.trialBalance(entries),flow=entries.some(e=>e.cash);
 const accounts=T.books('Balance of each account, in dollars',['Account','Debit (left)','Credit (right)'],[...tb.rows.map(r=>({label:ACCOUNTS[r.account].name,cells:r.side==='debit'?[r.amount,'']:['',r.amount]})),{label:'Total',cells:[tb.debit,tb.credit],total:true}],'three');
 const when=done?'for '+set.month:`for ${set.month} so far`,sheet=done?'Balance sheet, '+set.ends:'Balance sheet so far';
 return`<div class="books-so-far"><p class="books-equation"><span>Assets <strong>${money(t.assets)}</strong></span> = <span>liabilities <strong>${money(t.liabilities)}</strong></span> + <span>owner’s equity <strong>${money(t.equity)}</strong></span></p><details class="books-details" data-bp-open="accounts"><summary>All accounts</summary>${accounts}</details><details class="books-details" data-bp-open="statements" ${done?'open':''}><summary>The three statements</summary>${statements(entries,when,sheet,flow)}</details></div>`;
}
const KINDS_SAID={account:'the wrong account',period:'the wrong time',direction:'up or down',side:'debit or credit',amount:'the amount'};
// The three examples before part 2 (review/accounting-worked-examples-20261230.md). eg: {level, at, done:[…], miss:[…],
// draft:[…], back}. done holds 'read', 'right' or 'shown'; back is the event that is waiting, if the books are open.
const NAMES=['worked out for you','you fill in the second account','your turn'];
const MOVED={up:'goes up',down:'goes down',same:'stays the same'};
const lineOf=(item,n,level)=>{const {account,side}=item.entry.lines[n];return{account,direction:A.directionFor(account,side),...(level==='sides'?{side}:{})};};
function example(eg,ui){
 const {level,at}=eg,item=B.EXAMPLES[at],{said}=item,done=eg.done[at],miss=eg.miss[at],d=eg.draft[at]||{},sides=level==='sides',[a,b]=[0,1].map(n=>lineOf(item,n,level)),name=l=>ACCOUNTS[l.account].name,amount=money(B.amountOf(item));
 const step=(ask,say,because)=>`<li><span>${esc(ask)}</span> <strong>${esc(say)}</strong> ${esc(because)}</li>`,equity=said&&step('What happens to owner’s equity?',`It ${MOVED[B.equityMove(item)]}.`,said.equity);
 let body;
 if(!at)body=`<ol class="books-steps">${equity}${step('Which two accounts change?',`${name(a)} and ${name(b)}.`,said.account)}${step('Does each one go up or down?',`${name(a)} ${MOVED[a.direction]}, and ${name(b)} ${MOVED[b.direction]}.`,said.direction)}${sides?step('Which side is that?',`${name(a)}: ${a.side}. ${name(b)}: ${b.side}.`,said.side):''}${step('By how much?',`Both by ${amount}.`,said.amount)}</ol>${posted(item,level)}`;
 else{
  const steps=item.given?`<ol class="books-steps">${equity}${step('What is the first account?',`${name(a)} ${MOVED[a.direction]}${sides?', with a '+a.side:''}.`,said.account+(sides?' '+said.side:''))}</ol>`:'',predicted=!item.given&&d.equity;
  if(done)body=steps+feedback(done==='right',done==='right'?'Right':'Here is the entry',`${posted(item,level)}<p>${esc(item.why)}${sides?' '+esc([a,b].slice(item.given).map(l=>B.KIND_RULE[ACCOUNTS[l.account].type]).join(' ')):''}</p>${predicted?`<p>You predicted that owner’s equity ${MOVED[d.equity]}. ${d.equity===B.equityMove(item)?'That is right.':`It ${MOVED[B.equityMove(item)]}.`}</p>`:''}`);
  else body=`${steps}${item.given?`<p>${esc(said.ask)}</p>`:miss?`<p class="books-predicted">Your prediction: owner’s equity ${MOVED[d.equity]}.</p>`:radios('bp-equity',ASK_EQUITY,EQUITY,d.equity,false)}<div class="books-lines">${[0,1].slice(item.given).map(n=>lineFields(n,d.lines?.[n]||{},level,miss?.line===n)).join('')}</div><p class="books-amount">The amount is <strong>${esc(amount)}</strong> for each account.${item.given?'':' You can name the two accounts in either order.'}</p>${miss?feedback(false,B.KIND_TITLE[miss.kind],esc(miss.message)+' '+F.link()):''}${errorText(ui)}<div class="actions">${action('check','Check')}</div>`;
 }
 const last=at===B.EXAMPLES.length-1,back=eg.back!==undefined;
 const on=!at||done?(last?`<p>In the books, every event asks these same questions in this order. The first answer helps you find the accounts:</p><ul class="books-steps"><li>If owner’s equity <strong>stays the same</strong>, both accounts are things that the shop has or owes.</li><li>If it <strong>goes up</strong>, one account says why: a revenue account if the shop earned something, or Owner’s Capital if the owner put something in.</li><li>If it <strong>goes down</strong>, one account says why: an expense account for what the month’s work cost, such as rent or wages, or Owner’s Withdrawals if the owner took something out. That account goes up, although owner’s equity goes down.</li></ul><p>For some events at the end of the month you also work out the amount.</p><div class="actions">${back?action('leave-examples',`Back to event ${eg.back+1} →`):action('start-books','Open the books →')}</div>`:`<div class="actions">${action('next','Next example →')}</div>`):'';
 return`<p class="muted">Three events from a small watch repair shop. This is only to see how it is done: nothing here is saved or counted.</p><form data-bp-form novalidate><p class="tiny">Example ${at+1} of ${B.EXAMPLES.length} · ${NAMES[at]}</p><p class="quick-prompt" id="bp-prompt" tabindex="-1">${esc(item.text)}</p>${body}${on}</form>${F.trail({at,items:B.EXAMPLES.map((_,k)=>({done:!!eg.done[k],open:k<2||!!eg.done[k-1]})),what:'Example',name:'The three examples',back:at>0&&'← Previous example',over:eg.done.length>0&&F.OVER})}${at?glossary():''}${last&&done?'':`<div class="actions">${action('leave-examples',back?`Back to event ${eg.back+1}`:'Leave the examples',false)}</div>`}`;
}
function booksResult(run){
 const set=setOf(run),entries=set.books.map(x=>x.entry),s=B.summary(run),i=A.incomeStatement(entries),c=A.cashFlow(entries),missed=Object.entries(s.kinds).filter(([,n])=>n).sort((a,b)=>b[1]-a[1]);
 return`<div class="quick-result" tabindex="-1" data-bp-feedback><p><strong>The books for ${set.month} are finished.</strong> ${s.first} of ${entries.length} entries were right the first time${s.shown?`, and ${s.shown} ${s.shown===1?'was':'were'} shown`:''}. ${s.asked?`You predicted the change in owner’s equity correctly for ${s.equity} of ${s.asked}.`:''}</p>${missed.length?`<p>Where the checks stopped you: ${missed.map(([k,n])=>`${KINDS_SAID[k]} (${n})`).join(', ')}.</p>`:''}<p>Look at the statements below. The shop made ${money(i.netIncome)} in ${set.month}, ${c.operating<0?`but its everyday work used up ${money(-c.operating)} of cash`:`and its everyday work brought in ${money(c.operating)} of cash`}. Can you find where the difference comes from?</p><p>Part 4 asks what a reader can learn from the statements. In part 6 you close these books, so that ${set.next} can begin. Lesson 5 explains how.</p></div>`;
}
function keep(record,ui){
 if(ui.eg)return example(ui.eg,ui);
 const run=last(record)('books'),set=setOf(run),entries=set.books,next=upNext(record,'books'),p=run&&B.progress(run),answered=ui.at!==undefined,open=run&&(!p.done||answered);
 const intro=`<p class="muted">${esc(set.shop.name)} opens on ${set.opens}. Record its first month, one event at a time. Its owner is ${esc(set.shop.owner)}, and the shop’s books are separate from ${esc(set.shop.owner)}’s own money. After a mistake, the check tells you which part to look at again: the account, the time, up or down, debit or credit, or the amount.</p>`;
 if(!open)return`${intro}${run?booksResult(run)+soFar(p.posted,true,set)+`<p>${next.fresh?`Next come the books of another shop, with new events: ${esc(next.shop.name)}.`:`Next come the books of ${esc(next.shop.name)} once more.`}</p>`:''}${radios('bp-level','What do you want to practice?',B.LEVELS.map(([k,l,n])=>[k,`${l}. ${n}`]),ui.level||'effects')}${run?'':'<p>Is this new to you? Look at three short examples first. The first one is worked out for you, in the second you fill in one account, and the third is yours.</p>'}<div class="actions">${run?action('start-books','Open the next books')+action('go-read','Go to part 4: read the statements',false)+action('go-close','Go to part 6: close the month',false)+action('examples','See the three examples',false):action('examples','See three examples first')+action('start-books','Open the books',false)}</div>${run?trail(entries.length,p.at,-1):''}${history(record,'books')}`;
 const i=answered?ui.at:p.at,item=entries[i],tries=answered?[]:p.current,first=p.results.find(r=>r.index===i&&r.type==='try'),miss=tries.at(-1);
 const d=ui.draft||miss||{lines:[{},{}]},equity=first?first.equity:d.equity;
 let body;
 if(answered){
  const tries=p.results.filter(r=>r.index===i),shown=tries.at(-1).type==='show',stops=[...new Set(tries.filter(r=>r.result&&!r.result.ok).map(r=>KINDS_SAID[r.result.kind]))],move=B.equityMove(item),said=first&&first.equity;
  const predicted=said?`<p>You predicted that owner’s equity ${({up:'goes up',down:'goes down',same:'stays the same'})[said]}. ${said===move?'That is right.':`It ${({up:'goes up',down:'goes down',same:'stays the same'})[move]}.`}</p>`:'';
  body=feedback(!shown,shown?'Here is the entry':'Posted',`${posted(item,run.level)}<p>${esc(item.why)}</p>${predicted}${stops.length?`<p>Before that, the check stopped you at ${esc(stops.join(', then '))}.</p>`:''}`)+`<div class="actions">${action('next',i+1===entries.length?'See the finished books →':'Next event →')}</div>`;
 }else{
  const wrong=miss&&!ui.draft?feedback(false,B.KIND_TITLE[miss.result.kind],esc(miss.result.message)):'';
  const ask=item.ask?`<label class="quick-answer">Amount ($)<input type="text" inputmode="decimal" autocomplete="off" name="bp-amount" value="${esc(d.amountText??d.amount??'')}"></label>`:`<p class="books-amount">Amount: <strong>${esc(money(B.amountOf(item)))}</strong></p>`;
  body=`${first?`<p class="books-predicted">Your prediction: owner’s equity ${({up:'goes up',down:'goes down',same:'stays the same'})[equity]}.</p>`:radios('bp-equity',ASK_EQUITY,EQUITY,equity,false)}<div class="books-lines">${[0,1].map(n=>lineFields(n,d.lines[n]||{},run.level,miss&&!ui.draft&&miss.result.line===n)).join('')}</div>${ask}${wrong}${errorText(ui)}<div class="actions">${action('check','Check and post')}${tries.length>=SHOW_AFTER?action('show','Show me this entry',false):''}</div>`;
 }
 return`${intro}<form data-bp-form novalidate><p class="tiny">Event ${i+1} of ${entries.length} · ${esc(item.date)}</p><p class="quick-prompt" id="bp-prompt" tabindex="-1">${esc(item.text)}</p>${body}</form>${trail(entries.length,p.at,i,run.actions.length>0)}${glossary()}<div class="actions">${action('examples','See the three examples',false)}</div><h3 class="books-heading">The books so far</h3>${soFar(p.posted,p.done,set)}`;
}
function view(record,ui={}){
 const part=ui.part||'sort',now=last(record)(part),state=k=>{const r=last(record)(k);if(!r)return'';const n=k==='books'?B.progress(r).at:r.answers.length,all=itemsOf(k,r).length;return n<all?` · ${n} of ${all}`:' · done';};
 const warn=ui.saving==='conflict'?'This practice was changed in another tab. What you do here now is not saved. Reload the page to continue from the saved version.':ui.saving==='unreadable'?'The saved record of this practice could not be read, so it was left as it is. What you do on this visit is not saved.':ui.saving==='off'?'This browser cannot save the practice, so it lasts until you leave the page.':'';
 return`<p class="eyebrow">PRACTICE</p><h2 id="books-practice-title">Keep a shop’s books</h2><p class="muted">${esc((now?setOf(now):upNext(record,part)).shop.name)} is an invented shop. Part 1 goes with lesson 1. Part 2 follows one month of the shop, and part 3 looks for mistakes in the next one. Part 4 reads the statements that part 2 ends with. Part 5 goes with lesson 7: it compares the shop’s cash with its bank. Part 6 goes with lesson 5: it closes the month that you kept in part 2. Part 7 goes with lesson 8: it follows bills that customers have not paid.</p><div class="books-parts" role="group" aria-label="Parts of the practice">${PARTS.map(([k,l])=>`<button type="button" class="btn${k===part?' primary':''}" data-bp-part="${k}" aria-pressed="${k===part}">${esc(l)}${esc(state(k))}</button>`).join('')}</div>${warn?`<p class="quick-error" role="alert">${esc(warn)}</p>`:''}<div class="books-part">${part==='books'?keep(record,ui):quiz(record,ui,part)}</div>`;
}
function mount(host,storage=root.QuidenceStorage||root.localStorage,now=()=>Date.now()){
 // eg: the three examples, which last for this visit and are kept apart from the saved record.
 let record=B.fresh(),raw=null,ui={part:'sort'},held={},eg=null;
 try{raw=storage.getItem(B.SCHEMA);if(raw!==null){const v=B.hydrate(raw);if(v)record=v;else ui.saving='unreadable';}}catch{ui.saving='off';}
 // Never writes over a record that this tab did not read: another tab may have added work to it.
 const persist=()=>{if(ui.saving)return;try{if(storage.getItem(B.SCHEMA)!==raw){ui.saving='conflict';return;}const text=JSON.stringify(record);storage.setItem(B.SCHEMA,text);raw=text;}catch{ui.saving='off';}};
 const stamp=()=>new Date(now()).toISOString(),run=()=>record[ui.part].at(-1);
 const reset=extra=>{ui={part:ui.part,level:ui.level,saving:ui.saving,...extra};};
 const render=focus=>{const open=[...host.querySelectorAll('[data-bp-open]')].filter(x=>x.open).map(x=>x.dataset.bpOpen);host.innerHTML=view(record,ui);for(const k of open){const x=host.querySelector(`[data-bp-open="${k}"]`);if(x)x.open=true;}const el=focus&&host.querySelector(focus);if(el)el.focus();};
 const val=name=>{const f=host.querySelector('[data-bp-form]')||host;const el=f.querySelector(`input[name="${name}"]:checked`);return el?el.value:'';};
 const field=name=>host.querySelector(`[name="${name}"]`);
 // What is filled in on the open question, so that it waits there while an earlier one is read again.
 const lineAt=n=>({account:field('bp-account-'+n).value,direction:field('bp-direction-'+n).value,...(field('bp-side-'+n)?{side:field('bp-side-'+n).value}:{})});
 const chosen=()=>ui.part==='books'?{equity:val('bp-equity'),lines:[0,1].map(lineAt),amountText:field('bp-amount')?.value||''}:{reason:(field('bp-reason').value||'').slice(0,B.TEXT_LIMIT),unsure:!!field('bp-unsure').checked,...(ASKS.includes(ui.part)?{answer:B.offered(items()[count()])?{debit:field('bp-debit').value,credit:field('bp-credit').value,amount:field('bp-amount').value.trim()}:items()[count()].marks||items()[count()].starts?[...host.querySelectorAll('input[name="bp-answer"]')].filter(x=>x.checked).map(x=>x.value).join(' '):items()[count()].options?val('bp-answer'):field('bp-answer').value.trim()}:ui.part==='sort'?{choice:val('bp-choice')}:{what:val('bp-what'),income:val('bp-income')})};
 const count=()=>ui.part==='books'?B.progress(run()).at:run().answers.length,items=()=>itemsOf(ui.part,run()),size=()=>items().length;
 const hold=()=>{if(ui.eg)holdExample();else if(host.querySelector('[data-bp-form]')&&ui.at===undefined)held[ui.part]=chosen();};
 const fail=(draft,error,focus)=>{ui.draft=draft;ui.error=error;render(focus);};
 // The first thing that is not filled in on the two lines of an entry: what to say, and where.
 const gap=lines=>{for(const n of[0,1])for(const [k,what]of[['account','an account'],['direction','up or down'],['side','debit or credit']])if(k in lines[n]&&!lines[n][k])return[`Choose ${what} for the ${n?'second':'first'} account.`,`[name="bp-${k}-${n}"]`];return null;};
 // The examples: what is filled in, moving between them, and the check.
 const filled=()=>{const {given}=B.EXAMPLES[eg.at];return{equity:val('bp-equity')||eg.draft[eg.at]?.equity||'',lines:[0,1].map(n=>n<given?lineOf(B.EXAMPLES[eg.at],n,eg.level):lineAt(n))};};
 const holdExample=()=>{if(field('bp-account-1'))eg.draft[eg.at]=filled();};
 const openExample=(k=eg.at)=>{if(k<0||k>=B.EXAMPLES.length||k&&!eg.done[k-1]&&k!==1)return;if(k&&!eg.done[0])eg.done[0]='read';eg.at=k;reset({eg});render('#bp-prompt');};
 function openExamples(){
  const r=record.books.at(-1),p=r&&B.progress(r),open=p&&(!p.done||ui.at!==undefined),level=open?r.level:val('bp-level')||ui.level||'effects';hold();
  if(eg?.level!==level)eg={level,at:0,done:[],miss:[],draft:[]};
  if(open)eg.back=ui.at??p.at;else delete eg.back;ui.level=level;openExample();
 }
 function checkExample(){
  const d=filled(),item=B.EXAMPLES[eg.at],lack=!item.given&&!d.equity?['Predict what happens to owner’s equity first.','input[name="bp-equity"]']:gap(d.lines);eg.draft[eg.at]=d;
  if(lack){ui.error=lack[0];return render(lack[1]);}
  const result=B.diagnose(item,{lines:d.lines},eg.level);if(result.ok)eg.done[eg.at]='right';else eg.miss[eg.at]=result;reset({eg});render('[data-bp-feedback]');
 }
 function checkQuiz(){
  const part=ui.part,d=chosen();
  if(part==='sort'&&!d.choice)return fail(d,'Choose one answer.','input[name="bp-choice"]');
  if(part==='mistakes'&&!d.what)return fail(d,'Say what is wrong, or that nothing is.','input[name="bp-what"]');
  if(part==='mistakes'&&!d.income)return fail(d,'Say what the entry does to net income.','input[name="bp-income"]');
  if(ASKS.includes(part)){const item=items()[count()],a=d.answer;if(B.offered(item)&&!B.readable(item,a))return fail(d,...!a.debit?['Choose an account for the debit.','[name="bp-debit"]']:!a.credit?['Choose an account for the credit.','[name="bp-credit"]']:a.debit===a.credit?['An entry needs two different accounts.','[name="bp-credit"]']:['Enter the amount as a number, such as 250.','[name="bp-amount"]']);if(!B.readable(item,a))return fail(d,item.starts?'Mark the accounts that have to start at zero.':item.marks?'Mark the lines that are in only one of the two records.':item.options?'Choose one answer.':'Enter the answer as a number, such as 250 or 2.5.','input[name="bp-answer"]');}
  const r=run();r.answers.push({item:items()[r.answers.length].id,...d,at:stamp()});persist();delete held[part];reset({at:r.answers.length-1});render('[data-q-check]');
 }
 // A reason written after the first Check joins the answer it explains; a reason already saved is never changed.
 function addReason(){
  const a=ui.at!==undefined&&ui.part!=='books'&&run().answers[ui.at],text=a&&!a.reason.trim()?(field('bp-reason')?.value||'').slice(0,B.TEXT_LIMIT):'';
  if(text.trim()){a.reason=text;if(a.shownAt)a.reasonAfterAnswer=true;persist();}
 }
 function openAnswer(){
  if(ui.at===undefined||ui.part==='books')return;addReason();const a=run().answers[ui.at];if(!a.shownAt){a.shownAt=stamp();persist();}
  ui.shown=true;render();F.settle(host,true);
 }
 function checkEntry(){
  const r=run(),p=B.progress(r),item=items()[p.at],first=p.current.find(x=>x.type==='try');
  const {lines,amountText:text,equity:said}=chosen(),amount=item.ask?B.parseAmount(text):B.amountOf(item),equity=first?first.equity:said,d={equity,lines,amountText:text};
  if(!equity)return fail(d,'Predict what happens to owner’s equity first.','input[name="bp-equity"]');
  const lack=gap(lines);if(lack)return fail(d,...lack);
  if(amount===null)return fail(d,'Enter the amount as a number, such as 250.','[name="bp-amount"]');
  const entry={type:'try',entry:item.id,equity,lines,amount,at:stamp()};r.actions.push(entry);persist();delete held.books;
  reset(B.diagnose(item,entry,r.level).ok?{at:p.at}:{});render('[data-bp-feedback]');
 }
 // Opens a question of the round: an answered one with its answer, or the open one as it was left.
 function openQuestion(k){
  const n=count();if(k<0||k>n||k>=size())return;
  addReason();hold();reset(k<n?{at:k}:{draft:held[ui.part]});render('#bp-prompt');
 }
 const begin=()=>{const part=ui.part,set=B.nextFor(record,part);delete held[part];record[part].push(part==='books'?{set,level:ui.level,startedAt:stamp(),actions:[]}:{set,startedAt:stamp(),answers:[]});persist();reset();render('#bp-prompt');};
 host.addEventListener('click',ev=>{
  const move=ev.target.closest?.('[data-q-back],[data-q-go],[data-q-over]');
  if(move){ev.preventDefault();if(move.disabled)return;
   if(ui.eg){
    if(!move.hasAttribute('data-q-over')){hold();openExample(move.hasAttribute('data-q-back')?eg.at-1:Number(move.dataset.qGo));return;}
    F.startOver({title:'Clear the examples and start over?',clears:'You begin at the first example, with nothing filled in.',keeps:'The books that you keep for the shop are not changed.'},()=>{Object.assign(eg,{done:[],miss:[],draft:[]});openExample(0);});return;}
   if(!move.hasAttribute('data-q-over')){openQuestion(move.hasAttribute('data-q-back')?(ui.at??count())-1:Number(move.dataset.qGo));return;}
   const books=ui.part==='books',next=upNext(record,ui.part),shop=next.shop.name;if(books)ui.level=run().level;
   F.startOver({title:books?'Clear this month and start over?':'Clear this round and start over?',clears:books?`The books open empty, on ${next.opens}. ${next.fresh?`They are the books of another shop, ${shop}, with new events.`:`They are the books of ${shop}, which you have kept before.`}`:`You begin at the first question, with nothing filled in. ${next.fresh?`The questions are new ones, about another shop, ${shop}.`:`They are the questions about ${shop}, which you have had before.`}`,keeps:'What you have already answered stays in your saved record.'},begin);return;}
  if(ev.target.closest?.('[data-q-answer]')){ev.preventDefault();if(ui.eg){holdExample();eg.done[eg.at]='shown';reset({eg});render('[data-bp-feedback]');}else openAnswer();return;}
  const tab=ev.target.closest?.('[data-bp-part]');
  if(tab){addReason();hold();ui.part=tab.dataset.bpPart;reset({draft:held[tab.dataset.bpPart]});render(`[data-bp-part="${ui.part}"]`);return;}
  const act=ev.target.closest?.('[data-bp]')?.dataset.bp;if(!act)return;ev.preventDefault();
  if(['start-sort','start-mistakes',...ASKS.map(k=>'start-'+k)].includes(act))begin();
  if(act==='start-books'){ui.level=val('bp-level')||ui.level||'effects';begin();}
  if(act==='examples')openExamples();
  if(act==='leave-examples'){const back=eg.back;hold();if(back===undefined){reset();render('[data-bp="examples"]');}else openQuestion(back);}
  if(['go-books',...ASKS.map(k=>'go-'+k)].includes(act)){ui.part=act.slice(3);reset();render(`[data-bp-part="${ui.part}"]`);}
  if(act==='check'){if(ui.eg)checkExample();else if(ui.part==='books')checkEntry();else checkQuiz();}
  if(act==='show'){const r=run(),p=B.progress(r);r.actions.push({type:'show',entry:items()[p.at].id,at:stamp()});persist();delete held.books;reset({at:p.at});render('[data-bp-feedback]');}
  if(act==='next'){if(ui.eg){openExample(eg.at+1);return;}if(ui.at+1<size())openQuestion(ui.at+1);else{addReason();reset();render('[data-bp-feedback]');}}
 });
 host.addEventListener('submit',ev=>ev.preventDefault());
 host.addEventListener('change',ev=>{const n=ev.target.dataset?.bpAccount;if(n!==undefined){const p=host.querySelector('#bp-gloss-'+n);if(p)p.textContent=gloss(ev.target.value);}if(ev.target.name==='bp-level')ui.level=ev.target.value;});
 render();
 return{get record(){return record;},get ui(){return ui;},render};
}
const api={view,mount,PARTS};
if(node)module.exports=api;else{root.QuidenceBooksPractice=api;const start=()=>{const host=document.getElementById('books-practice');if(host)mount(host);};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();}
})(typeof window==='undefined'?globalThis:window);
