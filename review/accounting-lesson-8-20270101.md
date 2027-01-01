# Lesson 8: customers who never pay (1 January 2027)

Course: Financial Accounting. Files: the eighth lesson in `assets/accounting-content.js`, its model (`neverPaid`, `unpaidBills`) in `assets/accounting-models.js`, two new accounts in `assets/accounting-core.js`.

## Why

Lesson 4 counts revenue in the month of the work, even if the customer pays later. It did not say what happens when the money never comes. Until now a reader of the course had to believe that every dollar in Accounts Receivable will be paid.

## What was added

- Four steps: the loss comes late when the shop waits; estimate it in the month of the work; write off one bill; estimate again every month. The order starts with the problem, so that the two new accounts answer a question that is already there.
- A model of one invented shop in October and November. It records the same lost bill in two ways, with and without an estimate, and shows both months side by side. The learner can change the expected loss, the bill that is written off, and what customers owe at the end of November.
- Two sets of three questions. The two asked before the lesson use no term that the lesson explains.
- The accounts Bad Debt Expense and Allowance for Doubtful Accounts. Only this lesson used them at first. Part 7 of the practice, added later the same day, offers them too (`accounting-practice-unpaid-20270101.md`).
- One correction in the core that nobody could see yet: what a shop has for the next twelve months (`currentPart`) now takes an allowance away. No page used it with an allowance before.

The ranges of the controls are chosen so that the allowance never falls below zero and the second estimate always adds something. Both can happen in a real shop; see Limits.

## The rules, and where they come from

No accounting textbook was opened. The rules were known beforehand and then compared with these pages, whose relevant parts were read in the original.

| Rule in the lesson | Pages that say the same |
| --- | --- |
| Receivables are shown less an allowance for what will not be collected, and the allowance is an account of its own. | FASAB, SFFAS 1, paragraphs 44–45, <https://files.fasab.gov/pdffiles/handbook_sffas_1.pdf>; Oregon Accounting Manual 15.35.00, paragraphs 103 and 144, <https://www.oregon.gov/das/Financial/Acctng/Documents/15.35.00.pdf>; for companies that report to the SEC, 17 CFR 210.5-02, item 4, <https://www.law.cornell.edu/cfr/text/17/210.5-02> |
| The estimate can be made for a group of bills, before it is known whose bill will not be paid. | SFFAS 1, paragraphs 48–51 and 131 |
| Write-off: debit the allowance, credit the receivable. | Oregon, paragraph 145; New York State Comptroller, Guide to Financial Operations XVI.4.D, <https://osc.ny.gov/state-agencies/gfo/chapter-xvi/xvi4d-receivables-other-income-taxes-and-federal-grants> |
| A write-off is a step in the books. Collecting may go on. | OMB Circular A-129, section V.E and its attachment, <https://www.whitehouse.gov/wp-content/uploads/legacy_drupal_files/omb/circulars/A129/a-129.pdf> |
| The allowance is estimated again at each reporting date. | SFFAS 1, paragraph 45 |
| News that arrives before the statements are finished still belongs in them. | PCAOB AS 2801, paragraphs .03–.04, <https://pcaobus.org/oversight/standards/auditing-standards/details/AS2801> |

Gaps in these sources, and what the lesson does about them:

- Most of them are written for governments, not for shops. Oregon and New York record the estimate as a reduction of revenue. A business records it as an expense. The lesson follows the business rule. The entry for the write-off is the same in both.
- SFFAS 1 recognizes a loss when it is "more likely than not" that a receivable will not be collected in full. The U.S. rule for businesses (FASB ASC 326) asks for the expected loss even when it is unlikely for each single bill. The FASB's own text could not be opened from here. What the lesson says about it, that GAAP asks for an estimate, was compared with a summary by an auditing firm: <https://kpmg.com/us/en/frv/reference-library/2025/fasb-issues-asu-simplified-credit-loss-guidance.html>.
- That rule changed for years that begin after 15 December 2025 (ASU 2025-05). A business may now assume that conditions on the balance sheet date do not change, and a private company may also look at the money that came in afterwards. The lesson does not need either choice. But the change shows that the date on which the statements are finished matters.
- AS 2801 gives exactly the case of this lesson: a customer whose trouble leads to bankruptcy after the balance sheet date but before the statements are issued. Then the statements are corrected. If the lesson left this date open, it would be wrong. So it says that the October statements were finished on November 1.
- None of these pages explains why the account for the write-off is not an expense. They give the entry and no reason. Step 3 is there for that.

