# Financial Accounting, a four-lesson pilot, 2026-12-28

## What it is

`courses/accounting/` is the first course outside mathematics and science. It sits in a new homepage group, Business, after Contest Preparation.

| Part | What the learner does |
| --- | --- |
| Lesson 1 | Sorts what a shop has from what it owes, and finds what is left for the owner |
| Lesson 2 | Follows one month through the balance sheet, the income statement and the cash flow statement |
| Lesson 3 | Uses debit and credit as the names of two sides |
| Lesson 4 | Decides which month a sale or a cost belongs to |
| Practice 1, "Have it or owe it?" | Sorts 12 items into asset, liability or neither |
| Practice 2, "Keep the books" | Records 17 events of one month of an invented bike shop; the books and the three statements update after each |
| Practice 3, "Find the mistake" | Reads 10 entries from the next month, says what is wrong and what it does to net income |

Before an event is recorded, the learner predicts what happens to owner's equity. After a wrong entry the page names the part to look at again: the account, the time, up or down, the side, or the amount. It does not show the answer at that point. A check that only compares the finished entry would say "wrong" for all five.

## Why these four lessons, and what the sources leave open

- **Course outlines.** The CLEP Financial Accounting outline lists double entry, the accounting cycle and the three statements, and most of its weight goes to the balance sheet and the income statement. The course description of AP Business with Personal Finance uses the balance sheet, the income statement and cash flow, but a search of its text finds no double entry, journal entry, trial balance, accrual or depreciation. So lessons 1 and 2 serve both, and lessons 3 and 4 go past the AP course. Neither outline says which ideas beginners get wrong. They list topics.
- **Studies of online practice in introductory accounting.** The results are mixed: some found better results or satisfaction with online homework, others found no difference. The studies found here compare online homework with paper. None of them tests whether naming the kind of mistake helps more than "right" or "wrong", which is the idea this practice is built on. Only search results and abstracts were read for this, not the full papers.
- **Studies of the confusion between having and owing.** The searches found lesson plans and textbook chapters on debits and credits, but no controlled study of how beginners sort assets from liabilities. The decision to start from "do I have it, or do I owe it?" is a teaching judgement. It has not been tested with learners.

Because of these gaps the pilot stops at four lessons. Whether the approach works can only be seen from people who use it.

## The rules the lessons state

| Statement in the lessons | Basis | Limit |
| --- | --- | --- |
| An asset belongs to the shop, or the shop has a right to it, and it will still be useful. A liability is a duty to pay or to do something. | FASB Concepts Statement 8, chapter 4, describes an asset as a present right to an economic benefit | The lessons use everyday words, which are less exact. Leases are left out |
| Financing covers money that owners put in or take out, and loans received and paid back | ASC 230, as compared with IFRS in the Deloitte and KPMG guides | Interest paid is left out on purpose, and no event in the practice pays any. U.S. rules put it in operating. IFRS allowed a choice, and IFRS 18 puts it in financing for most companies from 2027. The first version said "money from and to owners and lenders", which is wrong for interest under U.S. rules |
| Three statements, and many books add a fourth | The SEC's beginners' guide counts four, with shareholders' equity | The pilot shows the changes in owner's equity inside the balance sheet |
| A cost becomes an expense when it is used up | General accrual accounting | Older books say "the month it helps". That is not a general rule: advertising is normally an expense at once |

Choices these books make, where other books may differ: supplies are an asset first and become an expense when they are counted; depreciation is the same amount every month and is kept in a separate account; the owner's withdrawals have their own account; a $900 machine is recorded as equipment. Inventory costing, bonds, leases and taxes are left out.

Sources: [FASB, Concepts Statement 8 as quoted in FASB conference material](https://storage.fasb.org/2023%20FRIC%20Materials.pdf); [Deloitte, differences between U.S. GAAP and IFRS in the cash flow statement](https://dart.deloitte.com/USDART/home/codification/presentation/asc230-10/roadmap-statement-cash-flow/appendix-e-differences-between-us-gaap/appendix-e-differences-between-us-gaap); [KPMG, how IFRS 18 changes the cash flow statement](https://kpmg.com/us/en/articles/2026/ifrs-18-changes-statement-cash-flows.html); [SEC, beginners' guide to financial statements](https://www.sec.gov/about/reports-publications/beginners-guide-financial-statements); [CLEP Financial Accounting](https://clep.collegeboard.org/exam/financial-accounting); [AP Business with Personal Finance, course and exam description](https://apcentral.collegeboard.org/media/pdf/ap-business-personal-finance-course-and-exam-description.pdf). The FASB, Deloitte, KPMG and SEC pages were read as search excerpts. The CLEP outline and the AP description were read directly.

## Where the text comes from

Every lesson, number, name and question was written for Quidence with an AI tool. No accounting textbook was opened while writing. The open textbook from OpenStax was left alone on purpose: its licence does not allow commercial use and asks for the same licence on anything adapted from it. All 51 questions (12 in the lessons, 12 items to sort, 17 events and 10 mistakes) are in the source ledger as not cleared.

## What was checked

- **Arithmetic and consistency.** `tests/accounting.test.cjs` holds a second answer key, written by hand and separately from the course data, for both months. It posts every entry, compares each balance and statement with that key, and checks that assets equal liabilities plus equity after every event. It also draws more than 4,000 states of the four lesson models.
- **An independent solution.** A second AI reader answered all 51 questions from the question sheet alone, without the key. All 51 answers agree with it. That reader also left 19 comments on wording, all of them checked.
  - The most serious one: two explanations called an advance payment "a liability". The cash is an asset. The work still owed is the liability. That wording would have taught the very confusion the course is meant to clear up. The wording was changed everywhere it appeared.
  - The first version never said that something can be neither, nor that the shop is separate from its owner. Both are now in lesson 1.
  - "Expenses in the month they help" became "used up". Account, entry, balance and accumulated depreciation are now explained where they first matter.
- **The page.** `scripts/test-accounting-browser.cjs` plays the four lessons and all three parts of the practice, with right and wrong answers, in four appearances and at 320, 375 and 1280 px. It checks contrast, names, page width and keyboard scrolling, two open tabs, and a saved record that cannot be read, which is kept.
- **The homepage.** The eighth category tab made the bar too wide in two appearances: in Learning Atlas the whole page scrolled sideways between about 700 and 800 px, and in Paper Explorer the last tab ran past its column between about 1,360 and 1,440 px. A first check at a few widths had missed both. The bar was then measured every 4 px from 600 to 1,500 px after the fix, and the browser suites now check it.

## What is still open

- **No accounting teacher has read it.** The tests show that the numbers add up. They cannot show that an event is classified or timed the way a teacher would do it. Two readers of the same kind, both AI, can share a mistake.
- Nobody has compared the questions with textbooks or problem collections.
- A second set of 51 questions followed on 2026-12-29: `review/accounting-second-set-20261229.md`. It also names a weakness of this first set: in 6 of the 12 lesson questions the right answer is the only choice without a reason beside it.
- No learner has used it yet. The first reader will be the site owner, who asked for the course partly to sort out assets and liabilities. Sentences that the owner cannot follow are the first ones to change.
