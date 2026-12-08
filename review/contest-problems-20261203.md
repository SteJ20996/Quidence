# Contest Problem Solving: thinking and geometry problems · 2026-12-03

## Why

The plan was an AMC 10 preparation section, modelled on three practice banks written earlier in Duet:
- AMC 8 → AMC 10 Bridge (40 problems);
- AMC 10 Geometry (30 problems and an 85-item theorem toolkit);
- AMC 10 Thinking Problems (25 problems).

The pilot started with the thinking problems, rewritten for the page `courses/contest-problems/`, titled **Contest Problem Solving**. A rights review then withdrew 23 of the 25 rewrites (below). So 22 new problems were written from the eight methods the Thinking bank teaches, and each was searched for in a large public collection before it was added (below). The page then had **24 thinking problems**: the 2 that passed the review and the 22 new ones. A second bank of **24 geometry problems** followed, written from eight geometry methods and screened the same way (below), so the page now has 48 problems in two banks. The engine (practice, the 1/4 rule, timed sets, reports, records) is also tested on a stand-in bank, so its tests do not depend on the real problems.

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
| Kept (2) | 3 "Who rolls higher?" (now 2) and 14 "Dishes in common" (14 again) | A method in common, but a different setting and a different question; no shared choices except 1/2, and no shared wording. |

Problems 22, 24 and 25 were marked as borrowing only a method from 2023 AMC 10A Problem 25. The comparison showed that they ask that problem's question on another solid or graph, and 24 and 25 keep its letters Q, R and S. So W1 applies to them too.

**What the checks found besides the reading.** Shared word runs were almost all stock phrases. The steps written here share no 5-word run with the AoPS solutions beyond lists of numbers. So the problem was never copied wording: it was the setup, the question and the choices.

**The two kept problems.**
- **"Who rolls higher?" (now problem 2).** It shares only the tie-and-halve method (P(A > B) = (1 − P(tie)) ÷ 2) with 2023 AMC 10A Problem 25. Its takeaway pointed to the withdrawn unit on solids; that sentence was replaced.
- **"Dishes in common" (problem 14).** It is the nearest case. Like 2020 AMC 10B Problem 11, two people each pick a random subset of one list, but it asks for the expected overlap (by linearity), not the chance of exactly 2 in common, and the sizes differ (12 items, 4 and 5 picks; not 10 items, 5 each). Two people picking from a list is a standard setting for this probability question; if even that is too close, removing the problem is a one-line change.

**What the review cannot settle.**
- **How far the law goes.** The cases that found test questions infringed, such as *Educational Testing Service v. Katzman*, 793 F.2d 533 (3d Cir. 1986), concerned copies of stolen secure tests. The Copyright Office's summary describes copying and distribution of the tests themselves, not rewritten problems. How far a court would protect the setup of a short published mathematics problem is not settled. The criteria above are deliberately stricter than the law is known to require, as the user asked.
- **The sources.** The originals are second-hand copies, not the MAA booklets, and only the first 1,200 characters of each AoPS solution were compared.
- **W1 is a reading.** The line between a method and a setting is not sharp.
- **History.** The withdrawn texts remain in the history of the pull-request branch. A squash merge keeps them out of the main branch's history.

**What the code now enforces.** `tests/contest-problems.test.cjs` fails if a problem is marked "adapted", if a problem's fingerprint does not match a kept entry in the review record or the screening record below (so any edit needs a new entry), or if a withdrawn title or fingerprint comes back. The source ledger lists every problem as `not-cleared` until a human reviewer records a decision.

**Version.** The bank is now `contest-thinking-3`. Versions 1 (25 rewrites) and 2 (the 2 kept problems) were only ever on the pull request's preview, so they are not kept in `history`: a saved record that names either is refused and left untouched in storage, and the page offers to export it.

**Version, 2026-12-08.** `contest-thinking-4` rewrites one sentence in the third step of problem 2, so that its fraction (c/36)² is drawn (`review/fraction-survey-20261207.md`, last section). `contest-thinking-3` is kept in `history`, and work saved with it reopens with its own wording. The entry for that problem names version 4 and its new fingerprint. The other entries still name version 3, which holds exactly the same problems they describe.

