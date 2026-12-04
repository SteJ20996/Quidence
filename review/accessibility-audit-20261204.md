# Accessibility audit and the first two batches of fixes · 2026-12-04

The landmark and skip-link work of 2026-12-04 ran every axe-core rule on the homepage only; the other 38 pages were checked for landmarks alone. This audit checked all 39 public pages with every rule, in all four appearances. This note records:
- how the pages were checked;
- what the audit found;
- the first batch of fixes, and the problems of the same kinds found while making them;
- the shared check that now guards these rules in the browser tests;
- the second batch: labels crossed by lines, and the check that now finds them;
- what remains, including what the checks cannot see.

## How the pages were checked

All 39 public pages, in Classic, Paper, Atlas and Studio, at 1,440 and 375 px.

1. **On load:** every axe-core rule.
2. **From the pixels:** axe-core cannot decide the contrast of text over a picture, a gradient or overlapping layers, so 7,630 such runs of text were measured from the screen instead. The method was first compared with axe-core on 386 elements that axe-core could measure; it agreed within 0.7% on every one.
3. **After clicks:** on each page, the buttons, tabs and options were clicked in turn, with axe-core run after each click: 3,059 runs.

## What the audit found

Ten items to fix. Contrast is WCAG 1.4.3 (4.5:1 for normal text).

| # | Page | Problem | Measured |
|---|---|---|---|
| 1 | Algorithms, phone width | The flowchart and the code scroll sideways, but neither can be reached with the keyboard, so a keyboard user cannot scroll them (2.1.1) | — |
| 2 | Vectors (ab01) | Tick numbers on the coordinate plane | 4.1–4.2:1 |
| 3 | Coordinate Geometry | Tick numbers; the brown point label "S (9, 7)" | 4.2–4.5:1; 4.2:1 |
| 4 | Matrix (ab01) | Teal numbers, step buttons and a note in the guide; the orange result "= (3, 2)" | 4.43–4.48:1; 4.28:1 |
| 5 | Explain | 9 px labels such as "Scripted conversation preview"; the purple second number in the Game Theory payoff table | 3.4–3.9:1; 3.2–3.7:1 |
| 6 | Homepage, Atlas | "BRING YOUR CURIOSITY" | 3.4:1 |
| 7 | Homepage, Studio | "Saved requests and sharing", seen only once its panel is open | 4.45:1 |
| 8 | Intuition Lab | Card titles (h3) straight after the page's h1; the filter buttons' group label on a plain `div` | — |
| 9 | Algorithms | The trace table and the code block also carry an `aria-label` on an element without a role | — |
| 10 | Applied Statistics (ae01) | A table whose top-left corner is an empty header cell (`th`) | — |

Item 7 is the same pattern as the Studio line fixed on 2026-12-04. That check missed it because the panel was closed; a check on load alone is not enough.

**Not in this batch:**
- **53 labels crossed by lines.** Their colours are dark enough, but an axis or a grid line runs through the number, as the y axis does through the "0" at the Matrix origin. They are on Explain, Think and Vectors at phone width, and on Matrix. Coordinate Geometry already draws a light halo behind its labels, so it has none. Whether each picture gets a halo or moves its label is a design choice, so these waited for a look at the pictures (the second batch, below).
- **The "x" on the Paper cover of Algebra II** was marked exempt as pure decoration, which WCAG allows. It was later darkened instead (see below).

## The first batch

1. **Algorithms: keyboard scrolling.** A part that scrolls joins the tab order only while it is wider than its box, so it can be scrolled with the arrow keys:
   - the flowchart, named after its heading ("Logic chain") and described by the hint that says it scrolls;
   - the code, as a group named "Python code" (or Java, MATLAB …).
   When everything fits, both leave the tab order again. A redraw keeps the code where the learner scrolled it while the algorithm and language stay the same (`courses/algorithms/app.js`).
