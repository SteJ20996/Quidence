# Three new "Predict first" questions in Integrated Science (2 January 2027)

Course: Integrated Science, steps 7.1, 14.1 and 24.2. Files: `assets/science-content.js` (questions, answers, three step texts), `assets/course-app.js` and `assets/course-engine.js` (which question a saved prediction belongs to), `tests/step-answers.test.cjs`.

## What was wrong

Every lesson begins with one question, the learner's first thought. In these three steps the "Predict first" question asked what that first question had just told. Lesson 14 opens with "Each year, the carbon dioxide in northern air drops between about May and September. What mainly causes this drop?" Its first step then asked in which part of the year the carbon dioxide falls. There was nothing left to predict.

## The new questions

| Step | Before | Now |
| --- | --- | --- |
| 7.1 | If new seafloor forms at the ridge and moves away, where is the youngest rock? | On one side of a ridge, ships found stripes of stronger and weaker magnetism above the seafloor. Then they crossed to the other side. What pattern would you expect there? |
| 14.1 | In which part of the year does the carbon dioxide in northern air fall? | The instruments on Mauna Loa stand high on the mountain, on bare rock. Why would scientists choose such a place to measure carbon dioxide? |
| 24.2 | As carbon dioxide in the air rises, does seawater's pH rise or fall? | When carbon dioxide, CO₂, dissolves in seawater, the water gains hydrogen ions. Where does the hydrogen in these extra ions come from? |

Each has its facts before the question, a short answer and a reason. The three step texts now contain what the answer needs. One sentence of 7.1 was also wrong in its order of events: it read as if the mirror pattern had been known before Vine and Matthews explained the stripes in 1963. A clearly symmetrical profile was published in 1966 by Pitman and Heirtzler, <https://doi.org/10.1126/science.154.3753.1164> (title and date checked, paper not read).

## Saved predictions

A learner who has already answered the earlier question keeps it. The step, the feedback page and the saved report show that question with its own answer, and one line says that the step asked something else at the time. Nothing in the record is rewritten. A new prediction notes which version of the question it answered (`version: 2`); one without a version belongs to the first. The earlier questions and answers stay in the course, and a test fails if one letter of them changes. Clearing a lesson brings the new question.

## Sources, and what they leave open

- **Mauna Loa.** NOAA gives undisturbed air, a remote place and little influence of plants and people as the reasons for this site: <https://gml.noaa.gov/obop/mlo/>. It does not say how large the area is that the readings stand for. The answer therefore says only "a much larger area". An earlier draft said "much of the Northern Hemisphere"; no source read here supports that.
- **The stripes.** USGS calls them symmetrical around the ridge, <https://pubs.usgs.gov/gip/dynamic/developing.html>. Real profiles are not perfect copies, and the note under the model says that stripes are blurred and offset by faults. So the text says "nearly the mirror image".
- **Carbonic acid.** NOAA describes the same two steps, CO₂ and water to carbonic acid, and the acid to hydrogen ions: <https://oceanacidification.noaa.gov/what-is-ocean-acidification/>. The equation leaves out that much of the added hydrogen is taken up again by carbonate ions. That is step 24.3.
- **A question that was given up.** A draft for 14.1 asked whether carbon dioxide is lowest in June and July, when northern plants take in most, or later. The sources seemed to disagree about the season. NASA's animation puts the peak of vegetation in late summer, <https://svs.gsfc.nasa.gov/3947>. But Zhao and others (2022) find that photosynthesis peaks before the leaf cover does in more than 87.5% of the northern vegetated area, <https://doi.org/10.1038/s41477-022-01278-9> (abstract only), and in NOAA's monthly means for Utqiaġvik, <https://gml.noaa.gov/aftp/data/trace_gases/co2/flask/surface/txt/co2_brw_surface-flask_1_ccgg_month.txt>, the steepest fall is in June and July, and the lowest month is August. The two measure different things, leaves and uptake. The question was sound. It was dropped for another reason: the opening question says that the fall lasts until September, so its answer, too, was already given.

None of these sources says whether the new questions teach better than the old ones. That is a gap here, not a finding.

## How it was checked

- **Two readings.** An AI reader answered the questions in the learner's order before seeing the answers. It rejected the draft of 14.1 for the reason above and found 24.2 too easy, because the question itself ruled out carbon dioxide. After the changes it found none of the three answers given away. Its last remarks are in the texts.
- **Tests.** Six new ones: the earlier wordings are frozen, the opening question and the goal do not contain the new answers, and old and new predictions are shown with their own questions in the step, on the feedback page and in the report. A record that names a version that does not exist is refused.
- **Planted mistakes.** Eleven, one at a time; all are found.
- **Browser.** The three steps were played at 375 and 1280 pixels with a new prediction and with a record from before the change: no errors, no overflow.
- **Suites.** `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).

## The list of three was not complete

`step-answers-20270102.md` named only these three. For this change, all 128 questions were set beside the opening question of their lesson, and more of them ask what it has already told. They were not changed with these three. The eleven in the first two lines below were replaced later the same day; see `step-questions-2-20270102.md`.

- **Told by the opening question itself:** 4.1, 5.2, 6.1, 9.1, 11.1, 14.2, 16.1, 18.1 and 19.1 in Integrated Science. 4.1 and 6.1 repeat it almost word for word.
- **Told by its explanation, for a learner who opens it:** 24.1 in Integrated Science, and 2.4 in Financial Accounting.
- **The same rule with a new case:** 4.2 in Financial Accounting, and 13.1 and 20.1 in Integrated Science. A second case can be useful practice, so these may stay.

This sorting is one AI reading and a matter of judgment at the edges. Also seen and left: the numbers under a model show more than the step asks. In lesson 24, step 2, they already say that carbonate ions are 21.6% fewer, which step 3 asks.

## Limits

No teacher and no learner has read the new questions.
