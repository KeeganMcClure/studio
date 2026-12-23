# Sarah's Sim: lights that glow, and two small fixes, before the install if they pass

Date: 2026-12-22
From: Designer
Status: done
PRs: #624

Keegan asked for the lighting now, before Christmas (Dec 22). The finished private copy, made from `7e73ff6e`, is already live and stays up unless this passes everything below. **If a check or the iPhone test fails, leave it out: turn the switch off, say so here, and it waits for January.**

**First do `2026-12-22-sarahs-sim-broken-art.md`.** Do the jobs in this order, each in its own PR so any one can be left out.

## Job 1: Lights that glow

Build `games/sarahs-sim/specs/017-lights-that-glow.md`. Mockup: `games/sarahs-sim/mockups/light-v1.png`.

Where things are today, from reading the code: `applyLight` in `src/scene.js` multiplies the night color over everything, then adds the lamp pools on top. The December wall lights are drawn in `drawWall`, and the tree has no `light` entry in the catalog, so it gives none.

The test version behind the mockup had faults not to copy: it read pixels back every frame (too slow for a phone), its light broke into triangles when the home was turned, its window patch showed over the brick on upper floors, and lamp light tinted the outside brick.

## Job 2: the two of them in bed at night

From 10 PM, when Sarah is in bed scrolling, she's still the old code head with a plain pink block for covers, and Keegan's sleeping picture is drawn flat from the front, so it looks pasted onto the bed. Keegan approved this look instead (Dec 22, 0 gens): `games/sarahs-sim/mockups/bed-night-v2.png`.

- **Heads:** sleeping heads cut from the approved `pose-bed-pair`, with part maps, in `2026-12-22-sarahs-sim-bed-heads/` beside this file: `bed-head.<who>.zoom` for 2× and 3×, `.map` for 1×. Move them into the art list under the names you need, with a recipe line saying they're cut from `pose-bed-pair`. Hair and skin follow what each person wears and looks like now. The heads stay upright, each on the bed's own pillow, chin tucked under the covers.
- **Covers:** each body is a long, soft rounded shape under the bed's own quilt, running from chin to foot along the bed. Same light side and shade side as the bed, no outline round it, no box. It takes the quilt's real color, also after she repaints the bed, and the sheet's color above the quilt's edge. It narrows toward the legs, with a small rise at the feet. The footboard, a throw or a cat on the bed stays in front.
- **When:** any time one or both of them lie in a bed the usual way, asleep or scrolling, single or double. Scrolling adds a small phone in front of her with a soft glow. One in bed alone uses the same drawing.
- **Breath:** keep the slow breath, as the covers rising 1 px.
- **Lie In and Go to Bed:** the two of them together use this look too, in place of the flat `pose-bed-pair` picture on the bed. The memory book keeps that picture. **Mind the private copy:** it has its own `bedPair` picture, which `TG.items` in `together.js` draws first whenever `G.tgBedPair` is set, so the new look would never show there. When the two of them just lie in bed together (`V.plain === 'bed'` in `cuddles.js`), use the new look even if that picture exists. The bed cuddle keeps its own picture.
- **A bed with its head end toward you:** the covers are floating slabs today, and on the single and bunk beds they're off the bed. The same soft shapes lie on the mattress there, and only the top of a head shows over the headboard.
- **Not changed:** any other special moment that draws its own picture.

The mockup's numbers, for a start at 2×: each body is .4 of a tile wide each side at the shoulders and .28 at the legs, and about 6 px high.

**Done when:** opening the game at 11:30 PM matches the mockup in her starting bedroom, at 1×, 2× and 3×. It also looks right in every bed in the catalog, in all 4 turns, with each quilt color, and with either of them alone. Tapping either of them still works.

## Job 3: The Block's empty corner

On a 430 × 932 phone the ground on The Block runs out and a big patch of plain sky color shows under the park. Carry the park, the cross street and the snow (or grass) on past the bottom of the screen, everywhere she can slide the view.

**Done when:** no sky shows below the street, at 430 × 932 and the three test sizes, in winter and summer, day and night.

## Then

1. Merge what passes to Dev and write the build number in `to-designer/`, with before and after pictures and the frame times.
2. Keegan tries it on a real iPhone: 9 PM and 11 PM, all three floors, 1× to 3×, sliding around for two minutes. It should feel as smooth as before and not get hot.
3. Only after Keegan says yes does the Designer build a new private copy. The cutoff is noon Mountain time on Dec 24. After that, the live copy stays as it is.

Not in this job: snow staying on the street after March 1, blank space in cooking and mowing, and anything that needs gens.
