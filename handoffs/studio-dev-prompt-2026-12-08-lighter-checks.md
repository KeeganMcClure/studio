# Developer job: lighter automatic checks (Dec 8, 2026)

Paste this to the Developer.

---

Keegan's call (Dec 8, 2026): Sarah's Sim moves to a private repo after Dec 25, and the Hak Nam bar game starts in its own private repo. Private repos on GitHub's free plan get 2,000 Actions minutes a month. Today `.github/workflows/checks.yml` runs `npm run check` for all four games on every push to every pull request (about 30 minutes a run; the last 100 runs used about 2,880 minutes). Make the checks lighter without losing the safety net. This is a build change only; no bible or spec changes.

1. **Test only what changed.** On a pull request, run `npm run check` only in the games whose `games/<game>/` folder changed. If `engine/**` or the workflow itself changed, run every game, as now.
2. **Quick check on each push, full check before merge.** While a pull request is a draft, or for each new push, run a smoke check per changed game (build `dist/`, load it at 375 × 667, no console errors; aim for about 1 minute). Run the full `npm run check` when the pull request is marked ready for review and on `workflow_dispatch`. If a game's check has no quick mode, add `npm run check:quick` to that game's `package.json` reusing the existing check script with a flag; don't fork the checker.
3. **Cancel stale runs.** Add a `concurrency` group per pull request with `cancel-in-progress: true`, so a new push stops the old run.
4. **Cache the browser.** Cache the Playwright Chromium download between runs (`actions/cache` keyed on the Playwright version).
5. **Heavy tests stay local.** The 600-random-press and multi-seed runs keep running in your own cloud session before you mark a PR ready; note that in each game's changelog line, not in CI.
6. Write the same rules into a short comment at the top of `checks.yml`, and add one line under Across games in `studio-bible/rules-checks.md` is **not** yours to edit: if the wording there now reads wrong, tell Keegan instead.

Done when: a PR touching only one game runs only that game; a draft push finishes in a few minutes; marking it ready runs the full check; an engine change still runs every game. Log it in each game's `changelog.md` as a build-process note and report the minutes used by one run before and after.

The same workflow (one game, no loop) will be copied into the bar game's private repo when it exists.
