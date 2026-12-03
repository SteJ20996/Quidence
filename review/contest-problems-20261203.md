# Contest Problem Solving: a pilot with the thinking problems · 2026-12-03

## Why

The plan was an AMC 10 preparation section, modelled on three practice banks written earlier in Duet:
- AMC 8 → AMC 10 Bridge (40 problems);
- AMC 10 Geometry (30 problems and an 85-item theorem toolkit);
- AMC 10 Thinking Problems (25 problems).

The pilot started with the thinking problems, rewritten for the page `courses/contest-problems/`, titled **Contest Problem Solving**. A rights review then withdrew 23 of the 25 rewrites (below). The page now has the **2 problems that passed**, and the engine (practice, the 1/4 rule, timed sets, reports, records) is tested on a stand-in bank, so it does not depend on how many real problems there are.

## Rights

**Who owns what.** The Mathematical Association of America (MAA) holds the copyright in the contest problems and the AMC trademark. So the section's title carries no trademark. The page says it is for students preparing for contests "such as the AMC 10", with a non-affiliation notice:

> AMC is a trademark of the Mathematical Association of America (MAA). Quidence is not affiliated with, sponsored by or endorsed by the MAA.

**The PDFs' claim does not hold.** The Thinking bank's sources page says that, apart from problem 24, every problem "is a new problem written for this bank" that "changes the story, the numbers or the question". Problem 24 is the 2023 AMC 10A Problem 25 itself, with its original answer choices, and many others keep the original's characters and structure (Chloé and Laurent, Amelia and Blaine, Chris and Silva, the frog at (1, 2)). **The PDFs should not be published as they are.**

**The first version of the pilot (25 problems).** Every statement was written again, with a new story, names and wording, and some new numbers. The review below shows that this was not enough.

### The rights review (2026-12-03)

The user asked for a rights review and for every problem open to an objection to be dropped. The record is `review/source-decisions/2026-12-03-contest-problems.json`, one entry per problem. It is an AI-assisted screening, **not legal advice and not a human reviewer's decision**.

**The originals.** The MAA and Art of Problem Solving (AoPS) sites refused automated access. The statements and answer choices of 22 of the 23 contest problems came from the `project-numina/NuminaMath-1.5` dataset on Hugging Face, whose contest rows copy the AoPS wiki. 2018 AMC 10B Problem 5 was not found.

**The standard.** Ideas and methods are not protected; a particular statement, its setting and arrangement, its choices and its wording may be (17 U.S.C. § 102(b); Copyright Office Circular 33). `IP_REVIEW_2026-10-07.md` adds that changing numbers or using synonyms does not replace a check against known sources. So a problem may borrow a method, and is withdrawn if any of these holds:
- **W1, setup and question kept:** the givens and the question correspond one-to-one with the original, and only names, story, numbers or the object (one solid for another) changed;
- **W2, answer choices:** 3 or more of the original's five choices, or the original's answer used as a choice;
- **W3, wording:** a distinctive run of words in common, beyond stock phrases such as "what is the probability that";
- **W4, not compared:** the original could not be found.

**Results.**

