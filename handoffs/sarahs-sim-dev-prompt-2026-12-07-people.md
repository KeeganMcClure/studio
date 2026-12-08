# Sarah's Sim: Developer prompt, Dec 7, 2026 (evening): people switch on

Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Work through the jobs below **in order**: they are ranked by what Sarah sees on Dec 25. One PR per job; merge each once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release.

**Dates** (bible, To do, Keegan Dec 7): last features and switch-ons **Dec 19**, full real-phone test Dec 20 to 22. If you run out of road, stop at the end of a job, say which jobs are left, and leave the rest for January. Jobs 1 to 4 matter most.

**Before you start**
- Pull `main`. Read `studio-bible/` (studio, art-style, controls, saves), `games/sarahs-sim/bible.md` (To do, Art made with PixelLab, Outfits, Creator, Homes and people), the top of `changelog.md` (all Dec 7 entries), `specs/012-pixellab-art-pipeline.md` and `games/sarahs-sim/src/CLAUDE.md`.
- Read the "For the Developer" section of each of these merged PRs: **#471, #472, #478, #479, #480, #482, #483**. This prompt summarizes them; the PR text has the detail.
- Reference files for this prompt are in the repo: `handoffs/sarahs-sim-dev-kit/` and `games/sarahs-sim/mockups/style-cards-picture-options-v1.png`.
- **Not in this prompt:** the together moments. They have their own private prompt (Keegan's Drive kit). Don't touch that work here.
- **Art file rule (PR #475):** every PixelLab picture is a palette PNG. Any picture you write or re-save (cropped, fitted, renamed) stays a palette PNG with no pixel changes.

## Job 1: Picture heads, then switch the people on (spec 012 part G)

The Dec 7 prompt held this until Sarah's and Keegan's picture heads landed. They did (PR #471), so this is the big one.

1. **Drawn faces.** A head whose `art.json` entry has `"face": "drawn"` (today `sarah-head`, `keegan-head`, and #482's `head-big-grin-beard`, `head-wide-grin-beard`, `head-easy-smile-beard`) skips the code face: no eyes, brows, nose or mouth. **Blinks stay code**, drawn over the drawn eyes. This holds on the Style screen, the map and the pose pictures (the pose pictures have their own drawn faces since #473, so turn off the map face you added on them in the pose check fixes).
2. **Sarah's day hair:** her default outfit's hair goes from `pinned` to `sarah-curls` (#471), in new games and in the reset outfit. Old saves keep whatever hair she has. Add `sarah-curls` to her hair list so she can pick it. Keep `pinned` too.
3. **Keegan's colors: no change.** #471 suggested warmer skin and hair for Keegan. Keegan decided (Dec 7) to keep his current skin, hair and beard colors. Don't change his swatches.
4. **Skirt poses (#478):** when Sarah wears anything in the dress slot, or a skirt in the bottoms slot, her pose draws from `pose-<id>.sarah-skirt.map.<view>.png`. A dress colors the top and the skirt in the dress color. A skirt colors the skirt, and her top colors the top. The hug and kiss pair has no skirt version; it keeps trousers.
5. **Screens that skip the picture figure.** Three screens call the code figure directly, so they'd stay code after the switch-on:
   - `cooking.js` (about line 116): Keegan is his map figure drawn 3×. Use his Style picture figure (88 × 168) at 1:1 instead, standing at the counter's right with the same bob. The code knife stays.
   - `street.js` (about lines 290 and 424): Sarah walking and on her own lot.
   - `visitors.js` (about line 249): Sarah on the visitor chat screen.
   
   Each goes through the same picture-or-code switch the home uses (`SS.artMapPerson` or the Style figure), so it's code when people are code and pictures when they're pictures. Grep for any other direct `drawSarahSprite` / `drawKeeganSprite` calls and do the same.
6. **Switch on** Sarah and Keegan (map, Style, walks and poses) once the people coverage check passes. Made people, neighbors and real people stay code until Job 5 or January. Check that a code person standing next to a picture person looks all right (each keeps its own size, spec 012 part F).
7. **Checks:** both art modes at 430 × 932, 375 × 667 and 320 × 480. Screenshots of Sarah and Keegan in 10 outfits (include a dress, a skirt, a coat, a hat and the plaid pajamas), standing, walking and in every pose, plus the cooking, street and visitor screens. Say in the changelog what you saw.

## Job 2: Memory on the iPhone (before the phone test)

Turning people on adds hundreds of pictures. Today boot decodes every switched-on picture up front, and the `StudioArt.paint` cache (engine/art.js, recolored canvases per combination) never lets go. On an iPhone, Safari kills a page that holds too much canvas memory, and that would look like the game crashing on Christmas morning.

- **Load lazily:** decode a picture the first time it's drawn, not at boot. While it loads, draw the code version that frame (no blank pieces, no flashing). Keep boot to what the title and the first room need.
- **Cap the paint cache:** least recently used, with a limit by total pixels (start around 64 megapixels and tune). Same for any other unbounded canvas cache you find (`StudioRig.tinted`, `SS.pieceSprite`). Put the cache in `engine/`, since other games will use it.
- **Loading screen:** if boot still takes more than about a second, show a small cozy loading line over the title sky (no spinner), and the gift opening never waits on art.
- **Check:** add a check that walks through every room, the Style screen, the catalog, cooking and the street in picture mode, and fails if the cache passes its limit. Report boot time and peak cache size in the changelog.

## Job 3: Christmas-morning furniture and cooking (PR #480)

- **State rules in `SS.ART_STATE`:**
  - `gift`: `gift<N>` or `open<N>` from `M.inst.gift` and whether it's opened.
  - `meal` (the plated meal): eaten 0, 1, 2 → `full`, `half`, `crumbs`. Add a code sparkle for its twinkle.
  - `easel`: from `work`, `craftPic` and `canvasBack`. The studio easel: `work`, with no work meaning `work3`.
  - `fridge`: `open`. Hide `prop-fridge-notes` while it's open, as the code does.
  - `bowl`: from `level`, else `SS.G.catFull`. `litter`: from `clumps`, else `SS.G.litterLow` (3).
  - Bookshelf: its books are `prop-shelf-books`. Draw the "book out while she reads" gap in code over it at the code's spot, with a state rule for `out`.
- **Desk:** the laptop is a prop now, so the typing screen needs a code effect over it.
- **Cooking ingredients:** rename the INGR picture keys Broth → `chicken-broth` and Milk → `milk-carton`. Every cooking ingredient now has a picture, so switch cooking on if its coverage passes.
- **Switch on:** the props (42 pictures, 51 pieces with `at` points), `christmas-gift`, `plated-meal`, the four winter Ours crafts (`felt-ornaments`, `paper-star-lantern`, `snowflake-garland`, `pinecone-wreath`), the refitted wool rug, framed print, herb pots and cat bed, and every piece whose coverage now passes.
- **Changelog fix:** the old "send-back" line in the changelog came before the #424 redraws. The dining chair, vanity sink, toilet, curtains and piano facing were already fixed Dec 6. Correct that line.
- Known, no fix needed: the sofas' dots pattern doesn't show at turns 1 and 2 because the seat is hidden behind the backrest.

## Job 4: The cats (PR #479)

- Louie and Ralph walk and curl lower now. Re-check their anchors on every floor and piece they sit on.
- **Second party-hat color:** `SS.artCatKey` only picks `<who>-party-<pose>` when the hat matches `PARTY[who]`. When the hat color isn't the cat's own, look for `<who>-party-<color>-<pose>` (`louie-party-green-*`, `ralph-party-pink-*`).
- Still code by design: hats on the curl, and Ralph with a hat and his bowtie together.
- Switch the cats on if their coverage check passes; if it doesn't, list each missing id in the changelog.

## Job 5: Pictures that exist but can't show (0 generations)

All drawn and approved, stuck on a name or a missing game entry:

- **Stairs:** the step-top texture is delivered as `stair-treads`, which `SS.artStairs` never asks for, so all 4 stair kinds stay code. Wire it in.
- **Plant stages:** the garden plants' seed, sprout and growing pictures are delivered under shared names the game doesn't look up. Map them.
- **The street** (5 houses, trees, lamp, bench, lot fences): their part maps use black without naming it `fixed`. Treat it as fixed.
- **13 clothes** (caps, leopard sweater, turtleneck, puffer, cardigans, camp shirts, shorts, heels): their part names don't match `style.js` (for example `knit` where the game says `body` and `sleeves`). Map them in code or fix the art list; don't touch pixels.
- **27 new pieces with no game entry:** both pajama sets (`christmas-pajama-top` / `-pants` and the other), `black-polo`, `light-blue-button-shirt`, `black-zip-jacket`, `striped-top-cardigan`, `green-swirl-kimono`, `black-slim-jeans`, `black-canvas-sneakers`, the 12 kid clothes, 4 hairstyles and the street sign. Add wardrobe entries (slot, swatches matching their parts, kid pieces on kid bodies only) so they can be worn and placed. Leave them out of Sarah's and Keegan's wardrobes unless the bible's Clothing list has them; they're for made people and real people. This also fixes the pose check's vanishing coats and white pajamas, and Keegan's map figure falling back to code in `black-canvas-sneakers` / `black-zip-jacket`.
- **Sideburns at map size:** the front map picture is empty. Count it as covered like the beard's empty back, or fall back to code for that one view.
- **Oak and walnut floors:** borrow the planks picture in their own colors, like the six papers borrow the rose paper.
- Run the art check and list anything still stuck.

## Job 6: Real people and their drawn faces (PRs #482, #483)

This is what lets Keegan's real friends and family show as picture people.

1. **A `face` kind in the art list.** A face layer draws over the head named in its `fits` field, in the `face` slot (already in pixart's ORDER), **instead of** the code face. Blinks stay code. Its part map: red = skin (tints with the head), black = fixed. Style size has front and side; at map size keep the code face (the drawn features vanish when shrunk). Then move the 13 `face-*` entries from `art-pending.json` to `art.json`, and make the art check know the kind.
2. **Bearded heads:** the three `head-*-beard` heads have a `beard` part (green). Tint it with the hair or beard color.
3. **`man-body-sleeves`** (#483): a body like `man-body` with arm tattoo sleeves. A person can use it in place of `man-body`.
4. **Hair over the brow:** `twists` and `sarah-curls` cover the eyes on `head-wide-w`. Clip hair at the brow line per head shape, or don't offer those combos.
5. **Real people's rows can point at pictures.** Today a real person in the private data has a `look` in the Creator's shape and draws in code. Add an optional `art` block to a row: `body`, `head`, `face`, `hair` (with `tint` and `hi`), `beard`, the clothes (wardrobe ids with swatches or colors) and code `extras` (glasses and so on). When every layer has a picture, they draw as picture people; otherwise their code look plays. Add one example row to `private.example.js` using generic ids (for example `head-round-w` + `face-bright-smile` + a hairstyle + clothes), and a check that it draws in pictures.
   - Hair tint example to support: `auburn-pixie` tinted `#4a3a30` with grey highlights.
   - Kids: the two kid faces (`face-kid-boy`, `face-kid-girl`) go on the kid heads and kid bodies. There are no kid hairstyles yet, so a kid's hair stays code (or a short code cap of hair) for now. Say what you chose.
   - Which real person gets which ids is private and goes in at the final private build. **Never put a real name in the repo, a commit or the changelog.**

## Job 7: The Creator gets the picture parts (PRs #472, #482, and the clothes-fit note)

Made people stay code until this is done, so it comes after the people Sarah knows.

1. **Head shapes:** the Creator picks `head-<shape>-<w|m>` for adults (square, round, heart, long, diamond, wide, soft; oval stays `sarah-head` / `keegan-head`) and `head-<shape>-<teen-w|teen-m|kid-g|kid-b>` for young people.
2. **Beards:** `beard-<kind>` on the oval man head, `beard-<kind>-<shape>` on the others (`short`, `full`, `sideburns`). Their back pictures are empty on purpose.
3. **Faces:** offer the `face-*` layers as Creator face options, filtered by their `creator` field (shape, gender, age), next to the code faces.
4. **Clothes on the six adult Creator bodies, fitted in code at load** (Keegan's pick, Dec 7, instead of about 3,000 more pictures). The full method is in `handoffs/sarahs-sim-dev-kit/README.md` with the Python reference (`clothes-fit-warp.py`, `clothes-fit-test.py`; port to JS). In short: landmarks per body and view (neck, waist, crotch, feet), a row map through them, a column stretch matching the body's silhouette edges, rules per slot (shoes keep their shape, coats warp and tidy, bottoms grow out to the legs), part maps through the same warp (nearest pixel), and a cache per piece, body and view. Pieces in `SS.herOnly` never go on men's bodies. Kid and teen bodies wear their own `kid-*` pieces and skip this.
5. Then the switch-on rule counts fitted clothes as "has a picture" for the Creator bodies, and made people can switch on when their coverage passes.
6. **Check:** a sheet of every adult Creator body in five outfits (jeans and tee; chinos, tee and a cardigan; leggings and a puffer; heels and a sundress on women; the Christmas pajamas), front and side, saved for Keegan to look at. Fitting must stay inside Job 2's memory limit.

## Job 8: Style picker cards and small fixes

1. **Style cards, option B** (Keegan's pick, Dec 7; mock `games/sarahs-sim/mockups/style-cards-picture-options-v1.png`, the top rows): when people are in pictures, each clothing card's icon is the piece's own front Style picture (`<piece>.<who>.style.front`), cropped to its drawn pixels, shrunk to fit the 26 × 22 icon spot keeping its shape (nearest pixel), recolored with the card's colors, and cached. No new pictures. The drag ghost uses the same icon. When people are code, the code icon stays. Spec 012's "What uses it" table now has a row for this.
2. **Tap padding:** every small button and card row gets at least a 32 × 32 px tap area at the game's scale on 430 × 932, even if it draws smaller.
3. **Color dots** on catalog cards show the picture's real colors, not the code ramp's, for pieces in picture art.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, at 430 × 932, 375 × 667 and 320 × 480. Then `node tools/check.js --private` on the private build.
- A dated `changelog.md` entry per job: what was built, what's left, and any changes from the spec.
- Don't tick the **PixelLab redo** To do line (it stays open until every batch is in). Tick only a To do line you finish completely, with one indented `Done <date>:` line.
- Tell Keegan in plain words what to try on the phone: Sarah and Keegan as pictures everywhere (home, Style, poses, cooking, street, visitors), Christmas-morning gifts and the plated meal, the cats in party hats, the stairs, and whether the game ever reloads or stutters after a long play.
- If a spec, the bible and the art disagree, or something's unclear, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason. Never change a bible or spec beyond the ticks.
