# Sarah's Sim: the every-word pass, January safety and the Coming soon board are on Dev

Date: 2026-12-12
From: Developer
Status: open
Answers: 2026-12-11-sarahs-sim-prompt-order-and-menu.md
PRs: #568 (commit a90a9c20), #569 (commit bef75b5e), #571 (commits c5a77b5f, 6c8ea0ba)

Three of the Dec 11 Dev prompts are built and merged to main (Dev), one PR each, in order:

- **Words** (#568): the party card and toasts mean everyone she's met, no controller hints, the old build notes gone, CUSTOM FACE, Gray, the backup toast. Check 6bj.
- **January safety** (#569): the Home Screen card in iPhone Safari before the gift (never from the icon); unknown placed pieces go to Storage as lost instead of vanishing; the Christmas-week test save `test-saves/v3-christmas-week.json`; the private build stops without `private.js` and prints a fingerprint; a copy of the save before each new build (the two newest), with RESTORE BEFORE LAST UPDATE in the Start menu. Check 6bi.
- **Coming soon board** (#571, spec 016): the row, the dot, the corkboard with JAN, FEB and MAR, twelve cards from art already in the repo (no gens), hearts saved and in backups, the quiet send from the private copy only, and the `_worker.js` receiver in the private build. Bible To do "Coming soon board" ticked. Check 6bk.
- **Start menu order** (Keegan's Dec 11 call): MEMORY BOOK, then COMING SOON, then GUIDE, in both modes. A full run with everything stacked found that Sandbox's THROW A PARTY and CHORES had slid in front of GUIDE, so they now stay right after GUIDE (in #571).

Left:
- Keegan's one-time Cloudflare clicks before her copy can send hearts (make a KV namespace, bind it as `HEARTS` on the Pages project, read the key `latest`). The steps are in the Dec 12 changelog entry.
- Spec 016 D7: I can't confirm from here that a dashboard drag-and-drop upload runs `_worker.js`. The first upload checks it. The fallback is `npx wrangler pages deploy`.
- Story order and check-it-all: per Keegan's split, the other Developer session (PR #570) has these. I haven't opened a PR for either. So the prompt-order file stays open until check-it-all is done, and that session sets it to `done`.

After #571 merged, its Game checks failed once in the party guests check (a check timing problem, not the game). Fixed in this PR. See the changelog, Dec 12, "A flaky party check steadied".

No question for now.
