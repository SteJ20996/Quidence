# Practice, part 6: close the month (31 December 2026)

Course: Financial Accounting, practice. Files: `CLOSE`, `CLOSE2`, `CLOSERS`, `closing`, `helped`, `closingEntry`, `closeKey` and `closeSlip` in `assets/accounting-books.js`; the view in `assets/books-practice.js`.

## Why

Lesson 5 explains closing with one shop and asks six short questions. Its record said that nobody practices closing yet, and the practice stopped at the statements. In this part the learner closes the same books that they kept in part 2.

## What was added

- Nine questions about each of two months, 18 in all. The learner marks the temporary accounts; writes the three closing entries; works out the new amount of Owner's Capital; says what the closing changed and what it did not; finds what a helper did wrong; and closes the next month.
- The learner writes each entry: the account for the debit, the account for the credit, and the amount. Cash is among the accounts, because "the money goes into the owner's account" is a likely wrong idea.
- The list of accounts is on the screen and changes with every entry. At the end it shows the trial balance with which the next month begins.
- The two months are not the same questions with new numbers. March asks what an income statement shows after the closing, and a helper debits an account instead of crediting it. June asks for the order of the work, a helper leaves out an entry, and the month after it has a net loss.
- Known mistakes have a message of their own, which appears with the answer, when the learner asks for it: the two sides turned around, Cash in an entry, an entry without Owner's Capital, permanent accounts that were marked, and the amounts that the usual wrong ways of working give.
- The check, the way back to earlier questions and starting over work as in the other parts. The first round is the month that the learner finished last in part 2, so the numbers are known. Without one it is March. After that the two months take turns.

## Where the questions come from

The rules are the ones of lesson 5. Their sources and the gaps in them are in `accounting-lesson-5-20261230.md`. No accounting textbook was opened.

