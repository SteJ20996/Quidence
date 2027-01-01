# Contest Problem Solving: an algebra bank, with eight problems kept back · 2027-01-01

Asked for by the owner. It is the fourth bank on `courses/contest-problems/`, and it is made like the other three: eight units, one per method, three problems each, the first of them a worked example. New are eight more problems that stand in no unit. A learner meets them only in the last timed set, which does not name the methods.

| Tier | Unit (method) | Problems | Kept back |
| --- | --- | --- | --- |
| A | Build what is asked | 1 Ten large parcels and a small one (example) · 2 One hour of each · 3 One centimeter more, one centimeter less | 25 The average stays the same |
| A | Choose the number that is left open | 4 A faster reader with longer books (example) · 5 Equally crowded · 6 More almonds in the muesli | 26 A sharper screen |
| A | Ask what happens in one hour | 7 Two copiers and two breaks (example) · 8 A hole halfway up · 9 Watching while it charges | 27 There and back on one battery |
| B | Turn the equation into a product | 10 Lamps and name signs (example) · 11 A cross of points · 12 One row and one column | 28 Pairs from 1 to 20 |
| B | Split each term so that neighbors cancel | 13 A little less every day (example) · 14 Just above 1.9 · 15 Digit sums, one step at a time | 29 Up and down for 19 weeks |
| B | Use the sum and the product of the solutions | 16 Two prices, the same money (example) · 17 Two parallel lines · 18 From crossing to crossing | 30 The same cost at two speeds |
| C | Complete the square | 19 The same value twice (example) · 20 Grid points in a circle · 21 One sign makes the difference | 31 Which whole numbers come out? |
| C | Put in a value that makes it simple | 22 The same on both sides (example) · 23 An operation nobody explains · 24 Follow the numbers | 32 From 2 to 7 |

Four timed sets: a warm-up (6 problems, 15 minutes), contest pace in mixed order (12, 36 minutes), Tier C (4, 16 minutes), and "New problems, method not named" (8, 24 minutes).

## What the bank teaches on purpose

- **You often do not need the unknowns.** In problem 2 neither speed is asked, and adding the two facts gives the answer. A learner who solves for both speeds gets there too, only later.
- **Times cannot be added, parts can.** Problems 7 to 9 and 27 have a printed wrong choice for an average or a sum of times.
- **A method has a condition.** In problem 21 two expressions differ in one sign. Completing the square gives the smallest value of one of them, but not of the other, because its square can never become 0. In problem 11 the product is 0, so there are 41 solutions and not two. In problem 32 the value to put in is not a whole number.
- **The total and the change are different questions.** Problem 13 gives the part walked after n days and asks about one day; the last choice answers the other question.

## The eight problems that are kept back

Each bank names its method in the unit title, and every other timed set uses problems that the learner has met in practice. So until now the page could not show whether a learner finds a method in a problem they have never seen.

- **Nothing shows them early.** They are not in the list, the menu or the method rounds, and a link to one of them does not open it. The button of the bank says "24 problems + 8 kept back". The set shows no titles, because some titles hint at the method.
- **Before the start** the page says that these problems can be new only once, that the units come first, and how many of the 16 practice problems have been tried. It does not lock the set. The learner decides.
- **The report names the method of each problem afterwards**, next to the first tries on the same method in practice before the set. Right in practice but not here can mean that the method is known but was not recognized. For the methods that went wrong there is a link to the worked example.
- **It is a hint and not a measurement**, and the report says so. There is one problem for each method. A wrong answer can also come from a slip, from the clock or from a harder problem. The eight problems were not tried out to be as hard as those in the units.
- A second try shows the same eight problems, and the page then says that they have been met. New ones would need new problems.

## Studies behind the kept-back set, and what they leave open

