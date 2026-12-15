# Knowledge map: roads through labels, the marks between its tabs, and the route numbering

2026-12-15. The second spot-check (`spot-check-20261126.md`) listed three points about the homepage's knowledge map in Classic at 1920 px:

- some edges run through node labels;
- stray "↗" and "·" marks sit between its tabs;
- the route numbering is out of order (10, 6, 7 …).

The owner approved fixing them on 2026-12-15. If the numbering turned out to be intentional, it was to be raised with the owner first, not changed. Each point was first confirmed in a browser; the knowledge map shows only in the Classic appearance (Paper, Atlas and Studio show the cartoon map instead).

## What was found

**Roads ran through labels, their own and others'.** Every road ran from dot to dot. A place's dot sits at the top of its label box, so a road coming up from below crossed its upper place's own label to reach the dot. Many roads also crossed the labels of places between their two ends. Counted in Classic at 1920, 1280, 1024, 375 and 320 px, over all five chapters, a (road, place) pair counts when the road's stroke goes more than 2 px inside the place's box:

| Pairs | 1920 px | all five widths |
|---|---|---|
| A road inside one of its own two places | every road | 1,240 (every road, both ends) |
| A road inside another place | 49 | 469 |

University Maths, with 25 places and 36 roads, had most of them: 34 of the 49 at 1920 px.

**The marks between the tabs came from data, with nothing to explain them.** Each chapter has a `separate` flag. A "↗" went before a map that continues the one before it (the Next step button crosses into it), and a "·" before a separate map. The site uses "↗" for links that open another page ("Start Learning ↗"), so here it read as a link. On phones the tab row wraps, and a row could end in a mark.

**The numbering "10, 6, 7" is not on the knowledge map.** The homepage map shows no numbers in any appearance. The numbers belong to the Algorithms course's route map (`courses/algorithms/core.js`, `MAP`). Read row by row, left to right, its algorithms run 1–5, then 10, 6, 7, 8, 11, 9, then 16, 15, 12, 13, 14.

- The numbers are the course order (`ORDER`). The lessons and the recommendation box call algorithms by them, for example "#15 Spanning trees".
- The rows are levels: middle school, high school, university.
- Each algorithm sits beside or below the ones it builds on, so every arrow joins neighbours: Binary search (6) under Linear search (2), Merge sort (7) under Bubble sort (3), Spanning trees (15) diagonally below Depth-first search (10), Linear search (2) beside Find the maximum (1).

So the order across a row follows prerequisites, by design. The phone version already lists each level in number order. The order is left unchanged; the owner chose to explain it (below).

**A real fault on the same route map.** "sorted: halve it" (Linear search → Binary search) and "divide and merge" (Bubble sort → Merge sort) overlapped at every desktop width from 768 to 1920 px, in Classic and in Studio. The two edges are vertical and 150 map units apart. The first label was written rightward and the second leftward, toward each other. The spot-check's own fix (`8f64854`, 2026-11-26) had moved "divide and merge" to the left of its edge, clear of the edge that comes in from Insertion sort, and into the other label.

## What changed

**Roads go around places** (`roadPath` in `assets/knowledge-map.js`).

- A road leaves its lower place at the middle of the top edge and enters its upper place at the middle of the bottom edge. It no longer runs inside its own places to reach their dots.
- If that plain S-curve keeps 5 px clear of every other place, it is drawn as before.
- Otherwise the road is routed:
  - It takes the cheapest way across an 8 px grid. A step costs its length times 1 plus a price: 1 within 10 px of another place, 30 within 5 px, and 1,000 inside a place or off the map. A diagonal step costs as much as the dearest of the cells it passes between, so no step cuts a corner.
  - The way may start and end at any side of the two places. The facing top and bottom sides cost least; a side turned away costs up to 80 px of road, and the left and right sides 30 px more.
  - The way is cut down to the fewest corners that cross no more, then drawn as a smooth curve, as round as it can be without crossing more.
  - Where every way crosses a place, the road takes the way that crosses least. That did not happen at any width tested.
- All roads of one arrangement share one grid. Routes are kept for the arrangement, so clicking a place does not route the map again.
- Place boxes stay transparent. Filling them with the page colour was tried first: a road passing behind a box then looked as if it ended there.

**The tabs** (`assets/knowledge-map.js`, `assets/home.css`). The marks are gone.

- A map that continues the one before it shows "→" before its tab.
- The tab draws the arrow itself, in its left margin, with empty alternative text. Screen readers do not read it, and a wrapped row never ends in an arrow.
- Separate maps show no mark.

**The Algorithms route map** (`courses/algorithms/core.js`). "sorted: halve it" moved to the left of its edge, as "divide and merge" did. Nothing else is to its left at that height: Depth-first search sits below it.

## Results

- **Browser.** No road crosses another place's box, and none goes more than 1 px into its own. This holds in Classic at the home-map suite's eight sizes and at 768 × 1024, in all five chapters.
- **In node,** with the places saved from the browser at 1920, 1280 and 375 px:
  - every road keeps at least 4 px from every other place;
  - routing a chapter takes 1–33 ms;
  - University Maths is the slowest.
