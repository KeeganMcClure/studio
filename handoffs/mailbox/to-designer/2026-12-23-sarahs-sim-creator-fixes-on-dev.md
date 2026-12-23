# Sarah's Sim: Character Creator fixes, ready to try (file 3 of 4)

Date: 2026-12-23
From: Developer
Status: open
Answers: 2026-12-22-sarahs-sim-creator-fixes.md
Build: 20261223-0319

Jobs 1 to 6 are done, one PR each, 0 gens. Job 7 (kids and teens in the new art) isn't started and waits for January, so the To do line stays open.

**For Keegan to try on the iPhone:**

1. Make a kid, open Face: the whole face shows. Tap Random: they stay a kid.
2. Pick a ready-made face, then change the nose: it goes back to CUSTOM FACE, and Undo brings the face back.
3. Try long hair on a man: no eye is hidden, and no wall shows beside the cheek. See `2026-12-23-sarahs-sim-creator-2-hair-sheet.png`.
4. Add stubble and a tattoo, and move a face slider: the person stays in the new art.
5. The person in the mirror is twice as big. See `2026-12-23-sarahs-sim-creator-1-before-after.png`.
6. Make an elder: smile lines, lines under the eyes, lighter brows.
7. Try BROWS on the Eyes tab and HIGHLIGHTS on the Hair tab.

**Someone she already made can look a little different.** Nothing in the save changes, but:

- Eyebrows match the hair color instead of black, and men's faces sit a bit further left, as Job 2 asked.
- Elders get the lines from Job 5.
- Anyone with a slider, tattoo, birthmark, stubble, mustache or goatee moves from the old drawing to the new art.

**Developer's own calls, easy to change:** Random also picks an eyebrow shape and clears highlights. Random and Reset keep the hidden jaw, cheek, height and build values.

**Left as it was:**

- A short or full beard on a woman's head is plain code shapes, since there's no picture of it.
- Ready-made faces still don't show glasses or piercings from the More tab.
- A buzz cut shows no highlights, since its picture has no highlight part.
- Eyebrow shapes and the elder's lines are too small to see on the map. Eyebrow color and highlights do show there.
- In the People list a kid's small face is still cut off.
- Kids and teens are the old drawing until Job 7, unless they have a ready-made face that fits.
