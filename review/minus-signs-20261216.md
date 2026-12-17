# Minus signs: numbers the pages draw take a true minus (−)

2026-12-16. The second spot-check (`spot-check-20261126.md`) listed one content point about signs: "Hyphens are used for minus signs in the Pre-Algebra signed-number readouts." The owner asked for a survey of the whole site first. It found the same fault on 16 pages. On 2026-12-16 the owner approved the fix:

- every number a page draws or computes for a reader takes "−";
- three formulas are rewritten the way a book writes them;
- guard tests are added;
- question banks, learner work, answer keys, code listings and answer parsing stay as they are.

## The fault

The course text writes a minus sign as "−" (U+2212 MINUS SIGN). JavaScript turns a number into text with "-" (U+002D HYPHEN-MINUS). So every figure, readout, slider value, tick and label built straight from a number showed "-3", often beside a sentence that writes "−3".

In both of the site's fonts the minus sign is drawn to match "+" and the hyphen is not. Measured in Chromium at 100 px:

| | Minus sign "−" | Hyphen "-" |
|---|---|---|
| Inter: width | 66 px, the same as "+" | 46 px |
| Inter: height of the bar | centred on the "+" crossbar | 3 px above it |
| CI's fallback font: width | 84 px, the same as "+" | 36 px |
| CI's fallback font: height of the bar | centred on the "+" crossbar | 4 px below it |

So "-3 + 2" sets a short dash, off the line of the "+", where "−3 + 2" sets two matching signs.

**The root cause is one habit in many places.** Each drawing file turned a number into text for the reader with `toFixed`, `String` or `toLocaleString`, and those write "-". One file had the opposite fault: its display formatter already wrote "−", but it also wrote path data, which needs plain numbers (see the fox lab below).

## How it was found

The survey read 43 pages in a browser, in their opening state and after driving their controls, and scanned the source files.

- Each hyphen-like character was sorted by the text around it: a sign before a number or a letter, a minus between two terms, an exponent, a range, a date, a word, an identifier, a dash in prose.
- The question text in the banks already used "−".
- The survey reported 16 pages whose drawings or readouts wrote "-".

## What changed

Each drawing file now has a formatter for numbers shown to a reader, which writes "−". Coordinates and path data keep the plain numbers, as SVG reads them. Where a formatter only ever produced text for the reader, it was changed in place.

| File | Shown with "−" |
|---|---|
| `assets/course-models.js` | `num()` and `terms()`: ticks, readouts and rules in every course lab |
| `assets/course-graphs.js` | dot plots and plots with their ticks, the unit circle's readouts and description, Pre-calculus's function and vertex formulas |
| `assets/physics-models.js`, `assets/physics-foundation-models.js` | positions, velocities, forces, magnification and image heights, and powers of ten such as "−1.20 × 10⁻⁶" |
| `assets/quant-models.js`, `assets/science-models.js` | readouts; the fox close-up's path data now uses plain numbers (below) |
| `assets/foundation-graphs.js` | ticks, number lines, point labels, matrices (cells and the description screen readers read), tables, payoffs |
| `intuition/lab.js` | slider values, readouts and figure text |
| `modules/ad01/dist/graphs.js`, `app.js`, `think/app.js` | Calculus graphs, slider outputs, limit and integral descriptions, Think in Motion's readouts, sample list and ticks |
| `modules/aa01/dist/app.js`, `integrated.js` | number lines, coordinate and inequality ticks, their labels and descriptions, the preview table |
| `modules/ab01/dist/app.js`, `matrix.js`, `matrix-methods.js` | vector plane ticks, matrix ticks, matrix cells and descriptions, worked products |
| `scripts/build-course-illustrations.cjs`, `scripts/build-advanced-hub-covers.cjs` | the Pre-Algebra, Algebra II and Linear Algebra covers, rebuilt |

Stored values are numbers, as before. A slider's saved setting, `data-value` and anything a learner types keep their own form.

## Three formulas, written as a book writes them

A sign written into a formula made three formulas read badly once the sign was a real minus.

1. **Algebra I legend.** "y = 2x + -3" is now "y = 2x − 3". `terms()` writes a rule with no "+ −", no "1x" and no zero term: "y = −x + 1", "y = 3".
2. **Physics position legend.** "x = 4 + (-3)t" is now "x = 4 − 3t", and "x = 8 + t" when the velocity is 1.
3. **Pre-calculus's vertex form** (af01). The lab shows the values substituted as set, then the simplest form: "y = −2(x − (−3))² + 0 = −2(x + 3)²".
   - The substituted form keeps the link to the sliders: h is −3, and the formula shows it.
   - When nothing simplifies, one form is shown: "y = 2(x − 1.5)² + 2.5".
   - The figure's title shows only the simplest form, "f(x) = −2(x + 3)²". The square-root and reciprocal labs follow the same rule: "f(x) = √(x − (−3)) = √(x + 3)".

