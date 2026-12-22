# The dashboard password, for the live app

One patch for `main` of `alxprograms/alx-pace`, built on `fffe521`:

- with the optional secret `DASHBOARD_PASSWORD`, the nightly job encrypts the learner numbers and the dashboard asks for the password
- the Friday Slack digest is the same message either way
- without the secret, nothing changes

`pull-request.md` is the pull request's title and text, and `password-card.png` its picture.

From an up-to-date `main` of that repository:

    git switch -c kayode/dashboard-password
    git am path/to/dashboard-password/*.patch
