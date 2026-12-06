# Sarah's Sim: PixelLab art plan

Written Dec 6, 2026 for the PixelLab redo (bible, Art made with PixelLab, and its To do item in PR #411). It lists every piece of art the game draws today, how each one is made in PixelLab without losing any feature, which batch it belongs to, where it stands, and roughly how many generations it costs.

Counts come from the game code as built on Dec 6 (`src/`: `SS.CATALOG`, `SS.CLOTHES`, `SS.HAIRSTYLES`, the creator lists, `build.js`, `plants.js`, `chores.js`, `cooking.js`, `street.js`, `poses.js`), checked against the bible, specs 001 to 011 and the approved mockups.

## The big idea: generate shapes, let the code do the colors

The game is about customizing, so the art must bend to every choice. Three rules make that possible and keep the generation count sane.

1. **Generate once, color in code.** Every piece is generated once, in a light, neutral color. The game turns that picture into a shade map (the light and dark, folds, grain and texture) and a part map (one flat color per part: fabric, cushion, wood, metal). At runtime the game colors each part with the chosen swatch or paint color and lays patterns inside a part, the same way it does today. So 257 pieces with 4 to 6 swatches each, 24 paint colors and 6 patterns cost 257 generations' worth, not thousands. The same goes for wallpapers, floors, skin tones (16), hair shades (16, plus highlights) and clothing colors.
2. **Layers, never combos.** People are stacked layers: a body, a head, hair, then each clothing piece, each drawn to fit the same body in the same spot. 6 bodies, 24 hairstyles and 60 clothes are 90 sets of pictures. Whole combos would be millions.
3. **Draw two views, mirror the rest.** The game already mirrors: furniture turns 4 ways, people walk 4 ways, the Style view spins 4 ways. A piece needs its front and its back drawn. The other two views are flips. Flat or face-on things (rugs, small decor, wall art) need one.

**What never costs a generation:** colors, paint, patterns, tee prints (lettered in code), face features and their sliders, freckles, makeup, blush, tattoos, piercings, birthmarks, light, glow, shadows, steam, flicker, sway, snow and rain, the night sky, every menu, icon and word on screen, memory book snapshots, camera photos and catalog thumbnails (all drawn live from the new art).

## Feature check: nothing the game does today is lost

| Feature today | How it keeps working with PixelLab art | Risk |
| --- | --- | --- |
| Swatches (4 to 6 per piece) | Shade map plus part map, colored by the code | Low. Parts that must not recolor (glass, leaves, books, metal) are marked fixed in the part map |
| Paint mode, any of 24 colors per part | Same part map | Low |
| Patterns (plain, stripes, plaid, floral, leopard, dots) on furniture and clothes | The code lays the pattern inside the part and darkens it with the shade map, so folds still show | Low |
| Fabric texture under any color | It lives in the shade map | Low |
| Props on or off (mugs, books, pillows, throws) | Pieces are generated empty; props are their own small pieces the code places on the piece's spots | Medium: PixelLab likes to add props, so prompts say "empty" |
| Furniture turns 4 ways | Front and back drawn, the other two mirrored. About 10 lopsided pieces (corner counter, breakfast nook, kitchenette, bunk bed, daybeds) need all 4 | Medium: the furniture thread is drawing fronts only so far |
| Stacking small things, sitting, cats napping on pieces | Stack spots, seat heights and nap spots are re-measured on the new art (Developer) | Low |
| Moving pieces (21: lamps, plants, steam, fire, TV, records, tree lights) | One picture plus code effects. TV on, fire lit and the record player get one extra lit picture each | Low |
| Day and night light, lamps, lit windows | Code light over the art, as today. Prompts keep light from the upper left | Low |
| Sizes and the tile grid | Settled Dec 6 (Keegan, PR #414): everything at the game's own size (tile 22 × 11, wall 46 tall, map people 22 × 44), except the dress-up (Style and Creator) people, who stay at the approved size of about 145 px tall on an 88 × 168 canvas | Low: map people at 22 × 44 came out clean |
| Wall builder: any length, cut away, walls down, turning the home | Wallpapers and walls are flat, seamless textures (11 px per tile) the code slants onto each wall and crops for cut-away. Wall tops and corners stay code | Medium: textures must tile without seams |
| Wallpaper tool, 9 kinds; floor tool, 10 kinds; all recolorable | Each kind generated once in neutral. Two-color papers (stripes, dots, gingham, floral) come as a two-part mask so both colors stay paintable | Low |
| Doors (6) and windows (6) snap to walls, 1 or 2 tiles wide, either side | One drawing each, mirrored for the other wall direction; window glow is code | Low |
| Stairs (straight, L-turn, spiral, ladder), stairwell, banister, dimmed floor below | Each kind drawn from 2 views; banister a repeating piece; dimming is code | Medium: the L-turn and spiral need all 4 turns |
| Yard ground (7), paths, fences that join up, gate | Ground as tinted textures. Fences as a straight piece plus a post, joined by code | Medium: fence corners |
| Plants: 27 kinds, 4 stages, droop when thirsty, snow in winter | Seed and sprout shared, growing and ready drawn per plant. Droop, sway and snow are code | Low |
| Mix any hair, outfit and body on anyone | Layers on shared bodies (rule 2) | Medium: every layer must sit exactly on the body |
| 16 skin tones, 16 hair shades plus highlights, Sarah always ginger | Tint from neutral shade maps; the ginger rule stays code | Low |
| Caps and beanies over hair, Keegan's cap on or off | Hats are a layer over hair; the code hides the hair above the brim | Medium |
| Coat over top, dress instead of top and bottoms | Layer order, as today | Low |
| Style view spins 4 ways; map walking 4 ways with a 2-step walk | 3 Style views (front, side, back) and 2 map views (front, back) per layer; the rest mirrored. Walk steps are 2 pose pictures per body | Low |
| Tee prints on front and back, ORANGE ROCKS | Code letters, as the bible already says | Low |
| Creator ages (kid, teen, adult, elder) and builds (slim, broad, curvy, sturdy) | 6 bodies: 4 adult builds, kid and teen. Elder is an adult body with grey hair and lines (code). Clothes are drawn on 2 fit bodies (narrow, wide) and the code fits them to each build; kid and teen get them scaled | **Medium-high:** scaled clothes on kids may look soft. Fallback: a kid set later |
| Height and build sliders | Small code stretch on top of the chosen body | Medium: only small amounts look right |
| Face shapes (8) | 8 head shapes for the Style view; at map size the head is too small to differ, so one head | Low |
| Eyes (10), noses (8), lips, brows and their sliders; blinks, grins | Stay code-drawn on a blank PixelLab face, so every slider still slides. Drawn to match the new style | Medium: must look of a piece with the PixelLab head |
| Beards (short, full, sideburns, Keegan's) | Hair-style layers | Low |
| Tattoos (8 designs, any spot and color), piercings, birthmarks, makeup, freckles, blush, dimples, lines | Code overlays, as today | Low |
| Sitting (front, behind, low) and action poses (hug, kiss, eat, pet, treat, read, paint, snack, gift, bowl, litter, stir, type, game, sleep) | Each pose is drawn on the two main bodies (Sarah's and Keegan's) as limbs over the standing layers. The code colors the limbs from the outfit (sleeves, legs, skirt over knees, shoes), exactly as it does today, so any outfit works in any pose | Medium: Creator people of other builds borrow the nearest pose body |
| Cats wander, nap anywhere, sit in boxes, knock things over, react, slow-blink; bowtie, party hats, tub edge | PixelLab character for each cat with its moves; accessories as layers; blink is code | Medium: PixelLab animation cost not yet measured |
| Neighbors and Biscuit on the street and at parties; face boxes in chat | Each neighbor is a whole PixelLab character (their looks never change); face boxes are small busts | Low |
| Memory book, camera, favorites, catalog cards with color dots | Drawn live from the new art | None |
| Holidays, birthdays, anniversary, seasonal title and cover | Decor is catalog pieces; the title gets one small inpaint per season; the cover is a cleaned-up shrink of the title | Low |
| Old saves | Pieces keep their ids and footprints, so saved homes load unchanged | Low, as long as footprints don't change |
| Offline single-file game | PNGs are packed into the build | Low: watch the file size |

## Everything that needs new art

Status: **Approved** (Keegan said yes), **In progress** (tries made, waiting on a pick), **Not started**. Generations ("gens") are rough: one try set is 10 gens (4 tries up to 170 px, 16 tries at 64 px or less), an 8-turn character is 25, and each line adds about 20% for redos.

### Batch 1: Sarah and Keegan

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Sarah's look (build D, ORANGE ROCKS turnaround) | 1 | Approved Dec 5: the likeness and style reference | done |
| Keegan's turnaround | 1 | In progress (v1 posted; shorts, high-tops, nose stud missing) | done |
| Body bases from those two (neutral skin, plain underlayer): curvy (Sarah), broad (Keegan), each at Style and map size | 2 bodies × 2 sizes | Not started | 120 |
| Their heads with blank faces (features stay code) | 2 × 3 Style views | Not started | 70 |
| Their hair: Sarah's pinned, bob, curls, ponytail; Keegan's buzz; Keegan's beard | 6 styles × 5 views | Not started | 360 |
| Their ♥ clothes (from Keegan's photos), neutral with part maps | 34 pieces (23 garments × 5 views, 11 shoes and extras × 3 views) | Not started | 1,780 |
| **Batch 1 total** | | | **about 2,330** |

### Batch 2: the cats and Biscuit

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Louie and Ralph as characters | 2 | Not started | 60 |
| Their moves: walk, sit, loaf, curled nap, eat, play, flop, sit in a box, tub edge | 9 each | Not started | 430 (guess until a test) |
| Ralph's bowtie, party hats for both | 3 layers | Not started | 70 |
| **Batch 2 total** (Biscuit moves to batch 3 with Priya) | | | **about 560** |

### Batch 3: the neighbors and the Creator

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Dot, Marco, Jules, Theo, Priya, Biscuit as whole characters, with a walk | 6 | Not started | 230 |
| Chat face boxes | 6 | Not started | 70 |
| Creator bodies: slim and sturdy adults, kid, teen (plus Jules's bump if she uses layers) | 4 × 2 sizes | Not started | 240 |
| Head shapes for the Style view | 8 × 3 views | Not started | 290 |
| The other hairstyles and beards | 19 hair + 2 beards × 5 views | Not started | 1,260 |
| The other clothes, neutral with part maps | 26 pieces (16 garments × 5 views, 10 shoes, extras and hats × 3 views) | Not started | 1,320 |
| **Batch 3 total** | | | **about 3,410** |

### Batch 4: action poses and sitting

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Pose limbs on Sarah's and Keegan's bodies: sit front, sit behind, low sit, sleep, kneel, hug near and far, kiss, read, paint, snack reach and eat, gift, bowl, litter, stir, type, game, walk steps; front and back where the bible asks | about 22 × 2 bodies | Not started | 530 |
| **Batch 4 total** | | | **about 530** |

### Batch 5: furniture and decor (the catalog, 257 pieces)

| Tab | Pieces | Status | Gens |
| --- | --- | --- | --- |
| Seating | 16 | Sofa approved Dec 6 (the furniture style); sheet of 16 waiting on Keegan | 380 |
| Tables | 15 | In progress (tables sheet started) | 360 |
| Beds | 8 | Not started | 190 |
| Storage (kitchen and bath included) | 16 | Not started | 380 |
| Lights | 9 | Not started | 140 |
| Plants (indoor pieces) | 9 | Not started | 140 |
| Rugs | 8 | Not started | 100 |
| Wall (14 challenge ribbons are one ribbon with a number) | 37, so 24 to draw | Not started | 290 |
| Decor | 36 | Not started | 330 |
| Holiday (9 Christmas first) | 27 | Not started | 330 |
| Ours: Sarah's 6 paintings and 16 seasonal crafts | 22 | Not started | 200 |
| Plated meal and the Christmas gift | 2 | Not started | 30 |
| Yard: beds 5, paths 2, fences 5, decor 10, greenhouse, shed, arbor | 25 | Not started | 400 |
| Props as their own pieces (if a piece's props aren't already catalog pieces) | about 10 | Not started | 60 |
| **Batch 5 total** | | | **about 3,300** (about 2,500 with the small-piece sheets below) |

### Batch 6: building, yard ground, street and title

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Title rowhouse, both neighbors, chimney, sidewalk | 1 scene | Approved Dec 6 | done |
| Wallpapers (paint, stripes, floral, dots, gingham, wainscot, brick, panel, Nina's) | 9 | In progress (rose paper and wainscot swatch v1) | 110 |
| Floors (planks, oak, walnut, herringbone, check, hex, tile, carpet, cork, stone) | 10 | In progress (floor try 4 in swatch v1) | 120 |
| Doors (wood, glass, dutch, arched, french, sliding) | 6 | Not started | 70 |
| Windows (sash, tall, round, wide, bay, window seat) | 6 | Not started | 70 |
| Stairs (straight, L-turn, spiral, ladder) plus banister | 4 kinds, about 10 drawings | Not started | 120 |
| Yard ground (lawn, soil, stones, gravel, brick, patio, deck) | 7 | Not started | 80 |
| Garden plants: 27 kinds × growing and ready, plus shared seed and sprout | 56 drawings | Not started | 670 (about 250 with sheets) |
| Street: 4 neighbor homes, 3 empty lots, pocket park (bench, lamp, tree, fence), seasonal touches | about 18 | Not started | 220 |
| Title seasons (spring, summer, fall, Christmas lights) and the 120 × 80 cover | 4 inpaints + 1 | Not started | 60 |
| First-open gift (wrapped, ribbon pulled, open) | 3 | Not started | 40 |
| **Batch 6 total** | | | **about 1,550** (about 1,150 with sheets) |

### Not in any batch yet

| Art | Count | Status | Gens |
| --- | --- | --- | --- |
| Chore minigames: lawn, sink, floor and laundry scenes; mower, weeds, watering can, rake and leaves, shovel and snow, dishes and sponge, vacuum, basket and clothes | about 8 scenes + 16 props | Done Dec 6 (shares 45 gens with cooking, 3 grid calls): tools, weeds, leaves, snow pile, dust, sink, plates, sponge, suds, 4 clothes flat and folded. Ground, walls and floors come from other threads | 290 |
| Cooking: counter, stove and pan, cutting board, about 30 ingredients (raw and cooked), 9 plated dishes | about 42 | Done Dec 6 (shares 45 gens with the chores, 3 grid calls): 9 dishes, pan, boards, knife, utensils, jars, 36 ingredients. Counter wall stays code | 500 (about 220 with sheets) |
| Gig, memory book, note found, party, challenges board, guide | Built from other art plus code | No new art | 0 |
| Menus, tray, top bar, 14 icons, buttons, words | Code draws the UI (bible, Art made with PixelLab) | Stays code | 0 |
| **Total** | | | **about 790** (about 510 with sheets) |

## PixelLab tools worth using (checked Dec 6)

From PixelLab's own tool list (pixellab.ai/llms.txt and api.pixellab.ai/mcp/docs). Costs marked "?" aren't published; each of those tools takes `estimate=true` for a free quote, so check before a batch.

| Tool | What it does for us | Use it for | Saves |
| --- | --- | --- | --- |
| **Character equipment** (experimental): `create_character_state(paperdoll_base=true)`, `make_item`, `take_apart`, `fit_hair`, `recolour` | A bare body (underwear, barefoot, bald) plus clothing and hair items in slots (head, hair, top, bottoms, shoes and more), each drawn on every turn at once. `take_apart` splits a dressed character into a base and items. `fit_hair` redraws hair under a hat. Recolour and rename are free | Body bases (one charge for all turns: 10 up to 84 px, 15 to 112, 25 above). Sarah's and Keegan's approved outfits taken apart into items. Every hairstyle and clothing piece as an item. Caps over hair | Free estimate (Dec 6): **7 gens per item, all turns** (on Sarah's 80 × 160 character). Two sizes per item (dress-up and map), so hair and clothes drop from about 4,700 to about 1,500 with redos |
| **Animate character** (`animate_character`, with `directions`) | Moves on a character: template clips cost 1 gen per direction (up to about 92 px), custom skeleton poses 2 to 4 per direction. Cats are supported (`body_type="quadruped"`, cat). Pick only the directions we draw | Cat moves (walk, sit, loaf, nap, eat, play, flop). Walk steps and poses on the body bases, south and north only (the rest mirror) | Cats about 430 down to about 60. Poses about 530 down to about 300 |
| **8-direction objects** (`create_8_direction_object`, `expand_object_to_8_directions`) | All turns of a piece in one charge (10 up to 84 px). Expand turns an approved one-direction piece into all turns | Furniture backs, and the lopsided pieces that need all 4 turns | Up to about 1,000 across the 100 floor pieces, if the backs hold up. Note: a reference image and a style image can't be used together here, so pass the approved front as the reference |
| **Object states** (`create_object_state`) | A changed copy of a piece ("lit", "taller") grouped with it, 10 per state for every direction | The TV on, the fire lit, plant growth stages | About the same gens, but each state matches its piece exactly |
| **Palette** (`palette`, `max_colors` on most tools) | Holds a try to a set of colors | Keep every try in the game's palette and neutral range, so less clean-up | Time |

**Not worth it for us:** `dress_animation` (puts items onto a move). Dressing every outfit in every pose would bring back the combos that rule 2 avoids, so the code keeps coloring posed limbs from the outfit. It may still be worth it once, for Sarah's and Keegan's signature looks, if the free estimate is low. Isometric tiles (1 gen each) don't fit our flat, slanted wall and floor textures. There's no resize tool, so the map-size layers still need their own items.

With these tools the whole redo drops by about 4,000 to 5,000 gens, so step 13 (the Creator) should fit before Dec 25. Already-approved layers (Sarah's Style base and starting outfits, PR #420) stay as they are; equipment is for new pieces, checked first on a paperdoll base of Sarah's character to be sure items line up with her approved layers.

## More cuts (checked Dec 6)

Keegan asked for more cuts, tested against PixelLab's own docs before adopting any. Forum and blog advice on PixelLab is thin; most of what turned up was one community toolkit's notes (pixellab-pip on GitHub), so each claim below was checked against PixelLab's tool guide.

**Adopted**

| Cut | What the docs say | Where it applies | Saves |
| --- | --- | --- | --- |
| **Many pieces in one call** (`create_1_direction_object` with `item_descriptions`) | One call costs 10 or 15 and returns a grid: 64 pieces at 42 px or less, 16 up to 85 px, 4 up to 170 px. Each slot can be a different piece; keep the good ones with `select_object_frames` | Small decor, props, holiday and craft pieces, wall art, rugs, garden plant stages, cooking ingredients and plated dishes, minigame props, and the front of most furniture | About 1,700: furniture fronts, plants, cooking and minigame props fall from about 3,000 to about 1,300, most of what's left being furniture backs. **Tested Dec 6 (furniture thread): it works.** With 4 approved pieces as style images at 24 × 24 and 8 item descriptions, one call returned 64 distinct, on-style slots for about 30 gens (the extras are usable matching pieces); a 72 px style image gives 16 slots for about 10. The whole Christmas set cost about 40 (PR #424). Write "light grey" on the part that should recolor, so the part map comes free. Results need a small trim to fit the game's bounds |
| **Pick the cheap size band** | The one-direction object price isn't steady: 43 to 64 px costs 10 but 33 to 42 costs 15; 86 to 128 costs 10 but 65 to 85 costs 15 | Pad a 40 px canvas to 43, or an 80 px one to 86, when the candidate count is still enough | 5 per call |
| **Backs only where seen** | Expand to 8 turns costs 10 to 25 per piece | Only floor pieces that turn need a back (100). Wall art, rugs, small decor and symmetric pieces never do | Already in the plan; keep to it |
| **Doors and windows in code** (if Keegan picks it) | PixelLab won't go under 16 px | Doors and windows | About 140 |
| **Batch the clean-up** | `reduce_colors` takes every frame or turn in one call, so they share one palette | Animations and turnarounds | Time, and matching colors |

**Rejected, and why**

- **Standard character maker at 1 gen:** real and cheap, but it's the older model with a different look from the approved Sarah, so it would break the matched style.
- **Pixen edit at 1 gen:** only a community claim; PixelLab's guide doesn't confirm the price. Try it only if a free quote shows it.
- **Several things in one ordinary image prompt** (the plan's earlier sheet idea): not guaranteed to come back as separate pieces. The object grid above does the same job officially.
- **Reusing a seed to keep pieces alike:** the community notes say it's no guarantee. Seeds stay for remaking a piece exactly.
- **Fewer Creator face shapes or poses:** that would drop a feature, which Keegan ruled out.

## Best practices (from PixelLab's docs, Dec 6)

Every art thread follows these, to get the most out of each generation.

1. **Quote before you spend.** Use `estimate=true` (equipment, states, animation) and the free Pro Flash cost and capability checks before any batch.
2. **Cheapest tool for the job.** Items 7 per piece (all turns); template animation 1 per direction; Pro Flash inpaint 5 up to 96 px (inpaint v3 is 10); 8-direction objects and character states 10 up to 84 px.
3. **Stay under the price steps.** Prices jump at 84 and 112 px (characters, objects), 96 and 208 px (Pro Flash) and 256 px (inpaint, priced by the whole canvas, not the mask, so crop the canvas to the area plus a little context). Non-square canvases are priced by shape: keep them wide, not tall, where it fits. At 64 px or less, a try set gives 16 tries.
4. **Chain the references.** The approved PixelLab art is the reference; once a try is good, it becomes the reference for the next ones. Several style images that share the look beat one. Never use old code art as a style image.
5. **Write prompts the way the model reads them.** Describe the subject in detail, keep action words simple ("walk", "sit"), use edit verbs (change, add, remove, replace), and use the negative description to block props, text and clutter. Say the view in words ("seen from the front, three-quarter top-down"), because the view settings are weak. Keep "comfy, cozy, cute" and "light neutral colors" in every piece prompt.
6. **Seeds and recipes.** Save the seed in each recipe so a piece can be remade exactly; run different seeds side by side, up to 20 jobs at once.
7. **Clean masks and layers.** Masks match the image size exactly and are pure black and white. Pro Flash inpaint can return only the new pixels on a transparent canvas, which is a ready-made layer. Use `context_image` to show the room around a piece.
8. **Transparency.** Leave `no_background` unset to follow the input; set it off for walls and facades (it erased the bricks once).
9. **Palette.** Pass the game palette (`palette`, `max_colors`) where a tool takes it (inpaint doesn't), and reduce colors after.
10. **Animate small first.** Find a good pose with 2 frames, then fill in. Keep the head fixed ("always") so faces stay the same.
11. **Fix, don't restart.** Make a rough fix by hand, then regenerate from it as the starting image, raising its strength as it gets close. Show one best pick when tries look alike.
12. **Send images by link.** Use an image URL instead of pasted base64 for anything bigger than a tiny sprite, because base64 gets cut off.

## Saving generations

- **Tiny pieces (found Dec 6):** PixelLab won't make a canvas smaller than 16 px on a side, and 16 px tries shrunk down come out blurry. The doors (leaf about 7 px wide) and windows (about 9 px a tile) hit this, so Keegan is choosing between softened code doors and windows (0 gens, saves about 140) and shrunk PixelLab art. Anything else under 16 px gets the same choice: small props like mugs and candles, glasses and hoops at map size, a seed or sprout. Several tiny things on one 16 px or larger canvas may work; otherwise they stay code, restyled to match.

- **Small-piece sheets:** at 64 px or less, ask for four small things on one canvas (four mugs-and-candles-sized props, or one plant's stages, or four ingredients). One try set then makes four pieces. Test it once before relying on it.
- **Fix, don't redo:** use inpaint on the part that's wrong instead of a whole new try set.
- **One best pick:** when the tries look alike, keep the best and move on (Keegan, Dec 6).
- **Map size from Style size (test first):** if a Style-size layer shrinks cleanly to map size with a little clean-up, the map views of hair and clothes cost nothing. That would save about 1,500. Try it on one outfit before counting on it.

## Totals and the budget

| | Gens |
| --- | --- |
| Everything, as listed | about 12,500 |
| Everything, with sheets | about 11,000 |
| Used so far (Dec 6, 5:47 AM UTC) | about 900 |
| Left this month on Tier 3 | about 9,100 |

Everything does not fit before the plan renews (about Jan 5, if it renews a month after the Dec 5 upgrade).

## Work order (Keegan, Dec 6)

Keegan's call: get as much done before Dec 25 as possible, in order of importance. The art threads work straight down this list, each taking the steps in its own area (people, cats, furniture, walls and yard), and keep going while generations last. Keep about **800 gens in reserve** for redos and fixes. Whatever isn't reached by Dec 25 keeps its code art (the bible's "swap, don't break" rule) and carries on in January. The batches above still say what each piece is; this list says when.

| # | What | Thread | Gens | Running total (with ~900 used) |
| --- | --- | --- | --- | --- |
| 1 | What she sees on Christmas morning: the first-open gift, every piece in the Philly home, and its wallpapers, floors, doors and windows | Furniture, walls | 1,300 | 2,200 |
| 2 | Sarah and Keegan: body bases, heads, the hair and outfits they start in, walk steps | People | 670 | 2,870 |
| 3 | Louie and Ralph, with their moves | Cats | 560 | 3,430 |
| 4 | Christmas: the 9 Christmas pieces, the Christmas pajamas, ugly sweater and Santa hat, the title's Christmas lights | Furniture, people, walls | 250 | 3,680 |
| 5 | Everyday poses: sitting, sleeping, hug and kiss, eating, cat care, Keegan's idle life | People | 530 | 4,210 |
| 6 | The rest of the indoor catalog (Christmas holiday pieces already done) | Furniture | 1,500 | 5,710 |
| 7 | Sarah's other hairstyles and the rest of the ♥ clothes | People | 1,500 | 7,210 |
| 8 | Yard and garden: ground, beds, fences, yard decor, greenhouse, the 27 plants | Walls and yard, furniture | 730 | 7,940 |
| 9 | The rest of the building pieces: other papers, floors, doors, windows, stairs | Walls and yard | 250 | 8,190 |
| 10 | The street: neighbor homes, lots, the park; Dot, Marco, Jules, Theo, Priya and Biscuit, with face boxes | Walls and yard, people | 520 | 8,710 |
| | *Reserve for redos* | | 800 | 9,510 |
| 11 | Cooking | Furniture | 220 | after renewal |
| 12 | Chore minigames | Walls and yard | 290 | after renewal |
| 13 | The Creator: other bodies, head shapes, the 19 other hairstyles and beards, the other 26 clothes | People | 3,410 | after renewal |
| 14 | The other holidays, title seasons and the cover | Furniture, walls | 280 | after renewal |

Steps 1 to 10 should land before Dec 25 if the small-piece sheets work. If redos run high, the line moves up the list; if gens are left, threads keep going into 11 and down. Creator people and anything after the line stay in code art until their step lands, so for a while they'll look different from Sarah and Keegan.

## Where the running threads should change course

- **People:** the approved turnarounds of Sarah and Keegan are whole dressed characters. Keep them as the likeness and style reference, then make the layers from them: a body base with neutral skin and a plain underlayer, a blank face, then each hair and clothing piece in a neutral color, drawn onto that body. Only 3 Style views and 2 map views are used: the Style views at the approved size (88 × 168 canvas), the map views at 22 × 44 (Keegan's size call, Dec 6).
- **Furniture:** generate each piece in a light neutral color with no props, draw its back as well as its front, and generate at the game's own size (settled Dec 6). Small pieces can share a sheet.
- **Walls and yard:** flat textures slanted by the game are right. Generate them in light neutral so the game can tint them, give two-color papers a two-part mask, and make each texture tile seamlessly at 11 px per tile.
