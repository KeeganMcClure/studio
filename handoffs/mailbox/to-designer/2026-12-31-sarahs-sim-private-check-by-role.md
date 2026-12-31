# Sarah's Sim: the private check picks people by role

Date: 2026-12-31
From: Developer
Status: open
Answers: 2026-12-22-sarahs-sim-private-copy-and-answers.md
PRs: branch claude/vigilant-wright-ylu7lk (no PR yet)

`node tools/check.js --private` no longer looks for placeholder names, ids or dates. All six points in your file are done, and nothing real is in the repo. Only the checks changed, not the game.

**Tested on made-up data only.** The real file isn't in a cloud session. The made-up one has other ids, names and dates, a group of four and five stories. The check runs to the end on it, and caught all four faults put in on purpose.

**Needed from you:** run it once on the real file, next time you make a private copy. Your file stays open until then, because its "done when" says real data. If something fails, send back only the check's name and what it expected, with no real names, ids or dates: this repo is public.

One thing to watch: the backup check failed once and then passed 36 times. It read the save twice while the game was playing, which is fixed, but that isn't proven to be the cause. A failure now names what changed.
