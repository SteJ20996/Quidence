# Slashes and root signs left as written · survey of 2026-12-07

`assets/fractions.js` draws a written fraction such as 2/3 stacked and a square root with a bar over what it covers. This survey counts where the site still shows "/" or "√" as written, sorts each case into a kind and says which kinds are intended. Nothing on the pages was changed.

## How it was counted

- **The pages' text in a browser.** Every page that loads `assets/fractions.js` was opened at 1,280 px and every text node read after the renderer ran, drawings' labels included: 38 pages. In the ten course pages built on the shared course labs, every lab state the phone-graphs suite draws (every combination of a lesson's choices, and each numeric control at both ends) was added to the page with its readout, formula, note, graph and investigation: 1,753 lab parts.
- **The authored text in the data files.** The same files `tests/fractions.test.cjs` reads (question banks, foundations, catalogue, Intuition Lab, the algorithms course, the project files and their JSON), plus each course's `content.js`, the `*-models.js` files, the Coordinate Geometry lessons and the Contest Problem Solving banks. Each string went through the renderer's own `pieces()`; whatever stayed text was sorted.
- **The module bundles** (Math Discovery, Linear Algebra, Calculus, Exponential Growth) build most of their text in code. Their string literals were read with a pattern, which is approximate.
- **Sorting.** A script sorted each slash by the text around it: a path or address, a date, a counter or separator, a unit, words on both sides, or mathematics. Every case sorted as mathematics, and each distinct unit and word pair, was then read by hand.

## What was found

### Roots

- No root sign is left without its bar on the 38 pages, in either the browser or the data.
- The only root signs left as written are on Contest Problem Solving (below).

### One page draws nothing: Contest Problem Solving

`courses/contest-problems/` does not load `assets/fractions.js`, so no fraction or root on it is drawn. No record says this was meant.

| Bank | Problems | Slashes | Of them, fractions the renderer would draw | Root signs | Problems with a fraction or root |
|---|---|---|---|---|---|
| Thinking | 24 | 189 | 186 | 0 | 14 |
| Geometry | 24 | 92 | 92 | 50 | 17 |

That is 31 of the 48 problems. The answer choices are among them: the geometry answers are printed as "2 + √73" and similar, and the trap lines name a wrong choice exactly as it is printed. Because a drawn fraction keeps its written form as hidden text, those words would still match. The other pages without the renderer are the two economics placeholders, Sketch Lab 0.1 and the frozen Linear Algebra beta.

### Fractions in page text that the renderer's rules leave written

The renderer is loaded on these pages, but its rules stop it from drawing these fractions. Data files that mirror each other (`cross-disciplinary/data.json` and `content/cross-disciplinary/projects.cjs`; `courses/probability/data.json` and `content/probability/projects.cjs`) are counted once.

1. **A letter over a letter, outside Intuition Lab.** Without a list of the question's quantity letters, one letter over another is read as a unit (N/m, J/s) and keeps its slash:
   - "I = V/R", "E = kQ/r²" and "V = kQ/r" appear in the physics banks, the Physics 2 lesson copy and the Physics 2 lab's formula line;
   - "X̄ = X/n" in the Probability course;
   - "C/n = 5" in Pre-algebra;
   - "logᵣ(y/A)" and "y/A > 0" in Exponential Growth.

   Intuition Lab solved the same problem with a `quantities` list for each question.
2. **Subscripts written as plain letters or digits.** The renderer cannot tell where the quantity ends:
   - "1/Req = 1/R1 + 1/R2" and "I = V/Req" appear in the foundations, challenge and physics banks and on the Physics 2 lab;
   - "Ii = V/Ri" in Physics 2;
   - "a = Fnet/m" in Physics 1, Introductory Physics and the project bank;
   - "f0 = W/h";
   - "tstop = −v0/a" and "distance = (v0 + 0)tstop/2".

   This is the same problem as the "Subscripts written with an underscore" item in `review/intuition-views-20261206.md`.
3. **A coefficient before a bracket or a bar.** The renderer reads only a single number or letter, or a bracket, as a numerator:
   - "d = 2ab/(a + b + c)", "2ab/c", "2ab/(c − a)" and "k · 2ab/D" appear in a Cross-disciplinary project's solutions, four expressions;
   - "E = k|Q|/r²" and "|emf| = A|ΔB|/Δt" in the foundations;
   - "area(ADE)/area(ABC)" in a challenge.
4. **A word as numerator or denominator:**
   - "6/side" (Integrated Science, twice);
   - "1/spread" (a Quantitative Reasoning note);
   - "(efficiency/100)" (Introductory Physics);
   - "(count/36)²" (a contest solution);
   - "Second/first = 10/4" (Geometry);
   - "cost/items" (Pre-algebra).
5. **A fraction inside a fraction.** The renderer draws only the outer one by design, so the inner keeps its slash. About 20 distinct expressions:
   - mostly the Probability course's Bayes steps, such as "(1/3 × 1)/(1/3 × 1/2 + 1/3 × 1 + 1/3 × 0)" and "1/(1/2 + 1)";
   - "1/(1/3)" and "(3/4)/(5/4)" in Pre-algebra challenges;
   - "(1 − 4/9)/(1 + 4/9)" in Number Theory;
   - "2π/(π/6)" in a project;
   - "C(n, n/2)/2ⁿ" in Intuition Lab's formula.

### Labels inside drawings

The renderer draws page text only, so a slash in an SVG label stays as written.

- **One fraction label:** the Pre-algebra fraction bars write "3/4 of one whole" under the bar; across the lab's states this is 3/4, 0/4, 4/4, 3/8, 0/8 and 4/8. It is the only drawing label on the site that is a fraction, and it is in the lesson that teaches fractions.
- **Units:** 93 visible axis and key labels are units: m/s, km/h, kJ/g, mol/L, kg/m³ and J/kg·K, in Integrated Science, Physics 1, Physics 2 and Think in Motion.
- **Screen-reader descriptions:** the drawings' hidden descriptions contain "x(t) = A cos(2πt/T)" and units. A description is read aloud, and the written form is what a screen reader should get, as with the hidden text of drawn fractions.

### Left as written on purpose

- **Units**, written in data and in readouts, about 500 in each count: m/s, m/s², km/h, kg·m/s, kJ/mol, rad/s, N/C, µmol/kg, J/(mol·K), N·m²/C² and others.
- **Counters and separators:**
  - "0/4 responses" and "0/1 parts saved or skipped" (marked so that the renderer skips them);
  - "1 / 7" and "TASK 01 / 08";
  - section eyebrows such as "01 / FOLLOW AN IDEA" and "QUIDENCE / CALCULUS".
- **Word pairs:** and/or, rank/nullspace, left/right, speed/frequency, power/efficiency, "A Early/B Late" in a game table, and "E/N words" for words made of the letters E and N.
- **Paths and addresses:** source links, file names and the catalogue's routes (234 in the data).

## What the survey cannot see

- The browser saw each page's first state and every course-lab state. The question pages (foundations, checks, diagnostics, projects, Explain, the modules' tasks) were not clicked through; their text was read from the data files instead, which assumes each sentence reaches the page as one text node. A fraction split across elements, such as `1<sup>…</sup>/2`, would be missed there.
- The module bundles were read with a pattern over string literals, so text assembled in code is missed. Their first states in the browser showed only separators and counters.
- The sorting is a heuristic. Every case sorted as mathematics was read by hand. Units and word pairs were checked by their distinct forms rather than one by one.