### New problems from the eight methods (2026-12-03)

The user then asked for new problems written from the eight methods. Each method became one unit of three problems, a worked example and two practice problems; the 2 kept problems fill a practice place in the symmetry and expected-value units.

| Tier | Unit (method) | Problems |
| --- | --- | --- |
| A | Symmetry: pair each outcome with its mirror | 1 Three wheels (example) · 2 Who rolls higher? (kept) · 3 Subsets above the middle |
| A | Count the opposite | 4 Lights in a grid (example) · 5 Weak PINs · 6 Lucky tickets |
| A | Look at the whole: add everything up | 7 Rows and columns (example) · 8 Taller classmates · 9 What did Ava roll? |
| B | Odd and even: what every move keeps | 10 The night guard (example, figure) · 11 Nine swaps · 12 Jumping clock hand |
| B | Expected value: one piece at a time | 13 Taller than the neighbors (example) · 14 Dishes in common (kept) · 15 Hats and prizes |
| B | States and equations | 16 The climber (example) · 17 All four tokens · 18 Landing on 6 |
| C | Reframe: count something easier | 19 Bring some, read some (example) · 20 A frog at +2 · 21 More than Bo |
| C | Fix one point and sort the rest | 22 Two stretches of a bus line (example, figure) · 23 Opposite corners make 7 · 24 Odd and even corners |

**How they were written.** Each problem starts from its method: a setting chosen so that the method is the short way in, numbers small enough for contest pace, and wrong choices that come from named mistakes (each trap line says which). None was written from a contest problem; only the 2 kept problems name one.

**How they were screened.** The record is `review/source-decisions/2026-12-03-contest-new-problems.json`, status `preliminary-not-cleared`. Before a draft was added, its setup and question were searched for in `project-numina/NuminaMath-1.5` (about 900,000 problems from contests, olympiads, textbooks and synthetic sets) with the Hugging Face full-text search: 2 or 3 keyword queries per draft, the top 8 rows of each read. Contest problems the writer recalled were checked too. The standard is the rights review's, made stricter in two ways: W1 applies to any problem found, contest or textbook, and a draft that is a standard exercise with many versions was replaced even when no single version turned up.

**Results.** 48 drafts were screened; 26 were replaced and 22 kept.
- **Replaced: 24 under W1, 2 as standard exercises.** Among them: a random committee with at least one of each kind, the sum of all subset sums, the expected number of empty swings, obtuse triangles from a regular 12-gon, 3 random vertices of a cube on one face, a name draw that forms one single loop, and 3 random points on a circle with two of them close. Most were textbook exercises rather than contest problems. The first drafts reached for the settings in which each method is usually taught, which is exactly where W1 bites.
- **Kept: 22.** For each, the record names the nearest problem found and how it differs. For 4 (6, 9, 16, 23) nothing close turned up; for the rest the nearest problem shares a setting (a lock, a row of people by height, a clock, a circle of stops) but asks a different question.

**What the screening cannot settle.** The limits are worth more attention than the results.
- **A search finds words, not structures.** The 26 replacements show that the search does find close problems, but it found them because they use the stock words of their setting. A problem with the same structure told in other words would be missed, and the replacements are evidence that such structures are common.
- **One collection.** It is large, but its contest rows are second-hand copies, and it is not known to include recent textbook series or commercial preparation books. Finding no match is not proof that none exists.
- **Standard uses of a method.** Several kept problems are the usual way to practise their method: strings with no two equal neighbors (5), numbers free of 2, 3 and 5 (6), landing exactly on a number with steps of 1 or 2 (18), a gambler's-ruin walk (17). The method is free to use, and no version with the same setup and question was found, but these are where a human reviewer should look first.
- **The writer screened its own work.** The same AI that wrote the problems searched for them and judged W1. Its recall of contest problems, used as a check, is the same memory a draft could have drawn on without noticing. An independent reader is the missing piece.

