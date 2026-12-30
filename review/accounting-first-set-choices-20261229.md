# Financial Accounting: new choices for six questions of the first set, 2026-12-29

## What the owner asked for

In 6 of the 12 lesson questions of the first set, each wrong choice came with a reason ("because …", "so …") and the right one did not. The right answer could be found from that alone. The owner asked for these six to be rewritten (`review/accounting-second-set-20261229.md` had left the decision open).

## What changes for the learner

The six questions ask the same thing, with the same numbers. Their choices are new, and no choice has a reason beside it. The reasons are in the explanation, which opens after an answer is saved. One question also changed: the one about insurance now says that the twelve months start on the day of the payment.

| Question | Right choice | Wrong choices, and the mistake that leads to each |
| --- | --- | --- |
| Lesson 1, first thought: a loan of $2,000 | Assets and liabilities both go up | Assets and owner's equity go up: borrowed money taken for the owner's. Liabilities go up and owner's equity goes down: the cash forgotten |
| Lesson 1, question 1: owner's equity after paying a supplier | $7,000 | $8,000: the smaller debt was counted, and the cash was forgotten. $6,000: the cash was counted, and the smaller debt was forgotten |
| Lesson 2, first thought: profit and cash | Net income $2,000, cash down by $1,000 | Net income −$1,000: only the money that moved was counted. Cash up by $2,000: profit taken for cash |
| Lesson 2, question 2: owner's equity at the end of May | $9,700 | $10,200: the withdrawal forgotten. $8,500: the net income forgotten |
| Lesson 3, question 2: a payment recorded in the wrong account | The totals agree, the bill still shows as unpaid | The totals differ, the bill shows as paid. The totals agree, the bill shows as paid |
| Lesson 4, question 1: insurance on December 31 | $1,800 | $2,400: no adjusting entry. $2,000: two months counted from October 1 to December 31 |

The other questions of the first set, the second set and the practice did not change here. Four of them got a simpler sentence later the same day (below).

## Answers that were already saved

- The first wordings stay in `assets/accounting-content.js` as they were published, and a test holds their fingerprint. Each new version has an id of its own (`accounting-l1-q1-r2`) and names the one it replaces.
- An answer given to an earlier wording counts as an answer to that question. The feedback, the summary and the report show the choices the learner saw.
- After "Clear and start over" the lesson asks its second set, and the time after that the first set with the new choices. If the learner had opened the answer to the earlier wording, the record still says that the answer had been seen, because it is the same question.

## A fault found on the way, also in Integrated Science

Since learners can go back to earlier questions (`review/go-back-and-start-over-20261229.md`), a question that had been reworded opened in its new wording, blank, although the learner had answered the old one. Nothing was lost: the answer stayed in the record and in the feedback. But the page looked as if it had never been given. This was live in Integrated Science, where most questions had been reworded, for learners who had answered them before that.

`assets/course-engine.js` now keeps a question in the wording in which the learner began it, until the lesson is cleared. Going back shows the saved answer and reason, with one line saying that this is an earlier wording. An answer changed there is saved with that wording. An answer that was only begun is kept too. Having looked at a question without answering does not count as beginning it.

## What two blind readings changed

Two AI readers answered the questions without the key: the first read the whole current first set, the second only the six new versions. All their answers agree with the key. Their comments changed more than their answers did.

- **A second pattern.** In the first draft of three of the six, and in one question that was not touched, the right choice shared one half with each of the other two. Someone who looks for the overlap would have found four answers. Now the overlap leads to a wrong choice in the question on the wrong account. In the one on the loan every two choices share one half, although the second reader still saw a weak hint there. The overlap still leads to the right one in the question on profit and cash, and in the untouched one on a bill sent to a customer.
- **A wrong choice that could be read as true.** "Everyday work brought in $2,000 of cash" is what customers had in fact paid. The choices now say whether cash went up or down.
- **A missing fact.** Neither the published question nor the first draft said when the insurance starts. Both readers asked for it.
- **Choices that no beginner would pick.** Two amounts were tried for the question on paying a supplier, the debt that is left and everything the shop has. One reader each called them weak. The question now offers the two half-finished calculations instead.

The last of these edits came after the second reading: the choices of the question on paying a supplier, the wording about cash, and the insurance question with its start date and its $2,000. The amounts are recomputed in the tests, and a third reader has read them since (below).

## Later the same day: three sentences that were hard to follow

The first reader had named three published sentences that a beginner would find hard. The owner asked for them to be made simpler. They are new versions too (content version `accounting-3`), and the published wordings stay for the answers given to them.

| Question | Before | Now |
| --- | --- | --- |
| Lesson 1, question 2, the right choice | A repair that a customer has already paid $150 for and the shop has not done yet | A $150 repair that a customer has already paid for, but the shop has not done yet |
| Lesson 4, first thought | When is the $1,000 revenue? | When does the $1,000 count as revenue? |
| Lesson 4, question 2 | wages that its helper has earned and not yet been paid | wages that its helper has earned but has not been paid yet |

Two things went with them. The first thought of lesson 4 in the second set asked "when is the $120 revenue?" and has the same new wording. In question 2 of lesson 4 one wrong choice still had a reason beside it ("Nothing, because no cash has been paid."); it now reads "Nothing is wrong with them."

