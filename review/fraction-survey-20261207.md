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

## Changed on 2026-12-08: quantity names, and subscripts written as plain letters

This takes up the last of the choices above: letters and subscripts (items 1 and 2). The pictures are in `review/fraction-survey-20261207/`.

### What a second reading found

- **Subscripts written as plain letters** (Req, Fnet, tstop, v0, A1, θ1) occur only in physics:
  - 26 published bank questions: 2 in Introductory Physics, 12 in Physics 1 and 12 in Physics 2;
  - 9 physics lessons and the labs they open;
  - the Intuition Lab's circuit question, which writes them with an underscore (I_total, R_eq).
- **A letter over a letter that needs the question's quantities:**
  - in physics: V/R, V/Req, V/Ri, 1/Req, kQ/r, kQ/r², W/h, Fnet/m, v0/a, tstop/2 and Enew/Eold;
  - in Pre-algebra's "Ratios & unit rates": C/n;
  - in the Exponential Growth module's lesson "Exponentials & logarithms": y/A.
- **Probability needs no names.** Its course, its challenge bank, and the probability modules of the foundation and challenge banks in every version have no letter over a letter left as written and no subscript written as plain letters. The last case, X/n in pr-p10, was reworded on 2026-12-07.
- **Corrections to the survey above:**
  - Item 2 missed "f0 = W/h" in the Physics 2 challenge p2-c06. The sorting script read "W/h" as a unit, watts per hour. It also missed "Enew/Eold", as the section above already noted.
  - Item 2 listed only subscripts inside fractions. Most stand outside one: Fb, pg, pgauge, Kmax, Wout, θ1, n1 and others.
  - The note under "Choices this leaves" said that "Req" and "tstop" have no Unicode subscript letters. That holds for Req but not for tstop: ₛ, ₜ, ₒ and ₚ exist. Unicode has no subscript b, d, f, g or q, so Fb, Eold, vf, pg and Req could not be written that way. In any case, Unicode subscripts would change the text of published questions.

### Where the names are given

- **Bank questions:** `assets/quantity-names.js` lists the names of each of the 26 questions, by question id.
  - A published question is never edited in place (`tests/published-banks.test.cjs`). Giving the names in the banks would have meant a new version of 26 questions for a change in drawing alone.
  - The names change only how a page draws the text. They never change the text, the answers or a saved record, so they sit beside the banks and apply to every published version of a question.
  - `assets/foundation-app.js` puts a question's names on the question and on its line of the report. The three pages that show bank questions (foundations, diagnostics, projects) load the table before the app.
- **Lessons:** a `quantities` field, as the Intuition Lab's questions already had. It is given on the 9 physics lessons, on Pre-algebra's "Ratios & unit rates" (C n) and on "Exponentials & logarithms" (y A).
  - `assets/course-app.js` puts the open lesson's names on the page while the lesson is shown. In the overview and the summary, each lesson's row carries its own names.
- **Intuition Lab:** the circuit question adds I_total and R_eq to its V R N.

### What the renderer does with a name

- **A name of more than one character is a quantity with a subscript:** its first letter, then the rest as the subscript. Req is R with eq, v0 is v with 0, and R_eq is R with eq, its underscore kept as hidden text.
  - It is drawn only as a whole word, not inside a longer one (R1x, xR1, R12, Req2). "R1²", "(R1)" and "R1." are drawn.
  - A number before it is a factor (0.2ωf). Names written side by side are a product, and each is drawn (A1v1 = A2v2).
  - In the page's text the letters stay text, so copying, search and screen readers get "Req". The subscript is set at 0.72 of the text size and 0.3 em lower, with no line height of its own, so it never makes a line taller.
  - Inside a drawn fraction it counts as one quantity (V/Req) and is drawn like the fraction's other parts. The fraction's written form stays as hidden text, as before.
