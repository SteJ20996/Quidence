# Checking an answer: one press, a link, a second press, 2026-12-29

## What the owner asked for

Until now many questions could not be submitted without a written reason, and most checks held every answer back until the final report. The owner asked for three changes across the whole site:

1. A written reason is no longer required. The page does not say "optional". The first Check stresses that a reason is wanted, and the second Check goes on with or without one.
2. After the first Check a link asks whether the learner wants the answer. Choosing it shows the answer at once.
3. The reason given: after ten or more questions, going back to read each answer leaves little behind.

## How it works now

| Moment | What the learner sees |
| --- | --- |
| Before Check | No answer and no link |
| First Check | The answer is saved. "Now say why, in a sentence or a calculation." appears in bold, the empty box for the reason gets an orange outline, and the link "Want to see the answer?" appears, with an outline like every other control on the site. The page stays on the question |
| The link | The right answer and a short explanation open beside the learner's own answer. The button now says where it goes, for example "Next question" |
| Second Check | The next question, with or without a reason |

`assets/check-flow.js` holds the words, the link and the answer box. Each page keeps its own scoring and its own saved record.

Rules that hold on every page:

- A reason written after the first Check belongs to the same answer. It is not counted as another attempt.
- On pages with a report, opening the answer is written into the record, and so is anything changed after that. The report can still tell an answer found alone from one written after the solution was open. Quick rounds and contest practice count only the first answer, which is saved before the link appears.
- An empty reason is shown as empty. It does not count as waiting for a reviewer.
- Records saved before this change still load and are not rewritten.

## Where it differs, and why

| Place | Difference | Reason |
| --- | --- | --- |
| Projects in number theory, discrete mathematics, probability and across subjects, and the coordinate project | Each number was already marked right or wrong at once. A changed number is checked again before the page goes on. A step that is only a proof opens the written proof | The second press should not skip past a correction |
| Questions with no place for a reason, such as quick rounds, contest practice and some Algebra questions | The link appears after one Check, and the button goes straight to "Next" | There is nothing to ask for |
| Timed contest sets | No answers until the set is finished | It is a timed test with its own report |
| Intuition Lab and Explain, first prediction | The page asks once for a reason, but offers no answer yet | The next screen is the experiment that shows the answer |
| Accounting practice, part 2 | A wrong entry names the part to look at again, as before | That is the point of the exercise. "Show the entry" is still there |
| Algorithms labs | Unchanged | They already show the result of every step |

## What research says, and what it does not

The change rests on the owner's experience, not on a finding that immediate answers are always better. The studies point in different directions:

- **Timing.** In two experiments in a university engineering course, [Mullet and colleagues (2014)](https://gwern.net/doc/psychology/spaced-repetition/2014-mullet.pdf) released homework solutions at the deadline or one week later. The later group did better on course exams, although most students believed the early solutions helped more. But "immediate" there meant after the deadline: in the first experiment students opened the solutions about four days after doing the problems. The study did not test an answer shown seconds after a question, which is what this change does.
- **Whether anyone looks.** The same paper has the figure that matters most here. When students had to open the solutions, they opened 94% of them. When they could choose, they opened 47%. A report full of answers after question fifteen is a choice, and it is easy to skip. This supports the owner's observation better than any claim about timing.
- **Answers on request.** [Shih, Koedinger and Scheines (2008)](https://www.cmu.edu/dietrich/philosophy/docs/scheines/Shih_Koedinger_Scheines_2008_EDM.pdf) note that jumping to the final hint is usually treated as misuse linked to less learning. They argue that it can also work like a studied example when the learner stops to think about it. So the link alone does not decide whether it helps. What the learner does next does.
- **Written reasons.** The meta-analysis by [Bisra and colleagues (2018)](https://www.gwern.net/doc/psychology/spaced-repetition/2018-bisra.pdf) covers 69 effects and finds a medium gain from prompts to explain (g = 0.55). The paper does not compare prompts that can be skipped with prompts that cannot.

**The gap.** None of these studies compares a required reason with one that is asked for once and can then be left out, and none does so together with an answer on request. The 47% figure is also a warning: learners who may skip something often do. More learners will probably reach the end, and fewer of them will write reasons. That trade was the owner's decision. Whether it pays off cannot be read from the tests below.

Quidence keeps records only in the learner's browser, so there is no site-wide count to look at. The report of a single learner does show which reasons are empty and which answers were opened first.

## What was checked

- **The unit tests of the changed pages** follow the new steps: the first press stays, the answer appears only through the link, the second press goes on with and without a reason, a late reason joins the same attempt, and earlier saved records load.
- **A new browser suite,** `scripts/test-check-flow-browser.cjs`, plays these steps on 26 kinds of question page. Each is seen three times, at 1280, 390 and 320 px: twice in the standard appearance and once in one of the other three. It also checks page width, contrast and names, that every control looks like a button, that the opened answer is on the screen, that Check keeps the keyboard focus, and that no page calls a reason optional or required.
- **Four mistakes made during this change** were found by the browser suites, not by the unit tests. Calculus in Motion stopped working after Check. On the cross-disciplinary projects typing a reason raised an error. In Explain the link did nothing after the first press. And the link was plain underlined text, while every control on the site has to look like a button. All four are fixed, and the new suite covers each of them.
- **By eye:** in Paper Explorer the bold sentence did not look bold, because one font file draws every weight up to 700. It uses the heavier file there now.

## What is still open

- No learner has used the new steps yet.
- Pages that are not part of the published site (the older Vectors beta and the sketch prototypes) were left as they were.
