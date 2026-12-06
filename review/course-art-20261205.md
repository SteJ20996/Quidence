# Course pictures redrawn: art batches 1 and 2 · 2026-12-05

The repository owner asked for the art of the course pictures to be improved, starting with the illustrations of the course labs. This record covers the survey, the owner's choices and both batches: first the 19 pictures that show real things, redrawn in one style, with a new automated check that every drawn object can be seen; then the 20 schematic diagrams (see [Art batch 2](#art-batch-2-the-diagrams)).

## The survey

The four courses with labs draw 65 pictures in their default states (Integrated Science 40, Quantitative Reasoning 12, Physics 1 6, Physics 2 7). They are of three kinds:
- **Charts (26):** graphs of data or of a model. Left alone: their style was settled by the accessibility batches.
- **Schematic diagrams (20):** Integrated Science labs 6, 7, 10, 13, 15, 16, 19, 20, 21; Quantitative Reasoning lab 8 (the counts tree); Physics 1 labs 2, 3, 4, 6; Physics 2 labs 1, 2, 3, 4, 5, 7.
- **Illustrated scenes (19):** the 16 Integrated Science investigations (lessons 1, 2, 5, 6, 9, 10, 11, 12, 16, 17, 19, 20, 21, 22, 23, 24) and Integrated Science labs 3 (air over a mountain), 5 (water particles) and 18 (a species' band on a mountain).

What was weak:
1. **Objects that needed their label to be recognised:** the wrist and fingers (lesson 17), the toy car (lesson 9, a red rectangle), the hot plate and stirring rod (lesson 2), the ring stand and tea light (lesson 19), escaping gas drawn as "( )" (lesson 6), phones as plain rectangles (lesson 12).
2. **No common drawing language:** outlines from 1 to 3 px in four colours; glass thick and dark in one picture and thin in the next; some objects flat and dark, others pale.
3. **Physics diagrams that drop the conventions of a textbook:** forces floating above and below a cart instead of acting on it, a lens drawn as a line with no rays, a heated sample as a box.
4. **Composition:** small subjects in large empty frames, labels far from what they name.
5. **Colour:** purple and teal, the colours of data and models, used for things (a balloon, a bottle cap), so colour did not separate data from objects.

## The owner's choices

A comparison page showed two styles on four investigation scenes and the physics conventions on two labs. The owner chose:
1. **Style A, "ink outline and light tint":** every object outlined in ink with a light tint of its material, and a white highlight on glass. Purple and teal are kept for data, models and notes. (Style B drew objects with fills and no outlines; to reach 3:1 against the paper its fills had to be darker, and pale things such as ice and glass could not be pale.)
2. **Physics diagrams to textbook conventions:** forces from the centre of the cart on a hatched ground, a biconvex lens with its three principal rays. This is the second batch.
3. **Two batches:** first the 19 scenes, then the 20 diagrams.

## The drawing kit

The style is one set of functions, `M.art` in `assets/course-models.js`, used by the investigations (`assets/science-investigations.js`) and the labs (`assets/science-models.js`):
- **Ink and materials:** one ink, `#263c5b`, and a table of 42 material colours (glass, water, ice, metal, steel, wood, skin, rubber, foam, rock, grass, sand, sea and more).
- **`paint(material)`:** a fill of the material inside an ink outline 2 units wide (1–1.5 for small parts).
- **`tint(material)`:** a colour inside an outlined object that is not needed to see it (the contents, a texture, a glow), marked `data-tint`.
- **Shared objects:** glass in two layers (the tint behind what it holds, the outline and one highlight in front), a thermometer with its red column, a stirring rod, a thick bar for arms and stands (`band`), fingers (`limb`, `nail`), a candle flame and a digital display.
- **`scene(body, ground)`:** wraps the drawn part of a picture, marked `data-scene`, with the colour under it as `data-ground` when it is not the paper. Axes, labels, scale bars and data stay outside it.

## What changed in each picture

Sizes and scales are those in `review/integrated-science-illustrations-20261115.md`; none changed.

| Picture | Before | Now |
| --- | --- | --- |
| Lesson 1 microscope | A dark silhouette | Arm, base, stage, slide, objective, tube, eyepiece, focus knob and lamp each outlined; the field of view ringed in ink, its cells tinted the yellow-brown of a stain |
| Lesson 2 heating ice | A dark slab for the hot plate; a rod as a line | A hot plate with its dial and light, a beaker with spout and marks, ice pieces, a glass rod and the kit thermometer |
| Lesson 5 balloon on a bottle | A purple balloon; the bowls as boxes; purple labels | Glass bowls with the water in front, a clear bottle and an orange rubber balloon; labels in grey instead of purple |
| Lesson 6 soda bottles on scales | A teal cap; gas as "( )" | A red cap, the half tablet in the water, scales with a steel platform and display; escaping gas drawn as bubbles leaving the open bottle |
| Lesson 9 toy car and cup | The car a red rectangle 16 units long at true scale | Books, a wooden ramp, a meter stick, and an inset that shows the car and cup three times larger with a 5 cm scale bar |
| Lesson 10 evening Moon | A plain strip of ground under the sky | Rooftops and trees along the horizon; the Moon's dark part tinted and each disc outlined against the sky |
| Lesson 11 paper dots | The dots that match their sheet had edges too faint to find | Each dot keeps its camouflage colour but has an edge that contrasts with its own sheet, so it can be found and counted |
| Lesson 12 copying a recording | Phones as rectangles; files as boxes | Phones with a screen, speaker slot and record dot; files with a folded corner |
| Lesson 16 coin tosses | Grey discs | Metal coins with a rim; the tally card ruled like an index card |
| Lesson 17 pulse | A tan bar with two strokes for fingers | A forearm palm up with a thumb and creases, the other hand's two fingers below the thumb, and a stopwatch with a dial |
| Lesson 19 soda-can calorimeter | Lines for the ring stand; a box for the tea light | A ring stand on its plate, a can with a label and the water drawn as a cut-away, the kit thermometer, a tea light with a flame, and the cooled candle on a scale |
| Lesson 20 mixing water | Thermometers with only a bulb | Foam cups with a rim, one inside another with a lid; thermometers whose red columns follow the readings |
| Lesson 21 salt crystals | Ions without an edge; a plain dish | A glass dish with a highlight, crystals outlined, the ions outlined in the key and in the layer |
| Lesson 22 glow sticks | Square-bottomed glasses | Rounded glasses with a water line; the bright stick and the dim one outlined |
| Lesson 23 lamp over two sheets | A lamp of thin lines, with no desk | A wooden desk, a lamp with an arm, a steel base, a shade and a bulb, the light's rays, and the thermometer bulbs seen end-on under the sheets |
| Lesson 24 cabbage juice | Cups as outlines; the key's swatches loose | Clear cups with a glass tint above the juice; the colour key framed in ink and its swatches ruled |
| Lab 3 air over a mountain | The cloud drawn inside the rock (see below) | The cloud above the windward slope from the cloud base, rain on that slope, the windward slope green and the dry far side tan, the sea at the coast |
| Lab 5 water particles | Teal particles without edges | The same model colours, each particle and atom outlined; the box outlined |
| Lab 18 species' band | The band's shapes without edges | The mountain in rock; the band after warming outlined in teal; the band today tinted |

How much changed varies. Lessons 1, 2, 6, 9, 17, 19 and 23 and lab 3 look different; lessons 16, 20, 21, 22 and 24 and labs 5 and 18 mostly gained outlines and consistent line weights; lessons 5, 10, 11 and 12 are in between. Before-and-after images of all 19, at a desktop width, are in `review/course-art-20261205/` (main on the left, this batch on the right; the folder's README lists them).

## Found while redrawing

- **Lab 3 drew its cloud inside the mountain.** The cloud was a shape from the cloud base up to the crest's height, so most of it lay inside the rock, and the rain streaks fell through the rock under it. It is now drawn in the air above the windward slope, from the cloud base to 16 units under the crest, with rain falling on the slope under it. The description now says which slope is wet and which is dry. At a low range (0.5 km), where the crest is under the cloud base, there is no cloud, as before, and both slopes are drawn as dry rock.
- **Lesson 9's car was 16 units long at true scale** in a 520-unit picture, about 11 px on a phone: a red dash. The inset shows it three times larger, with its own scale bar, and the description says so.
- **Purple and teal for things.** The balloon (lesson 5) was purple and the bottle cap (lesson 6) teal, the colours that elsewhere mean data or a model. Both are now drawn in their material, so purple and teal in these pictures again mean data, models and notes.
- **Paper dots in lesson 11** were meant to be hard to see against their own sheet, which a contrast check would flag as a failure. They keep their colour, which is the point of the activity, but each has an edge that contrasts with its own sheet: the edge makes the dot findable without making it stand out in colour. This is a judgement about the activity, and a teacher may see it differently.

## The object check

`faintObjects()` in `scripts/accessibility-audit.cjs` lists the shapes in a scene that are too faint to see (WCAG 2.2 success criterion 1.4.11, non-text contrast, 3:1):
- **What it reads:** every path, rectangle, circle, ellipse, polygon, polyline and line inside a `data-scene` group.
- **When a shape passes:** its outline (at least 1 unit wide) or its fill reaches 3:1 against the ground under it, with its own opacity and its groups' taken into account. The ground is the nearest `data-ground`, or the picture's paper, `#fcfbff`.
- **Exempt:** shapes marked `data-tint` or inside a group so marked, shapes inside `defs`, clip paths, masks, markers and patterns, and shapes that are hidden or paint nothing. An open path's fill counts only when a fill was given to it or a group around it, so a line is not passed by the black fill the browser would never paint.

The phone-graph suite runs it on every course picture it draws, at 375, 320 and 1,280 px, after the label checks: 41 scenes a width, 123 a run, none faint. It also runs it first on a made-up scene and checks that it reports exactly the four faint shapes there (a pale fill, a dark dot at 20% opacity, a pale line, a dark dot on a dark sheet) and passes the rest, so that a check that passes everything would fail the test.

**What it cannot see:**
- **The real background.** It compares a shape with the declared ground, not with the pixels under it. A shape drawn on another object is judged against the paper unless the drawing gives it a `data-ground`, as lesson 11 does for its sheets.
- **Shapes marked as tints.** `data-tint` is a promise that an outline around the shape carries the object. The check takes it on trust; a tint with no outline around it would pass. In this batch the tinted shapes were looked at by eye in each picture.
- **Thin outlines on phones.** "At least 1 unit" is in the picture's units. A picture 520 units wide shown 343 px wide on a 375 px phone draws a 1-unit line about 0.66 px wide, which anti-aliasing lightens. The kit's outlines are 2 units, about 1.3 px on that phone; the 1-unit edges of small parts (crystals, bubbles) are lighter on screen than the check computes.
- **Charts and diagrams.** Only shapes inside a scene are read. The 20 diagrams of the second batch are not marked yet, and the charts never will be.
- **Gradients and patterns** are not measured: a shape filled with one passes only by its outline.

**A gap found in the crossing check.** On a phone, lab 3's "crest" label at 4 km sat on the edge of the cloud, and `labelsCrossedByLines()` did not report it. The cloud is drawn as stroked circles covered by white circles, so only the outer half of each outline shows; the check treats a line under a later opaque shape as hidden and missed the half that shows. The drawing was changed (the cloud stays 16 units under the crest, and the crest label has a halo). The check was fixed in batch 2 (below).

## How it was checked

- **Unit tests** (`npm test`): all pass, including the investigation tests that every label fits in a wide typeface and that the pictures contain no images, links or outside resources.
- **The phone-graph suite** with Inter and with CI's fallback font: no label crossed, every label at 4.5:1 or more, no faint object, and the self-test of the object check passes. The run draws 1,711 pictures and makes 1,090 crossing checks, as before this batch.
- **Every redrawn picture** in the states the suite does not draw (lab 3 at 0.5 km and at 4 km with a 20 °C dew point; lab 5 at each phase and for ethanol; lab 18 at three warmings), at 1,280 and 375 px: no label crossed, none under 4.5:1, no faint object. The number of labels moved into the list under a picture on a phone is the same as before for every picture and state.
- **The 20 other browser suites** CI runs, in CI's fallback font, the static build, Explain's build check and the activity version check (no asset changed its version): all pass.
- **By eye:** each picture at desktop and phone widths, before and after.

## Gaps in batch 1

- **No teacher or illustrator has looked at these.** The style was chosen from a comparison page and drawn in code. Whether a student recognises a forearm, a ring stand or a foam cup more easily now is a judgement, not a measurement.
- **Phones.** The scenes shrink to about two-thirds of their size. Small parts (the car on the ramp, the bubbles, the crystals) are small; the inset helps only in lesson 9.
- **Dark appearances.** The pictures stay on light paper in all four appearances (`themes.css` does not restyle them), so they read the same everywhere, but they are bright cards on a dark page. That was so before this batch.

## Art batch 2: the diagrams

The second batch is the 20 schematic diagrams. Drawn in the defaults, with each numeric control at both ends (the states the phone-graph suite draws) and with each choice of a select control (134 states, 268 renders at 1,280 and 375 px), main had no crossed label, no label under 4.5:1 and no faint object, so the work was the drawing, not the checks. A closer look sorted the 20 into three kinds:
- **Physics drawn to textbook conventions (9):** Physics 1 labs 2, 3, 4 and 6; Physics 2 labs 1, 2, 3, 4 and 5. Physics 1 lab 2's drawing is also lesson 2 of the earlier four-lesson Physics course (`assets/physics-models.js`), which changes with it.
- **Things in style A (2):** Integrated Science labs 10 (Earth and the Moon) and 20 (thermometers).
- **Data and models, left as they are but for defects (9):** Integrated Science labs 6 (mass bars), 7 (magnetic stripes and an age graph), 13 (energy bars), 15 (DNA letters), 16 (a Punnett square), 19 (bond-energy bars) and 21 (Bohr models); Quantitative Reasoning lab 8 (a counts tree); Physics 2 lab 7 (energy bars). Their purple and teal mean data or a model, which style A keeps. Drawing them as objects would not make them clearer. Lab 7's strip of seafloor gained an ink edge; lab 19 had a defect, below.

### The kit, extended

`M.art` gained a hatched `ground(x1, x2, y)`, the textbook mark for a fixed surface, and a `cart(x, y, w, h, r, inside)` with wheels, whose body holds a label written on it. `assets/physics-foundation-models.js` gained four helpers: an arrowhead `head()`, used by `arrow()`, which gives an arrow shorter than 22 units a smaller head (a 1 N force at 10 units per N was all head and no shaft; the cart in Physics 1 lab 2 does the same); a dimension line `dim()` with a tick across each end; `charge()`, a small sphere, light red if positive, light blue if negative and grey if neutral, with its sign drawn in ink; and `signed()`, a true minus sign for negative numbers. The physical objects in each diagram (carts, ground, tank, probe, block, rod and ball, charges, wire loop, lens) are in a `scene()`, so the object check now reads them; arrows, rays, wires and labels stay outside it.

### What changed in each diagram

| Diagram | Before | Now |
| --- | --- | --- |
| Physics 1 lab 2 (and Physics lesson 2): forces on a cart | A purple box; the applied force floating above it and the opposing force below it, each under a sentence | A cart with wheels on hatched ground; both forces drawn from the middle of its body along one line, at 13 units per N as before, and named beside their ends ("applied" over "6 N"); under the cart, "East is positive" and that vertical forces are not drawn, in two lines. The picture is 220 units tall instead of 300 |
| Physics 1 lab 3: two carts latch | Purple boxes on a grey line | Carts with wheels on a hatched track; the velocity arrows above each cart, at 14 units per m/s as before; after, the two carts touching with the latch between them, and one line giving the joined mass and velocity |
| Physics 1 lab 4: torque about a fixed axis | A dashed circle, a purple dot, and labels with values spread round the picture | Top view of a rod from an axle to a steel ball, the force from the ball's edge, and a curved arrow for the counterclockwise sense. The parts are named by their symbols (F, r, m, fixed axis) and the values given in two lines under them. Radius 150 units per m (was 105) and force 10 units per N (was 8), so that the drawing fills the picture |
| Physics 1 lab 6: pressure and buoyancy | A teal box with a probe dot and a purple box | An open glass tank with water, its surface marked; the probe on a tube, its depth shown by a dimension line and now drawn to scale; a steel block with its buoyant force; the density and the note on gauge pressure in two lines under the tank |
| Physics 2 lab 1: heat into a sample | A purple box | The same energy-flow layout, the sample a metal block outlined in ink; the picture 240 units tall instead of 300 |
| Physics 2 lab 2: field and force on a probe | The field arrow floating 80 units above the probe and the force arrow 45 units above it | Charges as small spheres with their signs; the field arrow just above the probe and the force arrow starting at its edge; r as a dimension line. The picture is 260 units tall instead of 300 |
| Physics 2 lab 3: series or parallel | Purple boxes for resistors; grey wires | US circuit symbols: zigzag resistors, a cell whose longer plate is positive, ink wires, and dots at the two junctions of the parallel circuit |
| Physics 2 lab 4: magnetic force and a loop | A purple dot on a cross, its arrows over the crosses | A positive charge as a sphere between the crosses, its v and F arrows passing between them; the loop as an ink wire |
| Physics 2 lab 5: lens | A vertical line for the lens, red focal dots and no rays, at 2 units per cm | A ray diagram: a biconvex glass lens, both focal points, and the three principal rays from the tip of the object meeting at the tip of the image, at 4 units per cm across (heights still 20 per cm). The rays stop at the image, so the space beside it stays free for its label. An image under 16 units tall is drawn as a line with a dot at its tip, since an arrowhead would be larger than it |
| Integrated Science lab 10: the Moon's phase | Earth with no outline; the Moons edged in grey | Earth and both Moons outlined in ink |
| Integrated Science lab 20: mixing | White tubes with red, blue and rust columns | The kit's thermometers, outlined in ink, with a red column and bulb in all four, since the liquid is the same in each; which is hot and which cold is in the names and readings |
| Integrated Science lab 7: seafloor stripes | A grey edge on the strip of seafloor | An ink edge |
| Integrated Science lab 19: bond energy | Names to the left of the bars | Names above the bars (see below) |

The descriptions say what changed where it matters to a reader: the lens is "a ray diagram" at 4 pixels per cm; the cart's forces are "drawn from the middle of the cart"; the torque and field descriptions give their new scales and say where the arrows start; the circuit's says which plate is positive and that dots mark the junctions; the tank's says the depth is to scale. Before-and-after images of all 13 changed diagrams, three of them in a second state, are in `review/course-art-20261205/` (the README lists them).

### Found while redrawing

- **Physics 1 lab 6 measured depth from below the surface.** The probe was drawn 85 + 65h units down the picture while the liquid's top was at 65: 65 units per metre, but from a level 20 units under the surface drawn. The description called the whole picture "not to scale". The probe is now 65 units per metre under the surface drawn, and the description says the depth is to scale (the tank and the block are not).
- **Integrated Science lab 19's names ran into its bars on a phone.** "bonds broken (in)" grows to 12 px on a 375 px phone and is wider than the space left of the bars, so the label fitter moved it over the purple bar. Neither check reported it: the crossing check reads lines, not filled bars, and the contrast check passed it. The names are now above the bars, and the bars are longer, with room for the longest value beside its bar at 12 px.
- **Physics 1 lab 6's note was listed under the picture on a phone.** "ρ = 1000 kg/m³ · Gauge pressure excludes air pressure" is wider than the picture at a phone's 12 px, so on a 375 px phone the fitter took it out of the picture and listed it underneath, in 7 of the 9 states drawn. The density and the note are now two lines, each of which fits. My first draft of Physics 1 lab 2 made the same mistake with its one-line note under the cart, in every state; the lists under the pictures, compared with main's, caught it.
- **Integrated Science lab 6's table header** "Before" breaks inside the word on a 375 px phone ("Befor / e"). It is in the table under the picture, not the picture, and is left for a later fix.

### The crossing check's blind spot, fixed

`labelsCrossedByLines()` decides whether the stretch of a line under a label shows by testing points on the line's centre: a point inside a later opaque shape is hidden. An outline drawn as a stroked circle and then covered by a white circle of the same size (batch 1's cloud in lab 3) has its centre on the white circle's edge, which counts as inside, so the whole outline counted as hidden although its outer half shows. The check now also tests points near either edge of the stroke (0.8 of its half width out), and the stretch shows if any of them is uncovered. The phone-graph suite runs it first on a made-up picture and checks that it reports exactly a label on a line and a label on a half-covered circle, and passes a label on a line under a white rectangle and one on a circle under a larger disc. Main's check reports only the first; this one reports both.

### How batch 2 was checked

- **The 20 diagrams, every state.** Each of the 20 drawn in the 134 states of the survey (defaults, each numeric control at both ends, each choice of a select control) and in 26 further states, most with two or more controls at their ends (see the gaps below), at 1,280 px in a 600 px column and at 375 px, in CI's fallback font: 320 renders, with no label crossed by a line, no label under 4.5:1 and no faint object.
- **The phone-graph suite,** with Inter and with CI's fallback font: 1,711 pictures and 1,090 crossing checks, all passing, with the new self-test first. Run again in both fonts after the two notes were split into lines: the same counts, all passing. The object check read 450 scene groups (123 after batch 1), since the physics diagrams now draw their objects in scenes.
- **Lists under each picture on a phone.** In those 160 states at 375 px, one diagram lists a label under the picture: Integrated Science lab 6 with ten molecules ("10 C₆H₁₂O₆ · 1,800 u"), as on main. On main, Physics 1 lab 6 did too (above).
- **The 20 other browser suites CI runs,** in CI's fallback font, with the final files: all pass.
- `npm test`; `npm run version:activities` (0 changed); Explain's build check (`build-math-voice.cjs --check`); the static build (317 files); `modules/ab01/dist/beta01/` unchanged.

### Gaps in batch 2

- **No teacher or illustrator has looked at these.** The conventions are a textbook's, but which details a student needs (a curved arrow for torque, the latch between the carts) is a judgement.
- **A small image near the lens.** With a 5 cm focal length and the object at 60 cm, the image is 0.18 cm tall and 5.5 cm from the lens: 4 units tall, 22 units from it, with the rays bunched. That is the true geometry at one scale. An enlarged inset of the image would show it better; none is drawn.
- **The field arrow** is drawn just above the probe, not at its centre, so that it does not lie on the force arrow. Some books draw both from the point.
- **Physics 2 lab 1 changed little.** It is a heat-flow schematic. A heater or a thermometer would add what the model leaves out (heat loss, a temperature scale), so only the sample was redrawn.
- **States the suite does not draw.** It draws one control at a time at its ends. The redrawn diagrams were also drawn in 26 further states, most with two or more controls at their ends (for example a −4 μC probe 0.2 m from the source, a 12 N push against 6 N, the lens at each pair of extremes): all clean. Other combinations were not drawn.
- **The object check** reads only what is in a scene. Arrows, rays and wires are outside it and are checked for crossing and contrast only.


## The phone listing check

In art batch 2, a note under the cart of Physics 1 lab 2 was listed under the picture on a phone in every state, and no check reported it (above). The phone-graph suite now does.

### The check

- `inspect()` records the labels listed under each picture (`ol.graph-notes`), each with its lines joined by " / ".
- On a phone (375 and 320 px) and a tablet, a label listed under a picture fails unless `LISTED` names it: the picture's title, the label word for word and, for one listed only on the narrower phone, that width. Where a chart's title changes with a control ("How many of 10 people draw their own name"), the entry gives a pattern. At 1,280 px a picture still may not list anything.
- The suite gathers every label `LISTED` does not allow and reports them together at the end, so that one run shows them all.
- It first checks itself at 375 px on two made-up pictures: a long note that cannot fit, which it must report, and a short one, which it must not.
- At the end it names the entries a run did not see. Some show only in one font (with Inter, or with CI's wider fallback), so an entry has been fixed when neither run sees it.

### The course pictures were checked wider than learners see them

With batch 2's first draft of that note (one line, `class="tick"`) put back, the suite did not list it: it drew each course picture straight into the page, 339 px wide on a 375 px phone. The course page draws a lab picture in the explorer card beside the lesson and an investigation in the next-step box of the review card, which are narrower:

| Screen | Lab picture on the page | Lab picture in the suite | Investigation on the page | Investigation in the suite |
| --- | --- | --- | --- | --- |
| 375 px phone | 301 px | 339 px | 272 px | 339 px |
| 320 px phone | 246 px | 284 px | 217 px | 284 px |
| 1,280 px screen | 599 px | 1,072 px | 771 px | 1,072 px |

Labels are fitted to the width of their picture, so the suite checked the course pictures 13 to 31% wider than a learner sees them on a phone, and 39 to 79% wider on a 1,280 px screen. It now draws each course picture in those containers. With the first draft put back, the note is listed at 301 px and the check fails; the merged note, in two lines, is not listed.

### What the course page's widths show

Drawn as wide as a learner sees them, 36 course pictures have something the suite did not report before, in one font or both. Below, a chart whose title changes with a control counts once, and so do its labels.

- **At 375 px,** 12 Integrated Science pictures. Eleven list more labels (21), most of which were listed at 320 px before. In Mixing hot and cold water, "10 cm" is 8.3 px with Inter, under the 9 px floor; in Salt crystals from evaporation, a circle crosses "Na⁺" with CI's font.
- **At 320 px,** 24 Integrated Science pictures, 7 Quantitative Reasoning charts, 3 Physics 1 and 1 Physics 2 diagrams:
  - 32 labels crossed by a line, most of them numbers along the axis of the Quantitative Reasoning histograms, under the bars or the average line;
  - 8 labels running off the picture, most of them axis names;
  - 3 pairs of labels covering each other (a marker or an axis name on a number);
  - the four step numbers of Energy from burning fuel under the 8 px floor;
  - 44 labels listed under their picture that were not listed there before: axis names, the stages of Copying a recording, and, with Inter, the notes batch 2 split into two lines in Physics 1 labs 2 and 6.
- **At 1,280 px,** nothing new.

Fixing these is drawing work, beyond this check. The suite records each as waiting for a fix and fails on any other: the crossings in `KNOWN` (10 entries), the labels off the picture, covered or too small in a new list, `CRAMPED` (13 entries), and the listed labels in `LISTED` (72 entries, 27 before).

### Earlier results

The earlier records (`review/phone-graphs-20261203.md`, the batches of `review/accessibility-audit-20261204.md` and art batches 1 and 2 above) give the phone-graph suite's results for the course pictures: no label crossed or too small at 375 and 320 px. Those runs drew the pictures at the suite's wider sizes. At the course page's sizes the results hold at 1,280 px and, but for the two pictures above, at 375 px; at 320 px they do not.

### How it was checked

- **The phone-graph suite,** with Inter and with CI's fallback font: 1,711 pictures, 1,090 crossing checks and 450 scenes with no faint object, all passing, with the listing check's self-test first. Each entry of the three lists is seen in at least one of the two runs: with Inter, 64 of the 72 listed labels, 8 of the 10 crossings and 10 of the 13 cramped labels; with CI's font, 60, 9 and 6.
- **Every course picture in the suite's states,** drawn both ways by a separate script that reports every finding without stopping: straight into the page, nothing beyond what the suite allowed before, in either font; in the course page's containers, the findings above.
- **Batch 2's first draft,** drawn in the explorer card at 375 px: listed and not allowed by `LISTED`; the merged note: not listed.
- `npm test`; Explain's build check (`build-math-voice.cjs --check`); `modules/ab01/dist/beta01/` unchanged.

### Gaps

- **The lists allow what main draws today; they do not make it right.** After the fixes below (the two pictures at 375 px, the Quantitative Reasoning bar and line charts, the shared axes' titles), what is left at 320 px is in Integrated Science: the five crossings in `KNOWN`, the two labels in `CRAMPED` and the labels `LISTED` allows at that width.
- **Which listed labels are acceptable is a judgement.** A long note listed under its picture is the fitter working as designed; an axis name listed there is a picture that does not fit. `LISTED` treats both as allowed until the drawing batch sorts them.
- **The containers are copied into the suite.** If the course page changes its layout (the explorer card's width, the review card's padding), the suite will not follow it. A check that opens a lab on the real page and compares the two widths would close this; it is not written.
- **The other pictures** (Coordinate Geometry, Explain, Think in Motion, Vectors, the matrix guide, Probability, Number Theory, Discrete Math) are checked on their own pages and were not affected.

### The two pictures at 375 px, fixed

- **Mixing hot and cold water.** Its 10 cm scale bar sat under the cups, between the names of the water. On a phone those names grow, and the bar's label shrank to make room: 8.3 px with Inter on a 375 px phone, under the 9 px floor. The bar now sits in the empty space at the top, between the second cup and the third. With the space under the cups free, the picture lists nothing under it at either phone width, in either font; before, it listed "100 g at 10 °C", "100 g at 50 °C" and, at 320 px, "measured: 29 °C / predicted: 30 °C".
- **Salt crystals from evaporation.** In the key under the ions, "Na⁺", grown on a phone in CI's wider font, reached the chloride's circle. The two entries are now 70 units apart instead of 58 (sodium 4 units further left, chloride 8 units further right), and "Na⁺" stays clear at both phone widths in both fonts. At 320 px the right-hand view is still crowded (its name lies over the ions, on a halo); that belongs to the 320 px batch.
- **The suite's lists** lose what these fixed: the crossing of "Na⁺" from `KNOWN` (now 9 entries), "10 cm" from `CRAMPED` (12) and the three labels of Mixing hot and cold water from `LISTED` (69).
- **Before and after** at 375 px: `review/course-art-20261205/integrated-science-l20-investigation-375.webp` (Inter) and `integrated-science-l21-investigation-375.webp` (CI's font).
- **Checked:** both pictures in the suite's states at 375, 320 and 1,280 px in both fonts, drawn in the course page's containers: no label crossed, off the picture, covering another or under the floor, and nothing listed but the long note of Salt crystals from evaporation (and, at 320 px with CI's font, its middle view's name, as before). The phone-graph suite with Inter and with CI's font: 1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object, all passing; each entry of the three lists is seen in at least one run (with Inter 61 of the 69 listed labels, 8 of the 9 crossings, 9 of the 12 cramped labels; with CI's font 57, 8 and 6). `npm test`; `npm run version:activities` (0 changed); Explain's build check; the static build (317 files).

### The Quantitative Reasoning bar and line charts at 320 px, fixed

- **What was wrong.** Five Quantitative Reasoning labs draw their chart with `bars()` (lessons 5, 6 and 7: people drawing their own name, the first special card, players taking turns) or `lines()` (lessons 9 and 11: reaching 20 points, HH and HT). On a 320 px phone the explorer card is 246 px wide, so the picture is drawn at under half its size and a 12-unit number must grow about 2.1 times to reach 12 px. The numbers under the x axis grew upwards from their baseline, into the bars, the dashed line and the lines running along the axis: in both fonts the suite counted crossings in four of the five charts. With Inter, in two charts a grown number covered the marker of the axis title ("4 / Ⓐ", "25 / Ⓐ"). The axis title no longer had room under the numbers and was listed under every one of the five pictures. In lesson 7, "Player 1" to "Player 6" did not fit side by side and were staggered into two rows, the upper one over the bars.
- **The fix, in `assets/quant-models.js`.** The numbers under the x axis hang from it (`data-gl-hang` with `data-gl-tick`): on a phone the top of the digits stays just under the axis, they grow downwards and only slide along it. The pictures are 320 units tall instead of 300, and the axis title moves from 286 to 300 units down, so that at 320 px it fits at 12 px under the grown numbers. Lesson 7's labels are the numbers 1 to 6, at every width; the axis title already reads "players, in the order they try", and the readout still names "Player 1".
- **The cost on a desktop.** At 1,280 px the 20 extra units are about 23 px of picture, and the gap between the numbers and the axis title is 42 units instead of 28. The charts read the same; they are a little looser.
- **The suite's lists** lose what this fixed: the four Quantitative Reasoning crossings from `KNOWN` (now 5 entries, all Integrated Science), the two covered markers from `CRAMPED` (10) and the five listed axis titles from `LISTED` (64).
- **What is left in Quantitative Reasoning at 320 px:** two charts drawn on the shared axes (`M.cartesian`), Long-run growth for each share staked and Points per trader for each spread, whose axis titles run off the picture or are covered (four `CRAMPED` entries); and the long note under How far off 4,000 simulated estimates were, listed at both phone widths, as the fitter does with a long note.
- **Before and after** at 320 px with Inter, left main, right the fix: `review/course-art-20261205/quantitative-lab05-name-draw-320.webp`, `…-lab06-first-special-card-320.webp`, `…-lab07-taking-turns-320.webp`, `…-lab09-reaching-20-320.webp` and `…-lab11-hh-ht-320.webp`.
- **Checked:** the five charts in every state the suite draws (each control at both ends), at 375, 320 and 1,280 px in both fonts, drawn in the course page's containers: no label crossed, off the picture, covering another or under the floor, and nothing listed under them; the same check on main's drawing reports the crossings and listed titles above, so the empty result is not a check that missed the charts. The phone-graph suite with Inter and with CI's font: 1,711 pictures, 1,090 crossing checks, 450 scenes with no faint object, all passing; each entry of the three lists is seen in at least one run (with Inter 56 of the 64 listed labels, 4 of the 5 crossings, 7 of the 10 cramped labels; with CI's font 52, 4 and 6). The Quantitative Reasoning and themes browser suites with CI's font. `npm test`; `npm run version:activities` (0 changed); Explain's build check; the static build.

### The shared axes' titles at 320 px, fixed

- **Which charts.** The shared axes (`M.cartesian` in `assets/course-models.js`) draw 26 charts in six courses: Algebra I (3), Algebra II (2), Integrated Science (13, one of them lesson 9's kinetic energy view, reached only through a choice), Quantitative Reasoning (5), Physics 1 (2) and Physics 2 (1). The y axis's title was turned up the left side, between the picture's edge and the numbers.
- **What was wrong.** On a phone the course page draws axis titles and numbers 24 units high (`assets/course.css`), and on a 320 px phone a 12 px title needs about 25 of the picture's units. The margin left of the axis (70 to 110 units) did not hold a turned title and the numbers side by side, and a long title was longer than the picture is tall (142 px). The suite's own survey of every chart in every state it draws found, on main:
  - with Inter at 320 px, y titles running off the picture in Integrated Science (Rate (× rate at 25 °C, 1 mol/L); Foxes; Carbon dioxide (ppm); Surface area ÷ volume (per µm)), Quantitative Reasoning (Growth per round) and Algebra II (Amount, also over the numbers);
  - with CI's font, besides, two Quantitative Reasoning x titles running off the picture at 320 px (Share of your points staked each round (%); Half-spread: how far each price is from 50), a y number covering Growth per round, and "187.5" running off Algebra II's chart; at 375 px Algebra II's Amount and the surface-area title were listed under the picture, and Algebra II's marker for it ran off the picture.
- **Two charts the suite did not see.** Algebra II is not one of the courses the suite drew, so its chart failed with nothing reporting it. Integrated Science lesson 8's other view (Twenty simulated islands with chance, and its close-up) draws its own axes with the same turned title, "Foxes"; the suite never reaches it, since it varies numeric controls only and this view is a choice. A survey that also tried every choice found its title off the picture at 320 px.
- **The fix.**
  - The y title reads across, over the top of the axis (`x = left + 6`, `y = 28`), as the Quantitative Reasoning line charts already do. The option for the turned title's place (`ylabelX`) is gone from `M.cartesian` and its 21 callers. The islands chart gets the same change.
  - The physics charts kept a wider margin (105 and 110 units) for the turned title; it is 90 now, enough for their numbers. Their plots are 15 to 20 units wider.
  - Two Quantitative Reasoning x titles are shorter: "Share staked each round (%)" and "Half-spread (distance from 50)". The sliders keep their full names.
  - Algebra II's amount axis is numbered 0, 50, …, 250 instead of 0, 62.5, …, 250.
- **On a desktop** every chart on the shared axes changes: the y title stands over the axis instead of along it. The plots keep their size and place, except the physics charts.
- **The suite** now draws Pre-Algebra, Algebra I, Algebra II, Basic Logic and Geometry too (`COURSES`): they draw their pictures with the same course graphs and fitter, and after the fix none of them has a finding in either font. `CRAMPED` loses the eight entries this fixed (now 2) and `LISTED` the surface-area title (63).
- **Before and after**, left main, right the fix, with Inter: at 320 px `review/course-art-20261205/shared-axes-integrated-science-lab22-rate-320.webp`, `…-lab08-foxes-320.webp`, `…-lab08-islands-320.webp`, `shared-axes-quantitative-lab10-growth-320.webp`, `…-lab12-spread-320.webp` and `shared-axes-algebra-2-lab03-percentage-320.webp`; at 1,280 px `shared-axes-algebra-1-lab02-linear-1280.webp` and `shared-axes-physics-1-lab01-position-1280.webp`.
- **Checked:** every chart on the shared axes in every state the suite draws and also in every choice, and the islands charts in every state and choice, at 375, 320 and 1,280 px in both fonts, drawn in the course page's containers: no label crossed, off the picture, covering another or under the floor, and nothing listed under them. On main the same survey reports the findings above, so it does reach these charts. The phone-graph suite with Inter and with CI's font: 1,810 pictures (99 more, from the five added courses at three widths), 1,105 crossing checks, 450 scenes with no faint object, all passing; each entry of the three lists is seen in at least one run (with Inter 56 of the 63 listed labels, 4 of the 5 crossings, both cramped labels; with CI's font 51, 4 and 1). The Quantitative Reasoning, themes and activity browser suites with CI's font. `npm test` (after rebuilding the source ledger for the three changed model files); `npm run version:activities` (0 changed); Explain's build check; the static build (317 files).
- **Gaps.**
  - **The suite does not try choices.** Beyond the islands chart, the survey that tried every choice found, in other pictures, 26 findings with Inter and 36 with CI's font that the suite's states never reach (listed notes in particle and mass pictures, crossings in the Punnett square with other parents, among others). Adding the choices to the suite needs those recorded first; it is not done.
  - **The older Introductory Physics page** (`courses/physics/`) draws the same physics charts but does not load the label fitter, so on a phone its labels shrink with the picture. It is not in the suite and was not changed here.

## Every choice

The phone-graph suite drew each lab as its lesson starts and with each numeric control at either end. A lab's choices (the substance, the reaction, the parents, the metal and the nonmetal, the object put in the water, the circuit's arrangement) stayed as the lesson starts, so a picture reached only through a choice was never checked: the survey for the shared axes found 26 findings with Inter and 36 with CI's font there (above). This part draws every choice in the suite, fixes what that showed, and adds the older Introductory Physics page.

### What the choices showed

On main, drawn with every combination of choices, each at its starting settings and with each numeric control at either end, at 375, 320 and 1,280 px in both fonts, 16 pictures had 62 labels that the suite's lists did not allow (counting a label with different numbers once for each number). All are at 320 px; one is at 375 px too:

- **Particles of oxygen, carbon dioxide, methane and ethanol:** the notes under the molecule were 30 units apart, less than a 12 px line needs on a 320 px phone. The fitter listed some of them under the picture and, with Inter, put its circled letters over the lines left in it.
- **Mass before and after, for cellular respiration and burning methane:** the bars' formulas listed, as photosynthesis's already were. "10 C₆H₁₂O₆ · 1,800 u" is listed at 375 px too.
- **The Punnett square with other parents and counts:** 24 share labels ("1 of 4 (25%)", "248 of 1,000 (24.8%)", "50%") crossed by their bar's outline; with CI's font, the label "first parent PP" or "pp" listed.
- **Making magnesium chloride, fluoride, oxide, sulfide and nitride:** with CI's font, the bold "Mg" reached the first electron shell.
- **Temperatures before and after mixing, with aluminum:** with CI's font, the four thermometers' names were wider than the picture; one was lifted onto a bulb and the energy line was listed under the picture.
- **Bond energy for octane and for ethanol:** with CI's font, the measured energy is listed.
- **Series or parallel circuit, parallel:** its heading is listed.

The suite's own lists also held the five crossings (`KNOWN`) and two cramped labels (`CRAMPED`) left in Integrated Science at 320 px after the shared axes; they are fixed here too. Looking at the pictures, not only at the checks, showed four faults no check reports, all at 320 px: in Magnetic stripes the sample's marker disappears under the axis name's halo when the sample is at the ridge; in every Making picture, "each" is pushed down onto the electrons' arrow; with CI's font, in Making magnesium chloride and the others whose names do not fit side by side, the metal's valence count is moved up over its lowest valence electron, the one the picture is about; and with CI's font, in Temperatures before and after mixing with hot water, "hot sample" is lifted onto its thermometer's bulb.

### The fixes

In `assets/science-models.js`:

- **Particles.** The molecule sits 12 units higher in a picture 330 units tall instead of 300, and the notes under it are 36 units apart, with 46 under the bold formula.
- **Air crossing a mountain range.** The halos of "cloud base" and "crest" are 5 units wide instead of 4: 2.4 px on a 320 px phone, enough to keep the cloud's outline off the letters.
- **Punnett square.** The square is 6 units lower; the first parent's label is 34 units over the letters instead of 30, and the letters 12 units over the square instead of 8; each bar's name and share are 34 units apart instead of 30, and the share 14 units over its bar instead of 8. Counts are written with thousands separators ("1,000 of 1,000 (100%)", not "1000 of 1,000").
- **Magnetic stripes and seafloor age.** The age graph is 22 units lower, in a picture 320 units tall instead of 300, so that its axis name stands 34 units under the sample's marker instead of 12. On a picture drawn narrower than 280 px, the age numbers 4 and 8 are left out (`data-gl-hide-below`) and their ticks kept: 30 units apart, the numbers met at 320 px and were moved into the graph, onto its line.
- **Making an ionic compound.** The first electron shell is 26 units from the nucleus instead of 24; the two lines over the arrow ("2 electrons", "each") are 34 units apart instead of 30, so that at 320 px "each" is no longer pushed down onto the arrow; and each valence count is named by the atom's symbol ("Mg: 2 valence", not "magnesium: 2 valence"), so that the two fit side by side under their atoms and no valence electron is covered. The title and the caption still name the elements.
- **Temperatures before and after mixing.** A metal is named by its metal alone, before and after ("aluminum", not "hot aluminum" and "hot sample"); hot water keeps "hot water" and "hot sample". The thermometers stand at 81, 228, 370 and 482 units instead of 81, 233, 368 and 476, so that the widest names left keep at least 4 units apart at 320 px in CI's font.

In `assets/science-investigations.js`:

- **Watching the Moon each evening.** The directions hang under their ticks (`data-gl-hang`) and grow downwards on a phone, clear of the horizon. The note at the foot ("angles to scale; the Moon drawn 12 times larger"), whose circled letter ran off the picture at 320 px, is gone: the caption under the picture opens with the same words.
- **Pulse after exercise.** "exercise" is written just right of the shaded minute, above the line coming down from the peak, instead of over the shading, where at 320 px it was pushed down onto that line.
- **Energy from burning fuel.** The four steps are 40 units apart instead of 28, so that at 320 px their numbered discs have room to grow: their numbers are 9.7 px instead of 7 to 8. The working under them is 16 units a line, clear of the scale bar's label.

On a desktop, Particles and Magnetic stripes are about 35 and 23 px taller at 1,280 px; the other pictures keep their size.

### The suite

- `scripts/test-phone-graphs-browser.cjs` draws every combination of a lab's choices, each at its starting settings and with each numeric control at either end: 835 lab states at each width instead of 293, and 3,496 pictures instead of 1,810.
- `COURSES` adds the older Introductory Physics page (`courses/physics/`), which now loads the label fitter (`assets/graph-labels.js`). Its four lessons have no finding in either font.
- `KNOWN` and `CRAMPED` are empty. `LISTED` has 69 entries: it adds the bars of cellular respiration and burning methane, the bond-energy totals and the parallel circuit's heading (11), and loses the five that no run lists any more (Pulse's "exercise", the Moon's foot note, the water molecule's formula, the first parent Pp, the steps of Energy from burning fuel listed together; they are now listed one by one).

### Before and after

At 320 px, left main, right the fix: with Inter `review/course-art-20261205/every-choice-integrated-science-lab04-methane-320.webp`, `…-inv09-moon-320.webp`, `…-lab02-mountain-320.webp`, `…-lab15-punnett-320.webp`, `…-inv16-pulse-320.webp` and `…-inv18-burning-fuel-320.webp`; with CI's font `…-lab06-stripes-320-ci.webp`, `…-lab20-magnesium-320-ci.webp` and `…-lab19-mixing-aluminum-320-ci.webp`.

### How it was checked

- **Every course picture with every choice,** drawn by the survey script that reports every finding without stopping, at 375, 320 and 1,280 px in both fonts, in the course page's containers: no label crossed, off the picture, covering another or under the floor anywhere, and nothing listed but what `LISTED` allows. On main the same survey reports the findings above, so it does reach these pictures.
- **Each changed picture** in all its states at the three widths in both fonts, and on screen at 320 px.
- **The phone-graph suite** with Inter and with CI's font: 3,496 pictures, 1,108 crossing checks and 759 scenes with no faint object (450 before), all passing, in 292 seconds for the two runs side by side. In CI the step took 4 min 3 s, against 4 min 2 s for main's last run (1,810 pictures, 450 scenes), so drawing every choice added no time that a run shows. Each `LISTED` entry is seen in at least one run: 58 of the 69 with Inter and 58 with CI's font.
- The themes and activity browser suites with CI's font; `npm test`; `npm run version:activities` (the Introductory Physics page); Explain's build check; `modules/ab01/dist/beta01/` unchanged; the static build (317 files).

### Gaps

- **Listed labels are still a judgement.** `LISTED` allows 69 labels a phone moves under the picture. Most are long notes and formulas, as designed; some are axis names and stage names at 320 px (Heating crushed ice's "minutes", the stages of Copying a recording, the steps of Energy from burning fuel) that a drawing could keep in the picture.
- **The working lines of Energy from burning fuel** are 16 units apart at every width. They are listed together under the picture on a phone, so this matters on a desktop only, where at 11 px they are a little tighter than before (18 units).
- **The names under the mixing thermometers** in CI's font at 320 px are 4.5 units apart. A longer name, or a wider fallback font, would put them back on top of one another.
- **Only lab states are combined.** An investigation draws one picture per lesson and has no controls; the suite draws each once.
- **A label moved onto a shape is not reported.** The four faults found by looking (a marker and an electron under a halo, a word against an arrow, a name on a bulb) pass every check: the crossing check counts only a line that reaches into a label's letters, and a label's halo, which keeps lines off its letters, also hides a marker or an outline under it without a report. A check that a fitted label does not cover a filled shape, or sit against a line, would find more of these; it is not written.
