# Three field projects for Financial Accounting (30 December 2026)

Page: `projects/?module=accounting`, reached from the course page and from the course card on the homepage. File: `assets/accounting-project-bank.js`, served by `assets/project-bank.js` as version `quidence-projects-10`.

## Why, and why these three

The owner asked for projects. The lessons teach one idea at a time, and the practice asks about one event at a time. Nothing asked a learner to work through a whole situation and decide which idea is needed. Each project does that with one of the questions the course is about:

| Project | What the learner does | Lessons |
| --- | --- | --- |
| It makes a profit. Why is there no money in the bank? | Follows net income and cash side by side for three months, finds how much the owner must put in, and then changes when customers pay | 2 and 4 |
| Rebuild a month from the bank statement | Turns a bank statement and a box of notes into two lists of what the business has and owes and one income statement, and finds net income a second way | 1, 2 and 4 |
| Correct the statements before the lender reads them | Finds what five errors do to an income statement and a balance sheet, and writes to the lender what the numbers show and cannot show | 1, 2 and 4 |

Together they have 29 numbers that are checked and 9 written reasons that are saved for a reader and not graded. None of them needs debit and credit, so a learner can do them before lesson 3 is clear.

## What was left out on purpose

- Debit and credit, closing entries, inventory costing, bonds and taxes. Rules differ there, or the lessons do not teach them.
- Interest on the loan in the third project. The story says that there is none, so that it is not a sixth thing to find.
- A real company's statements. They would need a source, permission questions and many lines that the lessons do not explain.

## Where the content came from

The businesses, the amounts and the wording were made up for Quidence with an AI tool. No accounting textbook was opened. They have not been compared with textbooks or problem collections. A profitable business without cash, and books rebuilt from a bank account, are common themes in accounting courses, so others have certainly written exercises on the same themes.

## How the answers were checked

- `scripts/audit-projects.py` keeps a small set of books for each story, one entry for each payment and each count, and reads the 29 answers from the finished books. It does not use the answer key. It also checks the bank balance in the second project and the friend's lines in the third one.
- An AI reader without the answers, the code or the solutions solved all three. All 29 numbers agreed with the key.
- The same reader pointed at sentences that can be read in two ways or are hard to follow. These were changed:
  - "The smallest amount that the owner should put in" could mean the total or the extra money. It now says "the smallest total … instead of $3,000".
  - The loan from the relative sounded like the loan that the owner is asking for. The story now starts with it.
  - The question with "Suppose the note is wrong" did not say whether to do the sums again.
  - Facts in one long paragraph are now a numbered list, and the friend's statements have a heading for each statement.
- **Not checked:** the changed sentences were not read by a further reader. No accounting teacher has read the projects, and no learner has been watched doing them. The page says the first of these. An AI reader's agreement shows that the stories can be solved as written. It does not show that a beginner can solve them, or that a teacher would choose them.

## Changes to the shared project page

- Financial Accounting has no understanding check, so the project page shows no link to one. Every other subject keeps its links.
- A story may list its facts as numbered lines, which the page draws as a numbered list. A table row with one cell is drawn as a heading across the table. No earlier project uses either.
- In the report, the note under "Check your explanation" no longer has the word "optional" beside it. It was missed when that word was taken out elsewhere (`review/check-and-answer-flow-20261229.md`).
- Versions 1 to 9 of the project bank are unchanged, and `tests/fixtures/published-banks.json` guards version 10 from now on. A project saved with an earlier version opens as it was.

## Tests

- `tests/projects.test.cjs`: every number against the recomputation, every number rejected when it is one too large, the whole way from the first draft to the report and its download, a project saved with version 9, the numbered list, the table heading, and the missing link to a check.
- `scripts/test-accounting-browser.cjs`: the three projects from the course page to the report in all four appearances, at 320, 375 and 1280 pixels, with the answer opened, the page reloaded, and the accessibility checks on each screen.
