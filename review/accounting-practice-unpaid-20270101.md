# Practice, part 7: plan for unpaid bills (1 January 2027)

Course: Financial Accounting, practice. Files: `UNPAID`, `UNPAID2`, `OWED`, `OWED2`, `WAITING`, `postedEntry`, `postSlip`, `offered`, `entryKey` and `entrySlip` in `assets/accounting-books.js`; the view in `assets/books-practice.js`.

## Why

Lesson 8 explains bad debts with one shop and asks six short questions. Its record said that the rest of the course, its practice included, still takes for granted that customers pay. A learner could read about the three entries, but never wrote one.

## What was added

- Nine questions about each of two shops, 18 in all. Each round follows one list of bills for about six weeks: an estimate, its entry, what the statements show, a write-off, a second estimate, and a customer who pays after the write-off.
- The learner writes the entries: the account for the debit, the account for the credit, and the amount. Five accounts are on offer. Cash and Repair Revenue are among them, because "money is missing" and "the sale did not count" are likely wrong ideas.
- The list of bills, or the two accounts as they are at that moment, is on the screen. The accounts are shown without a balance, because what is left in them is what some questions ask for.
- The two shops do not get the same questions with new numbers. At the bike shop a helper counts a loss twice, and the learner writes the second estimate and the entry that brings a bill back. At the instrument shop the learner works out net income, compares with a shop that made no estimate, finds by how much a helper's second estimate is wrong, and records the late payment.
- Known mistakes have a message of their own, which appears with the answer, when the learner asks for it: the two sides turned around, each account that does not belong in the entry, and the amounts that the usual wrong ways of working give.
- The check, the way back to earlier questions and starting over work as in the other parts. The two shops take turns. This part does not depend on part 2, whose books have no lost bills.
- The page of sample content for a locked course now says seven parts. The record of the course codes describes the day on which it was written, with six parts.

## Where the questions come from

The rules are the ones of lesson 8. Their sources and the gaps in them are in `accounting-lesson-8-20270101.md`. No accounting textbook was opened, and the shops, bills and amounts are invented.

### What is known about learners

Eight wordings about bad debts and the allowance were searched in OpenAlex. They gave 348 works, and the first 200 titles were read. Three more wordings looked for studies of writing and correcting entries; 25 titles were read. Of the works below only the abstract was read.

| Work | What it did | What it does not show |
| --- | --- | --- |
| Halabi, Tuovinen and Farley, *Issues in Accounting Education* 20(1), 2005, <https://doi.org/10.2308/iace.2005.20.1.21> | 93 people learned one topic of introductory accounting on a computer, from worked examples or by solving problems. For people who had never learned accounting, the worked examples were more efficient. For the others there was no difference. | It is one topic, and the abstract does not name it. "Efficient" puts the test result and the effort together, so it does not say that they learned more. |
| Russ and Wasan, *Journal of Accounting and Finance* 25(4), 2025, <https://doi.org/10.33423/jaf.v25i4.7938> | Two sections of one course with the same teacher did the same homework, one on paper and one in an online system. The section on paper did better on the journal entries of the midterm. Over the whole course there was no clear difference. | Two sections are two groups, not many. The abstract does not say how students were placed in them, or what in the online system made the difference. |
| Bloom, 2018, <https://collected.jcu.edu/fac_bib_2018/44> | A teacher reports that students of Intermediate Accounting often have trouble with entries that correct a mistake, and lets them write the wrong entry, the correct one and the correcting one, in this order. | It is the experience of one teacher, with no data. |
| De Franco, *Plato Renovation Company Case*, 2020, <https://doi.org/10.26226/morressier.5f0c7d3058e581e69b05d1e2> | A case in which students estimate the allowance from records of customers: how old a bill is, the season, the place and the economy. | Nothing about learning. It shows how much one fixed percentage leaves out. |

What follows from them, and what does not:

- **None of them compares ways to practice this topic.** Each choice below rests on a study of something else, or on working out what a wrong idea leads to.
- The first study speaks for examples before problems. So the part points to lesson 8 for beginners, and every answer writes the whole entry out. Whether the lesson works as well as the examples in the study is not known.
- The second study is a warning for pages like this one. One possible reason is that a list of accounts lets a student recognize what they should remember. The abstract does not test this. Here the learner also picks from a list, so a good result in this part does not prove that somebody can write these entries on an empty page.
- The third work is the reason for the two questions with a helper's entry. They ask what the mistake does, and not for the correcting entry. That step is missing.

