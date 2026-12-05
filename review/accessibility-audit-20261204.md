# Accessibility audit and the first four batches of fixes · 2026-12-04

The landmark and skip-link work of 2026-12-04 ran every axe-core rule on the homepage only; the other 38 pages were checked for landmarks alone. This audit checked all 39 public pages with every rule, in all four appearances. This note records:
- how the pages were checked;
- what the audit found;
- the first batch of fixes, and the problems of the same kinds found while making them;
- the shared check that now guards these rules in the browser tests;
- the second batch: labels crossed by lines, and the check that now finds them;
- the third batch: the crossings the second left on Think in Motion and Vectors, and what checking every state of those pictures found;
- the fourth batch (2026-12-05): the course labs, Vectors' zoomed-out planes and the names of short vectors;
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
- Think in Motion at five times on its slider, in the first ride and in the new case (every step since the third batch);
- every Vectors task (with the follow-up tasks, dragged endpoints and coefficients since the third batch);
- every step of the Matrix guide, once the step has played.

That was 222 checks a run (see the third batch for the count now). On the same states it also checks that:
- a number marked to hang never rises above where it was drawn;
- Geometry's area label is shown and clear of the rectangle's sides (the run reports where it went at each width);
- the entries of Explain's key never overlap or run off the side.

Every value of every Explain control (213 states, one control moved at a time from the defaults) was also checked at the three widths, with and without Inter: no label is crossed.

### What is still crossed

As the second batch left them; the third batch fixed all but the course labs. The test listed these as known, each waiting for a decision; any other crossing failed it:
- **Think in Motion, "t (min)":** the time line reaches it near the end of the ride, and the new case's curve ends at it. *Corrected in the third batch:* this record said t from 4.9 to 5. Checked at every step of the slider, the time line crosses it from t = 4.30 to 4.55 on a phone and from 4.85 to 4.90 at 1,280 px.
- **Vectors at 320 px, the "0" at the origin:** there is no room for it between the "−1" under the axis, the "−1" beside it and the two axes, and the vector drawn from the origin passes it.
- **Vectors, a vector through a label:**
  - in task 3, v passes the "1" beside the y axis, and at 320 px the fitter moves the name "v" onto an axis;
  - in task 7, where u and v lie on one line, v passes "u";
  - in a wider font, the first task's u passes the "1" under the x axis.

  The fitter moves labels away from other labels but not from lines, so a vector set by the task's numbers can run through them. *Corrected in the third batch:* this record said tasks 2 and 6. They are the third and seventh tasks: u = (2, 1) with v = (−1, 2), and u = (1, 2) with v = (2, 4).
- **The course labs** are not held to the check yet. A scan during this batch found 125 crossed labels there at 375 and 320 px, counted once per picture, label and line: Integrated Science 70, Quantitative 36, Physics 1 10, Physics 2 9. *Corrected in the fourth batch:* counted once per picture and label, in both fonts, they were 138, in 32 pictures; five of them were crossed at 1,280 px too.

## The third batch: Think in Motion and Vectors

The crossings the second batch left on Think in Motion and Vectors were shown to the owner on a second comparison page, also not kept in the repository. The owner chose the recommended option for each of the three decisions:

1. **Think in Motion: "t (min)" sits under the time numbers,** where no line reaches it: about a line below them on a wide screen, nudged down clear of them on a phone. The time line starts at y 66, under "v (m/s)", for the same reason.
2. **Vectors: the "0" at the origin is left out on a small plane.** While the plane is drawn narrower than on a 360 px screen (286 px), there is no room for it between the axes and the first numbers, which still show where 0 is. A new attribute, `data-gl-hide-below` (in px), leaves a label out while its picture is drawn narrower than that. The "0" shows from 360 px up and is left out at 320 and 340 px. A label left out this way is not listed under the picture.
3. **Vectors: names keep clear of lines, and numbers go over vectors.**
   - The names of the arrows and the target's label keep clear of the arrows, the axes, the target and the handle (`data-gl-clear`, a selector for what to keep clear of). Each tries its drawn place, then 24 places around its point, the way its arrow points first (`data-gl-spots`; a place may now be given partly in font sizes, so it moves out as the label grows). It tries every place at one size before a smaller one.
   - The numbers on the axes and the "0" are drawn after the vectors, with a halo in the plane's colour, so a vector that passes a number goes under it.

