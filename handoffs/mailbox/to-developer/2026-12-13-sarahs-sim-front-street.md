# Sarah's Sim: a street in front of the home

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's call, Dec 13, 2026: "Can we get a street in front of the house? Just on the ground." Keegan approved mockup `games/sarahs-sim/mockups/street-front-v1.png` as drawn. It costs 0 PixelLab gens, because it's all drawn in code.

What's wrong now: the home sits on blank snow in front. The back streets and rowhouses (spec 001 part B, The neighborhood around the home) only run along the two back edges.

The job (`specs/001-home-and-decorating.md` part B, The neighborhood around the home, **A street in front**):

1. In `src/sky.js`'s `paint()`, after the two back streets and before the rowhouses, draw a flat street along the lot's `+y` edge (`y = L`). The front door is on that side at the first turn. From the lot outward: brick sidewalk (1.2 tiles), curb (0.5), road (3.5) with a faint dashed middle line, far curb (0.5), far sidewalk (1.2). It runs the whole snowy ground (`A` to `B`).
2. Add the three new colors to each `PAL` entry (`walk`, `walkLine`, `line`, values in the spec). They blend with the clock like every other sky color.
3. The mockup was made by adding exactly the lines in `games/sarahs-sim/mockups/street-front-v1.js` to `sky.js` and running the game, so that file is a working reference.
4. Ground only: no cars, no houses across it, no taps, never over the room. It's drawn in the view's directions like the back streets, so it doesn't turn with the home (Keegan saw this note with the mockup).
5. Check it: the home at day, dusk and night at 1x, 2x and 3x zoom, at every turn, and with the yard open. Nothing on the lot or in the yard is covered, and the street doesn't jump when zooming (the cache key already covers the camera). Paste the passing `npm run check` lines in the changelog, and tick the bible To do line.

Merges by Dec 19 with the other pre-Christmas work.
