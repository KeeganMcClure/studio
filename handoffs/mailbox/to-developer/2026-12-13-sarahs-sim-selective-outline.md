# Sarah's Sim: softer outlines on the furniture pictures

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's call, Dec 13, 2026: soften the outlines on the PixelLab furniture in code first (0 PixelLab gens), then Keegan looks on the phone before any piece is redrawn.

What's wrong now: playing on the phone, Keegan thought the home was showing the old code drawings. It wasn't. The fridge, counters, stove and sofa were the PixelLab pictures, but every furniture picture has a heavy black outline all the way round (the recipes asked for "dark outline"), and at 2x zoom it reads as traced and old. That breaks `studio-bible/art-style.md`, Craft, **Selective outline**: the dark outline sits on the shadow side and the bottom; on the lit side the outline is a dark tone of the part's own color. The code drawings already follow it. Checked on main `de598bb`: all 251 switched-on furniture pictures are outlined this way.

Mock: `games/sarahs-sim/mockups/selective-outline-v1.png` (top: now; middle: the target; bottom: the old code drawing).

The job:

1. When a piece picture is painted (recolored, turned and patterned, before the zoom smoothing), find its outline pixels: opaque, near black (lightness under about 45), and touching a see-through pixel. In the mock, an outline pixel is on the **lit side** when the see-through pixel is to its left or above it (light comes from the upper left; for a flipped turn, work it out after the flip).
2. A lit-side outline pixel takes the color of the nearest non-outline pixel inside the piece, darkened (about 0.6 of its lightness, so it follows the piece's paint and swatch). Shadow-side and bottom outline pixels stay as they are.
3. Inner dark lines (drawer gaps, door seams) and dark parts like the stove top and piano keys don't change: only pixels on the piece's edge.
4. All piece and plant pictures (`kind` `piece` and `plant`), map size and zoom pictures. Keep the result in the paint cache it already uses, so it costs nothing per frame. People, cats, walls, floors and the title don't change in this job.
5. `?art=code` and code drawings don't change.
6. Check it: the kitchen and living room on floor 1 of the Christmas-week save at 1x, 2x and 3x, with a painted piece and a patterned sofa. Put a before and after picture of the kitchen at 2x in the PR, and paste the passing check lines in the changelog. Nothing should look washed out or lose its edge against the floor.

After this merges, Keegan will look on the phone and decide whether these 8 pieces still need redrawing (no gens until then): fridge, wardrobe, breakfast-nook, bathroom-sink, round-chair, club-armchair, snack-table, corner-counter. Don't touch them in this job.

Side note, no action: `two-seat-sofa` still draws in code on main (`SS.artPieceReady` is false).

Merges by Dec 19 with the other pre-Christmas work.
