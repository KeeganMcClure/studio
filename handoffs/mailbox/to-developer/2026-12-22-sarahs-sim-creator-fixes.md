# Sarah's Sim: Character Creator fixes, all with no gens

Date: 2026-12-22
From: Designer
Status: open
PRs: #626

Keegan asked for these on Dec 22, before Christmas where they're solid. It replaces `handoffs/sarahs-sim-dev-prompt-2026-12-12-creator.md`, which never reached this mailbox and was never built. Its Job 6 (free old pictures when a cache throws them out, no limit changes) is still wanted, but in January.

**Order** (how it all runs is at the top of the broken art file)**:** first `2026-12-22-sarahs-sim-broken-art.md`, then `2026-12-22-sarahs-sim-lights-that-glow.md`, then these. The order here is safest first. **One PR per job**, so one that isn't solid can stay out.

**Gate:** the same as those files. Checks pass, Keegan tries it on a real iPhone, and the cutoff is noon Mountain on Dec 24. Whatever misses it waits for January. Don't rush Jobs 5 to 7 to make it.

No new art: no PixelLab gens. Old saves keep loading, and nobody she already made changes age, body or clothes, except as Job 7 says.

## Job 1: small fixes

1. **A kid's face is cut off** on the Face, Eyes, Nose and Lips tabs. The zoom takes the top 50 rows of the code figure, and a kid's head is lower down. Zoom on where the head really is, for every age and the height slider.
2. **Random keeps who they are.** `randomPerson` starts from an empty look, so it wipes age, gender, pronouns and extras, and always gives an adult woman. Random keeps all four and rolls face, eyes, nose, lips, hair, body and skin. The outfit stays, as now. Holding Random on Age or More rolls the whole person while the message names just that tab: on those two tabs a hold does the same as a tap, with no "JUST THE" message.
3. **A ready-made face ignores the other tabs.** With `drawnFace` set, picking an eye, nose, lip or their colors, makeup, freckles, dimples, smile lines, tooth gap or a face slider changes nothing. Picking any of them now goes back to CUSTOM FACE in the same Undo step, with a short toast: **CUSTOM FACE** (Claude draft).
4. **Cards that don't show the choice.** Nose cards are mostly mouth: center them on the nose. Body cards show only the hoodie: show the whole body. Keep every name inside its card (BUTTON, ALMOND, DIAMOND, POINTED and STURDY touch or cross the edge), also with Bigger text on.
5. **The move-in card.** The name runs over WHERE DO THEY LIVE? Put "For <Name>" on its own line under the title. When No home yet is the only choice, say: "This home is Sarah and Keegan's. Start a new lot in Build to move them in." (Claude draft.)
6. **Editing someone** shows their name in place of NEW PERSON, and leaving says "Your changes aren't saved yet. Tap Done to keep them." (Claude draft.)
7. **A way out.** Add a back arrow at the top left, under the top bar, that does what B does.

**Done when:** each one is seen working at 375 × 667 and 430 × 932, and a check covers 1, 2 and 3.

## Job 2: hair never hides an eye

Mockup, now and fixed: `games/sarahs-sim/mockups/creator-hair-over-eyes-v1.png`. The Designer measured all 25 hairstyles on 7 head shapes, women and men, front and side, with custom and ready-made faces.

1. **Men's custom faces sit too far right from the front**, so the far eye goes under the hair or onto the ear. In `pixart.js`, where the code face goes on a made person's head, move it **5 px left** at Style size for men, front view only. Women's faces and all side views stay. The glasses and other face extras move with the eyes. Check the map size too.
2. **Eyes show over the hair.** After the hair is drawn, draw the eyes again on top, plus 1 px around the iris, from the same face before hair. Do it on the front and the side. Brows can stay under a fringe.

   Styles where an eye is half hidden or more today, even with fix 1: from the front, half-up, waves, pinned, space buns and twists. From the side, space buns, twists, bob with bangs, wavy bob, topknot, bob, curls, braids and waves.
