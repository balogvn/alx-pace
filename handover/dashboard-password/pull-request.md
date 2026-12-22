# An optional password on the learner dashboard

Merging this changes nothing by itself. The dashboard asks for a password once the repository owner adds one, as a secret named `DASHBOARD_PASSWORD`.

![The dashboard asking for its password](https://raw.githubusercontent.com/balogvn/alx-pace/c666be457b83e3be653bf1d5db6aa97c7a23ffa5/handover/dashboard-password/password-card.png)

## Will it affect the Slack report?

No. The same job posts the same message; in a rehearsal the two were identical, byte for byte. Whoever follows the report's link needs the password, and then lands on that week as before.

## How it works

The dashboard reads `metrics.json` from the public `metrics` branch, so a password that only the page asked for would hide nothing. With the secret set:

- **The nightly job encrypts the file** before pushing it (AES-256-GCM, with a key made from the password).
- **The page opens it on the reader's own device.** The password is never sent anywhere. A device can be asked to remember it, and to forget it.
- **The run's public log** no longer prints learner numbers.

## Switching it on, after merging

1. Choose a password of at least 12 characters, and keep it in a password manager. Four unrelated words work well.
2. *Settings → Secrets and variables → Actions → New repository secret*, named `DASHBOARD_PASSWORD`.
3. *Actions → Learner metrics → Run workflow*.

## Worth knowing first

- **That run replaces the history of the `metrics` branch with a single commit**, by a force push to that branch only. Its older commits hold the numbers unlocked. No numbers are lost, and `main` isn't touched.
- **Some traces stay for a while.** GitHub may still show an old commit to someone who has its address, and the logs of earlier runs keep their headline figures for up to 90 days unless they are deleted.
- **The locked file can still be downloaded**, so it is only as safe as the password is hard to guess.
- **Deleting the secret by mistake never makes the numbers public.** The run turns red and publishes nothing, the Slack report included, until it is put back.
- **A forgotten password can't be looked up, only replaced.** Set a new one and run the workflow: the numbers are collected again from GoatCounter. It still has them all unless *Data retention in days*, in its settings, has been changed from 0. The README has the steps for this and for taking the password off.

## Other branches

- It merges cleanly with #27, the Clean Sheet count, in either order. All tests pass with both.
- If `kayode/sheets-export` is merged later, its `sheets.mjs` needs to read the file with `readMetrics` from `scripts/metrics/io.mjs`. Otherwise it finds nothing to send once the numbers are locked.

## Checks

- `lint`, `test` (966 passed, 17 of them new), `parser:check` and `build` pass.
- The workflow's own steps, run against a throwaway repository with GoatCounter and Slack answered locally: adding the password in the same run as a Slack report, the next morning, losing the secret, changing the password, and taking it off.
- The production build with the real numbers shows the same words and figures from the locked file as from the public one.
- The password card in a real browser at 320, 375, 1024 and 1280px, by touch and by keyboard.
- Not tried: a run on GitHub itself with the secret, which only the owner can add.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_01DGjxh1fXGzgVXr3sc76gsb