- **No Income Summary.** The lesson closes straight to Owner's Capital and only names the other way. The practice says so in its introduction. A learner whose class uses Income Summary will write four entries instead of three there and get the same amount.
- **"Month-end close" means more at work.** The result page says so. The policy of the University of Missouri System (<https://umsystem.edu/ums/policies/finance/monthly_closing_reporting>) describes it as checking that everything is posted and balanced, adding what is missing, and making the reports. Stanford's page (<https://fingate.stanford.edu/managing-funds/month-end-close>) calls a month closed when all of these processes are complete. Both describe universities, not small shops, and neither says whether the revenue and expense accounts are set to zero each month. So the page says only what the words often mean, and not what a shop does.

### What is known about learners

Nine wordings were searched in OpenAlex. All 160 titles were read, and the abstracts of the works below.

| Work | What it did | What it does not show |
| --- | --- | --- |
| Tonne, *Teaching Merchandising Adjustment and Closing Entries*, Journal of Business Education 29(3), 1953, <https://doi.org/10.1080/08832323.1953.10115575>. Only the title could be read. | The only title in the search that names closing entries. | Unknown. It is more than seventy years old. |
| Putri and Budiyanto, a study at one vocational school in Karanganyar, Indonesia, 2023, <https://proceedings.ums.ac.id/iceiss/article/view/3386>. Abstract. | Interviews and observation. Students had difficulty with analysing and calculating transactions in the journal. | How many students, and whether closing was among the difficulties. The abstract does not name it. |
| Jonick, Schneider and Boylan, Accounting Education 26(4), 2017, <https://doi.org/10.1080/09639284.2017.1292464>. Abstract. | Gave 1,104 students the same questions to type in or to choose from. Many of the wrong answers that were typed had not been expected by the authors of the test. | Anything about closing, or whether typing helps to learn. |

No study was found that compares ways to teach closing, or that says which step goes wrong. The third one gives two reasons for the form of these questions: amounts are typed, because choices would hide mistakes that nobody expected; and a wrong amount without a message of its own still gets the full explanation. The messages come from working out what each wrong way of calculating gives, not from watching learners.

## Limits

- The five expense accounts are one choice in the list, and the learner types only their total. In real books each of them gets its own line. The question says so.
- The temporary accounts are always the last ones in the list. Somebody who notices this can mark them without thinking. The order is the usual one of a trial balance, and the lesson uses it too.
- The amounts of June come from part 2, which is published. Some expenses there have the same amount as the account beside them, such as wages of $360 and wages payable of $360, so the amount alone does not show that somebody took the wrong account.
- In question 7 for March, the list below shows that the revenue is zero. That is the point of the question, but it can also be read off.
- The statement of owner's equity is not named, here or in the lesson. Many courses in the U.S. use it between the income statement and the balance sheet.
- Whether the reason that a learner writes is a good one is not judged. It is saved for a teacher or tutor.
- No accounting teacher has checked the questions, and no learner has been watched using them.

## Reading by a second AI

Three AI readers took part. None of them is an accounting teacher.

- **First reader, without the key:** all 18 answers as in the key, and every table added up. It named two questions whose answer was printed in the list on the same screen, and one that could be read in two ways. The list is gone there, or the question is new.
- **Second reader, with the key, as a teacher would check it.** It found no wrong number. It found these faults, all corrected:
  - The explanation of question 1 said that Owner's Capital is "still true" on the next day. It is not: the closing first brings it up to date.
  - Two explanations said that a trial balance does not find an entry with its sides turned around. The totals do not, but the list does, because only permanent accounts belong in it after the closing. Question 8 of each month is now about this list.
  - Some explanations sounded as if the closing entry made the owner's part larger or smaller. It only moves an amount into the account.
  - Nothing asked for the order of the work. Question 7 for June does now.
- **Third reader, without the key, after these changes:** again all 18 as in the key. The list of jobs in question 7 for June was printed in the right order. Question 8 for March did not say that five short entries are allowed, after question 3 had asked for one. Question 6 had to be read twice, and nothing said why Unearned Revenue is not a temporary account. All four were changed.
- The third reader read the seven changed questions once more and answered them as the key does. It named three unclear phrases in questions 6 and 8, which were changed as well. Nobody has read those last changes since.
- **Two sentences of lesson 5** came up in these readings and were corrected afterwards. The lesson said that Owner's Capital holds what the shop "earned" in earlier months. Everywhere else that word means revenue, so it now says net income. And it did not say what the third reader asked, whether Unearned Revenue is temporary. It now says that it is permanent, and why. The third reader read the new passage, sorted five accounts correctly and worked out one amount; after that, one sentence was split and "revenue minus expenses" was added.

Not taken over:

- Nobody writes the five expense lines one by one. It would be typing five numbers that are on the screen.
- "Withdrawals are an expense" still leads to the right entry in question 4 and to the right amount in questions 5 and 9, because the amount leaves Owner's Capital either way. Only the total in question 3 catches this idea.
- "The closing pays the revenue to the owner" leads to the right entry in question 2. Cash is among the accounts to catch the stronger form of it.

## Saved answers

Parts 1 to 5 are unchanged, letter for letter; a test keeps a fingerprint of each. A record from before this part opens with all its answers and an empty list for part 6. Nothing is written until the learner does something. An entry is saved as the learner chose and typed it, right or wrong.

## Tests

- The 18 answers against a key written by hand, and every number worked out again from the events of part 2. After the closing, Owner's Capital is the same as owner's equity on the balance sheet before it.
- What each wrong way of calculating gives, that it has its message, and that none of them gives the right number.
- The two lists of the helper: each of the four choices is worked out, and only the right one gives the amount that the list shows.
- Entries: sides turned around, a wrong account, a wrong amount, and records that do not fit.
- The answer never appears before the learner asks for it, and the list of accounts never shows the entry that is being asked for.
- Ten mistakes were planted one after another, among them a wrong number, a wrong key, a helper's list without the mistake, old records that are refused and a list that is one entry ahead. The tests found all ten.
- In a real browser, at 1280 and 320 pixels: a month from the empty form to the result, with marks and a half-written entry that wait while another part is open, a wrong number with its message, a reload in the middle and going back.
