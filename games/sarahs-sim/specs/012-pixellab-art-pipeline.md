# Spec 012: Switching the game to PixelLab art

Status: for the Developer · Written 2026-12-06 by the Game Designer · Game: Sarah's Sim · To do: PixelLab redo

## In plain words

Today the game draws every picture in code. The art threads are now making the art in PixelLab instead. This spec says how the game switches to those pictures **without losing a single thing it does today**, because customizing is the point of the game (Keegan, Dec 6).

The short version:

- **Finished pictures live in the repo** as PNG files, each with a **part map** (a flat-color picture that says which pixel is fabric, wood, skin, hair and so on) and a **recipe**. One list file, the **art list**, names every finished picture and how to place it.
- **The build packs them into the one game file**, so the game still works offline.
- **The game colors them itself.** Swatches, paint mode, patterns, skin tones, hair shades and clothing colors all work by recoloring the parts of a picture, using the part map. One picture covers every color.
- **People are stacked layers** (body, head, hair, clothes), so any outfit still goes on anyone.
- **Two views are drawn, the other two are mirror flips**, the same way the game turns things today.
- **Anything without a finished picture keeps its code drawing.** The game is whole at every step and can ship with any batch not done yet.
- **A check proves every feature still works**, on every picture, before each batch goes to Dev.

The Developer never generates art. The art threads make the pictures and deliver them in the format below; the Developer builds the pipeline and swaps pictures in as they arrive.

## Bible sections this spec relies on

The bible wins over this spec (`studio-bible/studio.md`, Specs).

