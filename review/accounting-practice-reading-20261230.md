# Practice, part 4: read the statements (30 December 2026)

Course: Financial Accounting, practice. Files: `READ`, `READ2`, `nextFor`, `parseNumber`, `readRight` and `readSlip` in `assets/accounting-books.js`; the view in `assets/books-practice.js`.

## Why

Part 2 of the practice ends with the three statements that the learner has made, and stopped there. Lesson 6 shows how to read statements, but only of two other shops. Now the learner reads the ones that came out of their own books.

## What was added

- Nine questions about each of the two months, 18 in all: which number answers a question; net income out of each $100 of revenue; a comparison with a shop of another size; current liabilities; current assets for each $1 of them; what an event of the next month changes; the biggest reason why cash and net income differ; the owner's work; and what the statements do not say.
- Four of the nine ask for a number that the learner types. Known mistakes, such as counting the loan as due within a year, have a message of their own. It appears with the answer, when the learner asks for it.
- The three statements stay on the page under every question.
- Part 4 opens the month that was finished last in part 2. Somebody who has not kept those books yet can read the statements too, and is told first that they show how part 2 ends.
- The check, the way back to earlier questions and starting over work as in parts 1 and 3.

## Where the questions come from

The rules are the ones of lesson 6. Their sources, and the gaps in them, are in `accounting-lesson-6-20261230.md`; no new source was read, and no accounting textbook was opened. Two of those gaps shaped the questions:

- **The pages about ratios give a formula and a "good" value, and stop there.** Examiners complain that students do the same: they report a ratio without its cause. That is an opinion from marking, not a study. So the ratio in question 5 is followed by a sentence on where the cash came from, and question 7 asks for a reason, not for a number. Both shops look very safe by the ratio, and in both of them most of the money came from the owner and the bank.
- **No page showed how to compare a shop whose owner works in it with one that pays for this work.** Question 8 asks for one subtraction and says why the statements leave this cost out. It does not call the result the "real" net income, because the pay is only an assumption.

No study was found that shows whether reading one's own statements teaches more than reading somebody else's. The part was built because it follows from what the learner has just done, not because of evidence.

## Limits

- A new shop is an unusual case. Nearly all its money comes from the owner and a loan, so the current ratio is very high (6.7 and 8.5), and there is no earlier month to compare with.
- In the comparison of question 3 only revenue and net income of the other shop are given.
- Question 1 names what is to be left out, so only one line of the cash flow statement remains. Without that, two answers could be defended.
- Whether the reason that a learner writes is a good one is not judged. It is saved for a teacher or tutor.
- No accounting teacher has checked the questions, and no learner has been watched using them.

## Reading by a second AI

An AI reader got the events, the statements and the questions without the key. All 18 answers were the same as the key, and it found every number right. It also found claims that were wrong or too strong. These were changed:

- Question 9 asked how much the shop still owes the bank and gave $3,000. With the interest for March it is $3,015, which question 4 had just taught. It now asks about the loan itself.
- Question 5 said that all cash so far came from the owner and the bank. Customers had paid $2,400. It now says that everyday work used up $300 more than it brought in.
- In question 8 a wrong way (adding the cash from everyday work, −$300, to net income) also led to the right answer, $65. The cost is now $320, and that way has a message.
- The same explanation said that the owner "gets no wages", as if such wages would be an expense. It now says that the owner is not an employee.
- $365 is both net income and a known mistake in question 4. The message now covers both.
- Question 4 now says when the loan is due and when the paid repairs will be done.
- The right choice in question 9 was the only one that did not begin with "How much". It does now.
- About ten sentences were made plainer.

The reader went through the changed questions once more and found no wrong number. It named one answer that could still be argued about (a bill that "will never be paid") and seven sentences that could be misread. They were changed as well. Those last changes were read only by the author.

## Saved answers

The other three parts are unchanged, letter for letter; a test keeps a fingerprint of each. A record from before this part opens with all its answers and an empty list for part 4. Nothing is written until the learner does something.

## Tests

- The 18 answers against a key written by hand, and against numbers worked out again from the entries of each month. Every quoted number, what each known mistake gives, and that no mistake counts as right.
- Typed numbers: dollar signs, commas, minus signs, near answers and unreadable ones.
- Which month comes next, records from before this part, and records that do not fit.
- Ten mistakes were planted one after another, among them a wrong total, a wrong key, a wrong quoted number, an answer that is shown at once and old records that are refused. The tests found all ten.
- In a real browser, at 1280 and 320 pixels: both rounds from the finished books to the result, an empty and an unreadable number, a wrong answer with its message, a reload in the middle, going back and starting over.
- `npm test` passes, and so does the browser suite of this course. The run of all 27 browser suites in both fonts is still going.
