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

**Before:** fractions were drawn stacked on every page that loads `assets/fractions.js` (38 pages), but a square root was the "√" character alone. In √(L² + R² + F²) nothing showed how far the root reached.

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
  - pairs and lists: "Average wait: HH / HT", "6 / 4 flips", "Ice / water / boiled away", "100 / 0 / 0". A later change gave each value its own readout; see "One value to a readout" below.

  Drawing these stacked would be wrong.
- **Fractions kept as written:**
  - "Period / π" and "Period / original" in the wave readouts. The fraction tests list "Period / π" among the forms that keep the slash, and a stacked label in a small readout box would be cramped.
  - "heads/n" in a probability readout, whose numerator is a word.
  - "n/2" inside C(n, n/2), which sits in a numerator; fractions are not stacked inside fractions.

  A later change reworded the first three; see "Labels reworded, so only units keep a slash" below.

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
- They read the questions' data and the check step. The explore step's readouts are written in `intuition/lab.js`, and only the whole-page walk in this record looked at them. The next section extends the browser check to the explore step.
- They look at the slash and the root sign, not the division sign. A fraction written as "a ÷ b" would pass.

## One value to a readout

Two readouts held several values separated by slashes. "100 / 0 / 0" could be read as a division by zero, and "6 / 4 flips" as a ratio. On a 320 px phone both also broke across two lines ("52 / 48" over "/ 0"). Each value now has its own readout (`metrics()` in `intuition/lab.js`):

| Question | Before | Now |
|---|---|---|
| Melting ice | Temperature (°C) · Ice / water / boiled away (g): "52 / 48 / 0" · Energy in (kJ) | Temperature (°C) · Energy in (kJ) · then, on a row of their own, Ice (g) · Water (g) · Boiled away (g) |
| Quantitative Reasoning (HH or HT) | HH has appeared by flip n · HT has appeared by flip n · Average wait: HH / HT: "6 / 4 flips" | HH has appeared by flip n · HT has appeared by flip n · then Average wait for HH (flips): 6 · Average wait for HT (flips): 4, each under its pattern's chance |

**Layout.**
- The readouts keep their three columns. `metrics()` names the readouts that start a new row (`rows`), and `.readout.new-row` in `intuition/lab.css` puts them in the first column.
- The three masses share a row, so they can be compared and added at a glance. Each average wait sits under the chance for the same pattern.
- The cost is an empty cell at the end of a row: one for melting, one in each row for Quantitative Reasoning. Filling the rows would mean splitting a group across two rows.

**Water.** It is now worked out as 100 g minus the ice and the boiled-away water as shown, so the three shown values always add to 100 g. Before, each was rounded on its own. At every slider position the three happened to add to 100 anyway, so learners would not have seen a difference.

**The groups drawing.** Extending the browser check to the explore step (below) found one more place of the same kind. The Statistics question's drawing wrote "10 / 90" under each bar, the participants in Group 1 and Group 2. Its key, "Group 1 / Group 2", had no colours, so only the order told which colour was which group. Now:
- each count sits under the middle of its own segment of the bar;
- the key shows each group's colour beside its name.

**The check.**
- The Intuition browser suite reads the explore step's text at the slider's minimum and at its maximum, the same way as the check step, labels inside the drawing included. A slash outside a drawn fraction, or a root sign outside a drawn root, fails. Only the units m/s, m/s² and J/s keep a slash.
- The first version of this check allowed four more forms: three readout labels and n/2 in a drawing's labels. The next section rewords them, and the check no longer allows them.
- It also checks:
  - the labels of the five melting readouts and four Quantitative Reasoning readouts;
  - that ice, water and boiled away add to 100;
  - that each group shares a row, the masses and the waits starting a new one;
  - the groups drawing's counts and key.
