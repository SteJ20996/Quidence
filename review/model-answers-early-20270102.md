# The model answered a later question first (2 January 2027)

Course changed: Financial Accounting, steps 1.2, 5.3 and 5.4. Files: `assets/accounting-content.js`, `assets/accounting-models.js`, `assets/course-graphs.js`, `assets/course-app.js`, `tests/step-answers.test.cjs`, `tests/accounting.test.cjs`, `scripts/test-accounting-browser.cjs`.

## What was wrong

Every step asks for a prediction before its text and the model open. But a lesson has one model for all four steps. Once it opens in step 1, it stays. So a number, a table or a sentence in it can answer the question of step 2, 3 or 4 before that question is asked.

All 96 questions of steps 2 to 4 in Financial Accounting and Integrated Science were compared with what the model shows in the steps before them, at its starting settings and after each step's own activity. In 26 the answer was on the screen. Each was confirmed in a browser, in the learner's order.

- **Accounting (3):** 1.2, 5.3, 5.4. Changed here.
- **Integrated Science (23), not changed yet:** 1.2, 2.2, 3.3, 3.4, 4.3, 6.2, 8.2, 9.2, 10.2, 10.3, 11.2, 12.3, 14.4, 15.2, 16.2, 18.2, 18.3, 19.3, 19.4, 22.2, 23.4, 24.3, 24.4.
- **Partly shown (13), left as they are:** accounting 3.4; science 1.3, 1.4, 2.3, 3.2, 5.4, 6.4, 9.3, 13.4, 15.3, 16.3, 23.3, 24.2. The learner still has to take a step alone.

## What changed

| Step | Before | Now |
| --- | --- | --- |
| 1.2 | "A shop has $8,000 of assets and owes $3,000. How much of it belongs to the owner?" The model shows $5,000 from the start. | A new question: $11,000 of a café belongs to its owner. Does this mean that the café has $11,000 in cash? *Not necessarily.* |
| 5.3 | "A shop writes its closing entries. Does its cash go up, go down or stay the same?" The activity of step 1 shows it, and so does the opening question of the lesson. | A new question: when did the owner's part grow by $1,500, while the shop worked in April or when it wrote the closing entries afterwards? *While the shop worked in April.* The fact it needs, what the owner's part is, stands before it. |
| 5.4 | The last table of the model shows $8,000 in Repair Revenue on May 31. | The same question. The table stays closed until step 4 is predicted. |

The new question of 5.3 had the same fault in its first draft: the model says "Owner's equity on the balance sheet = $7,500" before anything is closed, and a note adds that this is "already right". Both now stay closed until step 3 is predicted. No activity of steps 1 and 2 needs them.

The title of 5.3, "The last closing entry.", did not fit the new question. It is now "The last entry, and the owner's part." The activity of 1.2 also asks the learner to compare Cash with Owner's equity, so that the answer can be checked in the model.

## How a part of the model stays closed

The page tells the model which steps of the lesson have a saved prediction; "I'm not sure yet" counts as one. The closing model leaves out the two parts that belong to steps 3 and 4 until then. In place of the table stands one line: "Step 4 adds one more table here: the same accounts at the end of May." Once opened, a part stays open in every step and after a reload. Clearing the lesson closes it again. A caller that does not pass the predictions gets the whole model, exactly as before, so the pictures, the checks on phones and every other course are unchanged.

## Saved predictions

A prediction saved for the earlier question of 1.2 or 5.3 keeps that question and its answer, in the step, on the feedback page and in the report. No record is rewritten. The two earlier questions are kept word for word, and a test fails if one letter changes. Whoever predicted steps 3 and 4 before this change sees the whole model at once.

## What the studies say, and what they leave open

- **Guessing before the answer is not the same as judging it afterwards.** Brod, Hasselhorn and Bunge (2018), <https://doi.org/10.1016/j.learninstruc.2018.01.013>, compared the two. Learners who predicted first learned more geography facts, and only they were surprised by unexpected answers. This is the closest support for the change: a learner who has already read the number can only judge it afterwards. Two gaps matter here. The learners were told the answer outright; no study found here tests a number that stands on the screen among many others, which a learner may not have noticed. And the facts were short ones, not the reasoning that these steps ask for. (Only the abstract could be read.)
- **It may not help everyone.** In Brod, Breitwieser, Hasselhorn and Bunge (2019), <https://doi.org/10.1111/desc.12916> (abstract only), 51 children aged 9 to 12 made predictions. Predicting brought back what they knew already, but only children who were good at holding back a first answer learned from being wrong. The accounting course is meant for older learners, so this says little about it. It matters more for Integrated Science.
- **No study was found on hiding a part of a model until it is needed.** Brod's review (2021), <https://doi.org/10.3758/s13423-021-01904-1> (abstract only), says itself that the reasons why predicting works "are only beginning to be unraveled".

So the case for the change is plain reasoning with some support beside it: a question whose answer is on the screen is no prediction. It is not shown that these learners will learn more.

The accounting rules themselves are not new here. They were checked with their sources for lessons 1 and 5; see `accounting-pilot-20261228.md` and `accounting-lesson-5-20261230.md`.

## How it was checked

- **Two readings.** Two AI readers saw only what the page shows, in the learner's order, and answered before they read on. Both gave the intended answers, and neither found an answer stated beforehand. The first one objected that the draft of 1.2 offered "can nobody tell" as a choice, that "the owner's part" was not explained in 5.3, and that its title did not fit. The second one found that "during April" and "when the shop closed its books" overlap, because the closing is dated April 30. The line in place of the table gave both of them trouble. All of this is changed. The last wording of 5.3 and of that line has had no other reader.
- **Tests.** In each of the four stages of the closing model, with each slider moved through all its positions, one at a time, the two parts are missing before their step and complete after it, and nothing else differs. The same is checked on the page, for a saved prediction and for "I'm not sure yet", after a reload and after clearing. Sums and amounts in the new answers are worked out again from the model.
- **Planted mistakes.** Eighteen, one at a time. One was missed at first: a fact before 5.3 that gave the answer with a capital letter. All eighteen are found now.
- **Browser.** The steps were played at phone and desktop width with a new prediction and with a record from before the change: no errors, no overflow. The browser suite for accounting now checks at each step of lesson 5 which parts are open.
- **Suites.** `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).

## Limits

- No teacher and no learner has read the new questions.
- "Does this mean that …?" sounds a little like a trick question, as the second reader said. It was kept, because every other wording tried named the answer among the choices.
- In 5.4 a learner may remember $8,000 from step 2, where Owner's Capital happens to show that amount. It is a coincidence of the numbers and does not say what Repair Revenue shows.
