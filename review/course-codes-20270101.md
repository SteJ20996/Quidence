# Course codes, a pilot: Financial Accounting and the cross-disciplinary projects

Date: 2027-01-01. Asked for by the owner: one code for a course, one shared code for the cross-disciplinary projects, and whoever has a code keeps getting updates.

## What a visitor sees

| | Without the code | With the code |
| --- | --- | --- |
| Financial Accounting | Lesson 1 in full; the names and goals of lessons 2 to 8; the names of the six practice parts and the three field projects | Everything |
| Cross-disciplinary projects | Project 1 in full; the question and the subjects of the other three | Everything |

A course without a code in Cloudflare is open to everyone, as before. Merging this change therefore locks nothing. The owner locks or opens a course in Cloudflare, without a new release. The steps are in `DEPLOYMENT.zh-TW.md`.

## How it works

- `scripts/build-course-samples.cjs` lists five content files. The build publishes a sample of each at its usual address. The full text goes into the Worker's script (`worker-release/`), which Cloudflare runs and never serves as a file. An odd spelling of an address can only reach the sample.
- `worker/course-codes.mjs` answers for these five addresses and for `/api/course-code`. All other files are served without it.
- A right code sets one cookie for that course, signed with a key that only Cloudflare holds. It does not contain the code, a name or a number for the person. It lasts 400 days and is renewed on each visit.
- The cookie does not depend on the code. Changing a code stops new entries and keeps those who are already in, so that "updates included" stays true. Changing the key closes every browser.
- The full text is taken from the same files at every release, so an update reaches everyone with access at once.

## Saved work

The rule was that a lock must never cost a learner an answer.

- A course record with work in lessons 2 to 8 cannot be checked against the sample. The page keeps it byte for byte, says so, offers a download, and does not offer to replace it. Until the code is entered, such a learner cannot use lesson 1 either.
- All subjects' projects share one saved portfolio. The accounting part is set aside unchanged and put back with every save, so the other subjects go on as usual.
- Answers in the three locked cross-disciplinary projects are carried along unchanged. The session notes say that they are not included until the code is entered.
- A record made in the sample opens in the full course with its answers, and the other way round if only lesson 1 was used. This was tried with the record format of all nine versions of the course.

## What this does not protect

- **The repository is public.** Everyone can read all texts and answers there. The codes only matter once the repository is private, and copies made before then cannot be called back.
- One code for everyone can be passed on. Nobody can see who did it. The answer is a new code, and then every buyer who has not entered yet needs the new one.
- Someone with access can copy the text. The drawing code of the lessons (`assets/accounting-models.js`) stays public; it has no lesson text or questions.
- There is no limit on attempts. With 12 random letters and digits, guessing is hopeless; with a word it is not. Codes under 10 characters never work.

## Where it is sold

The codes are a tool; whether a course may be sold is another question. China's rules on tutoring (Ministry of Education order 53 of 2023, article 18) punish paid, unapproved teaching of school subjects to school pupils, also under another name. They do not say whether a website for self-study counts, and no case about one was found. The owner was advised to sell only Financial Accounting, which is not a school subject, and to keep the school courses free. This is not legal advice.

## Checks

- Twelve tests (`tests/course-codes.test.cjs`). One builds the release and looks for more than 900 locked texts in every public file. Titles are public on purpose.
- A browser test on the built site (`scripts/test-course-codes-browser.cjs`): a visitor in three appearances at 1280, 390 and 320 px, and a learner whose course is locked after they have worked in lessons, practice, projects of two subjects and two cross-disciplinary projects.
- The built site was also run once in Cloudflare's own runtime (Wrangler 4.177.0, `wrangler dev`) with ten spellings of the addresses. A dry run of the deployment passed. Nothing was deployed.
- Seven mistakes were planted in copies. Six were found. The seventh, one signature for all courses, was missed; a test was added that finds it.

- `npm test` passes. All 28 browser suites pass in both fonts (56 of 56).

## Open

- Whether Cloudflare's preview builds accept the new settings can only be seen on the pull request.
- Cloudflare's documentation does not say in plain words that a later `wrangler deploy` keeps secrets set in the dashboard. It says so for deployments with a secrets file. After the first release that follows setting the codes, open the course in a private window and see that it is still locked.
- No learner has tried the code box.
