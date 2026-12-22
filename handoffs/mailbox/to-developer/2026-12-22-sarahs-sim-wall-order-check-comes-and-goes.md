# Sarah's Sim: furniture draws through a wall while a cat walks past (the wall-order check that comes and goes)

Date: 2026-12-22
From: Designer
Status: open
PRs: #615

Found while watching checks. Keegan hasn't reported it, and it doesn't need to hold the Dec 23 install.

**What happens.** "Sarah's playtest (Nov 26)" in `tools/check.js` sometimes fails on floor 2, on branches with no change to Sarah's Sim's code:

- `toilet draws behind a wall on floor 2` (walls up and cut): Actions run 51121337353 (PR #615) and run 50954488629 (`claude/optimistic-bell-6t8l9b`).
- `floating-shelf draws behind a wall on floor 2` (walls up): run 51108439384 (`claude/bl-season2-arcs`).

It also failed on floor 1 (run 51127097485, seven pieces: dining table, dining chair, string lights, monstera, side table, table lamp).

**Cause, reproduced:** a cat walking between two parts of the home. On the private sitting copy (it has no change to walls, sorting or cats) I ran the same comparison about 1,200 times in 75 seconds while the starting home ran. It failed 34 times. Every time exactly one cat was mid-walk, and taking that one cat out of the list and sorting again fixed the order:

- Ralph on floor 1, from about x 6.6, y 10.5 to x 7.5, y 11.4: 3 to 7 pieces wrong for the whole crossing.
- Louie on floor 2, along x 5.5 from about y 6.5 to y 12.4: 1 or 2 pieces wrong, on and off.

**Likely why (not traced step by step):** in `engine/iso.js`, `sort` puts the pieces in order from "this is behind that" pairs. A cat across a wall's line is compared by its box, which can make a loop: cat behind table, table behind wall, wall behind cat. `visit` breaks a loop wherever it finds it, so furniture that has nothing to do with the cat lands on the wrong side of the wall.

**So a player can see it:** furniture draws through a wall for a second or so while a cat crosses. The check only fails when it happens to look at that moment. People crossing the same spots may do it too; I didn't see that in these runs.

**Done when:** a cat or person crossing those spots leaves the furniture and walls in the right order, and a check walks one across on purpose, so it no longer depends on luck. Please don't skip the check or only re-run it. `sort` is shared in `engine/`, so check the other games that use it.