Two kinds of brackets stay, as the lessons write them:

- Pre-Algebra's signed addition: "−3 + (−6) = −9";
- the matrix guide's worked products: "(1) × (2) + (−1) × (1) = 1".

## What did not change

- **Question banks.** Their text already used "−", so no new bank version was needed. Figures and matrices are drawn from the stored numbers, so a published question's definition and fingerprint are unchanged.
- **Learner work.** Answers, drafts and recordings keep what the learner typed, "-3" included (`AGENTS.md`: preserve original evidence).
- **Answer keys.** Number Theory's "-3" and "-5" (`courses/number-theory/data.json`) and the projects' formula answers "30x-2x^2" and "2+3t-2t^2" are compared with what learners type. They stay as stored; the project ones are also in published bank versions.
- **Code.** The Algorithms listings keep "-": `return -1` is Python and Java, not prose.
- **Answer parsing** is unchanged.

## What the guards found that the survey missed

The guards find their pages through the drawing code those pages load, not through a list. They found the same fault in three places the survey had not reported:

1. **Question figures.** Foundations, Diagnostics and Projects draw a question's figure, matrix and table with `assets/foundation-graphs.js`. The saved-report viewer redraws them from the definitions a report keeps.
   - The survey opened these pages but did not start a session, so no question figure appeared.
   - 19 questions were affected: 16 Foundations questions and 3 Diagnostics questions (`ca-c04`, `la-c02`, `p1-c01`).
   - Some of these were heard, not seen: a matrix was described to screen readers as "Matrix rows: 1, 2, -1; 2, 4, -2; …".
   - A game's payoffs read "(1, -1)".
2. **Homepage covers.** The Pre-Algebra cover's number line had ticks from −4 to −1, and the Algebra II cover a root at −1, all written with "-". The Linear Algebra cover's description wrote "(1,-1)".
   - The homepage shows them as images, so their text was never in the page text the survey read.
3. **A broken line in the fox lab** (Integrated Science, lesson 8). This was not about signs and is older than this work.
   - Since `7b3f3b8` (2026-11-25), the close-up's lines were written with the display formatter. That formatter adds thousands commas and, already then, a true minus, so a point above the panel came out as "−2,720". SVG cannot read that, so it drops the whole line.
   - Over all 1,716 settings of the lab, 1,036 had at least one such line in the close-up. In 519 of them, part of the dropped line lay inside the panel and should have been seen.
   - The line now uses plain numbers. All 1,716 settings draw their lines, and the guard fails on a true minus in any coordinate or path.

## The guards

**`tests/minus-signs.test.cjs`** runs with `npm test`, through `scripts/test-new-subjects.cjs`. Its tests:

1. **Course labs.** Pages are found by what they load (`assets/course-graphs.js`): 12 pages, 82 lessons.
   - A lesson with at most 400 combinations of its controls is drawn in every combination (58 lessons).
   - The other 24 lessons are drawn at:
     - their defaults;
     - each control across its range;
     - every corner;
     - 40 random settings, the same each run.
   - 8,638 states in all. The test reads the graph, readout, formula, note and question figures.
2. **The graphics audit's figures**, as SVG.
3. **Question figures, matrices and tables.** Banks are found through the four pages that load `foundation-graphs.js`, so an older bank version that a saved session still names is drawn too.
   - 63 distinct definitions are drawn at 320 and 520 px, with reference figures: 128 drawings.
   - The full markup is read, so matrices, tables and their descriptions count.
4. **Text written by hand:** lessons, questions and page text. Added after the fix merged; see "Text written by hand" below.
5. **Unit checks** for the formatter and the text reader.
6. **Unit checks** for the text rule, the page reader and the script reader of test 4.
7. **The three formula rules** above.

Tests 1 to 3 also fail if a true minus appears in a geometry attribute (`d`, `points`, `x`, `y` and the like), which would break the drawing.

**`scripts/test-minus-signs-browser.cjs`** is `npm run test:minus:browser`, in CI's Intuition Lab job. It finds its pages by the drawing scripts they load: the Intuition Lab and six module pages. It drives them and reads what a reader sees or hears:

- text, SVG text, aria-labels, aria-valuetext, titles and alternative text;
- 653 states, with every Intuition question taken through its prediction, every slider value, the check and the revisit;
- 1,267 Calculus graphs drawn directly;
- Visual Algebra's previews with negative inputs;
- every matrix preset.

Code listings and learner input are not read.

## Results: the guards on the site before and after

The finished guards were run on `8473ad8`, the site before this work, then on the fixed site. A "place" is one distinct pair of where (page and state, or figure) and the text around the hyphen. The same wrong tick shown in many states counts once per state, so the counts show how far the fault reached, not how many labels were wrong.

| Guard | Before (`8473ad8`) | After |
|---|---|---|
| Course labs | 2,427 places on 9 of the 12 pages | 0 |
| Graphics audit (SVG) | 746 | 0 |
| Question figures, matrices, tables | 70 in 19 questions | 0 |
| Browser | 2,604 on 6 pages | 0 |

