# Sarah's Sim: Developer prompt, Dec 10, 2026: free try-on, a bigger Style screen, roomier tray cards, a sky by time of day, sharp words and five small UX fixes

Written by the Game Designer for Keegan, from the Dec 10 UX review (played on the Dev build at 430 × 932, ratio 3, by tap). Sources: spec 002 part B (Trying on in Life mode, new Dec 10), spec 006 (Coins), spec 011 (tips), spec 014, `style.js`, `ui.js`, `guide.js`, `game.js`. Code read on `main` at dda0d2c. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Ten jobs, in order. Jobs 1 and 7 to 10 are changes Keegan picked on Dec 10; jobs 2 to 6 are small fixes with no design change. All of it merges before the **Dec 19** feature freeze so the Dec 20 to 22 phone test covers it.

Read first: spec 002 part B, **Trying on in Life mode**; spec 006, Coins; the top of `changelog.md`. Test at 430 × 932 at ratio 3 first, then 375 × 667 and 320 × 480, by tap only. Never put Keegan in Sarah's pieces, and never make a contact sheet of him in her clothes (Keegan, Dec 7). If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## First: a check that fails by itself

On Dec 10 the game checks failed three times in a row on a docs-only PR (#532, no code changed), each time in "the post-switch sweep (Dec 9)" block, with different items: Bigger text overlaps on the gig offer card ("A GIG FOR YOU runs into A GIG FOR YOU", every label against itself), then twice "zoom 3, turn 3: a tap 4 px right of sarah picks louie". `main` at dda0d2c passed the same block an hour earlier, so it likely depends on the clock (where the cats are at that hour) or on chance. Make those checks steady (pin the clock and the cats' spots in the test, or fix the real bug if it is one) before the jobs below, so CI means something again.

## Job 1: free try-on in Life mode (spec 002 part B)

**Now:** in Life mode, `SS.wear` (`style.js`, around line 400) takes the coins the moment she taps a piece she doesn't own (`G.save.coins -= cost; owned(G).push(d.id)`), and taking it off refunds nothing. On the review run, two taps spent 250 of her 500 starting coins.

**Build it as spec 002 part B says:**

1. A tap or drag on a piece she doesn't own puts it on with no coins taken, even if she can't afford it. Mark it as tried on (not owned) on the outfit, and show a small price tag on its card while it's worn.
2. Off, or swapped for another piece: free, nothing else happens.
3. Leaving Style any way (HOME tab, BACK, the menu, switching person, `SS.closeStyle`, the B key) with tried-on pieces still worn opens a confirm in the usual menu card: **KEEP THESE?**, their names, "2 pieces · 250 coins", buttons **Keep all** (cursor starts here) and **Put back**. Keep all pays and adds them to `owned`. Put back restores what she wore in those slots before she opened Style.
4. Not enough coins for all: the card says how many she has, with **Put back** and **Keep what I can** (keeps them in try-on order while coins last; the rest go back).
5. Outfit favorites with pieces she doesn't own go on as a try-on and ask the same on leaving (spec 002 part E).
6. Owned pieces are never charged again. Sandbox, gigs and challenges: no change.
7. Saves: a tried-on piece is never saved as owned. If the app closes mid try-on, it reopens in what she wore before (no save version change should be needed; flag it if one is).
8. The "outfit" memory book moment and the ORANGE ROCKS moment still fire when she wears the piece, as now.
9. The Style tip line ("Tap a piece to try it on") is now true; leave it.

**Checks to add to `npm run check`:** in Life with 500 coins, tapping three unowned pieces leaves 500 coins; leaving by HOME shows KEEP THESE? with the right total; Keep all takes it; Put back restores the old outfit and coins; with 100 coins, Keep what I can keeps only what fits; nothing tried on survives a reload as owned.

## Job 2: Bigger text spills past the HOME / STYLE / BUILD tabs

With Bigger text on, the three tray tab words grow past their 48 px chips and touch each other (home tray `modeTabs` in `ui.js` line ~113, and the Style tray at `style.js` line ~1460). Pass a fit width (about 44) to `txt` so the words stay inside their chips at both sizes. Check every other chip-sized label in Bigger text while you're there.

## Job 3: undo and redo look like blank boxes

When there's nothing to undo or redo, `ui.js` (lines ~73 to 81) draws both buttons at 55% so the arrows almost vanish and they read as two empty grey squares. Keep the button at full card color and draw the arrow in `P.soft` (dim but clearly an arrow), like the page arrows when there's no next page.

## Job 4: tips that cover what they talk about

`SS.drawTip` (`guide.js` line ~469) places the card above its target if it fits, else below. Seen on her phone size: the Style tip covers the ‹ › spin arrows it describes, the home tip covers the "Tap the floor to walk" hint line, and the memory book tip covers the reward strip at the top of the page. Place each tip so it covers neither its target nor any button its words name (try above, then below, then the side with the fewest buttons under it). Check every tip key at all three sizes.

## Job 5: bigger touch areas

Measured on her phone (points; Apple's guide is 44 × 44): right-side buttons (floors, walls, turn, undo, redo, yard, menu) 33 × 23; tray tab icons 32 × 33; page arrows ‹ › 27 × 23; search button 37 × 22; the top bar's Find Sarah face 28 × 28. Grow each **touch area** (the `hit` rectangle), not the drawing, as far as its neighbors allow, without overlapping another button's area. Goal: at least 24 game px in each direction where there's room (40 points on her phone). Re-run the tap tests in check.js and the 600 random taps.

## Job 6: open the home with the room in the middle

On the review run the home opened with the room sitting low and about 40% of the screen empty dark above it (Life, 3 PM, top floor). `centerCam` (`game.js` line ~145) aims for the middle between the top bar and the tray, so look at what moves it: `clampCam`'s top limit, a stored `camRec` from an older screen size, or the tray state used. Opening the home, switching floors with 1/2/3 and coming back from Style should put the lit floor in the middle of that space at 1×. Pinch, slide and Find Sarah work as now.

## Job 7: Sarah twice as big on the Style screen (spec 002 part A)

Mockup: `mockups/style-2x-v1.png` (now, 2× front, 2× side, rendered from the real game at 430 × 932). Keegan approved it Dec 10.

- In `SS.drawStyle` (`style.js` line ~1405), when the stage has room, draw the figure at `sc = 2` (whole pixels, `imageSmoothingEnabled` off), feet on the same floor line as now (`fl + 26`). Room means the painted top of the 2× figure (`figRows`) clears the name chip (y 42) with a few pixels to spare and nothing reaches the tray. Otherwise keep today's 1× and the existing step-down for 320 × 480.
- The mirror and the rug grow with her in `backdrop()`: mirror ellipses at twice their radii (80 × 112 outer, the same four rings and highlight, the three glints 6 × 36), bottom on the wainscot as now; rug 80 × 12 outer. The plant and wainscot stay as they are.
- The tap on the person already divides by `sc` (`artSlotAt`, `slotAt`), so tap-to-edit should just work: check it on the top, bottom, shoes, hat and hair at 2×, and on the side views.
- The happy-hop hearts, the ‹ › arrows (keep them beside her middle, clear of her), the camera picture (part E: the camera can stay at 1× or use 2×, your call, say which in the changelog) and the Favorites picture stay right.
- Code figures (52 × 124, for made people whose pieces have no picture yet) also draw at 2× where they fit, so switching people doesn't jump sizes.
- Checks: at 430 × 932 the Style figure is drawn at 2× and fits under the name chip at all four turns, for Sarah and Keegan; at 375 × 667 and 320 × 480 it stays as now; a tap on her top opens the top's colors at 2×.

## Job 8: roomier tray cards (spec 001 part C, Roomier cards)

Mockup: `mockups/tray-cards-v1.png` (now and roomier, rendered from the real game at 430 × 932). Keegan approved it Dec 10.

- `catalogTray` (`ui.js` line ~178) and `SS.drawCatalogCard` (line ~159): on tall screens (where three rows fit and the room still has at least about 280 game pixels of view), show 3 rows × 4 = 12 cards a page, rows 41 apart, and raise `SS.TRAY_H.catalog` to match (about 175). Shorter screens keep today's 2 rows and 110.
- Each card about 55 × 39: picture box about 49 × 27 at the top, centered and standing on its bottom edge (`drawThumb` with the bigger box; draw at whole size where the picture fits, so fewer pictures get shrunk and softened); under it one line with the price tag on the left and up to four 5 × 5 color dots on the right, using the same colors as today's squares (`SS.artPieceDot`).
- Everything else on a card keeps working in the new layout: the New dot, the reward ribbon, the season band, Back in December, the storage count (×2), FREE during a gig, the focus ring, hold to grab, drag into the room.
- The yard's seed and pot cards (3 wide), ground cards and search results use the same card height. Page size and the "1/2" count follow the new 12.
- The camera framing (`centerCam`, Job 6) uses the new tray height, so the room stays in the middle above it.
- Checks: at 430 × 932 the seating tab shows 12 cards with no price under a picture; at 375 × 667 and 320 × 480 nothing is cut off; drag a card into the room from the third row; the existing tray checks pass.

## Job 9: a sky that follows the clock (spec 001 part B, The sky)

Mockups: `mockups/sky-v1.png` (the sky colors) and `mockups/sky-v3.png` (the sky with ground, streets and rowhouses, which is what to build). Keegan approved both Dec 10.

- `drawHome` (`game.js` line ~870) fills the backdrop with a radial gradient `#3a2633` to `#22171f` at every hour. Pick the sky from the real clock (`SS.now()`, so `?date=` and the checks' clock work): day, dusk/dawn or night with the stops in the spec, as a top-to-bottom gradient over the whole screen height. Blend between skies over about 30 minutes.
- Keep the night exactly as today, including the soft radial glow.
- Snow, the lit rooms' glow and everything drawn over the backdrop stay.
- The hint line under the room ("TAP THE FLOOR TO WALK ...") and any other words drawn straight on the backdrop: tray ink on a light sky, light as now on the night sky.
- The yard: if it fills the same night backdrop, give it the same sky; the street keeps its own look. Say what you did in the changelog.
- The page edges outside the canvas and the status bar color stay the night color (spec 014 part D3).
- **Ground, streets and rowhouses (spec 001 part B, The neighborhood around the home; mockup `mockups/sky-v3.png`, approved Dec 10, replaces sky-v1):** draw them behind the home through the same projection as the room (`SS.I.p` + `SS.OFF` + the camera's `toView`), so they sit on the lot's plane and pan, zoom and turn with it. The mockup drew them onto one backdrop canvas each frame in place of the radial gradient; a cached layer per camera state is better for speed (your call). Order back to front: sky, far towers on the ground's far edges, snow ground with faint lines every 4 tiles, the two back streets with curbs, the rowhouse rows (back-right row faces +y, back-left row faces +x; draw far to near), the corner lamp. The mockup's drawing code is in `games/sarahs-sim/mockups/sky-v3-backdrop.js` if useful.
- **Snow on the lawn:** in winter the lot's green grass draws in the snow colors (tufts in the line color). Painted ground and yard pieces stay as they are.
- Checks: at 3 PM the backdrop's top row is light blue, at 6 PM violet, at 11 PM today's color; the ground's near corner lines up with the lot's corner at every zoom and turn; no green lawn pixels in December; the hint line's letters contrast with the sky behind them at all three.

## Job 11: memory book, found first, then a hint (spec 007 part B)

Mockup: `mockups/book-hint-v1.png` (left: today on day one, two pages of empty "???" frames; right: what to build). Keegan approved it Dec 10. Do it before Job 10.

- `book.js` chapter pages (`chapterPage`, the `dotted()` frames): show only found moments, in the order she found them, two to a page as now. Drop the dotted frames and "???" captions.
- After the last found moment, draw one NEXT TO FIND card as in the mockup: dotted paper card, small heart, "NEXT TO FIND", the moment's hint in handwriting ink, a thin rule, then "N more <chapter> moments to find" in soft ink. If it doesn't fit under the last moment, it goes on its own page.
- Pick the first moment in table order that isn't found and can happen now (skip out-of-season holidays, visitors not met yet and the like).
- Add a `hint` field to each moment row and draft the hints yourself from each trigger: one or two short, warm sentences that point the way without naming the exact spot or step. List them all in the changelog so Keegan can read them.
- A full chapter has no card. The Notes tab never gets a card or a hint.
- The page count counts only real pages. The reward ribbon and "Next at 3: ..." line stay as now.
- Checks: a new save's Cats chapter has one page with the card and no "???"; after one cat moment, page 1 shows it and then the card with "9 more"; a full chapter has no card; Notes shows no card; Bigger text and 375 × 667 don't cut off the card's text.

## Job 10: sharp words (spec 014 part F), last, behind a switch

Mockup: `mockups/sharp-text-v1.png`. Keegan picked "try it before Christmas", knowing it's the riskiest job here. Do it **last**, behind one switch, and if it isn't solid by **Dec 19** ship it **off** and say so in the changelog; it comes back in January.

**Why it's blurry:** the screen canvas is 240 game pixels wide and CSS blows it up about 5×. `SS.txt` and `SS.vt` (`kit.js`) draw words into that small canvas at 4 to 12 px, so each letter gets a few real pixels and a grey fringe.

**Suggested way (your call; say what you did):** make the screen canvas `cv` the phone's real size (game size × the whole-number scale K from spec 014 part B, times the device pixel ratio) and draw every frame through `c.setTransform(K, 0, 0, K, 0, 0)` with image smoothing off. Then pictures and `fillRect` land on whole blocks of phone pixels as now, words come out at full sharpness on their own, and layering doesn't change at all, because everything still draws in the same order into one canvas. Watch for:

- Positions that aren't whole game pixels (tab widths like 19.33, `arc` glows, `strokeRect` rings): round them so edges don't land between phone pixels. Arcs and strokes will be smoother than before; that's fine where they're glows, but check they don't look out of place.
- Everything that reads the canvas size or pixels: tap math, `G.H`, `turnHome`'s snapshot and anything else that copies `cv` (game.js lines ~33, 161, 1049), the camera picture (keep it at game size, or save it sharp: your call), and the checks' blank-screen test.
- The room drawn on the `world` canvas stays at game size and is drawn in scaled up, as now.
- Memory and heat: the canvas grows from 240 × 559 to about 1,200 × 2,795 on her phone. Measure frame time and memory before and after, and run the 15-minute heat check from spec 014 on a real iPhone if you can. If either is clearly worse, ship it off.
- Bigger text keeps working.

**Checks:** a pixel test that a price on a tray card has crisp edges (no in-between colors around the letters) with the switch on; the whole of `npm run check` passes with it on and with it off; the 600 random taps with it on.

## When done

- Changelog entry (dated): what was built, anything left, and any change from spec 002 part B under "Changes from the spec".
- Tick the bible To do lines "Free try-on, a bigger Style screen, ... small UX fixes (Keegan, Dec 10)" and "Memory book: found first, then a hint" (if sharp words ships off, leave it unticked and say so) with an indented `Done <date>:` line in plain words.
- `npm run check` in `src/` passes; rebuild Dev.
- Tell Keegan what to test on the phone: Style at 2× from all four sides and tap her clothes; browse the furniture tray (12 cards) and read the prices; try on three pieces in Life and leave both ways; Bigger text on the tray; tap the small buttons with a thumb; open the memory book's Cats chapter on a fresh save and after a cat moment.
