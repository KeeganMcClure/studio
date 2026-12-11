# Sarah's Sim: Developer prompt, Dec 11, 2026: sharp at zoom

Written by the Game Designer for Keegan. Keegan wished the people on screen were cuter; zoomed in, they are the tiny 20 × 40 map pictures blown up into blocks. Keegan's idea: use the better drawings when zoomed in. Code read on `main` at e0ac76b. No new PixelLab gens: every picture is in the repo. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Build `specs/015-sharp-at-zoom.md` before the **Dec 19** freeze so the Dec 20 to 22 phone test covers it. If the Dec 10 try-on and UX prompt or the chores prompt is still open, finish those first.

Read first: spec 015 (all), spec 012 parts C, D, F and G, spec 014 parts B and D, `assets/pixellab/README.md` (people/, poses, and the new Zoom pictures line), the top of `changelog.md`. Mockups: `mockups/zoom-sharp-v1.png`, `mockups/zoom-sharp-v2.png`, `mockups/zoom-poses-v1.png`, `mockups/zoom-cats-v1.png`. Test at 430 × 932 at ratio 3 first (her iPhone 15 Pro Max), then 375 × 667 and 320 × 480, by tap and pinch only. If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

Where things are today: the world is drawn at 1× into its own canvas and the camera scales it (`scene.js` top comment); zoom settles at 1×, 2× or 3× (`game.js` `snapZoom`); map people come from `SS.artMapPerson` / `SS.artPersonStack(who, o, L, H, 'map', view)` in `pixart.js`, poses from `SS.artMapPose`, cats from `SS.artCat`. `SS.artPersonStack(..., 'style', view)` already builds the Style stack.

## Job 1: a zoom-resolution room (spec 015 part A)

At 2× and 3×, draw the room at the zoom's own resolution so a picture pixel can be smaller than a zoomed world pixel. Depth order, taps, bubbles and effects must not move. Mind iPhone canvas limits (part A3). Keep today's drawing while a pinch is moving. Add `?zoomart=off`.

## Job 2: people from their Style stack (part B)

At 2× and 3×, standing and walking people draw their Style stack shrunk to map height × zoom (box filter on premultiplied color, alpha > 0.5, snapped to the stack's own colors), cached per look, view and zoom. Walk steps use the map split scaled by the zoom. Blinks at the shrunk face points. Feet, shadow, bubble and bar where they are today.

## Job 3: poses and cats from their zoom pictures (parts C and D)

List the 51 `people/pose-*.zoom.*` and 100 `cats/*.zoom.*` pictures (README, Zoom pictures) so they load like the rest (as extra views of their pose and cat entries, or however fits `art-files.js`). Each canvas is exactly 2× its map picture's: same anchor × 2. Draw 1:1 at 2× and at 1.5 scale with no smoothing at 3×. Recolor poses with the same part rules as the map poses. Cats with stamped hats or bows have no zoom picture (part D3): keep the map picture, or the plain zoom pose with the map hat on top if that looks better.

## Job 4: the smoothing filter for everything else (part E)

Add MMPX (paper and open-source JavaScript linked in spec 015) for furniture, walls, floors, doors, windows, stairs, plants and yard pieces at zoom: once at 2×; at 3× MMPX then 1.5 scale (or Scale3x if that reads cleaner on the phone; say which you chose in the changelog). Filter after recolor, turn and pattern; cache by everything that changes the picture. Not for code effects or the sky. Add `?smooth=off`.

## Job 5: checks and proof

Part F's checks in `npm run check`. Then play it on the 430 × 932 build: pinch to 2× and 3× on Sarah walking, Keegan at the stove, both on the couch (cuddle), a hug, Ralph and Louie walking and loafing, a party with hats, the yard. Paste the passing check lines and what you saw in the changelog entry, tick the To do line "Sharp at zoom" with a `Done <date>:` line, and list anything built differently under spec 015's Changes from the spec.
