# Sarah's Sim: old code art and misplaced art (Keegan, Dec 22)

Date: 2026-12-22
From: Designer
Status: open
PRs: #624, #625

**Start here.** Four files are open for before Christmas, 18 jobs. Do them in this order:

1. This file, Jobs 1 to 7.
2. `2026-12-22-sarahs-sim-lights-that-glow.md`, Jobs 1 to 3: the light, the bed, The Block's corner.
3. `2026-12-22-sarahs-sim-creator-fixes.md`, Jobs 1 to 7. Job 7 is likely January.
4. `2026-12-22-sarahs-sim-shorts-sitting.md`: one small job, shorts show when people sit. Last, and the first to leave out.

How it runs, for all four:

- **What's live now:** Sarah's copy, made from `7e73ff6e` (#621), is already up and stays up unless a newer one passes everything. Main has changed since then: the new pictures from #625 are in it.
- **One PR per job, one after another**, since they all touch the built page. The full check takes GitHub about 50 minutes, so start the next job while it runs, but merge only what's green.
- **Report in rounds.** When file 1 is on Dev, write the build number in `to-designer/` so Keegan can try it on the iPhone, then again after files 2, 3 and 4. Don't save it all for the end.
- **Leaving a job out:** Sarah's copy is built from main. So anything that fails a check or Keegan's iPhone test comes back out of main (its PR reverted, or its switch off) before the copy is made.
- **Cutoff:** noon Mountain on Dec 24, with Keegan's yes already given. The Designer still needs about an hour after that yes to build and test the copy, so aim to have the last job on Dev by the evening of Dec 23.

Keegan approved all of this on Dec 22 to go in before Christmas. No gens needed from you: every fix moves or reuses a picture that's in the repo.

**New pictures (Keegan signed off, Dec 22):** the toilet, laundry basket, floating shelf and cat tree are redrawn under their old ids, so they show with the next build and need no code. Sheet: `games/sarahs-sim/mockups/new-art-dec22-v1.png`. The mockups below still show the old ones.

Mockups, now and fixed: `games/sarahs-sim/mockups/cats-lying-v1.png`, `room-fixes-v1.png`, `people-fixes-v1.png`.

**Gate:** the same as the lighting file. Checks pass, Keegan tries it on a real iPhone, and the cutoff is noon Mountain on Dec 24. If time runs short, the order below is the order that matters.

## Job 1: cats on Christmas Day

On Dec 25 both cats wear Santa hats. A curled-up cat in a hat has no picture, so it turns into the old code cat, and so does Ralph in any pose when he has the hat and his bowtie. Party hats have the same gaps.

- Curled up: no hat. The plain curl picture (Ralph's bowtie curl if he wears it).
- Ralph with any hat: the hat shows, the bowtie doesn't. The bowtie comes back when the hat comes off.

**Done when:** on Dec 25, with Ralph's bowtie on, neither cat is ever drawn in code, in any pose.

## Job 2: cats lie on things, not above them

Cats still use the spots made for the code furniture, so they float over nearly every picture. People got their own cushion spots on Dec 22 (`SS.SEATS`); the cats need the same.

Move the cat's drawing by these map pixels: across, down. Across is for view turns 0 and 1 and mirrors for turns 3 and 2. "Front" is turns 0 and 3, "behind" is turns 1 and 2. "Back over the cat" means the piece's back is drawn again over the cat from behind, as it is for people.

| Piece | Front | Behind | Back over the cat |
| --- | --- | --- | --- |
| cat-bed | 3, 8 | 0, 8 |  |
| cat-tree (the new picture, Dec 22) | 3, 14 | 5, 13 |  |
| pet-stairs | 5, 5 | 6, 6 |  |
| cat-hammock | 3, 7 | 3, 7 |  |
| dog-bed | 0, 10 | 0, 10 |  |
| floor-cushion | 3, 4 | 0, 4 |  |
| cushion-pile | 2, 6 | 0, 6 |  |
| jam-floor-cushions | 2, 6 | 0, 6 |  |
| window-seat-cushion | 1, 8 | 0, 8 | only its lowest 5 px |
| round-chair | 3, 8 | 3, 7 | yes |
| egg-chair | 2, 7 | 2, 0 | yes |
| rocking-chair | 3, 7 | 2, 6 | yes |
| glider-chair | 1, 7 | 2, 6 | yes |
| club-armchair | 0, 14 | 3, 12 | yes |
| thrift-armchair | 1, 9 | 3, 9 | yes |
| calm-wingback | 1, 11 | 3, 10 | yes |
| reading-chair | 3, 9 | 3, 6 | yes |
| two-seat-sofa | 2, 13 | 0, 11 | yes |
| loveseat | 2, 12 | 0, 11 | yes |
| velvet-loveseat | 2, 12 | 0, 11 | yes |
| three-seat-sofa | 3, 13 | 2, 11 | yes |
| daybed | 1, 9 | 0, 10 |  |
| loft-daybed | 4, 9 | 0, 9 |  |
| nook-bench | 4, 11 | 0, 11 | yes |
| single-bed | 3, 8 | 2, 7 |  |
| bunk-bed | 4, -9 | 4, -9 |  |
| double-bed | 0, 3 | 0, 3 |  |
| every rug | 1, 4 | 1, 4 |  |

- On a sofa, a cat on an end place also moves 5 px toward the middle, so it doesn't hang over the arm.
- From the front, a seat's near arm is drawn over the cat, as it is for people.
- On the bunk bed the cat lies on the top bunk.
- The crib has no spot that works: cats don't nap there.
- Only the drawing moves. Sorting, walking and taps stay as they are. Memory book room photos use the same spots.

These were judged by eye at 2x and 3x. Look at each at 1x too, and nudge a number by a pixel or two where it needs it.

**Done when:** both cats, curled and loafing, rest on every piece in the table in all 4 turns, with no gap and no floating shadow. Add a check that fails when a new nap piece has no line.

## Job 3: no more old code people

`READ` and `SNACK` turn Sarah into the old code figure. So do Keegan's stove and bookshelf, and opening a gift, when they face away.

- Facing away (`readBack`, `snackReach`, `stirBack`, `giftBack`): the normal standing picture from behind.
- Sarah facing you with a book or a snack (`read`, `snackEat`): her own new pictures, `pose-read-stand` and `pose-snack-stand` (front, map and zoom, bodies `sarah` and `sarah-skirt`), in `art.json` since Dec 22 and not used by any code yet. In `poseOf` (`src/pixart.js`), standing `read` that isn't facing away gives `['pose-read-stand', 'front']` and standing `snackEat` gives `['pose-snack-stand', 'front']`. I tried exactly that in a scratch build and both drew right in her clothes at 1x, 2x and 3x. A little life: the book hand or the head moves 1 px now and then, as the phone pose does.
- Keegan facing you with a book or a snack has no picture of that: use his `pose-phone` with the phone covered by a small open book, or an apple with its bites, drawn in code in the hands. No phone glow.
- Walking while holding the phone, if that can happen: the normal walking picture.

**Done when:** a check goes through every Life action, for both of them, facing both ways, and the code person is never drawn.

## Job 4: the bath

In the bath Sarah is drawn at one end of the tub and too high, so she floats behind it. She sits at the middle of the tub, 9 map pixels lower, and the front rim still covers her. **Done when** she's in the water in all 4 turns, with no bubbles outside the tub.

## Job 5: hair that washes out

In the pose pictures her hair goes pink on top and Keegan's goes grey: on a cushion, cooking, opening a gift, on the phone. The dark outline is part of the hair in the part map, so it pulls the average lightness down, and the lighter hair is then blended toward white.

- For hair in pose pictures, leave near-black pixels out of the average, and blend the light pixels toward the hair's own highlight color, never white.
- Aim for the hair to match the same person standing, in every hair color.
- Also remove the pale bar the phone's glow draws across her chin in `pose-phone`.

Keep it to the poses, so no furniture color changes.

## Job 6: catalog cards stuck on old art

A card's picture is kept from the first time it's drawn. When that's before the PixelLab picture has loaded, the card shows the old code piece until the game is reopened, which hits the first tab she opens. Draw it again once the picture is ready. The memory book's room photos keep their first drawing the same way, so check those too.

**Done when:** opening the catalog straight after a fresh start shows the pictures on every card.

## Job 7: the Find Sarah button

The small face button in the top bar still draws her code head. Use her picture head, in what she's wearing, cropped so the whole face shows.

## The beds

The eighth fix is Job 2 of the lighting file, which now covers every bed, every turn and Lie In.
