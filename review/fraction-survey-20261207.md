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
