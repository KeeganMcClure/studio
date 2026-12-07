# Sarah's Sim: Developer prompt, Dec 7, 2026

Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Work through the jobs below in order, one PR per job, and merge each once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release.

**Before you start**
- Pull `main`. Read `studio-bible/` (studio, art-style, controls, saves), `games/sarahs-sim/bible.md` (To do, Sound, Outfits, Homes and people), the top of `games/sarahs-sim/changelog.md` (Dec 6 and Dec 7 entries), `specs/012-pixellab-art-pipeline.md` and `specs/013-sound.md`, and `games/sarahs-sim/src/CLAUDE.md`.
- Check which of these PRs are merged: **#461** (Tym's visitor art), **#464** (Sarah's copper hair in pictures), **#465** (Keegan never wears Sarah's dresses and feminine pieces). At the time of writing all three were open with checks running. Build only on what's on `main`. If one is still open, skip the job that needs it and say so in your changelog.

## Job 1: Sound (spec 013, PR #463)

Build spec 013 parts A to G in full. The bible's Sound section is a named exception to the studio's no-sound rule.

- **Placeholders for now.** Keegan's Suno songs and the real Louie and Ralph recordings come later. Until they arrive:
  - Music: a short code-made loop per music id (title, morning, afternoon, evening, night, xmas, halloween, valentine, anniversary), built from the music box and lo-fi code on the [sound samples page](https://claude.ai/artifact/3J6Z5dijFAGwgc5vtWDPv3). Wire the playlist, time-of-day switching, holiday rules, 20 to 40 second gaps and fades exactly as part B says. A real `assets/sound/music/<id>.mp3` replaces its placeholder just by being there.
  - Cats: the code-made meow, chirp and purr from the samples page (part C says so). Each recording swaps in by file name when it lands.
  - Real effects (page turn, sizzle, fire, mower, vacuum, blender): use the closest code-made sound until the CC0 files arrive. Don't go find recordings yourself; the Designer picks them.
- `assets/sound/sources.md` lists every file that exists, and says "placeholder, code" for the rest. The part G file check passes on placeholders.
- iPhone rules from part A: sound starts on the first tap (gift or title), the audio session is set to `ambient` on purpose where the browser offers it, it goes quiet on silent, fades on leaving, and never shows an error when sound is blocked or a file is missing.
- Settings: BIGGER TEXT becomes SETTINGS with MUSIC, SOUNDS and BIGGER TEXT (part F). The title gets the small speaker button. Save in `ss.sound`; an old save with no `ss.sound` reads as Music 6, Sounds 7. Add the one line to the Guide's Getting around page.
- Tick the bible's **Sound** To do line when parts A to G are in, with a `Done` line saying the songs and cat sounds are placeholders. Leave **Suno songs** and **Cat recordings** unticked: they're Keegan's.

## Job 2: People group, ready to switch on (spec 012, part G)

All the missing wardrobe is now drawn: PR #458 (kid and teen basics) and PR #462 (the 24 missing pieces, light cuffed jeans on Keegan, and empty back pictures for Keegan's beard) are merged. Close the last gaps so the people coverage check can pass.

- **Glasses (clear, tortoiseshell), sunglasses, gold hoops and the gold claw clip stay code.** They have no pictures and won't get any (too small for PixelLab). Draw them in code over the picture stack, in spec 012 part D's Extras step (12), at the head's points. The coverage check treats them as code extras, not missing layers.
- **A beard with an empty back view counts as covered.** Keegan's beard now has back pictures with nothing drawn in them on purpose (you don't see a beard from behind). Don't fail it as "a layer with nothing drawn" for the back view.
- **Prints and tattoos go in the overlay** (spec 012 part D, step 13). Prints are already in `SS.artPersonOverlay`. Keep Keegan's tattoos as part of his body picture. Creator tattoos keep drawing in code for made people.
- Hold the switch-on itself until Job 3's head pictures are on `main` (see below). Get the coverage check passing so that when the heads land, turning people on is one step. If anything else still blocks coverage, list each missing id in the changelog so it can go back to the art threads.

## Job 3: Faces for Sarah and Keegan, ON HOLD

Don't tune the code face (`SS.codeFace`) on Sarah's or Keegan's picture heads. Keegan saw it in the game on Dec 7 and said it's all wrong. What's settled:

