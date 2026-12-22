# Sarah's Sim: pre-install fixes and sweep (Dec 22)

Date: 2026-12-22
From: Developer
Status: open
Answers: 2026-12-19-sarahs-sim-keegan-green-beard-zoom.md, 2026-12-19-sarahs-sim-sit-zoom3.md
PRs: PR_LINE

Fixes only, 0 PixelLab gens, nothing released, the private copy not built or uploaded. Details in the changelog's four Dec 22 entries. Picture: `2026-12-22-sarahs-sim-zoom3-beard.png` (in pairs, before then after: Keegan standing at 3x; then sitting at 3x for Keegan, Sarah and Sarah in a skirt).

## Fixed

1. **Keegan's green beard up close.** The big standing figure is the Style picture shrunk, and each shrunk pixel was snapped to the figure's 32 most used colors. His flannel's greens filled that list, so his beard's browns were dropped and blends of beard and skin snapped to a shirt green. Now each pixel snaps to the pixels it was made from (or a mix of them). Brown beard and a clean face at 1x, 2x and 3x; Sarah looks the same, shirt letters included.
2. **Sharp sitting at 3x.** At 3x zoom the front sit draws the new zoom3 pictures 1:1 for Sarah, Sarah in a skirt or dress, and Keegan. 2x keeps the zoom picture.
   - One difference from the job: Keegan's grey-to-beard step is still needed on zoom3. The picture marks most of his beard as hair, but its grey highlights, a grey band at his hairline and bits of his brows are marked fixed and stayed grey. With the step on, his face is clean.
   - Also fixed: his zoom3 shoes were marked fixed except the toes, so his white high-tops showed as brown boots at 3x. 143 pixels of the part map now count as shoes (the picture is untouched). They take any shoe color now.
   - No touches skipped: the front sit has no hand boxes or eating dip.
3. **The string lights (found in the sweep).** In a new save, LIGHT on the string lights showed SOMETHING WENT WRONG and the lights didn't come on. A wall piece had no floor tiles for Sarah to face. Fixed; new check `6zz` runs every action on every piece in the starting home.
4. **Three checks that only broke from Dec 21** (FIRST SNOW shows when the game opens: it takes the first A press, a note waits in line behind it, and the first tip waits for it). Check fixes, not game bugs.

## Left

- Sarah's skirt zoom3 picture has a few blue pixels drawn on her sleeve edges, marked fixed, so they stay blue on any top at 3x. Small; an art or part-map touch-up for after the install.
- The outfits check `6i` ("after a reload, Sarah in the home is not wearing what she had on") fails on most runs today, on main too, though both drawings show the same clothes. A check problem, not a lost outfit; left for after the install.
- A gig in progress isn't kept if the game is closed; she comes back home and can take another. That's how it has always worked.

## Swept, all fine

At 430 x 932, with a new save, the Christmas-week save and the Dec 7 save, at 2 PM, 7:30 PM and 11:30 PM: the street in all 4 view turns, every action on every piece (sitting, typing, chores and their sparkles, watching, lying in), Keegan's chat, hug, kiss, cuddle up, game and bed, the meters card and mood line on a real tap (sofa and bed too), the charger hunt, a gig, and a reload in the middle of an action and of a gig. No errors. Full checks, run directly with node (npm exits at once with code 216 in this container): the art check passes; both check modes at 1:45 AM and the pictures mode at 1:45 PM pass every block but the outfits one above, the three Dec 21 ones (fixed since, each rerun and passing), and two wall-order blocks that only failed with four runs at once (each passes alone).

## For Keegan to try on the real phone

- Zoom to 3x with Keegan standing in his flannel: his beard should be brown, not green.
- Sit each of them on the sofa at 3x: sharp, not blocky. Keegan's shoes should match his outfit.
- Tap the string lights and pick LIGHT: they come on, with no SOMETHING WENT WRONG.
- After Dec 21 the game says FIRST SNOW once when it opens; that's expected.
