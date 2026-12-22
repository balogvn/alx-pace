# Clean Sheet, a daily spot-the-mistakes puzzle, and the day each lesson is ticked

Two changes, one commit each, so either can be reverted without the other.

![Clean Sheet's place at the foot of the status card, then a found mistake explained in English, French and Arabic](https://raw.githubusercontent.com/balogvn/alx-pace/9950878ba0438abb97f6ad860f0473e9eeca22ce/handover/clean-sheet/clean-sheet.png)

## Clean Sheet

Where the quote of the day was, the status card now opens a daily puzzle: a small table with three mistakes in it, the same for everyone that day. Tap a cell and flag it. Each mistake found says why it is wrong and which formula would catch it in a real spreadsheet. Three misses end it.

- Easy on Monday, hard on Sunday, with practice tables any time. Missing a day costs nothing: there is no streak.
- English, French and Arabic. The tables themselves stay in English, as lesson titles do.
- The result shares to WhatsApp, and its link (`#clean-sheet`) opens the puzzle, for newcomers too. The phone's Back button closes it.
- Every table is made on the phone from the day's number. There is no server, no question bank and no running cost, and it works offline.

Nobody reviews a table before learners see it, so a test does: a referee that isn't told what was planted must find exactly the three mistakes on four years of daily sheets and 3,000 practice ones.

## The day each lesson is ticked

The app saved which lessons were ticked, never when, and past dates can't be recovered. Each tick now also saves its date, on the learner's own phone. Nothing on screen shows it yet: it is there so a later plan can be based on how fast someone has been going. Weeks ticked in one go through "Already started?" stay undated.

## Worth knowing

- The puzzle appears during the course's weeks, as the quote did, so not in the countdown or after graduation. A shared link opens it for anyone.
- The status card is 16px taller than on a day with a one-line quote, the same as on a day with a two-line one. The first checkbox ends at y=772 on a 375×812 phone, within the 776 the app holds to.
- The app's download grows by about 17 KB, once, then it is cached.
- Plays aren't counted in GoatCounter. Every event adds to the dashboard's visits, so counting them is a separate decision.
- Two new keys, `alx-tick-dates` and `alx-clean-sheet`. Reset clears both. Neither travels from the old address, which never had them; the README says what a future move should do.

## Checks

- `lint`, `test` (949 passed), `parser:check` and `build` pass. The first commit passes lint, tests and build on its own.
- In a real browser: every table in every language at six screen sizes, a whole game by keyboard alone, offline, Back, a shared link, copying, Reset, and an accessibility scan at each stage of a game.

## Before merging

- [ ] Show it to the programme manager: learners will see it as coming from ALX.
- [ ] Try it on a real phone. It has only been tested in a phone-sized browser.
- [ ] Have a French and an Arabic speaker read it through.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