**What the code enforces.** Every new problem must match an entry of the screening record by fingerprint, and a problem names a contest problem exactly when it comes from the rights review. The record must list each replaced draft with its nearest problem and the criterion. All 24 problems stay `not-cleared` in `review/source-ledger.json`.

## The geometry bank (2026-12-03)

After the thinking problems, the user accepted a proposal for a geometry bank: eight units, one per method, three problems each, every problem with a figure, screened as the new thinking problems were. None of it is taken from the Geometry PDF; its 30 problems are rewrites of contest problems and would fail the rights review for the same reason as the thinking rewrites.

| Tier | Unit (method) | Problems |
| --- | --- | --- |
| A | Turning: add up the turns | 1 Sixty degrees either way (example) · 2 Left 50, right 20 · 3 Five sticks, one bend |
| A | Same height: compare areas by their bases | 4 A point on a segment from a corner (example) · 5 Four points on a line · 6 A point on a side of a hexagon |
| A | Area two ways: write one area twice | 7 Distances to three sides (example) · 8 A frame with mitred corners · 9 Inside a parallelogram |
| B | Similar triangles: match the angles, then scale | 10 A diagonal and a slant (example) · 11 A board over two crates · 12 Two lamps, two shadows |
| B | Coordinates: put the figure on a grid | 13 A line across a hexagon (example) · 14 A strip across a square · 15 How many points? |
| B | Right triangles: find the right angle, then use Pythagoras | 16 A kite with two right angles (example) · 17 A rope with 60 knots · 18 Two right triangles on one side |
| C | Circles: equal arcs, equal angles, equal products | 19 Two segments on a clock (example) · 20 Tangents from the common line · 21 Cut off by a tangent |
| C | Reflect and unfold: make a bent path straight | 22 Two bounces in a corridor (example) · 23 A corner of two mirrors · 24 Ten bounces to the far corner |

**The figures.** Each problem has one figure, drawn in SVG from the problem's own numbers (`courses/contest-problems/geometry.js`): a figure that should be to scale is computed from coordinates, and the few that cannot be (a rope of 60 knots, a clock face) say what they show. Every figure has a text description for screen readers. The figures were checked by eye on contact sheets and on the page at five widths; a test checks only that each one is well formed and fits the screen, not that its labels agree with the statement.

**How the answers were checked.** Each answer is recomputed from the statement with coordinates, in floating point, and compared with the choices to within 10⁻⁹; the five choices of each problem are at least 0.05 apart, so the tolerance cannot pick the wrong one (`tests/contest-geometry.solve.cjs`). Where possible the check does not follow the written solution: the robot walk is simulated step by step (2), every equal turn is tried (3), the shadows are found by bisection (12), the region is cut out of the square polygon by polygon (14), the bounced path is found by minimising its length rather than by reflecting (22), the laser is traced mirror by mirror (23), and the billiard ball is followed bounce by bounce, in exact fractions, for every direction that could reach the far pocket (24). For 1 the check builds a path with 4 right turns and 10 left turns and confirms that it closes, goes counterclockwise and does not cross itself; that shows 14 corners are possible, but only the 360° rule, which the solution uses, shows that no other number is. Others (5, 8, 15) set up the same relation the solution uses, so a misreading of the statement would be repeated in both.

**How they were screened.** The record is `review/source-decisions/2026-12-03-contest-geometry-problems.json`, status `preliminary-not-cleared`, with the same standard and collection as the new thinking problems: 1 to 3 queries per draft, the top 8 rows of each read.
- **37 drafts; 13 replaced and 24 kept.** Replaced under W1: a circle centred on a right triangle's hypotenuse, a point moving halfway to two points in turn, a right triangle from its hypotenuse and inradius, a closed billiard path touching all four sides, two bounces off perpendicular walls between two given points, a laser from the midpoint of a square's side, and a ball fired at 45° from a corner. Replaced as standard exercises: a trapezoid's area from its sides, an ant on a cube, an ant on a prism-shaped tent, and images between two parallel mirrors; and, on the user's decision after the bank was built, problems 1 and 24 as first added (below).
- **Kept: 24.** For each, the record names the nearest problem found and how it differs. For 11 (a board over two crates) and 18 (two right triangles on one side) nothing close turned up.
- **One problem changed after screening.** Problem 9 was screened with distances 2 and 3; with those numbers the perpendiculars to the short sides fell outside the parallelogram, so the numbers became 3 and 4. The setup and question did not change; the record says so.

