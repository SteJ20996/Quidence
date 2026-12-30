(function(root){
'use strict';
// The practice of the Financial Accounting course, without any page code: what is asked, what an answer is worth and
// which part of it to look at again. Three parts: tell assets from liabilities, keep one month of a shop's books, and
// find what is wrong with entries that are already written. Totals come from assets/accounting-core.js.
// A saved record holds only what the learner chose and wrote. Results are worked out again each time it is read, so a
// question, an answer or an order below never changes under a saved record: new questions get a set number of their own.
const A=typeof module==='object'&&module.exports?require('./accounting-core.js'):root.QuidenceAccountingCore;
const SCHEMA='quidence_accounting_books_v1',TEXT_LIMIT=1000;
const {ACCOUNTS,TYPES}=A,e=A.entry;

const SHOP={name:'Pebble Lane Bike Repair',owner:'Noor'};
// 1. Is it something the shop has, something it owes, or neither?
const KINDS=[['asset','An asset: it belongs to the shop, or the shop has a right to it'],['liability','A liability: the shop still has to pay it or do it'],['neither','Neither one']];
const SORT=[
 {id:'s1',text:'Cash in the shop’s drawer',answer:'asset',why:'The shop has it and can use it whenever it likes.'},
 {id:'s2',text:'A bank loan that the shop took out to buy tools',answer:'liability',why:'The shop has to pay the bank back.'},
 {id:'s3',text:'The tools that were bought with that loan',answer:'asset',why:'The shop has the tools and uses them. The tools and the loan are two separate things: selling the tools would not cancel the loan.'},
 {id:'s4',text:'A supplier’s bill, due next month, for inner tubes that have arrived',answer:'liability',why:'The shop already has the tubes and still has to pay for them. The bill is what it owes; the tubes themselves are an asset.'},
 {id:'s5',text:'A bill that the shop sent to a customer for a finished repair, not paid yet',answer:'asset',why:'A bill can be on either side, so ask who owes whom. Here the customer owes the shop. That is money the shop has a right to.'},
 {id:'s6',text:'A repair that a customer has already paid for and the shop has not done yet',answer:'liability',why:'The shop owes the customer the work. The money it received is an asset, but the promise that came with it is a liability.'},
 {id:'s7',text:'Next month’s rent, already paid',answer:'asset',why:'The shop has a right to use the space next month. Until that month passes, what it paid for is still ahead.'},
 {id:'s8',text:'Pay that the helper earned last week and has not received yet',answer:'liability',why:'The work is done, so the shop owes the pay, even though payday has not come.'},
 {id:'s9',text:'The shop’s delivery van, which costs $1,000 a year to run',answer:'asset',why:'The shop has the van and uses it. Costing money to run does not make something a liability. A liability is something you owe.'},
 {id:'s10',text:'Last month’s rent, already paid',answer:'neither',why:'That month is over. The shop has nothing left from it and owes nothing for it. It was an expense.'},
 {id:'s11',text:'The bicycle that Noor, the owner, rides at weekends and paid for personally',answer:'neither',why:'It belongs to Noor, not to the shop. The books of a business leave out what its owner has privately.'},
 {id:'s12',text:'A customer’s bicycle that is in the shop for a repair',answer:'neither',why:'The shop is looking after it, but it belongs to the customer. The shop cannot sell it or keep it.'}
];

// 2. One month of the shop's books. shown entries give the amount; the others ask the learner to work it out.
const PERIOD='period',ACCOUNT='account';
const ENTRIES=[
 {id:'b1',date:'March 1',text:'Noor opens the shop and puts $6,000 of personal savings into its new bank account.',entry:e('cash','capital',6000,'financing'),
  traps:{revenue:[ACCOUNT,'The shop did not earn this money by doing repairs. It came from the owner.'],note:[ACCOUNT,'Noor did not lend the money. The shop does not have to pay it back.']},
  why:'The shop now has $6,000 and owes nothing for it, so all of it is the owner’s part.'},
 {id:'b2',date:'March 1',text:'A bank lends the shop $3,000, to be paid back in two years.',entry:e('cash','note',3000,'financing'),
  traps:{revenue:[ACCOUNT,'Borrowed money is not earned. It has to be paid back.'],capital:[ACCOUNT,'This money came from a bank, not from the owner, and it has to be paid back.'],payable:[ACCOUNT,'Accounts Payable is for suppliers’ bills. A bank loan has an account of its own.']},
  why:'Cash and debt grow together. The owner’s part stays the same.'},
 {id:'b3',date:'March 1',text:'The shop buys a repair stand and tools for $2,400 in cash. They should last four years.',entry:e('equipment','cash',2400,'investing'),
  traps:{supplies:[ACCOUNT,'Supplies are used up within weeks or months. These tools will be in use for years.'],suppliesUsed:[ACCOUNT,'Nothing has been used up yet, and these are tools that last for years.'],depreciation:[PERIOD,'Their cost does become an expense, but bit by bit as time passes. Today the shop still has all of it.'],accumulated:[PERIOD,'That account collects the cost used up over time. On the first day nothing has been used up.']},
  why:'One asset is swapped for another. Buying the tools does not make the shop poorer on that day.'},
 {id:'b4',date:'March 1',text:'The shop pays $1,800 in cash for three months of rent: March, April and May.',entry:e('prepaidRent','cash',1800,'operating'),
  traps:{rent:[PERIOD,'It is March 1, and none of the three months has passed yet. What has the shop got for its money today?']},
  why:'On March 1 the shop has three months of space ahead of it. That is an asset, and it will turn into an expense month by month.'},
 {id:'b5',date:'March 3',text:'Inner tubes, cables and chain oil worth $500 arrive. The supplier’s bill is due in April.',entry:e('supplies','payable',500),
  traps:{cash:[PERIOD,'No cash has moved yet. The bill is due in April.'],suppliesUsed:[PERIOD,'The supplies have only just arrived. They become an expense when they are used.'],note:[ACCOUNT,'That account is for the bank loan. This is a supplier’s bill.'],equipment:[ACCOUNT,'Equipment lasts for years. Tubes and oil are used up.']},
  why:'The shop has more supplies and owes more. The owner’s part stays the same until the supplies are used.'},
 {id:'b6',date:'March 10',text:'The shop finishes repairs for several customers. They pay $900 in cash on the spot.',entry:e('cash','revenue',900,'operating'),
  traps:{receivable:[ACCOUNT,'Nobody owes the shop anything here. The customers have paid.'],unearned:[PERIOD,'The work is finished, so the shop has earned the money and owes nothing for it.'],capital:[ACCOUNT,'The owner did not put this money in. The shop earned it.']},
  why:'The work is done and paid for on the same day, so cash and revenue are recorded together.'},
 {id:'b7',date:'March 14',text:'The shop finishes repairs on a school’s bicycles and sends the school a bill for $1,200.',entry:e('receivable','revenue',1200),
  traps:{cash:[PERIOD,'No cash has arrived yet. What does the shop have in the meantime?'],unearned:[PERIOD,'The work is finished, so it is earned now, although the money comes later.'],payable:[ACCOUNT,'Payable means that the shop owes someone. Here the school owes the shop.']},
  why:'The work is done, so the revenue belongs to March. Until the school pays, the shop has a right to the money.'},
 {id:'b8',date:'March 18',text:'A cycling club pays $800 in cash for repairs that the shop will do in April.',entry:e('cash','unearned',800,'operating'),
  traps:{revenue:[PERIOD,'The money is here, but the work will be done in April. When does the shop earn it?'],receivable:[ACCOUNT,'The club owes the shop nothing: it has already paid. Who owes whom now?'],payable:[ACCOUNT,'The shop does owe something, but it is work, not a supplier’s bill. There is an account for that.']},
  why:'The shop has the cash and owes the club the work. In April, when the work is done, this becomes revenue.'},
 {id:'b9',date:'March 20',text:'The shop pays $300 in cash toward the supplier’s bill from March 3.',entry:e('payable','cash',300,'operating'),
  traps:{supplies:[PERIOD,'The supplies were recorded on March 3, when they arrived. What does this payment change?'],suppliesUsed:[PERIOD,'Paying a bill does not use anything up. The supplies were recorded on March 3.']},
  why:'The shop has less cash and owes less. The owner’s part stays the same.'},
 {id:'b10',date:'March 22',text:'The school pays $700 in cash toward its $1,200 bill.',entry:e('cash','receivable',700,'operating'),
  traps:{revenue:[PERIOD,'The revenue was recorded on March 14, when the work was done. Recording it again would count it twice.'],unearned:[PERIOD,'The work for the school is already done, so the shop owes the school nothing.']},
  why:'Part of what the school owed has turned into cash. Total assets and the owner’s part stay the same.'},
 {id:'b11',date:'March 26',text:'The shop pays its helper $600 in cash for work done from March 2 to March 25.',entry:e('wages','cash',600,'operating'),
  traps:{wagesPayable:[ACCOUNT,'That account is for pay that is still owed. This pay has been handed over.'],withdrawals:[ACCOUNT,'Withdrawals are for the owner’s personal use. This is pay for a helper’s work.']},
  why:'The helper’s work is used up as it is done, so its cost is an expense of March.'},
 {id:'b12',date:'March 28',text:'Noor takes $400 in cash out of the shop for personal use.',entry:e('withdrawals','cash',400,'financing'),
  traps:{wages:[ACCOUNT,'Noor is the owner, not an employee. Money for the owner’s personal use is not a cost of doing repairs.'],capital:[ACCOUNT,'Noor’s part of the shop does get smaller. These books collect what the owner takes out in an account of its own, so that it can be seen.']},
  why:'The owner’s part gets smaller, but this is not an expense, so it will not lower net income.'},
 {id:'b13',date:'March 31',text:'March is over, so one of the three months of rent paid on March 1 is used up.',entry:e('rent','prepaidRent',600),ask:true,
  traps:{cash:[PERIOD,'The cash was paid and recorded on March 1. Nothing is paid today.']},
  amountHint:'The $1,800 paid for three equal months. How much is one of them?',why:'1,800 ÷ 3 = 600. One month moves from the asset to an expense, and $1,200 is still prepaid for April and May.'},
 {id:'b14',date:'March 31',text:'The shop bought $500 of supplies this month. A count shows that $180 of them are left.',entry:e('suppliesUsed','supplies',320),ask:true,
  traps:{payable:[ACCOUNT,'What the shop owes the supplier does not change when supplies are used.'],cash:[PERIOD,'No cash moves when supplies are taken from the shelf.']},
  amountHint:'The $180 is what is left. The expense is what was used.',why:'500 − 180 = 320 of supplies were used, so they are an expense. The $180 on the shelf is still an asset.'},
 {id:'b15',date:'March 31',text:'The helper worked three more days this month and earned $50 a day. Payday is April 5.',entry:e('wages','wagesPayable',150),ask:true,
  traps:{cash:[PERIOD,'No cash moves until April 5. What does the shop have on March 31 because of this work?'],payable:[ACCOUNT,'That account is for suppliers’ bills. Pay that is owed has an account of its own.']},
  amountHint:'Three days at $50 a day.',why:'3 × 50 = 150. The work was done in March, so the expense belongs to March, although the cash leaves in April.'},
 {id:'b16',date:'March 31',text:'The equipment cost $2,400 and should last 48 months, with nothing left at the end and the same amount for each month. Record March’s part.',entry:e('depreciation','accumulated',50),ask:true,
  traps:{equipment:[ACCOUNT,'The equipment’s value in the books does go down. But these books keep the original $2,400 in view and collect the used-up part in an account beside it.'],cash:[PERIOD,'The cash was paid on March 1. Nothing is paid today.'],suppliesUsed:[ACCOUNT,'That account is for supplies. The used-up part of equipment has an expense account of its own.']},
  amountHint:'Spread $2,400 evenly over 48 months.',why:'2,400 ÷ 48 = 50 for each month. Accumulated Depreciation goes up and is taken away from Equipment on the balance sheet.'},
 {id:'b17',date:'March 31',text:'The bank charges 0.5% interest a month on the $3,000 loan. March’s interest will be paid in April.',entry:e('interest','interestPayable',15),ask:true,
  traps:{cash:[PERIOD,'No cash moves until April. What does the shop owe on March 31?'],note:[ACCOUNT,'The loan itself is still $3,000. Interest that is owed has an account of its own.']},
  amountHint:'0.5% of $3,000. One percent would be $30.',why:'0.5% of 3,000 is 15. The shop had the use of the money in March, so the cost belongs to March.'}
];
const LEVELS=[['effects','Accounts, and up or down','Read lesson 1 first. Lesson 4 helps with the last five events.'],['sides','Accounts, up or down, and debit or credit','Read lessons 1, 3 and 4 first.']];

// 3. Entries already written in the shop's April books. what says what is wrong; the effect on net income is computed.
const FAULTS=[['none','Nothing is wrong'],['account','One account is wrong'],['swapped','Debit and credit are swapped'],['amount','The amount is wrong']];
const INCOME=[['right','right'],['high','too high'],['low','too low']];
const MISTAKES=[
 {id:'m1',date:'April 5',text:'The shop pays its helper the $150 that was still owed for work in March.',is:e('wages','cash',150),right:e('wagesPayable','cash',150),what:'account',why:'The expense was recorded in March, when the work was done. The payment only settles what the shop owed. As written, the same work is an expense in March and again in April.'},
 {id:'m2',date:'April 8',text:'The shop does the repairs that the cycling club paid $800 for in March.',is:e('unearned','revenue',800),right:null,what:'none',why:'The work is done, so the shop no longer owes it and has earned the $800. No cash moves in April, because the club paid in March.'},
 {id:'m3',date:'April 10',text:'Supplies worth $350 arrive. The supplier’s bill is due in May.',is:e('payable','supplies',350),right:e('supplies','payable',350),what:'swapped',why:'Supplies are an asset and went up, so they are debited. Accounts Payable is a liability and went up, so it is credited.'},
 {id:'m4',date:'April 12',text:'The shop finishes repairs for $640, and the customers pay in cash.',is:e('cash','revenue',460),right:e('cash','revenue',640),what:'amount',why:'Two digits changed places: 460 instead of 640. The trial balance cannot show this, because both sides have the same wrong amount.'},
 {id:'m5',date:'April 15',text:'The school pays the last $500 of the bill that the shop sent it in March.',is:e('cash','revenue',500),right:e('cash','receivable',500),what:'account',why:'The revenue was recorded in March, when the work was done. The payment turns what the school owed into cash. As written, the same work is counted as revenue twice.'},
 {id:'m6',date:'April 18',text:'The shop buys a $900 machine for truing wheels and pays in cash. It should last for years.',is:e('suppliesUsed','cash',900),right:e('equipment','cash',900),what:'account',why:'On the day it is bought, the shop still has the whole machine. It is equipment, and its cost becomes an expense bit by bit over the years, starting with a small part for April.'},
 {id:'m7',date:'April 22',text:'Noor takes $300 in cash out of the shop for personal use.',is:e('withdrawals','cash',300),right:null,what:'none',why:'The owner’s part and cash both go down. It is not an expense, because it did not help the shop do repairs.'},
 {id:'m8',date:'April 24',text:'A hiking club pays $250 in cash for repairs that the shop will do in June.',is:e('cash','revenue',250),right:e('cash','unearned',250),what:'account',why:'The shop has the cash but owes the club the work until June. As written, June’s revenue is counted in April.'},
 {id:'m9',date:'April 30',text:'In March the shop paid $1,800 for three months of rent. April is over, so the second month is used up.',is:e('rent','prepaidRent',1800),right:e('rent','prepaidRent',600),what:'amount',why:'One month of three is 1,800 ÷ 3 = 600. As written, April carries the cost of all three months.'},
 {id:'m10',date:'April 30',text:'The helper has earned $200 that will be paid in May.',is:e('wagesPayable','wages',200),right:e('wages','wagesPayable',200),what:'swapped',why:'Wages Expense went up, so it is debited. Wages Payable is a liability and went up, so it is credited. As written, the entry lowers the expense by $200 when it should raise it by $200.'}
];
// The second set: another invented shop, with the same accounts. A round that is started again changes over to it, so
// the learner meets new questions; the round after that comes back to the first set.
const SHOP2={name:'Cedar Row Instrument Repair',owner:'Ines'};
const SORT2=[
 {id:'t1',text:'Strings and glue on the shop’s shelf, not used yet',answer:'asset',why:'The shop has them and will use them. They become an expense when they are used up.'},
 {id:'t2',text:'Last month’s electricity bill, not paid yet',answer:'liability',why:'The shop has already used the electricity and still has to pay for it.'},
 {id:'t3',text:'The electricity bill of the month before, already paid',answer:'neither',why:'The electricity is used up and the bill is settled. Nothing is left, and nothing is owed. It was an expense.'},
 {id:'t4',text:'A new workbench in the shop that is not paid for yet: the bench itself, not its bill',answer:'asset',why:'The shop has the bench and can use it, even though it is not paid for. The unpaid bill is a second, separate thing, and that one is a liability.'},
 {id:'t5',text:'A loan from Ines’s sister that the shop has to pay back next year',answer:'liability',why:'A loan from family is still a loan. The shop has to pay it back.'},
 {id:'t6',text:'Money that a theater still has to pay the shop for a finished repair',answer:'asset',why:'The theater owes it, and the shop has a right to it.'},
 {id:'t7',text:'Four repairs that a music school has paid for and the shop has not done yet',answer:'liability',why:'The shop owes the school this work. The money it received is an asset, and the work it still has to do is the liability.'},
 {id:'t8',text:'A deposit that the landlord has to give back when the shop moves out',answer:'asset',why:'The landlord is holding the money, but the shop has a right to get it back.'},
 {id:'t9',text:'A loan that Ines, the owner, took out privately for a car that the shop never uses',answer:'neither',why:'Ines owes that money privately. The books of the shop leave out what its owner has and owes outside the shop.'},
 {id:'t10',text:'A $50 gift card that the shop sold and nobody has used yet',answer:'liability',why:'The shop has the $50 and owes whoever brings the card $50 worth of repairs.'},
 {id:'t11',text:'Eight more months of insurance, already paid',answer:'asset',why:'Those months are still ahead, and the shop has a right to be covered in them.'},
 {id:'t12',text:'New lamps that the shop plans to order next week',answer:'neither',why:'So far this is only a plan. The shop does not have the lamps, and it does not owe anything for them.'}
];
const ENTRIES2=[
 {id:'d1',date:'June 1',text:'Ines opens the shop and puts $5,000 of personal savings into its new bank account.',entry:e('cash','capital',5000,'financing'),
  traps:{revenue:[ACCOUNT,'The shop has not done any work for this money. It came from the owner.'],note:[ACCOUNT,'This is not a loan. The shop does not have to pay it back.']},
  why:'The shop has $5,000 and owes nothing for it, so all of it is the owner’s part.'},
 {id:'d2',date:'June 1',text:'Ines also brings a workbench and tools from home. From today they belong to the shop. Together they are worth $1,800.',entry:e('equipment','capital',1800),
  traps:{cash:[ACCOUNT,'No money moves here. What does the shop have now that it did not have before?'],supplies:[ACCOUNT,'Supplies are used up within weeks or months. A workbench and tools are used for years.'],revenue:[ACCOUNT,'The shop did not earn these by doing repairs. They came from the owner.'],payable:[ACCOUNT,'The shop did not buy these, so it owes nobody for them.'],note:[ACCOUNT,'This is not a loan. The shop does not have to give the tools back.']},
  why:'An owner can put in things as well as money. The shop has more, owes nothing more, and no cash moved.'},
 {id:'d3',date:'June 1',text:'A bank lends the shop $4,000, to be paid back over three years.',entry:e('cash','note',4000,'financing'),
  traps:{revenue:[ACCOUNT,'The shop did not earn this money. It has to be paid back.'],capital:[ACCOUNT,'This money did not come from the owner, and it has to be paid back.'],payable:[ACCOUNT,'That account is for suppliers’ bills. The bank loan has an account of its own.'],interestPayable:[PERIOD,'Interest builds up as time passes, and the loan is only starting today. This is the loan itself.']},
  why:'The shop has more cash and owes the same amount more. The owner’s part stays the same.'},
 {id:'d4',date:'June 1',text:'The shop pays $1,000 in cash for two months of rent: June and July.',entry:e('prepaidRent','cash',1000,'operating'),
  traps:{rent:[PERIOD,'It is the first day of June, and neither month is over. What does the shop have for its money today?']},
  why:'Today the shop has two months of space ahead of it, and that is an asset. Each month that passes turns half of it into an expense.'},
 {id:'d5',date:'June 3',text:'Strings, felt and glue for $640 arrive. The supplier’s bill is due in two weeks.',entry:e('supplies','payable',640),
  traps:{cash:[PERIOD,'No cash has moved yet. The bill is due in two weeks.'],suppliesUsed:[PERIOD,'The supplies have only just arrived. They become an expense when they are used.'],note:[ACCOUNT,'That account is for the bank loan. This is a supplier’s bill.'],equipment:[ACCOUNT,'Equipment lasts for years. Strings and glue are used up.']},
  why:'The shop has more supplies and owes for all of them, so the owner’s part stays the same.'},
 {id:'d6',date:'June 6',text:'A youth orchestra pays $1,500 in cash for the repair of ten instruments. The shop has not started the work.',entry:e('cash','unearned',1500,'operating'),
  traps:{revenue:[PERIOD,'The money is here, but no instrument is repaired yet. When does the shop earn it?'],receivable:[ACCOUNT,'The orchestra has paid, so it owes the shop nothing. Who owes whom now?'],payable:[ACCOUNT,'The shop does owe something, but it is work, not a supplier’s bill. There is an account for that.'],note:[ACCOUNT,'The orchestra did not lend the shop money. The shop owes it ten repairs.']},
  why:'The shop has $1,500 more cash and owes ten repairs. Each repair that it finishes will turn part of this into revenue.'},
 {id:'d7',date:'June 10',text:'The shop finishes a repair for a theater and sends the theater a bill for $750.',entry:e('receivable','revenue',750),
  traps:{cash:[PERIOD,'The theater has not paid yet. What does the shop have in the meantime?'],unearned:[PERIOD,'The repair is finished, so the shop has earned this and owes the theater nothing.'],payable:[ACCOUNT,'Payable means that the shop owes someone. Here the theater owes the shop.']},
  why:'The work is done, so this is revenue of June. Until the theater pays, the shop has a right to the money.'},
 {id:'d8',date:'June 12',text:'The shop finishes repairs for several customers. They pick up their instruments the same day and pay $1,100 in cash.',entry:e('cash','revenue',1100,'operating'),
  traps:{receivable:[ACCOUNT,'These customers have paid, so they owe the shop nothing.'],unearned:[PERIOD,'The work is finished, so the shop has earned this money and owes nothing for it.'],capital:[ACCOUNT,'This money came from customers, not from the owner. The shop earned it.']},
  why:'The shop earned this money and owes nothing for it, so the owner’s part grows.'},
 {id:'d9',date:'June 17',text:'The shop pays the whole $640 bill from June 3 in cash.',entry:e('payable','cash',640,'operating'),
  traps:{supplies:[PERIOD,'The supplies were recorded on June 3, when they arrived. What does this payment settle?'],suppliesUsed:[PERIOD,'Paying a bill does not use anything up. The supplies were recorded on June 3.']},
  why:'The shop has $640 less cash and owes $640 less. The owner’s part stays the same.'},
 {id:'d10',date:'June 23',text:'The theater pays $450 of its $750 bill in cash.',entry:e('cash','receivable',450,'operating'),
  traps:{revenue:[PERIOD,'The revenue was recorded on June 10, when the repair was finished. Recording it again would count it twice.'],unearned:[PERIOD,'The repair is already done, so the shop owes the theater nothing.']},
  why:'Part of what the theater owed has turned into cash. The theater still owes $300.'},
 {id:'d11',date:'June 26',text:'The shop pays $550 in cash for the rent of the apartment where Ines lives.',entry:e('withdrawals','cash',550,'financing'),
  traps:{rent:[ACCOUNT,'This is the rent of Ines’s home, not of the shop. It does not help the shop do repairs.'],prepaidRent:[ACCOUNT,'The shop gets nothing for this money. The apartment is Ines’s home.'],wages:[ACCOUNT,'Ines is the owner, not an employee. This money is for the owner’s private life.'],capital:[ACCOUNT,'Ines’s part of the shop does get smaller. These books collect what the owner takes out in an account of its own, so that it can be seen.']},
  why:'Paying the owner’s private bill is the same as handing the owner the cash. It is not an expense of the shop, so it will not lower net income.'},
 {id:'d12',date:'June 30',text:'The shop has finished four of the ten repairs that the orchestra paid $1,500 for. Each repair has the same price.',entry:e('unearned','revenue',600),ask:true,
  traps:{cash:[PERIOD,'The cash came in and was recorded on June 6. Nothing is paid today.'],receivable:[ACCOUNT,'The orchestra owes nothing: it paid on June 6. What did the shop owe the orchestra, and how much of it is done?']},
  amountHint:'Ten repairs cost $1,500. How much is one of them, and how many are done?',why:'1,500 ÷ 10 = 150 for each repair, and 4 × 150 = 600 is earned. The shop still owes six repairs, or $900.'},
 {id:'d13',date:'June 30',text:'June is over, so one of the two months of rent paid on June 1 is used up.',entry:e('rent','prepaidRent',500),ask:true,
  traps:{cash:[PERIOD,'The cash was paid and recorded on June 1. Nothing is paid today.']},
  amountHint:'The $1,000 paid for two equal months. How much is one of them?',why:'1,000 ÷ 2 = 500. June’s half is now an expense, and July’s half is still prepaid.'},
 {id:'d14',date:'June 30',text:'The shop bought $640 of supplies this month. A count shows that $230 of them are left.',entry:e('suppliesUsed','supplies',410),ask:true,
  traps:{payable:[ACCOUNT,'The supplier’s bill has nothing to do with how much is used. It was paid on June 17.'],cash:[PERIOD,'No cash moves when supplies are taken from the shelf.']},
  amountHint:'The $230 is what is left. The expense is what was used.',why:'640 − 230 = 410 of supplies were used, so they are an expense. The $230 on the shelf is still an asset.'},
 {id:'d15',date:'June 30',text:'A new helper worked six days in June and earned $60 a day. The first payday is July 6.',entry:e('wages','wagesPayable',360),ask:true,
  traps:{cash:[PERIOD,'No cash moves until July 6. What does the shop owe on June 30 because of this work?'],payable:[ACCOUNT,'That account is for suppliers’ bills. Pay that is owed has an account of its own.'],withdrawals:[ACCOUNT,'That account is for what the owner takes out. This is a helper’s pay.']},
  amountHint:'Six days at $60 a day.',why:'6 × 60 = 360. The helper worked in June, so the expense belongs to June, although the cash leaves in July.'},
 {id:'d16',date:'June 30',text:'The workbench and tools were worth $1,800 on June 1. They should last 60 months and be worth nothing after that, and each month carries the same part of the $1,800. Record June’s part.',entry:e('depreciation','accumulated',30),ask:true,
  traps:{equipment:[ACCOUNT,'The equipment’s value in the books does go down. But these books keep the original $1,800 in view and collect the used-up part in an account beside it.'],cash:[PERIOD,'No cash moves, today or on June 1. The tools came from the owner.'],suppliesUsed:[ACCOUNT,'That account is for supplies. The used-up part of equipment has an expense account of its own.']},
  amountHint:'Spread $1,800 evenly over 60 months.',why:'1,800 ÷ 60 = 30 for each month. Accumulated Depreciation goes up and is taken away from Equipment on the balance sheet.'},
 {id:'d17',date:'June 30',text:'The bank charges 0.6% interest a month on the $4,000 loan. June’s interest will be paid in July.',entry:e('interest','interestPayable',24),ask:true,
  traps:{cash:[PERIOD,'No cash moves until July. What does the shop owe on June 30?'],note:[ACCOUNT,'The loan itself is still $4,000. Interest that is owed has an account of its own.']},
  amountHint:'0.6% of $4,000. One percent would be $40.',why:'0.6% of 4,000 is 24. The shop had the use of the money in June, so the cost belongs to June.'}
];
const MISTAKES2=[
 {id:'n1',date:'July 3',text:'The theater pays the last $300 of the bill that the shop sent it in June.',is:e('cash','receivable',300),right:null,what:'none',why:'The revenue was recorded in June, when the repair was finished. The payment only turns what the theater owed into cash.'},
 {id:'n2',date:'July 7',text:'The shop buys $300 of supplies and pays in cash.',is:e('cash','supplies',300),right:e('supplies','cash',300),what:'swapped',why:'Supplies are an asset and went up, so they are debited. Cash is an asset and went down, so it is credited. No revenue or expense is in this entry, so net income is right even though the entry is wrong.'},
 {id:'n3',date:'July 9',text:'Ines puts another $1,000 of personal savings into the shop.',is:e('cash','revenue',1000),right:e('cash','capital',1000),what:'account',why:'The shop did not earn this money. It came from the owner, so it belongs in Owner’s Capital. As written, July looks $1,000 more profitable than it was.'},
 {id:'n4',date:'July 13',text:'A choir pays $350 in cash for repairs that the shop will do in September.',is:e('cash','receivable',350),right:e('cash','unearned',350),what:'account',why:'Accounts Receivable is what customers owe the shop, and the choir owes it nothing. The shop owes the choir the work, so the account is Unearned Revenue. Net income is right, because none of this is revenue before September.'},
 {id:'n5',date:'July 20',text:'Ines takes $400 in cash out of the shop for personal use.',is:e('wages','cash',400),right:e('withdrawals','cash',400),what:'account',why:'Ines is the owner, not an employee, and the money is for personal use. It makes the owner’s part smaller, but it is not an expense of the shop.'},
 {id:'n6',date:'July 31',text:'The shop has finished three more repairs for the orchestra. In June the orchestra paid $1,500 for ten repairs, $150 each, and four of them were finished in June.',is:e('unearned','revenue',900),right:e('unearned','revenue',450),what:'amount',why:'July’s work is three repairs, and 3 × 150 = 450. As written, the shop counts all six repairs that were left after June, but it still owes the orchestra three of them.'},
 {id:'n7',date:'July 31',text:'July is over. In June the shop paid $1,000 for two months of rent, June and July.',is:e('rent','prepaidRent',500),right:null,what:'none',why:'One month of two is 1,000 ÷ 2 = 500. No cash moves in July, because the rent was paid in June.'},
 {id:'n8',date:'July 31',text:'The shop had $230 of supplies on July 1 and bought $300 more during the month. A count shows $180 of supplies left.',is:e('suppliesUsed','supplies',180),right:e('suppliesUsed','supplies',350),what:'amount',why:'The expense is what was used: 230 + 300 − 180 = 350. As written, it is what is left on the shelf, so the expense is $170 too low.'},
 {id:'n9',date:'July 31',text:'Another month of the equipment’s cost is used up: $30.',is:e('accumulated','depreciation',30),right:e('depreciation','accumulated',30),what:'swapped',why:'Depreciation Expense went up, so it is debited. Accumulated Depreciation is taken away from an asset and went up, so it is credited. As written, the entry lowers the expense by $30 when it should raise it by $30, so the expense is $60 too low.'},
 {id:'n10',date:'July 31',text:'The shop pays back $400 of its bank loan in cash. This is part of the loan itself, not interest.',is:e('interest','cash',400),right:e('note','cash',400),what:'account',why:'Paying back a loan lowers cash and lowers what the shop owes. It is not an expense. Only the interest, the price of borrowing, is one.'}
];
// Three entries to look at before the books of part 2 open. The first is worked out, the second has one account left to
// fill in (given counts the lines that are there already), and the third is the learner's own. They belong to a watch
// repair shop that comes up nowhere else, and nothing about them is saved. said gives the reason for each step in turn.
const EXAMPLES=[
 {id:'w1',given:2,text:'The shop buys a workbench for $400 and pays in cash.',entry:e('equipment','cash',400,'investing'),traps:{},
  said:{equity:'The shop has a workbench now, and $400 less in cash. It has swapped one thing for another, and it owes nobody anything new.',account:'The shop will use the workbench for years, so it belongs in Equipment. It paid with money, so Cash changes too.',direction:'The shop has more equipment and less money.',side:'Both accounts are assets. Assets go up with a debit and down with a credit.',amount:'That is what the workbench cost.'}},
 {id:'w2',given:1,text:'Watch batteries and oil worth $150 arrive, with the supplier’s bill. The shop will pay the bill next month.',entry:e('supplies','payable',150),
  said:{equity:'The shop has $150 more in supplies, and it owes $150 more. The two are equal, so nothing is added to the owner’s part.',account:'Batteries and oil are used up in repairs, so they are Supplies. They have arrived, so the shop has more of them.',side:'Supplies are an asset, and assets go up with a debit.',ask:'The second account is yours. What else changed for the shop when the batteries and the oil arrived?'},
  traps:{cash:[PERIOD,'No cash has moved yet. The shop will pay the bill next month.'],suppliesUsed:[PERIOD,'The batteries and the oil have only just arrived. They become an expense when they are used.'],note:[ACCOUNT,'A note is a signed promise to pay, such as a bank loan. This is only a supplier’s bill.'],equipment:[ACCOUNT,'Equipment lasts for years. Batteries and oil are used up.'],receivable:[ACCOUNT,'Receivable means that a customer owes the shop. Here the shop owes someone.']},
  why:'The shop has the supplies and still has to pay for them. What it owes a supplier is Accounts Payable, a liability, and there is more of it now.'},
 {id:'w3',given:0,text:'The shop repairs a watch. The customer picks it up the same day and pays $60 in cash.',entry:e('cash','revenue',60,'operating'),
  traps:{receivable:[ACCOUNT,'The customer has paid, so nobody owes the shop anything here.'],unearned:[PERIOD,'The watch is repaired, so the shop does not owe the customer any more work.'],...Object.fromEntries(['supplies','suppliesUsed'].map(id=>[id,[ACCOUNT,'Nothing here says that parts were used. The shop works out what it has used at the end of the month.']])),capital:[ACCOUNT,'The owner did not put this money in. The shop earned it.']},
  why:'The shop has done the work, so it has earned the $60. That is revenue, and revenue makes the owner’s part larger. The customer paid the same day, so Cash goes up too.'}
];
// month and next: the month of part 2 and the one after it, which part 3 looks at.
const SETS=[
 {set:1,shop:SHOP,month:'March',opens:'March 1',ends:'March 31',next:'April',sort:SORT,books:ENTRIES,mistakes:MISTAKES},
 {set:2,shop:SHOP2,month:'June',opens:'June 1',ends:'June 30',next:'July',sort:SORT2,books:ENTRIES2,mistakes:MISTAKES2}
];
const bank=n=>SETS.find(s=>s.set===n);
// The set that the next round of a part takes: the first one to begin with, then the other one each time.
const nextSet=runs=>runs.length?SETS.length-runs.at(-1).set+1:1;
// The effect of a written entry on this month's net income, against the right one.
function incomeOff(item){const net=x=>A.incomeStatement([x]).netIncome;return item.right?net(item.is)-net(item.right):0;}
const incomeAnswer=item=>{const d=incomeOff(item);return d>0?'high':d<0?'low':'right';};

// What an entry does to the owner's equity: 'up', 'down' or 'same'.
function equityMove(item){const d=A.totals([item.entry]).equity;return d>0?'up':d<0?'down':'same';}
const amountOf=item=>item.entry.lines[0].amount;
function parseAmount(text){const s=String(text??'').trim().replace(/^\$/,'').replace(/,/g,'').trim();return/^\d{1,9}(\.\d{1,2})?$/.test(s)?Number(s):null;}

// Checks an entry in the order in which a bookkeeper thinks: accounts, then up or down, then the side, then the amount.
// Returns {ok:true}, or the first thing to look at again: {ok:false, kind, line, message}. null means that the answer
// is not complete yet.
function diagnose(item,answer,level){
 const ls=answer?.lines;
 if(!Array.isArray(ls)||ls.length!==2||ls.some(l=>!l||!Object.hasOwn(ACCOUNTS,l.account)||!['up','down'].includes(l.direction)||(level==='sides'&&!['debit','credit'].includes(l.side))))return null;
 if(item.ask&&!(typeof answer.amount==='number'&&Number.isFinite(answer.amount)))return null;
 const right=Object.fromEntries(item.entry.lines.map(l=>[l.account,l])),name=id=>ACCOUNTS[id].name;
 if(ls[0].account===ls[1].account)return{ok:false,kind:ACCOUNT,line:1,message:'Both lines name the same account. An entry changes two different accounts.'};
 // A wrong account with a known reason comes first: its message says most about the event.
 const wrong=ls.map((l,i)=>({...l,i})).filter(l=>!right[l.account]).sort((a,b)=>(item.traps[b.account]?1:0)-(item.traps[a.account]?1:0))[0];
 if(wrong){const trap=item.traps[wrong.account];return{ok:false,kind:trap?trap[0]:ACCOUNT,line:wrong.i,message:trap?`${name(wrong.account)}: ${trap[1]}`:`${name(wrong.account)} does not change here. It holds ${ACCOUNTS[wrong.account].plain}. Which other account does this event change?`};}
 const turned=ls.findIndex(l=>l.direction!==A.directionFor(l.account,right[l.account].side));
 if(turned>=0)return{ok:false,kind:'direction',line:turned,message:`The accounts are right. Look at ${name(ls[turned].account)} again. It holds ${ACCOUNTS[ls[turned].account].plain}. Is there more of that after this event, or less?`};
 if(level==='sides'){
  const off=ls.findIndex(l=>l.side!==right[l.account].side);
  if(off>=0){const l=ls[off],t=A.typeOf(l.account),both=ls.every(x=>x.side!==right[x.account].side);
   return{ok:false,kind:'side',line:off,message:`${both?'The accounts and their directions are right, but both sides are swapped. ':`${name(l.account)} does go ${l.direction}. Only its side is wrong. `}${KIND_RULE[ACCOUNTS[l.account].type]} ${name(l.account)} is ${KIND_NAME[ACCOUNTS[l.account].type]}, and here it goes ${l.direction}.`};}
 }
 if(item.ask&&Math.abs(answer.amount-amountOf(item))>1e-9)return{ok:false,kind:'amount',line:-1,message:`${level==='sides'?'The accounts and their sides are right.':'The accounts and their directions are right.'} Work out the amount again. ${item.amountHint}`};
 return{ok:true};
}
const KIND_NAME={asset:'an asset',contraAsset:'taken away from an asset',liability:'a liability',equity:'owner’s equity',contraEquity:'taken away from owner’s equity',revenue:'revenue',expense:'an expense'};
const KIND_RULE={
 asset:'Assets go up with a debit and down with a credit.',
 contraAsset:'An account that is taken away from an asset works the other way round: it goes up with a credit.',
 liability:'Liabilities go up with a credit and down with a debit.',
 equity:'Owner’s equity goes up with a credit and down with a debit.',
 contraEquity:'What the owner takes out makes owner’s equity smaller, so it goes up with a debit.',
 revenue:'Revenue makes owner’s equity larger, so it goes up with a credit.',
 expense:'Expenses make owner’s equity smaller, so they go up with a debit.'
};
const KIND_TITLE={account:'Look at the accounts',period:'Look at the date',direction:'Look at up or down',side:'Look at debit and credit',amount:'Look at the amount'};

function fresh(){return{schema:SCHEMA,version:1,sort:[],books:[],mistakes:[]};}
// Where a run of the books stands: how many entries are posted, and which attempts belong to the one being worked on.
function progress(run){
 let at=0;const results=[],entries=bank(run.set).books;
 for(const a of run.actions){const item=entries[at],r=a.type==='show'?null:diagnose(item,a,run.level);
  results.push({...a,index:at,result:r});if(a.type==='show'||r.ok)at++;}
 return{at,done:at===entries.length,results,posted:entries.slice(0,at).map(x=>x.entry),current:results.filter(r=>r.index===at)};
}
function summary(run){
 const p=progress(run),entries=bank(run.set).books,first={},kinds={account:0,period:0,direction:0,side:0,amount:0};let shown=0,equity=0,asked=0;
 for(const r of p.results){if(r.type==='show'){shown++;continue;}if(!(r.index in first)){first[r.index]=r.result.ok;asked++;if(r.equity===equityMove(entries[r.index]))equity++;}if(!r.result.ok)kinds[r.result.kind]++;}
 return{posted:p.at,first:Object.values(first).filter(Boolean).length,shown,kinds,equity,asked};
}
const at=x=>typeof x==='string'&&Number.isFinite(Date.parse(x));
// A reason is asked for and kept, never required: an empty one is a reason not written.
const reasoned=a=>typeof a.reason==='string'&&a.reason.length<=TEXT_LIMIT&&typeof a.unsure==='boolean'&&(a.shownAt===undefined||at(a.shownAt));
// Reads a saved record. Anything that does not fit is refused as a whole and left in storage as it is.
function hydrate(value){
 try{
  const v=typeof value==='string'?JSON.parse(value):value;
  if(!v||v.schema!==SCHEMA||v.version!==1||!['sort','books','mistakes'].every(k=>Array.isArray(v[k])))return null;
  const runs=(part,ok)=>v[part].every(r=>{const items=r&&bank(r.set)?.[part];return items&&at(r.startedAt)&&Array.isArray(r.answers)&&r.answers.length<=items.length&&r.answers.every((a,i)=>a&&a.item===items[i].id&&at(a.at)&&reasoned(a)&&ok(a));});
  if(!runs('sort',a=>KINDS.some(([k])=>k===a.choice)))return null;
  if(!runs('mistakes',a=>FAULTS.some(([k])=>k===a.what)&&INCOME.some(([k])=>k===a.income)))return null;
  for(const r of v.books){
   const entries=r&&bank(r.set)?.books;
   if(!entries||!at(r.startedAt)||!LEVELS.some(([k])=>k===r.level)||!Array.isArray(r.actions))return null;
   let i=0;for(const a of r.actions){
    if(!a||i>=entries.length||a.entry!==entries[i].id||!at(a.at))return null;
    if(a.type==='show'){i++;continue;}
    if(a.type!=='try'||!['up','down','same'].includes(a.equity))return null;
    const d=diagnose(entries[i],a,r.level);if(!d)return null;if(d.ok)i++;
   }
  }
  return JSON.parse(JSON.stringify(v));
 }catch{return null;}
}
const api={SCHEMA,TEXT_LIMIT,SETS,EXAMPLES,bank,nextSet,KINDS,LEVELS,FAULTS,INCOME,KIND_TITLE,KIND_NAME,KIND_RULE,incomeOff,incomeAnswer,equityMove,amountOf,parseAmount,diagnose,fresh,progress,summary,hydrate};
if(typeof module==='object'&&module.exports)module.exports=api;else root.QuidenceAccountingBooks=api;
})(typeof window==='undefined'?globalThis:window);