## Choices this leaves

- **Contest Problem Solving:**
  - load the renderer, and check the answer choices, the trap lines, the timed set and the 320 px layout; or
  - keep the written form and record why.
- **Letters and subscripts (items 1 and 2):**
  - give the physics and probability questions a quantity-letter list, as Intuition Lab does;
  - write subscripts as subscripts. "Req" and "tstop" have no Unicode subscript letters, so this needs a subscript renderer like the root's.
- **Coefficients (item 3):** let the renderer read a number followed by letters ("2ab") and a letter before an absolute value ("k|Q|") as one numerator, with tests that units such as "3km" are unchanged; or reword.
- **Words (item 4):** reword with ÷ or a letter. The algorithms record already chose ÷ for prose computations.
- **Nested fractions (item 5):** draw one level of nesting, which makes Bayes steps tall on phones; or keep the inner slash.
- **The fraction-bar label:** draw that one label stacked by hand in its drawing, or reword it ("3 of 4 equal parts"). One label does not justify a general SVG fraction tool.

## Changed on 2026-12-07: what had to change now

Three kinds were changed now:

- a page where nothing was drawn;
- a sentence where some fractions were drawn stacked and others kept their slash, which reads as a fault;
- the drawing in the lesson that teaches fractions.

A sentence that writes all its fractions with a slash reads correctly as inline notation and was left for later. Which sentences mixed was worked out again on the full strings; the first pass cut long strings at 160 characters and missed two.

