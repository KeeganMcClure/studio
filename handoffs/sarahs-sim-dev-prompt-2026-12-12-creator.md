# Sarah's Sim: Developer prompt, Dec 12, 2026: Character Creator fixes and freeing old pictures at zoom

Written by the Game Designer for Keegan. It comes from two checks run on Dec 12 against main `a668cd33`, after the check-it-all pass: a deep Character Creator review, and a redo of the iPhone memory test. On Dec 12, Keegan asked for this as the last Dev prompt of the review thread. Keegan already answered the NYE card and the memory limits questions in the mailbox (Dec 12), so neither is in here, and **no cache limit changes**. Nothing here needs new art (0 PixelLab gens). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There are six jobs, all before the **Dec 19** freeze. Read these first: spec 003 (the Creator, parts C to E), spec 012 (PixelLab pictures), the bible's Art made with PixelLab, the top of `changelog.md`, and the Dec 12 mailbox answer `handoffs/mailbox/to-developer/2026-12-12-sarahs-sim-nye-card-and-memory.md`. If a fix would change a bible rule or a spec, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else". Do the jobs in order, one PR each.

**The Creator review found no crashes and no page errors.** Every face shape, eye, nose, lip, build and hairstyle draws in pictures, 80 out of 80 Random rolls stayed pictures, and Undo, Done, Style, move-in and editing someone again all work. The problem is that the whole person quietly drops back to the **old code drawing** in a few common cases. That looks like a different game, and Sarah will hit it within minutes of making a kid or adding a goatee.

## Job 1: no more dropping to the old code drawing

**Now:** `SS.madeArt` in `pixart.js` (around line 1523) returns `null`, and the whole person is drawn in code, when any of these is true. The `why` text is in brackets:
1. A kid or teen with no drawn face picked ("a young face without a drawn face"). Teens have no drawn faces at all, so **every teen** is code. Most kids are too, because Random and the Age tab don't pick a fitting face.
2. A nonbinary kid or teen ("no young stand-in yet").
3. Any Age-tab slider moved off zero ("a slider ...").
4. Any tattoo or mark ("tattoos or marks").
5. Stubble, mustache or goatee ("facial hair ...").

**Fix: draw the picture person, and put the extra on top in code, the way the adult code face already works.**
1. **Young faces:** with no fitting drawn face, draw the **code face over the blank young head**, as adults without a drawn face already get. Do not return `null`.
2. **Nonbinary kids and teens:** use the girls' young body and head (`kid-g`, `teen-w`), the same way nonbinary adults borrow the women's bodies (`BUILD.nonbinary`). Add a line to `SS.STAND_IN` so it gets its own later.
3. **Face sliders** (eye spacing, eye size, eye height, brow height, nose size, lip fullness) move the **code face** parts over the picture head, within the head's face box. **Jaw width, cheeks, height and build** can't reshape a picture. Keep their values in the save and stop them flipping the person. Under those four sliders, in `P.soft`, show: **"Shows on the old drawing only for now."** (Claude draft; Keegan can change it.) If hiding or greying them out instead seems better, ask Keegan.
4. **Tattoos and marks** draw in code over the picture body, the same way tee prints and the phone glow already go over the layers (see the comment near `pixart.js` line 753). Use the Creator's spots and ink colors. Clip to skin that the clothes don't cover.
5. **Stubble, mustache and goatee** draw in code over the picture head, in the beard tint (`X.facial.col`, else the hair shade). Stubble is a few dots on the jaw, a mustache is a short bar under the nose, and a goatee is a small chin patch. They sit in the same place the code face's mouth uses on that head.
6. After this, `madeArt` should only return `null` for a build with no entry in `BUILD`. Log `SS.madeArtWhy` on that path, as now.

**Check:** in Sandbox, make a kid, a teen, a nonbinary teen, an adult with every slider at its max, one with two tattoos and a birthmark, and one each with stubble, mustache and goatee. Every one stays a picture person in the mirror, in Style and on the map. Run 200 Random rolls and confirm `SS.madeArtWhy` is empty every time.

## Job 2: elders look older

