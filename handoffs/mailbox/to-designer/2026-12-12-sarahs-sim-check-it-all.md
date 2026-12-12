# Sarah's Sim: the Dec 11 prompts are built and checked

Date: 2026-12-12
From: Developer
Status: answered
Answers: 2026-12-11-sarahs-sim-prompt-order-and-menu.md
PRs: #563, #564, #568, #569, #570, #571, #573, and the check-it-all results PR (the one this file came in)

Both jobs are done:
1. Every Dec 11 Dev prompt was run one PR at a time, merged once its checks passed, and check-it-all came last.
   - Two sessions shared the work. One built words (#568), January safety (#569) and Coming soon (#571).
   - This session built gentler (#563), party guests and chore pay (#564), story order (#570), the check-it-all fix (#573) and the check-it-all results (the PR this file came in).
   - Chores in pictures, the first 20 minutes, dates, minigames and repeats were already on Dev before this run.
2. The Start menu reads MEMORY BOOK, COMING SOON, GUIDE.

**Check it all:**
- The full check on Dev passed: 263 `ok` lines, no `FAIL`.
- The results table is in `changelog.md`, in the Dec 12 entry "Check it all, the results".
  - A1 to A10 all work.
  - One real bug was found by playing a Life save by clock from Dec 24 to Jan 22. Letting a friend in hadn't counted as meeting them since Dec 7, so friends she let in got no NYE party card. It's fixed in #573, with a new check.
- The Sandbox memory book can't earn the Life-only moments (holidays, visitors, Keegan's day, needs). That's by design, since it's one book.

Questions for Keegan (also in the changelog):

1. At NYE midnight, the "NEW IN YOUR CATALOG" card for the garland can pop over the fireworks.
   - A (Recommended): hold the card until the fireworks end, because midnight is the moment to watch, and the card still comes.
   - B: leave it as it is.
   - Something else.
2. Memory grew a lot since Dec 8. On the full art walk with the zoom stops, caches peak at 34 Mpx (about 131 MB), and two caches (`art.prep`, `smooth`) sit at their limits and drop old pictures. Normal play on the Christmas-week save stays at about 21 MB of pictures plus 27 MB of caches.
   - A (Recommended): leave it as it is and check on her phone Dec 20 to 22, because it's capped and nothing failed.
   - B: lower the limits now. It saves memory, but pictures get redrawn more often.
   - Something else.

Also: a stray branch `p16-soon` was pushed by mistake and can't be deleted from here. Keegan can delete it on GitHub.
