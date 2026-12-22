# Run the numbers job every three hours, so a late start matters less

GitHub starts scheduled runs late. From 13 October to 21 December, the job that updates the dashboard and posts Friday's Slack report started about 8 hours late on a typical day, and nearly 24 at worst.

It is now set for every three hours, and whichever run comes first does the work.

## What changes

- **Slack still gets one report a week**, from the first run after midnight on Friday, West Africa Time.
- **The dashboard's numbers** arrive with the first run after each day ends.
- **The other runs stop at once.** They ask GoatCounter for nothing and commit nothing.
- ***Run workflow* always collects**, as it does now.
- **A run that fails is tried again three hours later** instead of the next day. So something that needs fixing, such as an expired key, turns every run red until it is fixed.

Nothing needs doing after merging. The new schedule starts by itself, and the dashboard's password works as before.

## How much sooner

Replaying GitHub's own delays from those ten weeks, for a report due at midnight on Friday:

| Report in Slack, West Africa Time | Typical day | Nine days in ten |
| --- | --- | --- |
| Before | 07:40 | by 13:10 |
| Now, if GitHub starts every run | 01:45 | by 02:35 |
| Now, if it drops the runs that pile up | 02:45 | by 09:30 |

This is an estimate. GitHub promises no start time for scheduled runs, and says it may drop some when it is busy.

## Another open branch

`kayode/sheets-export` edits the same lines about the schedule, so merging it later will need the two combined. Its own weekly step already goes by the first run on a Friday, which suits this schedule.

## Checks

- `lint`, `test` (983 passed, 5 of them new), `parser:check` and `build` pass.
- The new tests run the job's two scripts through a Thursday night. Breaking the change on purpose in eight ways made them fail each time.
- The workflow's own steps, run against a throwaway repository for 24 to 26 December with the numbers locked: every run on time, 8 hours late, 24 hours late, and two in three dropped. Slack got one report each time, early on the Friday, and the numbers stayed locked.
- Not tried: the new schedule on GitHub itself, which starts only once this is merged.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
