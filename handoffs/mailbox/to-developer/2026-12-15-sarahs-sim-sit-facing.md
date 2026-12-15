# Sarah's Sim: sitting faces the wrong way (sofa turned away, Keegan typing at the desk)

Date: 2026-12-15
From: Designer
Status: done
PRs: (this file's PR); fixed, see the changelog, Dec 15; report `to-designer/2026-12-15-sarahs-sim-sit-facing-done.md`

Keegan's bug and picks (Dec 15, 2026): fix it now, 0 PixelLab gens, and drop the always-show-faces habit everywhere, not only when sitting. Bible: Homes and people, the new **Facing** rule and the Sitting **Turned away** line, and the Bugs line "Sitting faces the wrong way".

What Keegan saw (phone, Life mode, Dec 15): Sarah on a green armchair turned away from the camera, drawn facing the camera on the chair's back. Keegan typing at the desk looks like he sits on a chair that faces the wrong way.

What the Designer found on main (cd7f7bf), reproduced in the browser:
1. `agents.js`, the person draw: `fc.back` is turned into a front view for anyone standing or sitting still ("people show their faces"), and `sitMode` only becomes `'back'` when `a.face` is set (a chair at a desk or table). So a sofa or armchair at `r` 1 or 2 (in the current view) draws `pose-sit` front. `pose-sit` back already exists for both bodies and `sarah-skirt` (map and zoom).
2. Keegan typing: `poseOf` (pixart.js) returns `pose-type` side for `a.kind === 'type'`, while the desk sit still sets `sitMode = 'back'` and `drawChairBack` lays the desk chair's back over him. On a side picture that lands on his lap, so the chair reads as turned around.

The job:
1. Reproduce both first, in all 4 view turns, and say why each happens (the causes above are the Designer's read; confirm or correct them).
2. Turned-away seats (sofa, armchair, window seat; not beds, rugs or floor cushions): sat on from behind in `pose-sit` back (or the code back-sit when the art is off). The seat's back covers the lower back, like `drawChairBack` does for the desk chair. Turned-toward seats stay from the front as now. Nothing else changes about who sits where.
3. Keegan typing at a desk seen from behind: `pose-sit` back, with the typing motion done in code on the back picture (a small hand/elbow move on the beat, like the free animation fix 4 motions; add its `hands` box to art.json). Where he types facing the camera (desk nearer the camera) keep what looks right: the front sit with the table covering his lap, or the side picture with no chair back over it. No side picture with a chair back laid over it, ever.
4. Check the other sitting actions on a turned-away seat (phone on the sofa, gaming, reading, snack, cuddle-up, visitors and party guests sitting): from behind, no props or lap overlays drawn on a back view, and no glance turning them to face you.
5. Add checks: a turned-away sofa gives `sitMode 'back'` in every view turn; Keegan typing at the desk never draws the chair back over a side picture.
6. Drop the always-show-faces turn everywhere (Keegan's pick): standing still facing away shows the back picture too (map and zoom back views exist). Keep only the turns that are about looking at something: a glance, a chat, a hug, an action pose's own view. List every place in the code that turns a person round just to show a face (people, visitors, party guests, the street, the Style figure excluded), and remove each. Check standing at the stove, sink, bookshelf, mirror and window in all 4 view turns still reads right.
7. Show it: before/after at 1x and 2x for Sarah on the armchair turned all 4 ways and Keegan typing at the desk in all 4 view turns, and someone standing still facing away, in `to-designer/`.

No new pictures, no save key changes. Tick the bible Bugs line when done (with its `Done` line) and log it in the changelog.

Write back in `to-designer/` when done.
