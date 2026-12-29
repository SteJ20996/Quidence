# Going back to earlier questions, and starting over, 2026-12-29

## What the owner asked for

1. In every practice the learner can go back to earlier questions and review everything already done in it.
2. Every practice or test has a way to clear it and do it again.

Before this change some pages had a "Previous" button, some opened only the next question, and the way to start over had a different name on each page or did not exist.

## How it works now

- **A row of numbers** stands under the question on pages that ask several questions in a row. A question that has been done carries a check mark and opens again with the saved answer, the reason and the link to our answer. Later questions stay closed until the learner reaches them, on the pages where they were closed before. Pages with only a few steps have "← Previous step" or clickable step names instead.
- **Looking back costs nothing.** On quick rounds and in the accounting practice a half-filled question waits as it was, and the clock of a quick round waits with it. Once a report has been reached, "Back to my report →" leads back to it.
- **"Clear and start over"** has the same name everywhere. It appears once there is something to clear. It always asks first, says what is cleared and what is kept, and puts "Keep my answers" first.

`assets/check-flow.js` holds the row, the button and the question. Each page decides what clearing means for its own record.

## What clearing does on each kind of page

| Page | What is cleared | What is kept |
| --- | --- | --- |
| Course lessons | One lesson: answers, reasons, predictions, opened steps | The other lessons. One line in the record says that the lesson was cleared and which answers had been opened before |
| Foundation checks, diagnostics, field projects | A new check starts at question 1 | The earlier check, under "Saved checks" |
| Quick rounds | A new round with five new questions | The answers already checked still count in the confidence comparison |
| Accounting practice | A new round, or empty books on the first day of the month. Since later the same day the next round has other questions: `review/accounting-second-set-20261229.md` | What was answered stays in the saved record |
| Contest practice | The answers and opened examples of one bank | Timed sets and the other bank. The page still knows which problems were met |
| Timed contest set, while it is open | The answers, and the clock starts again | The report says that the set was started over |
| Algebra diagnostic, Vectors, Matrix | The whole session | A copy, if the learner downloads it first. The dialog says so |
| Projects, coordinate lessons, Algorithms | One project, one quick check or one algorithm | The others |
| Calculus in Motion | The exploration and its voice notes | The Calculus lessons |
| Explain, Intuition Lab | The page starts again at step 1 | The earlier attempt, in the download |

## Decisions worth knowing

- **Two kinds of clearing.** Pages that already kept several attempts keep the old one. Pages with a single record really delete it, because the owner asked for a clean start. This differs from page to page, so the dialog says each time which of the two happens.
- **A cleared lesson is not a first look.** Someone who has read the answers and starts over would otherwise appear in the report as having found them alone. The record therefore keeps that one fact, and the timed sets do the same.
- **Timed sets show no answers when the learner moves around.** They stay hidden until the set is finished.
- **A record the page cannot read is never overwritten.** The button is hidden there. Calculus in Motion and Matrix keep theirs, because that is their only way out of such a record, and the dialog says so.
- **An answer that was checked, changed and left** is saved in its new form if it is complete. If it is not, the last checked answer comes back. Otherwise the record would hold half an answer.

## What was checked

- `tests/go-back.test.cjs` tests the row, the dialog, and the records after clearing: earlier saved records still load, and a cleared lesson, check, set and bank keep what the table says.
- `scripts/test-check-flow-browser.cjs` now also goes back to the earlier question, compares the saved answer, opens the dialog, rests the pointer on the red button, keeps the answers once, clears them, and loads the page again. It does so on each kind of page, at 1280, 390 and 320 px.
- The contest, Algorithms, Intuition Lab and phone graph suites follow the new buttons. The contest suite also starts a timed set over with one minute gone and reads the note in the report.
- Five mistakes were found this way and fixed. On the four project pages the new button did nothing. Vectors and Matrix stopped with an error. After an algorithm was cleared, the numbers typed into its boxes stayed. In Calculus in Motion the step names stood one letter per line on a phone. The red button in the dialog turned white under the pointer, with white words on it.

## What is still open

- **Does redoing the same questions show learning?** Quidence cannot tell. Except in quick rounds, the same questions come back, so a better second result may only mean that the answers were remembered. No study was looked up for this change, and none of the pages claims that a second result is a measurement. Later the same day the accounting course got a second set of questions, and two studies were looked up for it: `review/accounting-second-set-20261229.md`. In every other lesson the same questions still come back.
- No learner has used the new buttons yet.