| Outcome | Problems | Reasons |
| --- | --- | --- |
| Withdrawn (23) | 1, 2, 4–13, 15–25 | W1 for all 23. Also W2 for 2, 11, 12, 17, 18 and 19 (problems 11, 17, 18 and 19 even used the original's answer as a wrong choice), W3 for 12 and 18, and W4 for 4. |
| Kept (2) | 3 "Who rolls higher?" (now 1) and 14 "Dishes in common" (now 2) | A method in common, but a different setting and a different question; no shared choices except 1/2, and no shared wording. |

Problems 22, 24 and 25 were marked as borrowing only a method from 2023 AMC 10A Problem 25. The comparison showed that they ask that problem's question on another solid or graph, and 24 and 25 keep its letters Q, R and S. So W1 applies to them too.

**What the checks found besides the reading.** Shared word runs were almost all stock phrases. The steps written here share no 5-word run with the AoPS solutions beyond lists of numbers. So the problem was never copied wording: it was the setup, the question and the choices.

**The two kept problems.**
- **Problem 1, "Who rolls higher?"** It shares only the tie-and-halve method (P(A > B) = (1 − P(tie)) ÷ 2) with 2023 AMC 10A Problem 25. Its takeaway pointed to the withdrawn unit on solids; that sentence was replaced.
- **Problem 2, "Dishes in common."** It is the nearest case. Like 2020 AMC 10B Problem 11, two people each pick a random subset of one list, but it asks for the expected overlap (by linearity), not the chance of exactly 2 in common, and the sizes differ (12 items, 4 and 5 picks; not 10 items, 5 each). Two people picking from a list is a standard setting for this probability question; if even that is too close, removing the problem is a one-line change.

**What the review cannot settle.**
- **How far the law goes.** The cases that found test questions infringed, such as *Educational Testing Service v. Katzman*, 793 F.2d 533 (3d Cir. 1986), concerned copies of stolen secure tests. The Copyright Office's summary describes copying and distribution of the tests themselves, not rewritten problems. How far a court would protect the setup of a short published mathematics problem is not settled. The criteria above are deliberately stricter than the law is known to require, as the user asked.
- **The sources.** The originals are second-hand copies, not the MAA booklets, and only the first 1,200 characters of each AoPS solution were compared.
- **W1 is a reading.** The line between a method and a setting is not sharp.
- **History.** The withdrawn texts remain in the history of the pull-request branch. A squash merge keeps them out of the main branch's history.

**What the code now enforces.** `tests/contest-problems.test.cjs` fails if a problem is marked "adapted", if a problem's fingerprint does not match a kept entry in the review record (so any edit needs a new review entry), or if a withdrawn title or fingerprint comes back. The source ledger lists the 2 problems as `not-cleared` until a human reviewer records a decision.

**Version.** The bank is now `contest-thinking-2`. Version 1 was only ever on the pull request's preview, so it is not kept in `history`: a saved record that names it is refused and left untouched in storage, and the page offers to export it.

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

**Route.** Units in tiers (like contest problems 1–10, 11–20 and 21–25). Each unit opens with three "think first" ideas. The 2 current problems are in 2 units, in tiers A and B.

**Worked examples.** The engine supports a worked example at the start of a unit. The learner may make a first guess, which is not scored and locks when the first step opens. Then the steps open one at a time, each after the question "What would you do next?". The two current problems are practice problems, so the real page has no worked example at the moment; the engine tests cover them on the stand-in bank.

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
- **One set now:** "Contest pace", both problems in 6 minutes, which is 3 minutes each.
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

- **Two problems are not a section.** The page should not be published until the bank has enough problems for its units and sets. Writing new problems from the methods (mirror symmetry, counting the opposite, adding everything up, parity, linearity of expectation, states and equations, reframing, fixing one point) is allowed under the review's standard; each new problem needs the same comparison before it is added, and the test will refuse it until the review record has an entry for it.
- **Not on the homepage or the knowledge map yet.** The page is reachable by its address and the sitemap, and it links to the Probability and Discrete Mathematics pages, but nothing links to it.
  - The homepage has five visual styles. Its Subjects view, the knowledge map and several tests are built from the course catalogue.
  - A course in the catalogue is also expected to have foundation and diagnostic checks, which this section does not have.
  - It needs a decision on where it belongs, for example a "Contest preparation" group.
- **Difficulty is not calibrated.** The tiers are the PDF's estimate, and no learner has tried the problems.
- **The Bridge (40) and Geometry (30) banks.** Rewriting them the same way would fail the same review. They would need new problems that share only methods. Geometry also needs figures, and its toolkit needs the corrections above.
- **Answers already seen.** The answer key is in the page's JavaScript. That is acceptable for practice, not for assessment. A timed set reuses practice problems, so a learner who practised them already knows the answers, and the report does not flag this.
- **Rights.** The review is a preliminary, AI-assisted screening against second-hand copies of the originals. No human reviewer or lawyer has looked at the 2 kept problems.
- **Accessibility.** Keyboard focus moves to the result and to each new step, and there is a live region. No screen-reader session has been run.

## Checks

**`tests/contest-problems.test.cjs` (run by `npm test`).**
- **The real problems.**
  - Each answer is recomputed from its statement in exact arithmetic, by trying every case (all 1,296 rolls of four dice; every pair of picks of 4 and 5 dishes from 12).
  - Exactly one choice matches each answer, and each value a trap line names matches its letter.
  - No letter is the answer much more often than another.
  - The contest-pace set keeps 3 minutes per problem.
- **The rights review.**
  - Every problem is marked as borrowing a method only; "adapted" fails.
  - Every problem matches a kept entry of the review record by fingerprint, so an edit needs a new entry.
  - No withdrawn title or fingerprint is in the bank, and the record covers all 25 reviewed problems with an outcome and reasons.
  - The checks fail when they should: editing a kept problem's takeaway, or marking it "adapted", made the test fail.
- **The engine, on the stand-in bank `tests/fixtures/contest-bank.js`** (8 arithmetic problems, 2 worked examples, a figure, 2 sets). Scoring, the 1/4 rule, examples, saving and reloading are checked, and 17 kinds of damaged or edited record are each refused. A record from the withdrawn version 1 is refused.

**`scripts/test-contest-browser.cjs` (`npm run test:contest-problems:browser`, in CI).**
- **The engine, on the stand-in bank** (served in place of `bank.js`): both worked examples, practice with hint, blank and retry, a timed set with its report, reload, Markdown and JSON exports, a set that ran out of time while closed, another tab's change, an unreadable record, a browser that refuses to save, reset, and 5 layouts.
- **The real page:** both problems answered, the source line and the About dialog's links, a set at contest pace, and no sideways scrolling at 1440, 1024, 768, 375 and 320 px. The screenshots are of the real page.
- **No page errors and no failed requests.**
- **Results** are in `review/contest-problems-browser-20261203.json`.

**Site-wide browser suites.**
- `test:themes:browser` checks every public page in four themes. It caught a header tag with a 1.36:1 contrast in the Paper theme; the tag is removed, as on the other course pages.
- `test:english:browser` and `test:brand:browser` also pass.
