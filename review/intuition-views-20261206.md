# Intuition Lab: the three views, square roots with a bar, and a review of the lab page · 2026-12-06

The repository owner shared a frame from a children's cartoon: a flat card in the corner of a room, its three "projections" on the two walls and the floor marked with areas 3, 2 and 6, and the question "how big is the card itself?". The owner asked for the idea to be added. While it was being built, the owner added three requirements: fractions are written stacked, square roots carry their bar, and the whole page is checked.

This record covers:
- the new question and the limits of the idea behind it;
- square roots drawn with a bar, across the whole site;
- the review of the Intuition Lab page and what it fixed;
- what remains.

## The question

**"Add the three views. Get the area?"** (Geometry, `id: 'views'`, the twentieth Intuition Lab question; Geometry is the first subject with two). A flat panel leans in the corner of a room. Seen straight on, it covers 6 m² of the left wall and 6 m² of the right wall; seen straight down, it covers 3 m² of the floor. Is its own area 6 + 6 + 3 = 15 m²? It is 9 m², because L² + R² + F² = A²: each view is the area times the cosine of one angle, and the squares of those three cosines add to 1, as a box's diagonal has d² = x² + y² + z².

The scenario and the numbers are our own. Nothing of the cartoon (characters, drawing, wording or its numbers 3, 2, 6 and answer 7) is used. The fact itself is classical: for a triangle that cuts off the corner it is de Gua's theorem (1783), and for any flat region it follows because the region is a sum of such pieces.

**What the learner does:**
- **Predict:** four choices; the answer is "No, less than 15 m²".
- **Explore:** a slider raises the panel's top corner from 0 to 4.2 m. The drawing shows the room's corner with a 1 m grid on both walls and the floor, the three views shaded in their own colours, and dashed lines from each corner of the panel to the walls and the floor. Six readouts give the three views, their sum, √(L²+R²+F²) and the panel's area. The sum moves (from 9 to 15.59 and back to 13.87); the root of the squares stays at 9.
- **Check:** the formula, the explanation (including when the rule fails) and a new case: a 13 m² panel covering 3 m² and 4 m² of the walls covers 12 m² of the floor, since 13² − 3² − 4² = 12².

**The model.** A 3 m square stands on its lowest corner at (5, 5, 0) with its diagonal in the upright plane x = y, pointing at the room's corner; its top corner is h metres up. A line one unit long standing straight out of it is (h/6, h/6, c) with c = √(1 − h²/18), so the views are L = R = 1.5h and F = 9c (`intuition/math.js`). At h = 4 they are 6, 6 and 3.

**The test** (`tests/intuition.test.cjs`) builds the square from its corners without the model's formula. At every slider value it checks that:
- the four sides are 3 m and the diagonals are equal;
- the square stays inside the drawn room (7 m along each wall, 4.8 m high);
- the three views, measured as polygon areas, equal the readouts;
- their squares add to 81;
- the sum lies between 9 and 9√3.

### The limits of the idea

These limits are what the explanation states and what the transfer avoids:
1. **Straight-on views, not shadows.** The rule holds for views drawn straight onto each wall (orthographic projection). A lamp's shadow spreads out from one point and can be any size. The cartoon called them projections, but a child may read the picture as shadows, so the question says "seen straight on" every time.
2. **A flat panel.** For a bent panel each view is at most the integral of |cos| over the surface, so by Minkowski's inequality A ≥ √(L² + R² + F²), equal only when the panel is flat. The explanation says a bent panel is larger.
3. **Chosen numbers.** Both the cartoon's 3, 2, 6 (answer 7) and our 6, 6, 3 (answer 9) and 3, 4, 12, 13 were chosen so that the root is whole. Measured views would almost never give a whole area. The model's readouts show that: between the whole-number settings, the views are decimals while the root stays 9.
4. **The sum is not useless.** It lies between the area and √3 times the area, and the largest view is a lower bound. The explanation gives both, so "adding overcounts" does not become "the sum means nothing".

### Drawing decisions

- **The view is symmetric.** Each wall is drawn 22° down from level. Equal views (6 and 6) then look equal, which the question needs. The cost: the panel faces the viewer and looks almost face-on at h = 4, so its tilt reads less well than in an asymmetric view. Five viewing directions were drawn side by side; the asymmetric ones show the tilt better but draw the two equal views at different sizes.
- **The grid carries the areas.** The oblique drawing foreshortens the floor more than the walls, so a shaded shape's size on screen does not compare across planes. The 1 m grid squares and the readouts carry the numbers, and the note under the drawing says so.
- **Text on a phone.** At 320 px the labels in the drawing are small, as in the other Intuition Lab drawings. The readouts under it repeat every number.

