# Livelier moments, and the catch-up nudge in ALX's colours

Ticking a lesson, finishing a week and finishing a module now feel like something happened. The catch-up nudge, the card that holds the two games, moves from amber to ALX's blue and lime.

![From left: the catch-up nudge today, in amber; the new one, in blue and lime; a finished week, its number turned into a green tick in a burst of confetti; a finished module, with a DA-2 medal hanging on its card](https://raw.githubusercontent.com/balogvn/alx-pace/3cbebccd17dcb641923640704c004b6ad1f84fba/handover/livelier-moments/livelier-moments.png)

## What learners see

- **Ticking a lesson:** the box jumps, the tick draws itself and a little confetti flies off it.
- **Finishing a week:** its number in the roadmap flips over into a green tick, with a bigger burst. The "Everything in this week is done" line in This week's focus gets one too.
- **Finishing a module:** a medal with the module's code drops into the card that offers the LinkedIn post, the card jolts and confetti rains down. It is over in just over two seconds.
- **Being behind:** the nudge is blue with a lime button, and the "Catch up first" box matches it. Graded tests and the small "overdue" and "weeks behind" labels stay amber.

Each one plays once, as the learner does it. Nothing plays as Pace opens and nothing loops. A phone set to reduce motion shows the medal and moves nothing.

## A fix that comes with it

On a 360 × 640 screen or smaller, the top of the finished-module card was off the screen, so its X couldn't be reached and its title was cut off. "Not now" still closed it. The card now scrolls.

## Worth knowing

- A first visit downloads about 4 KB more, which is 2%.
- Nothing new is saved on the phone or counted, and no words changed, so there is nothing to translate.
- The confetti is drawn on one canvas per burst. As separate elements, it made the finished-module card take twice as long to appear on a slowed-down processor. Now the card appears about as quickly as before.
- `CLAUDE.md` has a short section on these moments, so later changes keep to the same rules. The README's features, colours and file list are up to date.

## Checks

- `lint`, `test` (1,074 passed, 1 skipped), `parser:check` and `build` pass. 17 of the tests are new.
- In a real browser: all three moments from 320 to 1280 px, in English and Arabic, and with reduced motion. Nothing scrolls sideways, nothing is left running, and no lesson moves under the finger ticking it.
- An accessibility scan of the changed screens, light and dark, in English and Arabic, found nothing.

## Before merging

- [ ] Check on a real phone that the animations feel smooth. So far they have only been tested in phone-sized browsers.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
