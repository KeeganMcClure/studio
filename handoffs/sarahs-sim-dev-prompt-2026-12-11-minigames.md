# Sarah's Sim: Developer prompt, Dec 11, 2026: fixes from the minigame review

Written by the Game Designer for Keegan. On Dec 11 the Designer played every mini and side game as Sarah: the 8 chores, cooking, a gig, a challenge, the garden, a party and the camera. It used `main` at a4ef44b and `dist/index.html` in Playwright's iPhone 15 Pro Max profile (430 × 739), with the clock on **Fri Dec 25, 10 AM, America/New_York**. Every one of them ran start to finish with no page errors. Keegan picked (Dec 11): **a Dev prompt plus a small art list now**. Fixes for money (Done at 0% pays), parties over Christmas week and cooking's repeated stack game wait for the money pacing review. Screenshots are in the project files (`reviews/sarahs-sim-minigames-2026-12-11/`). The art list is `handoffs/sarahs-sim-art-request-2026-12-11-cooking-props.md` (3 pieces). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Seven jobs, all before the **Dec 19** freeze. **Run it after** the Dec 10 chores-in-pictures prompt (`handoffs/sarahs-sim-dev-prompt-2026-12-10-chores-in-pictures.md`, not built yet on a4ef44b: all 8 chores still draw in code) and the Dec 11 first-20-minutes prompt, because Jobs 3 and 4 build on them.

Read first: spec 005 (parts B and D), spec 006 part E (cooking), spec 007 (camera, photos), spec 012 (art), `assets/pixellab/minigames/README.md`, and the top of `changelog.md`. Reproduce each problem first and say why it happens. Test at 430 × 932 at ratio 3, then 430 × 739, 375 × 667 and 320 × 480, by touch, with the clock on Dec 25. If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: chores on her first day

**Seen:** `SS.choreReady` (chores.js) stamps `choreStart` the first time it's asked, then treats every chore as last done `every − 1` days before that. So **no chore is ready for 24 hours after the first open**, even the daily ones (water, dishes). On Christmas Day there are no sparkles anywhere, even though the Guide's Try this next suggests a chore.

**Fix:** on a new save, the daily chores (`every: 1`) and one in-season yard chore are ready from the first open. After that the timing is the same as now. Old saves keep their stamps. **Check:** on a new Life save at Dec 25 9:30 AM, the Dishes sparkle shows at the sink on floor 1 and Shovel snow shows in the yard.

## Job 2: seeds offered in winter that can't be planted

**Seen:** in the yard's SEEDS tab in winter, Basil and the other all-year seeds show as normal cards with a price. Dropping one on an outdoor raised bed does nothing, with no message, because `SS.plantInSeason` says all-year plants can't go outside in winter (`plants.js`). Winter greens plant fine.

**Fix:** in winter, the all-year seed cards say "GREENHOUSE OR POT" in place of a price line, sorted after the winter seeds. Dropping one on an outdoor bed shows the toast "That one needs the greenhouse or a pot in winter." and leaves the card in the tray. Planting in a greenhouse or a pot works as now. The same goes for any drop the yard refuses: always a short toast, never nothing (this matches Job 8 item 5 of the first-20-minutes prompt).

## Job 3: the chore scenes follow the season

**Seen:** Water, Mow, Rake and Weed all show a green summer lawn. In December, Water shows the same green garden with bright plants, while her real yard is snowy and the outdoor beds rest.

**Fix (code, no new pictures):**
1. The chore yard uses the season's ground: snow in winter (the same code snow as Shovel), autumn colors in fall, as the yard itself does (spec 005 part B, Seasons).
2. **Water in winter** waters what is actually growing: her greenhouse and potted plants, drawn on the snowy yard or in the greenhouse, never the resting outdoor beds. If nothing is growing, the Water sparkle doesn't show.
3. Mow and Weed stay out of season, as now. Rake keeps its fall look.

## Job 4: snow on the beds and the yard

**Seen:** the memory book moment "Snow on the beds" fires in winter, but the raised bed picture (`raised-bed`) shows plain soil, and the yard ground around the home is bare sand while the street and the lot edge are snowy.

**Fix (code):** in winter, outdoor beds and planters get a code snow cap (a soft white layer on the soil, like the snow on the rowhouse roofs), and the yard ground gets the same snow as the street. Resting plants show as a small snowy mound. Sheltered and greenhouse beds stay clear. Spring takes it away.

## Job 5: the camera photo has a black sky

**Seen:** in the camera's viewfinder, the home sits in front of the rowhouses, the street and the sky. The saved photo (`G.renderShot`, game.js) shows the home on **black** in their place. That's in her photos and in the memory book.

**Fix:** `renderShot` draws the same backdrop as the live screen (the sky by the clock, the neighborhood, the snow ground; spec 001 part B, The neighborhood around the home), cropped the same way as the viewfinder. The Guide's page pictures use `renderShot` too, so check them after.

## Job 6: the bathtub pokes through the wall

**Seen:** on floor 2 of the starting home, in the opening view, the clawfoot tub's end and feet hang out past the outside wall, over the bricks. It shows in photos too (screenshot `bathtub-through-wall.png`).

**Fix:** find why. Either the tub sits too close to the wall for its picture's size, or its anchor or draw order is off. Fix the cause, not just the starting home's layout. **Check:** no piece's picture draws past a wall it stands against, at all four turns, for every piece placed against a wall.

## Job 7: cooking shows the food

**Seen:** cooking is in pictures (pan, board, knife, the plated dish), and per the minigames README **every ingredient has a picture**. But:
- The **stack** steps (Fill, Roll, Layer, Plate, Stack, Top...) draw a code plate and a plain brown marker bar, the same for every dish.
- Keegan holds the knife and board for all 17 of his prep lines, including "Grating the cheese", "Mixing the cornbread" and "Stirring the ricotta".

**Fix:**
1. **Stack steps:** the plate is `plate-clean` at 2x (from the chores), and the marker that swings is the **next ingredient's picture** (`SS.COOK_INGR`, in the order the dish lists them). Each good drop leaves that ingredient on the plate, so the stack builds into the dish. The last step ends on the plated `dish-<id>` picture as now. A dish served in its pan (beef, nachos, sloppy joe skillet) stacks in `cast-iron-pan` instead.
2. **Keegan's prep:** pick his board item from his line. A knife for cutting, chopping and mincing (as now). `box-grater` for grating. `mixing-bowl-whisk` for mixing, stirring and whisking. `saucepan` for warming, making the sauce, making the rice and melting. `toast` with the knife for buttering. Those three are new pictures (art request below). Until each one lands, that line keeps the knife and board. **Placement (Keegan, Dec 11):** the grater stands centered on the board, in place of the knife. The bowl and the saucepan sit on the counter beside the board (left of it), never on the board, and the board stays empty for those lines. Mock: project files mockups/gift-life-sim/pixellab-minigames/keegan-board-props-v2.png.
3. Cooking still switches over whole (spec 012): the three new props are extras, so they don't block `SS.cookArtOn()`.

## Checks and changelog

- Run `npm run check` in `src/`. Add the checks named in Jobs 1 and 6, plus these: a winter chores pass (every in-season chore opens with snow ground, and Water only shows growing plants); the camera photo isn't black above the home (sample the top rows); and the stack steps of every dish draw only pictures when `SS.cookArtOn()` is true.
- Changelog entry per job, with the passing check lines. No bible To do line closes with this prompt.
- Not in this prompt (waiting for the money pacing review): DONE at 0% still pays 20 coins; parties say "Nobody can come yet" all Christmas week; cooking's stack game is the same for Fill, Roll and Plate.
