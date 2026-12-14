# Sarah's Sim: eight free animation fixes

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13 (fix 4 in part: type, game, paint, read and phone still to do)

Keegan's call, Dec 13, 2026 ("All 8 free fixes now"): make the game feel more alive before Christmas with work that costs **0 PixelLab gens**. Every picture used here is already in the game. Review page: the Designer's animation review (Dec 13), summed up below. Checked on main `origin/main` Dec 13.

Lose nothing: every fix falls back to what draws today when a picture is missing, `?art=code` doesn't change, and no save key changes. Keep each motion small and soft (bible, Art: comfy and cute, not overly cartoony). All motion stops under reduced motion if the game already honors it.

## The jobs, in order

1. **Switch on the cat moves that are already drawn.** `art.json` has 5-frame loops (`frames: 5`, `loop: [1, 4]`) that `CAT_POSE` in `src/pixart.js` never asks for: `louie-eat`, `ralph-eat` (side), `louie-lick`, `ralph-lick` (front), `louie-play`, `ralph-play` (side), and `ralph-flop` (5 frames, only one shows). `louie-sitside` and `ralph-sitside` (and their hat versions) aren't used either.
   - **Eat:** a cat eating at the bowl plays its eat loop. If no cat ever eats at the bowl today, add it: after FILL, each cat that is hungry walks over and eats for about 6 seconds.
   - **Lick (grooming):** a sitting cat that's been idle a while grooms now and then (about one time in four when it would pick a new idle, for 3 to 5 seconds).
   - **Play:** with the feather wand (`a.fx === 'play'` in `src/agents.js`, which today swaps `sit` and `loaf`), the cat plays its play loop, facing the wand.
   - **Ralph's flop** plays its loop once when he flops, then holds the last frame.
   - **Side sit:** a sitting cat seen side-on uses `<who>-sitside` instead of the front sit.
   - Play the loop frames one per beat, like the walk job in `2026-12-12-sarahs-sim-cat-walk-frames.md`. Hats and Ralph's bow: use the hat version where one exists, otherwise the plain picture with the hat laid on as the walk job does; never fall back to code just for a hat. Zoom pictures (`.zoom.`) the same way (spec 015).
2. **Keep a petted cat as its picture.** During Pet and Treat, `agents.js` (about line 45) draws `SS.catPose` from `src/sprites.js`, which is the old code cat, without its hat or bow. Draw the cat's sit picture instead (hat and bow kept), with the lean done by moving the head rows a pixel toward the hand, and the happy closed eyes and the lick drawn in code at the picture's eye and mouth points. Measure those points from the pictures once and keep them in `art.json`, as the people poses keep `heads`. If a point can't be found, draw the picture with no eye change rather than the code cat.
3. **Breathing for Sarah and Keegan.** `SS.artMapPerson` (`src/pixart.js`) draws their standing picture with no idle breath. The code figure (`sprites.js`, `StudioRig.idle`) and the neighbors (`SS.artNeighbor`) have one, and `studio-bible/art-style.md`, Animation, asks for a breath every 2 to 3 seconds. Add the same 1 px bob to the standing picture, at 1× and at 2× and 3× zoom (scaled by the zoom), moving the whole stack together so no layer slips. Not while walking.
4. **Poses that move a little.** All 21 `pose-*` pictures are one still frame, so stirring, typing, eating and gaming stand still where the code versions moved. Add a small code motion on the game's beat (4 a second) over each picture, using a part of the picture cut out and moved, never a redraw:
   - **stir:** the hand and spoon (the arm's lower pixels) move round a 1 px circle;
   - **type:** both hands drop 1 px on alternate beats;
   - **game:** the controller and hands dip 1 px now and then;
   - **eat:** the head dips 1 px on each bite (as the code's back view already does), chew as now;
   - **paint and craft:** the brush hand dabs 1 px toward the easel;
   - **read:** a page-turn flick in code every 6 to 10 seconds;
   - **phone:** keep the thumb flick the code version had.
   Find the hand area from the part map (skin pixels at the arm's end) and keep it per pose in `art.json`. Start with stir and show it at 1× and 2× in the PR. If it looks jittery rather than alive, leave that pose still and say which in the changelog: Keegan will look before any drawn second frame is priced.
5. **Asleep alone in pictures, with a slow breath.** `pose-bed-solo` is in `art.json` (studio PR #539) but nothing draws it. Do what `handoffs/sarahs-sim-art-request-2026-12-11-solo-sleep.md`, For the Developer, says. Then the blanket's top rows rise 1 px for a slow breath, about every 4 seconds. The same slow breath on `pose-bed-pair`.
6. **Soft sit, stand and lie down.** Today these snap in one frame. Add a two-beat settle: going down, the figure dips 1 px past its seat and comes back; getting up, a 1 px dip and then standing. Lying down the same, on the bed. Nothing waits on it: taps work as now.
7. **Small cute touches.**
   - When both are idle within 4 tiles, now and then one turns to face the other for a few seconds, then goes back to what they were doing. A cat walking past within 2 tiles can get the same glance.
   - **A real wink:** the wink touch (together moments part 2) closes one eye on the face for 300 ms, as well as the bubble.
   - **Cats' slow blink:** when the game shows the slow-blink bubble, also close the cat's eyes for about 600 ms at the eye points from job 2.
8. **Keegan's beard in poses.** The pose pictures have no beard. Draw it in code at each pose's face points (`heads` in `art.json`), in his beard color, as the map face draws its eyes and mouth. Not from behind, and not where the face is hidden (hug, kiss, asleep).

## Check it

- A new art check: each cat move plays all its loop frames; a petted cat is a picture with its hat; Sarah and Keegan bob while standing and not while walking; each moving pose changes over 4 beats; solo sleep draws its picture; no code cat or code person shows where a picture was.
- Look at each one at 1×, 2× and 3× on 430 × 932, in a plain outfit, a dress, a coat with a hat, and the Christmas pajamas, and paste what you saw in the changelog with the passing check lines.
- Frame time at 3× stays where the sharp-at-zoom check left it.

When it's done, tick the bible's To do line "Free animation fixes" with a Done line, and write a short report in `to-designer/`. Merges by Dec 19 with the other pre-Christmas work.
