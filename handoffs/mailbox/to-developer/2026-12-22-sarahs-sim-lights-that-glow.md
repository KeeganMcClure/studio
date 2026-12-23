# Sarah's Sim: lights that glow, and two small fixes, before the install if they pass

Date: 2026-12-22
From: Designer
Status: open
PRs: see the PR this file came in

Keegan asked for the lighting now, before Christmas (Dec 22). The finished private copy, made from `7e73ff6e`, stays the one to install unless this passes everything below. **If a check or the iPhone test fails, leave it out: turn the switch off, say so here, and it waits for January.**

Do jobs 1 and 3, in this order, each in its own PR so any one can be left out.

## Job 1: Lights that glow

Build `games/sarahs-sim/specs/017-lights-that-glow.md`. Mockup: `games/sarahs-sim/mockups/light-v1.png`.

Where things are today, from reading the code: `applyLight` in `src/scene.js` multiplies the night color over everything, then adds the lamp pools on top. The December wall lights are drawn in `drawWall`, and the tree has no `light` entry in the catalog, so it gives none.

The test version behind the mockup had faults not to copy: it read pixels back every frame (too slow for a phone), its light broke into triangles when the home was turned, its window patch showed over the brick on upper floors, and lamp light tinted the outside brick.

## Job 2: on hold, the two of them in bed at night

Don't build this yet. From 10 PM, when Sarah is in bed scrolling, she's still the old code head with a plain pink block for covers. Keegan turned down using `pose-bed-pair` there (Dec 22): it's drawn flat from the front, so it looks pasted onto the bed. A new picture at the bed's own angle may come. If it does, a new mailbox file says how to use it. Go straight on to Job 3.

## Job 3: The Block's empty corner

On a 430 × 932 phone the ground on The Block runs out and a big patch of plain sky color shows under the park. Carry the park, the cross street and the snow (or grass) on past the bottom of the screen, everywhere she can slide the view.

**Done when:** no sky shows below the street, at 430 × 932 and the three test sizes, in winter and summer, day and night.

## Then

1. Merge what passes to Dev and write the build number in `to-designer/`, with before and after pictures and the frame times.
2. Keegan tries it on a real iPhone: 9 PM and 11 PM, all three floors, 1× to 3×, sliding around for two minutes. It should feel as smooth as before and not get hot.
3. Only after Keegan says yes does the Designer build a new private copy. The cutoff is noon Mountain time on Dec 24. After that, the finished copy goes in as it is.

Not in this job: snow staying on the street after March 1, blank space in cooking and mowing, and anything that needs gens.
