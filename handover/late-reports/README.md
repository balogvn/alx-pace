# Late reports, for the live app

One patch for `main` of `alxprograms/alx-pace`, built on `ba45bb9`:

- the numbers job is set for every three hours instead of once a day
- the first run after a day ends collects it, and on a Friday posts the Slack digest; the others stop at once

`pull-request.md` is the pull request's title and text.

From an up-to-date `main` of that repository:

    git switch -c kayode/late-reports
    git am path/to/late-reports/*.patch
