# Lesson 5: closing the month (30 December 2026)

Course: Financial Accounting. Files: the fifth lesson in `assets/accounting-content.js`, its model in `assets/accounting-models.js`, `closingEntries` in `assets/accounting-core.js`.

## Why

Lessons 1 to 4 and the practice stop on the last day of a month. Nothing said what happens to the accounts when the next month starts, or how a month's net income gets into Owner's Capital.

## What was added

- Four steps: which accounts carry on and which start again at zero; the closing entries for revenue and expenses; the owner's withdrawals, and what closing does not change; the order of the work at the end of a month.
- A model of one shop at the end of April. The learner closes its books in three parts and changes the revenue, the wages and the withdrawals. It shows a picture, the closing entry, all accounts before and now, and what the accounts would say on May 31.
- Two sets of three questions.
- One line at the end of part 2 of the practice: lesson 5 shows how those books are closed.
- The account names Owner's Capital and Owner's Withdrawals are explained in step 1. No earlier lesson had used them; only the practice did.

Closing itself is not practiced yet. The practice still ends with the statements.

Added on 31 December 2026: it is practiced now, in part 6 of the practice. See `accounting-practice-closing-20261231.md`. Writing that part showed two faults in step 1 of this lesson, and both are corrected: Owner's Capital grows by the net income of earlier months, not by all that the shop earned; and Unearned Revenue is permanent, in spite of its name. The questions and the model did not change.

## The rules, and where they come from

No accounting textbook was opened for the text. The rules were known beforehand and compared with short search excerpts from the pages below. None of the pages was opened in full.

| Rule in the lesson | Pages that say the same |
| --- | --- |
| Revenue, expenses and withdrawals are closed. Assets, liabilities and capital carry on. | CliffsNotes, <https://www.cliffsnotes.com/study-guides/accounting/accounting-principles-i/completion-of-the-accounting-cycle/closing-entries> |
| Withdrawals are closed straight to capital. They are not an expense. | AccountingCoach, <https://www.accountingcoach.com/blog/drawing-account> |
| Closing through Income Summary or straight to capital gives the same amount. | Farhat Lectures, <https://farhatlectures.com/income-summary-account/> |
| Many businesses close once a year, and software works out the months. | Lumen Learning, <https://courses.lumenlearning.com/suny-finaccounting/chapter/journalizing-and-posting-closing-entries/>; DualEntry, <https://www.dualentry.com/blog/closing-entries-in-accounting> |

Gaps in these sources:

- They are study guides and pages of companies that sell software. None is an accounting standard, and none says how many businesses close once a year. The lesson therefore says "many" and gives no number.
- They describe how closing is done. They do not say what beginners get wrong.

Two studies on beginners came up in the search. Both are about adjusting entries, not closing entries, and only search excerpts about them were read:

- Phillips (2010), *Accounting Perspectives*, <https://onlinelibrary.wiley.com/doi/10.1111/j.1911-3838.2010.00006.x>: students did better on an adjusting entry when they recorded the first entry before it.
- A study of 32 students in Indonesia on adjusting entries, <https://www.researchgate.net/publication/339820548_An_Analysis_of_Students'_Difficulties_in_Completing_of_the_Adjustment_Entries>. It describes difficulties in one group and compares no ways of teaching.

No study on teaching closing entries was found in the one search made for it. The order of the steps, the two counters of a car and the May 31 table are design choices. There is no evidence yet that they help, and the page does not claim any.

## Limits

- Only a business with one owner is covered. A company with shares closes to Retained Earnings and closes its dividends. The lesson does not say so.
- The lesson closes every month to keep the example short. Step 4 says that many businesses close only once a year.
- Income Summary is named and not shown.
- Opening the new month with reversing entries is left out.
- No accounting teacher has read the lesson, and no learner has been watched using it.

## Reading by a second AI

An AI reader got the text and the questions without the key or the code. It answered all six questions right before it read the lesson. It found every number and every entry right, and these weak points, which were changed:

- "The balance sheet adds the month's result to Owner's Capital by itself." With net income of $2,000 this gives $8,000 and not $7,500, because it leaves out the withdrawals. It also fails when the books are half closed. The lesson now says what the balance sheet adds and what it subtracts, and a test checks that rule in every state of the model.
- An accounting period was described as the time that is closed. It is the time that one set of statements covers.
- "Bank loan" in the text was "Note Payable" in the table.
- "Permanent" could be taken to mean that the amount never changes.
- Question 1 did not say that the shop closes every month. Question 6 did not say that May is not closed yet. In question 4 (set 2) the words "still has to pay" gave the answer away.
- The goal promised a reason for the order of the work, which no question asks about. It now names what the questions do ask.

The reader read the changed lesson once more. It found nothing wrong and asked for clearer wording in three places. Those last three changes were read only by the author.

## Saved answers

The first four lessons and all their questions are unchanged, letter for letter; a test keeps a fingerprint of each. A record from version 1, 2 or 3 gets an empty place for lesson 5. Somebody who had finished the course sees that a lesson was added, with every earlier answer still there. The summary opens again after lesson 5.

## Tests

- The model in every state its controls allow: both sides of each entry equal, the totals of the trial balance equal, and cash, assets, liabilities and owner's equity the same before, during and after closing.
- The closing of both months of the practice: Owner's Capital ends at $5,965 and $7,376, the owner's equity on their balance sheets.
- The six answers, and the mistake behind each wrong amount, worked out again by the program.
- The picture at 320, 375, 390 and 768 pixels in 80 states: no label touches another. The first version failed this on phones, so "Owner's Capital" and "Taken out" now take two lines.
- In a real browser, at 1280 and 320 pixels: a finished four-lesson record opens, the new lesson is worked through and the summary opens.
- `npm test` and all 27 browser suites, with the Inter font and with the fallback font, passed on the final text.
