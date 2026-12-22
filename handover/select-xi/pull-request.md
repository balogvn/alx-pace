# Select XI, a daily SQL game beside Clean Sheet

The learner is the database. Each day brings three SQL queries, and each one fills a line of a football team: read it, tick the players it returns, and call them up. Three wrong calls end the match.

![From left: the status card with both games, a wrong pick explained, a lesson in French, and a finished team in Arabic](https://raw.githubusercontent.com/balogvn/alx-pace/456f3b2f3d6ab34c760e1c42ea93699a409c16c6/handover/select-xi/select-xi.png)

- **It teaches as it goes.** A wrong pick shows why its row isn't returned (`15 >= 31` is false), every query ends with a one-line lesson, and tapping a keyword says what it does.
- **It has Clean Sheet's rhythm.** Everyone gets the same three queries each day, easy on Monday and hard on Sunday, with practice matches any time. Missing a day costs nothing.
- **It is in English, French and Arabic.** The SQL and the tables stay in English.
- **It is free to run.** Squads and queries are made on the phone from the day's number, so there is no server and no question bank, and it works offline.

## On the status card

The two games sit side by side, so the card is no taller than it was and the week's lessons stay where they are. To make room, Clean Sheet's "Play" button is now a link, and its line is shorter ("Spot 3 mistakes").

Only Data Analytics learners are offered Select XI, because Creative Tech teaches no SQL. While Creative Tech is hidden, that is everyone. The shared link (`#select-xi`) opens it for anyone.

## On the dashboard

Finishing the day's match sends one anonymous event with how many of the eleven were in the team. A "Daily games" card shows both games' numbers, and neither is part of the visits. Practice is never counted. In the Slack report only the footnote changes, to name both games.

## Are the answers right?

Nobody reviews a query before learners see it, so the tests do. They run two years of daily queries and 450 practice matches, exactly as shown, in a real database (SQLite), which has to return the same players. They also check the reason given for every row and the facts in every lesson. Before this was opened, 8,883 queries were run in PostgreSQL 16 and MariaDB 10.11 as well, and none differed.

## Worth knowing

- The app's download grows by about 20 KB, once. After that it is cached.
- There is one new key on the phone, `alx-select-xi`. Reset clears it, and the README says what a future change of address should do with it.
- Code the two games share moved into files of its own. Clean Sheet plays as before, with the same tables.
- This merges cleanly with the late reports fix (#29) in either order.

## Checks

- `lint`, `test` (1,052 passed, 1 skipped), `parser:check` and `build` pass. With #29 merged in, they pass too.
- In a real browser: whole matches in all three languages, from a 320 px phone to a laptop, and also by keyboard alone, offline, from a shared link and with the Back button. An accessibility scan at each stage of a match found nothing.

## Before merging

- [ ] Have a French and an Arabic speaker read it through.
- [ ] Play a match on a real phone. So far it has only been tested in a phone-sized browser.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