Fixed without a choice:
- **The first Vectors task** described its arrow as u, which the picture names v. The description now says "v = (3, −2)". The test checks in every state that the description and the picture name the same vectors.
- **The numbers under Vectors' x axis** sit 3 units lower (y 262 instead of 259), so their halos leave the axis whole when they grow on a phone. Hung from the axis instead (the second batch's `data-gl-hang`), the "−1" under it ran into the "−1" beside the y axis.

**Changed from the comparison page,** each found by checking every state:
- **Think in Motion's picture is 44 units taller (viewBox 600 × 380), not 20.** With 20, a 320 px phone in a wider font listed "t (min)" under the picture: it could not grow to the size of a word. The page's scan looked for crossings only. "t (min)" is drawn at y 344 and is 12 px or more at every width in both fonts.
- **A last resort for names.** In 46 of the 4,056 drag pictures (see below), the learner's vector is short and ends among u and v (the fourth task at (1, 0) and (1, 1), the sixth at a = 0, b = 0.5 and at a = 0.5, b = 0), or reaches a top or bottom corner of a 320 px plane. No place around a name's point is clear at any size there. The name then tries the same places keeping clear of arrowheads, the target and the handle only, and only then goes where any other label would. Where a line still crosses it, it gets a halo in the plane's colour, a quarter of its font size wide (`data-gl-halo`).
- **Names give way.** The fitter places short labels first. It made them avoid the place a longer label was drawn, even when that label was about to move: "your vector" pushed the "y" onto its axis (three states at 768 px) and kept the numbers from growing at 320 and 340 px. A label that keeps clear of lines is now placed after the others without being in their way.
- **Arrowheads are triangles.** The fitter first stood for an arrowhead by discs along it. The last disc reached half the head's width behind its back, which ruled out places just behind a short vector's head and sent names to the last resort, onto another arrowhead.

**Found while checking:**
- **The plane's box on a tablet or a computer.** Vectors' style limited the plane's height (460 px, 400 px under 900 px) and let its width fill the column, so the box was wider than the square drawn in it. A click or a drag maps the box's width onto the picture: a click on (5, 0) set (3, 0) at 768 px and (4, 0) at 1,280 px. The fitter also took the box's width for the picture's, so it judged labels bigger than they were drawn. The plane now limits its width (`svg.plane` in `modules/ab01/dist/style.css`), so its box is the square drawn. Phones, where the column is narrower than the limit, are unchanged.
- **The follow-up tasks** had never been checked: in three of the five, u passed the "1" on an axis at every width. They are clear now and in the test.
- **Zoomed-out planes, not fixed** (the fourth batch). A long vector in a coefficient task zooms the plane out:
  - at 320 px its numbers are drawn 6.1 to 7.8 px when it reaches 7 to 10 (68 of the 169 pairs), and 9.7 px with Inter when it reaches 12; at 375 px, 7.5 to 11.2 px when it reaches 8 to 10 (46 pairs);
  - when the plane reaches an odd number above 10 (a = b = −3, for example), it numbers every second line counting from that odd end, so no number is drawn on either axis, and the grid lines fall on odd values (12 pairs).

  Both were there before. Fixing them means choosing how many numbers a phone shows, so they wait for a decision. The test checks these states for crossings, names and arrowheads, but not the size of their numbers. *Fixed in the fourth batch.*

### How it was checked

- **Every task as it opens,** the 8 tasks and the 5 follow-up tasks, at 320, 340, 360, 375, 414, 768, 1,024 and 1,280 px, with Inter and without (208 pictures): no label crossed, no name on an arrowhead, nothing listed under a plane, no halo needed. Every name and number is 12 px or more.
- **Every state a learner can drag or set:** each of the 13 × 13 endpoints of the three tasks with a handle, and each of the 13 × 13 coefficient pairs of task 6, at 320 and 375 px with Inter and without, at 768 px with Inter and at 1,280 px without (4,056 pictures):
  - No label is crossed, nothing is listed under a plane and nothing runs off it. 46 pictures needed the last resort and a halo.
  - Of their 10,116 names, 9,987 are 12 px or more and 127 are 9.5 to 12 px, nearly all of them "your vector" ending near the left or right side of a phone's plane, most at 320 px without Inter. At 320 px without Inter, where the learner's vector ends next to the target in the top right corner, "w (5, 5)" is drawn 8.3 px (a = 1.5, b = 1) and "au + bv" 9 px (a = 2.5, b = 0.5); neither is a word, so the test lets them go to 8 px there.
  - **Names on arrowheads, at 320 and 375 px only:** in 9 of the 46 pictures the name's halo lies over the edge of an arrowhead beside it: "your vector" in the fourth task at (1, 1), and at (1, 0) at 375 px; "au + bv" at a = 0, b = 0.5. The arrowheads still show which way they point. The test lists these as known (the fourth batch); any other name on an arrowhead fails it. *Fixed in the fourth batch.*
