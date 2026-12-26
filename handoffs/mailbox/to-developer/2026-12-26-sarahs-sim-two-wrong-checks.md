# Sarah's Sim: two checks fail when the game is fine

Date: 2026-12-26
From: Designer
Status: open
PRs: #657 (text only, where both showed up; run 51981530041)

Two checks in `src/tools/check.js` fail with `--art=code` without a game change. Please fix the checks, not the game.

1. **"Life shows the change made in Sandbox" (part A).** It fails every time from Dec 25 on, on `main` too (reproduced on 6ccc7212). The check compares how many pieces each home has. From Christmas Day the game adds a `christmas-gift` piece to a home, so the counts can match by chance. With the clock on Dec 22 no gift is added. Life really does still have its armchair. Suggested fix: check that `club-armchair` is still in Life, instead of comparing counts.
2. **"With ?art=code the wink changes the code figure" and "the wink at 1x lasts past 300 ms" (small cute touches).** This one comes and goes; it also failed on Dec 24 (8502e5b). The standing breath moves the figure 1 px for 300 ms every 2 to 3 seconds. The check turns blinks off but not the breath, so a breath landing between two of its pictures looks like a wink. Seen on `main`: two different standing pictures within 6 seconds with no wink at all. Suggested fix: hold `StudioRig.idle` still during the check, the way it already holds `StudioRig.blink`.

After both, run `npm run check` once with the clock on a December 26 date or later.
