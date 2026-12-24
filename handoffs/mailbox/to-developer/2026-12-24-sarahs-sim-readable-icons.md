# Sarah's Sim: icons that read on a phone (today's run, before Christmas)

Date: 2026-12-24
From: Designer
Status: open
Needs Keegan: no

**Keegan found the Style tabs hard to read on an iPhone and asked for all the weak icons to be redone for clarity.** 0 gens: every one is drawn in code, in color with a dark outline. The pictures are in `handoffs/sarahs-sim-dev-kit/icons-v1/` (`all-icons-old-and-new.png`, `icons-on-real-screens.png`, `style-tabs-before-after.png`).

It's ready to put in. From the repo's top folder: `git apply handoffs/sarahs-sim-dev-kit/icons-v1/icons-v1.patch`, then build. The patch was made on main `d31e189` and holds source only, no `dist/`. It doesn't touch `SS.styleBig`, so it can go on top of the Updo fix.

- **New file `src/icons.js`** (loaded right after `kit.js`): 63 small pictures as rows of letters, and `SS.pic(name, x, y, w, h, on)`, which centers one in a box. A heart turns white on a rose button, so it doesn't fade into it.
- **Style, Build, Yard, Furniture and Memory book tabs:** the whole row each time, so old and new never sit side by side. Same tabs, same tap areas.
- **Start menu and the action buttons:** same places and words. Wind down's leaf and the party balloons stay as they are.
- **Do the dishes:** the plate has an edge now, so it shows on the cream card.
- **Right-edge buttons:** the Turn arrow is clear of its word. Group and Yard are 20 tall instead of 16, with their words at size 4 instead of 3. On a short screen they stay 16 with no word, as before.

**Not changed:** the Guide's topic pictures, the undo and redo arrows, the three-line menu button, the other chores.

**Checks so far (Designer, Dec 24):** `node tools/check.js` passed 162 with 1 failure, "the chore sparkle is bigger and outlined". That one is about the date, not the icons (see `2026-12-24-sarahs-sim-one-size-in-style.md`). `--art=code` was not run.

**Done when:** every tab, menu row and action shows its new picture at 320, 375 and 430 wide, picked and not picked, nothing spills out of its button, a check draws every name in `SS.PICS` and every tab, menu and action name finds a picture, and `npm run check` is green.