| Source | Section | What it sets |
| --- | --- | --- |
| `games/sarahs-sim/bible.md` | Art → Art made with PixelLab | PNGs in `assets/` with a recipe; code still draws UI, text, light and effects; part maps keep paint and patterns; people are layers; words on clothes lettered in code; **swap, don't break** |
| `games/sarahs-sim/bible.md` | Art → Art made with PixelLab → People sizes (studio PR #414) | Style and Creator people about 145 px tall on an 88 × 168 canvas; map people at 20 × 40 (Keegan 22 × 44) |
| `games/sarahs-sim/bible.md` | Art (View, light from the upper left); Palette | The isometric 22 × 11 grid and the light direction stay |
| `games/sarahs-sim/bible.md` | Decorating; Decorating → Furniture art | Swatches, Paint mode with 24 colors, patterns, texture under any color, props both ways, pieces that move, turning 4 ways, stacking |
| `games/sarahs-sim/bible.md` | Outfits; Creator | Layers, recolor, patterns, prints, the 16 skin tones, hair shades with highlights, sliders, extras |
| `games/sarahs-sim/bible.md` | Homes and people (People, Sitting, Action poses, The cats) | Sarah always ginger; Keegan's cap; sitting and pose rules; the cats' looks and Ralph's bowtie |
| `games/sarahs-sim/bible.md` | Building; Title and cover | Walls, papers, floors, doors, windows, stairs, turning the home; the title scene and seasons |
| `games/sarahs-sim/bible.md` | Saves | Old saves keep working |
| `games/sarahs-sim/bible.md` | To do → PixelLab redo | Batches swap in one by one, each approved by Keegan before it is built |
| `games/sarahs-sim/pixellab-art-plan.md` | All | The art list, the "generate once, color in code" approach, the feature check, the work order |
| `studio-bible/pc-games.md` | How PC art is made | Clean-up, recipes beside each PNG, image files allowed, the key stays secret |
| `studio-bible/launcher.md` | Each game is one page | One HTML file, offline |
| `studio-bible/saves.md` | All | Save version and test saves |
| `CLAUDE.md` (repo) | Every task | Anything two games could use goes in `engine/` |

## Part A: Where finished pictures live

All finished art goes under `games/sarahs-sim/assets/pixellab/`, one folder per kind:

| Folder | What |
| --- | --- |
| `furniture/` | Catalog pieces (every tab, holiday, ours and yard pieces), their props, lit pictures |
| `building/` | Wallpapers, floors, doors, windows, stairs, banister, yard ground, fences |
| `people/` | Bodies, heads, hair, beards, clothes, pose limbs, for the Style size and the map size |
| `cats/` | Louie and Ralph, each pose and view, and their accessories |
| `neighbors/` | Dot, Marco, Jules, Theo, Priya, Biscuit, and visitors' figures and face boxes |
| `plants/` | Garden plants by stage |
| `scenes/` | Title layers, the cover, the first-open gift, the street |
| `minigames/` | Cooking and chore minigame pieces: plated dishes, pan, cutting boards, ingredients, chore tools and bits |

### File names

`<id>.<view>.png` for the picture and `<id>.<view>.parts.png` for its part map, with `<id>` the game's own id (catalog id, clothing id, hairstyle id, paper name and so on), so a picture always matches the thing it draws.

- Views: `front` and `back` for things that turn (turn 0 and turn 2), plus `right` and `left` only for the few pieces that need all four; `side` for the Style view's side; `one` for flat or face-on things (rugs, wall art, small decor, textures).
- Size suffix for people: `<id>.style.<view>.png` and `<id>.map.<view>.png`.
- Clothes and anything else drawn to fit one body add the body: `<id>.<body>.style.<view>.png` and `<id>.<body>.map.<view>.png`, for example `straight-jeans.sarah.style.front.png`. The art list names the bodies each id has (`bodies`).
- Extra states: `<id>.<view>.lit.png` (TV on, fire lit, record spinning), `<id>.<view>.stage1.png` and so on (plants, paintings filling in).
- Every picture has a recipe beside it, `<id>.recipe.md`, one per id (bible, Art made with PixelLab; `studio-bible/pc-games.md`, Saved with its recipe). The art threads write these. The PixelLab key never appears in one.

### The art list

`assets/pixellab/art.json` names every finished picture. A picture that isn't in the list is never used, even if its file is there. One entry per id:

```json
"three-seat-sofa": {
  "kind": "piece",
  "views": ["front", "back"],
  "anchor": { "front": [12, 61], "back": [12, 61] },
  "parts": { "#ff0000": "fabric", "#00ff00": "cushion", "#0000ff": "wood", "#000000": "fixed" },
  "fx": { "front": [] },
  "approved": "2026-12-06"
}
```

- **kind:** `piece`, `prop`, `texture`, `door`, `window`, `stair`, `body`, `head`, `hair`, `cloth`, `pose`, `cat`, `cat-extra`, `figure` (a whole neighbor), `face-box`, `plant`, `scene`.
- **anchor:** per view, the pixel in the picture that lines up with the code drawing's origin (below). The game places the picture by its anchor, never by its corner.
- **parts:** each part-map color and the game part it stands for, using the **same part names the game already uses** (a catalog piece's `parts` list, the clothing slots' parts in `style.js`, `skin`, `hair`, `hi` for hair highlights). `fixed` means "keep as drawn": glass, leaves, books, metal, eyes of a cat, outlines.
- **approved:** the date Keegan approved it. Only approved entries are used (bible, To do, PixelLab redo: each batch approved before it's built).
- Kind-specific fields are listed in the parts below (`spots`, `seat`, `nap`, `hideHairAbove`, `face`, `print`, `fx`, `bodies`).

**Who writes what:** the art threads commit the PNGs, part maps, recipes and their art list entries in their own pull requests, each after Keegan approves the batch. The Developer builds only from what is on `main`. If an entry is missing a field the Developer needs (an anchor, a spot), the Developer measures it and adds it in the build PR, and notes it in the changelog.

### The part map

A part map is the same size as its picture. Each pixel is one flat color from this key, and the art list says what each color means for that picture:

| Key color | Use |
| --- | --- |
| `#ff0000`, `#00ff00`, `#0000ff`, `#ffff00`, `#ff00ff`, `#00ffff` | Parts 1 to 6, in any order; the art list names them |
| `#000000` | Fixed: draw exactly as in the picture |
| `#800000`, `#008000`, `#000080`, `#808000`, `#800080`, `#008080` | Clothes only: the outline of parts 1 to 6 (the same colors, half as bright). Shaded like its part, but left out of the part's average lightness. Not listed in `parts` (Keegan's call, Dec 24, 2026) |
| Transparent | Nothing there (must match the picture's transparent pixels) |

Six recolorable parts per picture is the most any piece uses today. Outline pixels are `#000000` (fixed), so outlines stay dark under every color. The exception is a clothes outline drawn with a color of its own (the leggings' was teal): it uses its part's half-bright color, so it turns into a dark shade of the color picked.

The furniture thread found it can make part maps almost for free by generating each part in its own color and splitting by hue (project files, `mockups/gift-life-sim/pixellab-furniture/philly-home-recolor-v1.md`). That's fine: how a part map is made is up to the art threads. What the game receives is always the format above.

## Part B: How pictures load

1. **The build packs them.** `tools/build.js` reads `art.json`, base64-encodes each listed PNG and its part map, and writes them into the bundle as one script ahead of the game's parts (for example `window.SS_ART = { list: {...}, png: { "three-seat-sofa.front": "data:image/png;base64,..." } }`). Unlisted or unapproved files are left out. The game stays one offline file (`studio-bible/launcher.md`). Packing small pictures into one sheet per folder is fine if it saves size; the art list stays the same.
2. **The build prints the art's size** next to the bundle size. If the whole file passes 10 MB, say so in the changelog and to Keegan, because it slows the first open on her phone.
3. **The game decodes them at boot,** before the title shows. The first-open gift and the title wait for decoding (it takes well under a second for a few MB). If a picture fails to decode, that id falls back to code (Part F), and the check flags it.
4. **Each picture is prepared once:** on first use, the game reads the part map into a small array (which part each pixel belongs to) and works out each part's average lightness in the picture. Recoloring after that is a quick loop over the pixels.

### Where the code goes

The loader, the part-map recolor, mirroring and the fallback test are not Sarah's Sim only: Rushlight's PC art uses PixelLab PNGs and palette swaps too (`studio-bible/pc-games.md`). Put them in **`engine/art.js`** (for example `StudioArt.load(pack)`, `StudioArt.has(id, view)`, `StudioArt.paint(id, view, colors, patterns)`, `StudioArt.draw(c, id, view, x, y, flip)`), and keep the game-specific parts (which game part each slot uses, the people stack, effects) in the game's own files. Load `engine/art.js` from `index.html` with the other engine parts.

## Part C: Recoloring

Every color choice the game has today keeps working, using the part map.

### The rule

For a pixel in a recolorable part:

- Take the part's chosen color (the swatch, the painted color, the skin tone, the hair shade, the clothing color, exactly as the game picks it today).
- Scale it by how light that pixel is compared with the part's average lightness in the picture. Darker pixels (folds, shading, grain, weave) come out darker; lighter ones come out lighter, blending toward the color's light tone and never past white.
- Keep the pixel's alpha.

This is the same idea as the furniture thread's recolor sheet, which Keegan has seen. It means the picture's texture shows under any color (bible, Furniture art: texture works under any color). Fixed pixels are copied as they are.

If a recolored part looks flat or muddy against the code's 3 to 4 tone ramps (`StudioIso.ramp`), snap each recolored pixel to the nearest tone of that ramp instead. Pick whichever looks closer to the approved art and say which in the changelog.

### What uses it

| Choice | How |
| --- | --- |
| **Swatches** (4 to 6 per piece) | Each part takes its color from the swatch, as `Model.ramp(part)` does today |
| **Paint mode** (24 colors per part), **My colors**, **Copy colors** | Same, from `inst.colors[part]` |
| **Patterns** (plain, stripes, plaid, floral, leopard, dots) | The pattern is drawn in the part's colors across the part's pixels, in picture space, then darkened by the same lightness rule, so folds still show through (bible, Furniture art: a pattern replaces the texture on its part). Patterns only go on parts the game allows today (fabric parts on furniture, the clothing parts that take them) |
| **Wallpaper and floor colors** (`paperCol`, `floorCol`) | Textures recolor the same way. Two-color papers (stripes, dots, gingham, floral) have two parts, so both colors stay paintable |
| **Skin tones** (16) | The body and head layers have a `skin` part, colored from `SS.SKINS` |
| **Hair shades** (16) and **highlights** | The hair layer has `hair` and `hi` parts; `hi` takes the highlight color, or the hair color when highlights are off. **Sarah's hair stays ginger**: the existing rule in code is untouched (bible, People) |
| **Clothing colors and swatches** | Each clothing picture's parts match the parts `style.js` colors today (body, sleeves, trim, and so on) |
| **Catalog cards, color dots, thumbnails, Storage, memory book, camera, favorites** | They already draw from the same piece and figure functions, so they show the new art in the right colors with no extra work |
| **Style picker cards** (Keegan's pick B, Dec 7, 2026; `mockups/style-cards-picture-options-v1.png`) | When people are in pictures, a clothing card's icon is the piece's own front Style picture (`<piece>.<who>.style.front`), cropped to its drawn pixels, shrunk to fit the 26 × 22 icon spot keeping its shape (nearest pixel), recolored with the card's colors and cached. No new pictures. When people are code, the code icon stays |

**Caching:** a recolored picture is made once per combination and kept. For pieces, keep using `SS.pieceSprite` and its key from `SS.spriteKey` (it already includes swatch, colors, patterns, props, turn, lit and animation state), so nothing is recolored every frame.

## Part D: Layers and draw order

### Furniture

A piece is drawn as: its picture (recolored) → its props (if the Props switch is on) → its code effects. Soft shadows under pieces stay code.

- **Props:** pictures must be **empty** (no mugs, pillows, books, throws baked in), so Props off still hides them (bible, Furniture art: props both ways). Props are their own `prop` pictures, placed at the piece's prop points from the art list. A piece whose picture still has props baked in is **not converted** until an empty version arrives (it stays code).
- **Stacking spots, seats, nap spots:** footprints never change, so saved homes load as they are (bible, Saves). Spots, seat heights and cat nap spots are re-measured on the new picture and written into the art list (`spots`, `seat`, `nap`) only where the code values no longer line up. The glowing green stack spot still shows where a piece will stack.
- **Moving pieces** (bible, Furniture art: some pieces move): glow, flicker, sway, steam, spin and twinkle stay code effects drawn over the picture, at points from the art list `fx` (for example a lamp's bulb, a mug's rim, the TV's screen box). Today these are drawn inside each piece's code; move each one into a small overlay so it can run over a picture. TV on, fire lit and the record player use their `lit` picture plus the effect. The clock still shows the real time.
- **Pieces that change:** plates emptying, the cats' bowl filling, the litter clumps, the easel filling in 3 stages, the shelf's book gap: each state is a `stageN` picture or a small code overlay, whichever the art thread delivers. Until those exist, that piece stays code.
- **Light:** day and night tint, lamp glow and lit windows stay code light over the art, as today.

### People

People stack these layers, back to front, for every view. This is the order `style.js` and `sprites.js` draw in today; if the code turns out to differ anywhere, keep the code's order and note it in the changelog.

1. Hair that falls behind the body (long styles, seen from the front)
2. Body: bare skin all over (the `skin` part), so crop tops, bikini tops and shoulderless dresses show skin where they should (Keegan, Dec 6). Keegan's real tattoos are part of his body picture, as fixed pixels
3. Underlayer: the plain grey underlayer is its own layer, drawn only where the game draws it today (nothing on top, nothing on the bottom, as in Style), never baked into the body
4. Shoes
5. Bottoms
6. Top, or a dress instead of top and bottoms
7. Coat over the top
8. Head (blank face, skin part)
9. Code face: eyes, nose, lips, brows, freckles, blush, makeup, dimples, lines, birthmarks, blinks and grins, at the face points from the art list (`face`: eye line, nose, mouth per view). All the Creator sliders keep working because these stay code (bible, Creator)
10. Hair, then beard
11. Hat. A hat hides the hair above its brim (`hideHairAbove` in the art list, per view). Keegan's cap on or off works this way
12. Extras: glasses, hoops, nose stud, piercings
13. Code overlays: Creator tattoos (any design, spot and color), tee prints (lettered in the game's own letters inside the `print` box per view; ORANGE ROCKS and AND SO DO I), the phone glow

- **Two sizes:** the Style and Creator views use the `style` pictures (88 × 168 canvas, about 145 px tall; bible, People sizes). The map uses the `map` pictures (20 × 40, Keegan 22 × 44). Map pictures are never made by shrinking Style pictures in the game.
- **Builds and ages:** Sarah's and Keegan's bodies come first. Clothes are drawn per body (`bodies` in the art list), and the game uses the picture for the body being dressed; other builds borrow the nearest body until their own arrives (art plan, Feature check). The height and build sliders keep using today's pixel stretch code in `style.js`, run on the stacked picture.
- **Poses:** sitting, sleeping and action poses use `pose` pictures (limbs over the standing layers) on the two main bodies. The code colors the limbs from the outfit exactly as today: sleeves from the top, legs from the bottoms, a skirt over the knees, shoes on the feet (bible, Action poses: clothes follow the parts). Never taller than standing.
- **Neighbors and visitors** are whole `figure` pictures (their looks never change), with a walk, plus a small `face-box` picture for chat.

### Cats

Each pose (sit, loaf, curl, walk steps, and the moves the cats thread makes) is a `cat` picture, front and side. Ralph's bowtie and the party hats are `cat-extra` layers placed at the neck and head points from the art list. Blinks and slow blinks stay code, at eye points from the art list. Purr lines, hearts and bubbles stay code.

### Building, yard and scenes

- **Wallpapers** are seamless strips 46 px tall that repeat every 11 px (or a multiple of 11) along a wall. The game slants them onto each wall the way it slants Nina's paper today (`SS.paperTexture`), and crops them for cut away and walls down. Wall tops, corners and trim stay code.
- **Floors and yard ground** are seamless square textures the game lays on the 22 × 11 tiles, recolored like papers.
- **Doors and windows** are one picture each, mirrored for the other wall direction; window glow stays code. Anything too small for PixelLab (art plan, Tiny pieces) simply has no picture and stays code.
- **Stairs** are drawn from 2 views and mirrored, except the L-turn and spiral, which need all 4. The banister is a repeating picture. Dimming the floor below stays code.
- **Fences** are a straight piece and a post that the code joins up, as today.
- **Plants** have a picture per stage; thirsty droop, sway and snow stay code.
- **Title:** the house, neighbors, chimney, street and sidewalk are `scene` layers. The night sky, stars, moon, snow, rain, falling leaves, fireflies, chimney smoke, glowing windows and Christmas lights stay code over them (bible, Title and cover). The first-open gift and the cover follow when the walls and yard thread delivers them.

## Part E: Mirroring and turns

- **Things that turn** (furniture, people, cats, stairs, doors, windows): `front` is turn 0 and `back` is turn 2. Turn 1 is `front` flipped left to right and turn 3 is `back` flipped (art plan, rule 3). The anchor flips with the picture. Spots, seats and nap spots are in tile space, so the game's own turn math already handles them.
- **Pieces that need all four** (lopsided ones: the corner counter, breakfast nook, kitchenette, bunk bed, daybeds, the L-turn and spiral stairs): their art list entry lists four views and no flip is used.
- **People and cats on the map:** front and back pictures, flipped for the other two directions, exactly as the code flips today (`o.flip`).
- **The Style view's 4 faces:** front (0), side (1), back (2), and the side flipped (3), as `style.js` does today.
- **Turning the home** works as today: walls and pieces pick their view from the turned direction.
- **Light after a flip:** a flipped picture has its light on the wrong side (light should come from the upper left; bible, Art). Use flips as the art plan says. If Keegan sees a piece that looks wrong flipped, the fix is an extra drawn view from the art thread, not a code change.

## Part F: Sizes and scale

- **Draw at 1:1.** Pictures are made at the game's own size and drawn pixel for pixel, never scaled up or down in the game, so pixels stay crisp. The only exceptions are the places that already shrink a drawing today (catalog thumbnails, the favorites card, the memory book), which keep doing so. At 2× and 3× zoom, spec 015 (Sharp at zoom) is the other exception: people shrink from their Style stack, poses and cats use their `.zoom.` pictures, and other pictures go through a smoothing filter.
- **Pieces fit their footprint.** A piece's picture must sit on its tiles at the code's height (`h`), lined up by its anchor. The check fails a picture that is more than 10% wider or taller than the code drawing's bounds at the same turn: that's a picture to send back to the art thread, not one to squeeze.
- **The Style figure grows** from 52 × 124 to 88 × 168 (bible, People sizes). Change `SS.FIG_SIZE` and `FIG_W` / `FIG_H` in `style.js` to come from the figure being drawn, and make every user of the big figure read `SS.FIG_SIZE` instead of the old numbers (the Creator, the favorites card's half-size head-to-knee crop, the camera, the memory book). The figure still stands on the mirror's floor line, and the mirror, name and buttons must still fit at 430 × 932, 375 × 667 and 320 × 480. If the code figure and a PixelLab figure would show side by side (for example a made person still in code art next to Sarah), each keeps its own size.
- **Map people** keep 20 × 40 (Keegan 22 × 44) and stand on the same foot point.

## Part G: Code art stays until a picture is ready

The bible's **swap, don't break** rule: the game is whole and shippable at every step.

- **One test everywhere:** before drawing anything, the game asks `StudioArt.has(id, view)`. Yes: draw the picture. No: draw it in code exactly as today.
- **A thing converts whole or not at all.** A piece uses its pictures only when every view and state it needs is in the art list (front and back, any `lit` or `stage` pictures, an empty version without props). Otherwise all its turns stay code, so a piece never shows PixelLab on one side and code on the other.
- **People:** a person draws in PixelLab art only when their body, head and every layer they are wearing right now (hair, each clothing piece, hat, extras) have pictures for their body at that size. Otherwise their whole figure draws in code for that moment. So Sarah in her pajamas may be in PixelLab art while Sarah in a coat with no picture yet is in code. Never mix a code layer onto a PixelLab body.
- **Poses:** a pose uses its pose picture only when the person is in PixelLab art and that pose's picture exists; otherwise it uses today's code pose.
- **Keep every code drawing.** Don't delete code art when a picture arrives. It is the fallback, and the check compares against it. Removing old code art is a separate tidy-up after the whole redo, if Keegan asks.
- **An art switch for testing:** `?art=code` in the address forces all code art, and `?art=pixellab` (the default) uses pictures where they exist. The Start menu gets no new row for this; it is for the Developer and the checks only.

## Part H: Proving nothing was lost

### Added to `npm run check`

The checks already run the game at three screen sizes with random presses and a save reload. Add these, and run the existing checks **twice**, once with `?art=code` and once with `?art=pixellab`:

1. **The art list:** every listed file exists; each part map matches its picture's size and transparency; every part-map color is in the key and named in `parts`; each part name is one the game uses for that id; each id exists in the game (catalog, clothing, hair, papers...); every turning piece has 2 or 4 views; anchors are set; each id has a recipe; nothing is listed without `approved`.
2. **Recolor works:** for every converted piece, draw it with each swatch, with two paint colors per part and with each pattern on each part that takes one, at all 4 turns, props on and off. Fail if a recolorable part doesn't change color, if a fixed part does, or if the picture spills outside the code bounds by more than 10%.
3. **People work:** for every converted layer, stack it on each body it lists in `bodies`, in every view, at both sizes, with 3 skin tones, 3 hair shades with highlights on and off, a hat, and a patterned top with a print. Fail on a missing view or a layer with nothing drawn.
4. **Fallback works:** remove one picture from the list in a test run and check that thing draws in code with no error.
5. **Old saves:** load every save in `test-saves/` in both art modes. Every saved piece is still there, in the same place, turn and colors.
6. **Size:** print the bundle size and the art's share.

### Playtest before each batch goes to Dev

Play the changed part start to finish on the phone size (430 × 932), in Sandbox and Life, and tick each that applies to the batch:

- Place, move, turn (4 ways), stack on it, sit on it, let a cat nap on it, put it away, Another one, Move a group, Clear room and Undo.
- Each swatch, Paint each part, a pattern, My colors, Copy colors.
- Props on and off. Moving pieces still move. Night with lamps on.
- Turn the home 4 ways with walls up, cut away and down. Change papers, floors and their colors on a wall that runs both ways.
- Style: dress Sarah and Keegan in every converted piece, spin all 4 faces, recolor, pattern, a tee print, Keegan's cap on and off, glasses on and off, a favorite, a camera picture.
- Creator: a new person with each converted part; sliders still slide; Random and Undo.
- Life: walk all 4 ways, sit (front, behind, low), sleep, every action pose with a converted outfit, the cats' poses, a party with neighbors.
- Catalog cards, Storage, memory book pages and the Guide's live pictures show the new art.
- Compare with `?art=code`: nothing that was there before is missing.

## Build order

The Developer can start Part A to C and G before most art exists, because the fallback keeps the game whole.

1. **The pipeline with no art:** `engine/art.js`, the art list, the build packing, the art switch, the fallback test in every drawing path, and the new checks. With an empty art list the game must look and play exactly as today. Deploy to Dev.
2. **Furniture,** starting with the Philly home pieces (art plan, work order step 1), as the furniture thread commits them: recolor, patterns, props, effects, turns, spots. The first-open gift and Christmas pieces follow in step 4 of the work order.
3. **Walls, floors, doors and windows** as the walls and yard thread commits them.
4. **Sarah and Keegan:** bodies, heads, hair, their starting outfits, map walk; the bigger Style figure.
5. **Louie and Ralph.**
6. **Poses,** then the rest of the catalog, clothes, yard, plants, street, neighbors, title seasons, in the art plan's work order as each batch lands.

Each step is its own build, deployed to Dev with a changelog entry. Keegan approves each batch's art before it's built (bible, To do). The PixelLab redo To do item stays unticked until every batch is in; each changelog entry says which batch landed and what's still code.

**Done when:** every approved picture on `main` draws in the game; every swatch, paint color, pattern, skin tone, hair shade, turn, layer, pose and prop still works on it; anything without a picture draws in code; old saves load; `npm run check` passes in both art modes at 430 × 932, 375 × 667 and 320 × 480.

## Claude defaults to confirm

- The art goes in `engine/art.js` so Rushlight can share it (repo rule: anything two games could use goes in `engine/`).
- A person whose outfit has any piece without a picture draws whole in code, rather than mixing styles on one body.
- Flipped views keep the flipped light; the fix for a piece that looks wrong is an extra drawn view.
- The bigger Style figure (88 × 168) depends on studio PR #414 being merged; until then, build the people step with `SS.FIG_SIZE` read from the figure, so either size works.
- 10 MB is the point to tell Keegan about the file size.
- Recolor uses the lightness rule; snapping to the code's tone ramps is the fallback if it looks muddy.
