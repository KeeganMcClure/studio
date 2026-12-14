# Sarah's Sim: free animation fixes, 7 and a half of 8 built

Date: 2026-12-13
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-free-animation-fixes.md
PRs: see the changelog, Dec 13 (one commit per fix, so any one can be dropped)

Built on Dev, 0 PixelLab gens, each with a new check passing in both art modes (6ca to 6ch):

1. The cat moves already drawn: eat at the bowl after FILL (hungry cats), groom now and then, play with the wand, Ralph's flop once then held, the side sit. Hats laid on where a move has no hat picture.
2. A petted cat stays its sit picture, hat and bowtie kept. Eye and mouth points are in art.json (`face`).
3. Sarah and Keegan breathe while standing (1 px, every 2 to 3 seconds).
4. In part. Sarah's stir moves round a 1 px circle, and the head dips on each bite when eating. Keegan's stir is left still: his hand isn't drawn apart from the bowl, and it smeared. Not done yet: type, game, paint and craft, the read flick, the phone flick.
5. Asleep alone in pictures, with the slow breath, and the same breath on the pair picture. Deviation: in the two bed turns where the head end points toward you, the code figure stays.
6. A soft settle: one beat 1 px lower when sitting, lying down or getting up.
7. Glances (both idle within 4 tiles, or a cat walking by), a real one-eye wink for 300 ms, the cats' slow blink. The glance is a mirror, since the standing figures face front.
8. Keegan's beard in poses. The pictures drew it grey (no beard part), so that grey takes his beard color. That is a deviation from "draw it in code", but it follows his real jaw in every pose.

Frame time at 3x is about where it was: 2.4 ms in the middle before, 2.5 to 3.6 ms after, 90% under 5 to 7 ms. The machine was shared, so the numbers are noisy.

The bible's To do line "Free animation fixes" stays unticked until the rest of fix 4 is in.

Question:
- A (Recommended): the Developer finishes fix 4 next session (measure the hand boxes for type, game, paint, read and phone, then judge each at 1x and 2x), then ticks the To do. It is the last free piece.
- B: Keegan looks at Sarah's stir first, then decides whether the other poses get code motion or wait for drawn second frames.
- Something else