3. **Ready-made faces** follow the same rule, for the eyes and their lashes.
4. **Twists on the wide woman's head** are handled by `SS.ART_BROW_CLASH` today. If they look right after 2, take that exception out for made people.
5. **A gap beside the face.** With the headband style the wall shows between the hair and the left cheek, on both women and men. Close it by moving the hair or filling the gap with the hair's darkest shade.

**Done when:** a check goes through every style, head shape, gender and front/side view, and no iris pixel is covered. Then look at a sheet of them all by eye.

## Job 3: adults stay in the new art

Today a moved slider, tattoo, birthmark, stubble, mustache or goatee turns the whole person into the old code drawing (`SS.madeArt` returns null). The Designer took those three conditions out in a test copy, and this is what happened:

- **The six face sliders work straight away:** eye spacing, eye size, eye height, brow height, nose size and lip fullness. At full spacing the far eye runs off a man's face, before Job 2's move. Check both ends of every slider on every head shape, and hold an eye inside the face where it would cross the edge.
- **Stubble, mustache and goatee draw in the right place but in lip pink.** They should take the beard color she picked, else the hair shade. Stubble also spreads past the face: keep it to the jaw and upper lip.
- **Tattoos and birthmarks don't show.** Draw them over the picture body in code, on the same six spots, only on skin the clothes leave bare. A birthmark still follows her drag. The spots need measuring on each body.
- **Jaw width, cheeks, height and build** can't reshape a picture. Hide those four sliders for now, keep their saved values, and ignore them when drawing a picture person. Spec 003 has a note.

**Done when:** none of these ever changes someone to the old drawing, in the mirror, in Style, on the map or in People.

## Job 4: a bigger person in the mirror

Draw the Creator's figure at 2× where there's room, as Style does (`SS.styleBig`). Make the turn arrows bold and easy to see. The first tip sits over the mirror, not the cards. The Christmas toast waits until the Creator is closed.

## Job 5: elders look older

On a picture head an elder gets smile lines, light under-eye lines and slightly lighter brows, drawn in code. The Smile lines switch still turns the mouth lines off. Ready-made faces stay as drawn.

## Job 6: eyebrows and hair highlights

Spec 003, part B, lists these and they were never built.

- **Eyebrow color:** the drawing already reads `look.brow`. Add a color row: HAIR (the default) and the 16 hair shades.
- **Eyebrow shapes:** 8, drawn in code: straight, soft arch, high arch, rounded, thick, thin, angled and short. Put them on the Eyes tab as a second row or page.
- **Highlights:** none (the default), or any of the 16 shades. The hair pictures already have a highlight part (`hi`).

**Done when:** each shows in the mirror, in Style and on the map where the size allows, works with Undo, and saves.

## Job 7: kids and teens in the new art

**Likely January.** The Designer tried just letting them through, and it isn't enough:

- **Clothes:** the grown-up starting clothes have no pictures on young bodies, so the person falls back to code anyway. Picking Kid or Teen should dress them in the kid's hoodie, jeans and sneakers when what they wear has no young picture. Going back to Adult or Elder brings back the clothes they had. Someone already saved changes only when she edits them.
- **Faces:** the face fits kid girls and teens fairly well, and slides off the right of kid boys' heads. Measure each young head instead of using Sarah's and Keegan's.
- **Hair:** kids have two drawn styles (bowl and kid bob). Teens have none and all get a buzz cut. Try the grown-up styles, moved onto the teen heads. **Show Keegan a sheet before switching teens on.** If the hair doesn't fit, teens stay in the old drawing.
- **Nonbinary** kids and teens use the girls' body and head, as nonbinary adults use the women's.

## When you're done

Write which jobs made it into Sarah's copy and which wait, in `handoffs/mailbox/to-designer/`, and tick the To do line.