- **Practicing mixed rules, and then meeting new combinations.** Mayfield and Chase (2002, [doi:10.1901/jaba.2002.35-105](https://doi.org/10.1901/jaba.2002.35-105)) taught college students five algebra rules. The group whose reviews mixed all rules learned so far did better on the last test than the groups that reviewed one rule, also on problems that needed a new combination of the rules, and it was faster. It is the closest study to this set, because it tests with problems that were never practiced. But the abstract of the article leaves something out. The dissertation behind it (Hazlett 2000, [doi:10.33915/etd.3178](https://doi.org/10.33915/etd.3178)) gives the size of the groups, 11 each, and reports no statistical difference on a later retention test. The author explains this partly by students who dropped out and by larger differences within the groups. So the lead is shown for right after the practice, and for later it is open. The rules were also short ones, about exponents and the order of operations, and not ways into a problem.
- **Teaching learners to recognize the type of a problem.** Fuchs and colleagues (2008, [doi:10.1177/001440290807400202](https://doi.org/10.1177/001440290807400202)) taught third graders to recognize three types of word problems and to carry the method over to problems that look different, with large effects. But a tutor worked with them three times a week for twelve weeks, the comparison was the usual lessons without this tutoring, and 35 children took part. It cannot tell whether recognizing the type made the difference or the extra time did. A web page has no tutor.
- **Knowing a shorter way, and choosing it.** Wang and Star (2023, [doi:10.1177/27527263231163593](https://doi.org/10.1177/27527263231163593)) asked 412 high school students how they choose methods in algebra. Preferring the standard method was as common as choosing a method that fits the problem, and the type of problem predicted the preference. That speaks for showing learners ways to do less. But the study describes what students prefer. It does not show that a shorter way makes them more often right, and it did not teach one.

Read together, they leave the same gap. Studies that test with new problems look at short rules or at young children with a tutor, and the one on choosing a method in algebra teaches nothing. None asks whether a learner who works alone, with the method named in practice, finds that method later without the name. That is exactly what this set lets a learner see about their own work. It does not close the gap: there is no comparison group, each learner sees each new problem once, and the results stay in their browser. A real answer would need learners who give their results on purpose, and two sets that are equally hard. (Read for this note: the abstracts, not the full papers.)

## The answers

- **Recomputed.** `tests/contest-algebra.solve.cjs` works out all 32 answers from the statements, by trying every case, by following the story step by step, or with exact fractions. Exactly one of the five choices matches each time.
- **Answered by a second AI reader without the key.** All 32 letters agreed. It found no wrong number and no second right choice. It did find one unit idea that was not true in general, a title that gave the method away (problem 28), an example that did not show the method of its unit (13), a steady rate that was not stated (9), four sentences that claimed too much, and 13 sentences that could be clearer. All were changed. Nobody has read the changed sentences since.

## Screening

The record is `source-decisions/2027-01-01-contest-algebra-problems.json`, status `preliminary-not-cleared`, by the standard of the other three banks. Every search ran over all 896,215 problems of the collection.

- **16 drafts were replaced.** Six kept the setup and question of a published problem, and ten were standard exercises with many close versions.
- **32 were kept.** For each, the record gives the searches, the nearest problem found and the difference.
- **A reviewer should start with 30 and 10.** Problem 30 uses the equation of a known contest problem and asks another question. Problem 10 is a standard use of its method in a new setting.
- **Limits.** A problem told in very different words can be missed, and algebra is the most common subject of school problems. The collection is not complete. The same AI wrote the problems and screened them.

The 32 problems stay not-cleared in the source ledger until a person decides. The review page now covers 104 problems.

## Also changed

- "Choose the method first" keeps its 70 problems from the three older banks, and says so. Algebra rounds would need new questions and a new version.
- In every report of a timed set, the words "points with the ¼ rule" were drawn as large as the number above them. They are small again. This fault was older than this bank.
- The homepage still counted 72 contest problems and nine timed sets in its last line. The numbers now come from the banks.

## Saved work

The 72 older problems, the method rounds and every saved answer are unchanged. The new bank has its own place in the record, and its version is protected by a test.

## Checks

- Fourteen mistakes planted one at a time in a copy are all found: among them a wrong key for a problem that is kept back, such a problem listed in a unit or practiced, a report that counts the last try or answers given after the set, and a changed sentence without a new screening entry.
- The contest browser suite reads every example and answers every practice problem of the bank, looks for the eight problems everywhere on the page before their set is open, plays the set and checks its report on a wide screen and at 320 pixels. The units are checked at five page widths. Two faults were found by eye on a phone, results broken in two ("wro-ng") and a lone bullet, and corrected.
- `npm test` passes. The full browser run in both fonts is not finished yet.

## Gaps

- No learner and no contest teacher has seen the problems. The tiers are estimates.
- Nobody has checked whether the kept-back problems are as hard as the others. If they are harder, the report makes learners look worse at finding methods than they are.
- The sentences changed after the second reader had no other reader.
