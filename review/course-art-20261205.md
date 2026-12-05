# Course pictures redrawn: art batch 1 · 2026-12-05

The repository owner asked for the art of the course pictures to be improved, starting with the illustrations of the course labs. This record covers the survey, the owner's choices and the first of two batches: the 19 pictures that show real things, redrawn in one style, with a new automated check that every drawn object can be seen.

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

**A gap found in the crossing check.** On a phone, lab 3's "crest" label at 4 km sat on the edge of the cloud, and `labelsCrossedByLines()` did not report it. The cloud is drawn as stroked circles covered by white circles, so only the outer half of each outline shows; the check treats a line under a later opaque shape as hidden and missed the half that shows. The drawing was changed (the cloud stays 16 units under the crest, and the crest label has a halo); the check was not. A union of shapes drawn this way can still hide a crossing from it.

## How it was checked

- **Unit tests** (`npm test`): all pass, including the investigation tests that every label fits in a wide typeface and that the pictures contain no images, links or outside resources.
- **The phone-graph suite** with Inter and with CI's fallback font: no label crossed, every label at 4.5:1 or more, no faint object, and the self-test of the object check passes. The run draws 1,711 pictures and makes 1,090 crossing checks, as before this batch.
- **Every redrawn picture** in the states the suite does not draw (lab 3 at 0.5 km and at 4 km with a 20 °C dew point; lab 5 at each phase and for ethanol; lab 18 at three warmings), at 1,280 and 375 px: no label crossed, none under 4.5:1, no faint object. The number of labels moved into the list under a picture on a phone is the same as before for every picture and state.
- **The 20 other browser suites** CI runs, in CI's fallback font, the static build, Explain's build check and the activity version check (no asset changed its version): all pass.
- **By eye:** each picture at desktop and phone widths, before and after.

## Gaps

- **No teacher or illustrator has looked at these.** The style was chosen from a comparison page and drawn in code. Whether a student recognises a forearm, a ring stand or a foam cup more easily now is a judgement, not a measurement.
- **Two styles side by side for now.** Until the second batch, the schematic diagrams (the physics labs and nine Integrated Science labs) are in the old style, so a course can show both.
- **Phones.** The scenes shrink to about two-thirds of their size. Small parts (the car on the ramp, the bubbles, the crystals) are small; the inset helps only in lesson 9.
- **Dark appearances.** The pictures stay on light paper in all four appearances (`themes.css` does not restyle them), so they read the same everywhere, but they are bright cards on a dark page. That was so before this batch.
- **The crossing check's blind spot** for outlines drawn as covered circles, described above, is still open.