- Sarah and Keegan are switching to **picture heads with the face drawn in**, delivered by the people art thread. Sarah's is approved; Keegan's head is being redrawn in PixelLab to match his game body.
- When the delivery PR merges, it will carry a note on exactly how to use them (expect: the code face is skipped for these two heads, and blinking stays code). Build that then, not before.
- Until then, leave the code face as it is, and don't switch people on with it.

## Job 4: Check the three open art PRs

Only for the ones merged on `main`:

- **#465, Keegan never wears Sarah's dresses and feminine pieces.** Keegan's call, Dec 7: Keegan is never shown in dresses, skirts, bras or bralettes, heels, leggings, crop tops, halters or blouses, anywhere (game, sheets, checks, contact sheet). The PR adds `SS.herOnly` in `style.js` and removes his pictures of those pieces. Confirm it's on Dev, that an old save with Keegan in a dress loads him in his own clothes, and that no check, contact sheet or test outfit puts one of those pieces on him. Fix any that do.
- **#464, Sarah's copper hair.** Her hair in pictures uses the copper PixelLab drew (`#a3441f`, highlight `#d96a32`), not the code ginger middle that read blonde. Confirm it on the Style screen and the map.
- **#461, Tym's visitor art.** Layers for a visitor on the slim man body (`dark-wavy-swept` hair, `green-swirl-kimono`, `black-slim-jeans`, `black-canvas-sneakers`, `black-tee` on `slim-m`). Make sure they load and stack, then use them in Job 5. The cloth ids aren't wardrobe pieces; leave them out of the wardrobe.

## Job 5: A real friend's story (bible To do, spec 008 part D)

Build the To do line "A real friend's story (Keegan, Dec 6)": a real person's private row can carry a four-visit story, and the last visit is a bigger room gig at their place across town that ends with their set. The first set is the **Curiosity cabinet** (spec 008 part D table). Put a placeholder friend with a dummy story in `private.example.js`. The real friend's name and story stay private and go in at the final build. Use #461's layers for the placeholder friend's figure if #461 is merged; otherwise use code art. Never put the real friend's name in the repo, a commit or the changelog.

## Job 6: Action poses in pictures (Keegan's pick, Dec 6: "B with recolor")

The 15 pose pictures from PR #448 are on `main` (`assets/pixellab/people/pose-*`, map size, Sarah and Keegan). Keegan picked whole-figure pose pictures, recolored from the outfit. That differs from spec 012 part D's "limbs over the standing layers", so log it under Changes from the spec.

- Draw the pose picture in place of the standing figure, then recolor by its part map: top (red), sleeves (green), bottoms (blue), shoes (yellow), skin (magenta), hair (cyan). Sleeves take the top's sleeve color, or skin for bare arms. Hair takes the hair shade. Outlines and props stay fixed. The hug and kiss pair has `sarah-top`, `keegan-top`, `sarah-bottoms` and `keegan-bottoms` parts.
- A dress or skirt shows as top plus bottoms in the dress color. A hat or a different hairstyle may be drawn over the head from the hair layer.
- Each pose's recipe (`pose-*.recipe.md`) has the anchor (bottom center, feet on the last row) and views.
- Part G still holds: a pose uses its picture only when that person is in picture art. People stay off until Jobs 2 and 3 are done, so check poses with `?art=all` and say what you saw.

## Already done (no work)

- The seven real things (gothic mirror, egg chair, fairy stump, ring lamp, pet stairs, garden goose, crochet bouquet) are in the catalog (Dec 6), and `art-pending.json` is empty. The ring lamp's picture is in the art list now and the glow effect is built (Dec 6), so if the ring lamp still draws in code, switch it on with the other lamps (`fx` point at its bulb) and run the art checks.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, at 430 × 932, 375 × 667 and 320 × 480.
- A dated `changelog.md` entry per job: what was built, what's left, and any changes from the spec.
- Tick each To do line you finish, with one indented `Done <date>:` line. Leave the PixelLab redo line open.
- Tell Keegan in plain words what to try on the phone: sound on and off with silent mode, the SETTINGS card, the title speaker button, and anything that switched on.
- If a spec, the bible and the art disagree, or something's unclear, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason. Never change a bible or spec beyond the ticks.
