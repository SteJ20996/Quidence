## 2027-01-02 · Integrated Science and Financial Accounting: eleven more new "Predict first" questions

- **What:** in science steps 4.1, 5.2, 6.1, 9.1, 11.1, 14.2, 16.1, 18.1, 19.1 and 24.1 and in accounting step 2.4, too, the opening question of the lesson had already given the answer. All eleven have new questions. Eight step texts now hold what the answers need, and the title of 14.2, which gave the new answer away, is changed.
- **Saved answers:** as with the first three, a prediction saved earlier stays with the question it answered and that question's answer. No record is rewritten, and the earlier wordings are frozen by a test. Accounting now has the same protection as science.
- **Checked:** two AI readers answered before they saw the answers. The first read all eleven and rejected the draft of accounting 2.4, which only turned the opening question round; the second read the five that had changed most and found no answer fully given. Twenty-one planted mistakes: one was missed at first, and after one more check all are found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no teacher and no learner has read the new questions, and the sentences changed after the second reading had no other reader. In 9.1 and 16.1 a learner who opens the explanation of the opening question sees part of the way. No study found says whether replacing such questions improves learning. Sources and their gaps: `review/step-questions-2-20270102.md`.

## 2027-01-02 · Integrated Science: 23 "Predict first" questions that the model answered too early

- **What was wrong:** the same as in the three accounting steps below. One model serves all four steps of a lesson, so it can show the answer of a later step before the question is asked. All 23 such questions in Integrated Science are changed.
- **Nineteen keep their question:** the part of the model that answers it waits until the step is predicted, and a line under the model says what will come. "I'm not sure yet" counts as a prediction. Some controls wait, too: the eagles and the recovery plans of lesson 8, for example. A learner who goes ahead finds the parts of the steps before as well.
- **Four have a new question:** 3.4, 11.2, 14.4 and 23.4, where the answer stood in a text or a model that an earlier step needs.
- **Saved records:** predictions saved for the four earlier questions stay with those questions and their answers. No record is rewritten. A lesson that was never opened starts with today's settings of its model; an opened one keeps its own.
- **Checked:** three AI readers saw only what the page shows. The first two found two real faults, the Punnett square of 16.2 and a line about 18.3; after the repair the third read the three changed lessons again and found no answer given away. Of fifty planted mistakes 49 are found; the last one changes nothing on today's pages, and the record says why. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no study was found on hiding a part of a model until it is needed, so no gain in learning is claimed. No teacher and no learner has read the changes. The AI readers also found four older faults (the activities of 3.2, 18.2 and 23.3, and a sentence in lesson 6), which are not changed. List, sources and their gaps: second part of `review/model-answers-early-20270102.md`.

## 2027-01-02 · Financial Accounting: three "Predict first" questions that the model answered too early

- **What was wrong:** the four steps of a lesson share one model. It opens in step 1 and stays, so it can show the answer of a later step before the question is asked. All 96 questions of steps 2 to 4 in Financial Accounting and Integrated Science were checked, and 26 had this fault. The three in accounting are changed: 1.2, 5.3 and 5.4.
- **What changed:** 1.2 and 5.3 have new questions, and the title of 5.3 fits its new one. 5.4 keeps its question; the table that answers it stays closed until step 4 is predicted. In the same model the owner's equity of the balance sheet opens with step 3. "I'm not sure yet" counts as a prediction.
- **Saved answers:** predictions saved for the earlier questions of 1.2 and 5.3 stay with those questions and their answers. No record is rewritten.
- **Checked:** two AI readers who saw only the page gave the intended answers and found none stated beforehand; most sentences they objected to are changed, and the record names the two that are not. Eighteen planted mistakes: one was missed at first, and all are found now. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** 23 questions of Integrated Science had the same fault; they were changed afterwards (entry above). The closest study supports guessing before the answer, but no study found tests an answer that stands among many other numbers, so no gain in learning is claimed. No teacher and no learner has read the new questions. List, sources and their gaps: `review/model-answers-early-20270102.md`.

## 2027-01-02 · Integrated Science: three new "Predict first" questions

- **What:** in steps 7.1, 14.1 and 24.2 the opening question of the lesson had already given the answer. The new questions ask what the magnetic stripes look like on the other side of a ridge, why carbon dioxide is measured high on a mountain in Hawaii, and where the extra hydrogen in seawater comes from. The three step texts now hold what the answers need.
- **Saved answers:** a prediction saved earlier stays with the question it answered and that question's answer, in the step, on the feedback page and in the report; one line says so. No record is rewritten. New predictions note the version of their question.
- **Checked:** an AI reader without the answers read the questions twice, rejected one draft, and then found no answer given away. Six new tests; eleven planted mistakes are all found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** the list of three was not complete. In Integrated Science 4.1, 5.2, 6.1, 9.1, 11.1, 14.2, 16.1, 18.1, 19.1 and 24.1, and in accounting 2.4, had the same fault; they were replaced afterwards (entry above). No teacher and no learner has read the new questions. Record: `review/step-questions-20270102.md`.

## 2027-01-02 · Integrated Science: long step texts split into paragraphs

- **What:** each of the 96 step texts was one paragraph, the longest with 147 words. Fifty steps now have two to four paragraphs, and the longest paragraph has 62 words. The other 46 steps have 60 words or fewer and stay as they were. Each break stands where the text turns to something new.
- **Sentences:** eleven steps had a sentence of more than 36 words. Each is now two or more sentences, with the same facts and numbers. Questions, answers, titles, activities and sources are unchanged, and so is every saved answer.
- **Checked:** a new test limits paragraphs to 65 words and sentences to 36; six planted mistakes are all found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no study found tests paragraph breaks in science lessons on a phone, and the closest one found no gain in reading speed. This makes the page easier to look at; it is not shown to improve learning. Reasons, studies and their gaps: `review/science-paragraphs-20270102.md`.

## 2027-01-02 · Financial Accounting and Integrated Science: an answer after every "Predict first" question

- **What:** every step of the two courses asks for a prediction first (32 questions in accounting, 96 in Integrated Science). Until now the learner then saw only their own words. Once a prediction is saved, or "I'm not sure yet" is chosen, "Want to see the answer?" now opens a short answer and the reason at once. The feedback page of the lesson and the saved report show the four predictions with their answers.
- **Facts before the question:** read in the learner's order, 43 of the 96 science questions used a word, a number or a setup that only the closed text explained. 51 steps now give what the question needs, without the answer. Fourteen step titles and seven lesson goals no longer give an answer away. Reasons, studies and their gaps, and what was left on purpose: `review/step-answers-20270102.md`.
- **Saved answers:** the 128 questions are unchanged, letter for letter, and so is every saved answer. The record gains one entry: that the answer of a step was opened.
- **Checked:** every sum in the answers is worked out again, numbers from a model are compared with the model, and a second key, written separately, holds the meaning of all 128. Three AI readers answered in the learner's order before they saw the answers: two read one course each, and after the corrections a third read both and agreed on 127 of 128; the last one can only be estimated. All planted mistakes are found in the end. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no teacher and no learner has read the answers. No study found asks whether learners who see the answer first read less of the text; this is the main risk. In 14.1, 24.2 and 7.1 the opening question of the lesson already gives much of the answer; they were not replaced.

## 2027-01-01 · Contest Problem Solving: an algebra bank, with eight problems kept back

- **What:** a fourth bank with eight methods, three problems each, the first one a worked example. Eight more problems, one for each method, stand in no unit. They appear only in the last timed set, "New problems, method not named", without titles or methods. Its report names each method afterwards, next to the first tries on the same method in practice. The page now has 104 problems, 32 units and 13 timed sets. The homepage and both knowledge maps name the new bank. Design, studies and their gaps: `review/contest-algebra-20270101.md`.
- **Sources:** every problem was searched for among 896,215 problems of a public collection, and 16 drafts were replaced. The record is `review/source-decisions/2027-01-01-contest-algebra-problems.json`, preliminary and not cleared. A human reviewer should start with problems 30 and 10.
- **Also corrected:** in the report of a timed set the words "points with the ¼ rule" were far too large, and the last line of the homepage still counted 72 contest problems. That line is now worked out from the banks.
- **Saved answers:** the 72 older problems, the 70 questions about methods and every saved answer are unchanged.
- **Checked:** all 32 answers are recomputed from the statements, and a second AI reader without the key agreed on all of them. Fourteen planted mistakes are all found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no learner and no contest teacher has seen the problems. Whether the kept-back problems are as hard as the others is unknown, and one problem for each method is only a hint. No study found asks whether a method that was named in practice is recognized later without its name.

## 2027-01-01 · Contest Problem Solving: choose the method first

- **What:** six rounds, 70 problems from all three banks, mixed. The learner reads a problem and chooses, from four methods, the one to start with; nothing is worked out. A wrong choice gets its reason at once. A link opens the method that fits, the clue that points to it, and why the others do not help. The summary compares finding the method with working it out. Design, studies and their gaps: `review/contest-method-drill-20270101.md`.
- **The wrong methods:** two AI readers tried them on every problem. Several of the first draft turned out to work; they were replaced, and a test keeps them out. Two problems have no method that stands out and are not asked.
- **Saved answers:** the 72 problems and every saved answer are unchanged. The choices have their own place in the record. A timed set marks the problems met in these rounds.
- **Checked:** thirteen planted mistakes are all found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no learner and no contest teacher has used the rounds. The six methods replaced last and the corrected sentences had no other reader. The studies support giving reasons more than mixing, and none shows that choosing well improves contest results.

## 2027-01-01 · Contest Problem Solving: a bank of remainder problems

- **What:** a third bank with 24 problems about the remainder of a very large number: eight methods, three problems each, the first one a worked example, and three timed sets. The page now has 72 problems, 24 units and 9 timed sets, and links to Number Theory. The homepage and both knowledge maps name the new bank. Design, studies and their gaps: `review/contest-remainders-20270101.md`.
- **Sources:** every problem was compared with a public collection of about 900,000 problems, and 18 drafts were replaced because they were too close to one of them or to a standard exercise. Record: `review/source-decisions/2027-01-01-contest-remainder-problems.json`. This is AI-assisted screening and clears nothing; a reviewer should start with problems 6 and 22.
- **On the page:** a power whose exponent is a power is drawn raised twice. On a phone the three bank buttons stand one under the other.
- **Saved answers:** the 48 older problems are unchanged, letter for letter, and so is every saved answer.
- **Checked:** every answer is worked out again by a program. An AI reader without the key agreed on all 24 and found a few sentences that were not exact; they are corrected. Eight planted mistakes are all found. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no learner and no contest teacher has seen the problems, and the tiers are an estimate. The sentences changed after the reader had no other reader.

## 2027-01-01 · Financial Accounting: the eight lessons, read in a beginner's order

- **What:** each step asks for a prediction before its text opens, and 13 of the 32 predictions used a word or a number that only the closed text explained. Fifteen steps now give the facts that the question needs, without the answer. Eight step titles and two lesson goals no longer give an answer away, long texts are split into paragraphs, and about forty sentences are easier to follow. Reasons, studies and their gaps, and what was left on purpose: `review/accounting-readability-20270101.md`.
- **Saved answers:** the 32 predictions and the 48 questions are unchanged, letter for letter. A saved prediction now stands next to the question it answers.
- **Checked:** a new test follows the learner's order and fails when a prediction uses a term that nothing has explained yet. Two AI readers read the whole course, one the old version and one the new. Seven planted mistakes are all found. The 50 accounting tests and `npm test` pass. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no accounting teacher and no learner has read this version, and the last twenty or so sentences had no other reader. In about ten steps only the model, not the text, shows the answer to the prediction. Integrated Science asks first in the same way and has not been checked like this.

## 2027-01-01 · Financial Accounting: lesson 8 names the newer name of the allowance

- **What:** one sentence in step 2: many companies now call the Allowance for Doubtful Accounts "allowance for credit losses" in their annual reports. What it rests on, and its gaps: `review/accounting-lesson-8-20270101.md`, "The newer name".
- **Saved answers:** no question changed, so every saved answer stays as it is.
- **Checked:** the accounting tests (48 of 48) and `npm test` pass. Step 2 was looked at on 1280 and 320 pixels. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no accounting teacher has read the lesson, and the sentence had no other reader.

## 2027-01-01 · Financial Accounting: practice part 7, plan for unpaid bills

- **What:** nine questions for each of two shops (18 in all) that follow one list of unpaid bills: estimate the loss, write its entry, see what it does to the statements, write off a bill, estimate again, and record a customer who pays after the write-off. The learner writes the entries. Two questions show what a helper's wrong entry does. Studies and their gaps, limits, and what the readers found: `review/accounting-practice-unpaid-20270101.md`.
- **Saved answers:** parts 1 to 6 are unchanged, letter for letter. A record from before this part opens with every answer.
- **Checked:** all numbers are worked out again from the bills and the entries. Three AI readers without the key answered all 18 as the key does; a fourth one checked the accounting with the key. They found two questions with a second answer that could be defended, and stories that contradicted themselves; both are corrected. Thirteen mistakes planted in a copy are all found by the tests, one of them only after a check was added. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** no accounting teacher and no learner has seen the questions. No study was found that compares ways to practice this topic. The last changes of wording, in seven questions, had no other reader.

## 2027-01-01 · GitHub checks run on pull requests only

- **What:** the three check workflows no longer run a second time after a merge. In December all 55 merges left exactly the files that the pull request had tested, and the second run took 1,454 of 3,142 minutes. A run can still be started by hand in GitHub (Actions, Run workflow).
- **When to start one by hand:** after a direct push to `main`, or when `main` moved after the pull request's last run. Cloudflare still runs `npm test` before every release.

## 2027-01-01 · Course codes, a pilot for Financial Accounting and the cross-disciplinary projects

- **What:** the owner can lock Financial Accounting with one code, and the cross-disciplinary projects with one shared code, in Cloudflare's settings. Without a code in Cloudflare everything stays open, so this release locks nothing. When a course is locked, lesson 1 and project 1 stay open to everyone. A browser that has entered the code also gets what is added later. Design and limits: `review/course-codes-20270101.md`; the owner's steps: `DEPLOYMENT.zh-TW.md`.
- **Saved answers:** never changed or hidden for good by a lock. Work in a locked part stays in the browser as it is and opens again with the code.
- **Checked:** twelve unit tests, a browser test of a visitor and of a returning learner, and one run in Cloudflare's own runtime. `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).
- **Open:** the repository is public, so the codes protect nothing until the owner makes it private. One code for everyone can be passed on.

## 2027-01-01 · Financial Accounting: lesson 8, customers who never pay

- **What:** an eighth lesson on bad debts: why waiting puts the loss in the wrong month, how a shop estimates it in the month of the work, why writing off a bill is no expense then, and how the next estimate makes up for a wrong one. It has a model of one invented shop that records the same lost bill in both ways, and two sets of three questions. Rules, sources and their gaps, and limits: `review/accounting-lesson-8-20270101.md`.
- **Saved answers:** lessons 1 to 7 are unchanged, letter for letter. Records from all earlier versions open with every answer and an empty lesson 8.
- **Checked:** both months are worked out twice in every state of the model, by the bookkeeping code and by formulas written by hand, and so are the pictures. Eleven mistakes planted in a copy were all found by the tests. Two AI readers without the key answered all six questions as the key does. The first one found a missing explanation in step 4 and four weak questions; they were corrected before the second one read the lesson. The second one found two sentences that were not exact. The last changes had no other reader. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** no accounting teacher and no learner has read the lesson. The practice has no part on bad debts yet. No experiment was found on how beginners learn this.

## 2026-12-31 · Financial Accounting: practice part 6, close the month

- **What:** the learner closes the books that they kept in part 2, nine questions for each of two shops (18 in all): mark the temporary accounts, write the three closing entries, work out the new Owner's Capital, say what the closing changed, find a helper's mistake in the trial balance, and close the next month. Details, studies and their gaps, limits, and what the readers found: `review/accounting-practice-closing-20261231.md`.
- **Lesson 5:** two sentences of step 1 are corrected. Owner's Capital grows by the net income of earlier months, not by all that was earned, and Unearned Revenue is permanent. No question changed.
- **Saved answers:** parts 1 to 5 are unchanged, letter for letter. A record from before this part opens with every answer.
- **Checked:** all numbers are worked out again from the events of part 2. Two AI readers without the key answered all 18 as the key does; a third one checked the accounting with the key. Their findings led to new questions and corrected explanations. Ten mistakes planted in a copy were all found by the tests. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54). The last wording changes had no other reader.
- **Open:** no accounting teacher and no learner has seen the questions. No study was found on how beginners learn closing entries.

## 2026-12-31 · Financial Accounting: practice part 5, check cash with the bank

- **What:** a full bank reconciliation for each of two shops, nine questions each (18 in all). The learner first marks the lines that are in only one of the two records. In the first month the shop's books are wrong, in the second one the bank is. Details, studies and their gaps, limits, and what the readers found: `review/accounting-practice-bank-20261231.md`.
- **Saved answers:** parts 1 to 4 are unchanged, letter for letter. A record from before this part opens with every answer.
- **Also fixed:** nine questions of part 4 shared an id with other questions in the source inventory. The ids in saved records did not change.
- **Checked:** all numbers are worked out again from the lines of the two records. Two AI readers without the key answered all 18 as the key does, and named questions with a second possible answer; they were corrected. The last wording changes had no other reader. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** no accounting teacher and no learner has seen the questions. Three small studies on this topic were found, and none shows which steps go wrong or which order helps.

## 2026-12-30 · Financial Accounting: lesson 7, checking cash with the bank

- **What:** a seventh lesson on bank reconciliation: why a shop's books and its bank statement show different amounts, which side each difference belongs to, which entries the shop then writes, and what an agreement does not prove. It has a model of one invented shop with four choices for what went wrong, and two sets of three questions. Rules, sources and their gaps, and limits: `review/accounting-lesson-7-20261230.md`.
- **Saved answers:** lessons 1 to 6 are unchanged, letter for letter. Records from all earlier versions open with every answer and an empty lesson 7.
- **Checked:** both records are worked out twice in every state of the model, by the bookkeeping code and by formulas written by hand. Eight mistakes planted in a copy were all found by the tests. An AI reader without the key answered all six questions right and found one question with more than one answer; it was corrected. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54). The last changes to the text had no other reader.
- **Open:** no accounting teacher and no learner has read the lesson. The practice part has no bank reconciliation yet. No experiment was found on how beginners learn it.

## 2026-12-30 · Classic appearance: the logo waits for the page's styles

- **What:** on a short page, the dark logo could be chosen before the header had its color, and then be visible for a moment on Classic's dark header. `assets/themes.js` now waits for the stylesheets there too. The themes browser test covers it. Cause and measurements: `review/logo-load-20261101.md`, third follow-up.
- **Changed pages:** 49 pages carry the new version of the script. No text, question or saved answer changed.
- **Checked:** `npm test` passes, and the new test fails without the fix. All 27 browser suites pass in both fonts (54 of 54).

## 2026-12-30 · Financial Accounting: practice part 4, read the statements

- **What:** nine questions about the statements that part 2 of the practice ends with, for each of its two months (18 in all). Four of the nine ask for a number. Known mistakes have a message of their own, which appears with the answer. Details, limits and what the reader found: `review/accounting-practice-reading-20261230.md`.
- **Saved answers:** parts 1 to 3 are unchanged, letter for letter. A record from before this part opens with every answer.
- **Checked:** all numbers are worked out again from the entries of each month. An AI reader without the key answered all 18 as the key does, and named five claims or numbers that were wrong or misleading; they were corrected. The last wording changes had no other reader. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** no accounting teacher and no learner has seen the questions. No study was found on whether reading one's own statements teaches more.

## 2026-12-30 · Financial Accounting: lesson 6, reading the statements

- **What:** a sixth lesson on what somebody can learn from finished statements: net income as a share of revenue, what is due within a year, the way from net income to cash, and what the statements leave out. It has a model of two invented shops and two sets of three questions. Rules, sources and their gaps, and limits: `review/accounting-lesson-6-20261230.md`.
- **Saved answers:** lessons 1 to 5 are unchanged, letter for letter. Records from all earlier versions open with every answer and an empty lesson 6.
- **Checked:** both shops are worked out twice in every state of the model, by the bookkeeping code and by formulas written by hand. An AI reader without the key answered all six questions right; its points were changed, the last three without another reading. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** no accounting teacher and no learner has read the lesson. Reading statements is not practiced in the practice part yet. The page gives no evidence that this order of steps helps, and claims none.

## 2026-12-30 · Financial Accounting: the question before lesson 2 in everyday words

- **What:** its choices all spoke of "net income", which lesson 2 explains only afterwards. It now asks whether the owner is richer or poorer and whether the shop has more or less cash, with the same amounts. The explanation gives the term. Before and after, and why it does not say "profit": `review/accounting-first-set-choices-20261229.md`.
- **Saved answers:** both earlier wordings are kept, and every answer is shown with the wording it was given to. Nothing else in the course changed.
- **Checked:** a test compares both results in each choice with the choice it replaces, and the right one with the bookkeeping code. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** the form of the choices still gives a weak hint, as before. No accounting teacher and no learner has read the new question.

## 2026-12-30 · Financial Accounting: the first question in everyday words

- **What:** the question before lesson 1 used words that the lesson explains only afterwards ("assets", "liabilities", "owner's equity"). It now asks the same thing in everyday words, and its explanation gives the terms. Before and after, and what an AI reader said: `review/accounting-first-set-choices-20261229.md`.
- **Saved answers:** both earlier wordings are kept, and every answer is shown with the wording it was given to. Nothing else in the course changed.
- **Checked:** a test compares each new choice with the one it replaces and fails if a term comes back. `npm test` passes. All 27 browser suites pass in both fonts (54 of 54).
- **Open:** the question before lesson 2 used "net income" before the course explains it; it was changed later the same day (above). No accounting teacher and no learner has read the new question.

## 2026-12-30 · Financial Accounting: lesson 5, closing the month

