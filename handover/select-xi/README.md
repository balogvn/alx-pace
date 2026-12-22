# Select XI, a daily SQL game

Work in progress, made against the live app's `main` at `ba45bb9`. Not ready to merge.

The learner is the database: each of three queries fills one line of a football team with the players it returns.
There are 28 kinds of query at three levels, drawn from the day's number, so nothing is downloaded and there is no question bank to run out.

To carry on, in a clone of the live repo: `git am handover/select-xi/0001-*.patch`

**Done:** the queries, the rules, the screen in English, and tests that hold every answer and every explanation to a real database (SQLite, which comes with Node).
The same queries were also run in PostgreSQL 16 and MariaDB 10.11: 8,883 queries, none different.

**Left, if it goes into Pace:**

- French and Arabic in `src/i18n/selectXiStrings.js` (the translation tests fail until then)
- a row under Clean Sheet's in the status card, and `#select-xi` to open it
- saving to `alx-select-xi`, its row in the README and a decision on the handoff link
- one event when a daily team is finished, and its number on the dashboard
- team 1's date in `src/lib/selectXi.js`, set to the day it goes live
