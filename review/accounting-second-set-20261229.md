# Financial Accounting: a second set of questions, 2026-12-29

## What the owner asked for

"Clear and start over" brought the same questions back. A better second result could then only mean that the answers were remembered. The owner asked for a second set for the four accounting lessons, so that new questions appear after clearing.

## What changes for the learner

| Where | First set | After "Clear and start over", or after another round is started |
| --- | --- | --- |
| Each lesson | 1 first thought and 2 questions at the end | 3 new questions of the same kind. The lesson between them, with its model and its "Predict first" prompts, stays the same |
| Part 1, have it or owe it | 12 things in and around Pebble Lane Bike Repair | 12 things in and around Cedar Row Instrument Repair |
| Part 2, keep the books | 17 events of March | 17 events of June, in the books of the other shop |
| Part 3, find the mistake | 10 entries of April | 10 entries of July |

The dialog says beforehand which questions come next. The time after that the first set comes back, and the dialog says that too. There are two sets and no more.

## How a set is chosen

- Every saved round of the practice already named its set. The next round takes the other one. The list of finished rounds names the shop, because results on different questions are not the same measurement.
- For a lesson, the one line that stays in the record after clearing now names the set the lesson goes on with. A lesson that was cleared before this change names none. It stays with the first set until it is cleared again, so answers given since then keep their questions.
- The 51 questions that were already published are unchanged, and so are their ids. The new ones have ids of their own. Earlier records load as before. The help text around them did change: the meanings of asset and liability beside the choices, the meanings of three accounts, and the instruction for part 3.
- If the learner has opened an answer in one set and that set comes back later, the report still says that the answer had been seen.

`assets/course-engine.js` can now hold a second set for any lesson that uses it. Only the accounting lessons have one.

## What the second set does differently

It asks for the same ideas, but not with the same sentences and other numbers:

- Profit and cash part in the other direction. In March the first shop earned $365 while everyday work used up $300 of cash. In June the second shop earned $1,126 while everyday work brought in $1,410.
- The owner puts in tools as well as money, and the shop pays the rent of the owner's home. The first is not a purchase, and the second is not an expense of the shop.
- An advance payment is earned bit by bit within the same month: four of ten repairs.
- In part 3, one entry has a wrong account although net income is right. In the first set every wrong account also made net income wrong, so the two answers could be guessed from each other.

The limits of the pilot stay: no inventory costing, bonds, leases, shares or taxes, and only cases on which introductory courses agree. The text was written from scratch with an AI tool, and no accounting textbook was opened.

## Does a new set help? What the research says, and what it leaves open

- **In favour of new questions.** Butler, Black-Maier, Raley and Marsh (2017) let people answer application questions about ideas from a geology lecture, either the same question three times or three different ones. Two days later the second group did better on new examples, in all four experiments. This is the closest match to what the owner asked for. It leaves out what happens here: the learner decides when to start over, has seen the answers, and may come back after minutes or after weeks. It also tests facts and ideas from one lecture, not a skill with fixed rules such as bookkeeping. Only the abstract was read, not the paper.
- **Against reading a second result as progress.** Scharfen, Blum and Holling (2018) write that score gains are usually larger when the identical test is given again, and that people may remember the items. That sentence rests on other studies. Their own meta-analysis, which is about the speed of answers in mental speed tests, could not check it: only 4 of its results came from alternate forms. They also say that they could not tell the causes of the gains apart. So even the source that supports the worry does not measure it.
- **What neither source settles.** Scharfen and colleagues define an alternate test as one that is equally difficult. Nobody has checked that for these two sets. If a learner does better in the second set, the reasons can be learning, an easier set, or having just read the first set's explanations.

The conclusion for Quidence: new questions take away one wrong explanation, remembering the answers, and give more varied practice. They do not turn the second result into a measurement, and no page says so.

Sources: [Butler et al. 2017, abstract](https://scholars.duke.edu/publication/1292911); [Scharfen, Blum and Holling 2018](https://pmc.ncbi.nlm.nih.gov/articles/PMC6480749).

## What was checked

- **Arithmetic and consistency.** `tests/accounting.test.cjs` holds a second key for the new set, written by hand. It checks every entry, all balances and statements for June, the ten entries of July, the sorting round and the twelve lesson questions. It also checks that no question appears in both sets, that a set never names the other shop, and that the two sets have the same length.
- **Changing over.** The tests clear a lesson three times and follow the questions, the report and the export. They load records from before this change, among them a lesson that had already been cleared, and refuse records that name a set that does not exist.
- **Two independent readings.** Two AI readers, one after the other, answered all 51 new questions without the key. All their answers agree with it.
  - The first reader left about 40 comments. The most useful one was not about accounting: in six of the lesson questions the right answer was the only one without a reason beside it, so it could be found without knowing anything. The choices of the new set were rewritten, and a test now looks for this.
  - A bench that is not paid for, a loan from a sister and a private car loan could each be read in two ways. They now name the thing that is meant.
  - One wrong choice gave a true sentence as its reason. A learner marked wrong there could have unlearned something right.
  - Part 3 now says that everything else in the books is right, for both sets.
  - The second reader read the new wording and found one gap, in an event that had just been rewritten. It is closed.
- **The page.** `scripts/test-accounting-browser.cjs` now also starts over in a lesson and in all three parts, reads the dialog, answers the whole second set and comes back to the first, at 1280 and 375 px.

## What is still open

- **No accounting teacher has read either set.** Three readings by AI are not a substitute: readers of the same kind can share a mistake.
- Nobody has compared the new questions with textbooks or problem collections. All 51 are in the source ledger as not cleared.
- **The first set still has the pattern that was removed here.** In 6 of its 12 lesson questions the right answer is the only choice without a reason. Those questions are published, so changing them means new versions beside the old ones. That is a separate step for the owner to decide. The owner decided for it the same day: `review/accounting-first-set-choices-20261229.md`.
- After two rounds the questions repeat.
- No learner has used the second set yet.
