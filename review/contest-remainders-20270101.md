# Contest Problem Solving: 24 remainder problems · 2027-01-01

Asked for by the owner, after the note in `contest-remainders-idea-20270101.md`. It is the third bank on `courses/contest-problems/`, next to thinking and geometry, and it is made like the other two: eight units, one per method, three problems each, the first of them a worked example.

| Tier | Unit (method) | Problems |
| --- | --- | --- |
| A | Powers repeat: find the cycle | 1 A display with one digit (example) · 2 Thirty steps later · 3 The same remainder twice |
| A | Split the divisor, then put the remainders together | 4 The minute hand (example) · 5 Which remainder is possible? · 6 Remainders that never come back |
| A | Swap each number for a smaller one | 7 A little below 100 (example) · 8 Two unknown numbers · 9 Cubes that leave 1 |
| B | Find where the terms stop mattering | 10 A zero that is not the end (example) · 11 Odd numbers to even powers · 12 When the remainder settles |
| B | Put together what belongs together | 13 Seven pairs (example) · 14 The lost card · 15 Three cards with powers of 2 |
| B | Cut a long number into blocks | 16 24, again and again (example) · 17 The sixth card · 18 Three blocks of three digits |
| C | Towers of powers: work down from the top | 19 Squares as exponents (example) · 20 How often does it leave 5? · 21 Right by accident |
| C | Bring in the partner that makes it whole | 22 In front of the decimal point (example) · 23 Almost a whole number · 24 A square minus three squares |

Three timed sets: a warm-up (6 problems, 15 minutes), contest pace in mixed order (12, 36 minutes) and Tier C (4, 16 minutes).

## What the bank teaches on purpose

- **The best-known method does not always work.** Many learners know one trick: look for a power that leaves 1. No power of 2 leaves 1 when it is divided by 60 or by 144, because every power of 2 is even. Problems 4 and 6 need another way.
- **The first zero is not always the end.** In problem 10 the second term leaves 0 and the third does not. A learner who stops at the first zero gets a printed wrong choice.
- **A lucky answer is not a method.** Problem 21 asks how often a wrong reading of a tower of powers gives the right last digit.
- **Problems that look alike need different methods.** That is why the contest-pace set is in mixed order.

## The answers

- **Recomputed.** `tests/contest-remainders.solve.cjs` works out every answer from the statement with exact whole numbers, by trying every case or writing the number out where that is possible. Exactly one of the five choices matches. Only a tower of powers is never written out; the function for towers is compared with the written-out number for seven towers and every divisor from 2 to 120.
- **Answered by a second AI reader without the key.** All 24 letters agreed. It found no wrong number, and several sentences that were not right or could be misread: a takeaway in problem 12 that was false in general, one in problem 2 that left out its condition, and hints in problems 6 and 21 that gave too much away. They were changed. Nobody has read the changed sentences since.

## Screening

The record is `source-decisions/2027-01-01-contest-remainder-problems.json`, status `preliminary-not-cleared`, by the standard of the other two banks.

- **18 drafts were replaced.** Fifteen kept the setup and question of a published problem with other numbers, and three were standard exercises. This is a subject where the obvious question has nearly always been asked already.
- **24 were kept.** For each, the record gives the searches, the nearest problem found and the difference.
- **A reviewer should start with 6 and 22.** Both use a setting that is standard for the method. No problem found has their question.
- **Limits.** The searches look for patterns in the text, so a problem told in very different words can be missed. The collection is not complete. The same AI wrote the problems and screened them.

The 24 problems stay not-cleared in the source ledger until a person decides. The review page now covers 72 problems.

## How a power of a power is shown

Unicode has no small raised *n* above another raised number, so 2 to the power of (3 to the power n) cannot be typed like the other powers. It is written `2^(3^n)` in the bank, and the page draws it raised twice. A screen reader gets it in words, and copying it gives the written form. A test reads every text of the three banks and fails if one contains `^` in a form that the page cannot draw.

On a phone the three bank buttons now stand one under the other. Side by side, the word "Remainder" reached the edge of its button at 320 pixels.

## Studies behind the mixed-order set, and what they leave open

- Rohrer, Dedrick, Hartwig and Cheung (2020, [doi:10.1037/edu0000367](https://doi.org/10.1037/edu0000367)) compared mixed with one-kind-at-a-time practice in 54 classes of grade 7 for four months. On an unannounced test one month later the mixed group scored 61%, the other 38%. Their mixed practice was also spread out over time, so the study cannot tell how much comes from mixing and how much from spacing.
- Rowlandson and Simpson (2025, [doi:10.5951/jresematheduc-2024-0055](https://doi.org/10.5951/jresematheduc-2024-0055)) name exactly this gap. In two large classroom experiments on angle relations they found no difference between mixed and blocked practice. Their task was to recognise a defined idea, not to choose a method for a problem, so it does not settle the question for contest problems either.
- Brunmair and Richter (2019, [doi:10.1037/bul0000209](https://doi.org/10.1037/bul0000209)) put 59 studies together: a moderate effect overall (g = 0.42), a smaller one for mathematics (g = 0.34), and a larger one when the kinds look alike.

None of the three studied contest problems or remainders, and none studied learners who work alone on a web page. So the mixed set is a reasonable bet, not a proven one. The bank keeps one unit per method for learning and mixes only in the timed set. That choice is ours; no study found here compared it with other orders. (Read for this note: the three abstracts, not the full papers.)

## Checks

- Eight mistakes planted one at a time in a copy are all found: a wrong key letter, a changed number, two equal choices, a trap that quotes a choice that is not printed, a power the page cannot draw, a hyphen for a minus sign, a changed solution step, and a worked example inside a timed set.
- `npm test` passes. The contest browser suite plays all 24 problems, takes a remainder set, checks how the towers are drawn, read aloud and copied, and opens every problem at five widths. Result of all browser suites: see the entry in `CURRENT_STATUS.md`.

## Gaps

- No learner and no contest teacher has seen the problems. The tiers are a guess about difficulty, not a measurement.
- The problems have choices, and a learner can guess. Real contests differ: some ask for a number instead.
- The solutions say why a method works in a sentence or two. The proofs are in Number Theory, projects 5 and 6. The page links to the course, not to the right project.