- **Think in Motion** at all 101 steps of its slider, in both stages, at 375, 320 and 1,280 px, in both fonts: no label crossed, "t (min)" 12 px or more, nothing listed under the picture.
- **Clicks** on drawn grid points at 320, 375, 768, 1,024 and 1,280 px set those points.
- **Boxes that still touch:** the boxes of the "−1" under the x axis and the "−1" beside the y axis touch near the origin, and on a wide screen so do those of the "2" beside the y axis and the name "v" in task 3. They overlap by less than the 15 % the fitter and the test allow; the letters do not touch.

The phone-graph suite now also runs, at 375, 320 and 1,280 px, and for Vectors at 768 px:
- Think in Motion at every step of its slider in both stages, checking each picture as it checks the others (sizes, overlaps, nothing lost), and that "t (min)" is 12 px or more and nothing is listed under the picture;
- Vectors: every task and follow-up task; 15 endpoints in each task with a handle, clicked with the mouse on their drawn grid points (each click must set that endpoint); and 11 coefficient pairs. In each it checks that no name lies on an arrowhead (its marker's triangle), that the description names the vectors drawn, that the numbers under the x axis leave it whole, and that the "0" shows exactly when the plane is 286 px or wider.

The list of known crossings is now empty: any crossing fails. A run checks 1,683 pictures and makes 1,050 crossing checks (222 before); it passes with Inter and without. The names on arrowheads listed as known were met five times with Inter ("your vector" three times, "au + bv" twice) and four times without.

## The fourth batch: the course labs, zoomed-out planes and short vectors' names

The three things the third batch left were shown to the owner on a third comparison page, also not kept in the repository. Before it was made:
- the course labs were scanned again at 320, 375 and 1,280 px, with Inter and without;
- the numbers of Vectors' sixth task were measured at each of its seven zoomed-out ranges, at five phone widths;
- the four tasks with a handle were drawn in every state at 320 and 375 px with Inter (1,352 pictures).

### What the scan found

At 320 and 375 px, in either font, 138 labels in 32 course-lab pictures were crossed by a line. Each is counted once per picture and label over all the states drawn (each lesson's defaults, each slider at both ends, each investigation). Five of them were crossed at 1,280 px too. By kind:
- 60 notes in illustrations (Integrated Science 55, Physics 1 5), such as "in water" beside a beaker or "exercise" over the stretch of a pulse curve it names (the first decision);
- 44 words and numbers in boxes and on carts, too wide for them at 12 px;
- 23 numbers along an axis and ticks;
- 10 circled markers, whose halo was 90 % opaque: the check does not count such a halo;
- 1 cross for a magnetic field into the screen, drawn as the character "×".

### The decisions

The owner chose the recommended option for each.

1. **Course labs: a halo for a note a line crosses, where it was drawn.** On a phone the fitter grows a note to 12 px, and it reaches the beaker's wall or the curve. Moving such notes was tried on 10 pictures. In 2 a note then seemed to name something else ("in water" over "cabbage juice", and "exercise" above the frame, away from its stretch of time), and 4 notes found no clear place anyway. A halo does not change what a note points at.
   - Every course picture now names the colour behind it (`data-gl-halo="#fcfbff"` on the svg, from `graphic()` in `assets/course-models.js`). After fitting, the fitter gives each label whose box a line runs through a halo in that colour, a quarter of its font size wide, so the lines drawn before it go under it near its letters.
   - It counts the same strokes and thin bars as the crossing check, faint grids included. A label drawn on a shape of its own (a badge, a holder) does not count that shape's outline.
   - The cost: a line still shows in the gaps between letters, and a note over a curve hides a short stretch of it.
2. **Vectors: fewer numbers on a zoomed-out plane, each at 12 px.** The sixth task zooms the plane out to reach a long vector, as far as 13. Every grid line kept its number, so on a phone the fitter shrank them all together: to 6.1 px at 320 px when the plane reached 10.
   - Each number now has a level (`data-gl-thin`): 0 on every grid line, 1 on every second, 2 on every fourth, counted from 0. Where one of them cannot keep 12 px, the picture is fitted again without level 0, then without level 1. The highest level used still leaves at least two numbers on each side of the origin.
   - The widths are measured in the page's font. A number is shown every:

     | The plane reaches | 320 px | 375 px | 768 px and 1,280 px |
     |---|---|---|---|
     | 7 | 2 units | 1 unit | 1 unit |
     | 8, 9 or 10 | 2 | 2 | 1 |
     | 11 | 2 | 2 | 2 |
     | 12 | 4 with Inter, 2 without | 2 | 2 |
     | 13 | 4 | 2 | 2 |

     Past 10 the grid lines are 2 units apart, so there every 2 units is every line. Every number is 12 px, and each axis has at least six. The comparison page, which estimated the widths, expected every 4 units from 10 up at 320 px.
3. **Vectors: a short vector's name stays next to its own arrow.** The third batch's last resort put 5 names over another arrow's head and 6 on their own arrow's shaft under a halo, in the 1,352 drag pictures at phone widths with Inter.
   - A name never lies on its own arrow, and is never nearer another arrow than its own by more than a quarter of its font size (`data-gl-own`, a selector for its arrow). Only where it goes as any other label would, the last resort, may it break this.
   - Where none of its places is clear of all its lines, it tries them again clear of the arrows, the axes' arrowheads, the target and the handle only (`data-gl-soft`). There it may cross an axis, under its halo, and cover one number on an axis, which is then left out (`data-gl-yield` on the numbers, `data-gl-yielded` on the one left out).
   - Next it tries places further out, 1.2, 1.8 and 2.4 font sizes beyond its point (`data-gl-far`), clear of all its lines.
   - Then, as in the third batch, it tries its places clear of arrowheads, the target and the handle only: first where it covers no number, then where it covers one. Last, it goes where any other label would.

   A name never makes more than one number give way. Only the names of arrows do this; the numbers and the target's label are placed as before.

### Fixed without a choice

- **Words in boxes.** A box is drawn to hold its words at 12 px on a phone:
  - Quantitative, lesson 8 (a positive test, in counts): the boxes are 64 units tall and at least 110 wide, with the word over the number, each drawn on its box (`data-gl-within`) so that it grows only as far as it stays inside; the branches are drawn first; the picture is 322 units tall.
  - Physics 1, lesson 3: each cart is 110 units wide, with its label drawn on it the same way.
  - Integrated Science, lesson 12 (copying a recording): each file shows two numbers, one a line ("0.00," over "0.25 …"; four on two lines before), in a box 64 units tall; the picture is 312 units tall.
- **Numbers along an axis.** The minutes under the graphs of Integrated Science's pulse after exercise (lesson 17) and dark and bright surfaces under a lamp (lesson 23) hang from the axis (`data-gl-hang`), as the time numbers on Think in Motion do. On Quantitative's line graphs the numbers are ticks (`data-gl-tick`): on a phone each only slides along its axis, and other labels no longer push it onto the axis.
- **Circled markers** have an opaque halo in the picture's colour, a quarter of their size wide: at least 2.75 px on a phone.
- **The magnetic field's crosses** (Physics 2, lesson 4) are drawn as two strokes each: they are part of the drawing, not labels.
- **Lines drawn after a label** went over its halo. They are now drawn before it: the counts tree's branches; the grid and axes of Quantitative's line graphs; the bowls under their labels (Integrated Science, lesson 5); the drawings under the dish's and the crystals' labels and scale bars (lesson 21); the rays from the bulb under the sheets' labels (lesson 23).
- **Vectors at a range of 11 or 13.** Past 10 the plane drew a grid line every 2 units counting from the odd end, and a number only on even values, so neither axis had a number. The grid lines and numbers are now counted from 0.

### Changed from the comparison page

- **A light label gets no halo.** The contrast check measures a label with a halo against its halo. A white numeral on a badge, or a label in a night sky, would fail it there. A label too light to read on the picture's colour (4.5:1, or 3:1 for large text and for a symbol with no letter or digit) now gets no halo; the pictures where such a label was crossed were redrawn (below).
- **The other 22 pictures.** The page tried the halo on 10 of the 32 pictures. In the rest, and in some of the 10, a halo was not the right fix: a label's letters reached another label or ran out of its box, a line was drawn after it, the label was light, or a halo would have hidden part of the data. These pictures were redrawn instead:
  - Integrated Science, investigations:
    - lesson 2 (heating crushed ice): bare minutes under the axis, with "minutes" under them. At 320 px "minutes" moves over the end of the axis, under the curve (`data-gl-spots`), where the safety note under the picture leaves it no room.
    - lesson 5 (a balloon on a bottle): the note on the particles sits between the bottles and the scale bar; the picture is 322 units tall.
    - lesson 10 (the Moon each evening): the directions sit further under their ticks, and "east" and "west" start at the picture's edges.
    - lesson 11 (dots that match their background): each sheet's name is over it and its count under it; the steps sit lower; the picture is 306 units tall.
    - lesson 19 (energy from burning fuel): the scale's display is 11 units to the right.
    - lesson 21 (salt crystals from evaporation): the key sits further under the scale bar.
  - Integrated Science, labs:
    - lesson 5 (particles of a substance): each letter is drawn on its atom, and the notes under a molecule are a line every 30 units.
    - lesson 7 (seafloor age): the age axis is on the left edge.
    - lesson 13 (energy at each level of a food chain): each level's name and energy on a line over its bar.
    - lesson 16 (a Punnett square and counted offspring): each bar's name and share on two lines over it.
    - lesson 18 (a species' band on a mountain): the heights left of the mountain, the key under it; the picture is 330 units tall.
    - lesson 20 (temperatures before and after mixing): each reading beside its thermometer, the energy moved on a line under the names; the picture is 330 units tall.
    - lesson 21 (making an ionic compound): "1 electron each" on two lines.
  - Physics 1, lesson 6: "Probe" and "h = … m" on two lines.
  - Physics 2:
    - lesson 1: "Heat in" over its value;
    - lesson 2: the probe's circle has a radius of 14 units (12 before) and is drawn just before its sign;
    - lesson 4: the loop is drawn round the middle row of crosses, and its area label sits between the loop and the bottom row.
  - Quantitative, line graphs: the y axis's title reads across, over the top of the axis. Turned up the side, at 12 px it had no room between the picture's edge and the numbers.
- **Measured thresholds** for the numbers on a zoomed-out plane (the second decision, above).
- **One number, not two.** Checking every drag state in the wider font found "your vector" covering two numbers on the y axis at 320 px (tasks 2, 4 and 5, the endpoint at (4, 6)). The stage that keeps clear of arrowheads only had no limit. It now lets a name cover one number, as the earlier stage does.

### What the own-arrow rule cost

Against main, over the 1,352 drag pictures at 320 and 375 px in each font:
- **With Inter,** 7 names are smaller and none larger, all at 320 px: "your vector" at (−4, 6) in tasks 2, 4 and 5 (12 to 10.4 px); in task 4, "your vector" at (1, 2) (9.7 px), and u at (4, 2) and (6, 3) (10.4) and at (5, 2) (11.2). The smallest name is 9.7 px, as before.
- **In the wider font,** 7 are smaller and 5 larger. Smaller, all at 320 px: "your vector" at (−4, 6) and (5, 6) in tasks 2, 4 and 5 (12 to 9.7 px), and u in task 4 at (5, 2) (10.4). Larger, back to 12 px: at 320 px, "your vector" at (−5, −6) in tasks 2, 4 and 5 and "au + bv" at a = 0.5, b = 0; at 375 px, "your vector" at (1, 1) in task 4. The smallest is 8.3 px, as before.
- **Numbers left out:** one number in each of 12 pictures with Inter and 18 in the wider font; the comparison page expected 12 with Inter. On wider screens, 4 at 768 px and 2 at 1,280 px.
- **What it bought:** no name lies on its own arrow (6 pictures with Inter and 18 without, before), over an arrowhead (5 and 4) or nearer another arrow (77 and 87). Pictures where a name has a halo: 7 with Inter and 13 without (14 and 26 before).

### How it was checked

- **The course labs,** as the phone-graph suite draws them: 259 pictures at each width (Integrated Science 124, Quantitative 48, Physics 1 44, Physics 2 43), at 375, 320 and 1,280 px, with Inter and without. No label is crossed; no number hung under an axis rises into it; every label passes the contrast check against what is behind it.
  - **Halos:** with Inter, the fitter gave 722 labels a halo at 375 px, 786 at 320 px and 48 at 1,280 px (602, 269 and 51 in the wider font). A line runs through the letters of few of them: 12 at 375 px, 18 at 320 px and 3 at 1,280 px with Inter (13, 19 and 3 in the wider font), counted with the halos taken off. They are the notes the first decision is about, such as "in water", "exercise" and "melting: about 4 minutes", with the lens's "Image" and "Object" and the torque's "r = 0.5 m". For the rest a line reaches the box but not the letters, most often a grid line or an axis beside a number; there the halo can hide only what passes within an eighth of the font size of a letter.
- **Vectors:** the 4,056 drag pictures of the third batch again (each 13 × 13 endpoint of the three tasks with a handle, and each of the 13 × 13 coefficient pairs of task 6, at 320 and 375 px in both fonts, at 768 px with Inter and at 1,280 px without):
  - no label is crossed, and no name lies over an arrowhead, on its own arrow or nearer another arrow;
  - no name makes more than one number give way;
  - on the 516 zoomed-out pictures every number is 12 px, and each axis has at least six, evenly spaced and on grid lines. Before, at 320 and 375 px with Inter, 120 of the 148 zoomed-out pictures with numbers drew them under 12 px, and 24 drew none.
- **The phone-graph suite** now also:
  - checks the course labs for crossings at its three widths, with an empty list of known crossings, and checks that no number hung under an axis rises into it;
  - draws seven more coefficient pairs in Vectors, whose planes reach 7 to 13, and checks there that on a phone every number is 12 px, each axis has at least four, and they are evenly spaced on grid lines;
  - checks every Vectors state it draws for a name on its own arrow, a name nearer another arrow, and a name that makes more than one number give way. The list of names known to lie on an arrowhead is gone: any fails the test.

  A run checks 1,711 pictures and makes 1,090 crossing checks (1,683 and 1,050 before); it passes with Inter and without.
- **Before and after:** one image per picture in `review/accessibility-batch4-20261205/`, each drawn in the state, width and font where most of its labels were crossed: main on the left, its crossed labels ringed in red, and this batch on the right. The folder's README lists them.

## What remains

- **The course-lab illustrations.** The first art batch (2026-12-05, [course-art-20261205.md](course-art-20261205.md)) redrew the 19 pictures of real things and passed the same checks afterwards. It added a check that every drawn object reaches 3:1 against the paper by its outline or its fill (WCAG 1.4.11), `faintObjects()` in `scripts/accessibility-audit.cjs`, which the phone-graph suite runs on every course picture. The second art batch (same day, same record) changed 13 of the 20 schematic diagrams and fixed a blind spot of the crossing check: an outline drawn as stroked shapes covered by white ones counted as hidden, though its outer half shows. `labelsCrossedByLines()` now also tests points near either edge of a stroke, and the phone-graph suite checks it first on a made-up picture.
- **Halos.** A line still shows in the gaps between a haloed label's letters, and a label over a curve hides a short stretch of it. No one with low vision has looked at them.
- **What the check cannot see:**
  - **Shapes drawn after the text.** A line drawn across a label is not its background, so the contrast check passes it. The separate crossing check (second batch) covers the pictures listed there and, since the fourth batch, the course labs.
  - **Arrowheads.** The crossing check reads strokes, not markers, so a label over an arrowhead passes it. The Vectors test checks its names against arrowheads; other pictures with arrowheads are not checked. A one-off look during the third batch, at the course labs as the phone-graph suite draws them, at the other pictures it checks as they open, at Explain's six subjects and at the Matrix guide's seven steps, at 375, 320 and 1,280 px, found no label over an arrowhead. States reached with a slider, and pages outside the suite (Cross-disciplinary, Algorithms, the cartoon map), were not looked at.
  - **Text over a photograph** has no single background colour and is not judged.
  - **Hover and focus colours** are not checked.
  - **States reached only by typing.** The crawl clicks but does not type, and the suites run the check mostly on states reached by clicking, so diagnostics after a finished set and most course feedback are not covered.
  - **Its contrast estimate is an approximation:** a box a little inside the text stands for the letters, and anti-aliasing is ignored. A letter partly over a shape may be judged on the wrong side by a pixel or two.
- **Fonts.** The site names Inter but does not serve it, so most visitors see their system's sans-serif. The Matrix overflow at 320 px failed the check only with a font other than Inter. The suites run with Inter and with CI's fallback, not with San Francisco, Roboto or Segoe UI.
- **People.** No one has used these pages with a screen reader (NVDA, VoiceOver) or with only a keyboard from start to finish. Automated checks cannot judge whether a name, a heading or a description makes sense when heard.
- **Left as they are:**
  - **Algorithms:** the rule that keeps "n − 1" on one line works on spaces, so a group can start or end inside parentheses, as in "dist[u] + w)". It changes nothing a screen reader hears.
  - **Cross-disciplinary:** one label in the round city still asks for the ink colour by attribute and shows the class's gray, which passes 4.5:1.
