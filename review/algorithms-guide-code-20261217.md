# Algorithms guide: quoted code in the code font (2026-12-17)

The line-by-line guide on the Algorithms page explains each line of the Python, Java and MATLAB listings. Its notes quote the listing's code ("`best = a[i]` replaces the old value"), but they were set in the reading font, so the quoted code read as prose. Three things followed from that:

- **Code looked like mathematics written wrongly.** "MATLAB sets idx = -1 first" showed a hyphen where the prose of the site writes "−". The minus-sign check (`review/minus-signs-20261216.md`) had to skip the notes for this reason.
- **Some quoted code was written as mathematics instead.** "low + (high − low) / 2", "amount = amount − c", "u + v − c", "c stays −1" and "2 × width" did not match the listing, which writes `-` and `*`.
- **The fraction renderer drew code as a fraction.** The Java note on the binary-search midpoint showed `(high − low) / 2` as a stacked fraction (checked in the browser on `main` before this change).

## What changed

- **The notes mark the code they quote** with backticks in `courses/algorithms/core.js`. The guide (`noteHtml()` in `courses/algorithms/app.js`) sets each marked span as `<code>` in the listing's font, on the listing's grey (`.teach code` in `style.css`). The fraction renderer skips `<code>`, so code keeps its slash.
- **224 of the 294 notes now mark code: 310 spans in all.** The other 70 are prose ("The same test in Java.", "Return the list so the caller can use it.") or state values as mathematics ("the loop runs i = 1, …, n").
- **Code keeps the listing's characters.** Seven notes changed beyond the marks, to quote the listing exactly: `low + (high - low) / 2`, `amount = amount - c`, `u + v - c`, `c stays -1`, `idx was set to -1`, `a[n - p - 1]` and `a[n - p]`, and `2 * width`.
- **Two small rewordings** let a type name stand as code: "positive ints" became "positive `int` values", and "chars such as 'A'" became "`char` values such as `'A'`".
- **Nothing else changed:** the step text, the pseudocode, the listings and every other note keep their wording.

## What counts as code

Program text is marked: a statement, an expression, a call, an operator, a keyword, a type, a literal, or a name from the listing, one-letter names included when the note speaks of the program's variable ("`i` starts at 1"). Values stated as mathematics stay prose and keep "−": "`range(1, n)` gives p = 1, …, n − 1", "`2 ** n` is 2 to the power n", "the bit 1 moved n places left".

## Guards

- **`tests/algorithms.test.cjs`, "the guide sets the code it quotes in the code font":**
  - every mark is closed;
  - no span is empty;
  - code holds none of "−", "×", "÷" or curly quotes;
  - the logic lines hold no marks;
  - outside the marks, no note holds code: a name followed by a bracket, or an operator such as `==`, `&&`, `--`, `*=` or `//`. This would have flagged 88 of the 294 notes before the change.
- **`scripts/test-algorithms-browser.cjs`:**
  - the bubble-sort guide, in all three languages, shows each note's marked code as `<code>`, in the listing's font, with no backtick on screen;
  - the Java binary-search midpoint shows `low + (high - low) / 2` with no fraction drawn.
- **`tests/minus-signs.test.cjs` now reads the notes,** without their marked code. It skips only the listings (under `code`). A backtick in any other published data would show as a backtick, so the test also fails if one appears outside the Algorithms notes.
- **Planted faults:**
  - "`p` runs from 1 up to n - 1." was reported by the minus-sign test;
  - "best = a[i] replaces the old value." with its marks removed was reported by the Algorithms test.

## Checks

- Browser screenshots of eight notes at 1280 and 320 px, before and after: no page overflow, and the code spans stay inside the guide.
- `npm test`, and the browser suites in Inter and in CI's fallback font (see `CURRENT_STATUS.md`).

## Gaps

- **A bare name left unmarked is not caught.** The guard finds operators, calls and indexing outside the marks, not a lone identifier such as "best". The 70 unmarked notes were read by hand.
- **Judgement on one-letter names.** "`i` runs from 1 to n − p" marks the program's variable and keeps the bound as mathematics. Another editor might mark the whole phrase or none of it. The rule above is the one applied.
- **Screen readers** read `<code>` as ordinary text, so the change is visual. How a reader speaks "-" inside code was not tested.
- **The 2026-11-09 high-school record** quotes the Java listing as `low + (high − low) / 2`. It is a dated review record, not page text, and was left as written.
