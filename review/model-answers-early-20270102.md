# The model answered a later question first (2 January 2027)

This record has two parts: Financial Accounting (3 steps) and, further down, Integrated Science (23 steps).

Accounting, steps 1.2, 5.3 and 5.4. Files: `assets/accounting-content.js`, `assets/accounting-models.js`, `assets/course-graphs.js`, `assets/course-app.js`, `tests/step-answers.test.cjs`, `tests/accounting.test.cjs`, `scripts/test-accounting-browser.cjs`.

## What was wrong

Every step asks for a prediction before its text and the model open. But a lesson has one model for all four steps. Once it opens in step 1, it stays. So a number, a table or a sentence in it can answer the question of step 2, 3 or 4 before that question is asked.

All 96 questions of steps 2 to 4 in Financial Accounting and Integrated Science were compared with what the model shows in the steps before them, at its starting settings and after each step's own activity. In 26 the answer was on the screen. Each was confirmed in a browser, in the learner's order.

- **Accounting (3):** 1.2, 5.3, 5.4. Changed here.
- **Integrated Science (23), changed afterwards, see the second part:** 1.2, 2.2, 3.3, 3.4, 4.3, 6.2, 8.2, 9.2, 10.2, 10.3, 11.2, 12.3, 14.4, 15.2, 16.2, 18.2, 18.3, 19.3, 19.4, 22.2, 23.4, 24.3, 24.4.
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

# Second part: Integrated Science

Steps 1.2, 2.2, 3.3, 3.4, 4.3, 6.2, 8.2, 9.2, 10.2, 10.3, 11.2, 12.3, 14.4, 15.2, 16.2, 18.2, 18.3, 19.3, 19.4, 22.2, 23.4, 24.3 and 24.4. Files: `assets/science-content.js`, `assets/science-models.js`, `assets/course-app.js`, `assets/course-engine.js`, `assets/course-graphs.js`, `tests/step-answers.test.cjs`, `tests/integrated-science.test.cjs`, `scripts/test-phone-graphs-browser.cjs`.

## Nineteen steps keep their question

The part of the model that answers it waits until the step is predicted. "I'm not sure yet" counts.

| Step | What waits until the step is predicted |
| --- | --- |
| 1.2 | The ratio of surface to volume. Step 1 draws the volume instead. |
| 2.2 | The table of energy, the melting and boiling numbers, and the line beyond the energy added |
| 3.3 | Temperature and dew point on the far side |
| 4.3 | The doubling rule and the line beyond the setting |
| 6.2 | The table that counts the atoms |
| 8.2 | The eagles and their control |
| 9.2 | Reaction distance, braking distance and braking force, with the choice of road and of graph. Step 1 draws the energy. |
| 10.2, 10.3 | The rule for the lit part with its day 14.8; the time when the Moon rises |
| 12.3 | The energy of the wave |
| 15.2 | Each line's share and the rule that adds them |
| 16.2 | The Punnett square and the expected shares. Step 1 shows the two parent plants. |
| 18.2, 18.3 | How far the band moves; how much area is left |
| 19.3, 19.4 | The picture of the bonds; carbon dioxide for each megajoule |
| 22.2 | What 10 °C more does, and the line beyond the setting |
| 24.3, 24.4 | The carbonate ions; the sodium carbonate and its control |

Two parts wait that no list had named, because they belong to what the reader meets next to these: the counted offspring of 16.3, and the recovery plans and chance of 8.3.

While a part waits, the note under the model says what will come, for example "Step 2 adds a table that counts the atoms." A learner who goes ahead to step 4 finds the parts of steps 2 and 3 as well, because later activities use them. This differs from the accounting model, where each step opens only its own part.

Eight activities are reworded, because they named something that now comes later, or settings that the learner no longer has at that point: 8.1, 8.2, 9.1, 9.2, 11.2, 16.1, 16.2 and 18.1. Lesson 15 starts at 0 million years instead of 30, where the count of differences already showed the answer of 15.2.

## Four steps have a new question

Here the answer stood in the text or the model of an earlier step, and that text is needed there.

| Step | Before | Now |
| --- | --- | --- |
| 3.4 | Which side of the range would have taller forests? | Pieces of one plant, with the same genes, grow on the wet side and on the dry side. Will they grow to the same height? *Probably not.* |
| 11.2 | Is the dark-fur mutation helpful, harmful or neutral? | Dark mice in Arizona often have mutations in the gene Mc1r. Must the dark fur of mice in New Mexico come from the same gene? *No.* |
| 14.4 | Does the yearly cycle cancel out the long-term rise? | People add about 5 ppm a year, and the level rises by about 2.5 ppm. Where does the rest go? *Into the ocean, and into plants and soil on land.* |
| 23.4 | Why does the warming level off? | How can scientists check their estimate without waiting for centuries? *For example, by looking at climates of the distant past.* |

### Sources of the new answers, and their gaps

