# The eight accounting lessons, read as a beginner (1 January 2027)

Course: Financial Accounting. Files: `assets/accounting-content.js` (texts), `assets/course-app.js` and `assets/course.css` (how a step is shown), `tests/accounting.test.cjs`, `scripts/test-accounting-browser.cjs`.

## What was wrong

Each step opens with its title and one question, "Predict first". The text and the model stay closed until the learner has written a prediction or said "not sure". The lessons were written and checked as if the text stood above the question. It does not. So:

1. **Questions about things nobody had explained.** Of the 32 predictions, 13 used a word or a number that came only in the closed text. Two more (1.4 and 6.4) leaned on something that was only implied, or that stood three steps back. Lesson 8, step 4 asked "How large is the entry on November 30?" and nothing else. Lesson 6, step 2 asked about a "current ratio" that no step had named yet. A learner could only guess or give up.
2. **Titles that gave the answer away.** Eight steps, for example "Profit is not cash." above the question "Must cash from operating be $1,500 too?". The goals of lessons 3 and 4 answered the question before the lesson.
3. **One question that was never answered.** Lesson 7, step 3 asks if two entries raise net income by $100. Neither the text nor the model said so afterwards.
4. **Long blocks of text.** Every step was one paragraph, up to 200 words. On a phone that is more than one full screen without a break.

Every one of these had passed the earlier readings. Those readers, AI and not, had the text in front of them. This time the order of the real page was checked first, in a browser, for all 32 steps.

## What changed

- **Facts before the question.** Fifteen steps now show one to four sentences before the question: 1.4, 2.1, 3.1, 3.4, all of lesson 6, lesson 7 from step 2, all of lesson 8. They hold what the question needs and stop before the answer.
- **No question changed.** All 32 predictions and all 48 questions of the lessons keep every letter. A prediction saved earlier still stands under the question it was written for. The saved record holds only the learner's words, so a changed question would have put old answers under a new question. Beside a saved prediction the page now repeats the question, but not the new facts, because an earlier learner did not have them.
- **Titles and goals.** Eight step titles and two goals name the topic and no longer the answer.
- **Paragraphs.** The longest paragraph has 77 words now.
- **About forty sentences.** Each was a place where a reader stopped or misread. Examples: "both go up with a credit" could mean Accounts Receivable and Equipment, which would be false; the same $1,500 stood for two different things in one sentence; "many books" meant textbooks, next to "the shop's books". Lesson 7, step 3 now answers its question. Lesson 6, step 3 asks about a month in which half of the repairs are paid, and its text works out a month with three quarters paid. It says so now; before, a learner with the right answer could think it was wrong.

## What studies say about guessing first, and what they leave open

Only abstracts were read, except for Seabrooke and others, which is open to read.

- A guess before the lesson helps memory of the thing that was asked, and only of that. St. Hilaire, Chan and Ahn put 97 and 91 results together: a medium effect on what was asked (g = 0.54) and almost none on the rest (g = 0.04). <https://doi.org/10.3758/s13423-023-02353-8>. This is a reason to settle every question that is asked. Lesson 7, step 3 did not.
- Does a guess still help when the learner cannot connect it with the answer? The studies disagree. Huelser and Metcalfe found a benefit for related pairs of words and none for unrelated ones. <https://doi.org/10.3758/s13421-011-0167-z>. Seabrooke and others report the same pattern from several studies, and name one exception themselves. In their own three experiments, guesses that were near the answer helped more than guesses that were far from it, but learners only recognized the words better; they did not remember better which word belonged to which. <https://doi.org/10.3758/s13421-021-01218-6>. Taggett and others (2026) found a benefit whether the pairs were related or not. <https://doi.org/10.1037/xlm0001543>.
- Pan and Carpenter reviewed the field and say that the size of the effect depends on the procedure and on how learning is measured, and that best practice for teaching is still open. <https://doi.org/10.1007/s10648-023-09814-5>.

What is missing, as far as these pages show:

- The studies of relatedness use pairs of words. A prediction about a month's net income is a small piece of reasoning. Nobody has shown that the two behave alike.
- They measure memory, mostly soon afterwards. They do not ask if the learner understands why.
- No study was found that compares the same question with and without the facts it needs, and none with accounting beginners or with people who read in a second language.

So research does not prove that the added facts help. They are there for a simpler reason: a question that cannot be understood measures nothing and discourages the learner. Showing the facts first also has a possible cost. The learner has more to read before doing anything. That is why they are short and the rest of the text stays closed.

## How it was checked

- **Order.** A test goes through the course in the learner's order and fails if a prediction uses one of 17 terms, or "the" and an amount in dollars, before a text or a fact has brought it. Titles and goals do not count, because they only name a thing. With the added facts taken out, it reports eight of the steps. The other seven need facts that no list of terms can find; for them the test only makes sure that the facts stay.
- **Numbers.** Every amount in the added facts is compared with the model of its step, and the facts must not contain the answer.
- **Length.** No paragraph over 80 words, no sentence over 36.
- **Browser.** Before the prediction only the facts and the question are there. Afterwards the whole text is there, paragraph by paragraph, next to what was asked.
- **Readers.** Two AI readers read the whole course in the learner's order, each without knowing what had been found before. The first read the old version. Its list of questions that cannot be understood held all 13 that had been found by reading the page, and added the titles. The second read the new version, answered every prediction before reading on, had what it needed for all 32, and found no wrong sum. It also listed 16 places that could still mislead, and seven statements that were too wide or too narrow. Most of these are corrected: for example, the hint in lesson 1 called every payment to come a liability, also one for work that has not been done yet.
- **Planted mistakes.** Seven in a copy: two wrong amounts in the added facts, an answer among the facts, the facts of one step removed, all paragraphs joined, a wrong amount in the new sentence of lesson 7, and a page that does not show the facts. The tests find all seven.
- **Suites.** The 50 accounting tests and `npm test` pass. The browser suites are still running; their result follows.

## What was left as it is, on purpose

Both readers, who could not see the models, noted that the texts of about ten steps do not say the answer to the prediction. In these steps the model says it, and the activity under the text tells the learner which setting to choose. This was looked up in the models for 1.4, 5.4, 6.1, 6.3, 6.4, 7.4, 8.3 and 8.4. It follows the earlier decision in `check-and-answer-flow-20261229.md`: after a prediction, the next screen is the experiment that shows the answer.

It has a weak side. A learner who does not work with the model never gets the answer, and the studies above give little hope for a guess without one. A link "Want to see the answer?" under the saved prediction, as on the questions, would close this gap. It needs 32 short answers and is a separate change.

## Limits

- No accounting teacher and no learner has read this version. The changes made after the second reader, about twenty sentences and two titles, had no other reader.
- The readers were AI. They find missing words well. They cannot say what it is like not to know something, and both read faster and more patiently than a person.
- The title of lesson 2, "How can a business make a profit and still run short of cash?", still points to the right choice of its first question. It is also the name under which people find the lesson, so it stays.
- Integrated Science opens its steps in the same way and has not been read like this. A first look found a few questions there with the same problem.
