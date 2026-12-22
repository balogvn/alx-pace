# Count each finished Clean Sheet, as its own number on the dashboard

Clean Sheet plays weren't counted, and past plays can't be recovered, so counting has to start before anyone wants the figures.

![The dashboard's new Clean Sheet card, with made-up numbers](https://raw.githubusercontent.com/balogvn/alx-pace/a5b93b2a8f12f14f59f38d893f187fd8a76c2a8e/handover/clean-sheet-count/dashboard-card.png)

*The numbers in the picture are made up.*

## What changes

- **In the app:** finishing the day's sheet sends one anonymous GoatCounter event, named with how many of its three mistakes were found: `clean-sheet-found-3`. Learners see no difference.
- **On the dashboard:** a card with the sheets finished, how many had all three mistakes found, and the mistakes found altogether.
- **The visits stay comparable.** The new events are left out of them, on the dashboard and in the Friday Slack digest. The digest gains no new line, but its small print now says what is left out.

## Worth knowing

- GoatCounter's own page counts each finished sheet as a visit, so its total will be higher than the dashboard's by the number on the card.
- The day's sheet is counted once in each browser, when the third mistake is found or at the third miss. Practice tables, sheets left halfway, sheets finished offline and browsers that ask not to be tracked aren't counted.
- Anyone with a shared link can play, so this is a number of sheets, not of learners.
- Counting starts as learners' apps pick up the new version. Dates before the first one counted show "–" rather than 0, because people could already play.

## Checks

- `lint`, `test` (961 passed), `parser:check` and `build` pass.
- In the built app, with its GoatCounter calls intercepted: one event as a sheet is finished, and none while playing, after a reload, in practice, or with Global Privacy Control on. A learner's first open of the day still sends 3.
- The dashboard was looked at with made-up data, 1280px and 375px wide.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