- **What:** a fifth lesson shows what happens to the books when a month ends: which accounts carry on and which start again at zero, the closing entries that move the month's result into Owner's Capital, why no money moves, and why the statements come first. It has a model of one shop, two sets of three questions, and a line at the end of the practice that leads to it. Rules, sources and limits: `review/accounting-lesson-5-20261230.md`.
- **Saved answers:** the first four lessons did not change by a letter. Somebody who had started or finished the course finds every earlier answer and an empty place for lesson 5.
- **Checked:**
  - Tests work out the entries, the six answers and the mistake behind each wrong amount again, and follow the model through every state. Closing the two months of the practice ends at the owner's equity of their balance sheets.
  - An AI reader without the key answered all six questions right. It found one sentence that was only half true (how the balance sheet reaches the owner's equity before closing) and several unclear ones. They were changed. The last three changes have not been read by anybody else.
  - `npm test` passes. So do all 27 browser suites, with the Inter font and with the fallback font.
- **Open:** no accounting teacher has read it, and no learner has been watched using it. Closing itself is not practiced yet.

## 2026-12-30 · Financial Accounting: three field projects

- **What:** the course now has three multi-step projects. One asks why a studio that makes a profit runs out of cash, one rebuilds a month from a bank statement, and one corrects the statements that a business wants to show to a lender. They have 29 numbers that are checked and 9 written reasons that are saved for a reader. None of them needs debit and credit. Why these three, what was left out, and the limits: `review/accounting-projects-20261230.md`.
- **Shared project page:** a subject without an understanding check no longer gets a link to one, a story can show its facts as a numbered list, and a table can have headings between its rows. No earlier project changed. The project bank is version 10, and saved projects open as they were.
- **Checked:**
  - `scripts/audit-projects.py` works out all 29 numbers again from small sets of books, without the answer key.
  - An AI reader without the key got the same 29 numbers. Two sentences that could be read in two ways, and some that were hard to follow, were changed after that reading. Nobody has read the changed sentences yet.
  - `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. The activity suite failed at first because it counts the activity links on the homepage and there is one more now. The count was corrected and the suite was run again in both fonts. CI runs all suites except the history stress test, which runs only locally.
- **Open:** no accounting teacher has read them, and the page says so. No learner has been watched doing them, so their difficulty is a guess.

## 2026-12-30 · Financial Accounting: three examples before the books are opened

- **What:** part 2 of the practice now offers three short examples first. The first is worked out, the second has one account left to fill in, and the third is the learner's own. They can also be opened in the middle of an event, which waits as it was. Nothing about them is saved or counted, and no published question or saved record changed. Reasons, sources and limits: `review/accounting-worked-examples-20261230.md`.
- **Checked:**
  - An AI reader found no wrong entry. Six points of wording were changed after that reading, and nobody has read the changed sentences yet.
  - New tests check the entries against a key written by hand, and the closing list against all 34 events.
  - `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** no accounting teacher has read them. They do not cover an expense or an amount that has to be worked out.

## 2026-12-29 · Financial Accounting: simpler wording in four lesson questions

- **What:** three sentences that a beginner would find hard to follow are simpler, one of them in both sets. They are new versions beside the published ones, and answers already saved keep the wording they were given to. In one of the four questions a wrong choice also lost the reason beside it. Details: `review/accounting-first-set-choices-20261229.md`.
- **Checked:**
  - A third AI reader answered 13 questions without the key, and all its answers agree with it. One new sentence was then simplified once more.
  - `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font.
- **Open:** no accounting teacher has read either set.

## 2026-12-29 · Financial Accounting: new choices for six questions of the first set

- **What:**
  - In 6 of the 12 lesson questions of the first set the right choice was the only one without a reason beside it, which gave it away. These six have new choices, as new versions beside the old ones. The numbers are the same, and the insurance question now says when the insurance starts.
  - Answers saved with the old choices keep them, in the feedback, the summary and the report.
  - Going back to a question that has been reworded since it was answered now opens the saved answer in the wording it was given to. Until now the new wording came up blank, although the answer was still in the record. This also happened in Integrated Science.
  - Reasons, choices and what two readings changed: `review/accounting-first-set-choices-20261229.md`.
- **Checked:**
  - Two AI readers answered without the key, and all their answers agree with it. The last edits to three of the questions came after the second reading.
  - The new accounting tests fail when the old engine or an old choice is put back. `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** no accounting teacher has read either set. Where the choices are amounts, the right one is the middle one in four of six questions.

## 2026-12-29 · Financial Accounting: new questions after "Clear and start over"

- **What:**
  - The accounting course has a second set of 51 questions: 3 for each lesson, 12 things to sort, 17 events of another invented shop's month, and 10 entries to check in the month after. Starting over leads to the set that was not just used, and the dialog says so beforehand. The time after that the first set comes back.
  - The questions already published, their ids and all saved records are unchanged. A lesson cleared before this change stays with its questions until it is cleared again.
  - Part 3 now says that everything else in the books is right. The meanings of asset and liability beside the choices, and of three accounts, are worded more clearly.
  - Reasons, decisions and what research does and does not support: `review/accounting-second-set-20261229.md`.
- **Checked:**
  - A second key written by hand, for every entry, balance and statement. Two AI readers answered the 51 questions without the key, one before and one after the wording was improved, and all answers agree with it.
  - The accounting browser suite plays the whole second set. `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** no accounting teacher has read either set. In 6 of the 12 lesson questions of the first set the right answer is the only one without a reason beside it, which gives it away. The second set avoids this.

## 2026-12-29 · Going back to earlier questions, and "Clear and start over"

- **What:**
  - In every practice the learner can open earlier questions again and see the saved answer, the reason and our answer. Pages with a run of questions show them as a row of numbers; pages with a few steps have "← Previous step" or clickable step names.
  - Every practice and test has "Clear and start over". It always asks first and says what is cleared and what is kept. Pages that keep several attempts keep the earlier one; pages with a single record delete it.
  - A timed contest set can be started over while it is open. Its report says so, because the problems had been read by then. A cleared lesson keeps one line about which answers had been opened.
  - What clearing does on each page is listed in `review/go-back-and-start-over-20261229.md`.
- **Checked:**
  - New unit tests in `tests/go-back.test.cjs`. The check-flow browser suite now also goes back, clears, and reloads on each kind of question page, at three widths.
  - `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** outside quick rounds the same questions come back, so a better second result may only mean that the answers were remembered. No page claims otherwise.

## 2026-12-29 · Check, a link to the answer, and no required reasons

- **What:**
  - On every page with questions, a written reason is no longer required. The first Check saves the answer and asks for the reason in bold; the second Check goes on with or without one.
  - After the first Check a link, "Want to see the answer?", opens the answer and a short explanation at once. Before, most checks showed answers only in the final report.
  - A reason added after the first Check belongs to the same answer. Reports still show whether an answer was opened first. Earlier saved records load unchanged.
  - Timed contest sets still show no answers until the end, and a wrong bookkeeping entry still names the part to look at again. The full list of differences, and what research does and does not support, is in `review/check-and-answer-flow-20261229.md`.
- **Checked:**
  - The new browser suite `npm run test:check-flow:browser` plays the steps on 26 kinds of question page at three widths, in the standard appearance and one of the other three. It runs in CI.
  - `npm test` passes, and so do all 27 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** learners may now skip reasons. No study found here tests a reason that is asked for once and can then be left out, and Quidence has no site-wide count that would show it.

## 2026-12-28 · Financial Accounting: a pilot of four lessons and a shop's books

- **What:**
  - A new course, `courses/accounting/`, in a new homepage group, Business. The lessons cover what a business has and owes, how the three statements connect, debits and credits, and which month revenue and expenses belong to.
  - The practice has three parts: sort 12 items into asset, liability or neither; keep one month of an invented bike shop's books, 17 events; and find what is wrong in 10 entries of the next month. After a wrong entry the page says which part to look at again: the account, the time, up or down, the side, or the amount.
  - The course is on both maps, in the sitemap (35 addresses) and in all four appearances. The practice keeps its own record in the browser.
  - All 51 questions are in the source ledger as not cleared. The record is `review/accounting-pilot-20261228.md`.
  - The homepage category bar now has eight tabs. In Learning Atlas and Paper Explorer they did not fit at some tablet and laptop widths, so the bar has two rows of four there, or smaller text. The suites of the three illustrated appearances now check the bar itself, and the home map suite compares the roads it draws with the map data.
  - `SEO_SETUP.md` now says that `http` pages are redirected to `https`, and describes how Google adds its own record through Cloudflare.
- **Checked:**
  - `tests/accounting.test.cjs` compares every entry, balance and statement with a second key written by hand.
  - A second AI reader answered the 51 questions without the key, and all its answers agree. Its 19 comments led to clearer wording, above all where an advance payment was called a liability.
  - The new browser suite `npm run test:accounting:browser` plays the lessons and the whole practice. `npm test` passes, and so do all 26 browser suites, with the Inter font and with the fallback font. CI runs all of them except the history stress test, which runs only locally.
- **Open:** no accounting teacher has read the course. The tests show that the numbers add up, not that every event is classified the way a teacher would do it.

## 2026-12-25 · Six topic pages, and the subject name in the course headings

- **What:**
  - Six new pages each explain one idea and sit under the handouts: Gram–Schmidt, least squares, diagonalization, determinants, chi-square tests, and confidence intervals for a proportion. Each has the steps, a full example and five or six practice problems with answers, 32 in all. They link to the matching handout and to the tools on the site. The linear algebra and statistics handout pages list them.
  - The text and the formulas are in the HTML, so the pages work without scripts. `scripts/build-topics.cjs` builds them from `content/topics/`.
  - On 21 course and project pages the small label that names the subject is now part of the main heading. The pages look the same as before.
  - Pages with one fixed address now name it in the HTML. Before, a script added it.
  - The 32 problems are in the source ledger as not cleared. The record is `review/topic-pages-20261225.md`.
- **Checked:**
  - `tests/topics.test.cjs` computes every example and every answer again.
  - A new browser suite, `npm run test:handouts:browser`, checks the nine handout and topic pages in four appearances at four widths.
  - `npm test` passes, and so do all 24 browser suites that CI runs, with the Inter font and with the fallback font. The local history stress test passes too.

## 2026-12-25 · Search setup guide rewritten for the English-only site

- **What:**
  - `SEO_SETUP.md` still described the Spanish version, 26 addresses and manual uploads. It now matches the site: English only, 28 addresses in the sitemap, the three handout pages, and automatic deployment after a merge.
  - The steps for Google Search Console were checked against Google's current help pages.
  - The guide names one open setting for the owner: `http://www.quidence.com` is served without a redirect to `https`. Cloudflare's "Always Use HTTPS" fixes it.
  - A new test compares the guide with the sitemap, so the guide cannot fall behind unnoticed.
- **Checked:** `npm test` passes, and every link in the guide opens. No page of the site changed.

## 2026-12-25 · Handout pages: every handout lists its lessons

- **What:**
  - Each of the 30 handout cards has a list that opens to show its lessons with their pages, 325 in all, and the page where the answers start. Each row opens the PDF at that page.
  - `scripts/check-handout-lessons.cjs` checks every title and page against the PDFs. `npm test` fails when a PDF is replaced and its list has not been checked again.
  - The download and open buttons carry the title of the document in hidden text, for screen readers and search engines.
  - The PDFs are unchanged. The record is `review/handouts-20261224.md`.
- **Checked:**
  - The three pages with the lists closed, one open and all open, at 1280, 360 and 320 px in all four appearances: no overflow, no accessibility problem, no page error.
  - `npm test` passes, and so do all 23 browser suites, with the Inter font and with the fallback font that CI uses. The local history stress test passes too.

## 2026-12-24 · Free handouts and practice exams for calculus, statistics and linear algebra

- **What:**
  - Three download pages, `handouts/calculus/`, `handouts/statistics/` and `handouts/linear-algebra/`, offer the owner's 30 handouts and 10 exams with answers, 47 PDFs in all. They are free, with no sign-in. The homepage and the three subject pages link to them.
  - The PDFs are copied byte for byte from the owner's handouts repository, as the owner decided. This replaces the plan of 2026-12-22 to add a title and a link to page 1.
  - `scripts/build-handouts.cjs` builds the pages from `content/handouts/*.json`, and `--from <folder>` copies the PDFs first.
  - The answers in the calculus and statistics handouts and in the 10 exams were solved again. The owner corrected 23 points in the handouts repository, and the 20 corrected PDFs are copied here. On 2026-12-25 the owner replaced eight problems, which updates five PDFs (Calculus 4, 9, 10 and 12, and Statistics 6). Some optional wording points remain. The record is `review/handouts-20261224.md`.
- **Checked:**
  - `npm test` passes, and all 47 PDFs download as the same file as the original.
  - The three pages at 1280, 360 and 320 px in all four appearances: no overflow, no accessibility problem, no page error.
  - All 23 browser suites pass, with the Inter font and with the fallback font that CI uses.

## 2026-12-22 · Free linear algebra handouts: the download page is built, the PDFs are not added yet

- **What:**
  - A new page, `handouts/linear-algebra/`, offers the owner's eight linear algebra handouts as free PDFs, with no sign-in. The homepage links to it under the course cards in all four appearances, and so does the Linear Algebra page.
  - `scripts/prepare-handouts.py` makes the published PDFs: title, author, subject, language, and one line on page 1 that links back to the page.
  - The static release accepts PDFs only under `handouts/`, and `_headers` lets browsers show them in their own viewer.
  - **The PDFs are not in the repository yet.** Some examples share their numbers with a published textbook, and the owner decides whether to change them first. `tests/handouts.test.cjs` fails until the PDFs are added, so `npm test` fails on this branch on purpose.
  - The record is `review/handouts-linear-algebra-20261222.md`.
- **Checked:** with the PDFs in place on disk; they are not in the commit:
  - `npm test` passes.
  - The page and the homepage link at 1280, 360 and 320 px in all four appearances: no overflow, no accessibility problem, no page error. The download works.
  - All 23 browser suites pass, with the Inter font and with the fallback font that CI uses.

## 2026-12-17 · Algorithms guide: quoted code is set in the code font

- **What:**
  - The line-by-line guide's notes quote the Python, Java and MATLAB listings, but they were set in the reading font. Code read as prose: "MATLAB sets idx = -1 first" showed a hyphen where the site's prose writes "−". Some code was written as mathematics instead ("low + (high − low) / 2"). The fraction renderer drew that Java midpoint as a stacked fraction.
  - The notes in `courses/algorithms/core.js` now mark the code they quote with backticks. 224 of the 294 notes carry 310 marked spans. The guide (`noteHtml()` in `courses/algorithms/app.js`, `.teach code` in `style.css`) sets them in the listing's font, on the listing's grey, and the fraction renderer leaves them alone.
  - Code keeps the listing's characters: seven notes now quote it exactly (`low + (high - low) / 2`, `amount = amount - c`, `u + v - c`, `c stays -1`, `idx was set to -1`, `a[n - p - 1]`, `2 * width`). Two short rewordings let a type stand as code ("`int` values", "`char` values"). Values stated as mathematics stay prose with "−" ("gives 1, …, n − 1").
  - The minus-sign test now reads the notes without their marked code, and skips only the listings (under `code`).
  - The record is `review/algorithms-guide-code-20261217.md`. `review/minus-signs-20261216.md` is updated.
- **Checked:**
  - **A new unit test** checks that marks are closed and that code holds the listing's characters. It also checks that no note leaves code (a name followed by a bracket, or an operator) outside the marks; that check would have flagged 88 of the old notes.
  - **The Algorithms browser suite** checks the guide in three languages: marked code shows in the listing's font, with no backtick on screen, and the Java midpoint is no longer drawn as a fraction.
  - **Planted faults:** a hyphen in a note's prose and an unmarked `best = a[i]` were both reported.
  - Screenshots of eight notes at 1280 and 320 px, before and after: no overflow.
  - `npm test`; all browser suites in Inter and in CI's fallback font.

## 2026-12-16 · Minus signs in text: a test now reads lessons, questions and page text

- **What:**
  - The minus-sign tests read what drawing code produces, so a "-3" typed into a lesson sentence or a new question would not have failed them. A new test in `tests/minus-signs.test.cjs` reads that text.
  - It reads what the static release publishes (`files()` in `scripts/build-static-release.cjs`), so a new page, bank or script is read once it is published:
    - every page's text, reader attributes and search descriptions: 39 pages;
    - every string in the data the pages load (the course `data.json` files, scripts that export their data, ES modules): 131 files, 143,412 strings;
    - the sentences written into the code of every published script: 5,972 sentences in 166 scripts.
  - The rule, `hyphenMinuses()` in `scripts/minus-signs.cjs`, finds a hyphen written as a sign (−3, −x, 10^−3, or before a template's value) or between two terms (x − 2, 3x−2). Hyphens in words, ids, dates and ranges are left alone.
  - **Left out:**
    - code and text areas in pages;
    - ids, stored values and answer keys;
    - the Algorithms listings and their notes, which quote the code.
  - No content changed: the site has no such place.
  - The record `review/minus-signs-20261216.md` has a new section, "Text written by hand", and updated gaps.
- **Checked:**
  - **Planted faults.** Eight faults were put into a scratch copy: a page sentence, a `data.json` prompt, a bank question, an option label, an ES module, a string in a data module's function, a sentence in page code, and a hyphen before a template's value. The test listed all eight. A `<code>` span and an answer key in the same copy were not reported.
  - Unit checks for the rule, the page reader and the script reader.
  - `npm test`; `npm run test:minus:browser`, since the drawing reader it shares changed.

## 2026-12-16 · Minus signs: numbers the pages draw take "−", three formulas read as a book writes them, and tests keep it so

- **What:**
  - The second spot-check listed hyphens used as minus signs in the Pre-Algebra signed-number readouts. A survey of the site found the same fault on 16 pages.
    - JavaScript writes "-" when it turns a number into text.
    - Figures, readouts, slider values, ticks and labels were built straight from numbers, often beside text that writes "−".
  - Every drawing file now writes numbers shown to a reader with "−". Coordinates and path data keep plain numbers.
    - The files: `assets/course-models.js` (`num`, `terms`), `assets/course-graphs.js`, `assets/physics-models.js`, `assets/physics-foundation-models.js`, `assets/quant-models.js`, `assets/foundation-graphs.js` (`shown`) and `intuition/lab.js`.
    - Also the drawing files of Calculus, Think in Motion, Visual Algebra (aa01) and Linear Algebra (ab01).
    - Also the covers built by `scripts/build-course-illustrations.cjs` and `scripts/build-advanced-hub-covers.cjs`.
  - **Three formulas:**
    - Algebra I's legend "y = 2x + -3" is now "y = 2x − 3".
    - The physics legend "x = 4 + (-3)t" is now "x = 4 − 3t".
    - Pre-calculus's (af01) vertex form shows the values substituted, then the simplest form: "y = −2(x − (−3))² + 0 = −2(x + 3)²".
    - Pre-Algebra's "−3 + (−6) = −9" and the matrix guide's "(1) × (2) + (−1) × (1)" keep their brackets.
  - **Unchanged:**
    - Question banks. Their text already used "−", and figures are drawn from the stored numbers, so no new bank versions.
    - Learner answers and drafts.
    - The Number Theory and project answer keys.
    - The Algorithms code listings.
    - Answer parsing.
  - **Found by the new tests, beyond the survey:**
    - Question figures in Foundations, Diagnostics, Projects and saved reports: 19 questions, including matrix descriptions read by screen readers and a payoff table.
    - The Pre-Algebra, Algebra II and Linear Algebra covers on the homepage.
    - An older fault in the Integrated Science fox lab. Since 2026-11-25 the close-up drew its lines with the display formatter ("−2,720"), which SVG cannot read. In 519 of the lab's 1,716 settings, a line that should have shown was missing. Its path data now uses plain numbers.
  - The record is `review/minus-signs-20261216.md`. The spot-check item now has an update.
- **Checked:**
  - **`tests/minus-signs.test.cjs`** (in `npm test`) checks:
    - the course labs, found by what their pages load: 12 pages, 8,638 states;
    - the graphics audit's figures;
    - every question figure, matrix and table that the four pages loading `foundation-graphs.js` can show: 128 drawings.
    - Each check also fails on a true minus in path data or coordinates.
    - The formatter and the three formula rules have unit checks.
  - **`scripts/test-minus-signs-browser.cjs`** (`npm run test:minus:browser`, in CI's Intuition Lab job) drives the Intuition Lab and six module pages through 653 states. It finds the pages by the drawing scripts they load.
  - **Before and after:**
    - On the site before this work (`8473ad8`), the four checks report 2,427, 746, 70 and 2,604 places. On the fixed site they report none.
    - Putting back one old file makes the matching check fail: Intuition's formatter with 129 places, `foundation-graphs.js` with 70.
  - **Tests that expected "-"** now expect "−": new-subjects (sin θ = −1), ad01's flow tests, the graphics audit (−2000) and flow-review's matrix description.
  - **Builds and runs:** `npm test`; Explain's build check; the probability data check; the static build; the source ledger; all 23 browser suites CI runs, with Inter and with CI's fallback font.

## 2026-12-15 · Knowledge map: roads go around labels and an arrow joins connected tabs; the Algorithms route map explains its numbers, and a label moves

- **What:**
  - The second spot-check listed three points on the homepage's knowledge map in Classic: edges through labels, stray "↗" and "·" between the tabs, and route numbering out of order (10, 6, 7).
  - **Roads.** Every road ran from dot to dot, so it crossed its upper place's own label. At 1920 px, 49 (road, place) pairs also crossed other places' labels; over five widths, 469 did.
    - A road now leaves its lower place at the middle of the top edge and enters its upper place at the middle of the bottom edge.
    - When the plain curve would come within 5 px of another place, `roadPath` routes the road around every other place: the cheapest way across an 8 px grid, cut to a few corners and drawn as a smooth curve.
    - Routes are worked out once for each arrangement of the places.
    - Place boxes stay transparent. Filled boxes made a road passing behind one look as if it ended there.
  - **Tabs.** The marks are gone.
    - A map that continues the one before it shows "→" before its tab. The tab draws the arrow itself, with empty alternative text, so screen readers do not read it and a wrapped row never ends in it.
    - Separate maps show no mark.
  - **Numbering.** It is not on the knowledge map. It belongs to the Algorithms course's route map, where each algorithm sits beside or below the ones it builds on, by design.
    - The order stays. At the owner's choice, a line under the map says: "Numbers give the course order; each algorithm sits beside or below the ones it builds on, so a row’s numbers can be out of order."
    - The sentence first proposed said each algorithm sits under the one it builds on. Four of the map's 12 arrows run along a row, and the first row reads 1 to 5 in order, so the line says "beside or below" and "can be".
    - The line shows only with the map. Phones get a list of each level in number order instead, so it hides there.
  - **Route-map labels.** On that same map, "sorted: halve it" and "divide and merge" overlapped at every desktop width. "sorted: halve it" now sits to the left of its edge.
  - The record is `review/knowledge-map-roads-20261215.md`. The spot-check and gap-inventory items now have updates.
- **Checked:**
  - **Unit tests for `roadPath`:**
    - the plain curve;
    - three made-up arrangements: roads keep 4 px from every other place and run inside neither of their own places;
    - a row with no way between its places: the road crosses straight over the row.
  - **Unit test for the route map:** every arrow joins an algorithm to one right beside it or in the row below, as the new line says. Moved two columns away, or above what it builds on, an algorithm makes the test fail.
  - **Browser suites:**
    - The home-map suite checks every road at its eight sizes, two addresses and five chapters.
    - The Algorithms suite checks the route map's words at 1280 and 768 px, and the new line at five widths: under the map where the map shows, hidden on phones.
    - Served the old files, both checks report the old faults.
  - **Builds and runs:** `npm test`; Explain's build check; the probability data check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.
  - **The cartoon map** (Paper, Atlas and Studio), unchanged: measured in the browser at 1920, 1280, 768 and 375 px, none of its 60 roads crosses a card other than its own two.

## 2026-12-15 · Source decisions: st-p02 rechecked, and a test that every preliminary entry matches its item

- **What:**
  - The preliminary source decisions of 2026-10-07 screened 56 items, and each entry asks for a recheck if its item's fingerprint changes. Project st-p02 changed on 2026-10-08, the day after the screening, and its entry was never rechecked: `quidence-projects-4` wrote "Longshore" for "Main" in its table and solution, a name its prompt and fields already used.
  - Its entry keeps the fingerprint it was written for and now has a `current` block, as ge-c01's has: the new version and fingerprint, what changed, and an AI-assisted recheck. Only four strings differ, each where Main became Longshore, so the entry still applies, and the item stays not cleared.
  - `tests/source-decisions.test.cjs` checks all 56 entries against the source inventory: by the reviewed fingerprint, or by the `current` block's, whose version must be the first that holds that definition. A change to one of these items now fails `npm test` until its entry has a recheck.
  - The record is in `review/source-decisions/README.md`.
- **Checked:**
  - The new test passes, and fails as it should with st-p02's block removed or with a wrong version named in it.
  - `npm test`.
  - No page or asset changed, so the browser suites were not rerun.

## 2026-12-15 · Foundations 4 and diagnostic bank 18: three questions that divided by a word use ÷

- **What:**
  - Three published questions divided by a word, which the renderer cannot draw. With the owner's approval they now use ÷, in new bank versions:
    - Foundation ae-f09 (Statistics): "Find z = (score − mean) ÷ standard deviation."
    - Diagnostic ph-c01 (the Introductory physics check): "Use average velocity = displacement ÷ time and average speed = distance ÷ time."
    - Diagnostic ge-c01 (Geometry): "give area(ADE) ÷ area(ABC)".
  - Nothing else in the three questions changed. Answer labels such as "Area ratio ADE / ABC" keep their slash, as the survey decided for labels.
  - Foundations 4 (`cluevera-foundations-4`) and diagnostic bank 18 (`quidence-challenges-18`) carry the changes. Version 3 and bank 17 stay as published, and checks saved with them reopen with the old wording. Bank 17 moved unchanged to `assets/challenge-bank-v17.js`. ph-c01's problem version is `physics-items-2`.
  - ge-c01's preliminary source decision asked for a recheck if its fingerprint changed. The entry now has a `current` block with the new fingerprint and an AI-assisted recheck: only the division sign and the problem version changed, so the entry still applies, and the item stays not cleared. The recheck also found that project st-p02's entry has not matched its item since `quidence-projects-4`. That entry is not rechecked here.
  - A side effect: the note "This earlier saved check keeps its original questions." now shows on the questions of every check saved with foundations 3 or bank 17, on every subject.
  - The record is "Published on 2026-12-15: ae-f09, ph-c01 and ge-c01 in new bank versions" in `review/fraction-survey-20261207.md`.
- **Checked:**
  - `tests/published-banks.test.cjs`: foundations 3 and bank 17 hash as before, and the two new versions have their lines.
  - New unit tests cover both versions and checks saved with the old ones.
  - The source inventory: only the three questions' fingerprints change.
  - `npm test`; Explain's build check; the probability data check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.

## 2026-12-15 · Fractions: a word as numerator or denominator is reworded in lesson and lab text

- **What:**
  - Four sentences wrote a division with a word on one side of the slash, which the renderer cannot draw. They now use ÷, or the learner's own number:
    - Integrated Science, lesson 1, step 2: "for a cube it is 6 ÷ side" (it said 6/side).
    - Introductory Physics, the energy lesson's last hint: "(efficiency ÷ 100) × power × time".
    - Pre-algebra, "Ratios & unit rates": "Check cost ÷ items in two rows."
    - Quantitative Reasoning, lesson 1's lab note: "anywhere from 2 times too small to 2 times too big", with the spread the learner set, instead of "between 1/spread and spread times".
  - All four are lesson or lab text, which saved work does not keep, so no bank version changes. The first wording of Integrated Science question l1-q1 still says "6/side": a learner who answered it sees it with the answer.
  - ÷ follows the site's way of writing computations in prose, as in the algorithms record. ISO 80000-2, as Wikipedia reports it, recommends the slash and advises against ÷. The record says why ÷ is used here all the same, and that no study of how learners read either form was found.
  - Reading the survey's word pairs again found three divisions in published questions that the survey missed: foundation ae-f09 ("(score − mean)/standard deviation") and diagnostic ph-c01 ("displacement/time", "distance/time"). With ge-c01's "area(ADE)/area(ABC)" from item 3, they would need new versions of the foundation and diagnostic banks. They are not changed here.
  - The record is "Changed on 2026-12-15: a word as numerator or denominator is reworded" in `review/fraction-survey-20261207.md`.
- **Checked:**
  - The survey's scan of authored text, on main and after the change: only these sentences go.
  - The source inventory changes only in the hashes of the four files.
  - `npm test`; Explain's build check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.

## 2026-12-08 · Contest problem t02 draws its fraction, in bank version contest-thinking-4

- **What:**
  - The third step of problem t02 said "Both players get total s with chance (count/36)²." It now says "If total s comes up c times, both players get it with chance (c/36)²." The fraction is drawn. It was the last fraction the contest page left as written. Nothing else in the problem changed.
  - Saved contest work reopens with the bank version it was made with, so the change is a new version, `contest-thinking-4`.
    - `contest-thinking-3` stays in the bank's `history`. Its problem 2 is kept whole, as published; its other 23 problems and its timed sets are shared with version 4.
    - Work saved with version 3 reopens with the old sentence. New work uses version 4.
    - Version 3 practice still counts as met before a version 4 set, because the statement and choices are the same.
  - The owner approved the sentence, the rights-review entry and the test rule:
    - The entry for reviewed problem t03, now t02, in `review/source-decisions/2026-12-03-contest-problems.json` names version 4 and the new fingerprint, and says what changed. The outcome stays "kept".
    - No human decision had been recorded (`contest-human-review.json` is empty), so none is undone. Its scope now names version 4.
    - The other 23 entries still name version 3, the version they were written for. `tests/contest-problems.test.cjs` used to require the current version. It now accepts an earlier one only if that version holds exactly the same problem, and the fingerprint must still match the problem as it is now.
  - `tests/published-banks.test.cjs` now covers the contest banks: `contest-thinking-3`, `contest-thinking-4` and `contest-geometry-1`.
  - The record is "Changed on 2026-12-08: contest problem t02 published as contest-thinking-4" in `review/fraction-survey-20261207.md`, with notes in `review/contest-problems-20261203.md`, `review/source-decisions/README.md` and `review/foundation-versioning-20261203.md`. The source inventory is rebuilt: the 24 thinking problems name version 4, and t02 has its new fingerprint.
- **Checked:**
  - Version 3, as kept in `history`, hashes the same as on main before this change, and so does `contest-geometry-1`.
  - A new unit test opens work saved with version 3: it is read, not refused; its set report uses version 3; new practice uses version 4. Naming version 3, or a version that does not exist, in the t02 entry makes the tests fail.
  - The contest browser suite's check for fractions and roots left as written has no exception now. It counts 381 drawn fractions and roots, one more than before.
  - `npm test`; Explain's build check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.

## 2026-12-08 · Home-map browser suite: a failed step says which part stopped answering

- **What:**
  - On GitHub's runners the home-map suite has twice stopped at the map's chapter 1, both times on main:
    - 2026-12-03: the click on the "real" node never finished. Its log ends at "performing click action".
    - 2026-12-08, after pull request 142 was merged: the "real" click finished, but the next click, on the Quidence home link in the header, never found its element. Its log ends at "waiting for locator".
    - That is 2 of the 63 CI runs since 2026-11-20. A re-run of the 2026-12-08 job passed, and main is green.
  - Both logs mean that the page, or the browser under it, stopped answering Playwright. Why is not known:
    - Locally, the map part of the suite ran 159 times without stopping: with Chrome 158 and its headless shell, with the Chrome for Testing 151 headless shell that CI uses, with the CPU slowed down, and four runs at once.
    - A stall of the test process itself gives different logs.
  - So when a step fails, the suite now also prints three things: the longest pause of the test process, whether the page answers a one-line script within 5 s, and whether a new page in the same browser does. Next time this tells a hung page apart from a hung browser or a stalled test process. While the suite passes, nothing changes.
- **Checked:**
  - With the page made to hang just before the click on the home link, the suite stops with the same log as on 2026-12-08 and prints: the test process paused at most 24 ms; the page gave no answer in 5 s; a new page in the same browser answered.
  - The suite passes with Inter and with CI's fallback font.

## 2026-12-08 · Physics: subscripts written as plain letters are drawn, and quantity names decide which letters make a fraction

- **What:**
  - Subscripts written as plain letters are drawn as subscripts: Req is R with eq, Fnet is F with net, tstop is t with stop, v0 is v with 0. They occur only in physics: 26 published bank questions, 9 lessons and their labs, and the Intuition Lab's circuit question (I_total, R_eq).
  - A letter over a letter is drawn as a fraction where the question names both as quantities: I = V/R, V/Req, E = kQ/r², f0 = W/h, a = Fnet/m, Enew/Eold, and also C/n in Pre-algebra and y/A in Exponential Growth. Any other letter over a letter is still read as a unit and keeps its slash (m/s, N/C, N·m²/C²).
  - Where the names live: a published question is never edited in place, so `assets/quantity-names.js` lists each question's names by id, for every version. A lesson has a `quantities` field, like the Intuition Lab's questions. Only the drawing changes. Text, answers and saved records are untouched, and copying or a screen reader still gets "Req".
  - Effect: of 9,435 distinct strings, 93 are drawn differently, and each was read. 15 fractions that main left with a slash are now drawn, and none that main drew is left written. Subscripts make no line taller.
  - Probability needed no names: no letter over a letter and no plain-letter subscript is left there.
  - Source: the AIP Style Manual (4th edition, 1990) sets subscripts flush and word subscripts in roman, as drawn here. It sets quantity letters in italic; the site draws all mathematics upright and still does.
  - Typed text stays as written. With names on a page, the renderer would also draw Req and V/Req in what a learner or a reviewer typed there. Nine places showed typed text without a mark: on the question pages, the number quoted in "Check your number format", an attempt's explanation, a self-check note and review notes; on the reports page, review notes; in lessons, saved step predictions. They were already drawn wherever they held a numeric slash: "2,4/3" showed a stacked 4 over 3. A learner's text now carries `student-work` and a reviewer's note `data-no-frac`. Nothing looks different.
  - The record is "Changed on 2026-12-08: quantity names, and subscripts written as plain letters" in `review/fraction-survey-20261207.md`, with five pictures in `review/fraction-survey-20261207/`. The Intuition Lab record's open item on "I_total" and "R_eq" is marked done.
- **Checked:**
  - `tests/fractions.test.cjs` has two new tests. The new `tests/quantity-names.test.cjs` holds the 16 reviewed fractions the names may draw. `tests/intuition.test.cjs` now accepts a name with a subscript.
  - The Activity browser suite opens a Physics 2 question and the Physics 2 circuits lesson at 1,440 and 320 px.
  - The new `tests/as-written.cjs` checks that typed text sits in an element the renderer leaves alone. Three tests use it, on a Physics 2 question, a project and an Integrated Science lesson, and each failed before the fix. The Activity browser suite also types "2,4/3" into the Physics 2 question and checks that it is shown as typed; this failed before the fix too.
  - `npm test`; Explain's build check; the static build. The source inventory is rebuilt: file hashes, and the Intuition Lab circuit question's fingerprint, since its quantities are part of its definition.
  - All 22 browser suites CI runs passed with Inter and with CI's fallback font, before the typed-text fix and again after it.

## 2026-12-08 · Fractions: a factor before an absolute value; a fraction inside a fraction keeps its slash

- **What:**
  - The fraction renderer (`assets/fractions.js`) now reads a number, or one letter, written right before an absolute value as a factor in the numerator. "E = k|Q|/r²" and "|emf| = A|ΔB|/Δt" in the Physics 2 foundations p2-f06 and p2-f11 are drawn stacked, with k|Q| and A|ΔB| on top. Across 1,342 authored strings with a slash or a root sign, these are the only two drawings that change. No text changes, so no bank version changes.
  - A Greek letter counts as a factor too: "Δ|v|/Δt" is drawn as Δ|v| over Δt, where main left Δ outside the fraction. A longer product before the bars (ab|x|, 3k|q|, k₁|Q|, .5|v|) stays as written, as "kQ/r" does.
  - A fraction inside a fraction keeps its slash. One level of nesting was built, tried on the nine sentences it would change, and dropped:
    - a drawn fraction grew from 34 px to 49–64 px;
    - the inner digits fell to 12.4 px, beside 16 px text;
    - the main bar was less than twice as wide as the bars inside it;
    - with one part nested, the main bar sat 6.4 px above or 8.6 px below the equals sign beside it.
  - Sources: the AIP Style Manual (4th edition, 1990) also slashes a fraction inside a built-up one. OpenStax *Prealgebra* stacks both levels, but in displayed examples in a lesson about complex fractions, which no course here has.
  - Still slashed in the same question: p2-f06 asks "what is Enew/Eold?", a ratio with subscripts written as plain letters. The survey's sorting script read it as a path; it belongs with the subscripts item.
  - The record is "Changed on 2026-12-08" in `review/fraction-survey-20261207.md`, with three pictures in `review/fraction-survey-20261207/`.
- **Checked:**
  - `tests/fractions.test.cjs` covers both sides of the factor rule, and the four nested forms that keep their slash. The factor test fails on main.
  - `npm test`; Explain's build check; the static build. The source inventory is unchanged.
  - The Activity, Contest, English-only, Intuition, Probability and Number Theory browser suites passed with Inter and without it.

## 2026-12-08 · The homepage's Geometry card leads to both Intuition Lab questions

- **What:**
  - On the homepage's course view, the Geometry card's Intuition Lab link now reads "Test your intuition · 2 questions →" and opens the lab's list of Geometry's two questions (`intuition/#course=geometry`). It read "Test your intuition →" and opened the first question only.
  - The list shows only that course's questions, under "Geometry · 2 questions worth investigating", with "Show all 20 questions" in place of the group filters. Inside either question, the breadcrumb's "Geometry" leads back to the list. Courses with one question are unchanged.
  - One link per question on the card was tried first and dropped. Classic keeps every course card the same height at 960 px and wider; the row that holds the link is 56 px, and two links made it 67–84 px, so the themes suite failed. One link of the usual height is the only design that held at every width tested.
  - `assets/course-catalog.js` holds Geometry's two questions (`intuitionQuestions`). The lab finds a course's questions by the course folder in each question's link.
  - The record is "Changed on 2026-12-08" in `review/intuition-views-20261206.md`, with three pictures.
- **Checked:**
  - A unit test checks every course card. A course with one question links to it. Geometry links to the list and says "2 questions", and the lab's own rule finds the same two questions in the same order. The test fails on main.
  - The Intuition browser suite checks the card in all four appearances at 1,280 and 320 px. It follows the link and checks the list, the breadcrumb back and "Show all 20 questions". In Classic at 320 px it runs the accessibility checks on the homepage and on the list.
  - The Intuition, themes and homepage browser suites (ten in all) passed with Inter and without it; the themes suite again finds all 18 course cards as tall as Physics 1. `npm test`, Explain's build check and the static build passed.

## 2026-12-08 · Correction: two of the 2026-12-07 rewordings are published as new versions

- **What went wrong:** two of the rewordings from "Fractions: the contest page draws them…" below changed questions in versioned banks in place: the Physics 2 foundation p2-f08's solution and the physics project ph-p01's prompt. Those source files also build the earlier versions (foundations 1 and 2, projects 4 to 8), so a check or project saved with one of those versions reopened with the new wording, not the wording it was taken with. `review/foundation-versioning-20261203.md` says a published question is never edited in place.
- **What:**
  - `assets/additional-foundations.js` and `assets/physics-bank.js` hold their published text again, byte for byte.
  - The rewordings are new versions: foundations 3 (`cluevera-foundations-3`) changes only the opening of p2-f08's solution; projects 9 (`quidence-projects-9`) changes only ph-p01's relations sentence, and that item's version becomes `physics-items-2`. New checks and projects get the new wording, as since the merge; a saved record shows the wording of its own version again.
  - New test `tests/published-banks.test.cjs`: it keeps a hash of every published version of the foundation, further-check, diagnostic and project banks (30 versions) in `tests/fixtures/published-banks.json`, and fails when one changes or a new version has no line. On main before this correction it names the seven changed versions. The earlier tests compared a version with the next one, both built from the same source, so an edit in place passed.
  - The other three rewordings needed no new version: the Probability project and the Geometry lesson check keep only answers in their records and show the current text; the Pre-algebra label is in a drawing.
  - The record is "Corrected on 2026-12-08" in `review/fraction-survey-20261207.md`, and "Later versions" in `review/foundation-versioning-20261203.md`. The source inventory (`review/source-ledger.json`) is rebuilt: only ph-p01's fingerprint changes.
- **Checked:**
  - The 28 versions published before 2026-12-07 hash the same as with the code before that change.
  - `npm test`; Explain's build check; the static build.
  - Every browser suite CI runs (22), with Inter and without it.

## 2026-12-07 · Geometry's course page links both Intuition Lab questions

- **What:**
  - The Intuition Lab panel on a course page now lists every question for that course, read from each question's `course` field in `intuition/data.js`. The Geometry page lists "Same fence. Same space?" and "Add the three views. Get the area?", each with its own link; it linked only the first.
  - `assets/intuition-links.js` no longer keeps its own table from question to page, which had left out the second Geometry question.
  - With one question, the other 18 pages' panels are unchanged: Algebra I's panel in all four appearances at 1,280 and 320 px is identical to main's, pixel for pixel.
  - The two Geometry links read the same on screen; each link's accessible name adds its question, so a screen reader's list of links tells them apart.
  - The record is "Changed on 2026-12-07" in `review/intuition-views-20261206.md`, with `geometry-panel.webp`.
- **Checked:**
  - The Intuition browser suite opens the 19 course pages at 320 px and checks that each panel links exactly its course's questions, in order, with distinct link names and no sideways scroll; on Geometry it also runs the accessibility checks. With main's script the check fails on Geometry.
  - Every browser suite CI runs (22), with Inter and without it.
  - `npm test`; Explain's build check; the static build.
- **Not done:** the homepage's Geometry course card still has one "Test your intuition →" link, to the first question; the homepage's Intuition Lab view shows both questions as cards.

## 2026-12-07 · Fractions: the contest page draws them, and no sentence mixes drawn and written ones

- **What:**
  - Contest Problem Solving now loads `assets/fractions.js`. Its fractions are drawn stacked and its roots with a bar, in the statements, choices, steps and traps.
  - The renderer reads a number before two or three lowercase letters as one product, so "d = 2ab/(a + b + c)" is drawn like the "ab/(a + b + c)" beside it. Units (3km), ordinals (2nd), times (10am) and sizes (12px) keep their slash.
  - Five sentences that drew some fractions and not others were reworded:
    - Probability: X̄ = X/n;
    - a Physics 2 solution: 1/Req;
    - a Geometry check: Second/first;
    - a physics project: Fnet/m and tstop/2;
    - the Pre-algebra fraction bars' label, now "3 of 4 parts shaded" above the bar, with 3/4 drawn in the readout under it.
  - The record is "Changed on 2026-12-07" in `review/fraction-survey-20261207.md`.
- **Checked:**
  - 1,252 authored strings with a slash: the rule change draws exactly 23 more fractions, all 2ab/… in one Cross-disciplinary project.
  - The 48 contest problems at 320 and 1,280 px: nothing reaches past its box or the screen.
  - The contest browser suite now fails on a slash or root left as written in a problem; it fails with the renderer taken off the page.
  - Every browser suite CI runs (22), with Inter and without it.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - Contest problem t02 keeps "(count/36)²": rewording it changes the fingerprint the rights review recorded, so it needs a new review entry.
  - Sentences that write every fraction with a slash, fractions inside fractions, and subscripts written as plain letters are unchanged.

## 2026-12-07 · Survey: slashes and root signs left as written

- **What:**
  - A survey of where the site still shows "/" or "√" as written, sorted by kind; no page was changed. The record is `review/fraction-survey-20261207.md`.
  - Roots: none is left without its bar on the 38 pages that load `assets/fractions.js`.
  - Contest Problem Solving does not load the renderer: 278 fractions and 50 root signs in 31 of its 48 problems are shown as written.
  - Elsewhere, the renderer's rules leave some fractions written:
    - a letter over a letter outside Intuition Lab (I = V/R, E = kQ/r², X/n);
    - subscripts written as plain letters (1/Req = 1/R1 + 1/R2, Fnet/m);
    - a coefficient before a bracket or bar (2ab/(a + b + c), k|Q|/r²);
    - a word as a numerator or denominator (6/side, 1/spread);
    - about 20 fractions inside fractions, mostly in Probability.
  - In drawings, the only fraction label is the Pre-algebra fraction bars' "3/4 of one whole"; the other 93 visible labels with a slash are units.
  - The earlier records said 76 pages load `assets/fractions.js`; that counted the static build's copies too. It is 38, corrected in `review/intuition-views-20261206.md` and below.
- **Not done:** the choices at the end of the record, from loading the renderer on the contest page to rewording the words, are left for a decision.

## 2026-12-06 · Intuition Lab: only units keep a slash on the explore step

- **What:**
  - Three readout labels and two chart labels were fractions written with a slash that the renderer cannot stack. They are reworded so they need no fraction:
    - waves: "Period / π" is now "Period as a multiple of π", the new case's own words; "Period / original" is now "Period as a multiple of sin x’s period";
    - tosses: "P(0.4 ≤ heads/n ≤ 0.6)" is now "P(40%–60% heads)", as the chart's key already said; in the chart, "n/2 = 50" is now "half of n = 50" and "Exactly n/2 heads" is now "Exactly half heads".
  - The values are unchanged, and "P(exactly n/2 heads)" keeps its stacked n/2.
  - The Intuition browser suite no longer allows any slash on the explore step except the units m/s, m/s² and J/s.
  - The record is "Labels reworded, so only units keep a slash" in `review/intuition-views-20261206.md`.
- **Checked:**
  - A scan of every question's explore step at both ends of the slider, drawing labels included: no slash outside units.
  - The check fails on the old tosses readout label and on the old chart label.
  - Every browser suite CI runs (22), with Inter and without it.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - On a 320 px phone the second waves label takes four lines.
  - A drawing that needs a fraction has to say it in words; drawing a stacked fraction inside a picture would need its own code.

## 2026-12-06 · Intuition Lab: one value to a readout

- **What:**
  - Two readouts held several values separated by slashes, which could be read as division ("100 / 0 / 0", "6 / 4 flips"); on a 320 px phone they also broke across two lines. The melting question now shows Ice (g), Water (g) and Boiled away (g) as three readouts on a row of their own, under Temperature and Energy in. The Quantitative Reasoning question shows "Average wait for HH (flips)" and "Average wait for HT (flips)", each under its pattern's chance. Water is worked out from the other two as shown, so the three always add to 100 g.
  - The Statistics question's drawing wrote "10 / 90" under each bar, and its key "Group 1 / Group 2" had no colours. Each count now sits under its own segment, and the key shows each group's colour.
  - The Intuition browser suite now checks the explore step's text, the drawing's labels included, at both ends of the slider, as it already did the check step: no slash outside a drawn fraction and no root sign outside a drawn root. The exceptions are the units, three readout labels it names ("Period / π", "Period / original", "heads/n") and "n/2" in a drawing's labels. This check found the groups drawing.
  - The record is "One value to a readout" in `review/intuition-views-20261206.md`; pictures are in `review/intuition-views-20261206/`.
- **Checked:**
  - The Intuition browser suite, with Inter and without it. Each new check fails on a broken copy: the old "6 / 4 flips" readout, the old "10 / 90" counts in the groups drawing, "heads/n" taken off the allowed labels and "n/2" taken off the allowed drawing labels.
  - Every browser suite CI runs (22), with Inter and without it.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - The three named readout labels keep their slash. Rewording would remove them ("Period as a multiple of π", "P(0.4n ≤ heads ≤ 0.6n)"), but it changes what learners read, so it is left for a decision. In the tosses row, "heads/n" sits beside a stacked n/2.
  - The renderer draws page text only, so the tosses chart still writes "n/2 = 50" with a slash; the check allows n/2 in any drawing's labels.
  - A group that starts a new row can leave an empty cell at the end of the row before it.

## 2026-12-06 · Intuition Lab: quantity letters named in each question

- **What:**
  - The renderer cannot tell V/R, a quantity over a quantity, from N/m, a unit. A question now lists the letters that stand for its quantities in its data (`quantities: 'V R N'` in `intuition/data.js`). Only those letters make one letter over another a fraction (`assets/fractions.js`), and they apply to the whole question page, not only its formula box. Before, a formula box could only mark all of its letters at once, so the melting formula, which writes J/s, could not use it.
  - A unit test reads every text a learner sees in each question and fails on any slash left outside a drawn fraction, or root sign left outside a drawn root, except the units m/s, m/s² and J/s. It also fails on a listed letter that no fraction needs. The Intuition browser suite checks each question's check step the same way as the page draws it.
  - The record is "Quantity letters, and a check that nothing is left undrawn" in `review/intuition-views-20261206.md`.
- **Checked:**
  - Each check fails on a broken copy: the circuit question without its letters, an extra letter, a spaced counter "3 / 12" and a bare "√ 4" in a formula.
  - Every browser suite CI runs (22), with Inter and without it.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - The checks look at slashes and root signs, not the division sign, and at the questions' data and check step, not the explore step's readouts.
  - Two readouts separate values with a slash ("100 / 0 / 0", "6 / 4 flips"), which can be read as division; a readout for each value would remove the doubt.

## 2026-12-06 · Intuition Lab: the three views; square roots with a bar

- **What:**
  - A twentieth Intuition Lab question, "Add the three views. Get the area?" (Geometry, `views`). A flat panel in a room's corner covers 6 m² of each wall and 3 m² of the floor, seen straight on; its own area is 9 m², not 15, because L² + R² + F² = A². A slider raises the panel's top corner and the readouts show the sum moving while √(L² + R² + F²) stays 9; the new case is 3, 4 and 13 → 12. The scenario and numbers are our own; the idea came from a cartoon the owner shared.
  - The homepage card has its own picture in all four appearances. Paper and Atlas used to draw each card with its subject's picture, so Geometry's two cards would have matched, and in Atlas they repeated three gradient ids. The view counts subjects and questions apart ("19 subjects · 20 questions").
  - Every page that loads `assets/fractions.js` (38 pages) now draws a square root with a hook and a bar over what it covers: a bracketed group (whose brackets the bar replaces), a whole number or one letter. Fractions under a root and roots in a fraction are drawn too. As with fractions, the written text stays in the page for copying, search, screen readers and records.
  - The Intuition Lab page was walked through in all its states. Equations in a formula box no longer run together or break in the middle on a phone; the Quantitative Reasoning and melting formulas, each written as one long sentence, are now separate parts. The Statistics question writes its rates and its formula as fractions, the Quantitative Reasoning formula's fractions are no longer written with ÷, and the circuit formula's V/R and R/N are drawn (`data-frac-letters`); the sphere's detail lines have room.
  - The record is `review/intuition-views-20261206.md`; before and after pictures are in `review/intuition-views-20261206/`.
- **Checked:**
  - `tests/intuition.test.cjs` builds the panel from its corners at every slider value: its sides, that it stays in the room, the three views as polygon areas, their squares adding to 81 and the sum between 9 and 9√3. `tests/fractions.test.cjs` checks what a root covers, nesting, and that all 166 root signs written in the banks, course data and lab data are drawn.
  - The lab's 20 questions through their four steps at 1,280 and 320 px (162 states): no page error, root left without a bar, fraction or root past its box, or sideways scroll. 109 authored sentences with roots in a 288 px and a 640 px column: none wider than its column.
  - Every browser suite CI runs (22), with Inter and without it. The Quantitative Reasoning and melting formulas were rewritten after that run; the Intuition and English-only suites were run again after it, and the lab walked through again.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - Copying a sentence with a stacked fraction gives line breaks around it, as before.
  - The circuit question writes subscripts with an underscore (I_total, R_eq); drawing them needs its own renderer.
  - The Geometry course page links its Intuition Lab panel to the first Geometry question only.
  - In the lab's drawing the symmetric view makes the panel look almost face-on, and its text is small on a phone.

## 2026-12-06 · Art: every choice on a phone

- **What:**
  - The phone-graph suite drew each course lab only with the choices its lesson starts with. It now draws every combination of a lab's choices (the substance, the reaction, the parents, the metal and nonmetal, the object, the circuit), each at its starting settings and with each numeric control at either end: 835 lab states at each width instead of 293.
  - On main, those choices held 62 labels in 16 Integrated Science and Physics 2 pictures that the suite never reported, all at 320 px (one at 375 px too): crossed share labels in the Punnett square, "Mg" on its first electron shell, notes listed under the particle drawings, the mixing thermometers' names wider than the picture with CI's font, among others.
  - Fixed in Integrated Science: Particles, Air crossing a mountain range, the Punnett square, Magnetic stripes and seafloor age, Making an ionic compound and Temperatures before and after mixing (`assets/science-models.js`); Watching the Moon each evening, Pulse after exercise and Energy from burning fuel (`assets/science-investigations.js`). The five crossings and two cramped labels left at 320 px are gone with them.
  - A metal put in the water is now named by its metal alone ("aluminum", not "hot aluminum" and "hot sample"); the Moon picture's foot note, which the caption already opens with, is gone.
  - The older Introductory Physics page (`courses/physics/`) loads the label fitter and is in the suite. It has no finding.
  - The suite's `KNOWN` and `CRAMPED` lists are empty; `LISTED` allows 69 labels a phone moves under a picture (11 added from the choices, 5 no longer listed removed).
  - Before and after are in `review/course-art-20261205/every-choice-*`; the record is "Every choice" in `review/course-art-20261205.md`.
- **Checked:**
  - Every course picture with every choice at 375, 320 and 1,280 px in both fonts: nothing crossed, off the picture, covered or too small, and nothing listed but what `LISTED` allows. On main the same survey reports the problems above.
  - The phone-graph suite with Inter and without it (3,496 pictures, 1,108 crossing checks, 759 scenes with no faint object), with each `LISTED` entry seen in at least one run; in CI its step took 4 min 3 s, against 4 min 2 s on main. The themes and activity browser suites.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - A label the fitter moves onto a filled shape, or against a line, is not reported; four such faults were found by looking at the pictures and fixed (the stripes' marker, an electron of each Making picture, "each" on its arrow, a thermometer's name on its bulb).
  - Some labels listed under a picture at 320 px are axis or stage names a drawing could keep in the picture.

## 2026-12-05 · Art: the shared axes' titles at 320 px

- **What:**
  - The shared axes (`M.cartesian`) draw 26 charts in Algebra I and II, Integrated Science, Quantitative Reasoning and Physics 1 and 2. Their y title was turned up the left side; on a 320 px phone a long one ran off the picture or over the numbers. It now reads across, over the top of the axis, as in the Quantitative Reasoning line charts. Integrated Science lesson 8's view with chance draws its own axes the same way and gets the same change.
  - Two Quantitative Reasoning x titles are shorter ("Share staked each round (%)", "Half-spread (distance from 50)"); Algebra II's amount axis is numbered in fifties; the physics charts give back the margin the turned title needed.
  - On a desktop every chart on the shared axes changes: its y title stands over the axis.
  - The phone-graph suite now also draws Pre-Algebra, Algebra I, Algebra II, Basic Logic and Geometry. Algebra II's chart failed at 375 and 320 px with nothing reporting it.
  - Before and after are in `review/course-art-20261205/shared-axes-*`; the record is the last part of "The phone listing check" in `review/course-art-20261205.md`.
- **Checked:**
  - Every chart on the shared axes, and the islands chart, in every state and every choice, at 375, 320 and 1,280 px in both fonts: nothing crossed, off the picture, covered, too small or listed. On main the same survey reports the problems above.
  - The phone-graph suite with Inter and without it (1,810 pictures, 1,105 crossing checks, 450 scenes with no faint object), with each entry of its lists seen in at least one run; the Quantitative Reasoning, themes and activity browser suites.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - The suite tries numeric controls only; states reached through a choice hold 26 findings with Inter and 36 with CI's font in other pictures.
  - The older Introductory Physics page (`courses/physics/`) does not load the label fitter.
  - Integrated Science still has five crossings and two cramped labels at 320 px.

## 2026-12-05 · Art: the Quantitative Reasoning bar and line charts at 320 px

- **What:**
  - Five Quantitative Reasoning labs (lessons 5, 6, 7, 9 and 11) draw their chart with `bars()` or `lines()` in `assets/quant-models.js`. On a 320 px phone the numbers under the x axis, grown to 12 px, reached up into the bars, the dashed line and the lines along the axis, and the axis title was listed under the picture. The numbers now hang from the axis: they grow downwards and only slide along it. The pictures are 320 units tall instead of 300, so the axis title fits under the grown numbers.
  - Lesson 7's labels "Player 1" to "Player 6", staggered over the bars on a phone, are now 1 to 6 at every width; the axis title already reads "players, in the order they try".
  - The line charts were fixed with the bar charts: the cause was the same, and the suite recorded them together.
  - On a desktop the charts are about 23 px taller, with more space between the numbers and the axis title.
  - The phone-graph suite's lists lose the four crossings, the two covered markers and the five listed axis titles this fixed. Before and after at 320 px are in `review/course-art-20261205/`; the record is the last part of "The phone listing check" in `review/course-art-20261205.md`.
- **Checked:**
  - The five charts in every state the suite draws, at 375, 320 and 1,280 px in both fonts: nothing crossed, off the picture, covered, too small or listed. The same check on main reports the problems, so it does see these charts.
  - The phone-graph suite with Inter and without it (1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object), with each entry of its lists seen in at least one run; the Quantitative Reasoning and themes browser suites.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - Two Quantitative Reasoning charts on the shared axes (Long-run growth, Points per trader) and the Integrated Science charts and scenes still have labels that do not fit at 320 px.

## 2026-12-05 · Art: the two course pictures that did not fit at 375 px

- **What:**
  - **Mixing hot and cold water** (Integrated Science lesson 20): the 10 cm scale bar moves from under the cups to the empty space at the top. Under the cups, the names of the water grown on a phone had shrunk its label to 8.3 px, under the 9 px floor; it is now 12 px, and the picture lists nothing under it on either phone.
  - **Salt crystals from evaporation** (lesson 21): the key's two entries move apart, so "Na⁺" grown on a phone in CI's wider font no longer touches the chloride's circle.
  - The phone-graph suite's lists lose the crossing and the small label these fixed, and the three listed labels of Mixing hot and cold water. Before and after at 375 px are in `review/course-art-20261205/`; the record is the last part of "The phone listing check" in `review/course-art-20261205.md`.
- **Checked:**
  - The phone-graph suite with Inter and without it (1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object), with each entry of its lists seen in at least one run; the two pictures in every state the suite draws, at 375, 320 and 1,280 px in both fonts.
  - `npm test`; Explain's build check; the static build.
- **Not done:**
  - 35 course pictures still have labels that do not fit at 320 px.

## 2026-12-05 · Test: labels a phone lists under a picture

- **What:**
  - **A listing check** in the phone-graph suite. On a phone or a tablet, a label listed under a picture fails unless `LISTED` names it (the picture, the label word for word and, for one listed only at 320 px, that width). The suite reports all such labels together at the end and checks itself first on a made-up long note. In art batch 2, a note under Physics 1 lab 2 was listed in every state on a phone and no check reported it.
  - **Course pictures at the width learners see.** The suite drew each course picture straight into the page: 339 px wide on a 375 px phone, where the course page draws a lab picture 301 px wide and an investigation 272 px (284 px against 246 and 217 at 320 px; 1,072 px against 599 and 771 on a 1,280 px screen). It now draws them in the course page's own containers. Without this, the listing check would not have caught batch 2's note.
  - **Found at those widths:** 36 course pictures with labels crossed by a line, running off the picture, covering each other, too small or listed under the picture, almost all at 320 px (Quantitative Reasoning histograms, Integrated Science charts and scenes). At 375 px: "10 cm" in Mixing hot and cold water is 8.3 px with Inter, and a circle crosses "Na⁺" in Salt crystals from evaporation with CI's font. They are recorded in the suite as waiting for a fix (`KNOWN`, the new `CRAMPED`, `LISTED`); any other fails. Earlier results for the course pictures at 320 px were measured at the wider sizes and do not hold.
  - The record is the last section of `review/course-art-20261205.md`.
- **Checked:**
  - The phone-graph suite with Inter and without it: 1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object; each entry of `LISTED`, `KNOWN` and `CRAMPED` is seen in at least one of the two runs.
  - Every course picture in the suite's states, drawn both ways and reported without stopping; batch 2's first-draft note, put back, is listed and reported.
  - `npm test`; Explain's build check.
- **Not done:**
  - The 36 pictures are not fixed; the two at 375 px come first.
  - The suite copies the course page's containers; it does not check them against the real page.

## 2026-12-05 · Art: the schematic diagrams, physics to textbook conventions

- **What:**
  - **Physics, nine diagrams:** Physics 1 labs 2, 3, 4 and 6 and Physics 2 labs 1 to 5. Carts with wheels on hatched ground, both forces drawn from the middle of the cart; a torque drawing with a rod, an axle, a ball and a curved arrow for the sense; an open tank with the probe's depth as a dimension line; charges as small spheres with their signs; circuit symbols (zigzag resistors, a cell, junction dots); and a ray diagram for the lens, with a biconvex lens, both focal points and the three principal rays meeting at the image. Physics 1 lab 2's drawing is also lesson 2 of the earlier Physics course and changed with it.
  - **Style A on two more:** Integrated Science labs 10 (Earth and the Moon, outlined in ink) and 20 (four thermometers from the kit). Lab 7's seafloor strip gained an ink edge.
  - **Left as data and models:** Integrated Science labs 6, 13, 15, 16, 19 and 21, Quantitative Reasoning lab 8 and Physics 2 lab 7, whose purple and teal mean data or a model.
  - **The kit:** `M.art.ground()` and `M.art.cart()`; in the physics diagrams an arrowhead that shrinks on a short arrow, a dimension line, a charge and a true minus sign.
  - **Found while redrawing:** Physics 1 lab 6 measured the probe's depth from 20 units under the surface drawn; it is now measured from the surface and the description says the depth is to scale. Its note under the tank was too wide for a 375 px phone and was listed under the picture; it is now two lines. Integrated Science lab 19's names ran into its bars on a 375 px phone, with neither check reporting it; the names are now above the bars.
  - **The crossing check's blind spot, fixed:** `labelsCrossedByLines()` also tests points near either edge of a stroke, so a label on an outline half covered by a white shape is reported. The phone-graph suite checks this first on a made-up picture.
  - **Before and after** for the 13 changed diagrams, three also in a second state: `review/course-art-20261205/`. The record is the batch 2 section of `review/course-art-20261205.md`.
- **Checked:**
  - `npm test`; the phone-graph suite with Inter and without it (1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object), run again after the last change; the static build and Explain's build check.
  - The 20 diagrams in 160 states at 1,280 and 375 px: no label crossed or under 4.5:1, no faint object; on a phone only Integrated Science lab 6 lists a label under the picture in one state, as on main.
  - The 20 other browser suites CI runs, in CI's fallback font: all pass.
- **Not done:**
  - No teacher or illustrator has looked at the diagrams.
  - A small image near the lens (5 cm lens, object at 60 cm) is 4 units tall among bunched rays; no enlarged inset is drawn.
  - Integrated Science lab 6's table header breaks inside "Before" on a 375 px phone; it is in the table under the picture and is left for a later fix.
  - The suite draws one control at a time at its ends; 26 further states of the redrawn diagrams were drawn by hand, other combinations were not.

## 2026-12-05 · Art: the 19 pictures of real things redrawn in one style

- **What:**
  - **The owner's three choices,** made from a comparison page of two styles and of the physics conventions: style A, an ink outline round every object and a light tint of its material, with purple and teal kept for data, models and notes; physics diagrams to textbook conventions; and two batches, first the 19 pictures of real things, then the 20 schematic diagrams.
  - **A shared drawing kit,** `M.art` in `assets/course-models.js`: one ink, 42 material colours, outlined and tinted shapes, glass, a thermometer, a stirring rod, arms and fingers, a candle flame, a digital display, and `scene()`, which marks the drawn part of a picture.
  - **Redrawn:** the 16 Integrated Science investigations and Integrated Science labs 3, 5 and 18, at the same sizes and scales. Among them: a forearm and fingers for the pulse, a ring stand and tea light, a hot plate, phones and files, a toy car with an inset three times larger (at true scale it is 16 units long, about 11 px on a phone), bubbles for escaping gas.
  - **Found while redrawing:** lab 3 drew its cloud inside the mountain, with the rain falling through the rock. The cloud is now in the air over the windward slope, with rain on that slope, which is drawn green, and the dry far side tan. The balloon and a bottle cap had been drawn in the colours of data; they are now in their materials.
  - **An object check,** `faintObjects()` in `scripts/accessibility-audit.cjs`: every shape in a scene must reach 3:1 against the paper by its outline or its fill (WCAG 1.4.11). The phone-graph suite runs it on every course picture at its three widths, and first on a made-up scene, so that a check that passes everything would fail.
  - **Before and after** for all 19: `review/course-art-20261205/`. The record is `review/course-art-20261205.md`.
- **Checked:**
  - `npm test`; the phone-graph suite with Inter and without it (1,711 pictures, 1,090 crossing checks, 123 scenes with no faint object); the 20 other browser suites CI runs; the static build and Explain's build check.
  - Every redrawn picture in the lab states the suite does not draw, at 1,280 and 375 px: no label crossed or under 4.5:1, no faint object, and the same labels listed under each picture on a phone as before.
- **Not done:**
  - The 20 schematic diagrams (the physics labs and nine Integrated Science labs) are the second batch, above.
  - No teacher or illustrator has looked at the pictures; whether students recognise the objects more easily is not measured.
  - The object check compares a shape with the declared ground, not with what is under it, and takes `data-tint` on trust. The crossing check missed a label on an outline drawn as stroked circles covered by white ones; the second batch fixed the check.

## 2026-12-05 · Accessibility: the fourth batch, course labs and Vectors' zoomed-out planes

- **What:**
  - **The owner's three choices,** made from a third comparison page:
    - in the course labs, a label a line runs through keeps its place and gets a halo in the picture's colour (`data-gl-halo` on every course picture; the last pass of `assets/graph-labels.js`). A label too light to read on that colour gets none;
    - where Vectors zooms its plane out and the numbers cannot all keep 12 px, it numbers every second grid line, then every fourth, counted from 0, keeping at least two numbers each side of the origin (`data-gl-thin`);
    - a short vector's name stays next to its own arrow: never on it, never nearer another arrow (`data-gl-own`). Where no place is clear, it may cross an axis under its halo and cover one number, which is left out (`data-gl-soft`, `data-gl-yield`), then tries places further out (`data-gl-far`).
  - **Fixed without a choice:** boxes and carts hold their words at 12 px; minutes under an axis hang from it, and Quantitative's line graphs mark their numbers as ticks; circled markers have an opaque halo; the magnetic field's crosses are strokes; lines drawn after a label are drawn first; at a range of 11 or 13 Vectors counts its grid from 0, so both axes have numbers again.
  - **Changed from the page:**
    - the 22 pictures besides the 10 the page tried were done the same way, and where a halo was not the right fix (letters reaching another label or out of their box, a light label, a halo that would hide part of the data), the picture was redrawn;
    - the numbers' thresholds are measured in the page's font: at 320 px a number every 2 units up to a range of 11, every 4 at 13, and at 12 with Inter;
    - a name makes at most one number give way in every stage: in a wider font at 320 px, "your vector" had covered two.
  - **The phone-graph suite** checks the course labs for crossings (259 pictures at each of 375, 320 and 1,280 px); Vectors at seven more coefficient pairs, reaching 7 to 13 (numbers 12 px, at least four an axis, evenly spaced on grid lines); and every Vectors state for a name on its own arrow, nearer another arrow, or making more than one number give way. The list of names known to lie on an arrowhead is gone. A run checks 1,711 pictures and makes 1,090 crossing checks.
  - **Before and after** for each of the 32 course-lab pictures that had a crossed label: `review/accessibility-batch4-20261205/`.
- **Checked:**
  - `npm test`; the phone-graph suite with Inter and without it; the 20 other browser suites CI runs; the static build and Explain's build check.
  - Every Vectors drag state again (4,056 pictures): no label crossed, no name over an arrowhead, on its own arrow or nearer another arrow. On the 516 zoomed-out pictures every number is 12 px.
  - What the own-arrow rule cost: with Inter 7 names are smaller, none larger; without Inter 7 smaller and 5 larger. The smallest name is unchanged (9.7 and 8.3 px). One number is left out in 12 phone pictures with Inter and 18 without.
  - What the halos cover: with Inter at 375 px, 722 course-lab labels get one, but a line runs through the letters of only 12 (the illustration notes, the lens's "Image" and "Object", the torque's radii); for the rest a line reaches the label's box, mostly a grid line beside a number.
- **Not done:**
  - The course-lab illustrations (arms, beakers, heaters) are drawn as before; the owner asked for a batch to redraw them, after which the same checks run again.
  - A halo leaves a line visible between letters, and a label over a curve hides a short stretch of it. No one with low vision has looked at the halos.
  - Phones' own system fonts are not checked; the suites run with Inter and with CI's fallback.

## 2026-12-04 · Accessibility: the third batch, Think in Motion and Vectors

- **What:**
  - **The owner's three choices,** made from a second comparison page:
    - Think in Motion's "t (min)" sits under the time numbers, where no line reaches it. The picture is 44 units taller (viewBox 600 × 380), not the 20 the page showed, so that it keeps 12 px on a 320 px phone in a wider font;
    - Vectors leaves out the "0" at the origin while the plane is drawn narrower than 286 px, as on 320 and 340 px screens (`data-gl-hide-below` in `assets/graph-labels.js`);
    - the names of Vectors' arrows and target keep clear of the arrows, the axes, the target and the handle, trying places around their point (`data-gl-clear`; `data-gl-spots` given partly in font sizes), and the axis numbers are drawn over the vectors with a halo.
  - **Fixed without a choice:** the first Vectors task's description named its arrow u, which the picture names v; Think's time line starts under "v (m/s)"; the numbers under Vectors' x axis sit 3 units lower, so their halos leave the axis whole.
  - **Found by checking every state:**
    - Vectors' plane was wider than the square drawn in it on a tablet or a computer: a click on (5, 0) set (3, 0) at 768 px and (4, 0) at 1,280 px, and labels were fitted for a bigger picture. The plane now limits its width.
    - The follow-up tasks had never been checked: in three of the five, u passed the "1" on an axis.
    - The fitter now gives names a last resort (clear of arrowheads, the target and the handle only, then a halo where a line still crosses them), places them after the numbers and axis letters, measures arrowheads as triangles, and keeps them at 11 px or more on a wide screen.
  - **The phone-graph suite** checks Think in Motion at every step of its slider (101 in each stage), and Vectors in every task and follow-up task, at 15 endpoints clicked with the mouse (each click must set its point) and at 11 coefficient pairs, at 375, 320 and 1,280 px and on a 768 px tablet. The list of known crossings is empty. A run checks 1,683 pictures and makes 1,050 crossing checks, up from 222.
- **Checked:**
  - `npm test`; the phone-graph suite with Inter and without it; the 20 other browser suites CI runs; the static build and Explain's build check.
  - Every Vectors task as it opens at eight widths in both fonts (208 pictures), and every endpoint and coefficient pair a learner can set, at 320 and 375 px in both fonts, 768 and 1,280 px (4,056 pictures). No label is crossed.
- **Not done (the fourth batch, waiting for choices):**
  - Vectors' zoomed-out planes on a phone: when a long vector zooms the plane out to 7–10, its numbers are 6–8 px at 320 px, and 7.5–11 px at 375 px from 8 up; at an odd number above 10, no number is drawn on either axis.
  - Names of short vectors over the edge of an arrowhead on a phone: "your vector" in the fourth task at (1, 0) or (1, 1), and "au + bv" at a = 0, b = 0.5 (9 of the 4,056 drag pictures, all at 320 or 375 px). The arrowheads still show their direction; the test lists these as known.
  - The course labs: 125 crossed labels at phone widths.

## 2026-12-04 · Accessibility: the second batch, labels crossed by lines

- **What:**
  - **The owner's four choices,** made from a comparison of each case:
    - numbers under a horizontal axis grow downwards on a phone (`data-gl-hang` in `assets/graph-labels.js`): Explain's Linear Algebra, Statistics and Algebra II, and Think in Motion's time axis;
    - the "0" at the origin sits at its lower left, right-aligned: the Matrix guide and Explain's Linear Algebra;
    - a halo for Explain's Statistics caption;
    - Geometry's area label goes inside the rectangle where it fits, else to its left, else under it (`data-gl-within`, `data-gl-spots`).
  - **Fixed without a choice:** Explain's key under the Linear Algebra picture is a list that wraps; circled markers go on their label's own line first and clear of straight lines; the "y" on Explain's Linear Algebra picture, the Matrix guide's point label and "2 up", and the arrowhead of the Vectors x axis keep clear of the lines and numbers beside them.
  - **A crossing check.** `labelsCrossedByLines()` in `scripts/accessibility-audit.cjs` lists the labels a visible line runs through, from each letter's ink. The phone-graph suite runs it at 375, 320 and 1,280 px: every subject and control of Explain and its new case, Think in Motion along its time slider, every Vectors task and every step of the Matrix guide, 222 checks a run. On the same states it checks that hung numbers never rise, that Geometry's area label stays clear of the rectangle and that Explain's key never overlaps.
  - **Found by the check and fixed:**
    - "T(v)" at angle 0 on Explain's Linear Algebra picture;
    - "e₂ = (0, 1)" against the y axis in the Matrix guide, in a wider font;
    - an overlap the fitter made when it gave a row of axis numbers one size (Integrated Science's warming graph at 375 px).

    Phone widths in the suite now draw two device pixels to a CSS pixel, as phones do; at one, rounding hid the overlap and showed a crossing that is not there.
- **Checked:**
  - `npm test`; every browser suite; the phone-graph suite with Inter and without it.
  - Every value of every Explain control (213 states) at three widths, with and without Inter: no label is crossed.
  - Screenshots before and after: Geometry at 320 px with widths 7 and 8, and "T(v)" and "e₂ = (0, 1)" in a wider font.
- **Not done (the third batch, waiting for choices):**
  - Think in Motion's "t (min)": the time line reaches it at the end of the ride, and the new case's curve ends at it.
  - Vectors at 320 px: the "0" at the origin.
  - Vectors: a vector set by a task's numbers can run through a number or the other vector's name (tasks 2 and 6, and the first task's "1" in a wider font). The fitter moves labels away from labels, not from lines.
  - The course labs are not held to the crossing check yet: 125 crossed labels at phone widths in Integrated Science, Quantitative, and Physics 1 and 2.

## 2026-12-04 · Accessibility: the first batch of fixes, and a shared check in the browser tests

- **What:**
  - **A full audit.** The landmark work below ran every axe-core rule on the homepage only. This audit ran every rule on all 39 pages in all four appearances at 1,440 and 375 px, again after clicking through each page, and measured from the screen the text axe-core cannot judge (over pictures, gradients and layers). It found ten items to fix, and 53 labels that lines run through. The record is `review/accessibility-audit-20261204.md`.
  - **The ten items:**
    - Algorithms on a phone: the flowchart and the code scroll sideways but could not be reached by keyboard. Each joins the tab order while it is wider than its box, so the arrow keys scroll it. The trace table and the code are named groups.
    - Text under 4.5:1, now above it: tick numbers in Vectors, Matrix and Coordinate Geometry; Coordinate Geometry's "S (9, 7)"; Matrix's teal numbers and guide note, and the orange results across Linear Algebra; Explain's small review labels and the purple payoff in Game Theory; Atlas's "Bring your curiosity"; Studio's "Saved requests and sharing", seen only with its panel open.
    - Intuition Lab: the card titles are h2, after the page's h1; the filter buttons are a group named "Filter explorations by subject".
    - Course tables whose top-left corner was an empty header cell, Applied Statistics among them, use a plain cell there. The fix is in `assets/course-graphs.js`, so it covers every course table drawn there.
  - **More of the same kinds**, found while fixing (details in the record): contest figure notes; the status line under the answer box in Foundations, Diagnostics and Projects (Classic and Atlas); two colours in Cross-disciplinary; Integrated Science labs on phones, where the label fitter now grows a numbered disc with its number and keeps a reading inside its display (`assets/graph-labels.js`); the Paper homepage pictures; heading order on the homepage Intuition view, in Coordinate Geometry projects and in the Cross-disciplinary lab on phones; names on step tabs and other groups in five activities; and parts of Algorithms and Matrix that scrolled sideways at 320 px.
  - **A shared check.** `scripts/accessibility-audit.cjs` checks a page state for text contrast (including SVG text over shapes, halos, gradients and the paper texture), parts that scroll but cannot be reached by keyboard, names on elements whose role takes none, skipped heading levels and empty header cells. Eleven browser suites run it, from every page in four appearances (themes) to every stage of the Intuition Lab and every step of Coordinate Geometry and Cross-disciplinary.
- **Checked:**
  - `npm test`; every browser suite, with Inter and without it (CI has no Inter).
  - The shared check, run by a click crawl over 3,254 states of the pages before this change, found 138 problems, all ten items among them; on the fixed pages the same crawl finds none.
  - The ratios before and after each colour change are in the record.
- **Not done:**
  - **Labels crossed by lines (the second batch).** 53 labels on Explain, Think, Vectors and Matrix have dark enough colours, but an axis or a grid line runs through them. Whether each picture gets a halo or moves its label waits for a look at the pictures. (Done in the second batch, above.)
  - The check does not see shapes drawn after the text, and does not judge text over photographs, hover and focus colours, or states reached only by typing.
  - The suites run with Inter and with CI's fallback font, not with San Francisco, Roboto or Segoe UI; the Matrix overflow at 320 px failed the check only with a font other than Inter.
  - No one has used these pages with a screen reader, or with only a keyboard from start to finish.

## 2026-12-04 · Homepage landmarks, and a skip link on every page

- **What:**
  - **Homepage landmarks.** The findings left open on 2026-12-04 are fixed in all four appearances:
    - each appearance's closing links (the records note, the Quidence motto and the Qidolab link) sit in a complementary landmark named "More from Quidence": a new `aside` around Classic's Qidolab card (`index.html`), and the Paper, Atlas and Studio footers made by `assets/paper-home.js`, `atlas-home.js` and `studio-home.js`;
    - Classic: "Knowledge Map" names only the outer map section; the map shell inside it is no longer named (`index.html`, `assets/knowledge-map.js`), and the map guide is a plain block instead of a complementary landmark nested inside the map;
    - Atlas: a course group emptied when Atlas moves its cards into its own groups stops being a named region, so "Computer Science", "Contest Preparation" and "Cross-disciplinary Projects" are no longer named twice. Its name comes back when another appearance puts the cards back (`assets/atlas-home.js`).
  - **Other homepage findings from a full axe-core run**, all there before this change:
    - the six course grids had an `aria-label` on a plain `div`, which assistive technology may ignore and which repeated the group heading; the labels are gone (`scripts/build-course-home.cjs`, then `index.html` rebuilt);
    - Paper and Studio hid the course view's heading, "Choose from Subject Blocks", so the course card headings (h3) came straight after the page h1. The heading stays hidden on screen but is read by screen readers; its paragraph stays hidden (`assets/cartoon-home.css`);
    - Studio: "More options & sharing" on the tinted request panel (4.45:1) and the course labels on the pink map nodes (4.47:1) were just under 4.5:1. Both use a slightly darker shade, `#4a636f` (4.89:1 and 4.90:1; `assets/geometric-studio.css`).
  - **A skip link on every page.** Only Coordinate Geometry had one; elsewhere a keyboard passed 4 to 17 tab stops at 1,440 px (1 to 14 on a phone) (the records banner, the appearance bar and the page header) before the content. `assets/themes.js` now puts "Skip to content" first on every page that lacks one. It moves focus to `<main>` without changing the address, because the homepage, Contest Problem Solving, Explain and the Intuition lab keep their state after "#". It is off screen until focused (`assets/appearance-layout.css`).
- **Checked:**
  - `npm test`; every browser suite CI runs, and Coordinate Geometry's.
  - The theme suite now presses Tab, Enter and Tab on all 39 pages in all four appearances: the skip link shows on screen, the next stop is inside `<main>`, and the address is unchanged.
  - The Studio suite checks, in each appearance, the "More from Quidence" landmark, the one "Knowledge Map" name, which course groups are named and the course view heading, and in Studio the contrast of the two texts above. Both new checks fail on the code before this change.
  - axe-core 4.10: the landmark rules on all 39 pages at 1,440 and 375 px in all four appearances find nothing; every rule on the homepage's default, course and map views at both widths in all four appearances finds nothing.
  - Full-page screenshots of the homepage before and after, in all four appearances at both widths: only the Studio "More options & sharing" text changed.
- **Not done:**
  - Automated checks find only part of what a person meets. No one has used these pages with a screen reader (NVDA, VoiceOver) or with only a keyboard from start to finish.
  - The skip link is made by JavaScript, so a browser without JavaScript gets none; Coordinate Geometry's own link is in its markup.
  - Classic's homepage puts the "Pick your subject" heading (h2) before the page title (h1). axe-core does not flag it, but the outline reads out of order.

## 2026-12-04 · Landmarks across the site, and the count of untimed sets

- **What:**
  - **The appearance bar is a landmark.** It was a plain box at the top of every page, outside every landmark, so a screen reader moving by landmark skipped it. It is now a complementary landmark named "Appearance", like the records banner above it (`assets/themes.js`). axe-core flagged it on all 39 pages at both widths before; it flags it on none now.
  - **The skip link comes first again.** On the one page with a skip link, Coordinate Geometry, the records banner and the appearance bar were inserted ahead of it, so a keyboard reached "Skip to content" only after the banner's link and the theme buttons. Once the page is parsed, a skip link at the top of the page's markup moves back in front. It is off screen until focused, so nothing shifts.
  - **Contest Problem Solving:** the summary of a learner's practice counted a set taken without a time limit as a timed set. It now says, for example, "3 timed sets finished · 1 without a time limit".
- **Checked:** `npm test`; the browser suites for themes (now also checking that the bar is a named landmark and that a skip link stays first), English only, brand, the homepage and its four appearances, the contest page and Coordinate Geometry. axe-core's landmark rules on all 39 pages at 1,440 and 375 px in all four appearances.
- **Not done:** the same axe run found landmark problems on the homepage only, all best practices rather than WCAG failures:
  - each appearance's footer, with the records note and the Qidolab link, sits outside every landmark;
  - Classic: the map and the map inside it have the same name, "Knowledge Map", and the map guide is a complementary landmark nested inside the map;
  - Atlas: the Computer Science, Contest Preparation and Cross-disciplinary groups have the same names as the course list's groups.
  - Most pages have no skip link. Their headings and landmarks let a screen reader skip ahead, but a keyboard without one cannot.

## 2026-12-03 · Contest Problem Solving: extra time, time warnings and keyboard focus

- **What:** fixes from an accessibility check of `courses/contest-problems/` (axe-core 4.10 in every state at 1,440 and 375 px, and a walk of the keyboard focus).
  - **Extra time.** The window that starts a timed set offers standard time, time and a half, double time or no time limit, so a learner who gets extra time in contests can practise with it. Without a limit the clock counts up. The set, the report, the list of finished sets and the Markdown notes say which time was used. Records stay in the same format: the time is read back from the stored limit, and a limit that matches none of the four is refused.
  - **Warnings.** Five minutes and one minute before the end, a screen reader hears it and the same words appear on screen.
  - **Focus.** After picking a problem, starting a set or finishing one, focus goes to the new heading instead of falling back to the top of the page. The phone problem list keeps its focus.
  - **Headings.** A set and its report no longer jump from a level-1 to a level-3 heading.
- **Checked:** `npm test`, and the contest browser test with and without the Inter font (CI has none), both now covering the time choice, the warnings and focus. axe-core finds nothing new; it still flags the site-wide theme picker as outside a landmark (a best practice, the same on every page).
- **Not done:** no session with a screen reader or a disabled learner. Automated checks find only part of what such a session would.

## 2026-12-03 · Contest Problem Solving: problems met before a set, and a human review page

- **Problems met before a timed set.** The sets reuse the practice problems, so a learner may already have seen an answer when a set begins.
  - The report now marks each problem met before the set began: answered in practice, or in an earlier finished set, in the same wording and choices. It gives the points on the other problems on their own, for example "You had met 3 of these 6 problems before this set (3 in practice). On the other 3: 4.5 of 18 points." When every problem was met, it says the points are practice, not a fresh test.
  - The window that starts a set says how many of its problems have been met. The Markdown notes carry the same line and marks.
  - Practice after the set started does not count, and a problem whose wording changed in a later bank version counts as new. The saved record is unchanged.
- **A human review page for the 48 problems.**
  - `scripts/build-contest-review-packet.cjs <folder>` builds a page and its data. Each problem is shown with its statement, figure, choices, answer and solution; beside it is the screening that kept it (the nearest problems found and how this one differs, or, for thinking 2 and 14, the contest problem each names, linked), the searches that were run as web-search links, and a form: keep, revise or withdraw, difficulty against its tier, and a note. Revise and withdraw need a note.
  - Seven come first, each with the reason the screenings give: geometry 24 (a billiard table, the most common setting for reflection problems), thinking 2 and 14 (they name AMC problems), and thinking 5, 17, 6 and 18 (standard uses of their method). Then geometry, whose screening could not compare figures, then the other thinking problems.
  - The page is published as a private artifact. It saves each decision with the fingerprint it was made on and the reviewer's account id only; a decision on an earlier version of a problem shows as such and counts as undecided. The generated page is not committed.
  - `scripts/import-contest-review.cjs <file or folder> --reviewer "Name"` copies the decisions into the new `review/source-decisions/contest-human-review.json`, refuses any made on an earlier version, and rebuilds the source ledger. A problem with a decision on its current fingerprint then shows `human-review-keep`, `human-review-revise` or `human-review-withdraw` instead of `not-cleared`. A withdraw on a problem still in the bank fails `tests/contest-review.test.cjs`.
- **Checked:** `npm test` (with the new `tests/contest-review.test.cjs`), the contest browser test, and the review page in a browser with a stand-in database at 1,440, 720 and 400 px and in the dark theme: saving, refusing a revise without a note, replacing a decision while keeping the earlier one in its history, the filters, and the download that the import reads.
- **Left:**
  - No decision has been recorded yet; the record is empty.
  - A keep is one person's judgement after reading, not a legal clearance. No human-contribution or permission record is made for these problems.
  - The page shows the problems through the screening's own summary. A reviewer who reads only that inherits its blind spots, so the page links each search for the reviewer to repeat, and the original of each named contest problem.
  - A learner can still meet a problem outside the page (the answer key is in its JavaScript), and the report cannot see that.

## 2026-12-03 · Contest Problem Solving on the homepage

- **What:** the course is now in the course catalogue, in a new fifth group, **Contest Preparation**, after Computer Science. It appears wherever the catalogue does:
  - in all four homepage appearances (Classic, Paper Explorer, Learning Atlas, Geometric Studio): its card, a category button, the left subject rail, the question form's subject list, and its own cover picture and icons;
  - in the Classic knowledge map, as a fifth chapter with 14 points: three entry points (counting and chance, contest problems, angles and areas), nine method points that group its 16 units, and two further directions (olympiad combinatorics and geometry). Its points have their own map, like Computer Science;
  - in the illustrated map that the other three appearances show, as a fifth world with seven points;
  - in the sitemap and page descriptions as a course rather than a single page.
- **What the card says:** "48 problems … The problems were written for Quidence; their rights screening and difficulty remain pending review." It keeps its own records, as Algorithms does, and the homepage does not offer to add it to a learning report. It has no foundation check, diagnostic check or Intuition Lab activity, and the card lists them as not available yet.
- **Layout:** seven category buttons did not fit in one row in two appearances.
  - Paper Explorer: between 921 and 1,360 px the buttons form two rows of four (three columns up to 920 px, as before).
  - Learning Atlas: between 1,001 and 1,120 px the buttons are a little narrower.
  - Classic: the left subject rail now needs about 1,250 px. It stays pinned only in a window at least that tall; in a 1,200 px window it now scrolls with the page, with nothing cut off. The test checks this at 1,080, 1,200 and a new 1,320 px height.
- **Checked:** `npm test`, and the browser tests for the four homepage appearances, the knowledge map, the contest page and the other pages that share the catalogue.
- **Left:** the problems are now visible from the homepage before any human reviewer has looked at their rights or difficulty. That was a deliberate choice; it makes the human review more urgent, not less.

## 2026-12-03 · Contest Problem Solving: a geometry bank

- **What:** a second bank on `courses/contest-problems/`, 24 geometry problems in 8 units, one per method: turning, same height, area two ways, similar triangles, coordinates, right triangles, circles, reflect and unfold. Each unit is a worked example and two practice problems, and every problem has a figure drawn from its own numbers.
- **The page:** two buttons switch between the thinking and geometry banks; a link such as `#g13` opens its bank. Each bank has three timed sets, but only one set can be open at a time, so there is one clock.
- **Screening:** each draft was searched for in the same collection of about 900,000 problems. 13 of 37 drafts were replaced: 7 kept a found problem's setup and question, 6 were standard exercises. Two of the 6 are problems 1 and 24 as first added, replaced on the user's decision.
  - The record is `review/source-decisions/2026-12-03-contest-geometry-problems.json`, with the nearest problem found for each kept one.
  - **Weaker than the thinking screening:** the search reads words, and geometry problems often give their numbers only in a figure. The lower replacement rate is not evidence of more originality. The first problems 1 and 24 passed it although they were close to standard exercises. Their replacements were screened the same way; the new 24 is still set on a billiard table, the most common setting for reflection.
  - All 24 stay not-cleared until a human reviewer records a decision.
- **Checked:**
  - every answer recomputed with coordinates (`tests/contest-geometry.solve.cjs`), several by a route that does not follow the solution (simulation, search, bisection, minimising a path);
  - each problem matches its screening entry by fingerprint;
  - a browser test runs both banks, the shared clock and the figures at 5 widths.
- **Left:** a human reviewer for all 48 problems; difficulty is not calibrated; the figures' labels are checked by eye only; not yet on the homepage or the knowledge map.
- **Details:** `review/contest-problems-20261203.md`, "The geometry bank".

## 2026-12-03 · Contest Problem Solving: 24 problems from eight methods

- **Where:** `courses/contest-problems/`, for students preparing for contests such as the AMC 10. It carries a notice that Quidence is not affiliated with the MAA. Not yet on the homepage or the knowledge map.
- **Rights review:** the 25 rewritten thinking problems were compared with the original contest problems (22 of 23 originals found, from a dataset that copies the AoPS wiki).
  - **23 withdrawn.** Each kept the original's setup and question with new names, story or numbers.
  - **2 kept.** Each shares only a method with a contest problem and asks a different question; the page names that problem.
  - The record is `review/source-decisions/2026-12-03-contest-problems.json`.
- **22 new problems**, one unit per method: symmetry, count the opposite, add everything up, parity, expected value, states and equations, reframe, fix one point. Each unit is a worked example and two practice problems.
  - Each draft was searched for in a public collection of about 900,000 problems before it was added. 26 of 48 drafts were replaced: 24 kept a found problem's setup and question (most from textbooks), 2 were standard exercises.
  - The record is `review/source-decisions/2026-12-03-contest-new-problems.json`. It names, for each problem, the nearest problem found and how it differs.
  - Both records are AI-assisted screenings, not legal advice. All 24 problems stay not-cleared until a human reviewer records a decision.
- **What the learner does:**
  - reads a worked example one step at a time, guessing the next step first;
  - on practice problems, picks a choice, says how sure they are, and sees what the 1/4 rule says, then answers or leaves it blank;
  - sits one of three timed sets (Tier A, contest pace, Tier C) scored 6 / 1.5 / 0, then reads a report on points, the 1/4 rule and calibration.
- **Records:** one strict record. An unreadable record, or one changed in another tab, is never overwritten. Exports are Markdown and JSON.
- **Checked:**
  - every answer is recomputed in exact arithmetic by trying every case;
  - a test refuses a problem marked "adapted", edited since it was reviewed or screened, or crediting a contest problem without a review entry;
  - the engine is tested on a stand-in bank and on the real bank;
  - a browser test reads all 8 examples, answers all 16 practice problems and checks 5 widths.
- **The three PDFs:** all 95 answers are right. They contain a wrong pace claim and gaps in the geometry toolkit's proofs, and their originality claim does not hold.
- **Left:**
  - a human reviewer for the 24 problems; the screening was done by the same AI that wrote them;
  - difficulty is not calibrated;
  - the Bridge and Geometry banks would need new problems too.
- **Details:** `review/contest-problems-20261203.md`.

## 2026-12-03 · Learners check their own explanations

- **Where:** in the report of every foundation check, understanding check and field project. Each answered problem has a "Check your explanation" section after the reference mathematics.
- **What the learner does:** answers four questions with Yes, Partly or Not yet, and may add a note:
  - it answers the question;
  - each step holds;
  - it says why;
  - the steps are enough.
  The questions follow the dimensions in `EXPLANATION_REVIEW_PLAN.md`.
- **How it is saved:** beside the attempt. It never changes the answer, the explanation or any score, and later checks are added, not overwritten.
- **Exports and records:** it is in the exports, and older records restore unchanged.
- **Not scored:** self-assessment is a structured second look, not assessment. Lessons and proof projects are not covered yet.
- **Details:** `review/self-check-20261203.md`.

## 2026-12-03 · Algorithms on phones: the route map as a list, the flowchart follows the step

- **Route map:** on phones it is a list by level, in number order. Each algorithm is a button that opens it, with the algorithms it leads to named underneath. It used to scroll about three screens sideways.
- **Flowcharts:** on phones they are shown at full size, so labels are 11 px or more (were 9.4 px).
  - A redraw no longer jumps back to the left edge, which was why the current step went off screen.
  - The current box is kept in view; a box wider than the screen is centred.
- **Tests:** the phone test opens all 16 algorithms and checks 369 steps at 375 px.
- **Left:** wide flowcharts still scroll sideways on phones. Details are in `review/phone-graphs-20261203.md`.

## 2026-12-03 · Readable labels on the other pictures

- **Seven more pages** now use the same label fitter as the course graphs:
  - Coordinate Geometry's plot;
  - the Algebra explanation plot;
  - Think in Motion;
  - the Linear Algebra vector plane;
  - the lab pictures of Probability, Number Theory and Discrete Mathematics.
- **Fitter changes:** unmarked axis ticks are recognised and only slide along their axis, and pictures redrawn in place are fitted again.
- **Smallest labels at 375 px:** from 5.1–10.1 px to 12 px or more.
- **Desktop:** labels that were small on a desktop too now grow; Probability and Number Theory labs were 8.5 px there.
- **Tests:** the phone test covers these pages, 801 pictures in all.
- **Left:** the Algorithms flowchart and route map, which need their own phone layout. Details are in `review/phone-graphs-20261203.md`.

## 2026-12-03 · Course graphs readable on phones

- **The problem:** on phones the course graphs of Integrated Science, Quantitative Reasoning and Physics 1 and 2 shrank with the screen, labels to 5–9 px. Both spot-checks had left this open.
- **The fix:** `assets/graph-labels.js` fits each graph's labels on screen.
  - Small labels grow towards 12 px where they fit without covering another or leaving the picture.
  - Axis ticks only slide along their axis.
  - Long notes move into a numbered list under the picture, with a circled-letter marker in their place.
  - Wide screens are unchanged, except for one label that had left its picture.
- **Two graphs changed:** the DNA alignment has a phone layout of 25 positions to a row, and the long-run growth graph has room for its ticks.
- **At 375 px:** graphs with a label under 11 px went from 57 of 90 to 4; the smallest label from 5.8 to 7.8 px. No labels overlap or leave a picture.
- **New test:** `npm run test:phone-graphs:browser`, also in CI, draws all 777 graph states at 375, 320 and 1280 px.
- **Left:** Coordinate Geometry, Think in Motion, the Algebra explanation plot, the Linear Algebra vector plane and the Algorithms flowcharts draw their own pictures and still need their own changes. Details are in `review/phone-graphs-20261203.md`.

## 2026-12-03 · Foundation questions get a version history; the "under 12" question revised

- **The error:** Basic Logic's foundation question bl-f10 read the sign "Children under 12 ride free" as the whole fare rule, although on its own it states only a sufficient condition.
- **Version history:** the foundation bank now keeps one, `cluevera-foundations-1` → `-2`, like the understanding checks.
  - Saved checks keep the questions they were taken with, and their answers are not rewritten.
  - New checks get the revised question, which gives the whole rule ("Children under 12 ride free; everyone else pays").
  - Its fields and answers are unchanged.
- **Earlier-check note:** it mentions the rounding rule only on questions with a number field.
- **Details:** `review/foundation-versioning-20261203.md`.

## 2026-11-26 · What the site still needs, and a first round of consistency fixes

- **Inventory:** every open item in the project's notes and scope lines, checked against later commits; 57 remain. The main ones are in `review/gap-inventory-20261126.md`:
  - school mathematics has four introductory lessons per course;
  - phone layouts for charts and flowcharts;
  - explanations that nobody reviews;
  - no learner or outside teacher has tried the site;
  - source and rights review is open.
- **Fixed now:**
  - "bilingual" and "in English" removed from the Game Theory card and the knowledge map; the knowledge map gives Number Theory's real count, eleven projects;
  - the Geometry course page no longer says coordinate geometry comes later;
  - the retired economics pages describe today's subjects;
  - Integrated Science 6–10 is on the hand-drawn map, and each panel's course count is computed from its nodes;
  - the Kelly problem (qr-c04) carries the course's gambling-harm notice, in a new problem version and bank `quidence-challenges-17`. Bank 16 is kept, and earlier checks keep their wording.
- **Left:**
  - foundation question bl-f10 needs a versioned foundation bank first;
  - `∫₁^∞` stays plain in exports, because Unicode has no superscript infinity.

## 2026-11-26 · Second random spot-check of the whole site

- **Samples.**
  - Five seeded rounds drew 240 samples across pages, appearances, widths and clicks.
  - New this round: walks into lessons (lab sliders moved at random) and the check pages, including the two-part check.
  - No broken links, no script errors and no page overflow.
- **The checker.** Six of its seven overlap flags came from controls behind a modal dialog or scrolled out of a side panel. It now skips those, and a rerun showed no flags.
- **Independent read.** Two reviewers read 111 screenshots. Every point fixed was confirmed first.
- **Fixed.**
  - **Check pages.**
    - Save errors appear beside "Save my answer" and mark the field.
    - Number rules show only on number questions.
    - The mode tabs no longer look disabled.
  - **Calculus.** The home illustration had a tangent that crossed the curve and area bars above it. Both are redrawn from the curve.
  - **Homepage.**
    - The summary paragraph no longer splits the cross-disciplinary cards.
    - "More activities & scope" is readable and padded.
    - The footer text is current.
  - **Throughout.**
    - The note under "Explain your thinking" is three short sentences in small type.
    - Physics reviewers judge "the physics".
    - Lesson buttons are 13 px on phones.
    - Disabled buttons are faded.
  - **Smaller fixes.**
    - Algebra I's Explore tabs are outlined.
    - The Algorithms route label is moved.
    - Header badges stay on one line.
    - In Matrix Explorer, the formula wraps between its parts and the e₂ label is visible.
    - "Responses written" replaces "Responses saved".
    - The Intuition Lab count follows its filter.
    - The shared printer prompt matches its one choice.
    - The outdated language note is removed.
    - Plurals and empty states read correctly.
- **Left.**
  - Small chart text on phones.
  - Flowcharts that scroll sideways.
  - Knowledge-map edges through labels.
  - Uneven layouts at some widths.
  - Four content points for the course authors.

See [the spot-check note](review/spot-check-20261126.md).

## 2026-11-25 · Integrated Science: a check in two parts that covers all 24 lessons

- **Checks in parts, for any subject.**
  - A subject's check can now come in parts. Each part has its own session, report and export, so it can be taken on a different day.
  - The overview offers the parts and marks the chosen one, and switching parts keeps every draft.
  - Saved checks without a part open with their earlier problems.
  - Only Integrated Science uses parts so far.
- **Integrated Science.**
  - **Two parts.** Grades 6–8 has 7 problems on lessons 1–12, and high school has 7 problems on lessons 13–24.
  - **New problems.** Six new problems (is-c09 to is-c14) cover the 11 lessons that had none: cells; rain shadows and the greenhouse effect; food chains and the Keeling curve; DNA clocks and range shifts; heat flow and homeostasis; ions and reaction rates.
  - **The eight earlier problems are unchanged.**
- **Bank 16.**
  - Bank 15 is frozen as `assets/challenge-bank-v15.js`, and checks started under it keep their eight problems.
  - The course page shows 14 problems, and the homepage counts 94.
- **Checked separately.** `scripts/audit-challenges.py` recomputes all 100 tasks exactly.
- **Gaps.**
  - No learner data.
  - Some problems ask more than their grade usually does.
  - A part samples 12 lessons, one or two questions each, so it is not a test of any one lesson.

See [the review and fixes note](review/integrated-science-fixes-20261125.md#the-check-in-two-parts-covering-every-lesson-later-change).

## 2026-11-25 · Integrated Science lesson 8: a chance of dying out

- **New controls.**
  - **The year the plan starts:** 10 to 20.
  - **Chance:** off; each fox's luck; or each fox's luck and bad years.

  With chance off and the plan in year 10, the lab is exactly as before, and old records open with those settings.
- **1,000 simulated islands.** With chance on, each year's number of wild foxes is a random whole number around the model's value (a Poisson draw).
  - **Bad years.** About 1 year in 10, the value is halved, and other years are a little better, so the average is unchanged. Every plan faces the same bad years.
  - **Founders.** Captive-bred foxes need at least 2 foxes left when the plan starts.
- **What the view shows.**
  - 20 of the islands;
  - a close-up of 0 to 100 foxes;
  - a table of all four plans: islands lost, islands with 30 or more foxes in year 40, and the typical number in year 40.
- **What it shows the learner.**
  - With the plans starting in year 20, when fewer than 20 foxes are left, moving the eagles away loses 133 of 1,000 islands. 57 of them are lost before any plan starts.
  - Adding captive-bred foxes cuts the losses after the plan starts from 76 to 31.
  - Releases alone leave a typical 5 foxes.
  - Starting in year 15 loses only 10.
  - The percentages depend on the made-up bad-year rule; the pattern does not.
- **Lesson text.** Step 3 adds the risk of dying out to the criteria. Step 4 tells how foxes were taken into pens as insurance in 1999–2000. The prediction questions are unchanged, so saved predictions keep their wording.
- **Independent read.** A reviewer found the draw and counts correct and five problems, all fixed:
  - bad years lowered the average;
  - the table favored releases alone;
  - captive foxes came from nowhere;
  - step 4 could not be done from step 3's settings;
  - a few captions.
- **Gaps.**
  - The model is not fitted to fox data, and it counts a population as lost only at zero; real studies use about 30 foxes.
  - It leaves out inbreeding, disease spreading from fox to fox and chance in captive breeding.

See [the review and fixes note](review/integrated-science-fixes-20261125.md#lesson-8-a-chance-of-dying-out-later-change).

## 2026-11-25 · Integrated Science, round 4: understanding problems for grades 7 and 8

- **Four new problems.** Each covers two lessons of grades 7 or 8:
  - **is-c05:** particle speeds and atoms in respiration (lessons 5–6);
  - **is-c06:** seafloor spreading and the fox model with eagles (lessons 7–8);
  - **is-c07:** kinetic energy, braking distance and an echo (lessons 9 and 12);
  - **is-c08:** moonrise, a crescent's phase and natural selection (lessons 10–11).

  Every value is stated in the problem, and the numbers agree with the course's models. Wrong options are typical errors, and the right option is never more than 1.1 times the shortest.
- **Bank 15.**
  - **What it holds.** The published problems are carried over unchanged, and bank 14 is frozen as `assets/challenge-bank-v14.js`.
  - **Old and new checks.** A check started under bank 14 keeps its four problems and answers. New checks have eight problems, in lesson order.
  - **Counts.** The course page shows 8 problems, and the homepage counts 88 diagnostic problems.
- **Checked separately.** `scripts/audit-challenges.py` recomputes all 94 tasks exactly, including running the fox model year by year.
- **Independent read.** A reviewer who had not written the problems found all 12 numbers correct and raised 13 points, all addressed, chiefly:
  - is-c05 used moles before lesson 19 teaches them;
  - a defensible "carrying capacity" distractor;
  - an answer of 112.5 m that invited rounding;
  - joules not stated;
  - a follow-up question that contradicted lesson 10;
  - who hears an echo at sea.
- **Prerequisites.** The course's prerequisite now names the mathematics the lessons use: square roots, repeated doubling, powers of ten and scientific notation, and the pH scale.
- **Gaps.**
  - 11 of the 24 lessons still have no understanding problem.
  - is-c06 needs a small equation that grade 7 may not have reached.
  - No learner has tried the new problems.

See [the review and fixes note](review/integrated-science-fixes-20261125.md).

## 2026-11-25 · Integrated Science, round 3: all 72 questions revised, every earlier answer kept

- **New questions.**
  - **New situations.** The fresh questions use contexts and numbers that appear nowhere in the lesson, such as a potato cut into cubes, Santa Ana winds, an echo sounder in Monterey Bay, a sealed globe ecosystem and magnesium nitride. No question shares more than 7 consecutive words with its lesson.
  - **Misconception-based wrong options.** Wrong options are known misconceptions or typical errors.
  - **Balanced lengths.** The right answer is the longest option in 17 of 72 questions, down from 49, and the longest option is at most 1.25 times the shortest.
  - **Checked numbers.** Every number comes from the course's models, and every lab setting a question names can be made.
- **Saved answers.**
  - **New ids, frozen wordings.** Revised questions get new ids (`-r2`) that name the questions they replace. The version-1 wordings are frozen, and a test fails if they change.
  - **Upgrade.** Records saved under version 5 open under version 6 with every answer unchanged.
  - **Finished lessons stay finished.** A lesson is done when each question, or its earlier wording, is answered.
  - **Half-finished lessons.** They ask only the unanswered questions, in their new wording.
  - **Display.** Feedback, the summary and the reports show answers with the wording they answered.
- **Gaps.**
  - No learners have answered the new items yet.
  - A few questions are near transfer, and a few are above their grade.

See [the review and fixes note](review/integrated-science-fixes-20261125.md).

## 2026-11-25 · Integrated Science, round 2: ask before telling

- **Each step opens with its prediction.**
  - Only the title and the question show at first, and the model panel says it opens after the prediction.
  - The learner writes a prediction (up to 500 characters) or chooses "I'm not sure yet". The step's text, activity and model then appear.
  - The prediction stays above the text and is never replaced. It also appears on the lesson's feedback page and in the Markdown report, and the JSON export includes it.
- **A step counts as opened only after its prediction.** The fresh questions still need all four steps opened.
- **33 of 96 explain prompts gave the answer away.** For example, "explain why a full moon rises at sunset" came after "About what time does a full moon rise?". They now ask learners to explain what they read in the model.
- **Scope.** Only courses that set `predictFirst`, which is only Integrated Science.
- **Saved work.** Step predictions are validated. Older records without them still open, with every answer kept.
- **Limits.**
  - "Not sure" is always allowed.
  - Nothing checks whether a prediction was thought through.
  - The evidence for predicting first comes from university physics demonstrations, not from 11–16-year-olds working alone.

See [the review and fixes note](review/integrated-science-fixes-20261125.md).

## 2026-11-25 · Integrated Science: independent review and round 1 of fixes

- **Review.** An independent reviewer read all 24 lessons and ran every model.
  - About 80 numbers and claims are correct.
  - The weaknesses are in teaching and assessment:
    - about half of the step predictions are answered just above them;
    - at least 15 of 48 "new situation" checks repeat the lessons;
    - in 49 of 72 questions the right option is the longest;
    - the understanding check covers 5 of 24 lessons.
  - There is one model error, in lesson 22.
- **Round 1: errors and misleading setups.**
  - **Lesson 22.** It compared each barrier only with itself, so a catalyst's lower barrier looked slower. The graph now reads "× its own rate at 25 °C", and a readout compares barriers at the same temperature: at 25 °C, 40 kJ/mol is about 1.0 × 10⁷ times as fast as 80 kJ/mol.
  - **Lessons 3 and 18.** The two cooling rates are explained: about 10 °C per km for rising cloud-free air, and about 6.5 °C per km on average around a mountain.
  - **Lesson 2.** The energy slider reaches 1,600 kJ and the axis scales with the mass, so the boiling plateau at 500 g is no longer cut off.
  - **Lesson 16.** A sample slider draws 10 samples; sample 1 is unchanged. Three of the ten samples of 4 have no white offspring, near the expected 32%.
  - **Lesson 20.** The readout gives energy per degree: 0.84 kJ for water and 0.09 kJ for iron.
  - **Lessons 9 and 24.** Lesson 9's missing graph and lesson 24's model value stated as fact are corrected.
  - **Lessons 12, 18 and 6.** Rewording.
  - **Lessons 19 and 20.** Both now refer back to lesson 2.
  - **Definitions.** kJ, albedo, IPCC, upwelling and µmol/kg.
  - **Safety.** Notes added.
  - **Reviews.** Science questions ask a reviewer to judge "the science".
- **Saved work.** A lab control added to a lesson takes its default in older records. Every answer and setting is kept, with a test.
- **Next.**
  - Round 2: predict before reading.
  - Round 3: rewrite checks as new situations with misconception-based options of similar length.
  - Round 4: understanding problems for grades 7–8.
  - The fox model's chance of dying out is separate work.

See [the review and fixes note](review/integrated-science-fixes-20261125.md).

## 2026-11-25 · Random spot-check of the whole site

- **Method.** `scripts/spot-check-browser.cjs` draws seeded random samples: a page state, an appearance and a width from 320 to 1920 px, then 0–3 random clicks. It runs automated checks and saves screenshots.
  - Five rounds took 256 samples and made about 480 internal link checks. No link was broken and no script error occurred.
  - An independent reviewer read the 64 screenshots of round 2.
- **Fixed.**
  - **Linear Algebra.** Matrices use square brackets; single bars mean a determinant. The third worked product no longer breaks or loses its bracket.
  - **Algorithms.**
    - The builder menus fit the card on phones.
    - The flowchart and route map say they scroll when they are wider than the screen.
    - The workbench stacks below 1100 px, so flowchart text is not shrunk to about 9 px.
    - Diagram labels are drawn above lines and boxes.
    - Index numbers keep clear of the row above.
    - Steps do not break inside expressions.
  - **Colors.** Inline links and check-page subject chips use the appearance's colors, not browser-default blue, and so do native radio buttons and checkboxes.
  - **Chips.** A chip wraps whole instead of splitting.
  - **Contrast.** Footer grey and Atlas eyebrows reach 4.5:1.
  - **Target sizes.** Breadcrumbs, the Studio records note and chips in small notes are at least 24 px tall.
  - **Dialogs.** The Math Voice Lab dialog's "×" is an outlined round button.
  - **Atlas homepage.** The subtitle no longer runs into the picture.
- **Left.** The note lists what was not changed and why. That includes:
  - the inactive "My report" tab, which WCAG exempts;
  - small chart text on phones, which needs a layout for each chart.
- **Tests.** The themes suite now opens dialogs and checks their controls. All 23 browser suites and `npm test` pass.

See [the spot-check note](review/spot-check-20261125.md).

## 2026-11-25 · Every clickable control looks like a button

- **Request.** The owner asked that every clickable link be marked as a button, in any style. The earlier change covered standalone links only; links inside sentences and footers, tabs, steppers, lesson lists and map places were exempt.
- **Census.** A script visited 38 pages and 158 page states: every lesson, Intuition Lab activity, project and algorithm. It ran in the four appearances. Before the change, 1,829 to 1,876 of about 5,000 visible controls per appearance looked plain at 1440 px.
- **Styles** (`assets/appearance-layout.css`), each in its appearance's corner shape:
  - links inside sentences, notes, breadcrumbs and footers become outlined chips that stay in the line;
  - show-more toggles become compact outlined buttons;
  - tabs and steppers are outlined, and the current one keeps its fill;
  - lesson, project and activity lists and map places are outlined;
  - number-line points get a soft fill.
- **Exempt.** The logo, and controls drawn as shapes in diagrams. The logo exemption is a judgement and can be revisited.
- **Also fixed.** In Classic, the homepage subject picker no longer splits "Quantitative Reasoning" and "Discrete Mathematics" mid-word.
- **Tests.**
  - `scripts/link-button-audit.cjs` is strict.
  - The themes suite checks all pages at two widths in four appearances: 308 checks. It also checks 11 page states in each appearance, dialogs open included: 44 checks.
  - The full census of 158 states passes at both widths.
- **Gaps.**
  - Some labels that are not clickable are also outlined.
  - Inline chips are small targets.
  - States reached only after answering questions were not visited.
  - No learners have tried the change.

See [the button note](review/link-buttons-20261125.md).

## 2026-11-17 · Quantitative Reasoning: gambling-harm notes and its place on the maps

- **Gambling-harm notes** in the course's key places:
  - **Course page.** An "About gambling" box follows the introduction, with a button to the helpline's online chat. It says:
    - gambling for money has a negative expected value;
    - near misses and the illusion of control make it hard to stop, and knowing the odds is not enough to protect anyone;
    - gambling is illegal for minors in most places;
    - the US National Problem Gambling Helpline is 1-800-MY-RESET (1-800-697-3738).
  - **Lessons 9 and 10.** Each carries a paragraph of its own. Against the odds, the best choice is not to play. The Kelly share is for a known edge in your favor, so for casino games, sports betting and lotteries the right stake is zero.
  - **Quick rounds.** One line before a round: stakes are points, never money.
  - The helpline number was checked on the NCPG website on 2026-11-17; the older 1-800-GAMBLER is no longer listed there.
- **Maps.** The course is shown as a branch of applied mathematics.
  - **Knowledge map, University Maths.** The layer "Computing and Probability" is now "Applied Mathematics". It holds a new "Quantitative reasoning" node bound to the course.
  - **Learning map, Further Mathematics.** A new course card follows Statistics and links to the branch card, renamed "Applied mathematics". The group counts 8 course entrances.
- **Tests.** They check:
  - the notice text and the helpline number;
  - that only lessons 9 and 10 have a notice;
  - the layer label, the node, its binding and its links.
- **Limits.** The note records these:
  - static notices and mathematics teaching change knowledge more than behaviour;
  - only the US helpline is given;
  - the published understanding problem `qr-c04` cannot be edited in place, so it has no notice.
- **Quick-round templates.** More will come later, so the memorization gap stays open for now.

See [the gambling and map note](review/quantitative-gambling-map-20261117.md).

## 2026-11-17 · Quantitative Reasoning, part 4: checks and an Intuition Lab activity

- **Foundation check.** 15 questions with 30 parts on what the course assumes: percents and ratios, powers and roots, rounding and estimating, chance and counting, and averages and odds.
- **Understanding check.** 4 problems with 16 parts that apply the course's shortcuts to new numbers:
  - Fermi bounds and the rule of 72;
  - the square-root law and "at least one";
  - indicators, symmetry and Bayes in counts;
  - ruin, the Kelly share, waiting times and Penney's game.

  The bank becomes `quidence-challenges-14`; version 13 stays frozen, so earlier reports still open.
- **Intuition Lab activity: "HH or HT: which comes sooner?"** The learner moves n and sees the exact chance that each pattern has appeared by flip n. HT takes 4 flips on average and HH takes 6, yet a race between them is even.
- **Saved work.** A foundation record saved with the seventeen earlier subjects is a published layout, with a test.
- **Homepage.** The card links to the checks, and its "not yet available" note is gone. The homepage line now counts 84 diagnostic problems and eighteen foundation tracks.
- **Checks.**
  - The 30 foundation parts are recomputed in the tests.
  - The 16 understanding parts are recomputed in exact fractions by `scripts/audit-challenges.py`, with linear solves for waiting times and races.
  - The activity is checked against every sequence of up to 14 flips.
- **Independent read.** It found no wrong key. Its main point: 6 understanding parts reused the lessons' own numbers, so they tested recall. All six now use new numbers, and its other fixes are recorded in the note.

See [the checks note](review/quantitative-checks-20261117.md).

## 2026-11-17 · Quantitative Reasoning, part 3: decisions under uncertainty

- **Four lessons complete the course**, now twelve lessons. Everything is in points, never money.
  9. **Expected value and ruin.** The chance of reaching 20 points before 0, betting 1 point a round or boldly, at 40–60% a round. When the odds are against you, the lesson says the best choice is not to play.
  10. **How much to stake.** Long-run growth for every share staked, and the Kelly share. After 100 rounds it shows the typical and average results and the chance of ending below the start. It also covers why half the Kelly share is common, and that the Kelly share is 0 for casino games and lotteries.
  11. **Waiting for patterns.** Why HH takes 6 flips on average and HT takes 4, races between patterns, and Penney's game.
  12. **Quoting a price.** Buying and selling prices when some traders know more, the break-even spread, and why a trade is information.
- **Quick rounds.** Six new templates. Rounds saved before Part 3 are still rebuilt exactly.
- **Saved progress.** Course records from Part 1 or Part 2 gain the new lessons and keep every answer.
- **Homepage.** The card now says all three parts are open, and keeps the height of its row.
- **Checks.** The models are checked by:
  - a direct linear solve;
  - convolution, one round at a time;
  - a numerical search for the Kelly share;
  - Conway's rule for every race;
  - direct integration for quoting.
- **Independent review.** It found no errors, and 5 items to fix and 6 minor items, all fixed. The most important was safety: lesson 9 now says that when the odds are against you, every plan loses points on average and not playing is best.

See [the Part 3 note](review/quantitative-part3-20261117.md).

## 2026-11-17 · Integrated Science 6–10: new card illustrations

- **Why.** The old cards put a cell, a mountain, a cloud over the peak, rain on the slope, an unexplained arrow and an unlabeled curve side by side. The pieces overlapped and did not read as one idea.
- **Classic.** Two labeled diagrams, in the style of the Physics cards:
  - a rain shadow, with wind pushing air up the windward slope, the cloud and rain on that side, and the slopes labeled "wet" and "dry";
  - a heating curve for water, with flat stretches at 0 °C and 100 °C. Its description says it is not to scale.
- **Paper Explorer, Learning Atlas and Geometric Studio.** One scene in each appearance's own style:
  - wind, a cloud raining on the windward slope, a snow-capped mountain, a tree on the wet side, and the sun over the dry side;
  - nothing overlaps the mountain, and the shapes fill the card like the neighboring Physics art.

## 2026-11-17 · Quantitative Reasoning, part 2: probability shortcuts

- **Four new lessons.** Each has an exact model.
  5. **Indicators and expectation.** Name matching and the number of different dice faces. Each exact distribution is shown beside the indicator sum.
  6. **Symmetry.** Positions in a shuffle, the average position (N + 1) ÷ (K + 1) of the first special card, and the edge of the player who draws first.
  7. **First-step analysis.** Waiting for a success, taking turns with 2–6 players, and collecting every outcome in stages.
  8. **Bayes in counts.** A natural-frequency tree for 100,000 people, a second test, and the odds form.
- **Quick rounds.** Seven new question templates. A round saved before Part 2 is still rebuilt exactly.
- **Saved progress.** A course record saved with Part 1 alone gains the new lessons and keeps every answer.
- **Homepage.** The card now says Parts 1 and 2 of 3 are open, with eight lessons, and keeps the height of its row.
- **Checks.** The models are checked against enumeration of every arrangement or roll, long sums and a backward recursion.
- **Independent review.** It found 1 error, 6 items to fix and 8 minor items. All are fixed except one minor item, a tolerance kept for the reason given in the note. The error was a step asking for a 99% detection rate when the control moved in steps of 5. A test now checks that every setting a lesson asks for can be set.

See [the Part 2 note](review/quantitative-part2-20261117.md).

## 2026-11-17 · Quantitative Reasoning, part 1: fast estimates and quick rounds

- **New course.** *Quantitative Reasoning* is in the Further Mathematics group, after Probability. It is for high school to early university. Part 1 of 3 is open: four lessons on fast estimates.
  1. **Fermi estimates.** Why a product of rough factors is usually closer than its parts. A seeded simulation of 4,000 estimates shows how the factors' errors partly cancel. Its note says when they do not: when two factors share an error.
  2. **Mental approximations.** Doubling times against the rule of 72 and 69.3 ÷ rate; 2¹⁰ ≈ 10³; why percent changes multiply.
  3. **The square-root law.** Exact binomial probabilities for 10 to 10,000 fair tosses, beside 68–95–99.7.
  4. **Quick bounds.** The complement rule, the union bound n × p, 1 − e^(−np), and the rule of three.
- **Quick rounds.** Five short questions mixed across the lessons:
  - The learner answers, says how sure they are, and only then sees the check.
  - Number questions show the rule for counting as right before the learner answers. They offer confidence ratings from 10%; the two-option question starts at 50%.
  - Each round reports accuracy, average confidence and a Brier score. A table shows the last eight rounds.
  - Calibration is judged only on the last 20 answers across rounds: five answers are too few.
  - A timer is optional and only counts up.
  - Rounds are saved in the browser under their own key, and sync like other records. A saved record that cannot be read is kept as it is, and nothing is saved over it.
- **Shown everywhere.** The course appears in all four appearances, the knowledge map (beside Probability), records, SEO data and the static release.
- **Not yet available.** The homepage card lists the foundation check, the understanding check and the Intuition Lab activity as not yet available. Parts 2 and 3 and those checks follow in three more pull requests.
- **Checks.**
  - Unit tests recompute every lesson model independently: an exact binomial sum, enumeration for the bounds, and the simulation's spread.
  - Over 400 seeds, they check every quick-round answer against a value recomputed from the question's own wording.
  - The tests also check that each lesson's own shortcut is accepted wherever the bank asks for it, such as the rule of 72 and 1 − e^(−np), and that common wrong methods are not.
  - A browser suite plays a full round in two appearances, at desktop and phone widths, and reloads it. It also checks the announcements and where focus moves.
- **Independent review.** It found 2 errors, 10 items to fix and 6 minor items, all now fixed. The 2 errors were an activity asking for 300 tries when the control stops at 50, and a tolerance that marked the lesson's own approximation wrong. The note lists every item and the gaps that remain.

See [the plan](review/quantitative-plan-20261117.md) and [the Part 1 note](review/quantitative-part1-20261117.md).

## 2026-11-16 · Integrated Science 6–10: public-domain photographs and NOAA's measured carbon dioxide

- **Images.** Three U.S. Government works, each credit checked on its own source page:
  - an island fox (NPS / Jessica Weinberg McClosky), lesson 8;
  - four Moon phases (NASA Goddard renderings from Lunar Reconnaissance Orbiter data, not photographs), lesson 10;
  - an American pika (NPS / Devin Stucki), lesson 18.
- **How they are shown.**
  - The images are self-hosted as WebP in `assets/photos/`.
  - Each is shown with a caption, credit, licence and source link.
  - `THIRD_PARTY_NOTICES.md` lists them with "No claim to original U.S. Government works".
- **Not added.** Lesson 11 has no photograph: no acceptable image of a dark rock pocket mouse was found. The rejected candidates are recorded.
- **Lesson 14.**
  - The Mauna Loa view draws NOAA's measured monthly means for 2016–2025.
  - They exposed an error: the model's trend used 2020's annual mean as its value at the start of 2020, 1.3 ppm too high. It now uses the least-squares value, 412.9 ppm.
  - The model is within 0.68 ppm root mean square of the measurements.
- **Checks.** Tests check:
  - the image files, their declared sizes and the credit shown on the page;
  - the fit, the seasonal cycle and the agreement with the data.

See [the note](review/integrated-science-photos-20261116.md).

## 2026-11-16 · Learning Atlas: every course card the same size

- **Columns.** Every group uses the same columns as School Mathematics: four on wide screens, three from 1,001 to 1,280 px, two on phones. Science spans the full width, so its three courses share one row.
- **Size.** All cards have the same width and height, with buttons along the bottom.
- **Checks.** The atlas browser suite checks this at four widths.

## 2026-11-16 · Integrated Science 6–10, part 6: checks and an Intuition Lab activity

- **Foundation check.** 15 questions with 30 parts, on the grade 5 science and grade 5–6 mathematics the course assumes:
  - metric units;
  - rates, means and powers of ten;
  - tables, graphs and fair tests;
  - matter and energy, including where a plant's mass comes from;
  - food chains, Earth's water and the Sun in the sky.
- **Understanding check.** 4 problems with 16 parts in bank `quidence-challenges-13`, built on the course's own models:
  - a heating curve;
  - moles in burning methane;
  - Punnett squares;
  - a feedback series and the pH scale.
- **Intuition Lab.** "Steady heat. Steady warming?": steady heating stalls at 0 °C while ice melts and at 100 °C while water boils.
- **Site.**
  - The card, the course navigation and the check menus link to the checks, and the course page shows the activity.
  - The homepage summary now counts three science courses, 80 diagnostic problems and seventeen foundation tracks. Integrated Science had been missing from the science count.
  - Card heights match in DejaVu Sans and Inter.
- **Checks.**
  - Tests recompute all 30 foundation parts from their conditions.
  - `audit-challenges.py` recomputes the 16 understanding parts with exact fractions.
  - The activity's plateaus are checked second by second.
  - An independent read found no wrong key. It led to these changes:
    - a USGS-consistent fresh-water item;
    - a physically plausible cooling table;
    - new values for `is-c01`, which the activity had given away;
    - a limit question for the feedback total;
    - a note that boiling takes far longer than melting;
    - accurate dependencies;
    - a percent field that accepts "50%".
- **Not yet done.**
  - No learner data.
  - The cited misconception studies are older and local.
  - The checks do not assess planning or carrying out investigations.

See [the note](review/integrated-science-checks-20261116.md).

## 2026-11-16 · Integrated Science 6–10, part 5: grade 10, Chemistry in the Earth System

Six lessons, one for each instructional segment of *Chemistry in the Earth System* (framework chapter 7). All 24 planned lessons are now open.
- **Lessons.**
  19. Combustion: moles, mass conservation and bond energies for methane, octane and ethanol.
  20. Heat flow: mixing in an insulated cup, specific heat, and the ocean as Earth's heat store.
  21. Ions and charge: valence electrons, ion charges and formulas, with minerals.
  22. Reaction rates: concentration, temperature and activation energy.
  23. Climate feedbacks: water vapor, ice and clouds turning about 1.2 °C into about 3 °C, with NSIDC albedo and sea-ice data.
  24. Ocean acidification: seawater carbonate chemistry, pH and carbonate ions, with sodium carbonate added as an oyster hatchery does.
- **Drawings.** Each lesson's hands-on investigation has a drawing to scale.
- **Alignment.** PEs checked against the chapter 7 segment boxes; HS-PS3-2 was dropped.
- **Site.**
  - The course is version 5; records saved with 4, 8, 12 or 18 lessons upgrade with every answer kept.
  - The card, map and SEO lines are updated.
  - The card text stays four lines in both DejaVu Sans and Inter, so every card in its row is the same height.
- **Checks.**
  - A unit test recomputes every model, including the alkalinity balance of the seawater model and the numbers written on the drawings.
  - An independent review found two errors, both fixed. The seawater note had the effect of temperature backwards: cold water loses more pH, not less. And the lesson treated a 0.1 fall in pH, the figure for about 2000, as today's; at 420 ppm the fall is nearer 0.14.
  - It also led to these changes:
    - a tea light instead of an alcohol burner;
    - 50 °C instead of 60 °C water;
    - an octet misconception corrected;
    - ethanol's carbon dioxide explained;
    - a sodium carbonate control, so HS-PS1-6 can be practised;
    - sea-ice and albedo data for HS-ESS2-2;
    - safety notes for each activity.
- **Not yet done.**
  - HS-PS3-1 is covered in part.
  - The feedback model gives only the eventual warming.
  - The investigations show example readings.
  - No students or teachers have tried the lessons.

See [the review note](review/integrated-science-unit5-20261116.md).

## 2026-11-15 · Integrated Science 6–10: drawings for the classroom investigations

Ten of the eighteen lessons end with a hands-on investigation; each now has an SVG drawing of the setup, shown with "A useful next step" in the lesson's feedback.
- **To scale.**
  - Each drawing uses typical real sizes, with a scale bar or axes in real units.
  - The heating curve and the Moon's place in the sky (34° N, one hour after sunset) are computed.
  - Only the air particles and the Moon's disc are enlarged, and the drawings say so.
  - Drawing to scale showed that a sealed zip-top bag swells and reads lighter from the air's buoyancy. Lesson 6 now uses a capped soda bottle and says why.
- **Drawn here, not copied.** The drawings are in `assets/science-investigations.js`. Outside pictures were not used, for three reasons:
  - the site's Content Security Policy allows only its own images;
  - the repository's IP process keeps graphics in code;
  - many free pictures are not licensed for commercial use.
- **Rules for any future photographs.** The review note records the rules for public-domain federal works and each Creative Commons license, with sources. It also lists candidate photographs, none of them downloaded or checked yet.
- **Checks.** A unit test confirms which lessons have drawings, that each has a title and description, that none uses outside resources, and that every label fits even in a wide typeface. Screenshots were checked in three appearances and at phone width.

See [the note](review/integrated-science-illustrations-20261115.md).

## 2026-11-15 · Integrated Science 6–10, part 4: grade 9, Living Earth

Six lessons, one for each instructional segment of *Living Earth* (framework chapter 7).
- **Lessons.**
  13. Energy in food chains: why top predators are few.
  14. The breathing planet: the yearly cycle and long-term rise of carbon dioxide at three stations.
  15. Common ancestry: a molecular clock with DNA, fossils and anatomy.
  16. Inheritance: Punnett squares for pea flower color, with samples of 4 to 1,000 offspring.
  17. Homeostasis: core temperature with negative feedback.
  18. Moving uphill: a species' band of elevations on a warming mountain, with the Yosemite resurvey.
- **Alignment.** PEs checked against the chapter 7 segment boxes; four planned PEs the lessons do not teach were dropped.
- **Site.**
  - The course is version 4; records saved with 4, 8 or 12 lessons upgrade with every answer kept.
  - The card, map and SEO lines are updated.
- **Checks.**
  - A unit test recomputes every model and the values the steps and questions use.
  - An independent review found four errors, all fixed: the no-feedback temperature, a slider step too coarse for its test, a 32% outcome called "likely", and a mutation claim.
  - It also led to these changes:
    - a typical fixed sample of offspring;
    - a slower body model;
    - no future years on the carbon dioxide graph;
    - fuller coverage of LS2-4, LS2-1, LS1-2 and LS3-3.
- **Not yet done.**
  - LS1-5 is text only.
  - LS4-5 leaves out speciation.
  - The feedback model is linear.
  - No students or teachers have tried the lessons.

See [the review note](review/integrated-science-unit4-20261115.md).

## 2026-11-15 · Integrated Science 6–10, part 3: grade 8

Four grade 8 lessons, one for each instructional segment of California's integrated grade 8.
- **Lessons.**
  9. Speed and crashes: kinetic energy, reaction and braking distances and braking force, with a kinetic energy graph and Newton's third law.
  10. Moon phases: the Sun, Earth and Moon from above, the phase seen from Earth, rising times, gravity and eclipses.
  11. Natural selection: rock pocket mice on dark lava or pale rock over 200 generations, and the Mc1r mutation.
  12. Listening with waves: frequency, wavelength, amplitude and energy of sound in air, seawater and steel, with digital samples.
- **Site.**
  - The course is version 3; records saved with four or eight lessons upgrade with every answer kept.
  - The card, map and SEO lines name the grade 8 topics.
- **Checks.**
  - A unit test recomputes each new model and checks both upgrades.
  - An independent review confirmed the answer keys and the Moon drawing, and led to these changes:
    - a kinetic energy graph;
    - qualitative force and mass in place of acceleration = force ÷ mass;
    - the cause of tides corrected;
    - an honest selection readout, with a 0% start;
    - digital samples and a definition of analog;
    - corrected whale and hydrophone facts.
- **Not yet done.**
  - No design or argument task for PS2-1 and PS2-4.
  - Sound only, for PS4-2.
  - A one-trait selection model.
  - No students or teachers have tried the lessons.

See [the review note](review/integrated-science-unit3-20261115.md).

## 2026-11-15 · Integrated Science 6–10, part 2: grade 7

Four grade 7 lessons, one for each instructional segment of California's integrated grade 7.
- **Lessons.**
  5. Particles in motion: the state, particle arrangement and typical speed of five substances from −250 °C to 150 °C, with a ball-and-stick drawing of each molecule.
  6. Atoms in living things: where a tree's mass comes from, counting atoms through photosynthesis, respiration and burning methane.
  7. Moving plates: seafloor magnetic stripes and ages give the spreading rate; plate processes place California's gold, geothermal heat and oil.
  8. Recovering a population: island foxes at carrying capacity, the arrival of golden eagles, and recovery plans compared against criteria.
- **Alignment.** PEs checked by hand against the grade 7 segment boxes. MS-LS2-1, planned for lesson 8, belongs to segment 3, so lesson 8 builds toward LS2-4 and LS2-5.
- **Site.**
  - The course is version 2. A record saved with only the grade 6 lessons opens with the grade 7 lessons added and every answer kept.
  - The menu shows two unit labels; lesson counts above seven are written in words; this course's summary heading reads "Connect the model to the world".
  - The card, map and SEO lines name the new topics.
- **Checks.**
  - A unit test recomputes each new model and the values each step and question uses, and checks the saved-record upgrade.
  - An independent review found no errors and confirmed all twelve answer keys. It led to these changes:
    - one arrow scale in the particle drawing for every state;
    - lesson 6 rests on atom counts, with masses labeled as beyond grade 7;
    - "respiration is photosynthesis backward" rewritten;
    - a fossil question for MS-ESS2-3;
    - the San Andreas step no longer uses the spreading lab;
    - real fox counts, biodiversity and constraints added to lesson 8.
- **Not yet done.**
  - Several parts go beyond grade 7 assessment boundaries, and each is labeled.
  - Extended structures are described but not modeled.
  - The fox model's rates are made up and it has no chance events.
  - No students or teachers have tried the lessons.

See [the review note](review/integrated-science-unit2-20261115.md).

## 2026-11-15 · New course: Integrated Science 6–10 (part 1: grade 6)

A new course, *Integrated Science 6–10* (`courses/integrated-science/`), aligned with California's science framework.
- **Plan.** It follows grades 6–8 of the 2016 *California Science Framework*'s Preferred Integrated Course Model, then *Living Earth* and *Chemistry in the Earth System*. It is one course, with one lesson per instructional segment: 24 lessons in five pull requests. See [the plan](review/integrated-science-plan-20261115.md).
- **This pull request: grade 6, four lessons.**
  1. Why are cells so small: surface area for each unit of volume of a cube and a flat cell, then tissues, organs and systems.
  2. Heating ice: a heating curve with the energy of each stage, and how the water cycle carries energy aloft.
  3. Rain shadows: air crossing the Sierra Nevada cools, forms cloud and rains out, and arrives warmer and drier.
  4. Global warming: the energy balance, about 3 °C and 3.9 W/m² for each doubling of carbon dioxide, and how natural causes were ruled out.
- **Alignment.** Each lesson page names its segment and the PEs it "builds toward". The PEs were checked by hand against the segment boxes in chapter 5. Three that the lessons do not teach (MS-PS3-3, MS-LS1-4, MS-ESS3-3) were dropped.
- **Site.**
  - The lesson menu groups lessons by unit.
  - A new card in Middle School and Science, before Physics 1, with art in all four appearances.
  - A third course start on the map's Physics node.
  - Records, sync, SEO (23 sitemap pages) and the static release.
  - The subject rail, now about 1,090 px tall, scrolls with the page at 1920 × 1080 and stays pinned at 1200 px and taller.
- **Checks.**
  - A new unit test recomputes every model and answer key and the settings each step asks for, and runs the course with save, reload and export.
  - An independent review found three errors, all fixed:
    - a rain-shadow step that contradicted the lab at its default settings;
    - a sentence implying most of today's carbon dioxide came from fuel;
    - an ice-warming stage too short to see on the slider.
  - It also led to these changes:
    - the rain-shadow note now says the model overstates the far-side warming;
    - the figures were updated to 2025 carbon dioxide (426 ppm) and 2015–2024 warming (about 1.2 °C);
    - the cell-shape comparison now uses cells of about the same volume.
- **Not yet done.**
  - Lesson 2 goes past grade 6 assessment boundaries on purpose, and lesson 4 teaches more mechanism than the framework expects in grade 6.
  - Models cannot replace investigations.
  - No students or teachers have tried the lessons.

See [the review note](review/integrated-science-unit1-20261115.md).

## 2026-11-10 · Cross-disciplinary project 4: Li Ye's round city

The Cross-disciplinary Projects section has a fourth project, "One round city, ten right triangles" (`cross-disciplinary/?project=cross-p04`).
- **Source.** It is built on the first ten problems of Li Ye's *Ceyuan haijing* (1248). Two people walk along two roads at right angles until each can just see the other past a round city wall. Each problem starts from a different place (a corner, a gate or the centre), and every answer is a city 240 bu across.
- **Steps.**
  1. The circle inside the triangle: pieces of height r from the centre give d = 2ab/(a + b + c).
  2. Centres on a side (problems 2–5): two pieces, or one, remain.
  3. Circles outside the triangle (problems 6–8): one piece is taken away.
  4. Half outside (problems 9–10), checked with the distance from a point to a line.
  5. Why the answers agree: nine of the ten lines of sight lie on one line, problem 1's hypotenuse, so those triangles are multiples of (8, 15, 17), the Nine Chapters' circle triangle; with 2ab = 240 for (8, 15, 17), the city forces each multiple to equal its rule's divisor. Problem 5 uses a second line, through the centre.
  6. Four diameters without dividing: (a + b + c)(a + b − c) = 2ab.
- **Courses.** Geometry, Algebra I, Coordinate Geometry and Number Theory. Chinese terms appear in pinyin only.
- **Labs.** Six labs start on a 5-12-13 triangle:
  - steps 1–3 join the centre to the corners, with outside pieces taken away;
  - step 4 slides a centre along an axis;
  - step 5 draws every problem's walks on one map of the city, and scales (8, 15, 17) around a circle 240 across;
  - step 6 takes the square on c out of the square on a + b.
- **Homepage.** A fourth card, with art in all four appearances: the city with problems 1, 7 and 8 drawn to scale. The catalogue line counts four cross-disciplinary projects.
- **Checks.**
  - The unit test recomputes each diameter from the story alone, by solving for the radius at which the line of sight touches the wall.
  - Problems 1 and 8 also admit a second circle (diameters 1600 and 36). The story alone does not exclude it; Li Ye's diagram does.
  - 300 random triangles check the ten circles' contacts and signed pieces.
  - The browser test walks every step and lab. It found a coordinate-lab tolerance error, which is fixed.
  - A second independent review found that nine lines of sight coincide (so step 5's "Li Ye chose" was wrong), and that the prompt and card announced the answer 240, which gave away nine fields. It also found that problem 5's line of sight is not a tangent, and that the Dongyuan sentence over-stated the preface. All are fixed.
- **Not yet done.**
  - The area method is a modern route; the text gives the rules without derivations.
  - Who or what "Dongyuan" was is uncertain.
  - No students or historians have reviewed the project.

See [the review note](review/cross-disciplinary-li-ye-20261110.md).

## 2026-11-10 · Calculus: kinds of integrals (lesson 5), and limits as numbers (lesson 1)

Calculus grows from four lessons to five. Lesson 5, "One symbol, four questions.", shows that the integral sign asks a different question depending on what is written at its ends.
- **The four kinds.**
  - ∫ₐᵇ f(x) dx is a number: the signed area from a to b (lesson 3).
  - ∫ₐˣ f(t) dt is a function of x: the accumulation function (lesson 4).
  - ∫ f(x) dx is a family of antiderivatives, F(x) + C.
  - ∫ₐ^∞ f(x) dx is defined by a limit: if ∫ₐᵇ f(x) dx has a limit as b grows without bound, the improper integral is that number; otherwise it diverges.
- **Symbol card.** The four symbols sit side by side, each with a small picture. The first two open lessons 3 and 4; the other two switch this lesson's graphs.
- **Learner-controlled graphs.**
  - *The constant C.* Dragging C slides x² + C up or down. The slope at x = 1 stays 2, and the graph of f(x) = 2x below does not move, so the derivative cannot recover C.
  - *Improper integrals.* Dragging b from 1 to 1,000 on a log scale shades the region and plots the area against b, with the other function's area in grey. For 1/x² the area 1 − 1/b stays below 1 and its limit is 1. For 1/x each tenfold step in b adds ln 10 ≈ 2.3 to ln b, so the area has no ceiling.
- **Prediction first.** Before the lesson: is the area of the endless region under y = 1/x² to the right of x = 1 finite? Two new questions follow: whether x² and x² + 5 are both antiderivatives of 2x, and which of ∫₁^∞ 1/x³ dx and ∫₁^∞ 1/x dx is finite.
- **Saved work.** A record saved with the four-lesson course opens with lesson 5 added in memory. Its answers, records and events are unchanged, and a `content_upgraded` event is added. A record that had reached the summary moves to lesson 5's prediction.
- **Lesson 1: a limit is a number, not a motion.** Lesson 1 said only that the moving point gets closer without landing, and lesson 3 that more rectangles illustrate convergence. Nothing said that the limit itself is one exact number, and lesson 5's slider repeats the moving picture. Lesson 1 now says it, with no new steps or questions:
  - Step 1: x never equals the target, but the limit is one fixed number, and outputs may equal it (f(x) = 5).
  - A new example, x·sin(1/x), is undefined at 0 and equals its limit 0 infinitely often near 0.
  - An optional error band narrows from ±1 to ±0.001 around the limit, and the page draws the window of x that keeps every output inside. At the jump no window works. Step 4 states this test in words as the idea behind ε–δ.
  - A new example, 0.9, 0.99, 0.999, …, uses the same test for 0.999… = 1: after n nines the gap is 10⁻ⁿ, and no positive gap survives every band. The algebraic tricks (times 3, 10x − x) are not used, because they already treat 0.999… as a number.
  - Lessons 3 and 5 each link back in one sentence: the integral is the limit itself, not the last approximation.
  - A second independent review found that the hole's window must exclude x = 1 itself, that "inside" must mean strictly inside, and that the 0.999… sentence mixed up a gap with a band. Step 1 also still opened with a motion definition, and step 4 had grown to 148 words. All are fixed.
- **Independent review.** A separate reviewer recomputed every number and found problems that are now fixed:
  - lesson 4's "continue" and the summary heading still assumed four lessons;
  - the feedback page printed `^∞` literally in three places;
  - some wording treated "a limit" as a fourth kind of answer, or suggested that a limit is never reached;
  - steps 3 and 4 used (−1/x)′ and (ln x)′ without stating them;
  - three graph descriptions did not match their drawings.
- **Not included.** Multivariable integrals (∬, ∭, ∮) are left for a later course.
- **Checks.**
  - The maths test compares 1 − 1/b and ln b with midpoint-rule integration, and checks the area 1/2 − 1/(2b²) behind the second question.
  - The flow test clicks the symbol cards, switches curves and moves the sliders through the real handlers. It also checks that finishing lesson 4 leads to lesson 5.
  - The session test opens a four-lesson record and finds every answer unchanged.
  - `npm test` and all 19 browser suites pass.
- **Not yet done.** The lesson was written for Quidence and read by an independent reviewer. No students have tried it. Research on limits (Williams, 1991) suggests that a dynamic picture of b moving towards ∞ may strengthen the belief that a limit is never reached; the review note discusses this. See [the review note](review/calculus-kinds-of-integrals-20261110.md).

## 2026-11-10 · Algorithms part 4: checks and an Intuition Lab activity

The Algorithms course now has the same three companions as the mathematics courses.
- **Foundation check: 15 questions, 30 parts.** It covers what the course assumes from middle school on:
  - ordering numbers and reading positions counted from 0;
  - division with remainders;
  - counting and sums;
  - powers of 2 and binary;
  - following assignments and loops exactly.
- **Understanding check: 4 problems, 16 parts.** Each follows the course's own pseudocode:
  - the numbers binary search looks at, round by round;
  - merging and insertion-sort comparisons, and the calls of a recursion;
  - a shortest route against the nearest-town walk and the cheapest network;
  - greedy change against the fewest coins, and the 1,048,576 subsets of 20 numbers.
- **Intuition Lab: "Ten times the data. Ten times the work?"** It asks how many rounds binary search can need when a sorted list grows from 100 to 1,000 names.
  - The slider runs from 10 names to a million.
  - One bar per round shows that each miss keeps at most half of the names.
  - The readouts set the most rounds, ⌊log₂ n⌋ + 1, beside checking the names one by one.
  - The transfer asks for 4,095 names (12).
- **Computer Science interface.**
  - The Intuition Lab and the homepage's Intuition Lab view have a Computer Science filter and group in all four appearances.
  - The course page has "Check foundations" and "Test your understanding" buttons and the activity's banner.
  - The homepage card lists both checks.
  - The catalogue line, which still said five algorithms, now counts 76 problems, 16 algorithms and sixteen foundation tracks.
- **Saved work.**
  - The bank becomes `quidence-challenges-12`, and version 11 stays frozen.
  - Fifteen-subject foundation records saved before Algorithms are a published layout, and a test opens one unchanged.
  - Saved reports name the subject.
- **Checks.**
  - A test recomputes every foundation part by running the steps it describes.
  - `scripts/audit-challenges.py` recomputes the 16 understanding parts. It runs the searches and sorts with counters, calls the recursion, and lists every simple route, every set of four roads, every coin combination and every subset.
  - The activity's model is checked against binary searches run for every target in sorted lists of up to 100,000 names.
- **Not yet done.** The items are composed for Quidence and their answers are recomputed by code. No students have tried them and no one outside the project has reviewed them.

See [the review note](review/algorithms-checks-20261110.md).

## 2026-11-10 · Quidence is English only

The repository owner limited Quidence to English, including future subjects. [AGENTS.md](AGENTS.md) records the policy.

- **Removed.**
  - The Spanish catalogues (`assets/i18n-es.js`, `assets/i18n-es/`), the whole `localization/` folder and the 22 Spanish illustrations (`*-es.svg`).
  - Every language menu, the language row in the appearance menu and the "English and Spanish" labels on course pages.
  - The second-language copy in the course, project, Intuition Lab, map, Game Theory project and Calculus check sources.
  - `?lang=` on links, hreflang alternates and the Spanish sitemap entries. The sitemap lists each of the 22 pages once.
  - The scripts that produced Spanish (`build-locales`, `extract-localization`, `number-theory-locales`) and `test:spanish:review`.
- **Kept on purpose.**
  - A `?lang=es` address or a Spanish site language saved by an earlier version opens the page in English. The saved preference stays in the browser, unchanged.
  - Answers, drafts and records saved while Spanish was offered are not rewritten. The course validators still accept their earlier language fields, so they open and export as before. Course pages ask for responses in English.
  - The foundation grader still reads the Spanish unit spellings (for example litros, horas) that earlier answers may contain, so earlier work is graded the same way. They are never shown.
  - Dates and numbers use an English format, whatever the browser's language.
- **Checks.**
  - `tests/english-only.test.cjs` scans every published file for language menus, Spanish catalogues, `?lang=es` and Spanish punctuation.
  - `npm run test:english:browser` replaces `test:localization:browser`. The browser is set to Mexican Spanish, every address carries `?lang=es` and a Spanish preference is saved. It opens every released page at four widths, follows every same-site link from the homepage (119 routes), checks each page is English with no language control, no Spanish and no failed load, and checks that original answers reach reports exactly as written.
  - A one-off audit, also with the browser set to Mexican Spanish, followed every same-site link from the homepage in all four appearances (119 routes each, 476 page loads). On every route in Classic, and on the homepage in the other three, it then clicked each control that does not delete, download, record or send data (1,435 clicks) and read the page again. It found no Spanish, no page error and no failed load.
  - A static scan of every released text file found Spanish only in the grader's unit spellings described above.
  - Before-and-after screenshots of all 36 pages, at two widths in two appearances, show no layout change apart from the removed menus. Two places needed a fix: an empty column in the Classic homepage header and a lost margin on the Calculus check page.
  - The other browser suites and unit tests lost their Spanish steps; their English checks are unchanged.

See [the review note](review/english-only-20261110.md).
## 2026-11-10 · A second tab no longer blocks saving

On the Number Theory, Probability, Discrete Mathematics and cross-disciplinary course pages, opening the same course in a second tab and then closing or leaving it without any edits made the first tab report "Saved work changed in another tab" and stop saving. The bug predates the English-only change.

- **Cause.**
  - Each tab rebuilds the saved record in project order, and closing or hiding a tab saved it even with no edits. The rewritten record had the same content with its keys in a different order.
  - The first tab compared the saved text, not its content, so it treated the reorder as another tab's change.
- **Fix, the same in all four courses.**
  - A conflict is now a change in content: both records are compared with their keys sorted.
  - Closing or hiding a tab saves only when it has unsaved edits, so an untouched tab never rewrites the record.
  - A real edit made in another tab still blocks the first tab, which then does not overwrite it.
- **Checks.** `npm run test:two-tabs:browser`, now run in CI, checks each course for four things:
  - a second tab that is opened, hidden and closed leaves the record byte for byte unchanged;
  - the same content written in another key order is not a conflict;
  - a real edit from another tab is detected and kept;
  - closing the blocked tab loses nothing.

  The check fails on the previous code at the first case.

## 2026-11-09 · Algorithms part 3: algorithms 12 to 16

The Algorithms course opens its university row, in English and Spanish, and the route is complete:
- 12 Quicksort, with the waiting ranges on an explicit stack
- 13 Dynamic programming: the fewest coins
- 14 Dijkstra’s shortest paths and 15 Kruskal’s spanning trees, on one six-town map whose road lengths learners choose
- 16 P versus NP, through subset sum and masks counted in binary

Each has the same three synchronized views, code listings, predictions, an idea card and three challenges as parts 1 and 2.

- **Why #14 does not use the mud maze.** In the maze a step costs what the entered cell costs, so the first distance a cell receives is already final and the update step never lowers one. On the road map the default lengths lower four distances.
- **Challenges.** For example:
  - a shuffled list that quicksort sorts with fewer comparisons than the same numbers sorted;
  - breaking the coin table on purpose, predicting the outcome first;
  - road lengths where always taking the nearest town is not the shortest route;
  - a triangle of roads 2, 2 and 3 where the cheapest network lengthens a trip;
  - {6, 5, 5} and target 10, where largest first misses the answer.
- **Improvements.** Each one is tested on 300 generated inputs: pivot choice, stopping Dijkstra’s method at the goal, stopping Kruskal’s method after n − 1 roads, and pruning the subset search.
- **Homepage.** The card, the page header and both knowledge maps say algorithms 1 to 16 are open. On the Classic map, Dynamic programming and Complexity lead to the course.
- **Checks.**
  - Traces are compared with independent references: Floyd–Warshall distances, every set of five roads, and reachable subset sums.
  - The Python listings are run, and the Java listings compiled and run.
  - Cost numbers are tested, such as 499,500 comparisons, 3,963 table comparisons and 142,511 ways to pay 1,000.
  - The browser test steps through all sixteen algorithms.

See [the review note](review/algorithms-university-20261109.md).

## 2026-11-09 · Algorithms part 2: algorithms 6 to 11

The Algorithms course opens its high-school row, in English and Spanish:
- 6 Binary search
- 7 Merge sort, taught bottom-up
- 8 Recursion: the Tower of Hanoi, with a call stack
- 9 Breadth-first search and 10 Depth-first search, on a 5 × 7 maze that learners can edit
- 11 Greedy change

Each has the same three synchronized views, code listings, predictions, an idea card and three challenges as part 1.

- **Challenges.** For example:
  - an unsorted list that defeats binary search;
  - a sorted list on which insertion sort beats merge sort;
  - breaking the Tower of Hanoi on purpose, predicting the outcome first;
  - mud cells that make the BFS path not the cheapest;
  - a maze where DFS takes a long way round;
  - coins 1, 3 and 4 for 6, where greedy change is not the fewest.
- **Improvements.** Each one is tested on 300 generated inputs.
- **Suggestions** after the BFS and greedy counterexamples point to #14 and #13 in the university part. The map marks those as planned and also offers an open algorithm.
- **Homepage.** The card, the page header and both knowledge maps say algorithms 1 to 11 are open. On the Classic map, Recursion and Graph algorithms lead to the course.
- **Checks.**
  - Traces are compared with reference results.
  - The Python listings are run, and the Java listings compiled and run.
  - Cost numbers are tested, such as 9,217 comparisons for 1,024 items and 2ⁿ − 1 moves.
  - The browser test steps through all eleven algorithms.

See [the review note](review/algorithms-high-school-20261109.md).

## 2026-11-09 · New course: Algorithms (part 1, algorithms 1 to 5)

The homepage has a new group, Computer Science, and its first course, Algorithms (`courses/algorithms/`), in English and Spanish. The course is one numbered route of 16 algorithms from middle school to university. This part opens the middle-school algorithms: 1 Find the maximum, 2 Linear search, 3 Bubble sort, 4 Insertion sort and 5 Euclid's algorithm.

- **Three synchronized views.** A flowchart, numbered steps and the data (pointers, the key set aside, a growing trace table) follow the same event. Python, Java and MATLAB listings highlight the matching lines, and a guide teaches the code line by line. Code is shown, not run.
- **Predictions.** On by default before each comparison. A section can skip them, and a single step can still be predicted on request. Predictions are counted, not scored.
- **Four observable behaviours, no ability score.** Each algorithm has an idea card, kept exactly as written and not scored, and three cards drawn from: find a counterexample (with a follow-up on why), find the bottleneck in the flowchart, propose an improvement and test it on hundreds of inputs, and predict the cost.
- **Suggested next algorithm.** Fixed, readable rules in `core.js` name the next number and list the evidence used. Every open algorithm stays reachable from the route map.
- **Records.** Saved under `quidence:algorithms:v1` with the same conflict, unreadable-record and export handling as the other project courses.
- **Checks.** Traces are compared with independent reference results, and each prediction's key with what the trace does next. The Python listings run under python3, and the Java listings are compiled and run. MATLAB is checked by pattern only.

- **Homepage.** Computer Science is a section in Classic and a category in the other three appearances. Each appearance draws the Algorithms card in its own style. Both knowledge maps gain a Computer Science chapter, and both are now titled "Knowledge Map". The card lists the foundation check, understanding check and Intuition Lab activity as not available yet.

Current inventory: 17 subject cards (6 School Mathematics, 8 Further Mathematics, 2 Science, 1 Computer Science) and 3 cross-disciplinary projects.

See [the review note](review/algorithms-middle-school-20261109.md).

## 2026-11-01 · Stacked fractions on screen

Fractions written with a slash are drawn stacked on every published page, in English and Spanish:
- numbers such as 2/3;
- expressions such as n/2, σ/√n, (n + 1)/(n + 2) and C(n, n/2) / 2ⁿ.

It is display-only. Content, translations, answer checking, learner answers, records and exports keep the slash. The page text keeps it too, so copying, search and screen readers get the slash form. Units (m/s, km/h, J/(kg·K)), words, labels, dates, counters, form fields, charts and learner text are not drawn. Translation passes restore the original text before translating and draw again afterwards. The parser was checked against all 25,495 catalog strings. See [the review note](review/stacked-fractions-20261101.md).

## 2026-11-01 · Probability part 4: Statistics lesson on sampling distributions

Statistics has a fifth lesson, "How much does a sample mean vary?", in English and Spanish. It finishes the Probability course plan.

- **The lesson.** A right-skewed spinner (μ = 2.2, σ = 1.4) shows that E(x̄) = μ, that the standard error is σ/√n, and that the distribution of x̄ approaches a normal curve while the data keep their skew. The chart shows the exact distribution of the mean for n = 1 to 16, with an optional normal curve.
- **Saved sessions.** A session saved with the four earlier lessons opens unchanged, with an empty place for lesson 5 and a `lessons_added` event. A finished session resumes at lesson 5, and the page says that a lesson was added.
- **Pointers to Probability.** The Benford "uses" line, the Discrete Mathematics hats project and the Game Theory shared-printer step 08 now point to the Probability course.
- **Checks.** The test computes the exact distribution with BigInt for every n, and builds a finished record with the earlier version's engine to check the upgrade.

See [the review note](review/statistics-sampling-20261101.md).

## 2026-11-01 · Probability part 3: Intuition Lab activity

Intuition Lab has a sixteenth activity, "More tosses. More often exactly half?", in English and Spanish. The Probability card now has every activity, and its "not available yet" note is gone.

- **The question.** Is exactly half heads more likely with 100 tosses than with 10? No: two more tosses multiply that probability by (n + 1)/(n + 2), so it falls from 0.246 to about 0.08.
- **What does settle.** The proportion of heads: P(0.4 ≤ heads/n ≤ 0.6) rises from about 0.656 to about 0.965, while the expected gap |heads − n/2| grows from about 1.23 to about 3.98.
- **Checks.** The test computes every readout exactly with BigInt and checks the ratio identity. It lists all 64 sequences of 6 tosses for the transfer answer (20) and checks each number the explanation states.

Current inventory: 16 subject cards, each with a foundation check, an understanding check and an Intuition Lab activity. See [the review note](review/probability-intuition-20261101.md).

## 2026-11-01 · Fixes from an outside deep audit

A deep audit recomputed the published questions independently. It found no wrong answer key, proof or translation of meaning. It did confirm grading, input and wording problems. All of these are now fixed, each with a test that fails on the previous code:

- **Units:** a matching unit from the field label is accepted in all 244 unit-labelled number fields, including Spanish unit words and $ written in front. Before, 47 fields refused units such as cm², L, km and kW.
- **Linear Algebra:** the learning engine, the lesson checkpoint and the Matrix Explorer prediction now require exact answers.
- **Matrix Explorer:** entries follow the declared steps of 0.5, so rank is exact and a tiny invertible matrix is no longer called singular.
- **Coordinate Geometry:** the project checks distances to two decimal places, and checks "equal distances" and "on the road" exactly.
- **MathVoice:** a number matches only when it rounds correctly to two places.
- **Saved reports:** they draw each question's given table, matrix and graph from the snapshot.
- **Wording and translation:**
  - Benford's step 1 and step 6 no longer speak of chance about a fixed list;
  - the Intuition Lab chord condition says "inside the circle";
  - two Number Theory sentences are now exact;
  - the Linear Algebra follow-up count reads 4;
  - one Algebra II option is now translated.

Foundation question bl-f10 needs a versioned foundation bank before its wording can change, so it is left for a later change. See [the review note](review/deep-audit-fixes-20261101.md).

## 2026-11-01 · Probability part 2: foundation and understanding checks

Probability now has a 15-question foundation check (30 parts) and a four-problem understanding check (16 parts), in English and Spanish. The course page, homepage card and check menus link to both.

- **Foundation check.** It covers fractions, decimals and percents, counting outcomes, powers of fractions, averages, inequalities, and reading "at least one", "and" and "or".
- **Understanding check.** It tests complements, Bayes' rule, linearity of expectation, waiting times, and the binomial distribution against Chebyshev's bound, each in a new setting.
- **Independent recomputation.** A separate test recomputes every foundation answer by listing outcomes, and `scripts/audit-challenges.py` recomputes every understanding answer the same way.
- **Saved records.** Records saved with the fourteen earlier foundation subjects still open. The understanding-check bank becomes `quidence-challenges-11`.

See [the review note](review/probability-checks-20261101.md).

Current inventory: 72 diagnostic problems, and foundation checks in fifteen tracks.

## 2026-11-01 · New course: Probability (part 1, ten proof projects)

Probability is now its own Further Mathematics course (`courses/probability/`), instead of the last lesson of Statistics. Ten projects of four steps each run from de Méré's dice, the problem of points and a positive screening test, through Bertrand's boxes and Monty Hall, shared birthdays, fixed points of a shuffle, waiting for a six and collecting stickers, to the Galton board and the law of large numbers. They are in English and Spanish.

- Numeric answers are exact fractions. Where a field says so, correctly rounded decimals are also accepted. Written proofs are saved for review.
- Each project has a seeded simulation lab, which shows counts only after the learner acts.
- A toolkit of four proofs supplies the rules the projects use.
- An independent content review found one blocker (a stated number of decimal places that did not match the grader) and twelve other fixes; all were made. See [the review note](review/probability-projects-20261101.md).
- Foundation and understanding checks, an Intuition Lab activity, and a Statistics lesson on sampling distributions come in later parts.

Current inventory: 16 subject cards (6 School Mathematics, 8 Further Mathematics, 2 Science) and 3 cross-disciplinary projects. Probability has 10 proof projects, 40 steps and 83 answer fields.

## 2026-11-01 · Fixes from an outside site audit

An outside audit listed seven problems, and all seven were confirmed in the source.

- A fraction written with decimals, such as 0.3/0.1, now matches an integer answer in the foundation checks, understanding checks and field projects. The new numeric policy is `written-precision-4`.
- A Linear Algebra vector component must match exactly; before, (3.009, −2.009) counted as (3, −2).
- In the Algebra module, an answer entered after the report showed the reference answer is recorded as `after_reference_answer`. It is no longer counted as independent first-try evidence.
- The on-page foundation report now shows each question's given table, matrix and graph.
- The cross-disciplinary page header now says 3 projects and 18 steps.
- The Basic Logic tool rule now says "exactly when". The project bank becomes `quidence-projects-8`, and records saved under bank 7 keep the original wording.
- The Benford test lab now states its 5% conclusion together with its random-sample premise.

Saved answers are not rewritten. Earlier results stay readable under the rule they were saved with. See [the review note](review/site-audit-20261101.md).

## 2026-11-01 · Two course descriptions corrected (probability)

The basics of probability, events, conditional probability and independence, are taught systematically only in the last Statistics lesson. No course teaches random variables, expected value or probability distributions; the Benford project introduces expected counts and the chi-square test for its own step 6, and the Game Theory and Discrete Mathematics projects use probability directly. The Benford project's `uses` line no longer credits Statistics with expected counts and the chi-square test. The knowledge map's Probability node now says what the Statistics lesson covers and that the Statistics course does not yet teach random variables, expected value or probability distributions. In Spanish, the map's related-course links now show the course name in Spanish, such as «Estadística», instead of the English title. A separate Probability course is planned. See [cross-disciplinary-benford-20261101.md](review/cross-disciplinary-benford-20261101.md).

## 2026-11-01 · Cross-disciplinary projects, part 3: Benford's law

The Cross-disciplinary Projects section has a third project, "Why do so many numbers start with 1?" (`cross-disciplinary/?project=cross-p03`), in English and Spanish. It counts the first digits of the powers of 2, derives Benford's law P(d) = log₁₀(1 + 1/d) from the mantissa on a log scale, proves that log₁₀ 2 is irrational, shows why a change of units keeps the law, and ends with the chi-square test and why a failed test is not proof of fraud. It draws on Statistics, Algebra II, Pre-calculus and Number Theory. See [cross-disciplinary-benford-20261101.md](review/cross-disciplinary-benford-20261101.md).

Current inventory: 15 subject cards (6 School Mathematics, 7 Further Mathematics, 2 Science) and 3 cross-disciplinary projects.

## 2026-11-01 · Logo requests are no longer cancelled by the swap

When `themes.js` switched a logo to its other version while the first image was still loading, Chrome cancelled that request. Visitors saw nothing wrong, but on a busy machine the activity and brand browser tests counted it as a failed request. A request still loading is now handed to a detached image, so it finishes. The themes browser test delays the first version and checks that no request fails. See [logo-load-20261101.md](review/logo-load-20261101.md).

## 2026-11-01 · Number Theory project 11: fractions that force whole numbers

Number Theory has an eleventh project, "Fractions that force whole numbers" (`nt-p11`), in English and Spanish, fourth on the route after Tickets & thresholds. It starts from a word problem: 88 books shared between two classes, with 2/9 of one class's books math books and 13/16 of the other's literature books. The fractions become divisibility conditions, and 9x + 16y = 88 is solved modulo 8. Later steps cover inverses modulo 12, the hundred fowls problem from Zhang Qiujian's Mathematical Manual, the general solution of ax + by = c, and the gcd condition. Each step has an animated lab. See [number-theory-fractions-20261101.md](review/number-theory-fractions-20261101.md).

Current inventory: Number Theory has 11 proof projects, 48 steps and 137 answer fields.

## 2026-11-01 · Logo follow-up for slow devices

On a busy machine, Chrome can paint a page before it runs the first animation frame, so Classic could still show the dark logo briefly. Logos are now hidden by CSS until themes.js settles their version, and they are settled as soon as they are parsed. With the CPU slowed six times, no wrong-color logo shows after paint, in any appearance. See [logo-load-20261101.md](review/logo-load-20261101.md).

## 2026-11-01 · A steady logo while pages load

The records banner, the appearance bar and the language row now go in before a page is painted. Before, they were added after it was painted and pushed it down. The logo's color is chosen before its first paint, so Classic no longer shows the dark logo on its dark headers first. The themes browser test fails if the logo is swapped after paint or, in English, moves after paint. Spanish pages still move once while they are translated. See [logo-load-20261101.md](review/logo-load-20261101.md).

## 2026-10-31 · Readable header text in every appearance

Header text is now readable in every appearance. In Classic, the Math Voice Lab header had white text on a white background. In the illustrated appearances, the header subtitle on Discrete Mathematics, Number Theory and Cross-disciplinary Projects was light gray on a light background. The themes browser test now fails when header or toolbar text has less than 4.5:1 contrast. See [header-contrast-20261031.md](review/header-contrast-20261031.md).

## 2026-10-31 · Standalone links become buttons

Standalone navigation links and actions now look like buttons in every appearance, on every released page. Before, some were underlined or plain text, such as the Cross-disciplinary Projects top bar and the course navigation strip on course pages. Links inside sentences and in page footers stay links. The themes browser test now fails if a standalone link or action looks like plain text. See [link-buttons-20261031.md](review/link-buttons-20261031.md).

## 2026-10-31 · Cross-disciplinary projects, part 2

The Cross-disciplinary Projects section has a second project, "Two puzzles, one sequence" (`cross-disciplinary/?project=cross-p02`), in English and Spanish. It counts the regions made by the chords of a circle and the pieces made by cuts of a four-dimensional ball, and proves that the two always agree. See [cross-disciplinary-chords-20261031.md](review/cross-disciplinary-chords-20261031.md).

Current inventory: 15 subject cards (6 School Mathematics, 7 Further Mathematics, 2 Science) and 2 cross-disciplinary projects.

## 2026-10-31 · Cross-disciplinary projects

The homepage has a Cross-disciplinary Projects section with its first project, "How many pieces can n cuts make?" (`cross-disciplinary/`), in English and Spanish. It has six steps with animated labs, from a stick to a pizza to a ball, and draws on Geometry, Algebra II, Discrete Mathematics and Basic Logic. See [cross-disciplinary-ball-cuts-20261031.md](review/cross-disciplinary-ball-cuts-20261031.md).

Current inventory: 15 subject cards (6 School Mathematics, 7 Further Mathematics, 2 Science) and 1 cross-disciplinary project.

## 2026-10-30 · Basic Logic, part 4

Intuition Lab has a fifteenth activity, "Which cards would you turn over?", the card-selection task for Basic Logic. Every subject card now has a foundation check, an understanding check and an Intuition Lab activity. See [basic-logic-intuition-20261030.md](review/basic-logic-intuition-20261030.md).

Current inventory: 15 subject cards (6 School Mathematics, 7 Further Mathematics, 2 Science). Every card has a foundation check, an understanding check and an Intuition Lab activity; Intuition Lab has 15 activities.

## 2026-10-30 · Basic Logic, part 3

Basic Logic has a 15-question foundation check and a four-problem understanding check, in English and Spanish. The diagnostic bank is now `quidence-challenges-10`, with 68 current problems; foundation records saved with thirteen subjects still open. A shared report sentence, "Recheck: …", now reads correctly and is translated on the Spanish site. The Intuition Lab activity is the only activity the card still lists as not available. See [basic-logic-checks-20261030.md](review/basic-logic-checks-20261030.md).

Current inventory: 15 subject cards. Every card has a foundation check and an understanding check; every card except Basic Logic has an Intuition Lab activity.

## 2026-10-30 · Basic Logic, part 2

Basic Logic has two bilingual field projects: a robotics club's rule (connectives, a conditional and its converse, and a rule with parentheses) and a farmers' market survey (a three-set Venn diagram, all/some claims, and bounds that premises force). The field-project bank is now `quidence-projects-7`; version 6 is frozen and its records still open. See [basic-logic-projects-20261030.md](review/basic-logic-projects-20261030.md).

Current inventory: 15 subject cards. Every card except Basic Logic has a foundation check, an understanding check and an Intuition Lab activity; Basic Logic has its lessons and field projects. The homepage counts 22 field projects.

## 2026-10-30 · Basic Logic, part 1

Basic Logic is a new School Mathematics course at the High School level, with four bilingual lessons: statements and truth tables, conditionals, valid arguments and fallacies, and quantifiers and syllogisms. Its models are truth tables and a three-set Venn diagram. The knowledge map has a new "Logic" node, and the illustrated map has a Basic Logic course node. Lesson work is saved under `basic-logic_beta01_session_v1`. Two field projects, the foundation and understanding checks, and an Intuition Lab activity are planned as later parts; the card lists them as not available yet. See [basic-logic-course-20261030.md](review/basic-logic-course-20261030.md).

Current inventory: 15 subject cards (6 School Mathematics, 7 Further Mathematics, 2 Science). Every card except Basic Logic has a foundation check, an understanding check and an Intuition Lab activity; Intuition Lab has 14 activities. The source inventory has 561 records, all still not-cleared.

## 2026-10-30 · Discrete Mathematics, part 3

Intuition Lab has a fourteenth activity, "It doubles each time. Every time?", the circle-regions problem for Discrete Mathematics. Every subject card now has a foundation check, an understanding check and an Intuition Lab activity. See [discrete-math-intuition-20261030.md](review/discrete-math-intuition-20261030.md).

## 2026-10-30 · Discrete Mathematics, part 2

Discrete Mathematics has a 15-question foundation check and a four-problem understanding check, in English and Spanish. The diagnostic bank is now `quidence-challenges-9`, with 64 current problems. The Intuition Lab activity is the only activity the card still lists as not available. See [discrete-math-checks-20261030.md](review/discrete-math-checks-20261030.md).

Current inventory: 14 subject cards. Every card has a foundation check and an understanding check; every card except Discrete Mathematics has an Intuition Lab activity.

## 2026-10-30 · Discrete Mathematics, part 1

Discrete Mathematics is a new Further Mathematics course with ten bilingual proof projects (40 steps, 90 answer fields). Its labs cover graph coloring, grid paths, pigeonholes, Hanoi, chessboard and tromino coverings, Königsberg, domino strips, derangements and Kruskal's algorithm. The knowledge map and illustrated map open it, and its records are kept under `quidence:discrete-math:v1`. The foundation check, the understanding check and an Intuition Lab activity are planned as later parts; the card lists them as not available yet. See [discrete-math-projects-20261030.md](review/discrete-math-projects-20261030.md).

Current inventory: 14 subject cards (5 School Mathematics, 7 Further Mathematics, 2 Science). Every card except Discrete Mathematics has a foundation check, an understanding check and an Intuition Lab activity. The source inventory has 529 records, all still not-cleared.

## 2026-10-29 · Status update

Changes since the 2026-10-14 entries, with their release notes:

- **Appearances:** Classic card rows follow the Physics 1 layout (#40), Geometric Studio is built from the approved reference (#41), the illustrated themes lose their outer frames (#43), and the desktop subject hub is wider in all four appearances (#44). The homepage interface from before the Intuition Lab view is restored, with a fixed Atlas Geometry pyramid and new Coordinate Geometry card art (#56). Cards note the activities a course does not have yet (#57). See [classic-card-rows-20261014.md](review/classic-card-rows-20261014.md) and [geometric-studio-20261014.md](review/geometric-studio-20261014.md).
- **Game Theory:** bilingual projects and decision cases (#42).
- **Knowledge map and Calculus:** map topics link to learning, Calculus has a dialogue route (#45) and a wider exploration interface (#47).
- **Intuition Lab:** a third homepage view (#48, #49) with one design per appearance (#56). It now has 13 activities, one per subject. See [intuition-lab-integration.md](review/intuition-lab-integration.md).
- **Voice:** voice dialogue activities stay in English without changing other language preferences (#46). The Math Voice Lab covers six subjects (#50–#52, #54), and reviewed English dictation is available in explanation fields (#53). See [AGENTS.md](AGENTS.md), [the Math Voice Lab README](demos/college-voice-lab/README.md) and [reviewed-dictation-20261026.md](review/reviewed-dictation-20261026.md).
- **Coordinate Geometry:** two guided projects (#55), then a foundation check and understanding check (#59, with a card layout fix in #60), four lessons (#61), an Intuition Lab activity (#62) and a homepage projects link (#63). See [coordinate-geometry-integration.md](review/coordinate-geometry-integration.md) and the four 2026-10-29 notes in `review/`.
- **Number Theory:** a four-problem understanding check (#58). See [number-theory-understanding-check-20261029.md](review/number-theory-understanding-check-20261029.md).

Current inventory: 13 subject cards (5 School Mathematics, 6 Further Mathematics, 2 Science). The diagnostic bank has 60 current problems and 236 answer parts; Game Theory's 15-question check is separate. Every card has a foundation check, an understanding check and an Intuition Lab activity; Geometry and Algebra II gained their foundation checks on 2026-10-29. The 目前狀態 section below still reflects the 2026-10-08 review, except for its inventory bullets, which are updated.

## 2026-10-14 · Remembered site-wide appearance

Paper, Atlas and Studio are available on all 24 public pages. The shared head initializer restores the browser preference before styles load; live changes preserve locale, activity inputs and saved records. Portable reports embed the selected style and print on white paper. Validation and scope: [themes-2026-10-14.md](review/themes-2026-10-14.md).

## 2026-10-14 · Corrected external review

Implemented scope, evidence and remaining conditions: [external-review-2026-10-14.md](review/external-review-2026-10-14.md). The source inventory contains 405 records (385 active, 20 historical-only), all still not-cleared.

## 2026-10-13 · 下拉控制項箭頭間距

- 語言按鈕的箭頭距右邊框 12px，右側預留 36px，避免文字與箭頭重疊。
- 全部公開頁面的單選下拉選單共用同一規則，涵蓋 Subject、報告版本/評分、課程實驗與作圖選點；深色語言按鈕用白色箭頭，淺色控制項用深色箭頭。
- 保留原生下拉選擇、鍵盤操作及高對比度模式；更新各頁面的資源指紋。
- 數論頁語言控制項加寬至 144px，為手機上 16px 字級的 Español 保留充足空間。

## 2026-10-12 · 與 Qidolab 統一頁面背景

- 頁面底色使用 Qidolab 的暖奶油色 #F8F5EC；980px 以上螢幕沿用相同的淡綠灰與暖橙放射狀漸層。
- 首頁、課程、基礎檢查、專題與報告頁面使用同一背景規則，閱讀卡片保持白色，列印報告使用白色紙面。

## 2026-10-12 · 已審核配色與 Qidolab 導覽

- 23 個公開頁面採用薄霧紫、白色閱讀卡片和深青綠操作色；報告匯出樣式同步。
- 首頁底部保留 Qidolab 正式組合 Logo 與水壺小遊戲配圖，左側卡片以原生錨點捲動到該區域；支援英／西語和減少動態效果。
- 課程產生器、翻譯來源及快取指紋均已納入，避免重新建置後回退。範圍和驗證見 [本輪整合紀錄](review/mist-teal-qidolab-20261012.md)；原有實體裝置列印和 Safari 複測待辦繼續保留。

## 2026-10-10 · Number Theory 與知識地圖發布

- 新增數論：10 個專題、43 個步驟、120 個答題欄位及完整證明；首頁、學科卡片和知識地圖均可進入。現有十門課與歷史紀錄保持相容。
- 數論題目、完整證明、選項、互動模型與匯出均提供英/西雙語；西語按墨西哥常用拉美用詞複核。證明回答僅儲存待審，不自動判成正確。
- 修復數論的跨分頁儲存衝突保護；加入裝置備份。移除地圖中含義不明的大圓，並保持既定地圖比例。
- 發布範圍與驗證：[數論發布紀錄](review/number-theory-release-20261010.md)。

## 2026-10-09 · Logo / 西語審核修復

- 入門課回饋中的學生解釋加上獨立原文保護；停用逐詞替換，只翻譯已複核的完整文案/格式。未知句子保持完整並記錄待補譯。
- 數值輸入明確使用小數點、不使用千分位。逗號輸入留在草稿，點號可能表示千分位時先展示實際讀取值，要求主動確認；儲存原始輸入和確認紀錄。既有數值精度規則及歷史判定保持原樣。
- Saved reports 深色頁首改用白字 logo；報告去重標題、日期改成明確月份，兩張西語封面修正文字版面。新增 PNG 主螢幕圖示及分享圖；英文啟動不載入西語詞庫。
- 擴大自動檢查到課程步驟、實驗讀數、介紹、紀錄列表、回饋、完整報告與匯出；品牌檢查增加實際背景對比度。範圍及後續 SEO/印刷計畫見 [審核修復紀錄](review/logo-spanish-followup.md)。
- 本次程式碼和 Cloudflare 更新包按完整迴歸結果交付；正式網域部署仍以實際上傳為準。

## 2026-10-09 · 使用者新向量 logo 與雙語發布

- 採用 Stephen 上傳的向量圖，原檔案儲存在 `design/brand/quidence-logo-source.svg`；保留全部前景路徑及字形，去除顯示版藍色背景與外部留白。深色頁首用白字/薄荷綠，淺色頁面和報告用深藍字/深青綠。
- 22 個公開頁面的所有品牌入口、課程產生範本、瀏覽器圖示與離線報告統一使用新標誌；移除舊首頁 PNG 及其濾鏡裁切。品牌資源帶內容指紋，避免舊資源混用。英文和西班牙語共享同一標誌。
- 西班牙語版 PR #21 已合併；補齊專題介紹的兩個片段譯文，評分規則和學生原文不變。
- 檢查：完整 `npm test` 通過；雙語瀏覽器檢查 88 組版面、72 項題目/專題、20 個報告通過；既有瀏覽器快取/草稿檢查 80 組版面、40 份草稿通過。新標誌核對英/西兩種語言、22 頁、四種寬度共 176 組版面及兩份離線報告，均無標誌遮擋、裁切、橫向溢出和資源載入失敗。
- 上傳 Cloudflare 使用本次新 logo + Spanish ZIP；GitHub 合併與正式環境上傳分別完成，網站上傳狀態以實際部署為準。

## 2026-10-09 · English / Spanish version

- 新增 English / Español 切換；首頁、課程、題目、專題、回饋、報告和 SVG 封面支援中性西班牙語。URL 與本機語言偏好可保留選擇。
- 翻譯分科完成後統一複核：7,079 條編號譯文、動態條件與目前版本派生文案；修正第二個方程式右端的譯法，並補全 u<f 光學限制。數字、單位、符號、否定和精度 AND/OR 條件已核對。
- 切換僅更新展示，不重新載入課程、不改答案值、原文、評分規則或歷史紀錄。學生解釋、學習請求和審核筆記保持原文；Markdown/PDF 採用在地化展示副本，JSON 原始證據保留。
- 驗證：383 項題目指紋未變；22 個公開頁面 × 4 寬度；52 診斷題、20 專題和 20 報告；切換前後輸入/存檔一致，頁面錯誤及目前題目英語殘留為 0。既有數學/儲存/安全測試通過；瀏覽器快取迴歸及 CI 結果以該 PR 檢查為準。
- 上傳 Cloudflare 使用新 Spanish ZIP；尚未替使用者部署正式網站。原有使命、教學方向及研究/驗證邊界繼續有效。

# Quidence 目前狀態

更新：2026-10-08。本文是目前狀態入口；帶日期的審核文件保留其當時的測試範圍，不把過去的完成事項誤作待辦。新建議的逐項取捨見 [整體建議整改紀錄](OVERALL_REVIEW_2026-10-07.md)。目前物理分課範圍見 [兩課設計與審核](PHYSICS_TRACKS_DESIGN_2026-10-08.md)，[原 Physics 試點](PHYSICS_COURSE_DESIGN_2026-10-08.md)保留歷史範圍。Claude 複查摘要見 [第二輪迴歸整改](REGRESSION_REVIEW_2026-10-08.md)，隨後收到的完整文件及物理建議見 [完整報告補充核對](FULL_REGRESSION_FOLLOWUP_2026-10-08.md)。物理第三輪回饋與驗收範圍見 [物理 v3 整改](PHYSICS_V3_REVIEW_2026-10-08.md)。最新專題/檢查入口介面改動見 [活動導覽審核](ACTIVITY_NAVIGATION_REVIEW_2026-10-08.md)。

## 已完成

- 十科專題和檢查入口共用分層導覽：白色頁首與正文對齊，學科選擇與 Overview / My report 獨立分組，學習、檢查、專題標明目前活動。舊基礎檢查頁同步外殼；跨活動連結隨所選學科更新並開啟新分頁。原導覽 PR #17 已合併；隨後收到的舊資源混用問題已追加資源指紋及入口版本，真實 Chromium 的四種寬度共 80 組版面、40 組草稿流程和舊快取升級迴歸通過，已加入 CI。追加修復 PR #18 已按使用者批准合併，GitHub Actions 通過；範圍及實際截圖見 [資源版本修復](ACTIVITY_ASSET_FIX_2026-10-08.md)；正式網域、Safari 和實體裝置體驗仍需核對。

- 首頁右上角已補 Science 大寫及線上學習/基礎檢查/報告說明；需求下加入預設關閉的報告參考選項，原文隨對應學科新報告儲存，歷史、JSON、Markdown、完整/摘要 PDF 和圖包讀取儲存的上下文。頁底增加 hello@quidence.com 的郵件回饋入口。PR #19 已合併；行為及檢查見 [首頁需求與回饋審核](HOME_REQUEST_REVIEW_2026-10-08.md)。
- 首頁左上角採用使用者提供的放大鏡 Quidence Logo，保留原 PNG，深色頁首用 CSS 顯示白色字標，點選返回首頁。1440、768、375、320px Chromium 版面及首頁連結檢查通過；這次 Logo 更新在獨立審核分支，正式 Cloudflare 發布仍待上傳。見 [Logo 更新審核](HOME_LOGO_REVIEW_2026-10-08.md)。

- 物理學習頁課數從實際內容讀取；八個原表格活動補上本專案繪製的 SVG，數值讀數統一三位有效數字。修正源電荷固定約束、運動圖等距刻度、導覽間距和專題新分頁行為。手機表格已調整，仍待真實瀏覽器與 Safari 驗收。

- 2026-10-29 更新：11 個數學學科和 2 個物理基礎課；診斷題庫 60 道現行題、236 個答案分量，賽局理論 15 題另計；20 個 field projects，另有數論 10 個、賽局理論 2 個加 1 個決策案例、解析幾何 2 個專題；Intuition Lab 13 個活動。賽局理論已恢復，經濟學不提供活動。
- Science 現拆成 Physics 1 Foundations 與 Physics 2 Foundations。分別有 6/7 個學習單元、24/28 個活動、18/21 個學習題，各有 6 道多分量檢查和 2 道專題。（10-08 時為八個數學學科加兩個物理基礎課，共 52 道診斷、20 個專題；目前數字見上一條。）不宣稱完整進階課、實驗課程或考試準備。
- 兩個物理基礎課分別關聯目前 Physics 1/2 的部分主題；Physics 2 包含熱學、電磁學、光學、波和光子。公開入口暫用中性名稱；AP 相關產品表述需要另行完成商標樣稿程序。原四單元 Physics、舊題和紀錄保留供歷史讀取，不自動遷入新科目。
- 新物理活動從單變數比較推進到反例、約束和模型邊界，均分開呈現預測、比較、解釋。新題採用本專案編寫的虛構情境；獨立複算與自動流程驗證已加入，仍需教師審題、學生試做和實體裝置體驗。分課版本及第三輪整改（PR #16）已按使用者要求合併，網域正式發布另行核對。
- 本機儲存，帳戶及雲端同步暫停；備份、還原預檢查、刪除紀錄、公用裝置提醒。
- 數值按分量檢查；精確數和分數可直接填寫，非整數最終小數須正確捨入，數學題並至少有兩位小數及兩位有效數字；Physics 1/2 新提交接受正確捨入到至少三位有效數字的結果，不要求大數保留兩位小數。很小的非零值不能四捨五入成零。支援有界科學記號及與欄位標籤一致的可選單位，不自動換算其他單位。新提交記錄精度規則版本；舊判定保留，規則導致的新舊差異單列待複核。
- 新題已修正重複題、秩的捷徑、沿用前題答案、約束邊界及最大值格式洩題；保留舊題版本供已有紀錄讀取。
- 學生解釋和開放作答不自動認定理解；簡潔公式、圖和不同合理方法交給意義複核，不按關鍵字、文法、字數或速度扣分。
- 專題不顯示未經校準的 6.5/10；該設計目標保留在內部資料，不改已有作答定義。
- 共用基礎/診斷/專題報告先展示簡短證據摘要，可單獨開啟摘要 PDF；完整報告保留問題、解釋及歷史。完整 PDF 的正文資料已補全；幾何專題 PDF 包含學生實際作圖，Markdown 可連 SVG 一起打包。
- 新報告採用短指紋；重複判斷比較實際儲存內容。共用檢查報告僅改變呈現、摘要或瀏覽事件時不新增版本；真實作答、提交或複核變化仍留版本。舊報告可手動優化簽名，不刪除歷史。紀錄頁展示本機文字佔用估計及備份提醒。已累積的快照仍佔空間，IndexedDB/備份合併尚未完成。
- 診斷三選一題的顯示位置按工作階段穩定重排，並在連續三題組中分散正確位置；學習課選項也按工作階段穩定重排，頁面值使用顯示位置；答案身份與評分不變。是非題內容中 No 的比例仍須審題，不能用換位置代替內容改造。
- 新幾何作圖儲存手輸分數座標原文；舊作圖缺失的原文不猜測恢復。Geometry C 標籤在窄圖中向三角形外偏移。表格實際溢出時增加右邊緣漸層/箭頭；真實手機和瀏覽器仍待實測。
- 完整複查文件補充審核分支：規範千分位輸入、學生摘要總體計數、LA O/U/V 頂點名、首頁不隸屬說明，以及只針對作者文案的句子/美式拼寫修正。共享課程僅瀏覽介紹頁不存空紀錄，開始學習後儲存，舊紀錄和明確確認的還原保留。學生原文與原始題目定義不替換；評估範圍說明保留在報告，答題頁改用學生能讀懂的提示。這批補充改動與已合併 PR #14 分開審核。
- 靜態發布採用檔案清單，排除內部文件、審核資料、測試資料、舊設計頁和帳戶用戶端；附帶靜態回應安全標頭。持續檢查設定隨程式碼提交，雲端執行結果需另行查看。
- 頁尾對比度提高；“Sign in to sync” 遺留文案移除；儲存庫首頁說明目前能力，教師/輔導者優先於外部 AI 提示。
- 首頁 Linear Algebra / Statistics 配圖改為矩陣特徵方向和迴歸殘差。2026-10-07 使用者審核修正版後決定替換原檔案；產生腳本同步更新，矩陣欄距、變換箭頭標註和統計刻度已校正。
- 使用者原始 162 頁 PDF 已取得、可抽取文字並渲染。Q11/P4 來源比對和權利證據仍未完成；清單沒有任何題因此自動獲得版權清除結論。

## 需要使用者審核

| 順序 | 審核內容 | 具體做法 | 通過標準 / 需要回覆 |
| --- | --- | --- | --- |
| P1 | 專題/檢查入口導覽 | 從首頁進入任意數學科目及 Physics 1/2 的兩個入口；桌面及手機查看學科選擇、活動醒目提示、Overview / My report；填寫草稿後切換學科再回來 | 控制項不擠壓、不橫向溢出；跨入口到正確科目並在新分頁開啟；原草稿可繼續 |
| P0 | macOS 輸出 PDF 後卡死 | 在基礎檢查、診斷、專題各開啟完整報告及摘要；在獨立報告頁儲存 PDF，也測試取消列印；關報告頁後回活動，捲動、點按鈕、改答案並重新整理 | 頁面正常回應，原紀錄和新草稿都在；失敗時給瀏覽器名稱/版本、科目、儲存或取消的步驟 |
| P0 | 線上介紹頁承諾 | 確認 `www.quidence.com` 介紹頁的發布儲存庫或託管專案；採用整體整改紀錄中的替換文案，圖註標成範例解法 | 實際網頁與 meta description 均不再把自動逐步檢查說成已實作；該頁面尚未由本次儲存庫合併發布 |
| P0 | 原件來源與 Q11/P4 | 標記原 PDF 的自編頁和外部摘錄；先給出 Q11/P4 開發時參考的頁、教材/試卷/網站出處及許可（如有） | 能對應到具體來源並留下審核結論；僅有原件、換數字或程式碼重寫不能替代這一步 |
| P1 | 數學推理及題目診斷價值 | 優先重做改過的參數系統/秩、複合變換反推、Calculus 最大值、Algebra I 約束專題和 Geometry 輔助線題 | 不憑題幹洩露或前題答案過關；合理的簡潔公式能供意義複核；給出容易猜中或無法區分理解的題 |
| P1 | 備份和報告優化體驗 | 先下載備份，在獨立瀏覽器資料夾還原；點 Optimize saved report copies，比較所有報告版本及原始解釋；再次匯出 | 不丟版本、時間戳、圖或原文；遇到衝突明確停下、不覆蓋另一份紀錄 |
| P1 | 手機/iPad 圖表與作圖 | 375px 左右寬度查看 Statistics 的 B attempts 欄，橫向滑動；實體裝置放點、輸入分數、連線、復原及列印圖 | 表格溢出時右側有提示，滑到底提示消失；觸控不誤操作，圖和標籤清楚；新分數座標原文在重新整理、報告及備份後保留 |
| P1 | 摘要是否有用 | 對比學生摘要與完整報告，核對每條摘要的具體題目和選擇規則 | 沒把解釋未審說成不會；沒有把相符分量說成掌握；學生能據此開始下一次討論 |
| 產品決定 | 第一批使用者 | 選擇“你自己的小範圍學生 / 自學高中生 / 學校教師”，並說明是否用於正式研究 | 用此決定後續試做、回饋模式和教師功能；目前不自動收集學生資料或開啟研究用途 |
| P1 | 兩個 Physics 基礎課的範圍與難度 | 試做 6/7 單元、各 6 道檢查和 2 道專題；按兩課設計表核對熱學、電磁、轉動、流體、光學的假設和英文負擔 | 對應部分基礎，不冒充完整課程；數值核算與 DOM 流程驗證不替代教師專業複核或實體裝置體驗 |
| P1 | Safari / Firefox 升級與容量 | 先匯出舊備份；升級後依次開啟所有舊報告，比較版本數、紀錄頁文字佔用和瀏覽器儲存 | 僅瀏覽報告不增加快照；一次真實複核或新提交產生新版本。紀錄頁估計不是實際瀏覽器剩餘容量 |

商標、Logo 仍由使用者處理。帳戶、AI 語意評分、班級彙總、研究匯出等保持暫緩。

## 下一輪順序

1. 完成 P0 實體裝置和線上文案核對；補 Q11/P4 來源證據。
2. 在專題/檢查入口 Chromium 迴歸的基礎上，繼續補完整作答、報告/摘要、備份還原及手機圖表；更新其他舊瀏覽器腳本的過時六科斷言。
3. 為持久紀錄設計 IndexedDB/可重新產生報告及遷移方案；備份合併先定義工作階段身份、草稿/提交/回饋歷史衝突規則。
4. 在確定首批使用者之後開展小範圍試做，收集範圍、授權、用途由使用者先確認。
5. 線性方程式步驟檢查做有限試點：明確解集合和定義域規則；不把等式變形的正確性當成理解認證。
6. 後續再考慮練習模式、跨科作圖及教師檢視；進一步審題處理是非題內容偏向。

不要以測試通過、來源指紋、原件可讀或本機儲存為依據聲稱全面數學診斷認證、智慧財產權清除或法律免責。

## 2026-10-12 · Restore Game Theory (AC01)

- Restored the original four English lessons, payoff-table explorer, eight fresh checks, and existing record schema from the archive.
- Added Game Theory to Further Mathematics subject choices, College Level cards, and the University Maths map, with links to discrete reasoning, linear algebra, and optimization.
- Re-enabled the existing 15-question foundation check and 6-question further check. The diagnostic and field-project inventories keep their current counts.
- Included the restored public files in the release and SEO policies. Original question definitions and archived snapshots remain unchanged.
- Added the required Cloudflare previews block.