- **Contest Problem Solving loads the renderer.**
  - In its 48 problems, the browser suite now counts 380 fractions and roots drawn, across the statements, choices, steps and traps.
  - At 320 and 1,280 px, no drawn piece reaches past its box or the screen.
  - A drawn fraction keeps its written form as hidden text, so screen readers and copying still get "2 + √73".
  - **One exception stays:** "(count/36)²" in problem t02 keeps its slash, because its numerator is a word. Rewording it would change the problem's fingerprint, which the rights review recorded (`review/source-decisions/2026-12-03-contest-problems.json`), so it needs a new review entry first.
- **The renderer reads a number before two or three lowercase letters as one product (2ab, 4nk).**
  - Not when the letters are a unit (3km), an ordinal (2nd, 4ths), a time of day (10am) or a size (12px).
  - Across the 1,252 authored strings with a slash, the change draws exactly 23 more fractions, all in the Cross-disciplinary right-triangle project ("d = 2ab/(a + b + c)", "k · 2ab/D"), where "ab/(a + b + c)" beside them was already drawn.
  - `tests/fractions.test.cjs` covers both sides of the rule.
- **Reworded so that a sentence draws all its fractions or needs none:**
  - **Probability, "The fraction of heads":**
    - Before: "Let X̄ = X/n be the fraction of heads in n fair tosses."
    - After: "Let X̄ be the fraction of heads in n fair tosses: the number of heads X, divided by n."
    - The bound 1/(4nε²) in the same sentence was drawn.
  - **Physics 2 foundation "Resistors in parallel", solution:**
    - Before: "1/Req = 1/6 + 1/3 = 1/2, so Req = 2 Ω."
    - After: "The reciprocals add: 1/6 + 1/3 = 1/2, so Req = 2 Ω."
    - "Req" cannot be read as one quantity until subscripts are drawn.
  - **Geometry lesson check:**
    - Before: "Second/first = 10/4 = 2.5."
    - After: "Each side of the second triangle is 10/4 = 2.5 times the matching side of the first."
  - **Physics project "Can the campus model cart stop in the marked zone?":**
    - Before: "Use a=Fnet/m, tstop=(0−v₀)/a and braking distance=(v₀+0)tstop/2."
    - After: "Use Fnet=ma, tstop=(0−v₀)/a and braking distance=(v₀+0)/2×tstop."
    - The same relations, written so that both fractions are drawn.
- **Pre-algebra fraction bars:** the label above the bar changed from "3/4 of one whole" to "3 of 4 parts shaded". The readout under the picture already draws 3/4 stacked, so the picture now shows the parts and the readout the symbol. A stacked fraction was not drawn inside the picture, for two reasons:
  - the label fitter grows and moves each label as one piece on a phone, and a fraction built from several pieces would come apart;
  - where its bar sits depends on font measurements that differ between Inter and the fallback font.
- **Checks:**
  - Every browser suite CI runs (22) passed with Inter and without it, as did `npm test`, Explain's build check and the static build.
  - The contest browser suite now fails when a problem's work area, read after its steps or answer, has a slash or root sign left as written. t02's one exception is excepted. The check fails when the renderer is taken off the page.
  - The source inventory changed for the four reworded items (`foundation:physics-2:p2-f08`, `lesson:geometry:geometry-3-0`, `probability-project:probability:pr-p10`, `project:physics:ph-p01`) and the files' hashes.

**Still as written:** sentences that write every fraction with a slash (I = V/R, E = kQ/r², 1/Req = 1/R1 + 1/R2, k|Q|/r², 6/side, 1/spread), fractions inside fractions, and subscripts written as plain letters.

## Corrected on 2026-12-08: two rewordings published as new versions

Two of the five rewordings above changed questions that belong to versioned banks, and they were edited in place:

- the Physics 2 foundation p2-f08's solution, in `assets/additional-foundations.js`;
- the physics project ph-p01's prompt, in `assets/physics-bank.js`.