2. **Vectors:** tick numbers `#687b92` → `#627389` (4.22 → 4.72:1 on the plane). The orange of results and vectors, `#b8650b` → `#ab5e0a`, everywhere in ab01 (`style.css`, `app.js`, `matrix.js`, `matrix-guide.js`).
3. **Coordinate Geometry:** tick numbers and axis names `#687b72` → `#62746c` (4.29 → 4.72:1); "S (9, 7)" `#9e6c56` → `#946551` (4.22 → 4.72:1); the dashed measurement label `#72827a` → `#62746c` (3.85 → 4.72:1) (`courses/coordinate-geometry/app.mjs`, `style.css`).
4. **Matrix:** the teal of the first column `#087e73` → `#07756b` wherever it colours text: numbers, the selected step, the column key (4.48 → 5.05:1 on its tint). The guide's note `#5b7189` → `#54697f`. The orange result as in item 2 (4.28 → 4.84:1). Shapes keep their colours (`matrix.css`, `matrix-guide.css`).
5. **Explain:** the small review labels `#75847d` → `#5d6963` (3.44 → 5.03:1 on the lilac preview, 3.92 → 5.73:1 on white); the second number in each payoff cell `#8e7fa4` → `#73628a` (3.18 → 4.73:1 on the chosen cell). Explain is published from `demos/college-voice-lab/dist/`, so the change is made there and copied by `scripts/build-math-voice.cjs`.
6. **Atlas:** the kicker, and the same gold in the Atlas Intuition view's kicker and eyebrow, `#a58045` → `#846637` (`assets/learning-atlas.css`, `assets/intuition-home.css`). It sits on the Atlas paper texture, so the test measures it from the rendered pixels.
7. **Studio:** "Saved requests and sharing" uses the darker ink of the 2026-12-04 fix, `#4a636f` (4.46 → 4.89:1) (`assets/geometric-studio.css`).
8. **Intuition Lab:** card titles are h2 (they follow the page's h1), with the same look; the filter buttons are a group named "Filter explorations by subject" (`intuition/lab.js`, `lab.css`).
9. **Algorithms:** the trace table and the code are groups, so their names are read (`courses/algorithms/app.js`).
10. **Empty corner cells** are `td`, not `th`. The fix is in the shared course graphs (`assets/course-graphs.js`), so it covers every course table drawn there, with the column widths moved to the new cell (`assets/course.css`). The Intuition Lab's group table had the same corner and is fixed too.

## Found while fixing

The problems below are of the same kinds and were not in the audit's list. The audit's click crawl stopped at 30 clicks a page, and its pixel pass ran on load only, so states deeper in a page were not measured; the shared check (next section) found most of these.

**Contrast**
- **Contest Problem Solving:** figure notes such as "1 m apart" `#6b7f8b` → `#62747f` (4.01 → 4.66:1) (`courses/contest-problems/style.css`).
- **Matrix:** tick numbers on the input plane `#75859a` → `#637388` (3.66 → 4.71:1).
- **Vectors:** the vector labels "Ae₁", "Av" … can sit on the shaded unit square, where the teal and orange of their arrows fall below 4.5:1. Each label now has its own text colour (`ink`), darker than its arrow where needed (`matrix.js`).
- **Foundations, Diagnostics and Projects:** the status line under the answer box sits on the page background, which is darker than the cards in Classic and Atlas (4.31–4.37:1). It uses `#07756b` (about 4.9:1) (`assets/foundation.css`).
- **Cross-disciplinary, the round city:** the "c²" label asked for a dark blue by attribute, but its class's gray overrode it (4.41:1 on the light blue square). The colour is now a style (6.98:1).
- **Cross-disciplinary, leading digits:** the log ruler and the digit-share bar draw white digits on the first three teal shades. On the second and third (`#4f8f83`, `#6fa597`) they read at 3.75 and 2.79:1, and a dark digit would not reach 4.5:1 on the second either. The second shade is darker, `#457d72` (white 4.74:1), and the third digit is dark (4.67:1). The bar charts that use the same shades change with them. The per-step test found this one; the crawl never opened that project.
- **Integrated Science labs on phones.** The phone label fitter (`assets/graph-labels.js`) grows small labels to 12 px but left the shapes under them as drawn, so a white step number spilled off its teal disc, and a scale's reading off its display. Two opt-in rules:
  - a **badge** (`data-gl-badge`: a numbered disc, a nucleus) grows and moves with its label, about the label's anchor, and the two count as one box; badges drawn alike in a row or column keep one size;
  - a **holder** (`data-gl-within`: a bar drawn to scale, a scale's display) stays as drawn, and its label grows only as far as it stays inside, a quarter of the font size from the edges; one that cannot is listed under the picture.

  Also: the scale displays are wide enough for their readings, the mass bars are opaque and wider, red words use `#bf3a3a` (shapes keep the brighter red), the oxygen atom is `#d43d3d`, and the first food-chain bar `#07756b` (`assets/science-investigations.js`, `science-models.js`). Circled-letter markers for listed notes have a white halo (`assets/course.css`).
- **Paper homepage pictures:** the "x" of Algebra II (2.57:1) and the "0, 4" and "1, 1" of the decision pictures (3.68:1). The pictures are hidden from screen readers and these marks are decoration, which WCAG exempts. They were darkened anyway (`#597956`, `#9f603a`; 4.6:1) rather than exempting hidden pictures in the check: a hidden picture is still seen, and an exemption by markup would also hide real failures (`assets/paper-art.js`).
- **Homepage Intuition view, Paper:** the eyebrow `#5f7d57` → `#57724f` (4.37 → 5.08:1) (`assets/intuition-home.css`).

**Headings**
- **Homepage Intuition view:** in Paper and Studio the card titles were h3 under the page's h1. They are h2 there, and h3 in Classic and Atlas, which put them under a group heading (`assets/intuition-home.js`).
- **Coordinate Geometry projects:** the model panel's "Design conditions" (h3) came straight after the project title (h1). The panel's "Model" label is now its heading, an h2 that keeps the label's look in every appearance.
- **Cross-disciplinary, phone width:** the lab moves inside the step there, so its h2 title put the step's level-4 self-checks after a level-2 heading. The title is an h3 with the old size.

**Names on elements without a role** (as item 9): the step tabs of the shared course app and of ac01 and ad01, the time groups of aa01, and the contest review page's board are groups; a matrix in the ab01 student materials, laid out as a picture, is an image named by its rows.

**Sideways scrolling**
- **Algorithms at 320 px:** one Dijkstra step holds an expression longer than the line, kept on one line, so the step list scrolled sideways. An expression now moves to the next line whole, and one longer than the line wraps at its own spaces (`courses/algorithms/style.css`).
- **Matrix at 320 px:** the general formula and the products "A × v = Av" were kept on one line and scrolled. With Inter they overflowed by 6–9 px, under the 13 px at which a scrolling part must be reachable by keyboard; with CI's fonts the overflow is 15 px. Most visitors do not have Inter either: the site names it but does not serve it. Both now wrap, so the third product's result moves to the next line on a 320 px screen; nothing changes at 375 px or wider (`modules/ab01/dist/matrix-methods.css`).

## A shared check for the browser tests

`scripts/accessibility-audit.cjs` holds the checks behind the rules above, written so a test can run them on any page state. `pageProblems(page)` returns one line per problem, and a test asserts the list is empty.

- **Text contrast (1.4.3; 1.4.11 for symbols):** every visible text element against what is painted behind it:
  - backgrounds of the element and its ancestors;
  - for SVG text, the shapes drawn before it that cover its letters, judged on a box a little inside the text's box (the letters' ink, not the line height);
  - a halo (`paint-order: stroke`, at least 2 px on screen) as the background;
  - over a gradient, each of its colours; over the paper texture, its darkest pixels.

  When the estimate over a gradient or the texture fails, the text is measured again from the rendered pixels before it is reported. A drawn symbol with no letter or digit (an arrow, the × of a field into the page) needs 3:1.
- **Keyboard scrolling (2.1.1):** a part that scrolls by more than 13 px must be in the tab order or contain something that is.
- **Names:** `aria-label` or `aria-labelledby` on an element whose role takes no name.
- **Heading order:** a visible heading may not skip a level on the way down.
- **Empty header cells.**

**Exempt, as WCAG allows:** disabled controls; text that is not visible; symbols hidden from screen readers (a "/" between words, an icon beside its label); the page behind an open modal dialog, which is inert and dimmed on purpose (the first version counted the Vectors storage note behind the welcome dialog at 2.31:1); text over a photograph, which has no single background and is listed with no ratio rather than failed.

**How it was checked.** The click crawl was run again with this check on the pages as they were before the batch: 3,254 page states (four appearances at 1,440 px, Studio at 375 px, up to 30 clicks a page). It reported 138 problems, each counted once per element over all appearances and states: 120 contrast, 10 heading order, 5 names, 2 keyboard scrolling, 1 empty header. They include every item of the audit; the rest are in the list above. On the fixed pages the same crawl reported 3 (the Paper pictures), and then none.

**Where it runs now** (each suite fails on any problem; the CI job is in brackets):
- **Themes** [layouts and themes]: every page in all four appearances at 320 and 1,440 px, with its disclosures open (312 layouts), and 13 states in four appearances (52): open dialogs, the Explain sample at 1,440 and 375 px, the homepage map and Intuition views, the science and quantitative graphs.
- **Phone graphs** [layouts and themes]: the label contrast of every course graph, and, since the second batch, lines through labels (below).
- **Studio** and **Atlas** [layouts and themes]: the homepage at 375 and 1,512 px.
- **Algorithms** [English and records]: every algorithm at five widths from 1,440 to 320 px, and keyboard scrolling and names in each code language.
- **Cross-disciplinary** [English and records]: every step of the four projects at 1,440 and 375 px with the proof open, and each lab after its controls.
- **Contest Problem Solving** [English and records]: each problem with a figure, and the reports, at 1,440 and 375 px.
- **Reviewed release** [English and records]: the Matrix guide at 1,280 and 375 px.
- **English only** [English and records]: the ae01 lab.
- **Intuition Lab** [Intuition Lab]: the homepage Intuition view in each appearance, the lab's directory, and every stage of all 19 activities at 320, 768 and 1,280 px.
- **Coordinate Geometry** [its own workflow]: every lesson and project step in each appearance and width.

CI has no Inter font, so every suite was run both with Inter and without it.

## The second batch: labels crossed by lines

The pictures with crossed labels were shown to the owner case by case before anything changed, on a comparison page that is not kept in the repository. The owner chose the recommended option for each of the four decisions:

1. **Numbers under a horizontal axis grow downwards on a phone.** On a phone the label fitter (`assets/graph-labels.js`) makes small labels bigger. It kept their baseline, so a number under an axis grew upwards into it. A label marked `data-gl-hang` now keeps the top of its digits where it was drawn and grows down (`HANG`, the height of digits as a share of the font size). Marked: the numbers under the x axis on Explain's Linear Algebra, Statistics and Algebra II pictures, and the time numbers and "t (min)" on Think in Motion, whose picture is 6 units taller (viewBox 600 × 336) to give them room.
2. **The "0" at the origin sits at its lower left, right-aligned,** in line with the numbers on the vertical axis: the Matrix guide and Explain's Linear Algebra picture. The comparison page said Vectors already drew it that way. It does not: its "0" starts at the corner and reaches right towards the y axis. It is unchanged (see what is still crossed).
3. **A halo for Explain's Statistics caption.** The dashed line from the mean runs behind "95% confidence interval for the population mean"; the caption now has a halo in the plot's colour (`.plot text.halo`).
4. **Geometry's area label** goes inside the rectangle where it fits, else to its left (across from the height), else under it. Two new attributes do this:
   - `data-gl-within` on the rectangle: a label must fit inside it, a quarter of its font size from each side and inside half the outline's width;
   - `data-gl-spots` on the label: the other places it may go, tried in order.

   On a 320 px phone with Inter, widths 1–6 put it on the left, 7, 8 and 11 under, 9 and 10 inside. Without Inter, widths 1–5 go on the left, 6–9 and 11 under, and only 10 inside.

Fixed without a choice:
- **Explain's key under the Linear Algebra picture** is a list in the page, so "After horizontal stretch" moves to its own line when there is no room instead of running over the first entry. The picture is 28 units shorter.
- **Circled markers** for labels listed under a picture go on their label's own line first, and clear of the picture's straight lines (axes, ticks, a grid) wherever one spot is.
- **Think in Motion:** the "−2" and the time "0" at the lower-left corner no longer touch, since the time numbers hang (1).
- **Explain's Linear Algebra picture:** the "y" sits just right of the top of its axis.
- **The Matrix guide:**
  - the point's coordinates sit at its upper left, or upper right when the upper left would reach the vertical axis;
  - at step 7, "2 up" sits outside the corner of the route.
- **Vectors:** the x axis runs a little past the last grid line, so its arrowhead stays clear of the last number.

**Found by the new check** (next section):
- **Explain's Linear Algebra picture, "T(v)" at angle 0.** It was drawn under its tip, which at angle 0 is down among the axis numbers; in a wider font the fitter moved it onto the axis. It now sits above its tip whenever under it would reach the axis numbers.
- **The Matrix guide, "e₂ = (0, 1)" at step 1.** The guide places labels with an estimate of 8 units a letter. On a 375 px screen in a wider font the label is 72.5 units long and reached the y axis. A label set to end left of its point is now measured in the page's font and shrinks, to no less than 12 px, to keep at least half its gap (`modules/ab01/dist/matrix-guide.js`).
- **Rows of axis numbers in the fitter.** The numbers along one axis get one size, the smallest any of them needed. Shrinking a number makes its box smaller, so the share of it a neighbour may overlap (15 %) gets smaller too. On Integrated Science's warming graph at 375 px, the "0", moved up clear of "278", then covered the "1" by 16 %. The row now shrinks a step at a time, down to the floor for numbers, until no new overlap is left. The code's comment had said shrinking never makes one.
- **Device scale.** The suite drew phones at one device pixel to a CSS pixel. There the browser rounds a label's ink box out to whole pixels: the first Vectors task's u then "crossed" the "1", which it clears by 1.6 px on a phone, while the Integrated Science overlap above did not show. Phone widths now draw two device pixels to a CSS pixel, as phones of these widths do; 1,280 px stays at one.

### The check

`labelsCrossedByLines()` in `scripts/accessibility-audit.cjs` lists the labels a visible line runs through:
- **The letters:** each character's ink, measured at its size on the screen, half a pixel inside.
- **The lines:** the strokes of lines, polylines, polygons, paths, rectangles, circles and ellipses, and thin filled rectangles drawn as lines.
- **Not counted:**
  - a line fainter than 1.5:1 against the picture's background (a light grid);
  - a line drawn before a label that has a halo;
  - a stretch of line hidden by an opaque shape drawn between it and the label, or outside its clip path.

The phone-graph suite (`npm run test:phone-graphs:browser`, in CI) runs it at 375, 320 and 1,280 px on:
- every picture on the pages it already checked, as they open;
- every subject of Explain with each slider at both ends (the rectangle at every width), each choice in each list, and the new case;
- Think in Motion at five times on its slider, in the first ride and in the new case;
- every Vectors task;
- every step of the Matrix guide, once the step has played.

That is 222 checks a run. On the same states it also checks that:
- a number marked to hang never rises above where it was drawn;
- Geometry's area label is shown and clear of the rectangle's sides (the run reports where it went at each width);
- the entries of Explain's key never overlap or run off the side.

Every value of every Explain control (213 states, one control moved at a time from the defaults) was also checked at the three widths, with and without Inter: no label is crossed.

### What is still crossed

The test lists these as known, each waiting for a decision; any other crossing fails it:
- **Think in Motion, "t (min)":** the time line reaches it at the end of the ride (t from 4.9 to 5), and the new case's curve ends at it.
- **Vectors at 320 px, the "0" at the origin:** there is no room for it between the "−1" under the axis, the "−1" beside it and the two axes, and the vector drawn from the origin passes it.
- **Vectors, a vector through a label:**
  - in task 2, v passes the "1" beside the y axis, and at 320 px the fitter moves the name "v" onto an axis;
  - in task 6, where u and v lie on one line, v passes "u";
  - in a wider font, the first task's u passes the "1" under the x axis.

  The fitter moves labels away from other labels but not from lines, so a vector set by the task's numbers can run through them.
- **The course labs** are not held to the check yet. A scan during this batch found 125 crossed labels there at 375 and 320 px, counted once per picture, label and line: Integrated Science 70, Quantitative 36, Physics 1 10, Physics 2 9.

## What remains

- **The third batch:** the crossings listed under "What is still crossed", which wait for the owner's choices.
- **What the check cannot see:**
  - **Shapes drawn after the text.** A line drawn across a label is not its background, so the contrast check passes it. The separate crossing check (second batch) covers the pictures listed there, not the course labs.
  - **Text over a photograph** has no single background colour and is not judged.
  - **Hover and focus colours** are not checked.
  - **States reached only by typing.** The crawl clicks but does not type, and the suites run the check mostly on states reached by clicking, so diagnostics after a finished set and most course feedback are not covered.
  - **Its contrast estimate is an approximation:** a box a little inside the text stands for the letters, and anti-aliasing is ignored. A letter partly over a shape may be judged on the wrong side by a pixel or two.
- **Fonts.** The site names Inter but does not serve it, so most visitors see their system's sans-serif. The Matrix overflow at 320 px failed the check only with a font other than Inter. The suites run with Inter and with CI's fallback, not with San Francisco, Roboto or Segoe UI.
- **People.** No one has used these pages with a screen reader (NVDA, VoiceOver) or with only a keyboard from start to finish. Automated checks cannot judge whether a name, a heading or a description makes sense when heard.
- **Left as they are:**
  - **Algorithms:** the rule that keeps "n − 1" on one line works on spaces, so a group can start or end inside parentheses, as in "dist[u] + w)". It changes nothing a screen reader hears.
  - **Cross-disciplinary:** one label in the round city still asks for the ink colour by attribute and shows the class's gray, which passes 4.5:1.