- Each part was run against a broken copy and failed:
  - the old "Average wait: HH / HT" readout ("6 / 4 flips");
  - the old "10 / 90" counts in the groups drawing;
  - the old "P(0.4 ≤ heads/n ≤ 0.6)" readout label;
  - the old "n/2 = 50" label in the tosses chart.
- Every browser suite CI runs (22) passed with Inter and without it, as did `npm test`, Explain's build check and the static build.

**Limits of this check:**
- It reads the two ends of each slider, not the positions between. No readout value in `metrics()` is written with a slash today, and the labels do not change with the slider, but a future value that shows a slash only between the ends would be missed.
- It looks at the slash and the root sign, not the division sign, so "a ÷ b" would pass.

The pictures are `readouts-320.webp`, `readouts-1280.webp` and `groups-drawing.webp` in `review/intuition-views-20261206/`.

## Labels reworded, so only units keep a slash

Three readout labels and two chart labels were fractions written with a slash. The renderer cannot stack them: a label inside a drawing is not page text, and "heads/n" has a word on top. In the tosses row, "heads/n" sat beside a stacked n/2, so one row mixed the two forms. They are reworded so that they need no fraction:

| Where | Before | Now | Why this wording |
|---|---|---|---|
| Waves readout | Period / π | Period as a multiple of π | The new case asks for "the period as a multiple of π"; the readout now uses the same words. |
| Waves readout | Period / original | Period as a multiple of sin x’s period | "Original" did not say which period. The claim compares sin(2x) with sin x. |
| Tosses readout | P(0.4 ≤ heads/n ≤ 0.6) | P(40%–60% heads) | The chart's key already says "Shaded band (40%–60% heads)", and the explanation says "from 40% to 60%, inclusive". Both ends are included, as before. |
| Tosses chart, axis | n/2 = 50 | half of n = 50 | Words, because the chart is a drawing. |
| Tosses chart, key | Exactly n/2 heads: 0.08 | Exactly half heads: 0.08 | The explanation's own words ("exactly half heads"). |

The readouts "P(exactly n/2 heads)" and "Expected |heads − n/2|" keep n/2, which is page text and drawn stacked.

**Costs:**
- On a 320 px phone the second waves label takes four lines, so that row of readouts is taller.
- The values are unchanged. A learner who remembered "Period / π" sees the same number under a longer label.

**Checked:**
- A scan of every question's explore step at both ends of the slider, labels inside drawings included, found no slash outside units.
- The browser suite checks the waves labels, the tosses readouts and the tosses chart's labels.
- Every browser suite CI runs (22) passed with Inter and without it, as did `npm test`, Explain's build check and the static build.

The picture is `labels-320.webp` in `review/intuition-views-20261206/`.

## What remains

- **Copying a fraction:** the hidden text of a stacked fraction sits apart from the line, so copying a sentence with a fraction gives line breaks around it. This was already so before this change. A fraction with a root, inside a root (only in one contest geometry answer), does the same.
- ~~**Subscripts written with an underscore:** the circuit question writes "I_total" and "R_eq". A drawn subscript is the right form; Unicode has no subscript q, so it needs a renderer like the one for roots.~~ Done on 2026-12-08: the question names I_total and R_eq in its quantities, and both are drawn with their subscripts. See "Changed on 2026-12-08: quantity names, and subscripts written as plain letters" in `review/fraction-survey-20261207.md`.
- **Unclear notation:**
  - "√(3kT/m)" keeps its inner slash, because "3kT" is not read as one quantity.
  - The integral in the sphere's details is written ∫[c−h/2, c+h/2], not with limits on the sign.
  - A Calculus question writes "∫₁^∞" with a caret for its upper limit.
  - Prose computations keep their division sign ("16,700 ÷ 100 = 167 s", "√100 ÷ 2 = 5"), and so do the floor brackets in the algorithms question (⌊n ÷ 2⌋), as `review/algorithms-checks-20261110.md` chose.
