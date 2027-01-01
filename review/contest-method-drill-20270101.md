# Contest Problem Solving: "Choose the method first" · 2027-01-01

Asked for by the owner. In each bank a problem stands under the name of its method, so a learner never has to find the method. A contest does not name it. These rounds use the same problems and ask only one thing: which method would you start with? Nothing has to be worked out.

## What the learner does

- Six rounds, 70 problems, all three banks mixed. Rounds 1 and 2 use the 24 worked examples, rounds 3 to 6 use 46 of the 48 practice problems. Two problems next to each other never come from one bank, and between two problems with the same method there are at least five others.
- Each problem offers four methods. After a wrong choice the page says at once why that method does not help here. "Want to see the answer?" opens the method that fits, the clue in the problem that points to it, and why the others do not help. The numerical answer is never shown.
- The first choice counts. Every choice is kept, and the learner can go back, choose again, or clear a round and start over.
- The problem's title is hidden until the summary, because some titles hint at the method.
- **Finding and working out are told apart.** For a practice problem done in both places, the page compares the first choice of method with the first answer: both right, only the method, only the answer, or neither. In its own bank the method is named, so a right answer there shows that the learner can carry it out. Here the name is hidden. The two together show where a learner is stuck. A few problems say little, and the page says so.
- **Timed sets stay honest.** A problem met in these rounds counts as met before a timed set, like one met in practice. A problem in an open timed set is closed here until the set is finished. Worked examples are in no timed set, so rounds 1 and 2 leave the sets untouched.

## The wrong methods, and how they were chosen

The rule: a method is offered as wrong only if it does not help to start. Many contest problems have several good solutions, so this was the hard part, and the first version broke the rule.

- **An AI reader without the key** chose the right method for all 72 problems, and then tried to solve each problem with the other three. It found ten strong cases in which another method also works or none fits well. **A second AI reader**, with the key, checked every clue and reason for truth. It found several of the same cases, and made 35 points in all. After both reports, 15 clues and 15 reasons have new wording.
- 22 wrong methods were replaced in 20 questions. These 20 went back to the first reader, who found two more methods that work and nine that come close. Six more were replaced after that.
- **Two problems were left out**, geometry 8 (one side of a picture frame) and remainders 11 (odd numbers to even powers). No method stands out as the way in: the trapezoid formula solves the first, and in the second no term stops mattering, although its unit is called that.
- The methods that turned out to work are kept in a list in `tests/contest-methods.test.cjs`, so that nobody offers them as wrong later. Examples:

| Problem | Method that also works | How |
| --- | --- | --- |
| Thinking 22, two stretches of a bus line | Count the opposite | 84 of the 144 pairs of starts share no stop |
| Geometry 10, a diagonal and a slant | Same height | Triangles ABE (18) and ADE (6) share the base AE, so P divides BD in the ratio 3 : 1 |
| Geometry 13, a crossing in a hexagon | Area two ways | Write triangle ABM twice, once cut along BP |
| Geometry 15, a sum of two squares | Right triangles | Drop a perpendicular from P to AB; the sum is at least 50, and equal only at the midpoint |
| Geometry 22, two bounces | Similar triangles, coordinates | The three pieces of the path are equally steep |
| Remainders 9, cubes that leave 1 | Powers repeat | The remainders of the cubes repeat every seven numbers |
| Remainders 19 to 21, towers of powers | Swap for a smaller number | For example 3² is 1 less than 10, so (3²)ⁿ works like (−1)ⁿ |

Some wrong methods are not hopeless, only useless here. In thinking 1 and 3, "count the opposite" leads to a count that is as long as the one it replaces, and the reason says exactly that.

## Studies behind the design, and what they leave open

- **Why every wrong method has a reason.** VanderStoep and Seifert (1994, [doi:10.1207/s15327809jls0301_3](https://doi.org/10.1207/s15327809jls0301_3)) taught principles of probability. Telling learners *when* a principle applies reduced mix-ups only when two principles were alike, and learners did not work out the difference by themselves. It did not raise overall performance. So the wrong methods here are close to the right one where that is possible, and the difference is spelled out. But that study compared two formulas at a time in a laboratory, and had no later test.
- **Why "right" or "wrong" is not enough.** Docktor, Mestre and Ross (2012, [doi:10.1103/physrevstper.8.020102](https://doi.org/10.1103/physrevstper.8.020102)) gave physics students feedback on whether two problems use the same principle. Feedback that connected the problem's features to the principle led to more reasons based on principles; only right or wrong did not. Performance stayed poor, and they measured judging and explaining, not solving. So a better score in these rounds does not prove better solving. That is why the page shows both, side by side.
- **Why the banks are mixed.** Rohrer and colleagues (2020, [doi:10.1037/edu0000367](https://doi.org/10.1037/edu0000367)) found 61% against 38% one month later for mixed practice in 54 classes, but their mixed practice was also spread over time. Rowlandson and Simpson (2025, [doi:10.5951/jresematheduc-2024-0055](https://doi.org/10.5951/jresematheduc-2024-0055)) point this out, and found no difference in two large experiments; their task was to recognise a defined idea, not to choose a method. Brunmair and Richter (2019, [doi:10.1037/bul0000209](https://doi.org/10.1037/bul0000209)) found a smaller effect for mathematics (g = 0.34) than overall (g = 0.42), and a larger one when the kinds look alike. Here geometry and remainders do not look alike at all. Mixing them may be easier, and worth less, than mixing methods inside one bank. That is the weakest point of this design, and the four choices are meant to make up for it: 209 of the 210 wrong methods come from the problem's own bank.
- **Does choosing help solving?** Dufresne and colleagues (1992, [doi:10.1207/s15327809jls0203_3](https://doi.org/10.1207/s15327809jls0203_3)) had physics beginners analyse a problem by its principle first; they judged similarity and solved better afterwards. It is the closest support for this drill, but it is physics, and they worked through a whole analysis, not one choice.

None of these studies looked at contest problems or at people who learn alone on a web page, and none tested a choice among four named methods. Taken together they support the reasons and the feedback better than they support the mixing, and none of them shows that the drill improves contest results. (Read for this note: the abstracts, not the full papers.)

## Saved work

- Choices are saved in the same record as the other contest work, under `methods`, apart from the answers. Each one names the version of the questions and of the problem. A record without this part stays valid, and no saved answer changes.
- Clearing a round removes its choices but keeps which problems were met, and when.
- The questions are published as `contest-methods-1`. A test protects that version, as it does the banks: a change needs a new version.

## Checks

- Thirteen mistakes planted one at a time in a copy are all found: among them an option that also works, a reason under the wrong method, the answer given away in a clue, a changed record that is still read, and a blank counted as a right answer.
- The contest browser suite plays all 70 questions, right and wrong, and checks the summary, the comparison, the exports, the lock during a timed set, starting over, and five page widths, two of them with the shared accessibility checks. One fault was found by eye: on phones the table of a round hid the column with the fitting method. That is corrected, and the suite checks it now.
- `npm test` passes. All 28 browser suites, in both fonts, are still running; their result will be added here.

## Gaps

- No learner and no contest teacher has used the rounds. Whether the wrong methods tempt real learners is unknown. Some of them are easy to rule out, because the tempting ones turned out to work.
- The two readers are AI. The six methods replaced last, and the sentences corrected after the second reader, had no other reader.
- "The method that fits" is our judgment. A learner may find another way in, and the page says: trust your own solution.
- The comparison needs the same problem in both places. After the first one, the second is no longer new: whoever practised a problem has seen its method, and whoever chose its method has seen a clue. The page marks problems met before, but it cannot undo the effect.
