# Lesson 7: checking cash with the bank (30 December 2026)

Course: Financial Accounting. Files: the seventh lesson in `assets/accounting-content.js`, its model (`bankCheck`, `reconcile`) in `assets/accounting-models.js`, one new account in `assets/accounting-core.js`.

## Why

Until now the course took the Cash account as it was. Lesson 3 says that equal debits and credits do not prove that the books are right. It did not show a check that comes from outside the books. The bank's record of the same money is the usual one.

## What was added

- Four steps: two records of the same money; what the bank does not know yet; what the shop does not know yet; what a remaining gap means, and what an agreement does not prove.
- A model of one invented shop in July. The learner first compares the two records line by line and finds the four lines that stand in only one of them. Then each side is corrected, and the two results are compared. Four choices change what went wrong: nothing, two digits swapped, a payment that nobody can explain, and rent written into the wrong expense.
- Two sets of three questions. The two asked before the lesson use no term that the lesson explains.
- The account Bank Fees Expense. Only this lesson uses it, and the practice does not offer it.

The starting amounts were chosen so that a wrong method does not lead to a right number. The corrected amount ($1,100) is not the average of $1,000 and $1,150, and no line is as large as the difference ($150). Three earlier drafts had such a coincidence, and a learner could have taken it for a rule. A test now tries every way to add, subtract or leave out the four lines. One wrong way still gives $1,100: all four lines on the bank's side, each with the wrong sign. That seemed too unlikely to matter. With other amounts that the learner can choose, coincidences are possible. In one of the 144 combinations the two uncorrected balances are equal; the model then says that this is chance and that neither is right yet.

## The rules, and where they come from

No accounting textbook was opened. The rules were known beforehand and then compared with these pages, whose relevant parts were read in the original.

| Rule in the lesson | Pages that say the same |
| --- | --- |
| The two balances can differ because of outstanding checks, deposits in transit, bank charges and credits that are not in the books, and mistakes. | New York State Comptroller, Guide to Financial Operations XIV.4.C, <https://osc.ny.gov/state-agencies/gfo/chapter-xiv/xiv4c-bank-account-reporting-and-reconciliations>; State of Georgia, Bank Reconciliation policy, <https://sao.georgia.gov/document/publication/bpbankreconciliationsaofinal08092018pdf/download> |
| Charges and credits that only the bank has are checked and then written into the books. | Both |
| A withdrawal that nobody can explain: ask the bank at once. Whether the bank takes it back or the books get an entry depends on the answer. | New York |
| Somebody who does not write the books should make the comparison. | Both |
| Each side is corrected, and the results must agree. | House, Seay and Wooten (Belmont University), *Accounting controls: A bank reconciliation case*, <https://jid.aabri.com/manuscripts/233713.pdf> |
| Waiting too long can cost the right to get money back. | Uniform Commercial Code § 4-406, <https://www.law.cornell.edu/ucc/4/4-406> |

Gaps in these sources, and what the lesson does about them:

- The two states do not define a deposit in transit in the same way. New York writes "recorded but not yet sent to the bank", Georgia "recorded … but not yet recorded (credited) in the bank account". Georgia's words cover more cases. In the lesson the money is already at the bank, which fits Georgia's definition and not New York's.
- Both states go one way: they start from the books and add and subtract until they reach the bank's balance. That explains the difference, but it does not show which amount belongs in the books afterwards. The lesson corrects both sides, as the paper does. The learner then sees the amount itself, and also which side each line belongs to.
- Both policies are written for offices with several employees. A shop with one person cannot follow the rule about somebody else making the comparison. The lesson says "if possible".
- § 4-406 is about signatures that were not authorized and about altered checks. It also applies fully only as each state has enacted it, and an account agreement can say more. It does not cover card payments or transfers. The lesson says only that a shop "can" lose its right and gives no number of days.
- None of the pages says plainly what an agreement does not prove. The wrong-account case in step 4 is there for that.

What is known about learners is thin:

- The Belmont paper says that the textbooks its authors looked at hand over the outstanding checks and deposits as finished totals, so students never have to find them. It does not name these books. The lesson lets the learner find the lines first.
- The paper reports that 85 students rated such an exercise. The mean for "helped me to understand how a bank statement and a company accounting system can have different cash balances" is 5.7 out of 7. These are opinions. There was no comparison group and no test of what was learned, although the paper calls it "evidence that students appear to have … benefited significantly".
- In the same paper 14 students were frustrated because they had too little information at the start. The authors leave open whether more background would have helped. The lesson therefore says beforehand what to look for and how many lines there are.
- The search found no experiment on how beginners learn this. Whether this order of steps helps has not been measured, and the page does not claim it.
  (31 December 2026: a second search found one comparison of two classes and two other small studies on this topic. They do not answer the question either. See `accounting-practice-bank-20261231.md`.)

## Limits

- Interest that a bank pays, checks that a customer's bank refuses, a check that is never cashed and mistakes made by the bank are left out. Step 4 only says that an unexplained line could be a mistake.
- The lesson uses checks, because they show best why two records differ. Many small shops hardly use them today. The deposit and the customer's payment do not depend on checks.
- The shop puts all of its cash into one bank account. In the rest of the course Cash also covers coins and paper money.
- Field project 2 of this course rebuilds a month from a bank statement. It takes for granted that nothing was on its way to or from the bank, and it does not say so. The project was not changed.
- The practice did not contain a bank reconciliation when this was written. Part 5, added on 31 December 2026, does.
- No accounting teacher has read the lesson, and no learner has been watched using it.

## Reading by a second AI

An AI reader got the text and the questions without the key or the code. It answered all six questions right, two of them before it saw the lesson, and it found no wrong number and no wrong entry. These points were changed:

- Question 6 had more than one answer. If the bill was paid by a check that is still outstanding, a wrong amount or a forgotten bill can also stay hidden when the two sides agree. The question now says that the bank has already taken the money.
- The difference ($250) was exactly as large as the deposit, which in fact makes the difference smaller. The reader proposed a deposit of $300. That would have made the corrected amount the average of the two balances, so it became $200 for the second reading.
- The prediction in step 3 was answered by the text above it. It now asks whether the entries raise net income as much as they raise cash, and the model answers that.
- In question 3 the right choice was the only one of its form.
- Step 4 did not say which side is corrected after the bank has answered, and the wrong-account case showed no correcting entry.
- "Paid by card" is right only for a debit card. The text now says so.
- The text and the model disagreed about when the check will appear on a statement.
- Several sentences were made plainer, one name is used for the corrected amount, and the term "adjusted balance", which many books use, is mentioned once.

The reader then read everything again. It answered all six questions as before, found the numbers right, and named four more points, which were changed:

- With a deposit of $200, the other three lines alone gave the whole difference, so somebody who forgot the check would have thought that everything was explained. The deposit is now $350. The reader said that no wrong combination works with it; the test found the one named above.
- "Its books need no change" in step 2 contradicted step 3. It now says "for these two lines".
- A fee is not "added" to the books. The text now says that the shop writes both lines into them.
- The sentence about who should make the comparison could be misread, and it gave no reason.

Nobody has read the lesson again since these last changes.

Not taken over: a sentence with the number of days that a shop has for telling the bank. The reader judged this from memory, and the page about § 4-406 gives no single number that would fit card payments and transfers as well.

## Saved answers

The first six lessons and all their questions are unchanged, letter for letter; a test keeps a fingerprint of each. A record from any earlier version gets an empty place for the new lesson or lessons. Somebody who had finished the course sees that a lesson was added, with every earlier answer still there. The summary opens again after lesson 7.

## Tests

- Both records in every state that the controls allow, worked out a second time by formulas written by hand: the two balances, both corrections and the gap. The bank's balance comes from the bank's lines and the shop's from its entries, so the code does not find one by using the other.
- Every number that the text quotes, and what its try-outs lead to. The six answers, and the mistake behind each wrong amount.
- The pictures at 320, 375, 768 and 1280 pixels in 192 states: no label touches a bar or another label, and no table has to be scrolled sideways.
- In a real browser, at 1280 and 320 pixels: a finished four-lesson record opens, lessons 5 to 7 are worked through and the summary opens. All 27 browser suites of the site pass in both fonts (54 of 54).
