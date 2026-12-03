# Source-review decisions

No completed rights-clearance decisions have been recorded yet. Store reviewed decisions here separately from the generated inventory. Include item ID, reviewed fingerprint, reviewer, date, known inspirations and source links/files, comparison notes, human contribution record, permission evidence where needed, and outcome. A changed fingerprint invalidates the applicability of an older decision until reviewed again. Do not upload private student records or third-party source PDFs without authorization.

The 2026-10-07 structured preliminary file contains 56 AI-assisted screening drafts for the current diagnostic/project definitions. It is not a completed human review or rights-clearance decision. The ledger remains not-cleared. A human reviewer must verify the fingerprint, sources, contribution and permission evidence before recording a conclusion.

The 2026-12-03 contest-problems file screens the 25 problems of Contest Problem Solving (bank `contest-thinking-1`) against the original contest problems. It withdrew 23 and kept 2. Withdrawing a problem needs no clearance; the 2 kept problems are not cleared by this AI-assisted screening and stay not-cleared in the ledger.

The 2026-12-03 contest-new-problems file records the screening of the 22 problems written afterwards from eight problem-solving methods (bank `contest-thinking-3`): for each, the searches, the nearest problem found and how it differs, and the 26 drafts replaced before any was added. It is also AI-assisted and clears nothing; all 24 problems stay not-cleared in the ledger. `tests/contest-problems.test.cjs` requires every problem in the bank to match, by fingerprint, a kept entry of exactly one of these two files.
