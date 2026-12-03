# Course graphs on phones · 2026-12-03

Both spot-checks (2026-11-25 and 2026-11-26) left one item open: on phones, chart labels shrink to 5–9 px. This note records:
- how the problem was measured;
- what changed;
- what remains.

## Measuring it

A script walked every step of every lesson at 375 px and measured each label's size on screen. It covered the ten courses built on the shared course engine, the field projects, the Intuition Lab activities and every public page. Sideways-scrolling boxes that hold a picture were recorded as well.

**Courses that were already fine:** Pre-Algebra, Algebra I, Geometry, Algebra II and Basic Logic. Their lesson graphs draw labels at 13.8 px or more.

**Courses that were not:** almost all the small labels came from one shared component, the course graph (`svg.course-model-graph`), as used by:
- Integrated Science: lab graphs and classroom drawings;
- Quantitative Reasoning;
- Physics 1 and 2.

These graphs are drawn on a fixed 520 × 300 picture, which shrinks with a narrow screen. A label drawn at 12 units shows at about 7 px.

**Baseline at 375 px:**
- 90 different graphs;
- 57 with a label under 11 px, the smallest 5.8 px;
- 6 with labels covering one another;
- 4 with labels outside the picture.

The phone rule that enlarges ticks and axis titles caused the overlaps, which were already there.

**Why simple enlargement fails.** Making every label bigger on phones turned 6 overlapping graphs into 22, and 4 graphs with labels outside the picture into 12. The classroom drawings, in particular, hold sentence-long notes.

## What changed

**`assets/graph-labels.js`.** A small script fits each course graph's labels to the space it is shown in. It runs on screen only; the drawing code, saved records and exports are unchanged.
- **Small labels grow** towards 12 px, as far as they fit inside the picture without coming within 1.5 units of another label.
  - A label that would cross an edge is first moved back inside.
  - A label that still does not fit may be nudged a little.
- **Axis ticks** only slide along their own axis, as charts do at a crowded corner, and may shrink to 9 px. They are never moved off their values.
- **Axis titles** may shrink. A rotated title that crosses an edge moves back inside as a whole.
- **Long notes**, and words that cannot reach a readable size, move into a numbered list under the picture.
  - A circled-letter marker (Ⓐ, Ⓑ …) stays where the note was, at a free spot. Letters avoid confusion with the drawings' own numbered steps.
  - Lines of one note stay together, with their line breaks.
- **Wide screens:** nothing grows. A label that leaves the picture or covers another is still fixed; one Integrated Science graph had a label outside the picture at a control's extreme.
- **Performance.** With the CPU slowed 4×, fitting a graph takes 8–11 ms at the median. The DNA alignment, the slowest, takes 45 ms.

**Graph changes:**
- **The DNA alignment** (Integrated Science, lessons 14–15) has its own phone layout. On phones it shows 25 positions to a row in larger letters, still the same 100 positions. At 50 to a row each letter was about 6 px.
- **The long-run growth graph** (Quantitative Reasoning, lesson 6) has a wider left margin, so its tick values clear the axis title.

**New test: `scripts/test-phone-graphs-browser.cjs`**, added to the browser layout job in CI.
- **What it draws:** every lab graph and classroom drawing of the four courses, at its default settings and at both ends of each control. That makes 777 graph renders at 375 px, 320 px and 1280 px.
- **What it checks:**
  - no labels cover one another;
  - no label leaves the picture;
  - no hidden label is missing from the list under its picture;
  - minimum sizes are 9 px at 375 px (9.5 px for words), 8 px at 320 px (9.5 px for words) and 11 px at 1280 px;
  - wide screens show no list.

## Results at 375 px

| | Before | After |
| --- | --- | --- |
| Graphs with a label under 11 px | 57 of 90 | 4 of 90 |
| Smallest label | 5.8 px | 7.8 px (the digit 8 in the pulse drawing) |
| Graphs with labels covering one another | 6 | 0 |
| Graphs with labels outside the picture | 4 | 0 |

## Gaps

- **Other pictures.** Only the course graph is covered. The phone sweep still found small labels in:
  - Coordinate Geometry's plots (7.6–8.2 px);
  - the Algebra explanation plot (5.1 px);
  - Think in Motion (5.6 px);
  - the Linear Algebra vector plane (7.5 px);
  - the Algorithms flowchart and route map (9.4–10.3 px, and they scroll sideways);
  - Probability and Number Theory (10 px);
  - the Geometry project (9.6 px).
  Each draws its own picture, so each needs its own change.
- **Label collisions only.** The fitter does not see lines and shapes, so a grown label can sit on part of a drawing. A light halo or moving such labels is left for a later pass.
- **No learners.** The test checks sizes and overlaps. Whether learners find the numbered list under a drawing easier to read than small labels in it has not been tried.
- **Lab settings.** The test draws each control at its default and its ends. Settings in between, and combinations of two controls, were sampled only by the walk.
- **Test width.** The test draws graphs in the page's main column. Inside a lesson card the picture is a little narrower, which is why the walk found a 7.8 px digit that the test, drawing the same picture slightly wider, measured at 9 px or more.

