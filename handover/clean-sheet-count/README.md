# The Clean Sheet count, for the live app

One patch for `main` of `alxprograms/alx-pace`, built on `4b5b6de`:

- each finished daily Clean Sheet is counted, once
- the dashboard shows it as a number of its own, left out of the visits

`pull-request.md` is the pull request's title and text, and `dashboard-card.png` its picture.

From an up-to-date `main` of that repository:

    git switch -c kayode/clean-sheet-count
    git am path/to/clean-sheet-count/*.patch