A third AI reader answered the whole current first set and the question from the second set, without the key. All 13 answers agree with it. This reading also covers the three questions that had been edited after the second one. The first proposal for lesson 1, "A repair still to be done, for which a customer has already paid $150", was the only wording that this reader would have had to read twice, so it was replaced. The sentence that stands there now has not been read by anybody else.

The practice has two things to sort with a sentence like the one in lesson 1 ("… has paid for and the shop has not done yet"). They are as published: no reader stopped at them.

## 30 December: the very first question in everyday words

The first question of the course is asked before the first lesson. Its choices were made of "assets", "liabilities" and "owner's equity", and the lesson explains these words only in its first two steps. Somebody new could only guess. The owner asked for a version in everyday words. It is the third version of this question (content version `accounting-5`).

| | Before | Now |
| --- | --- | --- |
| Question | A shop borrows $2,000 from a bank. What happens? | A shop borrows $2,000 from a bank. It gets the money today and will pay it back next year. What does the loan change today? |
| Right | Assets and liabilities both go up by $2,000. | The shop has $2,000 more, and it owes $2,000 more. |
| Wrong | Assets and owner's equity both go up by $2,000. | The shop has $2,000 more, and its owner is $2,000 richer. |
| Wrong | Liabilities go up and owner's equity goes down by $2,000. | The shop owes $2,000 more, and its owner is $2,000 poorer. |

- Each choice still says the same thing as before, and a test compares them one by one. The explanation, which opens after an answer is saved, now gives the three words and says what each one means.
- Both earlier wordings stay as they were published. An answer to either one counts, and is shown with the wording it was given to. A question that was only looked at opens in the new wording.
- An AI reader who got only this question, without the course, chose the right answer and found no other choice that could be defended. It read "the two cancel out" in the explanation as if the money or the debt disappeared, and it asked for a clearer meaning of owner's equity. Both were changed, and nobody has read the changed sentences yet.
- It also saw that "richer" and "poorer" mirror each other, so that the third choice looks like the odd one out. This weak hint stays, because it was in the version before as well: two choices say that the shop has more, two say that it owes more, and the right one is the only one that says both. Removing it would mean asking something else.
- That everyday words make a better first question is a judgement. No learner has been watched answering either version.
- The question before lesson 2 spoke of "net income", which no earlier lesson explains. It was changed next (below). The question before lesson 3 asks what "debit" means, which is its purpose, so it stays.

## Later on 30 December: the question before lesson 2

All three choices began with "Net income is …", and lesson 2 is where net income is explained. This is the third version of the question too (content version `accounting-6`). The amounts are the same.

| | Before | Now |
| --- | --- | --- |
| Question | In its first month a shop does $5,000 of repairs. Customers have paid $2,000 of that so far. Its expenses are $3,000, all paid in cash. Which is true? | In one month a shop does $5,000 of repairs. Its customers have paid $2,000 of that, and they will pay the rest next month. The month's rent, wages and other costs are $3,000, and the shop has paid them all. What did the month's work change? |
| Right | Net income is $2,000, and everyday work made cash go down by $1,000. | The owner is $2,000 richer, and the shop has $1,000 less cash. |
| Wrong | Net income is −$1,000, and everyday work made cash go down by $1,000. | The owner is $1,000 poorer, and the shop has $1,000 less cash. |
| Wrong | Net income is $2,000, and everyday work made cash go up by $2,000. | The owner is $2,000 richer, and the shop has $2,000 more cash. |

- **Why not simply "profit".** It is an everyday word, but in everyday use somebody may count only the money received, and then a loss of $1,000 could be defended. Whether the owner is richer can be worked out from lesson 1: money that others still owe you is something you have. The question now also says when the rest will be paid. The explanation gives the word: net income, or profit.
- A test reads the two results out of each choice and compares them with the earlier version. For the right one it also compares them with what the bookkeeping code gives for the same month.
- Another AI reader, without the course, chose the right answer. It called the defence of the second choice weak: whoever counts only cash leaves out what the customers owe. It found four sentences of the explanation loose or hard to follow. Three were changed or left out. "The owner is $2,000 richer" stays, because it is the everyday wording that the question is about. Nobody has read the result yet. It also read the new explanation of the question before lesson 1 and found no sentence wrong or hard to follow.
- **A hint that stays.** In both wrong choices the two amounts are equal, and each of them shares one half with the right one. Somebody who looks only at the form can find the answer. The earlier version had the same weakness. It comes from the two mistakes themselves: counting only cash, or taking profit for cash, gives the same number twice.

## What was checked

- `tests/accounting.test.cjs`: the first wordings are unchanged, the right answers keep their places, every amount follows from the numbers in the question, and no question of either set can be answered from a missing or a lonely reason. Records from before the change load with every answer, finished or half done, and open in the wording they were given to.
- `tests/go-back.test.cjs`: the fault in Integrated Science was first shown by a failing test, then fixed.
- The new accounting tests fail when the old engine or an old choice is put back.
- `scripts/test-accounting-browser.cjs` opens a record from before the change at 320 px, goes back to the first question, and starts over twice to reach the new choices.

## What is still open

- **No accounting teacher has read these questions.** AI readers are of the same kind as the tool that wrote them, and can share its mistakes.
- That a wrong choice stands for a real mistake is a judgement, not a finding. No learner's answers have been looked at. If nobody ever picks a choice, it does not help.
- The choices with amounts still put the right one in the middle in four of the six such questions, counting both sets.
