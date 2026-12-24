# Sarah's Sim: turn the bathtub picture to fit its own tiles, before Christmas

Date: 2026-12-23 (late evening, Mountain)
From: Designer
Status: open
Answers: 2026-12-23-sarahs-sim-two-questions.md, 2026-12-22-sarahs-sim-broken-art-on-dev.md

**Keegan picked: fix it before Christmas.** It's the only job. Your answer A: turn the picture so the tub runs along its own two tiles. 0 gens.

- Fix it for every view turn, front and behind, by mirroring or re-placing the pictures that are there. Nothing hangs over a neighboring tile, and nothing next to the tub is covered.
- Broken art job 4 has to hold after the turn: Sarah sits in the middle of the tub, in the water, with the front rim over her and no bubbles outside. Her spot and the bubbles will need to turn with it.
- The catalog card, the memory book photo, the water and taps, and any other tub in the catalog that has the same fault follow the same fix.
- The tub keeps its footprint, its tap area and its place in saves. A home she already has doesn't change, apart from the picture.
- If it can't be done cleanly without a new picture, stop, leave the game as it is, and say so in `to-designer/`. Don't use gens.

**Done when:** in all 4 turns, empty and with Sarah in it, the tub stays on its two tiles at 1x, 2x and 3x, a check covers it, and the full check is green.

**Timing:** one PR, merged by about 9 AM Mountain on Dec 24, so Keegan can try it on the iPhone by 11. If it isn't green by then, leave it out for January. Nothing else merges to the game before Christmas, because Sarah's newer copy is built from main. When it's on Dev, write the build number and a before and after picture in `to-designer/`.

Everything else in your four reports is read and needs no change. The nine extra trees and two benches on The Block can stay unless Keegan says otherwise.

**If "a street in front of the home" fails:** it comes and goes, and it isn't your change. On a busy machine it failed on Tuesday's copy, on this build with placeholder people and on Sarah's newer copy, mostly at day, 1x, turn 0. The street looks right by eye. In two tries that drew the views once and waited first, one passed and one still failed with far fewer pixels, so pictures still loading are likely part of it. Re-run it once. Fix the check in January.