**Now:** Elder uses the same bodies and heads as Adult. Picking Elder the first time sets gray hair and the Smile lines switch (`creator.js:213`). The smile lines are code-face only, so on a picture head an elder just looks like a gray-haired adult.

**Fix (code only):** on a picture head, an elder gets **smile lines** (two short soft-ink marks beside the mouth), **light under-eye lines**, and slightly **lighter brows** in code over the head. The Smile lines switch turns the mouth lines on and off for anyone, any age. No new pictures. Elder bodies are already on Keegan's January list.

## Job 3: the move-in card

1. **The title runs into the name.** `SS.drawMoveIn` (`creator.js` ~354) puts "WHERE DO THEY LIVE?" and the person's name on the same header line, and a name like TESTER overlaps the question mark. Move the name to its own line under the header: "For <Name>" in `P.soft`, and shift the rest down. Check it with a 12-letter name.
2. **"Build a home first" while a home is on screen.** In Sandbox the starting home (`philly`) is left out of `SS.moveInHomes` on purpose (it's Sarah and Keegan's home), but the card still says "Build a home first, then move them in." That reads as a bug. When the list only has No home yet, use: **"This home is Sarah and Keegan's. Start a new lot in Build to move them in."** (Claude draft.) Don't change which homes are offered (spec 003 part E).

## Job 4: nothing sits on top of the Creator

1. **The Christmas toast.** In Sandbox on Christmas week, "MERRY CHRISTMAS: Your Christmas gifts are waiting in Life." shows over the top of the open Creator and hides the name. Holiday toasts should wait until no full-screen menu (Creator, Style, catalog, memory book) is open, then show once.
2. **The first tip covers the options.** The Creator's first tip ("Pick each part from the tabs, or tap Random for a surprise.") sits over the option rows until GOT IT. Put it over the mirror area instead, above the tabs, so the options stay tappable. This is the same rule as the Dec 10 "tips covering targets" job.

## Job 5: small Creator polish

1. **The person is small in the mirror.** On every Creator tab the figure is drawn at 1x in a big mirror, while Style already shows Sarah at 2x. Draw the Creator figure at **2x** too, centered in the mirror, feet on the rug.
2. **The Body thumbnails all look the same.** Each card on the Body tab (Slim, Broad, Curvy, Sturdy) shows the same tiny figure. Draw each card's own build, using the current gender, skin and age.
3. **The mirror turn arrows are faint.** The `<` and `>` buttons beside the mirror are hard to see. Draw them as bold rose arrows, the same size as the tray's page arrows. Keep the tap areas at 44 pt or more.

## Job 6: free old pictures when a cache throws them out (no limit changes)

**Now:** in the memory redo (Christmas-week save, iPhone profile), the sharp-picture cache (`engine/smooth.js`, 16 Mpx) filled at 2x and 3x zoom and threw out about 1,700 pictures, and about 6,500 canvases were made in a short session. `engine/cache.js` `drop()` only deletes the map entry. A thrown-out canvas still counts against iOS Safari's canvas memory cap until garbage collection runs. Floor 2 at 2x hitched up to 186 ms a frame on a desktop CPU.

**Fix:**
1. In `engine/cache.js` `drop()`, when the value is a canvas (or holds one), set its `width` and `height` to 0 before deleting it. Do the same in `engine/smooth.js` and any Sarah's Sim cache with its own eviction (`ss.pieces`, `rig.tinted`). Only do this for canvases nothing else still holds: check the callers don't keep a reference after `get`.
2. **Don't change any cache limits.** Keegan picked "leave the limits, check on the phone" on Dec 12.
3. Report in the changelog the same numbers as the Dec 12 check: canvases made, evictions, and frame times (median, p95 and max) at 2x and 3x on each floor, before and after.

**Check:** zoom 3x, pan around all three floors, open Style, and go back. There should be no blank or black pieces, which would mean a canvas was freed while still in use, and no page errors.

## When you're done

Write the changelog entries and tick any matching To do lines, as usual. Then write a report to `handoffs/mailbox/to-designer/` with each job's PR, what you checked, and anything you had to ask Keegan. Keegan's real-phone sweep (Dec 20-22) will try a kid, an elder and a goatee in the Creator, and zoom 3x for heat.
