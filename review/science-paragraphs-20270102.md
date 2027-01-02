# Integrated Science: long step texts split into paragraphs (2 January 2027)

Course: Integrated Science. Files: `assets/science-content.js` (texts), `tests/integrated-science.test.cjs`.

## What was wrong

Each of the 96 step texts was one paragraph. Forty-nine had more than 60 words, nine had more than 100, and the longest (lesson 8, step 4) had 147. On a phone that is close to one full screen without a break. Accounting was split the day before; this does the same for Integrated Science.

## What changed

- **Paragraphs.** Fifty steps now have two to four paragraphs. The longest paragraph has 62 words. The other 46 steps have 60 words or fewer and stay one paragraph.
- **Where the breaks are.** Each break stands where the text turns to something new: from the observation to its cause, from the rule to the example, from one place to the next. No step was cut by word count alone.
- **Sentences over 36 words.** Eleven steps had one: 4.1, 6.3, 7.1, 8.4, 13.3, 14.4, 17.4, 18.1, 19.4, 23.2 and 24.4. Each is now two or more sentences. The facts and the numbers are the same.
- **Nothing else.** A comparison with the version before shows that every question, answer, title, goal, activity and source is unchanged, and that the other 39 split steps differ only in the line breaks. Saved work does not hold step texts, so it is not affected.

## What studies say about paragraphs, and what they leave open

Only abstracts were read.

- Stark showed readers texts with and without paragraph breaks. The breaks changed neither reading speed nor how the texts were rated, but they did change which ideas readers took to be important. <https://doi.org/10.1080/01638538809544704>. So a break is not decoration, and one in the wrong place can mislead. This is why the breaks follow the topic. The abstract reports no test of understanding, and the texts were three, in 1988.
- Chernova and others found the best understanding when a text was shown one sentence at a time, better than the full text. <https://doi.org/10.36505/thelinguisticproceedings/2025/17/02/005/000691>. Their readers saw only one part at a time, which is not the same as a page with more paragraphs. The abstract does not say how the paragraph-by-paragraph group did, nor how many people took part.
- O'Shea and Sindelar found that text divided into phrases helped both weaker and stronger readers. <https://doi.org/10.2307/747380>. These were children in grades 1 to 3, and phrases are much smaller than paragraphs.
- Huang, Li and Tung varied the white space of Chinese texts on phones and conclude that too much of it makes reading harder. <https://doi.org/10.1109/icasi.2018.8394308>. They measured reading time and opinions, not understanding. It is still a reason not to turn every sentence into its own paragraph.
- Joshi, Casiez and Vogel found no difference between scrolling and turning pages on a phone, in understanding, time or effort. <https://doi.org/10.1145/3706599.3720178>. The text was a short story. It gives no reason to spread a step over several screens.

Taken together: no study found here tests paragraph breaks in science lessons on a phone, and the closest one found no gain in speed. Short paragraphs are a sensible convention that costs nothing. They are not shown to improve learning, and this record does not claim that they do. Whether learners now read to the end is a question for the learners who try the course.

## How it was checked

- A new test keeps every paragraph at 65 words or fewer and every sentence at 36 or fewer, without empty paragraphs. Six planted mistakes (two joined paragraphs, an empty one, a stray space, two long sentences put back) were all caught.
- The older tests that read these texts still pass: the order in which terms are introduced, the numbers taken from the models, and the minus signs.
- Lessons 7, 8 and 12, step 4, were looked at 375 px wide, and lesson 8 also at 1,280 px. Nothing runs off the side.
- `npm test` passes, and so do all 28 browser suites in both fonts (56 of 56).

## Limits

- The same AI wrote the breaks and checked them. No teacher and no learner has read the result.
- Lesson 4, step 1 still uses "ppm" in its activity before step 3 explains it.
