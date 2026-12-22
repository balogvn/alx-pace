# "Add it to your CV" on the finished-module card

When a learner finishes a module, the card with their medal now has a third button: **Add it to your CV**. It opens CareerPulse, a separate app that turns short notes into lines for a CV, with the first line already written.

![On the left, Pace's finished-module card, with "Add it to your CV" under "Share on LinkedIn" and "Post in the community". On the right, the CareerPulse page it opens, its note already saying "I finished Data and AI Literacy Foundation at ALX."](https://raw.githubusercontent.com/balogvn/alx-pace/f9c8f3de49551b2b9b5aab7a751f3e824dc87e48/handover/add-to-cv/add-to-cv.png)

## What learners see

- The button sits under the two share buttons, on the first screen even on a small phone. A line below says it opens a separate app.
- It opens in a new tab with a line such as "I finished SQL for Data Analytics at ALX." They add what they built and save it there. Pace keeps its card open.
- Someone who finished a module earlier can press **Share** beside it in the roadmap, and the same card opens.
- In French and Arabic the card is as it was, because CareerPulse is only in English.

## What is sent, and what is counted

- **Sent:** only that sentence. It comes after the `#` in the address, which a browser never sends to a server, so it stays on the learner's device until they save it.
- **Counted:** each tap, by module, and each note that began here and was saved. No names, and not a word of the note.
- **On the dashboard:** both numbers have a card below the daily games. They are left out of the visits, so the visits still compare with earlier months. The Friday report's figures don't change. Its small print now says these are left out.

## Worth knowing

- A first visit downloads about 1 KB more. Nothing new is saved on the phone.
- The button's words are in `src/lib/careerPulse.js`, not `translations.js`, where every string needs a French and an Arabic version. `CLAUDE.md` records this exception and what the two apps rely on from each other.

## Checks

- `lint`, `test` (1,110 passed, 1 skipped), `parser:check` and `build` pass. 36 of the tests are new.
- In a real browser, with a local copy of CareerPulse standing in for the live one: from the last tick in Pace, through the button, to a saved note. The tap and the note were each counted once.
- The card in light and dark, by keyboard, and in all three languages. An accessibility scan of it, and of the dashboard's new card, found nothing.
- 15 deliberate breaks to the new code, each caught by a test.

## Before merging

- [ ] Open https://careerpulse-self.vercel.app/from-pace on a phone. It should say "Add it to your CV". Until CareerPulse's own change is live, that page doesn't exist and the button would lead to an error.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
