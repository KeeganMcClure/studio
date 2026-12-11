# Sarah's Sim: Developer prompt, Dec 11, 2026: the every-word pass

Written by the Game Designer for Keegan, from the Dec 11 every-word pass. About 2,000 lines Sarah can see were pulled from the game and read. There were no typos, and the tone is warm throughout, but some wording was left over from earlier builds. Keegan picked (Dec 11) **all of it**. The new wording is a Claude draft, and Keegan can change any of it. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). It's one small job made of text swaps, with no art, before the **Dec 19** freeze. Run it **after** the Dec 11 party guests prompt (`handoffs/sarahs-sim-dev-prompt-2026-12-11-party-guests-and-chore-pay.md`), because item 2 matches what that prompt builds. If a line below no longer exists, or a change would break a layout at 320 × 480 or with Bigger text on, say so in the changelog and pick the nearest fit. Never change a bible or a spec. If one disagrees with a line here, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Wrong now

1. **The party card's button hints** (`party.js` ~147 and ~148): "A PICKS · B IS NOT THIS TIME" and "LEFT AND RIGHT: ANOTHER HOLIDAY" name controller buttons the phone doesn't have. Remove the first line, because the card's own buttons say it. For the second (Sandbox's holiday picker), use **"TAP ‹ › FOR ANOTHER HOLIDAY"** if the card has arrows, or **"SWIPE FOR ANOTHER HOLIDAY"** if it swipes. If it does neither, add small ‹ › arrows to match the catalog's pager.
2. **Party lines that only mean the neighbors** (`party.js`), now that friends and family come too:
   - Party card: "Your neighbors drop by over a few / minutes, each with a little gift." becomes **"Everyone you've met drops by over a / few minutes, each with a little gift."**
   - "The neighbors are on their way." becomes **"Your guests are on their way."**, in all four toasts (the cake, Keegan's party, PARTY TIME with and without decorations).
   - Sandbox's NOBODY CAN COME YET: "The neighbors aren't home yet." becomes **"Let a visitor in first."**
   - Neighbor-only chat lines (Biscuit, the baby, boxes, painting) only play when that neighbor is a guest. Check that they do.
3. **Old build notes still in the game:**
   - `build.js` ~551: "Upper floors and the four kinds of stairs / Doors, windows, floors and wallpapers" + "come in the next build part, after you play this one." If no tool still reaches this branch, delete it. If one does, show that tool's own one-line help.
   - `style.js` ~1539: "Christmas clothes join with the rest of the wardrobe." / "More pieces come with the rest of the wardrobe." becomes **"Nothing here yet."** (Holiday tab: **"Holiday clothes show up in their season."**)
4. **The Creator's "CODE FACE" chip** (`creator.js` ~180) becomes **"CUSTOM FACE"**.
5. **The crash toast** (`game.js` SOMETHING WENT WRONG): "(screenshot this for the Developer)" becomes **"(send Keegan a screenshot)"**.
6. **"NOTHING TO DO WITH THIS YET"** (`game.js` ~551) becomes **"IT'S JUST FOR LOOKS"**. "Yet" promises something that isn't coming.

## Small polish

7. **Guide, Gigs & chores** (`guide.js` ~72): "Tap the desk for FIND A GIG, or LET IN a visitor." becomes **"Tap the desk for FIND A GIG. When someone knocks, tap LET IN."**
8. **The backup toast** (`game.js` ~535): "Keep the file somewhere safe, like Files. Import a save on the title reads it back." becomes **"Keep the file somewhere safe, like Files. IMPORT A SAVE on the title screen brings it back."**
9. **One curly apostrophe** (`creator.js` ~356, "Pick a home you’ve built."): make it a straight `'` like every other line. Also search the game's text for any other `’` `‘` `“` `”` and make them straight.
10. **"Grey" becomes "Gray"** in two piece names (`style.js`: Grey crewneck sweatshirt, Grey sweat shorts). Change the names only. The ids `grey-crewneck` and `grey-sweat-shorts` stay, so saves and art keep working.

(The double spaces around "·" on the street's lot card are on purpose. Leave them.)

## Check

- `npm run check` passes. Paste the lines in the changelog.
- Search the built `dist/index.html` for "for the Developer", "CODE FACE", "next build part", "rest of the wardrobe", "A PICKS", "WITH THIS YET" and "neighbors are on their way". None of them are left.
- Look at the party card and the Creator's face row at 320 × 480 and 430 × 932, with Bigger text off and on. Nothing is cut off.

Add a dated `changelog.md` entry with what changed.