- **A single letter is named only where it stands over another letter in a fraction.**
  - One named letter over another is drawn as a fraction (V/R). Two or three named letters side by side are a product (kQ/r²).
  - Any other letter over a letter is read as a unit and keeps its slash (N/C, m/s, N·m²/C²). A list must therefore never name both letters of a unit written in the same question. The tests below check this.
- **Drawings:** the renderer leaves the text of SVG drawings as written. The one drawing label that wrote a subscript as plain letters, "Kmax" in the photon lab, now draws its subscript itself.

### What changes

The renderer was run over every string a reader sees: every published version of the four banks, every course lesson, the physics labs' text and the Intuition Lab. That is 9,435 distinct strings. Each was drawn twice, by main's renderer with main's names and by this change's with the new ones.

- **93 strings are drawn differently, and each was read:**
  - 75 only gain subscripts, 5 only gain fractions, and 13 gain both;
  - they are in 26 bank questions, 11 lessons, the text of 6 labs and the Intuition Lab's circuit question.
- **15 fractions that main left with a slash are now drawn:**
  - 1/Req, 1/R1, 1/R2, V/Req, V/R and V/Ri;
  - kQ/r and kQ/r²;
  - W/h, Fnet/m, v0/a and tstop/2;
  - Enew/Eold, C/n and y/A.
  - No fraction that main drew is left written. The test's list also holds R/N, which the circuit question already drew with its earlier names.
- **What stays the same:**
  - The text: in the browser, each drawn sentence's text equals the written one.
  - Units, and spaced numeric slashes such as "0.04 × 1.5 / 0.02", are drawn as before.
- **Height, in a 600 px column with Inter at 16 px:**
  - Subscripts alone change no paragraph's height: p1-f15 stays 51 px and p1-c04 60 px.
  - A line that gains a drawn fraction grows by 8–9 px, as with any drawn fraction (one line: 26 → 34 px).
  - At 320 px some paragraphs get shorter, because a subscript or a stacked fraction is narrower than its written form: p1-f15 goes from 128 to 102 px, and p2-f08 from 102 to 85 px.
- **p2-f06 no longer mixes.** The section above left it with k|Q|/r² stacked in one sentence and Enew/Eold slashed in the next. Both are drawn now.

### Text that a learner or a reviewer typed

The renderer never draws inside a learner's own words: it leaves `.student-work`, `.f-quote` and `.f-answer-text` alone. Once a page names its quantities, though, it would draw Req and V/Req in any other text on that page. So every place the question pages, the course lessons and the reports page show typed text was read. Nine elements had no mark:

- **The question pages** (Foundations, Diagnostics, Projects):
  - the entry quoted in "Check your number format";
  - in the report: each attempt's explanation, the note in "Your saved check", and the note of an explanation review and of a part review.
- **The reports page:** the note of an explanation review and of a part review.
- **Course lessons:** a saved step prediction, in its step and in the lesson's feedback.

All nine were already drawn before this change wherever they held a numeric slash. The number-format notice showed the entry "2,4/3" as "2," followed by a stacked 4 over 3, though the notice is there to show the entry exactly. ([picture](fraction-survey-20261207/typed-entry.webp)) The names would have added Req and V/Req on the physics questions. Step predictions exist only in Integrated Science, which names no quantities, so for them the names change nothing.

**What changes:**
- A learner's own text gets the `student-work` class, the site's existing mark: explanations in the course feedback and typed answers in the course session reviews already carry it.
- A reviewer's note gets `data-no-frac` instead, because it is not the learner's work.
- Both marks are already on the renderer's list of elements it never draws. Neither changes how anything looks: `student-work` has styles only inside a report's learning focus and on the Algorithms page.

**Checks:**
- `tests/as-written.cjs` finds every place a saved text appears in a page's markup. Each one must sit directly in an element that the renderer leaves alone, or in a form field.
- It is used in three tests:
  - `tests/foundations-flow.test.cjs`, on Physics 2: the number as typed, the explanation in the report and in its attempt, the self-check note and the explanation review note, and the explanation and note again in the saved report;
  - `tests/projects.test.cjs`: a part review note in the report and in the saved report;
  - `tests/integrated-science.test.cjs`: a step prediction in its step and in the feedback.