**Why this screening is weaker than the last one.** The lower replacement rate (11 of 35 before the user's decision, against 26 of 48 for the thinking drafts) should not be read as more originality.
- **Geometry lives in figures, and the search reads words.** Many geometry rows in the collection say "as shown in the figure" and give their numbers only in a picture. A problem with the same figure and other words would not be found. The record lists this as a limit.
- **Standard uses of a method passed the screening.** Problems 1 and 24 as first added, an angle sum given as the turns of a walk and a pump on either of two river banks, were among the most common exercises of their methods. The screening kept them because each changed one detail, and W1 as written catches a found problem, not a familiar type. The user replaced them (next section). A reviewer should still look first at 24 as it is now, with 20 (tangents from a point on the common chord) and 17 (Pythagorean triples with a given perimeter).
- **The writer screened its own work** again, so the same blind spots apply.

**Problems 1 and 24 replaced (2026-12-03).** On the user's decision, the two problems flagged as close to standard exercises were replaced before the pull request. The record keeps both under `replaced`, criterion `standard`.
- **1, Sixty degrees either way.** A loop that does not cross itself turns by 60° at every corner, left or right, with 4 right turns; how many corners? The method is the same (the turns add up to 360°), but a right turn now has to be paid for by an extra left turn, so the answer is not one subtraction. Nothing close was found: the nearest were regular polygons from their outside angle and a robot that always turns left. The figure shows only part of the path, so the corners cannot be counted from it.
- **24, Ten bounces to the far corner.** A ball from corner A of a 2 m by 1 m table with corner pockets bounces exactly 10 times and drops into the opposite pocket; how many directions? After unfolding, it is the number of whole numbers below 12 with no factor in common with 12, so it needs the shots that reach a pocket early to be left out. Three searches found many problems from a corner of such a table, but each fixes the direction and asks where the ball goes, or asks about the regions a path cuts. None fixes the bounces and the pocket. This is still the weaker of the two: the billiard table is the most common setting for reflection problems, and a problem with this question may exist outside the collection.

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

**Two banks.** Thinking problems and geometry problems, chosen with two buttons above the route (on a phone, above the problem picker). A link to a problem (`#g13`) opens its bank. Each bank keeps its own answers and sets in the one record.

**Route.** In each bank, 8 units of 3 problems in three tiers (like contest problems 1–10, 11–20 and 21–25), one unit per method. Each unit opens with three "think first" ideas.

**Worked examples.** Each unit opens with a worked example, 8 in each bank. The learner may make a first guess, which is not scored and locks when the first step opens. Then the steps open one at a time, each after the question "What would you do next?".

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
- **Three sets in each bank**, all of practice problems:
  - "Tier A warm-up": the 6 Tier A problems in 15 minutes, 2½ minutes each;
  - "Contest pace": the 12 Tier A and B problems in 36 minutes, 3 minutes each, the pace of 25 problems in 75 minutes;
  - "Tier C": the 4 Tier C problems in 16 minutes.
- **One clock.** Only one set can be open at a time, in either bank. The banner follows the learner to the other bank, and a reload returns to the open set.
- **The clock keeps running while the page is closed.** A set whose time ran out is finished on the next visit, at the moment the time ran out.
- **Solutions to the set's problems stay hidden** until the set is finished.
- **Extra time.** The window that starts a set offers standard time, time and a half, double time or no time limit. Contests give some students extra time, often time and a half or double time, and practice should match it; without a limit the clock counts up. The record keeps only the limit in seconds (none for no limit), and a limit that matches none of the four is refused on reload. The set, the report, the list of finished sets and the Markdown notes say which time was used.
- **Warnings.** Five minutes and one minute before the end, a screen reader hears "5 minutes left." and "1 minute left.", and the same words appear on screen. A set shorter than a warning skips it.

**The report.**
- **Points and the result of each problem.**
- **"With the 1/4 rule".** The same choices and the learner's own sureness, but answering exactly when the sureness is above 1/4. This tests the learner's answer-or-blank decisions against their own judgement, not against hindsight.
- **Calibration.** How often each sureness level was right, and the Brier score (the mean of (sureness − result)²).
- **Problems met before the set.** A problem answered in practice, or in an earlier finished set, before the set began, with the same statement and choices, is marked, and the points on the other problems are given on their own. If every problem was met, the report says the points are practice, not a fresh test. The window that starts a set says how many have been met.

**Records.**
- **Format.** One record, `quidence_contest_problems_v1`, registered in `assets/sync-policy.js` with its schema.
- **Strict checking.** A saved record is used only if every attempt matches the bank version it names: choice, sureness, verdict, points, set definition and time limit.
- **No overwriting.** A record that cannot be read, or that another tab changed, is never overwritten; the original can be exported as it is.
- **Exports:** Markdown notes and the JSON record.

## Human review

The three screenings are AI-assisted and clear nothing. A person has to read each problem and decide.

**The review page.** `scripts/build-contest-review-packet.cjs <folder>` writes a page and `packet.json`, published as a private artifact (not committed). One entry per problem: statement, figure, choices with the answer, the solution behind a summary, and beside them the screening entry that kept it, the searches run (as links, to repeat on the web) and, for thinking 2 and 14, a link to the contest problem each names. The reviewer records keep, revise or withdraw, a difficulty judgement against the tier, and a note, which revise and withdraw require. A board at the top shows all 48 by bank and unit, coloured by decision.

**Order.** The seven the screenings single out come first: geometry 24, thinking 2, 14, 5, 17, 6 and 18, each with its reason on the page. Then the other geometry problems, because their screening could not compare figures, then the other thinking problems.

**From the page to the record.** The page saves each decision with the fingerprint it was made on and the reviewer's account id; it stores no names. `scripts/import-contest-review.cjs <file or folder> --reviewer "Name"` reads the page's download (or its saved documents), refuses decisions made on an earlier version, appends the rest to `review/source-decisions/contest-human-review.json` with the reviewer's name, and rebuilds the source ledger. The latest decision on a problem's current fingerprint replaces its `not-cleared` status with `human-review-keep`, `human-review-revise` or `human-review-withdraw`; an edited problem goes back to `not-cleared`. `tests/contest-review.test.cjs` fails while a problem still in a bank has a withdraw decision.

**What a decision is not.** A keep records that one person read the problem against the screening and knows of no published problem with the same setup and question. It is not legal advice or a clearance. Nothing records a human contribution to problems that an AI wrote, or any permission. The page frames each problem with the screening's own summary, so a reviewer who reads only that inherits its blind spots; the searches and the original contest problems are linked so the reviewer can look independently.

## Judgement calls and their limits

**The sureness levels are a model.** "I ruled out two choices" is scored as 1/3, which treats the remaining choices as equally likely. A learner who wrongly rules out the right answer is less sure than the level says, so the 1/4 rule can tell them to answer when a blank is better. The About dialog says this.

**The 1/4 rule maximises expected points.** It ignores spread. A learner aiming at a cutoff score may reasonably take more or less risk than expected points suggest. The page does not cover this.

**The Brier score is noisy over a few answers.** The Brier score is the mean squared difference between the stated chance and the 0-or-1 result (Brier 1950, *Monthly Weather Review* 78:1–3). Six answers say little; the report says so and suggests looking across several sets. No claim is made that the sureness question improves calibration or contest scores. That would need learners and a comparison.

**The rule comparison is not hindsight.** "With the 1/4 rule" keeps the learner's own sureness, so it only shows where their decisions disagreed with their own judgement.

## Gaps

- **48 problems are a pilot, not a course.** Each method gets one example and two practice problems: enough to meet it, not to practise it. More problems need the same screening, and the test refuses a problem until a record has an entry for it.
- **On the homepage before review.** Since 2026-12-03 the course is in the catalogue, in its own group, Contest Preparation, and on the knowledge map. It went there before any human reviewer looked at the problems, by the user's decision. Visibility does not change the rights position, but it raises the cost of a problem that later has to be withdrawn.
  - The card says the rights screening and difficulty remain pending review.
  - The catalogue expects foundation and diagnostic checks, and an Intuition Lab activity. This course has none, and the card lists them as not available yet.
- **Difficulty is not calibrated.** The tiers are the writer's estimate, and no learner has tried the problems. Some Tier C problems may be easier than their tier: thinking 20 and 21, and geometry 19 and 21, which are one step once the method is known.
- **The Bridge bank (40).** Rewriting it the same way would fail the same review; it would need new problems that share only methods. The Geometry PDF's 30 problems are replaced by the new geometry bank, and its toolkit, with the corrections above, is not used.
- **Answers already seen.** The answer key is in the page's JavaScript. That is acceptable for practice, not for assessment. A timed set reuses practice problems; the report now marks the problems met in practice or an earlier set and scores the rest on their own, but it cannot see a problem met elsewhere, and a learner who has met every problem gets no fresh test.
- **Rights.** All three records are preliminary, AI-assisted screenings. No human reviewer or lawyer has looked at any of the 48 problems yet; the review page and the decisions record are ready, and the record is empty. See "What the screening cannot settle", "Why this screening is weaker than the last one" and "Human review" above.
- **Figures and screen readers.** Each figure has a text description, but a description cannot carry every length a figure shows; the statement gives all the numbers needed. No screen-reader session has been run.
- **Accessibility.** Checked on 2026-12-03 with axe-core 4.10 (WCAG 2.0–2.2 A and AA rules and best practices) in every state of the page at 1,440 and 375 px, and by walking the keyboard focus. What it found, and what changed:
  - Focus fell back to the top of the page after picking a problem, starting a set or finishing one, because the button pressed was gone after the page redrew. Focus now goes to the new heading. The phone problem list keeps its focus, since arrow keys change it.
  - Nothing warned before time ran out, and there was no way to get more time (WCAG 2.2.1). See "Extra time" and "Warnings" above.
  - In a set and its report at phone width the headings jumped from level 1 to level 3. The set's title is now a level-2 heading.
  - axe also flagged the site-wide theme picker as outside any landmark, a best practice rather than a WCAG failure. On 2026-12-04 it became a landmark on every page (see `CURRENT_STATUS.md`).
  - The summary of a learner's practice counted a set taken without a time limit as a timed set. It now counts those apart.
  - Automated checks catch only the problems a rule can see, such as missing names, contrast and heading order; they cannot judge whether a page makes sense read aloud. No session with a screen reader or with a disabled learner has been run, and nobody has checked how the figures' descriptions, the answer sheet or the report table read aloud.

## Checks

**`tests/contest-problems.test.cjs` (run by `npm test`).**
- **The real problems.**
  - Each answer is recomputed from its statement in exact arithmetic, by trying every case: for example all 10! rows of ten heights (13), all 8! ways to number a cube's corners (24), all 6⁶ rolls of six dice (9), and every pair of picks of 4 and 5 dishes from 12 (14). The states-and-equations problems (16, 17) solve their equations exactly over fractions, and the table in 7 is shown to exist.
  - A problem whose answer is a statement (11) checks the choice against every order that 9 swaps can reach.
  - Exactly one choice matches each answer, and each value a trap line names matches its letter.
  - No letter is the answer much more often than another.
  - The contest-pace set keeps 3 minutes per problem.
- **The rights review.**
  - Every problem is marked as borrowing a method only; "adapted" fails.
  - Every problem matches, by fingerprint, exactly one entry: a kept problem of the review record or a new problem of the screening record, so an edit needs a new entry. Only the problems from the review name a contest problem.
  - No withdrawn title or fingerprint is in the bank, and the record covers all 25 reviewed problems with an outcome and reasons.
  - The screening record lists every new problem with its queries, the nearest problem found and the reasons, and every replaced draft with its criterion.
  - The checks fail when they should: editing a kept problem's takeaway, or marking it "adapted", made the test fail, and so did editing one hint of a new problem.
- **The engine, on the stand-in bank `tests/fixtures/contest-bank.js`** (8 arithmetic problems, 2 worked examples, a figure, 2 sets). Scoring, the 1/4 rule, examples, saving and reloading are checked, and 19 kinds of damaged or edited record are each refused, among them a time limit that matches none of the four times. Each time (standard, time and a half, double, none) gives its limit, a saved record, and its line in the report and the Markdown notes; any other time is refused, and a set without a limit never runs out.
- **The geometry problems.** Each answer is recomputed with coordinates (above), exactly one choice matches, the choices are at least 0.05 apart, and each trap line names a wrong choice exactly as it is printed ("2 + √73 (D)"). Every problem has its own figure, matches an entry of the geometry screening record by fingerprint, and names no contest problem. Changing one answer letter, or one word of a hint, made the test fail.
- **Problems met before a set:** a problem answered in practice before the set, one from an earlier finished set, practice after the set started (not counted), a set where every problem was met, and a problem whose wording changed in a later bank version (counted as new); the report line and the Markdown notes are compared word for word.
- **The engine, on the real banks:** in both banks every practice problem answered, every example read, each set started, answered, finished and reported, and a saved record with both banks reloaded and exported. Records from versions 1 and 2 are refused, and so is a geometry answer filed under the thinking bank.

**`scripts/test-contest-browser.cjs` (`npm run test:contest-problems:browser`, in CI).**
- **The engine, on the stand-in bank** (served in place of `bank.js`): both worked examples, practice with hint, blank and retry, a timed set with its report (the window that starts it counts the problems met in practice and offers the four times, and the report marks the problems met and scores the rest on their own), a set with time and a half (both warnings, spoken and shown, and the report's line) and one without a limit (the clock counts up and the set is still open after three hours), focus on the new heading after picking a problem, starting a set and finishing it, the phone list keeping its focus, the summary counting a set without a limit apart from the timed ones, reload, Markdown and JSON exports, a set that ran out of time while closed, another tab's change, an unreadable record, a browser that refuses to save, reset, and 5 layouts.
- **The real page:** in each bank, all 8 worked examples read to the end and all 16 practice problems answered, and every geometry figure on screen; the source line only under the 2 credited problems, and the About dialog's links to those 2 only; a set at contest pace; one clock across the banks (no set starts while a geometry set is open, the banner follows, a reload returns to the set, and a set that ran out while closed is finished even when the link points to the other bank); a link that opens the geometry bank; and no sideways scrolling in either bank at 1440, 1024, 768, 375 and 320 px. The screenshots are of the real page, one per bank at 1440 and 375 px.
- **No page errors and no failed requests.**
- **Results** are in `review/contest-problems-browser-20261203.json`.

**`tests/contest-review.test.cjs` (run by `npm test`).**
- **The review packet:** all 48 problems once, the seven to read first in order with their reasons, then geometry and thinking by number; each with its ledger fingerprint and the screening entry that kept it, a figure for every geometry problem, and an AoPS link only for thinking 2 and 14. The built page has one template per figure, the contest page's figure rules without its phone rule, and a script that parses and writes no HTML from data.
- **The decisions record and the import:** every recorded decision is valid and none withdraws a problem still in a bank; an import keeps decisions on current problems and refuses unknown problems, earlier versions, unknown decisions and a revise or withdraw without a note; a second import of the same decisions adds nothing; no account id reaches the record; both input shapes are read.
- **The ledger:** a decision applies only to the fingerprint it was made on, the latest one wins, and the committed ledger agrees with the record.

**Site-wide browser suites.**
- `test:themes:browser` checks every public page in four themes. It caught a header tag with a 1.36:1 contrast in the Paper theme; the tag is removed, as on the other course pages.
- `test:english:browser` and `test:brand:browser` also pass.