Those files also build the banks' earlier versions: foundations 1 and 2, and projects 4 to 8. So from the merge of this change until the correction, a check or project saved with one of those versions reopened with the new wording instead of the wording it was taken with. `review/foundation-versioning-20261203.md` sets the rule this broke: a published question is never edited in place.

**Correction:**
- Both files hold their published text again.
- The rewordings are published as new versions:
  - foundations 3 (`cluevera-foundations-3`) rewords only the opening of p2-f08's solution;
  - projects 9 (`quidence-projects-9`) changes only ph-p01's relations sentence, and its item version becomes `physics-items-2`.
- New checks and projects get the new wording, as they did since the merge. A record saved with an earlier version shows its published wording again.
- All 28 versions these banks had published before this change are identical to what they were before it, compared version by version with the code before the change.

**A test so that this cannot pass silently again.** `tests/published-banks.test.cjs` holds a hash of every published version of the foundation, further-check, diagnostic and project banks, the current ones included, in `tests/fixtures/published-banks.json`. It fails when a published version changes, and when a new version has no line yet. Run on main before this correction, it names the seven versions that had changed (foundations 1 and 2, projects 4 to 8), besides the two new versions main does not have. The earlier tests compared a version with the next one, both built from the same source files, so an edit in place changed both alike and passed.

The other three rewordings needed no new version:
- the Probability project and the Geometry lesson check are in courses whose records keep only answers and always show the current text;
- the Pre-algebra label is in a drawing.

A record saved during the window with foundations 2 or projects 8 showed the new wording at the time; it now shows the wording that version published. The mathematics is the same in both.


## Changed on 2026-12-08: a factor before an absolute value; a fraction inside a fraction keeps its slash

This takes up two of the choices above: coefficients (item 3) and nested fractions (item 5). The pictures are in `review/fraction-survey-20261207/`.

### A number or one letter before an absolute value is a factor

- `assets/fractions.js` now takes a number, or one letter, written right before an absolute value into the numerator:
  - "E = k|Q|/r²" is drawn as k|Q| over r²;
  - "|emf| = A|ΔB|/Δt" is drawn as A|ΔB| over Δt.
  - Before, a letter or digit right before the bars left the whole expression as written.
- The renderer was run over 1,342 distinct authored strings that have a slash or a root sign. They come from the survey's data files, the banks' earlier versions and both Contest Problem Solving banks. Exactly two drawings change: the Physics 2 foundations p2-f06 and p2-f11 (picture `factor-before-bars.webp`). Only the drawing changes. The text, and so every published bank version, stays the same.
- The authored text has none of the following cases yet. They were decided now so that later text is not drawn wrongly:
  - **A Greek letter before the bars is a factor too.** "Δ|v|/Δt" is drawn as Δ|v| over Δt. Main drew Δ outside the fraction, which reads as Δ times |v|/Δt.
  - **A longer product before the bars stays as written,** as "kQ/r" and "k₁Q/r" already do. Examples:
    - two letters (ab|x|/2);
    - a number and a letter (3k|q|/d);
    - a letter with a mark (k₁|Q|/r, k′|Q|/r, x²|y|/2);
    - a decimal point before the factor (.5|v|/t).
  - For a letter with a mark, main drew the bars alone and left the letter outside (k₁, then |Q| over r). The product is now left whole, as it is without bars.
- `tests/fractions.test.cjs` covers both sides of the rule. The new test fails on main.

**Left as written, in the same question.** p2-f06's next sentence asks "what is Enew/Eold?". It keeps its slash: "new" and "old" are subscripts written as plain letters. The survey's sorting script read "Enew/Eold" as a path, so item 2 missed it. It belongs with the subscripts there. So the question now has k|Q|/r² stacked in one sentence and Enew/Eold slashed in the next. The rule of 2026-12-07 (above) was about one sentence, and these are two.

### A fraction inside a fraction keeps its slash

One level of nesting was built and tried on the nine sentences it would change. These are the Pre-algebra and Probability challenges, a project, the Probability course and Number Theory. For example, "(3/4)/(5/4)" was drawn as 3 over 4 above 5 over 4. It was not kept. The renderer still draws the outer fraction and leaves the inner one with its slash. Measured in a 600 px column with Inter, 16 px text:

| | This change | One level of nesting, tried |
|---|---|---|
| Height of a line of plain text | 26 px | 26 px |
| Height of a drawn fraction | 34 px | 49 px with one part nested, 64 px with both |
| Digits of the inner fraction | 14.1 px, the outer fraction's size | 12.4 px |
| Bars stacked in one fraction | 1 | 2 or 3: the main bar 21–26 px wide, each inner bar 13–18 px |
| The bar against the middle of the "=" beside it | 1.1 px below | the same with both parts nested; with one part, 6.4 px above (1/(1/3)) or 8.6 px below ((3/2)/9) |
| The same paragraphs at 320 px | | each 15 px taller, or 30 px with both parts nested |

So nesting changes three things:
- The main bar is hard to find: it is less than twice as wide as the bars inside it.
- The inner digits fall to about three quarters of the sentence's size.
- When only one part is nested, the main bar no longer lines up with the equals sign beside it. It shifts up or down by half the difference in height between the two parts, because the drawn fraction is centred on the line as one box.

The pictures `nesting-trial-600.webp` and `nesting-trial-320.webp` show this change beside the nesting that was tried.

**Sources, and where they fall short.**
- **AIP Style Manual, 4th edition (1990), section IV.C.3, "Built-up fractions, slashed fractions, and negative exponents"** ([PDF](https://publishing.aip.org/wp-content/uploads/2021/03/AIP_Style_4thed.pdf)):
  - It says that "a built-up fraction within the numerator or denominator of another built-up fraction is ungainly and hard to set".
  - Its examples write the inner fraction with a slash inside a built-up outer one. This is the form kept here.
  - For running text it says "one of the last two forms must invariably be the choice, since built-up fractions will not fit". The last two forms are slashed fractions and negative exponents.
  - Where it falls short:
    - It is a 1990 style guide for print journals. "Hard to set" is a typesetting cost that software does not have.
    - It gives no reading evidence for "ungainly".
    - It would keep running text all slashed. Quidence draws single fractions stacked even inside a sentence. That rests on the site's earlier choice and its own measurements, not on this manual.
    - Its rule "Do not mix built-up and slashed forms unnecessarily within one equation" is not broken here. The manual follows it with "On the other hand" and the nesting case, so it treats a slashed inner fraction as a mix that is needed. The 2026-12-07 rule against mixing is about separate fractions in one sentence, one drawn and one not. That is the unnecessary mix.
- **OpenStax *Prealgebra 2e*, section 4.3** ([online](https://openstax.org/books/prealgebra-2e/pages/4-3-multiply-and-divide-mixed-numbers-and-complex-fractions)), and the first edition's TeX on LibreTexts, section 4.5, Example 7 ([page](https://math.libretexts.org/Bookshelves/PreAlgebra/Prealgebra_1e_(OpenStax)/04%3A_Fractions/4.05%3A_Multiply_and_Divide_Mixed_Numbers_and_Complex_Fractions_(Part_1)), `\dfrac{\dfrac{3}{4}}{\dfrac{5}{8}}`):
  - Both stack a complex fraction at both levels. They define it as "a fraction in which the numerator or the denominator contains a fraction".
  - These are displayed examples, each on its own line at display size, in a lesson whose subject is the complex fraction ("the fraction bar means division"). Our nested fractions sit inside sentences of worked solutions, at the renderer's .88 em.
  - The textbook shows how a lesson that teaches complex fractions should draw them. It does not show how a solution should write one in passing.
- **What was not found:**
  - No style guide that recommends a stacked fraction inside a fraction drawn within running text.
  - No reading study of nested fractions for learners in either direction.
  - The AMS Style Guide (`ams.org/publications/authors/AMS-StyleGuide-Online.pdf`) was not read: the site refused the download. Its section on fractions is the most likely newer source on this, and is still to be checked.
  - The decision rests on the AIP manual and on the measurements above.

**If a lesson ever teaches complex fractions,** its examples should be drawn as a display of their own, in the lesson's own drawing at full size. They should not be drawn by this inline renderer. No course has such a lesson now.

`tests/fractions.test.cjs` adds the four forms of this kind ("(3/4)/(5/4)", "1/(1/3)", "2π/(π/6)" and "(1 − 4/9)/(1 + 4/9)") to the test that keeps the inner slash. A later change to nesting has to change that test, and this section with it.
