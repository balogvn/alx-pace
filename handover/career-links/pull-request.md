# "Add to your CV" and a guide to getting a job, in the status card

Learners who have finished a module now have two links under the day's games: **Add to your CV** and **How to get a job**. Until now the CV button was on the medal card alone, which opens by itself once and is hard to find again.

This also takes the names of the two programmes that are switched off out of everything people can see.

![Two phone screens. On the left, the status card with "Add to your CV, Module 2" and "How to get a job, by 80,000 Hours" on a line under Clean Sheet and Select XI. On the right, the card for a completed course, with the same two links at its foot.](https://raw.githubusercontent.com/balogvn/alx-pace/d523642f5742d105673e13e9645232b6441a5b57/handover/career-links/career-links.jpg)

## What learners see

- **Add to your CV** opens a separate app with the first line already written, such as "I finished SQL for Data Analytics at ALX." It offers the module finished last. It shows with Pace in English only, because the other app is in English only.
- **How to get a job** opens [80,000 Hours' guide](https://80000hours.org/career-guide/how-to-get-a-job/), which is free. It shows in every language, and in French and Arabic it says the guide is in English.
- **When:** from the first visit after finishing a module. A learner who hasn't finished one sees no change. The line never appears while someone is ticking, so nothing moves under their finger. The medal card has the CV button for that moment.
- **At the end of the course,** the card that closes it has both links.
- **The medal card's button** now says "Add to your CV" too. Nothing in Pace names the app it opens.

## Programmes that are switched off

No screen named them, but these did: the link preview and its picture, the install description, two share pages and the README. They now follow the same switch as the picker: switch a programme back on, and the tests name what to regenerate. The two share pages still open the app, for posts that link to them. No course content or code was removed.

## What is counted

- Each tap on either link, with no names. The dashboard has a number for each, beside the CV notes saved.
- They are left out of the visits, so the visits still compare with earlier months. In the Friday report only the small print changes, to say so.

## Worth knowing

- A first visit downloads under 1 KB more. Nothing new is saved on the phone.
- "Add to your CV" keeps the address it opens today, so this doesn't depend on any other change.

## Checks

- `lint`, `test` (1,172 passed, 1 skipped), `parser:check` and `build` pass.
- 44 whole pages compared with the live version, in light and dark, on a phone and a laptop: with the two links taken out, every one is identical.
- The links at six widths in three languages (72 pages): each at least 44px tall, nothing cut off, no sideways scroll.
- In a real browser: each link opens the right page in a new tab and is counted once. Both can be reached and seen by keyboard, contrast is above the WCAG minimum in every colour of the card, and an accessibility scan found nothing.
- The code broken on purpose in six ways, each caught by a test.

## After merging

- [ ] On a phone with a finished module, tap **How to get a job** once. 80,000 Hours' site couldn't be opened from where this was built, so its address comes from a web search.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