- Each failed before the change, at an unmarked element.
- The activity browser suite types "2,4/3" into p2-f08, whose page carries the names. It checks that the notice shows the entry as typed, with no fraction drawn.
- **Not covered:** other pages that load the renderer and show typed text, such as Account, Records and Explain, were not searched in this round.

### Checks

- **`tests/fractions.test.cjs`**, two new tests:
  - names with a written subscript: whole words, a number as a factor, and names side by side;
  - named letters as a product in a fraction, beside units that keep their slash.
- **`tests/quantity-names.test.cjs`**, new:
  - every question in the table exists;
  - every name is used where it is listed: a longer name is drawn somewhere, and a single letter is needed for some fraction;
  - across every named question in every version, every named lesson, lab and Intuition Lab question, the names draw exactly the 16 reviewed fractions, so a new one has to be read and added on purpose;
  - units keep their slash;
  - the three question pages load the table before the app.
- **`tests/intuition.test.cjs`** accepts a name with a subscript and checks that the question writes it.
- **The source inventory** (`review/source-ledger.json`) is rebuilt. The hashes of the six changed content files change, and so does one fingerprint: the Intuition Lab circuit question's, because its quantities are part of its definition. Its text is unchanged. No bank question's fingerprint changes.
- **The activity browser suite** opens p2-f08 and the Physics 2 circuits lesson at 1,440 and 320 px. It checks that:
  - the text is unchanged;
  - the four fractions and five subscripts are drawn;
  - a subscript is about 0.72 of the size, sits lower and has no line height;
  - nothing reaches past the screen.
  Its first check fails when the table is not loaded, because the question then carries no names.
- **All 22 browser suites that CI runs** passed with Inter and with CI's fallback font, before the typed-text fix and again after it.

### Sources, and where they fall short

