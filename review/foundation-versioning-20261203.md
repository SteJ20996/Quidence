# Foundation questions get a version history; bl-f10 revised · 2026-12-03

## The problem

Basic Logic's foundation question bl-f10 read:

> A sign says, "Children under 12 ride free." Does a child who is exactly 12 years old ride free? …

Its key says a 12-year-old does not ride free. The sign alone does not say that: "under 12 ride free" is a sufficient condition for riding free, not a necessary one. The key read it as the whole fare rule. This is the very distinction the Basic Logic course teaches.

The deep audit found this on 2026-11-01 (deep-audit-fixes-20261101.md) and left it open. The foundation bank had no version history, so changing the wording would have changed what earlier saved checks show.

## What changed

- **A version history for the foundation bank.**
  - `assets/foundation-bank.js` builds the published questions exactly as before and keeps them as `HISTORY['cluevera-foundations-1']`.
  - The current bank is `cluevera-foundations-2`.
  - The engine already reads a session's questions from the version it was taken with (`definition()` in `assets/foundation-engine.js`), as the understanding checks have done since their first revision. The engine itself is unchanged.
- **Only bl-f10 differs in version 2.**
  - The prompt now gives the whole rule: "A bus's fare rule reads, in full: 'Children under 12 ride free; everyone else pays.'"
  - The solution adds why the bare sign would not settle the 12-year-old.
  - The fields, choices and answers are unchanged, and every other question and module setting is carried over as published.
- **Saved work.**
  - A check saved before this change still shows the question it was taken with, and its answers and explanations are not rewritten.
  - A new check uses version 2.
- **Note on earlier checks.** The note on a check saved with an earlier bank now mentions the rounding rule only when the question has a number field. Choice-only questions no longer point to a rule that is not shown.

## Checks

- **New test** (`tests/foundations-session.test.cjs`):
  - version 2 differs from version 1 only in bl-f10's prompt and solution;
  - a Basic Logic check saved with version 1 restores unchanged and still shows the original question and the learner's own explanation;
  - a new check gets the revised question.
- **In the browser:** a version-1 record opened on the foundation page shows the original question and the earlier-check note. A new check shows the revised question. There were no page errors.
- **Source inventory:** rebuilt. Only bl-f10's fingerprint changed; the other 269 foundation entries changed only their bank version.
- **Test runs:** `npm test` and the browser suites that open the foundation pages passed.

## Gaps

- **Unaudited questions.** Only the question the audit named was revised. The other 269 foundation questions were not re-audited for the same kind of slip: a rule read as both sufficient and necessary.
- **Unfinished checks.** Every unfinished check saved before this change now shows the earlier-check note, on all subjects, although only one Basic Logic question changed.
- **Unmeasured effect.** No learner has seen the new wording, so whether it removes the ambiguity in practice is untested.

## Later versions

- **2026-12-08, foundations 3:** the opening of Physics 2's p2-f08 solution, reworded so that all its fractions are drawn. Projects 9 changed one physics project's prompt for the same reason. Both had first been edited in place and were then published as new versions; `review/fraction-survey-20261207.md` ("Corrected on 2026-12-08") has the details.
- **A test for the rule:** `tests/published-banks.test.cjs` fails when any published version of the foundation, further-check, diagnostic or project banks changes. Since a later change the same day it also covers the Contest Problem Solving banks, where `contest-thinking-4` rewrote one sentence of a solution and kept `contest-thinking-3` in `history`.
- **2026-12-15, foundations 4:** Statistics' ae-f09 prompt divides by "standard deviation" with ÷, because a word cannot be drawn as a denominator. Diagnostic bank 18 made the same change in two problems the same day and moved bank 17 unchanged to `assets/challenge-bank-v17.js`. `review/fraction-survey-20261207.md` ("Published on 2026-12-15") has the details.
