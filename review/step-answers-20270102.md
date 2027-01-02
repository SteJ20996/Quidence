# An answer after every "Predict first" question (2 January 2027)

Courses: Financial Accounting (32 questions) and Integrated Science (96). Files: `assets/accounting-content.js` and `assets/science-content.js` (answers and facts), `assets/course-app.js` and `assets/course.css` (link, feedback list, report), `tests/step-answers.test.cjs`, `scripts/test-check-flow-browser.cjs`, `scripts/test-accounting-browser.cjs`.

## What was wrong

1. **A guess without an answer.** On every other question page a learner can press "Want to see the answer?" after answering. The 128 "Predict first" questions did not have this link. After a guess the page showed the learner's own words, the text and the model. Often neither says in so many words what the answer is. `accounting-readability-20270101.md` named this as the next change.
2. **Questions that could not be understood yet.** In the same record, Integrated Science was listed as not read for this. It has now been read in the learner's order, with only the title and the question in view. Of the 96 questions, 43 used a word, a number or a setup that came only in the text that was still closed. One example: lesson 11, step 3 asked "With a 1% advantage instead of 5%, will dark fur take more or fewer generations to become common?" before anyone had said what a 5% advantage is.
3. **Titles and goals that gave the answer away.** Fourteen step titles and seven lesson goals in Integrated Science did, like the eight titles and two goals changed in accounting the day before.

## What changed

- **The link.** Once a prediction is saved, or the learner has chosen "I'm not sure yet", "Want to see the answer?" stands under it. One press opens the answer at once: a short answer and up to four short sentences that say why. It stays open when the learner comes back. Nothing has to be opened to go on, and nothing is scored.
- **The end of the lesson.** The feedback page lists the four predictions, now each with its answer below. The saved report has the same lines.
- **Facts before the question.** 51 steps of Integrated Science now show one to four sentences before the question: the 43 above and eight that a reader added. One more sentence was added in accounting (lesson 6, step 2).
- **Titles and goals.** The fourteen titles and seven goals name the topic and no longer the answer.
- **No question changed.** All 128 keep every letter, because a saved prediction is shown beside its question. Saved predictions, answers and records are unchanged. A new entry in the record, `step_answer_shown`, only remembers that the answer was opened. Clearing a lesson clears it too.
- **The open sample.** Accounting lessons that are behind a code keep their steps, and so these answers, out of the public page, as before.

## When to show an answer: what studies say, and what they leave open

Only abstracts were read, except for the paper by Mera and others, where the methods and the discussion were read too.

- Mera, Dianova and Marin-Garcia compared an answer given at once with one given a day or two later. At once was better. Guessing helped in both cases. <https://doi.org/10.5334/joc.455>. This fits a link that answers immediately. But the materials were pairs of words that are loosely related, like mouse and computer, and the learners were university students. The authors say themselves that it is uncertain whether the result holds for other learners, other materials and real teaching.
- Folger and others (2026, a preprint without peer review) find that it is the answer itself that has to come at once; a mere "wrong" does not do the same. They measured recall from cues too. <https://doi.org/10.31234/osf.io/h549z>.
- Pan and Sana used texts instead of pairs of words, which is closer to a lesson. Learners who were questioned before reading did well whether or not they were shown the answers, apparently because they then read the text more carefully. <https://doi.org/10.1037/xap0000345>. This weakens the case for the link: where the text contains the answer, a separate answer may add little.
- Motz and others tested this in 30 real classes, from sixth grade to college, with 1,571 students. They showed no answers. Questions before a video helped on average, but the gain depended on answering correctly, and some students skipped the video altogether. The authors speak of a "rich-get-richer scenario". <https://doi.org/10.1037/edu0000978>.

Put side by side, these studies do not contradict each other; they look at different situations. With a pair of words there is nothing but the answer, so everything depends on when it comes. With a text, the reading can bring it. Our steps lie between the two: there is a text, but in many steps the answer is found only by working with the model.