- ~~**The geometry course page** links its Intuition Lab panel to the first Geometry question only.~~ Done on 2026-12-07: the panel lists both questions (below).
- The lab's drawings use small text on phones, the new one included.
- **Labels inside drawings.** The renderer draws page text only, so a drawing that needs a fraction has to say it in words, as the tosses chart now does. A drawn fraction in a drawing would need its own code and would be very small on a phone.
- **Empty grid cells.** The readouts sit in three columns. When a group of readouts starts a new row, the row before it can end with an empty cell (melting: one; Quantitative Reasoning: one in each row).

## Changed on 2026-12-07: the Geometry course page lists both questions

Each course page shows an Intuition Lab panel above its main content. Its script, `assets/intuition-links.js`, kept its own table from question to course page, one question per page, and the second Geometry question ("Add the three views. Get the area?") was not in it. The Geometry page linked to the first question only.

**Change:**
- The script now reads each question's own `course` field in `intuition/data.js` and lists every question whose course is the page, in the lab's order. The separate table is gone, so a later question for a course reaches its page without a second edit.
- The page's address is compared with the course path worked out from the script's own address, as the links already were, instead of with a path written from the site root. On the site as served now, the same 19 pages match as before.
- With one question, the panel is unchanged: the same markup, and pictures of Algebra I's panel in all four appearances at 1,280 and 320 px are identical to main's, pixel for pixel.
- With two (Geometry only), the label "INTUITION LAB" sits once above two rows. Each row has its question as a heading and its own "Explore the question →" link; a rule separates them. On a phone each row stacks its heading above its link.
- The two links read the same on screen. Each link's accessible name adds its question ("Explore the question → Same fence. Same space?"), so a screen reader's list of links tells them apart. The visible words come first in the name, as WCAG's "label in name" asks.

**Checked:**
- The Intuition browser suite opens all 19 course pages at 320 px. On each it checks that the panel links exactly that course's questions, in order, with their titles; that the link names differ and start with their visible words; and that the page does not scroll sideways. On Geometry it also runs the site's accessibility checks (contrast, headings, names). Run against main's script, the check fails on Geometry, which is missing "views".
- The panel in Classic, Paper, Atlas and Studio at 1,280 and 320 px: nothing past the panel or the screen, and the links keep their button style in every appearance.
- Every browser suite CI runs (22) passed with Inter and without it, as did `npm test`, Explain's build check and the static build.
- Chromium's accessibility tree for the Geometry panel: one complementary region "Intuition Lab", two level-2 headings, and the links "Explore the question → Same fence. Same space?" and "Explore the question → Add the three views. Get the area?".

The picture is `geometry-panel.webp` in `review/intuition-views-20261206/`.

## Changed on 2026-12-08: the homepage's Geometry card leads to both questions

The homepage's course view has a card for each course. Each card had one "Test your intuition →" link, read from a table in `assets/course-catalog.js` that held one question per course, so the Geometry card opened the first question only. The section above left this open.

**First design, dropped before it was published.** A label, "Test your intuition · 2 questions", over one link per question, each named by its question's title. It worked in Paper, Atlas, Studio and narrow Classic. But at 960 px and wider, Classic lines the cards up in shared rows and keeps every course card as tall as Physics 1 (`scripts/test-themes-browser.cjs`), and that suite failed. The row that holds a card's Intuition Lab link is 56 px. The table gives the height of the Geometry card's links with nothing else changed, in the font CI uses, at the suite's five widths:

| Width | One link, "Test your intuition · 2 questions →" | Two links side by side, named by title | Two links side by side, "Test your intuition 1 →" and "2 →" |
|---|---|---|---|
| 960 px | 56 px | 84 px | 67 px |
| 1,024 px | 56 px | 67 px | 49 px |
| 1,440 px | 56 px | 49 px | 44 px |
| 1,920 px | 56 px | 67 px | 49 px |
| 2,560 px | 56 px | 49 px | 44 px |

