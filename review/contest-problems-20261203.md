# Contest Problem Solving: a pilot with the thinking problems · 2026-12-03

## Why

The plan was an AMC 10 preparation section, modelled on three practice banks written earlier in Duet:
- AMC 8 → AMC 10 Bridge (40 problems);
- AMC 10 Geometry (30 problems and an 85-item theorem toolkit);
- AMC 10 Thinking Problems (25 problems).

The pilot publishes the thinking problems only. The page is `courses/contest-problems/`, titled **Contest Problem Solving**.

## Rights: what the PDFs claim, what they contain, what the pilot does

**Who owns what.** The Mathematical Association of America (MAA) holds the copyright in the contest problems and the AMC trademark. So the section's title carries no trademark. The page says it is for students preparing for contests "such as the AMC 10", with a non-affiliation notice:

> AMC is a trademark of the Mathematical Association of America (MAA). Quidence is not affiliated with, sponsored by or endorsed by the MAA.

**The PDFs' claim does not hold.** The Thinking bank's sources page says that, apart from problem 24, every problem "is a new problem written for this bank" that "changes the story, the numbers or the question". Reading the problems showed otherwise:
- **Problem 24** is the 2023 AMC 10A Problem 25 itself, with its original answer choices.
- **Many others keep the original's characters and structure.** Examples:
  - Chloé and Laurent (2017 10A #15);
  - Amelia and Blaine (2017 10A #18);
  - Chris and Silva (2021 Fall 10B #16);
  - the frog at (1, 2) (2020 10A #13);
  - the 15-team round robin (2016 10B #22).

`IP_REVIEW_2026-10-07.md` states the rule: changing numbers or using synonyms does not replace a check of expression and known sources. **The PDFs should not be published as they are.**

**What the pilot does.**
- **Every statement is written again.** Each has a new story, new names and new wording, and keeps only the mathematical idea. For example:
  - the dice problem is now a board game;
  - the coin game is now two archers;
  - the frog is now a robot;
  - the class sizes are now shuttle buses.
- **Some numbers change too.** The magic square now uses −4 to 20, so the answer is 40. The robot starts at (1, 3), which keeps the answer 2/3 by symmetry.
- **Problem 24 is new.** It asks about three random four-bit codes and the distances between them; the answer is 13/35. It keeps the method of the 2023 problem (fix one point, sort the rest into layers, count the ties, halve the rest) without its question.
- **Every problem names its source.** It says "Adapted from" or "Idea borrowed from", and the About dialog links each source to its Art of Problem Solving wiki page.
- **The trap lines no longer mention the originals.** The PDFs' trap lines for problems 12 and 18 quoted the original contests' numbers.

**What is still open.**
- **No side-by-side comparison with the originals.** The AoPS wiki and the MAA site returned 403 to this environment, so each rewrite was not compared with its original. Some numbers probably still match the originals, for example the eight dice and the 15 players.
- **The source links were not opened.** They use the page names from the PDF's own source table.
- **No legal review.** `review/source-ledger.json` now lists the 25 problems (family `contest-problem`), each with its source and status `not-cleared`. A rewrite is evidence of independent expression, not clearance.

## The three PDFs, checked

Three independent checks recomputed every answer in exact arithmetic, by brute force wherever possible. All 95 keyed answers are right, and every problem has exactly one correct choice.

These errors remain in the PDFs and matter if they are used directly.

**Wrong pace (Thinking p. 38, Bridge p. 53).** Both pages say "10 Tier A and B questions in 25 minutes, the same pace as the contest". The contest is 75 minutes for 25 problems, which is 3 minutes each, so 10 problems take 30 minutes.

**Ambiguous trap (Thinking Q10).** The trap line says "1/3 (A) is the chance of one odd roll". With three rolls this reads as "exactly one odd", which is 4/9. The 1/3 is the chance that a single roll is odd.

**Unverified claims.** These are true of the banks or mathematically right, but were not compared with the originals:
- Thinking p. 38 says that each letter being the answer 5 times is "as on a real contest". The 5 times is true of the bank; the comparison with real contests is unverified.
- Thinking Q12 says the original corner sum was 18. The mathematics is right.
- Thinking Q18 says the original was a 4 × 4 square with answer 5/8. The mathematics is right.
- Geometry #02 and #24 quote the original answers, 50° and 113°.

**Geometry toolkit (the problems themselves are clean).**
- **A false claim on p. 17.** It says each proof uses only earlier facts, but:
  - the proofs of 4.3, 4.5 and 4.7 cite 9.4;
  - the proof of 6.9 cites 8.4 and 8.5;
  - the proof of 6.8 uses the distance formula (11.1) without citing it, and uses the coordinates (b cos C, b sin C) for an obtuse C, which 6.6 does not define.

  None of these makes an argument circular.
- **8.8(a) misses a case.** It does not cover the chord being a diameter. That case is trivially true.
- **A gap in the converse of 8.5 (Step 5).** It assumes, without proof, that points inside the circle see BD at a larger angle. It also assumes which side of BD the point C lies on.
- **Smaller gaps:**
  - 6.1/6.5: why the foot D lies between A and B;
  - 8.3, case 3: a single line;
  - 8.9(c): the tangent cases are only sketched;
  - 12.5: the point E is not shown to exist.
- **"Used in" links.** About 60 were sampled.
  - **Wrong:** 7.4 → #24. The solution uses only facts from 7.2.
  - **Missing:** #25 under 6.1 and 11.1.

**Bridge Q30.** The line "the smallest choice works, so it is the answer" relies on the problem being multiple choice. It is not a proof that the value is the least.

The scripts and reports are in this session's scratchpad. They are not part of the repository, because the PDFs are not.

## What the page does

**Route.** 8 units in three tiers (like contest problems 1–10, 11–20 and 21–25). Each unit opens with three "think first" ideas and a worked example.

**Worked example.** The learner may make a first guess, which is not scored and locks when the first step opens. Then the steps open one at a time, each after the question "What would you do next?". The answer, the trap and the takeaway come last.

**Practice problem.**
- The learner picks a choice and says how sure they are, on six levels: a blind guess, one ruled out, two ruled out, down to two, worked out but unsure, worked out and checked.
- The page then shows what the 1/4 rule says:
  - answering is worth 6p points on average, against 1.5 for a blank;
  - so answering pays when p > 1/4.
- The learner submits or leaves it blank. A choice kept with a blank stays as a private guess, so the result can say whether answering would have paid.
- The hint is optional, and using it is recorded.
- Every attempt is kept, and the first one counts.
- After a wrong answer or a blank, the solution waits behind a summary, so the learner can try again first.

**Timed sets.**
- **The three sets:**
  - Tier A: 6 problems in 15 minutes;
  - contest pace: 12 problems in 36 minutes, which is 3 minutes each;
  - Tier C: 5 problems in 20 minutes.
- **The clock keeps running while the page is closed.** A set whose time ran out is finished on the next visit, at the moment the time ran out.
- **Solutions to the set's problems stay hidden** until the set is finished.

**The report.**
- **Points and the result of each problem.**
- **"With the 1/4 rule".** The same choices and the learner's own sureness, but answering exactly when the sureness is above 1/4. This tests the learner's answer-or-blank decisions against their own judgement, not against hindsight.
- **Calibration.** How often each sureness level was right, and the Brier score (the mean of (sureness − result)²).

**Records.**
- **Format.** One record, `quidence_contest_problems_v1`, registered in `assets/sync-policy.js` with its schema.
- **Strict checking.** A saved record is used only if every attempt matches the bank version it names: choice, sureness, verdict, points, set definition and time limit.
- **No overwriting.** A record that cannot be read, or that another tab changed, is never overwritten; the original can be exported as it is.
- **Exports:** Markdown notes and the JSON record.

## Judgement calls and their limits

**The sureness levels are a model.** "I ruled out two choices" is scored as 1/3, which treats the remaining choices as equally likely. A learner who wrongly rules out the right answer is less sure than the level says, so the 1/4 rule can tell them to answer when a blank is better. The About dialog says this.

**The 1/4 rule maximises expected points.** It ignores spread. A learner aiming at a cutoff score may reasonably take more or less risk than expected points suggest. The page does not cover this.

**The Brier score is noisy over a few answers.** The Brier score is the mean squared difference between the stated chance and the 0-or-1 result (Brier 1950, *Monthly Weather Review* 78:1–3). Six answers say little; the report says so and suggests looking across several sets. No claim is made that the sureness question improves calibration or contest scores. That would need learners and a comparison.

**The rule comparison is not hindsight.** "With the 1/4 rule" keeps the learner's own sureness, so it only shows where their decisions disagreed with their own judgement.

## Gaps

- **Not on the homepage or the knowledge map yet.** The page is reachable by its address and the sitemap, and it links to the Probability and Discrete Mathematics pages, but nothing links to it.
  - The homepage has five visual styles. Its Subjects view, the knowledge map and several tests are built from the course catalogue.
  - A course in the catalogue is also expected to have foundation and diagnostic checks, which this section does not have.
  - It needs a decision on where it belongs, for example a "Contest preparation" group.
- **Difficulty is not calibrated.** The tiers are the PDF's estimate, and no learner has tried the problems.
- **Only the thinking problems.** The Bridge (40) and Geometry (30) banks need the same rewriting. Geometry also needs figures, and its toolkit needs the corrections above.
- **Answers already seen.** The answer key is in the page's JavaScript. That is acceptable for practice, not for assessment. A timed set reuses practice problems, so a learner who practised them already knows the answers, and the report does not flag this.
- **Rights.** See above: no comparison with the originals and no legal review.
- **Accessibility.** Keyboard focus moves to the result and to each new step, and there is a live region. No screen-reader session has been run.

## Checks

**`tests/contest-problems.test.cjs` (run by `npm test`).**
- **Every answer is recomputed from its statement in exact arithmetic.**
  - Brute force wherever possible: all dice rolls, subsets, grids, seatings, 9! orders of the 3 × 3 grid, rotations of the 2 × 2 × 2 cube, colourings of the 10 roads.
  - An exact linear system for the robot.
  - An enumeration plus the geometric series for the flashing lamp.
  - The dodecahedron graph, with its layers checked (1, 3, 6, 6, 3, 1).
- **Exactly one choice matches each answer.**
- **Each of the 48 values a trap line names matches its letter.**
- **Each letter is the answer 5 times.**
- **The contest-pace set keeps 3 minutes per problem.**
- **Scoring, the 1/4 rule, saving and reloading are checked,** and 17 kinds of damaged or edited record are each refused.
- **The test fails when it should.** Changing an answer key or a trap value made it fail.

**`scripts/test-contest-browser.cjs` (`npm run test:contest-problems:browser`, in CI).**
- **Content:** all 8 worked examples, practice with hint, blank and retry, and a timed set with its report.
- **Records:** reload, Markdown and JSON exports, a set that ran out of time while closed, another tab's change, an unreadable record, a browser that refuses to save, and reset.
- **Layouts:** 1440, 1024, 768, 375 and 320 px, with no sideways scrolling.
- **No page errors and no failed requests.**
- **Results** are in `review/contest-problems-browser-20261203.json`.

**Site-wide browser suites.**
- `test:themes:browser` checks every public page in four themes. It caught a header tag with a 1.36:1 contrast in the Paper theme; the tag is removed, as on the other course pages.
- `test:english:browser` and `test:brand:browser` also pass.