What is known about learners is thin:

- A teacher at Montana State University calls this one of the most difficult topics of the first course, and gives three reasons: the expense has to be placed in the right period, it is an estimate, and there are two ways to estimate it (Giullian, 2020, <https://doi.org/10.26226/morressier.5f11aa861df9a502f50e6c3a>). Only the abstract is public. It reports what a teacher sees, and no data. The lesson takes the first two reasons one after the other and leaves the third one out: it uses one way to estimate.
- Two small studies of adjusting entries in Indonesia count the mistakes of students. In one of them the share of errors was 52% for prepaid expenses, 39% for expenses not yet paid, and 8% for supplies (Putri, 2018, <https://doi.org/10.31851/neraca.v2i2.2692>, abstract). Neither abstract mentions bad debts (the other is Nurlaili and Mulyati, 2020, <https://doi.org/10.2991/assehr.k.200303.051>). So they show that adjusting entries are hard, and not what is hard about this one.
- A case with toy bricks covers the allowance and reports that students felt more engaged and thought that they had learned more (Albritton and others, 2026, *Issues in Accounting Education*, abstract). That is not a measure of learning.
- Practice differs from the rule. Of 130 small and medium businesses asked in the Philippines, 38.5% waited until a bill was lost, 30.7% used an allowance, and 30.8% had no method at all (Ibarra, 2012, <http://sibresearch.org/uploads/2/7/9/9/2799227/riber2012-166_163-178.pdf>). The businesses were picked near the centers of cities in three regions, and the survey says nothing about the United States. It is still a reason to show both ways, and to say when waiting is harmless.
- The search found no experiment that compares ways to teach this. Whether this order of steps helps has not been measured, and the page does not claim it.

## Limits

- One way to estimate: a percentage of what customers owe. Estimating from the month's sales, and giving older bills a higher percentage, are left out. Step 4 and the last task only hint that the owner can look at more than one number.
- The text says that a wrong estimate is made up for in the next one. The cases in which the allowance is too small for a write-off, or already larger than it should be, are not shown. The model cannot reach them.
- Tax rules are different. For U.S. income tax most businesses may not deduct an estimate (IRS Publication 334, "you must use the specific charge-off method", <https://www.irs.gov/publications/p334>). Taxes are outside this course, and the lesson only says that income tax has its own rules for bad debts.
- What happens when a customer pays after the write-off is told in two sentences. The model does not show it.
- The other lessons, parts 1 to 6 of the practice and the projects still take for granted that customers pay. Part 7 of the practice does not.
- No accounting teacher has read the lesson, and no learner has been watched using it.

## Reading by a second AI

An AI reader that had not seen the code or the key read the questions, the lesson and the output of the model, and then the explanations. It answered all six questions as the key does, and found no wrong number and no wrong entry. It named these points, which were changed:

- Step 3 says that the write-off does not change November's net income. But in step 4 a smaller write-off raises November's net income by exactly that amount, and the text did not say why. It now says that the shop makes up for a wrong estimate in the next one. This was the most important point.
- The two exceptions in step 4 read like a complete list and were imprecise. What counts is whether the difference matters to the people who read the statements. The sentence about the cash basis is gone; lesson 4 explains that basis.
- "It does not cancel the debt, and the shop may still ask for its money" is not always true after a bankruptcy. The text then named a court, and the second reader had more to say about that.
- The text did not say which accounts are used when a customer pays after all, nor that this is no new revenue. Now it does.
- In two questions the right choice could be found without any accounting, because each of its two halves appeared in two choices. In a third one somebody who overlooked the write-off got the right number. In a fourth one a careful reader could count the next estimate as an effect of the write-off. All four have new choices or a new prompt, and a test now looks for the first of these patterns.
- "Unpaid bills" can also mean the shop's own bills, and the same thing had five names. The lesson now says "what customers owe" and "write off".
- Three predictions were answered, at least in part, by the text above them. One of them was replaced and one was made more exact.

A second AI reader, which had not seen the first version, read the corrected lesson in the same way. It also answered all six questions as the key does and found no wrong number and no wrong entry. It named these points, which were changed:

- The sentence about the court was still too narrow. In the United States, collecting usually has to stop as soon as a bankruptcy case is filed (11 U.S.C. § 362(a)(6), <https://www.law.cornell.edu/uscode/text/11/362>, read in the original). The text now says that the law sometimes does not allow it.
- "An estimate is never exactly right" claimed too much, and it was only half of the reason for estimating again. The other half is that customers owe a different amount.
- Step 2 said that businesses "have to" make an estimate, and only step 4 named the exception. Both are in step 2 now.
- The name of the allowance was not explained. Somebody may know the word only for pocket money, and then it suggests cash that was put aside.
- One choice of the first question was good practice in its second half. The question now asks which plan fits best with what the club knows today.
- The two tables of both months have different totals, and the page did not say why. It now gives the sum: what was written off, and what is still in the allowance.

It also asked for a check of the state in which nothing is left in the allowance. The page has sentences of its own for it, and a test covers them.

Not taken over: in question 3 of the first set, somebody who overlooks the write-off still meets $3,800 in the right choice. The reader saw this too and advised against the change, because then the right choice would share a number with each of the others.

Nobody has read the lesson again since these last changes, or since the sentence in the next section was added.

## The newer name (added later the same day)

Step 2 now has one more sentence: "In the annual reports of many companies this account has a newer name, “allowance for credit losses”." Without it, somebody who looks for the account of this lesson in a real report may not recognize it. No question, number or other sentence changed.

What the sentence rests on:

| | Filed in 2019 | Filed in 2026 |
| --- | --- | --- |
| "accounts receivable" and "allowance for doubtful accounts" | 3,416 | 1,226 |
| "accounts receivable" and "allowance for credit losses" | 564 | 2,604 |
| all three phrases | 233 | 470 |

These are results of the SEC's full-text search for annual reports on Form 10-K (<https://www.sec.gov/edgar/search/>), read on 1 January 2027. In the SEC's data the field for this amount is still called `AllowanceForDoubtfulAccountsReceivableCurrent`, but its label reads "Accounts Receivable, Allowance for Credit Loss, Current" (<https://data.sec.gov/api/xbrl/frames/us-gaap/AllowanceForDoubtfulAccountsReceivableCurrent/USD/CY2025Q4I.json>).

Gaps, and why the sentence says "many companies" and no more:

- The search counts phrases, not accounts. A bank uses the newer name for its loans, so some of the 2,604 do not mean money that customers owe for goods or services. How many is not known.
- The older name is not gone. Many reports still use it, and so does the SEC's own rule for balance sheets (17 CFR 210.5-02, item 4). So the lesson keeps it as the name of the account.
- Only companies that report to the SEC are in this search. Small shops like the one in the lesson are not, and no count was found for them.
- The newer name came with a newer rule for the estimate (FASB ASC 326, see above). The lesson does not explain that rule. It says only that the name is newer, and not that nothing else has changed.

## Saved answers

The first seven lessons and all their questions are unchanged, letter for letter; a test keeps a fingerprint of each. A record from any earlier version gets an empty place for the new lesson or lessons. Somebody who had finished the course sees that a lesson was added, with every earlier answer still there. The summary opens again after lesson 8.

## Tests

- Both months in every state that the controls allow, worked out a second time by formulas written by hand: net income with and without an estimate, the unpaid bills, the allowance and the cash.
- Every number that the text quotes, and what its try-outs lead to. The six answers, and the mistake behind each wrong amount.
- Every amount in the pictures, and the length of every bar.
- Eleven mistakes were planted in a copy of the files. The tests found ten of them at first. They missed a bar that showed another amount than the table below it, so the test for the pictures was added. Then they found all eleven.
- The pictures at 320, 375, 768 and 1280 pixels in 96 states: no label touches a bar or another label, and no table has to be scrolled sideways.
- In a real browser, at 1280 and 320 pixels: a finished four-lesson record opens, lessons 5 to 8 are worked through and the summary opens. All 27 browser suites of the site pass in both fonts (54 of 54).
