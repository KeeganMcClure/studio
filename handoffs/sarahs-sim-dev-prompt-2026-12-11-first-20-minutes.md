# Sarah's Sim: Developer prompt, Dec 11, 2026: fixes from the "first 20 minutes as Sarah" review

Written by the Game Designer for Keegan. On Dec 11 the Designer played a fresh save the way Sarah will on Christmas morning: `main` at a4ef44b, `dist/index.html` in Playwright's iPhone 15 Pro Max profile (430 × 739, the page size with Safari's bars showing), the clock set to **Fri Dec 25, 9:30 AM, America/New_York**, with tips on and pictures loading the way the game normally loads them (no `SS_ART_EAGER`). Keegan picked (Dec 11): **all 7 fixes plus the small things**, before the Dec 19 freeze. Screenshots are in the project files (`reviews/sarahs-sim-first-20-min-2026-12-11/`). Copy everything below the line into the Developer. This needs no new PixelLab gens.

What worked well, so nothing below changes it: the gift opening, Keegan's note on its paper, "Put in the book", the first gig from start to hand-in, trying on clothes in Style, buying a piece, saving, and the Guide's contents.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Eight jobs, in order, all before the **Dec 19** freeze so the Dec 20 to 22 phone test covers them. If an earlier Dev prompt is still open, finish its current job first.

Read first: specs 001 (part B, the view), 006 (Life), 008 (visitors), 009 part B (Christmas), 011 (Guide and tips), the bible's Title and cover, and the top of `changelog.md`. Reproduce each problem before you fix it, and say why it happens. Test at 430 × 932 at ratio 3, then at 430 × 739 (Safari with its bars showing), then 375 × 667 and 320 × 480, by tap only, with the clock on Dec 25 at 9:30 AM. If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: the first visitor shows "SOMETHING WENT WRONG"

**Seen:** on Christmas morning, when the first friend knocked, the game showed the error card: "Cannot read properties of null (reading '0') (screenshot this for the Developer)". It came back after the game reopened.

**Cause (found by the Designer, please confirm):** the stack is `SS.knockBubble` → `SS.neighborFace` → `SS.drawFigureFace` → `SS.artHeadBox` (`headBoxId` in `pixart.js`). `headBoxId` calls `A.size(id, v)`, which returns `null` while that head's picture is still decoding (lazy decode, `engine/art.js`). `headBoxId` then reads `sz[0]`. `featureTop` right below it already guards this (`if (!sz) return null`). The checks never see it, because they set `SS_ART_EAGER`, so every picture is decoded before the game draws.

**Fix:**
1. `headBoxId` returns `null` while the picture isn't ready, and does **not** cache a box for a picture that isn't ready.
2. Every caller (`neighbors.js` knock bubble and face, `people.js` line ~100, `creator.js` ~128, `style.js` ~582, `pixart.js` ~791, ~1310, ~1382) handles `null`: it draws nothing for that face for this frame, or the last good drawing, never the code face for a moment, and never throws.
3. Warm the visitor's head picture when a knock is planned, the way Style warms its pictures.
4. **A check that runs the way the game runs:** add one pass of the visitor knock, the Style screen and the Creator **without** `SS_ART_EAGER`. It fails on any page error. Look for other `A.size(...)[` or `A.anchor(...)[` reads with no null guard, and list what you found in the changelog.

## Job 2: Keegan's note is hidden behind the front wall

**Seen:** `holidays.js` puts 3 gifts near the tree on Christmas morning and gives the note to gift 0. In the starting home, from the camera the game opens with (turn 0), the note gift (and one plain gift) landed on the front row of floor 1, at tiles (11,14) and (10,14). The cutaway's front wall hides them completely; only a corner of one peeks out below the wall, and tapping it does nothing. Only the plain gift on the tree's left side could be seen and tapped. The note gift only showed up after **Turn** was tapped twice.

**Fix:**
1. When `place()` puts the gifts near the tree, the **note gift goes first, on the tile that is most visible from the view the home opens with**: a tile in front of the tree from that camera that isn't hidden by the cut walls. That means the side away from the front wall, and not behind the TV, the tree or a tall piece. Then the other two go in the next best spots. The same applies to `SS.treeNoteWaits` (`notes.js`) when the note arrives after Christmas.
2. A gift is never placed where no turn of the default view shows it from the front. If no good tile exists, put the gift on the floor next to Sarah.
3. Make the gifts easier to tap: the gift's tap area is at least 16 × 16 game pixels, even though the picture is smaller.
4. **Check:** on a new Life save at Dec 25, 9:30 AM, from the opening view, the note gift's screen box is not covered by a wall or a piece, and one tap on it opens its menu.

## Job 3: Christmas morning only happens in Life, but the title preselects Sandbox

**Seen:** the gifts, the note and Keegan's breakfast are Life only (`holidays.js`: `if (G.mode !== 'life' || !today) return`). On her first open, the title menu highlights **SANDBOX** first (`game.js`, rows: Sandbox, Life, Challenges, `titleCur = 0`), and nothing says what the three modes are. If she taps the highlighted row, Christmas morning never happens. Sandbox showed the tree with no gifts under it.