At 960 px each half of the card is 97 px wide, so a title wraps to three lines. Even the short names were 67 px there. Stacking two links, or adding the label, is taller still. Making the row taller for every card would leave empty space under the other 17 cards' single link. So the card keeps one link of the usual height, and the choice between the questions moves to the lab.

**Change:**
- The catalog's table holds a list for Geometry, `['perimeter', 'views']`, in the new `intuitionQuestions` field. `COURSES.geometry.intuition` is now `intuition/#course=geometry`.
- `scripts/build-course-home.cjs` gives a card with several questions the words "Test your intuition · 2 questions →". With one question, the card's markup is unchanged.
- `intuition/lab.js`: `#course=geometry` shows the lab's directory with only that course's questions, in the lab's order. A line, "Geometry · 2 questions worth investigating", and a link, "Show all 20 questions", take the place of the group filters. The lab finds a course's questions by the course folder in each question's link (`courseKey`: `courses/geometry/` gives `geometry`, the homepage's name for the course). If no question has that course, it shows every question.
- The link back is "Show all 20 questions", not the breadcrumb's "All explorations". The lab's header already has an "All explorations" link, to the homepage's Intuition view. Two links with one name and different destinations would mislead.
- Inside a question whose course has several, the breadcrumb's course name links to the list: Quidence / All explorations / Geometry. Courses with one question keep plain text there.
- `assets/intuition-home.js` re-set every card's link text and address when the page loaded. It now leaves a card with several questions as built.

**What it costs:** a Geometry learner on the homepage takes one more click than other courses' learners: the list, then the question. That is the price of Classic's equal rows. The Geometry course page still links both questions directly (see "Changed on 2026-12-07" above). In Atlas on a 320 px phone the cards stand two to a row, 137 px wide, and the longer words take three lines instead of two. "More activities" starts closed there, so the row keeps its 339 px; opened, the Geometry row is 18 px taller than on main (696 px against 678 px), Algebra II beside it included.

**Checked:**
- A unit test builds every course card. A course with one question links to that question. A course with several links to `intuition/#course=` and its name, says how many, and the lab's `courseKey` (read from `lab.js`) finds the same questions in the same order. The test fails on main.
- The Intuition browser suite opens the homepage's course view in Classic, Paper, Atlas and Studio at 1,280 and 320 px, with "More activities" open. It checks that the Geometry card has one link, with these words and this address, inside the card. In Classic at 1,280 px it checks that the card is as tall as Algebra I's. It checks that the page never scrolls sideways. Then it follows the link. The list must show exactly Geometry's two questions, the line, the one link back and no group filters, without scrolling sideways. In "Add the three views" the breadcrumb's "Geometry" must lead back to the list, and "Show all 20 questions" must bring back every question. A one-question course ("plans") must have no link to a list. In Classic at 320 px it runs the site's accessibility checks on the homepage and on the list.
- The browser suites `test-intuition-browser`, `test-themes-browser`, `test-home-map-browser`, `test-cartoon-browser`, `test-paper-browser`, `test-atlas-browser`, `test-studio-browser`, `test-brand-browser`, `test-english-only-browser` and `test-coordinate-browser` passed with Inter and without it. The themes suite again finds all 18 course cards as tall as Physics 1 at 960, 1,024, 1,440, 1,920 and 2,560 px. `npm test`, Explain's build check and the static build passed.

**Left open:**
- The lab has two links named "All explorations" with different destinations: the header's goes to the homepage's Intuition view, the breadcrumb's to the lab's own list. This was already so; this change does not add a third.
- In the lab's directory and the homepage's Intuition view, "Same fence. Same space?" shows the Geometry course's picture, a 3-4-5 right triangle, not a fence or a perimeter. "Add the three views" has its own drawing. The first question could have one too.

The pictures are `homepage-geometry-card.webp` (Classic at 1,280 px, main and now), `homepage-geometry-card-320.webp` (the four appearances at 320 px) and `lab-geometry-list.webp` (the lab's Geometry list in Classic at 1,280 px).