## Update, later on 2026-12-03: the other pictures

**Which pictures.** Seven more pages draw their own pictures. They now opt in to the same fitter by marking the picture `data-fit-labels`:
- Coordinate Geometry's plot;
- the Algebra explanation plot (`/explain/`);
- Think in Motion's graph and track;
- the Linear Algebra vector plane;
- the lab pictures of Probability, Number Theory and Discrete Mathematics.

**What changed in the fitter.**
- **Inferred ticks.** These pictures do not mark their axis ticks, so a number with a short unit in a row or column of three or more such numbers is treated as a tick. It only slides along its axis and keeps one size with the others. Course graphs mark their ticks and are not affected.
- **Pictures redrawn in place.** A picture whose labels are replaced inside the same `svg`, as Think in Motion does when a slider moves, is fitted again. The fitter's own markers do not set this off.
- **Nudges.** A short label may move up to about one and a half letter heights to find room.
- **Fingerprint.** `graph-labels.js` is now fingerprinted like the other shared assets, so browsers do not keep an old copy.

**Wide screens too.** Several of these pictures had small labels on a desktop as well, because they are shown smaller than they are drawn. At 1280 px:
- Probability and Number Theory labs: 8.5 px;
- the explanation plot: 9.2 px;
- Think in Motion: 10.4 px.

Labels under 12 px on screen now grow on any screen width.

**Results, as each page first opens:**

| Page | 375 px before | 375 px after | 1280 px before | 1280 px after |
| --- | --- | --- | --- | --- |
| Coordinate Geometry plot | 8.2 | 12 | 14.9 | 14.9 |
| Explanation plot | 5.1 | 12 | 9.2 | 12 |
| Think in Motion graph | 5.6 | 12 | 10.4 | 12 |
| Linear Algebra vector plane | 7.5 | 12 | 13.8 | 13.8 |
| Probability lab | 10.1 | 12 | 8.5 | 12 |
| Number Theory lab | 10.1 | 12 | 8.5 | 12 |
| Discrete Mathematics lab | 13.8 | 13.8 | 11.6 | 12 |

The table gives the smallest label in px. No labels overlap or leave a picture at 320, 375 or 1280 px. The phone test now covers these seven pages as well: 801 pictures in all.

**Gaps.**
- **First view only.** The test checks these pages as they first open. Moving sliders and pressing buttons was sampled by hand (three settings on each page), and one state stays small: in the explanation plot, when the vector lies on the x-axis, the "T(v)" label is squeezed between the enlarged ticks, at 9 px at 375 px and 7 px at 320 px.
- **Algorithms.** The flowchart and route map still scroll sideways on phones. Their labels sit inside boxes and cannot simply grow, so they need their own phone layout.

## Update, later on 2026-12-03: Algorithms on phones

The last item: the Algorithms flowcharts and route map scrolled sideways on phones, and "the step a learner needs can start off screen" (spot-check-20261126.md).

**Route map.**
- On screens up to 720 px wide, the 920-unit map, which scrolled about three screens sideways, is replaced by a list of the same map, by level.
- Each algorithm is a button that opens it, in number order within its level. The map's own columns run 10, 6, 7 …, which the spot-check had flagged.
- Under each button is a "Leads to" line naming the algorithms its arrows point to, with the arrow's label. The current algorithm is marked, and the suggested next one has a badge.
- Wider screens keep the drawn map.

**Flowcharts.**
- **Size.** On phones the 16 hand-laid flowcharts are now shown at their full size, where they were shrunk to 85%. Box text is 12.5 px and branch labels 11 px; at 85% the labels were 9.4 px. They still scroll sideways where they are wider than the screen.
- **Why the step went off screen.** Every step redraws the flowchart, and a redraw sent the scroll back to the left edge.
- **Follow.** A redraw now keeps the scroll position, then moves only as far as needed to show the current box. A box wider than the screen is centred, so its words are in view. A different algorithm starts from the left.

**Test.** The phone test now opens all 16 algorithms from the list at 375 px and runs up to 25 steps of each, answering predictions along the way: 369 steps. At every step, the current box must be in view and the flowchart text at least 11 px. It also checks:
- that the drawn map is hidden;
- that each level lists its algorithms in number order;
- that the page does not scroll sideways.

**Gaps.**
- **Still sideways.** The flowcharts still scroll sideways on phones. A learner who wants to see a whole branch, or to choose a box in a "pick the next box" question, still scrolls.
- **Not redrawn.** Redrawing the 16 flowcharts for a narrow screen remains possible future work.
- **Tablets.** Screens between 720 and 860 px still scroll the drawn map a little.
