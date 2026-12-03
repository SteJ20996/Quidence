# Learners check their own explanations · 2026-12-03

## Why

Every check, project and many lessons ask learners to explain their reasoning, but nobody reads the explanations: the site says they "remain pending review". The inventory of open gaps (gap-inventory-20261126.md) named this the main functional gap.

There are two other ways to respond to an explanation:
- **Automatic scoring.** `EXPLANATION_REVIEW_PLAN.md` rules out keyword scoring of free text.
- **A human reviewer.** None has been arranged.

A self-check needs neither, and the plan's own dimensions supply its questions.

## What changed

**Where.** In the report of every foundation check, understanding check and field project, each answered problem now has a **Check your explanation** section. It sits just after the reference mathematics; all three kinds of page share one report view.

**What the learner answers.** The learner compares their explanation with the reference and answers four questions with Yes, Partly or Not yet. Each question is one of the plan's dimensions, in learner's words:

| Plan dimension | Question |
| --- | --- |
| Answers what was asked (回答所問) | It answers what the question asks. |
| Mathematical validity (數學有效性) | Each step holds under the given conditions. |
| Key connection (關鍵聯繫) | It says why: the rule, idea or relationship behind each step. |
| Conclusion supported (結論支持) | The steps are enough to reach the answer. |

The three answers mirror the plan's "evidence / partial evidence / insufficient evidence". The learner can also add an optional note: "What would you add or change?"

**How it is saved.**
- The check is saved beside the attempt it checks. It is new data and never changes the answer, the explanation or any score.
- A later check is added and the earlier one kept, in line with the rule that learner work is never rewritten.
- It appears in the Markdown and JSON exports.
- Records made before this change restore unchanged, and a malformed check is refused like any malformed record.
- The teacher's "Local explanation review" (0–2 with a note) is unchanged and separate.

**Code.**
- `assets/foundation-engine.js`: `SELF_CHECK`, `SELF_MARKS`, `selfCheck()` and `latestSelfCheck()`, record validation and the export.
- `assets/foundation-app.js`: the report section and its form.
- `assets/foundation.css`: its styles.

## Why after the reference

Learners judge their own answers poorly, and mostly in one direction: they give themselves too much credit. Two studies tested what helps.

- **Rawson and Dunlosky (2007)**, *European Journal of Cognitive Psychology* 19, 559–579.
  - College students recalled definitions of key terms from science texts, then scored their own answers.
  - Seeing the correct definition while scoring reduced their overconfidence and improved later recall.
- **Baars, Vink, van Gog, de Bruin and Paas (2014)**, *Learning and Instruction* 33, 92–107.
  - Secondary-school students solved problems and then judged their solutions.
  - Assessment standards made their judgements more accurate, both of the problems just solved and of how they would do on similar problems. Performance improved too.

In both studies the standard was the correct answer to a closed task. Quidence gives the reference mathematics as that answer, and the four questions as the criteria to compare it by. So the self-check sits after the reference, and its prompt asks the learner to open the reference and compare, one question at a time.

## Checks

- `tests/foundations-session.test.cjs`:
  - no self-check before an answer is saved;
  - all four questions are required, with only Yes, Partly or Not yet;
  - a note has a length limit;
  - a later check is kept beside the earlier one;
  - the answer is unchanged;
  - records with and without checks restore, and malformed checks are refused;
  - the export lists checks and quotes the note.
- `tests/challenges.test.cjs`, a completed check in the page harness:
  - one self-check per problem in the report;
  - an incomplete form is refused, with nothing stored;
  - a saved check appears as a list;
  - the answer is unchanged;
  - the saved portfolio restores;
  - the report copy kept in the browser gains a new version with the check, and the earlier version is kept.
- In a real browser at 1280 and 375 px, the form and the saved list read well, with no page errors.
- `npm test`: 485 ok. The browser suites for activities, reviewed releases, history stress, the English-only crawl, themes, two tabs, the hand-drawn map, Coordinate Geometry and the game projects all pass.

## Gaps

- **Self-assessment is not assessment.**
  - In both studies, standards made judgements more accurate, not accurate. A learner can still mark a weak explanation "Yes".
  - The check gives the learner a structured second look and a record for a teacher; it is not evidence of understanding.
  - The site does not compare the learner's marks with anything.
- **A different task from the studies.** The studies used closed tasks with one right answer: definitions, and problems with a known solution. Judging an explanation is harder, because a sound explanation can differ from the reference in its steps and its words. Whether the gains in the studies carry over to explanations is untested, and so is whether this check helps Quidence learners.
- **Coverage.**
  - Covered: foundation checks, understanding checks and field projects.
  - Not covered: lesson questions in the courses, the proof projects of Number Theory, Probability and Discrete Mathematics, Algorithms and the cross-disciplinary projects. Each keeps its own record format and would need its own change.
- **Saved report copies.** Each saved check adds a new version of the report copy kept in the browser; the earlier version stays as it was. This is tested.
- **Sources.** The two studies were checked against their published abstracts and summaries, not the full texts. Their designs and effect sizes should be read in full before the site quotes them to learners or teachers.
