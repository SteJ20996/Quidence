# Six topic pages, 2026-12-25

## Why

The course lessons run inside one page per subject, so a lesson has no address of its own and a search engine sees little text. The handouts are PDFs. The six topic pages are a trial: one page for one idea, with the explanation and the practice in the HTML.

| Page | Example and practice |
| --- | --- |
| `handouts/linear-algebra/gram-schmidt/` | 5 problems |
| `handouts/linear-algebra/least-squares/` | 5 problems |
| `handouts/linear-algebra/diagonalization/` | 5 problems |
| `handouts/linear-algebra/determinants/` | 6 problems |
| `handouts/statistics/chi-square-tests/` | 5 problems |
| `handouts/statistics/confidence-interval-for-a-proportion/` | 6 problems |

## What was checked

- `tests/topics.test.cjs` works out every example and every practice answer again from the data of the problem. Linear algebra uses exact fractions. The statistics pages are compared with chi-square and normal values computed in the test.
- The same test fails when a page is older than its source, when a link leads nowhere, or when a number is written with a hyphen for a minus sign.
- `scripts/test-handouts-browser.cjs` opens the three handout pages and the six topic pages in four appearances at 320, 480, 768 and 1280 px. It looks for text outside the page or its card, contrast, headings, names and page errors. It opens an answer with the keyboard and reads the pages without scripts. With planted faults (gray text, a wide table, no bold) it failed as it should.
- The course headings: 22 pages were photographed in four appearances at 1200 and 360 px before and after the subject label moved into the heading. 174 of the 176 pictures are identical. The other two show Coordinate Geometry at 360 px, a page whose heading was not changed, and differ in one pixel. That pixel also changes between two runs of the same code.

## Findings fixed on the way

- In the Paper Explorer appearance one font file serves weights 400 to 700, so bold text looked regular and vectors could not be told from numbers. The topic pages now ask for weight 800 there. The rest of the site was not surveyed for the same effect.
- The answer to one chi-square problem named one expected count below 5. There are two.

## What is still open

- The pages were written with an AI tool. Programs checked the numbers. No teacher has read the explanations, and the pages say how to report a mistake.
- The problems are standard kinds of exercises. Their numbers were chosen for Quidence, but nobody has compared them with textbooks or a problem collection, so the source ledger lists all 32 as not cleared.
- Whether the pages bring readers is not known. The plan is to look at Search Console after two or three months before adding more. Many similar pages at once could count as "scaled content abuse" in Google's spam policies.
- Coordinate Geometry and the activity pages keep their headings. Coordinate Geometry shows no subject name above its heading, only that it is an early version, so adding the name would change how the page looks.