- **AIP Style Manual, 4th edition (1990)** ([PDF](https://publishing.aip.org/wp-content/uploads/2021/03/AIP_Style_4thed.pdf)):
  - "Symbols and units" (p. 16): "Symbols for physical quantities are printed in italics, while symbols for units are printed in roman type."
  - "Roman versus italic type" (p. 20): Latin letters used as mathematical symbols are set in italic, and "most multiletter abbreviations" in roman. Its example sets words in subscripts in roman ("The values of s_max and s_min both increase with …").
  - "Subscripts and superscripts" (p. 22): they are "normally set flush against the symbol".
  - Appendix D, "Standard abbreviations", gives max and min, and "tot" for total in a subscript.
  - **How this change compares:**
    - The subscripts are words or digits, drawn upright and flush, as the manual sets them.
    - The quantity letters are upright too, where the manual sets them in italic. The site draws all mathematics upright, its fractions included, and italic letters in one place only would mix two styles. Italic quantity letters across the site would first need the quantities named everywhere, which these lists begin.
    - "Itotal" spells out what the manual shortens to "tot". The text of published questions stays as written.
  - **Where it falls short:**
    - It is a 1990 guide for typesetting print journals.
    - It does not consider text on a screen, learners, copying or screen readers.
    - For the rules on symbols it refers to the ISO standards handbook (1982) and the IUPAP document SUNAMCO 87-1 (1987). Neither, nor their successors, was read here.
- **What was not found:** a study of how learners read a subscript written as plain letters ("Req") against a drawn one. The change rests on the typesetting convention the AIP manual describes, not on evidence about reading.

### Still as written

- **A word as numerator or denominator** (item 4): "6/side", "1/spread", "(efficiency/100)" and "cost/items".
- **"(count/36)²" in the contest problem t02.** Rewording it needs a new rights-review entry first (the section of 2026-12-07 above).
- **A fraction inside a fraction** keeps its inner slash, as decided in the section above.

## Changed on 2026-12-08: contest problem t02 published as contest-thinking-4

"(count/36)²" in problem t02 was the last exception on the contest page. The owner approved three things: the new sentence, the new rights-review entry, and how the test treats the entries of the other problems.

- **The sentence.** The third step of t02 said "Both players get total s with chance (count/36)²." It now says "If total s comes up c times, both players get it with chance (c/36)²." The fraction is drawn. The statement, choices, answer, hint, trap and takeaway are unchanged.
- **A new bank version.** Saved contest work reopens with the version it was made with, so the change is published as `contest-thinking-4`.
  - `contest-thinking-3` stays in the bank's `history`. Its problem 2 is kept whole, as published.
  - Its other 23 problems and its timed sets are shared with version 4.
  - A practice attempt or timed set saved with version 3 reopens with the old sentence. New work uses version 4.
  - The statement and choices did not change, so version 3 practice still counts as met before a version 4 set.
- **The rights-review entry.** The entry for reviewed problem t03, now t02, in `review/source-decisions/2026-12-03-contest-problems.json`, names version 4 and the new fingerprint. It says what changed and why none of W1–W4 is affected. The outcome is still "kept". No human decision had been recorded on the old fingerprint, so none is undone.
- **The other 23 entries keep `contest-thinking-3`.** They were written for that version.
  - `tests/contest-problems.test.cjs` used to require each entry to name the current version. It now accepts an earlier version only if that version holds exactly the same problem.
  - The fingerprint must still match the problem as it is now, so a change of one character still fails.
- **Checks.**
  - The contest bank now has lines in `tests/published-banks.test.cjs`: `contest-thinking-3`, `contest-thinking-4` and `contest-geometry-1`. The hash of version 3 is the same as on main before this change.
  - The browser suite's check for fractions and roots left as written has no exception any more.
  - A new unit test opens work saved with version 3.

**What this leaves.** A version 3 timed-set report still shows "(count/36)²" with its slash. That is the wording that version published, and it is kept on purpose.


## Changed on 2026-12-15: a word as numerator or denominator is reworded

This takes up item 4. The renderer draws a fraction only when each side is a number, one letter or a bracket, so a word over a word, or a number over a word, kept its slash. A renderer rule for words would not be safe: most slashes between two words are not divisions ("and/or", "power/efficiency settings"), and a rule that drew "cost/items" would draw those too. So the places were reworded, as the choices above recommend.

### The four sentences

None of them is a question. All are lesson or lab text, which no saved work keeps, so no new version is needed.

- **Integrated Science**, lesson 1 ("Why are cells so small?"), step 2: "for a cube it is 6/side" now reads "for a cube it is 6 ÷ side". The same step writes the other two quantities as side³ and 6 × side², so the ÷ matches their ×.
- **Introductory Physics**, lesson "Same energy. Different delivery rate.", the hint of the last step: "(efficiency/100) × power × time" now reads "(efficiency ÷ 100) × power × time".
- **Pre-algebra**, lesson "Ratios & unit rates", step 2: "Check cost/items in two rows." now reads "Check cost ÷ items in two rows."
- **Quantitative Reasoning**, lesson 1's lab note: "anywhere between 1/spread and spread times" now gives the number the learner set, in the lesson's own words: "anywhere from 2 times too small to 2 times too big on a logarithmic scale". The lesson's first step already says "off by up to 2 times, too big or too small", and its control says "off by up to this many times, either way". The note follows the control from 1.5 to 5.

### Why ÷, and not a letter

- A letter would need the page to name it first, as Intuition Lab and the physics questions do, and "s" for side reads as seconds.
- The site already writes computations in prose with ÷: the algorithms record (`review/algorithms-checks-20261110.md`) chose "(low + high) ÷ 2, rounded down" over a stacked fraction, and Quantitative Reasoning writes "72 ÷ rate" and "log(spread) × √(n ÷ 3)".

### Sources, and where they fall short

- **ISO 80000-2,** as the Wikipedia article ["Division sign"](https://en.wikipedia.org/wiki/Division_sign) reports it, citing BS ISO 80000-2, section 9 "Operations", item 2-9.6: the standard "recommends only the solidus / or "fraction bar" for division, or the "colon" : for ratios", and says the ÷ sign "should not be used" for division. The standard itself was not read, and the article gives no edition.
  - So the solidus these sentences had is what the standard recommends, and this change goes against its advice. The reason is the site's own: a slash in mathematics on Quidence is drawn as a stacked fraction, so a slash left as written reads as a fraction the page failed to draw, while ÷ between words is already how the site writes a computation in prose.
  - The same article says the sign is "used in Anglophone countries" for division and that "this usage is not universal": in Scandinavian countries it has been used as a negation sign. Quidence is published in English only, and the Common Core mathematics standards, which California uses, write division with ÷ from grade 3 (3.OA.2: "interpret 56 ÷ 8 as the number of objects in each share").
- **Not found:** a study of how learners read a word divided by a word, written with ÷, with a slash or stacked. The change rests on the site's own convention and on school usage, not on evidence about reading.

### Kept as written

- **The first wording of Integrated Science question l1-q1.** Its explanation says "For a cube the ratio is 6/side". The question was revised on 2026-11-25, and the wording asked now has no fraction of words. The first wording is kept: a learner who answered it sees it again with the answer, and `tests/integrated-science.test.cjs` holds a hash of it. Its source in the lesson's question list keeps the same text, so that the list still matches what was published.
- **A code comment** in `assets/quant-models.js` that defines the error as "a random multiplier between 1/spread and spread". It is not shown.

### Found now: three more in published questions

Item 4 above lists six places. Reading again the 30 distinct word pairs that the survey's scan finds on main, 62 slashes, three more are divisions. The hand reading of 2026-12-07 missed them among the word pairs that are not divisions.

- **Foundation ae-f09** (Statistics foundations, offered now): "Find z = (score − mean)/standard deviation." Its solution draws "(20 − 14)/3" stacked.
- **Diagnostic ph-c01** (the Introductory physics check): "Use average velocity = displacement/time and average speed = distance/time." The homepage no longer lists Introductory Physics, but its page still links to the check.

They are in versioned banks, so a rewording would be a new version of each bank: foundations 4 (`cluevera-foundations-4`) and diagnostic bank 18 (`quidence-challenges-18`). Item 3 has a similar case that no section above decides: diagnostic ge-c01 asks for "area(ADE)/area(ABC)", and a name before a bracket is not one of the sides the renderer reads. Its preliminary source decision (`review/source-decisions/2026-10-07-structured-preliminary.json`) asks for a recheck if its fingerprint changes. None of the three was changed here; the next section publishes them.

All other word pairs are pairs or labels, such as "and/or" and "power/efficiency settings"; units, such as "N/C" and "metres/second"; or quantity names the physics pages draw, such as "V/Req".

### Checks

- The survey's scan of authored text, run on main and after the change: the three sentences are gone from it, and nothing is added. Four rows go, because the scan reads the Integrated Science sentence twice: in `assets/science-content.js`, and in the course that `courses/integrated-science/content.js` builds from it. The Quantitative Reasoning note is built when the lab runs, so this scan does not see it.
- The Quantitative Reasoning note at spread 1.5, 2, 2.5 and 5.
- The source inventory changes only in the hashes of the four files. No question's fingerprint changes.
- `npm test`; Explain's build check; the probability data check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.

## Published on 2026-12-15: ae-f09, ph-c01 and ge-c01 in new bank versions

The owner approved new versions for the three questions found above, and asked for ge-c01's preliminary source decision to be rechecked first.

- **The sentences.**
  - Foundation ae-f09 (Statistics): "Find z = (score − mean)/standard deviation." is now "Find z = (score − mean) ÷ standard deviation." Its solution still draws "(20 − 14)/3" stacked.
  - Diagnostic ph-c01 (the Introductory physics check): "Use average velocity = displacement/time and average speed = distance/time." is now "Use average velocity = displacement ÷ time and average speed = distance ÷ time."
  - Diagnostic ge-c01 (Geometry): "give area(ADE)/area(ABC)" is now "give area(ADE) ÷ area(ABC)".
  - Nothing else in the three questions changed: the fields and their labels, the answers, the solutions, the table and the figures are as published.
- **New bank versions.** A saved check reopens with the version it was taken with.
  - Foundations 4 (`cluevera-foundations-4`) differs from version 3 only in ae-f09's prompt. Version 3 stays in the bank's `HISTORY`.
  - Diagnostic bank 18 (`quidence-challenges-18`) differs from bank 17 only in the two prompts and the two problem versions. ph-c01 becomes `physics-items-2`, as project ph-p01 did in projects 9. ge-c01 becomes `quidence-challenges-18`, the way bank 3 named it when it changed its figure.
  - Bank 17 moved unchanged to `assets/challenge-bank-v17.js`, as bank 16 did before it, and the check page loads it before bank 18.
  - A check saved with foundations 3 or bank 17 reopens with the old wording, and its answers and explanations are not rewritten. New checks use the new versions.
- **Answer labels keep their slash.** ge-c01's answer box is labelled "Area ratio ADE / ABC", and ge-c03's "Removed volume / original volume". This survey left labels as written, and this change does the same.
- **ge-c01's source decision, rechecked.**
  - Its entry in `review/source-decisions/2026-10-07-structured-preliminary.json` asks for a recheck if the fingerprint changes. Until this change, the source inventory still had the fingerprint the entry was written for.
  - The entry keeps that fingerprint and now has a `current` block: the new version and fingerprint, what changed, and an AI-assisted recheck.
  - The recheck compared the bank 17 and bank 18 definitions field by field: only the prompt's division sign and the problem version differ. The change adds no wording or material from any source, and neither figure changed, so the entry still applies. Its source comparison was never completed, and still is not. The item stays not cleared, and a human reviewer's next step is the same, for the new fingerprint.
  - The recheck found one more entry that no longer matches its item: project st-p02, written for `quidence-projects-3`. `quidence-projects-4` renamed a stratum from "Main" to "Longshore" in its table and solution. That entry is not rechecked here.
- **A side effect.** The note "This earlier saved check keeps its original questions." now appears on the questions of every check saved with foundations 3, on every subject, and of every diagnostic saved with bank 17, in every module, although only three questions changed. Foundations 2 and 3 did the same; `review/foundation-versioning-20261203.md` lists it among its gaps.

### Checks

- `tests/published-banks.test.cjs` has lines for foundations 4 and bank 18. The hashes of foundations 3 and bank 17 are the same as on main before this change.
- New unit tests:
  - Foundations 4 differs from version 3 only in ae-f09's prompt, and only in its division sign. A version 3 check reopens with the old prompt and its own answers.
  - Bank 18 differs from bank 17 only in the division signs of two prompts and in two problem versions. A bank 17 physics check reopens with the old prompt and its own answers. The check page loads bank 17 before bank 18.
- The tests that compare older diagnostic banks with the current one now skip only the three problems that later banks reworded, qr-c04, ph-c01 and ge-c01, each of which has its own test. They used to skip the whole Quantitative Reasoning module.
- The source inventory: the fingerprints of ae-f09, ph-c01 and ge-c01 change, and no other. The 270 foundation and 100 diagnostic entries name the new versions, the file hashes change, and every diagnostic entry lists `assets/challenge-bank-v17.js` among its files.
- `npm test`; Explain's build check; the probability data check; the static build; all 22 browser suites CI runs, with Inter and with CI's fallback font.

**What this leaves.** A report saved with foundations 3 or bank 17 still shows the slash. That is the wording those versions published.