- **In Chromium,** routing a chapter took 1–31 ms, once for each arrangement.
- **The route map.** No two of its 46 words overlap at 1920, 1280, 1024 or 768 px. The shared crossing check finds no line through a word.
- **The cartoon map has no such fault, and nothing in it changed.** Paper, Atlas and Studio show a different map with its own router (`assets/cartoon-map.js`), which draws right-angled roads around the cards.
  - In those three appearances at 1920, 1280, 768 and 375 px, none of its 60 roads crosses a card other than its own two.
  - In the map's own units, every road stays at least 12 units from every other card.
  - As a control, the same measurement found every road touching both of its own cards, at 1920 and 375 px.
  - Its suite (`scripts/test-cartoon-browser.cjs`) already checks that no road crosses an unrelated card, the two hand-drawn lanes included.

## Tests

- **`tests/knowledge-map.test.cjs`**
  - The plain S-curve, exactly.
  - Three made-up arrangements:
    - a place straight between the two ends;
    - two places side by side with a third between them, as Coordinates, Circles and Reflect & unfold stood in Contest Preparation;
    - an upper place with another right under it, both against the map's right edge, as the differential-equations places stood in University Maths at 1280 px.

    Each road starts and ends on the edges of its places, stays on the map, goes no more than 1 px into its own places, and keeps 4 px from every other place.
  - A row of places with no way between them: the road crosses straight over the row.
- **`scripts/test-home-map-browser.cjs`.** `geometry()` now checks every road in each state the suite visits: eight sizes, two addresses and five chapters.
  - The road's stroke stays off every other place's box.
  - Its middle line goes no more than 1 px into its own places.
  - The output counts the roads checked.
- **`scripts/test-algorithms-browser.cjs`.** At 1280 and 768 px:
  - no two words on the route map overlap;
  - the shared crossing check (`labelsCrossedByLines`) finds no line through a word.
- **The checks fail on the old code.** The old `knowledge-map.js` was served in place of the new one: the road check reported 298 (road, place) pairs at 1920 px over five chapters, own places included. The old `core.js` made the word check report the overlap.

## Limits

- **The checks do not judge how roads look.** They prove that no road enters a box, nothing more. Routed roads take detours, some enter a place from the side, and on phones several roads can share one corridor between two places, where they are hard to tell apart. One reviewer (the author of the change) judged this from screenshots of every chapter at 1920 and 375 px.
- **Speed was measured on a fast machine.** Routing takes up to about 30 ms per chapter on a desktop processor. A slow phone may take several times longer when it changes chapter or turns. No phone was measured.
- **Only Classic shows this map,** so only Classic is checked.
- **The two checks measure clearance differently.**
  - The node test asks for 4 px between a road's middle line and a box, measured along the axes.
  - The browser check asks only that the stroke stay off the box.
- **The arrow is untested with learners.** Whether they read "→" as "this map continues the one before" has not been asked.
- **Older browsers may read the arrow aloud.** Its empty alternative text needs Chrome 77, Firefox 128 or Safari 17.4 or later. Older ones use the plain arrow and may read it as part of the tab's name.

## The route map's numbering: the owner's choice

Across each row, the route map orders algorithms by prerequisite, so its middle row reads 10, 6, 7, 8, 11, 9. The options put to the owner:

- **(a)** Leave it as it is.
- **(b)** Add one line under the map, such as "Numbers give the course order; each algorithm sits under the one it builds on." **Recommended**: it explains the order without moving anything.
- **(c)** Renumber the course to follow the map. This would change the numbers learners already see in lessons, recommendations and saved notes. Not recommended.

The owner chose (b) on 2026-12-15.

**The wording changed before it went in.** Checked against the map, the proposed sentence said too much:

- Of the map's 12 arrows, 5 point straight down, 3 diagonally down (for example Depth-first search (10) to Spanning trees (15)) and 4 along a row (for example Find the maximum (1) to Linear search (2)).
- The middle-school row reads 1 to 5, in order.

So the line under the map (`mapOrder` in `courses/algorithms/app.js`) reads: "Numbers give the course order; each algorithm sits beside or below the ones it builds on, so a row’s numbers can be out of order."

- It shows only with the map. At 720 px and below the map gives way to a list of each level in number order, where the line would not apply, so it hides with the map (`courses/algorithms/style.css`).
- `tests/algorithms.test.cjs` checks that the map keeps the line's promise: every arrow joins an algorithm to one right beside it in its row, or in the row below and at most one column across; and some row's numbers are out of order. Moving Spanning trees two columns from Depth-first search, or Quicksort above Merge sort, makes it fail.
- `scripts/test-algorithms-browser.cjs` checks the line's text at five widths, that it sits under the map wherever the map shows, and that it is hidden on phones.
- **Limit:** no learner has been asked whether the line answers their question about the numbers. It is a small grey line under a large map, and may go unread.
