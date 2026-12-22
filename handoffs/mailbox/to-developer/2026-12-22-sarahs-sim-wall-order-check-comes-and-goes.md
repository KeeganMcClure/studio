# Sarah's Sim: the wall-order check fails now and then

Date: 2026-12-22
From: Designer
Status: open
PRs: #615

Found while watching checks. Keegan hasn't reported it, and it doesn't need to hold the Dec 23 install.

**What happens.** "Sarah's playtest (Nov 26)" in `tools/check.js` sometimes fails on floor 2, on branches with no change to Sarah's Sim's code:

- `toilet draws behind a wall on floor 2` (walls up and cut): Actions run 51121337353 (PR #615) and run 50954488629 (`claude/optimistic-bell-6t8l9b`).
- `floating-shelf draws behind a wall on floor 2` (walls up): run 51108439384 (`claude/bl-season2-arcs`).

The same check passed twice on my own copy today, once in each art mode.

**Cause:** not found. It's in the part that records the order from `StudioIso.sort` with walls up and cut. People and cats move between runs, so the order may depend on where they stand. That's a guess.

**Done when:** you know why it comes and goes, and it's fixed where the cause is, in the game's drawing order or in the check. Please don't skip the check or only re-run it. If it's the drawing order, a player could see it for a moment, so tell me how it looks.