What is missing, as far as these pages show:

- Nobody compared learners who **may** open an answer with learners who always or never see it. The link leaves the choice to the learner, and those who need the answer most may not press it. That is why the feedback page shows all four answers without being asked.
- No study was found that asks whether an answer shown **before** the text makes learners read less of it. The students who skipped the video are a warning. This is the main risk of the change.
- Motz and others suspect that learners with little prior knowledge gain least. They did not test whether an answer, or a few facts before the question, would help exactly these learners. Both are what this change gives them, so here it rests on a guess, not on a finding.

The conclusion for the page is modest. The link is there because a learner who asks for an answer should get one at once; this is the rule on every other question page, and the study of timing points the same way. The studies do not show that learners will understand more. To find out, one would have to look at whether learners who open the answer still use the model. The record now holds both events, but only in the learner's own browser. Nothing is sent anywhere.

## How it was checked

- **Numbers.** A test finds every sum in the 128 answers and works it out again, 38 in all. In both courses the numbers in the answers are compared with the model of the step, so an answer cannot say one thing and the experiment another.
- **Meaning.** A second key, written by hand, holds the main words of all 128 short answers. An answer that is turned around, or that stands at the wrong step, fails.
- **Facts.** A test goes through Integrated Science in the learner's order with a list of terms and fails if a question uses one that nothing has explained. The facts must stop before the answer. Titles and goals must not contain it.
- **Browser.** In both courses the walk through the lessons makes every prediction, opens every answer, and checks the keyboard focus, the text, the width of the page and the feedback list, at 1280 and 320 pixels.
- **Readers.** Three AI readers read the lessons in the learner's order and made up their own answer to each question before they saw the next text. The first two read one course each. In accounting all 32 answers matched. In Integrated Science about 92 of 96 did; one answer was too absolute (11.4, which now says "not until such a mutation appears"), the others were estimates or rested on a fact that the page had not given. Their remarks led to about twenty-five changed sentences and nine more facts. A third reader read both courses after that: 127 of 128 matched, and the last one, 8.2, cannot be worked out exactly without a birth rate. It found no wrong answer, but three inexact details, one fact that is true only of negative feedback, one fact that gave too much away, and ten sentences that invite a wrong reading, for example "Half of 1,500, five times over" (750 × 5?) or a fact that said "both" before it had named two things. Fifteen sentences were changed for this. One remark was followed only in part: with whole-number masses, 100 g of methane gives 275 g of carbon dioxide, and the model, with more exact ones, gives 274. The answer now says "about 274 g".
- **Planted mistakes.** Eleven, one at a time: two wrong sums, a wrong month, a number that differs from the model, an answer among the facts, a term that is no longer explained, the facts of one step removed, and four faults in the page (the link before the prediction, one answer that opens all four, a link that does nothing, a changed line in the report). The tests find all eleven. At first they missed two of them, the wrong month and the unexplained term. The hand-written key, one more term and a list of the 51 steps that need facts were added because of that.
- **Suites.** `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).

## What was left as it is, on purpose

- Integrated Science 14.1 and 24.2, and to a lesser degree 7.1, ask something that the opening question of the lesson has already told. Changing them would put saved predictions under a different question. New questions in their place would need a new version of the lesson. Later the same day they were replaced, and the list turned out to be too short: `review/step-questions-20270102.md`.
- 11.2 has no single answer: which color is better depends on the ground. The answer says so.
- Lesson 4, step 1 uses "ppm" in its activity before step 3 explains it.
- Some steps of Integrated Science are still one long paragraph. Accounting was split into short ones the day before. This is a separate change, made later the same day: `review/science-paragraphs-20270102.md`.

## Limits

- No teacher and no learner has read the answers. All readers were AI, and they read faster and more patiently than a person.
- The answers say what is right in general. They do not look at what the learner wrote, and nothing marks a prediction as right or wrong.