**Fix (no rule change: the bible's menu rows stay as they are):**
1. On the very first open, when there is no save yet, the cursor starts on **LIFE**. After that, Continue is first, as now.
2. A short grey line under each mode row, inside the menu card and fitting at 320 × 480:
   - Sandbox: "Design anything. Everything's free."
   - Life: "Your days together, on the real clock."
   - Challenges: "Design jobs for a small reward."
   These are Designer drafts, and Keegan can change them. If the card gets too tall at 320 × 480, show the line only for the row under the cursor.
3. If she opens Sandbox first on Dec 25 to Jan 6 while the note is still unfound, show one toast in Sandbox: "Your Christmas gifts are waiting in Life." Show it once.

## Job 4: the opening moment is crowded, and it opens on the wrong floor

**Seen:** in the first 5 seconds of Life on Christmas morning, three things showed at once: the MERRY CHRISTMAS toast (3 seconds, "There are gifts under the tree…"), the memory book toast ("Christmas morning") on top of it, and then the first-time Home tip. The Christmas toast was gone before it could be read, and it sat over the house. Also, the home opened on **floor 2**, while the tree and the gifts are on floor 1.

**Fix:**
1. **Toasts take turns:** `G.toast` keeps a short line of waiting toasts and shows them one after another. A memory book toast never covers a holiday toast.
2. Holiday toasts that tell her to do something (MERRY CHRISTMAS with gifts) stay until she taps them or for at least 6 seconds, and sit in the clear band under the top bar, not over the house.
3. First-time tips wait until the toasts are done.
4. **On Christmas morning, while gifts are unopened, Life opens on the tree's floor, centred on the tree** (in the opening view). On other days it opens as now.

## Job 5: the catalog is hard to find, and a gig opens with no tray

**Seen:**
- In Life the catalog opens by tapping **HOME**, which is already pink, so it looks like it's already open. The first Home tip says "Drag furniture from the tray into the room", but no tray shows on the home in Life. The right side of the bar says "TAP TO WALK", which looks like a button.
- In a gig, the room opened small at the left of the screen with the tray closed, and the hint line still said "TAP THE FLOOR TO WALK · TAP THINGS TO DO" (you can't walk in a gig). Tapping **BUILD** did nothing, with no message.

**Fix:**
1. In Life with the tray closed, the bar's right side becomes a real button, **+ CATALOG**, that opens the tray (HOME keeps working as it does now). The Home tip in Life reads: "Tap a person or a thing to see what you can do. + CATALOG opens the furniture." (a Designer draft).
2. A gig opens **with the catalog tray up**, the room **centred** in the space above it, and the hint line reads "DRAG A PIECE INTO THE ROOM".
3. In a gig, BUILD is greyed, and a tap shows "Building waits until the gig is done."

## Job 6: Turn leaves the home half off the screen

**Seen:** in Life on floor 1, after one Turn the tree side was past the left edge; after three turns, the right side was cut off. Only turns 0 and 2 kept the home in view.

**Fix:** `G.turnHome` re-centres the camera on the home (or on whatever was in the middle before the turn) after every turn, at the current zoom. **Check:** after each of the four turns on each floor, the home's floor box sits fully inside the view (between the top bar, the right rail and the tray).

## Job 7: visitor speech breaks mid-sentence

**Seen:** the visitor box shows **2 lines at a time** (`visitors.js`, `m.lines.slice(m.i, m.i + 2)`) though the box fits about 5, so sentences break across taps ("Have you got time for" / "a little job?"), with no sign that there's more.

**Fix:** fill the box with as many lines as fit (at least 4 at 430 wide), break pages only at the end of a sentence when possible, and draw a small blinking ▼ at the bottom right while more is waiting. Check at 320 × 480 that the longest placeholder story line fits.

## Job 8: the small things

1. **Tips cover what they point at:** the "Things to do" tip covered the top of the gift's menu; the Style tip covered Sarah's head; the Catalog tip covered the category tabs. Use `G.tipAvoid` for the open menu, the figure in Style and the tray tabs. Recheck all spec 011 tips at 430 × 739.
2. **The needs card overlaps the action menu** when she taps Sarah: the "STYLE HER OUTFIT" button was cut off by the ENERGY / HUNGER / FUN card. Put them side by side without overlapping, or the needs card under the menu.
3. **The memory book opens on an empty chapter:** with the book's dot showing after Christmas morning, it opened on The cats (0 of 10). When something is new, open on the chapter of the newest moment.
4. **The Guide's Life mode picture** was mostly rowhouse backdrop and sky, with the home only at the bottom edge. Each Guide page picture frames its subject (the home, the top bar) and not the backdrop.
5. **A dropped piece that can't go there just vanishes:** 2 of 4 drops onto a blocked spot (the half wall, the back corner) did nothing. Show a short toast, "Can't go there", and leave the card in the tray.
6. **Glasses on the placeholder friend sat on the brow**, above the eyes, in the gig card's portrait. Check glasses on every made person and real person with glasses, in the portrait, the knock bubble and the visitor scene.
7. **The right rail moves:** the menu button sat at a different height with the tray open and closed, so a tap meant for it opened the front door's bubble instead. Keep the menu button in one place (the top of the stack's bottom group), whatever else the rail shows.

## Checks and changelog

- Run `npm run check` in `src/`. Add the checks named in Jobs 1, 2 and 6, and one walk-through: new save, title cursor on LIFE, Life at Dec 25 9:30 AM, the toasts one at a time, open on floor 1, tap the note gift, put it in the book, let the friend in, take the gig (tray up), hand it in, no page errors. Run it once without `SS_ART_EAGER`.
- Changelog entry per job: what was built, what's left, any change from this prompt, and the passing check lines. No bible To do line closes with this prompt.
- Not in this prompt: money pacing (the first gig paid 200 coins for 2 pieces in about a minute). That's a separate review Keegan may pick next.