**The homepage card.** The card has its own picture in every appearance, built from the same panel at h = 4 m:
- `assets/intuition-views.svg` in Classic and Studio;
- `geometry-views` in `assets/paper-art.js` and `assets/atlas-art.js`.

Before this, Paper and Atlas drew each card with its subject's picture, so the two Geometry cards showed the same picture side by side. In Atlas the two copies also repeated the gradient ids (`qi-atlas-geometry-blue` and two more); the Intuition browser suite caught that.

The homepage view now counts subjects and questions apart ("19 subjects · 20 questions worth investigating"). The page's search description no longer says "sixteen subjects"; it was out of date before this change.

## Square roots with a bar

**Before:** fractions were drawn stacked on every page that loads `assets/fractions.js` (76 pages), but a square root was the "√" character alone. In √(L² + R² + F²) nothing showed how far the root reached.

**Now:** the same module draws every root with a hook and a bar over what it covers, on screen only:
- **What a root covers** (`roots()`):
  - a bracketed group, whose brackets the bar replaces: √(6² + 8²) shows 6² + 8² under the bar;
  - a whole number, with thousands separators: √2, √462,400;
  - one letter with any subscript or accent: √n, √x̄.

  A number followed by a letter roots only the number (√3x is √3 · x). A sign before a space, a word, or an empty or unclosed bracket stays as written.
- **Nesting** (`pieces()`): a fraction under a root is drawn stacked (√(m/k)), and so is a root inside a fraction (σ/√n). A fraction inside a fraction keeps its slash, as before.
- **The text is unchanged.** As with fractions, the drawn parts are empty elements whose look comes from data attributes; the written form stays in the page as hidden text, so copying, searching, screen readers, records and exports still get "√(6² + 8²)". The hidden text of a root stays in the line, so copying "√3 ≈ 1.73" gives no line breaks.
- **The hook** is drawn, not a font glyph, so its top meets the bar in any font and at any height. It is an SVG used as a CSS mask in the text colour. The site's content security policy allows `data:` images. With forced colours it uses the system text colour.

A question names the letters that stand for its quantities (see "Quantity letters" below). One of them over another is then a fraction (V/R); any other letter over a letter is read as a unit (N/m, J/s) and keeps its slash.

**Checked:**
- `tests/fractions.test.cjs` has three new tests:
  - what a root covers, with the cases that stay as written;
  - how roots and fractions nest;
  - all 166 root signs written in the subject banks, course data and lab data are drawn, each within its own sentence.
- 109 authored sentences with roots were laid out in a 288 px phone column and a 640 px column: no root is wider than its column. They were also read on screen.
- The renderer was checked in Inter and in a serif fallback, at 13, 16 and 22 px, and white on a dark fill.

## Review of the Intuition Lab page

Every question was walked through its four steps (predict, explore, check, revisit) at 1,280 and 320 px. That is 162 states including the directory. A script reported:
- roots left without a bar;
- fractions or roots past their box or the page;
- the page scrolling sideways;
- page errors;
- every slash left as written.

After the fixes below it reports none of the first four.

**Fixed:**
1. **Equations ran together.** Seven formulas separate their equations with several spaces ("y = 10t − 5t²     v = 10 − 10t     a = −10"), and the formula box collapsed them to one space. The box now keeps the spacing.
2. **Equations broke in the middle on phones:** "36 − (w" on one line and "− 6)²" on the next, "v =" apart from "10 − 10t". Each equation's parts now wrap as wholes:
   - a long equation breaks only before a later = or ⇔, never after its left side, unless the left side is too long to share a phone line with what follows; then it may break before its =;
   - in a long formula of words, a short bracket such as (n + 2) is kept on one line.

   The formula's text is unchanged by this.
3. **Fractions written with a slash:**
   - The Statistics table gave success rates as "9 / 10 (90%)", which the renderer reads as a counter. It now writes 9/10, drawn stacked, and its caption no longer uses a slash for "out of".
   - The Statistics formula "total successes / total participants" now brackets its words and is drawn stacked.
   - The circuit formula's V/R and R/N are drawn stacked (above).
   - The Quantitative Reasoning formula wrote its two fractions with a division sign, "1 − (n + 1) ÷ 2ⁿ"; they are now written (n + 1)/2ⁿ and F(n + 2)/2ⁿ and drawn stacked.
