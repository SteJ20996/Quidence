# Lesson 6: reading the statements (30 December 2026)

Course: Financial Accounting. Files: the sixth lesson in `assets/accounting-content.js`, its model in `assets/accounting-models.js`, `currentPart` in `assets/accounting-core.js`.

## Why

Lessons 1 to 5 and the practice show how the books and the three statements are made. Nothing said what somebody can learn from finished statements, or what they do not show.

## What was added

- Four steps: net income as a share of revenue; what is due within a year; the way from net income to cash; what the statements leave out.
- A model of two invented repair shops, North and South, at the end of June. North is larger and makes more dollars. South keeps a larger share of its revenue and can pay its next bills more easily, until the work of its owner is counted. The learner picks one of four views and changes South's repairs, how much of them is paid for in June, and a pay for its owner's work.
- Two sets of three questions. The two asked before the lesson use no term that the lesson explains.

## The rules, and where they come from

No accounting textbook was opened. The rules were known beforehand and then compared with these pages. The SEC guide was read in full; of the others only search excerpts were read.

| Rule in the lesson | Pages that say the same |
| --- | --- |
| Current assets should become cash, and current liabilities are due, within a year. | SEC, Beginners' Guide to Financial Statements, <https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements> |
| Things that will be used up within a year are current assets too. | O'Reilly excerpt of *Wiley GAAP*, <https://www.oreilly.com/library/view/wiley-gaap-practical/9780470599068/ch07.html> |
| No ratio is right for every kind of business. | SEC guide: "desirable ratios vary by industry" |
| Depreciation is added back, and it is not a source of cash. | AccountingCoach, <https://www.accountingcoach.com/blog/depreciation-source-of-cash> |
| What a single owner takes out is not an expense, so net income also covers the owner's work. | AccountingCoach, <https://www.accountingcoach.com/blog/how-do-the-income-statements-of-a-sole-proprietorship-and-a-regular-corporation-differ> |

Gaps in these sources, and what the lesson does about them:

- The SEC guide defines operating margin and working capital. It names the current ratio without defining it, gives no formula for net profit margin, and says nothing about comparing businesses of different sizes. The lesson divides openly each time, so a reader can check it without knowing the name.
- The SEC guide counts only what should become cash. The rule about things that are used up comes from the other page, and neither excerpt names supplies. That supplies belong here is the author's reading of the rule.
- Pages that do give a "good" current ratio disagree: 2; 1.5 to 3; or 1 to 3. The excerpts do not say where these numbers come from. The lesson gives no target.
- The excerpts say that the current ratio treats all current assets alike. None shows what that means when customers have not paid. Step 2 does: with none of June's repairs paid for, South's ratio stays 3.5 while its cash falls to $500 and it must soon pay $2,000.
- No page showed how to compare a shop whose owner works in it with one that pays for the same work. The fourth view is a worked example of the question, not a method. It says that the pay is on no statement and has to be asked for.

What is known about learners is thin:

- An experiment with accounting students in the U.S. and Mexico reports that they did not adjust net income for depreciation when they worked out cash. In another, students taught this way from net income to cash calculated operating cash better than students taught the direct way, <https://clutejournals.com/index.php/JABR/article/view/1026>. Both are known here only from search excerpts, and neither excerpt gives the number of students.
- Two professors at Yale write that this very way is the part of the statements that their students find hardest, <https://learning-accounting.yale.edu/sites/default/files/files/For-profit/Documents/20190724-Construction-of-Cash-Flow-Statements-DRAFT.pdf>. That is experience from teaching, not a measurement.
- Examiners say that candidates often report how a ratio changed without saying why (ACCA article on ratios). That is also a description, not a study.

These sources do not agree on how well beginners take in the way from net income to cash. The lesson uses it with only three steps, says why nothing else is needed, and says that adding depreciation back does not bring in money. Whether this helps has not been measured, and the page does not claim it.

## Limits

- Under U.S. rules, "within a year" becomes "within the operating cycle" when that is longer. The lesson does not say so.
- South's expenses stay at $4,500 whatever its revenue is. In a real shop some of them would change. The model says so under its table.
- Only four ways of reading are shown. Debt compared with owner's equity, changes over several months and comparisons with other shops of the same kind are left out.
- In three of the six questions two choices begin with the same word ("Truck B", "No", "It fell"), and the right one is one of the two. This is a weak hint.
- The practice still ends with the statements. Reading them is not practiced there.
- No accounting teacher has read the lesson, and no learner has been watched using it.

## Reading by a second AI

An AI reader got the text and the questions without the key or the code. It answered all six questions right before it read the lesson, and it found every number right. These points were changed:

- Step 3 did not say why unpaid wages are added back and the unpaid bills to suppliers are not. A note under the table now says that those bills, the supplies and what customers owed from May did not change anything in June. A test checks it.
- In question 2, counting every asset and every debt gave 1.875, which rounds to the right answer. It now gives 1.5.
- Question 6 and step 4 now say that the shops are not corporations. An owner who is an employee of a corporation can have a salary, and that is an expense.
- The owner's pay started at $1,200, so the view gave away what step 4 asks the learner to predict. It now starts at $0.
- Changes made in one step stayed for the next one, whose text then had other numbers. Steps 2 to 4 now start with "Reset this example".
- Several sentences were made plainer.

The reader read the changed lesson once more. It found all numbers right and named one sentence in step 4 that was not quite true (work "paid for", although $2,000 of wages were still owed), one unclear label and one unclear note. Those three changes were read only by the author.

## Saved answers

The first five lessons and all their questions are unchanged, letter for letter; a test keeps a fingerprint of each. A record from any earlier version gets an empty place for the new lesson or lessons. Somebody who had finished the course sees that a lesson was added, with every earlier answer still there. The summary opens again after lesson 6.

## Tests

- Both shops in every state that the controls allow, worked out a second time by formulas written by hand: the two sides of the balance sheet, the ratio, the margin, and the steps from net income to the operating line of the cash flow statement. The first run found a rounding mistake (28.75% was shown as 28.7%). Rounded shares now carry "≈".
- Every number that the text quotes, and what its try-outs lead to. The six answers, and the mistake behind each wrong amount.
- Four mistakes were planted, one after another, to see whether the tests notice: a loan due in three years counted as current, a wrong wage, a wrong choice and a wrong number in the text. They found all four.
- The pictures at 320, 375, 768 and 1280 pixels in 112 states: no label touches a bar or another label. The first version failed this on phones.
- In a real browser, at 1280 and 320 pixels: a finished four-lesson record opens, lessons 5 and 6 are worked through and the summary opens.
- `npm test` passes, and so does the browser suite of this course. The run of all 27 browser suites in both fonts is still going.
