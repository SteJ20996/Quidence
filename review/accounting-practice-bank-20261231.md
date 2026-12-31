# Practice, part 5: check cash with the bank (31 December 2026)

Course: Financial Accounting, practice. Files: `MAY`, `AUGUST`, `CASH`, `CASH2`, `alone`, `uneven` and `markSlip` in `assets/accounting-books.js`; the view in `assets/books-practice.js`.

## Why

Lesson 7 explains bank reconciliation with one shop and asks six short questions. Its record said that the practice had no reconciliation yet. In this part the learner does the whole comparison, from the search for the lines to two sides that agree.

## What was added

- Nine questions about each of two months, 18 in all. The learner finds the lines that are in only one record; decides what to do about one of them; works out the bank's corrected balance; writes an entry or says what the entries do to net income; works out the new Cash account; finds the line that explains the remaining gap; decides what to do about it; finishes; and says which mistake the comparison would not find.
- A new kind of question. The learner marks lines in the two records themselves, not in a list below them.
- The two months go wrong in different ways, so that the second one is not the first with new numbers. In May the shop wrote $570 for a deposit of $750, so its books are wrong. In August there is a withdrawal that nobody can explain. It turns out to be the bank's mistake, so the bank's side is wrong and the shop writes no entry for it. August also has a check from July that the bank paid only now.
- Known mistakes have a message of their own, which appears with the answer, when the learner asks for it.
- The check, the way back to earlier questions and starting over work as in the other parts. The first round is always May, and after that the two months take turns.

## Where the questions come from

The rules are the ones of lesson 7. Their sources and the gaps in them are in `accounting-lesson-7-20261230.md`. No accounting textbook was opened. Two of those gaps shaped the questions:

- **The two state policies start from the books and end at the bank's balance.** That explains a difference, but it does not show which side is wrong. Here each side is corrected, and the last step is different in the two months: once the books are changed, and once the bank's number.
- **None of the pages says plainly what an agreement does not prove.** The ninth question of each month asks for it: a payment in the wrong expense account, and wages that are owed and not written down.

One rule was needed that lesson 7 does not teach: a check from an earlier month. The New York guide (<https://osc.ny.gov/state-agencies/gfo/chapter-xiv/xiv4c-bank-account-reporting-and-reconciliations>) says to compare the statement with the checks that were still outstanding last time. It does not say what a beginner may ask, whether the shop now needs an entry. The explanation of question 2 for August says so.

### What is known about learners

The record of lesson 7 said that no experiment was found. A second search found more, but it does not settle much:

| Study | What it did | What it does not show |
| --- | --- | --- |
| Arifah and Susanti, *Developing RekonX-AR*, Journal of Educational Management Research 5(4), 2026, <https://doi.org/10.61987/jemr.v5i4.2619>. Read in full where it reports results. | Built an app about bank reconciliation. 20 students tried it, and their answers to a questionnaire were 91% positive. Teachers and students of four schools named comparing the two records as a hard part. | Whether anybody learned more. The authors say themselves that there was no comparison. The paper says that 67.71% of 65 students had difficulties, but no number of students out of 65 gives this share (44 are 67.69%). It is probably an average of ratings, and the paper does not say so. |
| Susilawati, a study at a vocational school in Aimas, Indonesia, 2014, <http://repository.upi.edu/11350/>. Only the abstract could be read. | Compared one class that worked in cooperative groups with one that did not, on this topic. Mean scores afterwards: 84.8 and 75.1. | Whether the groups were the reason. There was one class for each way of teaching, the classes were not chosen by chance, and the design had a test only at the end. The abstract still speaks of an increase of 26% in one class and a decrease of 4% in the other. |
| Gyamfi, *Improving Students' Understanding of Bank Reconciliation Statements*, 2026, <https://doi.org/10.2139/ssrn.6707581>. A preprint; only the title could be read. | Action research, as the title says. | Unknown. |

None of them asks which steps go wrong, or whether learners should find the lines themselves before they calculate. The first study gives a weak reason for it: this step is the one that was called hard. The messages for wrong numbers therefore come from working out what each wrong way of calculating gives, not from watching learners.

## Limits

- Both records are short and tidy. A real statement has more lines, and it usually says more about a withdrawal than the one word here.
- Many small shops hardly use checks. They are here because they show best why two records differ.
- Many small shops in the U.S. record revenue when the money comes in. The questions say that the bills were in the books already, as the rest of the course does.
- Interest that a bank pays, checks that a customer's bank refuses, and checks that are never cashed are left out.
- Question 7 for August says that a shop that waits too long can lose its right to get the money back. It gives no number of days. The time depends on the kind of payment and on the agreement with the bank.
- Question 6 prints the results of questions 3 and 5. The questions come one at a time and a checked answer cannot be changed, so this gives nothing away.
- Whether the reason that a learner writes is a good one is not judged. It is saved for a teacher or tutor.
- No accounting teacher has checked the questions, and no learner has been watched using them.

## Reading by a second AI

Two AI readers got the records and the questions without the key, the second one after the first round of changes. Both gave the same answers as the key to all 18 questions, and both found the printed balances right. These were changed:

- Question 2 for August did not say that the shop had written the check into its books in July. Without that, a second answer could be defended.
- The question about what stays hidden asked what "could still be in the books". The records on the screen show some of these cases to be false, so a learner could answer by looking. It now asks which mistake would stay hidden.
- May had the same gap as the example in the lesson, $90. It is $180 now. With a gap of $270, which was tried first, a wrong way of calculating also gave the right answer.
- The correcting entry of $180 and an entry for the full $750 could both be defended as long as the question did not say that the first entry stays.
- Question 8 for August asked for an amount that question 6 had already printed. It now asks what the shop does about the $85.
- In question 9 for August, a deposit that never reached the bank looks like one that is on its way, so it could stay hidden for a month. The deposit is now from the beginning of the month, and it is in the books.
- About fifteen sentences were made plainer.

The second reader read the changed questions once more and named the last two points of question 8 and question 9, which were changed as proposed. Nobody has read them since.

Not taken over: a sentence that a business may have only two banking days for some payments. The reader was not certain, and no source was checked for it.

One wish was met before it was made: somebody who also marks the two lines of May 12, which are the same deposit with two amounts, is right and gets a sentence about it.

## Saved answers

Parts 1 to 4 are unchanged, letter for letter; a test keeps a fingerprint of each. A record from before this part opens with all its answers and an empty list for part 5. Nothing is written until the learner does something. The lines that a learner marked are saved as they are, right or wrong.

The source inventory had one id for two different questions in nine cases: the questions of part 4 for the second shop used ids that part 1 had already. The inventory now tells them apart, and a test checks that no id appears twice. The ids in saved records did not change.

## Tests

- The two records of each month add up, and every line has its partner in the other record, except for those of the key.
- The 18 answers against a key written by hand, and every number worked out again from the lines. What each wrong way of calculating gives, that it has its message, and that none of them gives the right number.
- Marked lines: missing ones, wrong ones, the deposit with two amounts, and records that do not fit.
- The answer never appears before the learner asks for it, and the two records are there with every question.
- Nine mistakes were planted one after another, among them a wrong amount, a wrong key, a line with a false partner, old records that are refused and an answer that is shown too early. The tests found all nine.
- In a real browser, at 1280 and 320 pixels: May from the empty form to the result, with marks that wait while another part is open, a wrong number with its message, a reload in the middle and going back. August after starting over. The boxes are at least 44 pixels high and wide.
- `npm test` passes on the final text, and so does the accounting suite with the Inter font on the text before the last wording changes. The run of all 27 browser suites in both fonts had not finished when this was written.
