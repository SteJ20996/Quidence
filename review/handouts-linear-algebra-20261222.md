# Linear algebra handouts: free download page (2026-12-22)

> **Superseded on 2026-12-24:** the PDFs were added unchanged, together with calculus, statistics and the exams. See `review/handouts-20261224.md`. The rest of this record describes 2026-12-22.

The owner's eight linear algebra handouts are to be free downloads on the site, with no sign-in. This record covers the page, the PDF files and the checks of the handouts.

**State: the page is built. The PDFs are not in the repository yet.** Some examples share their numbers with a published textbook (see "Sources"). The owner decides whether those examples get new numbers first. Until the PDFs are added, `tests/handouts.test.cjs` fails, so this work cannot pass CI or be published by mistake.

## What was added

- **The page** `handouts/linear-algebra/`: what the handouts are, eight cards with a download button and an "Open in the browser" button, links to the Linear Algebra activities, and how the handouts may be used. The numbers on the page (492 pages, 245 worked examples, 587 practice problems) come from `content/handouts/linear-algebra.json`.
- **Links to it:** one line under the course cards on the homepage, in all four appearances, and one in the header of the Linear Algebra page.
- **`scripts/prepare-handouts.py`** makes the published PDFs from the owner's originals. It sets the title, author, subject and language, and adds one linked line at the top of page 1 that leads back to the page. The rest of each PDF is unchanged.
- **Publishing:** the static release accepts a PDF only in a folder under `handouts/`. `_headers` drops the content security policy for those PDFs, because `object-src 'none'` could stop a browser's own PDF viewer.

To add the PDFs, run this with the folder that holds the originals (needs `pypdf` and `reportlab`), then build the release and run the tests:

    python3 -I scripts/prepare-handouts.py <folder with the originals>

## Checks of the handouts

- **Answers:** the 832 examples and problems were checked by an AI tool.
  - Handouts 1 to 7: 646 of 733 were recomputed with a computer algebra program, printed row reductions included. The other 87 (proofs, explanations and simple counts) were checked by reading.
  - Handout 8: 148 checks of its answers.
  - No wrong answer was found.
- **Wording:** one sentence is false (Handout 6, page 42, what the speed of approach to a steady state depends on). One answer gives a reason that does not hold (Handout 4, page 51, 4.1(c)). One remark sits after the wrong clause (Handout 4, page 6). About 15 smaller slips were listed for the owner.
- **Not checked:** no teacher has reviewed the handouts.

## Sources

- The handouts name no sources. Their order of topics and theorem names follow a widely used textbook closely.
- A number of examples and problems have the same numbers as that textbook. Twelve were matched against college course notes based on it. The rest were recognised from memory, and the textbook itself was not opened, so that list may hold mistakes and may not be complete.
- Mathematical facts and methods are free to use. A large set of examples taken over with the same numbers is a different matter, so the recommendation is to give those examples new numbers before publishing.

## Known gaps

- The header rule for PDFs can only be confirmed on the live site after deployment.
- The PDFs have no tags and the formulas have no text descriptions, so they do not work well with screen readers. The page says so.
- The calculus and statistics handouts are not part of this page. They need corrections first.