## Limits

- One fixed percentage of everything that customers owe. Older bills are not treated differently, and the allowance never falls below zero. Lesson 8 has the same limits.
- An estimate of this kind hides one mistake by itself. If a write-off goes to Bad Debt Expense instead of the allowance, the next estimate adds that much less, and the month ends with the right net income. So question 7 of the bike shop asks only about the books right after the wrong entry.
- Repair Revenue is never right, and Cash is right only once. Somebody who always takes the allowance gets one of the two accounts right in six of the seven entries. Both accounts, the sides and the amount have to be right, so this alone does not pass any question.
- Some answers can be read from a later screen, for example an entry in the table of the next question. The questions open one after the other, so a learner meets them in the right order. In the second round the first entry is the same one as in the first round.
- Two choice questions of the instrument shop (the sixth and the seventh) can be answered in part by ruling out the others.
- In recent statements the account is often called "allowance for credit losses". Since later the same day step 2 of lesson 8 says so (`accounting-lesson-8-20270101.md`, "The newer name"). This part uses only the older name.
- On a screen of 320 pixels the closed list cuts off the end of "Allowance for Doubtful Accounts". The open list shows the whole name.
- Whether the reason that a learner writes is a good one is not judged. It is saved for a teacher or tutor.
- No accounting teacher has checked the questions, and no learner has been watched using them.

## Reading by other AIs

Four AI readers took part. None of them is an accounting teacher.

- **Two readers without the key** answered all 18 questions as the key does. One of them first tried to answer without any accounting and expected about 16 right, mostly because the numbers can be worked out and later screens show earlier entries.
- **A reader with the key** found no wrong number. It and the other two found these faults, which were corrected:
  - Two questions had a second answer that could be defended. A write-off does not cancel the debt, so "what customers owe" is the same before and after it. The choice now says "what is in Accounts Receivable". And a balance sheet often shows this account after the allowance, so the question about June's statements now says "what customers owe".
  - Stories contradicted themselves. A shop cannot "know" that a customer will not pay, and then be paid. Now it hears that the business has closed and no longer expects the money.
  - The number 45 was a bill, what was left in the allowance, and an answer. A wrong way of working could give the right number. The bills are $55 and $40 now.
  - One message named a mistake that the learner had probably not made, and one gave a reason that sounded like the mistake itself.
  - The instrument shop had been paid for only $400 of the work of a whole month. Its revenue is higher now.
  - The second estimate did not say what its entry is for.
- **A fourth reader without the key** read the 18 questions after these changes and answered all of them as the key does. It pointed out wording that could be misread, such as "right entry" beside a column called "right". After a second round of changes it read the questions again and answered the changed ones as the key does, and the reader with the key recomputed every number and found one sentence that was not true. Nobody has read the last changes of wording since then, in seven questions.

Not taken over:

- "Write the opposite entry" can be solved by looking at question 5. That is the point of it: the bill comes back in the way in which it went.
- A note that the allowance is empty before the first estimate. It would name the account that the learner has to find, and no reader was stopped by it.
- Dates on which the bills are due. They would matter for older bills, which this part leaves out.

## Saved answers

Parts 1 to 6 are unchanged, letter for letter; a test keeps a fingerprint of each. A record from before this part opens with all its answers and an empty list for part 7. Nothing is written until the learner does something. An entry is saved as the learner chose and typed it, right or wrong.

## Tests

- The 18 answers against a key written by hand, and every number worked out again from the bills and the entries by the course's own bookkeeping.
- Every amount that has a message is worked out from the wrong way of working behind it, and none of them is the right number. Every sum and every dollar amount in the texts is checked.
- The choices that compare two states of the books are computed: exactly one of them fits.
- All 20 pairs of two different accounts, for each of the seven entries that the learner writes: only one is right, and each of the others brings a message.
- The answer never appears before the learner asks for it. The two accounts show every entry that is in the books by then, and none that comes later.
- Thirteen mistakes were planted in a copy, one after another. The first time, the tests missed one: a table that was one entry ahead and so showed the answer. A check for this was added, and then the tests found all thirteen.
- In a real browser, at 1280 and 320 pixels: a round from the empty form to the result, with empty and unreadable fields, sides turned around, a wrong amount with its message, a half-written entry that waits while another part is open, a reload in the middle and going back.