- **3.4.** Jens Clausen and his colleagues divided single plants and grew the pieces at Stanford near sea level, at Mather (4,500 ft) and at Timberline (10,000 ft). The memoir of the National Academy of Sciences, <https://www.nasonline.org/wp-content/uploads/2024/06/clausen-jens-c.pdf>, p. 84, says that the transplanted pieces "are modified in their new environment". It gives no height for each piece, so the answer says "probably" and that the pieces "grew differently", and names no height. The gardens differ in temperature and season as well as in water, so the study does not test wet against dry alone.
- **11.2.** Nachman, Hoekstra and D'Agostino (2003), <https://doi.org/10.1073/pnas.0431157100>, tie dark fur at the Arizona site to Mc1r. Hoekstra and Nachman (2003), <https://doi.org/10.1046/j.1365-294x.2003.01788.x>, found no such link at the New Mexico sites. Which genes are at work there was left open, and the answer does not say more than that.
- **14.4.** Global Carbon Budget 2024, <https://doi.org/10.5194/essd-17-965-2025>, and 2025, <https://essd.copernicus.org/articles/18/3211/2026/essd-18-3211-2026.html>. About 11 billion tonnes of carbon a year are about 5 ppm; over 2015–2024 the ocean took up about 29% and the land about 21%. Single years differ a lot: in 2024, an El Niño year, the level rose by about 3.7 ppm. The question therefore gives the average of a decade. The land share is the least certain of the three.
- **23.4.** Sherwood and others (2020), <https://doi.org/10.1029/2019RG000678>, combine three lines of evidence: single feedbacks, the warming measured so far, and past climates. Each has its own weakness, and the authors count on errors that differ between the three. So the answer says "for example" and does not call past climates a proof.

The studies on guessing first, and what they leave open, are in the first part. One of them matters more here: among children aged 9 to 12, only those who could hold back a first answer learned from being wrong (Brod and others, 2019). The science course is meant for learners not much older. Nothing found says whether hiding a part of a model helps or only annoys.

## Saved records

- **Predictions.** A prediction saved for an earlier question of 3.4, 11.2, 14.4 or 23.4 keeps that question and its answer. The old wordings are kept word for word, and a test fails if a letter changes.
- **Settings of the models.** The record always held the settings of all 24 models, also of lessons never opened. A lesson that was never opened now starts with today's settings; an opened one keeps its own. Without this, lesson 15 would still start at 30 million years for everyone who has used the course. No answer, note or date is touched.
- **Learners who have predicted steps 2 to 4 already** see the whole model at once, as before.

## How it was checked

- **Three readings.** AI readers saw only what the page shows, in the learner's order. The first two read 18 of the 24 lessons between them. They found two real faults in the first version: the Punnett square in step 1 already showed one white box in four (16.2), and a line said that step 3 "adds how much of its area is left" (18.3). They also objected that lesson 8 offered to move eagles away before there were any. All three are changed. A third reader then read lessons 8, 16 and 18 and found no answer given away in steps 1 to 3. Three sentences that this reader objected to are changed as well; that last wording has had no other reader.
- **Tests.** For each of the 15 lessons with a part that waits, the model is drawn at all its settings, or at each position of each control, with steps 1, 1–2, 1–3 and all steps predicted. The words of a later part must be missing until then, the note must name exactly the parts that wait, a hidden control must change nothing, and the complete model must be the one from before. The page is played for a saved prediction and for "I'm not sure yet", with reset and reload.
- **Planted mistakes.** Fifty, one at a time. In the first round, with 40, one was missed: the eagles already counted in step 1. The tests now also require that a hidden control changes nothing. In the second round, 49 of fifty are found. The last one lets "Reset this example" look for the first control of the lesson instead of the first one on the screen. Today the two are always the same wherever the button stands, so it changes nothing that a learner could see; it would matter in a future lesson whose first control comes later than another one.
- **Pictures.** The suite for phone pictures now also draws the models with parts missing, 91 more pictures at each of three widths. No label is covered, cut off or too small.
- **Old records** were played at phone and desktop width for the four new questions: the old question with its answer, no error, no overflow.
- **Suites.** `npm test` passes. All 28 browser suites pass in both fonts (56 of 56). One run of the unit tests failed on the way, for a reason outside this change: the test that rebuilds the course pages ran beside a test that reads them, and the reader met a page that was only half written. The rebuilding test now runs first, alone.

## Limits

- No teacher and no learner has read any of this.
- In 4.3, 10.2 and 24.3 a learner who tries many settings in step 1 or 2 can still find the answer. That is exploring, not reading it off.
- 11.2 asks "Must …?". Both readers said that the word gives away a no. The reason still has to be found.
- The readers also found older faults outside the 23 questions, which are not changed here:
  - **3.2, activity:** it asks for the cloud base at a dew point of 8 °C, but the range is still 1 km high from step 1, so the model shows no cloud.
  - **23.3, activity:** it says to turn on water vapor, but not to turn off ice and snow from step 2. The learner then reads the two together.
  - **18.2, activity:** it sets 2 °C, but the Yosemite survey it refers to had about 3 °C.
  - **Lesson 6, note:** the oxygen gas comes from the water, but 6 H₂O hold 6 oxygen atoms and 6 O₂ hold 12. A learner who counts will stumble. The full equation has 12 H₂O on the left.