4. **Crowded stacked fractions:** the sphere's detail lines (y′ = −x/√(R² − x²) over ds = R/√(R² − x²) dx) touched; they now have room.
5. **Two formulas written as one sentence.** On a phone they broke anywhere, such as "150 J/s ×" with "t." on the next line. Each is now written as separate parts, three spaces apart, so each part starts a line on a phone:
   - Quantitative Reasoning: "P(HT has appeared by flip n) = 1 − (n + 1)/2ⁿ", "P(HH has appeared by flip n) = 1 − F(n + 2)/2ⁿ" and "F(1), F(2), F(3), … = 1, 1, 2, 3, 5, 8, … (Fibonacci)". The last part now says which Fibonacci number F(n + 2) is. The formulas still give the explanation's 11/16 and 8/16 by flip 4.
   - Melting ice: "Energy in = 150 J/s × t" and one part for each of the four energies per gram.

The pictures are in `review/intuition-views-20261206/` (its README lists them).

**Slashes left as written, and why:**
- **Not fractions:**
  - the breadcrumb "/ Geometry";
  - units (m/s, J/s);
  - pairs and lists: "Average wait: HH / HT", "6 / 4 flips", "Ice / water / boiled away", "100 / 0 / 0".

  Drawing these stacked would be wrong.
- **Fractions kept as written:**
  - "Period / π" and "Period / original" in the wave readouts. The fraction tests list "Period / π" among the forms that keep the slash, and a stacked label in a small readout box would be cramped.
  - "heads/n" in a probability readout, whose numerator is a word.
  - "n/2" inside C(n, n/2), which sits in a numerator; fractions are not stacked inside fractions.

## Quantity letters, and a check that nothing is left undrawn

The renderer cannot tell V/R, a quantity over a quantity, from N/m, a unit. The first version of this change let a formula box mark every letter in it as a quantity. That had two faults:
- it was all or nothing: the melting formula could not use it, because it also writes the unit J/s;
- nothing reported a question that needed it and did not have it, so a new formula with V/R would keep its slash unnoticed.

**Now:**
- A question lists its quantity letters in its data, `quantities: 'V R N'` in `intuition/data.js`. The lab puts them on the whole question page (`data-frac-letters` on `#app`), so V/R is drawn the same way in the formula, the explanation and the answers.
- `assets/fractions.js` takes that list: only those letters make one letter over another a fraction. A letter not listed keeps the unit reading, even in the same sentence (V/R stacked, J/s and N/m as written).
- Only the circuit question needs it.

**The checks:**
- `tests/intuition.test.cjs` reads every text a learner sees in each question: claim, choices, control, explanation, formula, new case and its reason. Every slash must be part of a drawn fraction and every root sign part of a drawn root. The only slashes allowed to stay are the units m/s, m/s² and J/s. The test also fails if a question lists a letter that no fraction it writes needs.
- The Intuition browser suite checks the same on each question's check step as the page draws it, and that the circuit formula draws V/R and R/N.
- Each check was run against a broken copy and failed:
  - the circuit question without its letters (both checks);
  - an extra letter it does not use;
  - a spaced counter "3 / 12" and a bare "√ 4" put into a formula.

**Limits of the checks:**
- They read the questions' data and the check step. The explore step's readouts are written in `intuition/lab.js`, and only the whole-page walk in this record looked at them.
- They look at the slash and the root sign, not the division sign. A fraction written as "a ÷ b" would pass.

## What remains

- **Copying a fraction:** the hidden text of a stacked fraction sits apart from the line, so copying a sentence with a fraction gives line breaks around it. This was already so before this change. A fraction with a root, inside a root (only in one contest geometry answer), does the same.
- **Subscripts written with an underscore:** the circuit question writes "I_total" and "R_eq". A drawn subscript is the right form; Unicode has no subscript q, so it needs a renderer like the one for roots.
- **Unclear notation:**
  - "√(3kT/m)" keeps its inner slash, because "3kT" is not read as one quantity.
  - The integral in the sphere's details is written ∫[c−h/2, c+h/2], not with limits on the sign.
  - A Calculus question writes "∫₁^∞" with a caret for its upper limit.
  - Prose computations keep their division sign ("16,700 ÷ 100 = 167 s", "√100 ÷ 2 = 5"), and so do the floor brackets in the algorithms question (⌊n ÷ 2⌋), as `review/algorithms-checks-20261110.md` chose.
- **The geometry course page** links its Intuition Lab panel to the first Geometry question only.
- The lab's drawings use small text on phones, the new one included.
- **Readouts that separate values with a slash.** The melting question shows "Ice / water / boiled away (g)" over "100 / 0 / 0", and the Quantitative Reasoning question "Average wait: HH / HT" over "6 / 4 flips". They are lists, not fractions, but "100 / 0 / 0" reads like a division by zero and "6 / 4" like a ratio. A readout for each value would remove the doubt.