**Course labs before the fix:**

| Page | Places |
|---|---|
| Integrated Science | 745 |
| Pre-calculus (af01) | 583 |
| Pre-Algebra | 425 |
| Physics 1 | 178 |
| Physics 2 | 172 |
| Introductory Physics | 151 |
| Algebra I | 92 |
| Quantitative Reasoning | 78 |
| Algebra II | 3 |

**Browser pages before the fix:**

| Page | Places |
|---|---|
| Matrices and Transformations | 1,600 |
| Calculus | 801 |
| Intuition Lab (7 questions) | 129 |
| Think in Motion | 42 |
| Visual Algebra | 26 |
| Vectors | 6 |

**Single-file controls.** With only Intuition's old formatter put back, the browser guard reports 129 places. With only the old `foundation-graphs.js`, the question-figure test reports 70.

## Text written by hand

Added on 2026-12-16, after the fix merged. The guards above read what drawing code produces, so a "-3" typed into a lesson sentence or a new question would not have failed them. Test 4 of `tests/minus-signs.test.cjs` reads that text. It changed no content: the site has no such place.

**What it reads.** Its scope is the static release's own file list (`files()` in `scripts/build-static-release.cjs`), so a page, bank or script is read once it is published.

- **Pages:** every published page's text, its aria-label, aria-description, aria-valuetext, alt and title attributes, and the descriptions a search engine or a shared link shows. 39 pages.
- **Data:** every string in the data the pages load. This covers the four course `data.json` files, every published script that exports its data (`module.exports`) and the ES modules that export. 131 files and 143,412 strings, the banks' older versions included.
- **Sentences in code:** the string literals in every published script that were not already read as data and that read as a sentence, with two words of three letters or more side by side. A template's `${…}` is marked as a value. 5,972 sentences in 166 scripts.

**The rule** is `hyphenMinuses()` in `scripts/minus-signs.cjs`. It finds a hyphen written for a minus:

- as a sign, before a number, a one-letter name, a bracket, a root or a template's value: −3, −x, −(a + b), 10^−3, "to -${n}";
- between two terms, spaced (x − 2, 5 − 3) or not (3x−2, (x + 1)−2, x²−1).

It leaves alone a hyphen in a word, a name or an id (x-axis, t-test, QP-50, aa-f11), in a date or a range of numbers (2026-12-16, 1-5), and a dash between words.

**What it leaves out, and why:**

- **In pages:** code, keyboard input, sample output and text areas. A text area holds the learner's own text.
- **Ids, stored values and answer keys:** an id (`id`) is never shown. Stored values and answer keys (`value`, `answer`, `accepted`, `correct`, and the value of an option written as [value, label]) are compared with what a learner enters, so they keep its form, like the learner's own input. A report that lists a learner's selections shows each option's label instead, and labels are read.
- **The Algorithms listings,** kept under `code`. The notes on them are read; since 2026-12-17 they mark the code they quote, which the guide sets in the code font and which keeps "-" ("MATLAB sets `idx = -1` first"). The test reads each note without its marked code. See `algorithms-guide-code-20261217.md`.

**Checked with planted faults.** Eight faults were put into a scratch copy of the site. The test listed those eight and nothing else; the bank question was listed twice, once under each of the two published files that export it:

- a sentence on a page;
- a course `data.json` prompt;
- a bank question;
- an option label;
- an ES module's lesson goal;
- a string inside a function of a data module;
- a sentence in a page's code;
- a hyphen before a template's value.

A `<code>` span and a changed answer key in the same copy were not reported.

The script reader (`literals()`) throws, naming the file and the line, when a string or a regular expression runs into a line break. That would mean it had lost its place in the code, and it stops rather than read code as text.

## Gaps

- **Screen readers were not tested.** Whether a reader says "minus" for "−", and "dash" or nothing for "-", depends on the reader and its punctuation setting. The matrix descriptions now use "−"; how they sound was not measured.
- **Sampling.** 24 course-lab lessons are sampled, not drawn in every combination. The browser guard sweeps each control and every preset, not every combination of controls.
- **Strings in code that are not sentences.** Data files are read string by string, so their short labels count. In a script's code, a string is read only when it reads as a sentence. Code's own strings (paths, styles, class names, stored values) look like a short label such as "−1.5" handed to a drawing function, and the reader cannot tell them apart. The drawing and browser guards read such labels where they are drawn.
- **Other forms.** A two-letter name before a spaced minus ("Δx - 1") and an en dash written for a minus are not reported.
- **What a learner typed** is shown as typed, so a report can still show "-3" in an answer. This is on purpose.
- **Width.** "−" is wider than "-": by 0.2 em in Inter and 0.48 em in CI's fallback font. Label placement was rechecked with the browser suites, in both fonts (see `CURRENT_STATUS.md`).
