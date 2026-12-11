# Spec 015: Sharp at zoom (people, poses, cats and furniture)

Status: approved by Keegan, Dec 11, 2026 (Mountain time) · Written 2026-12-11 by the Game Designer · Game: Sarah's Sim · To do: Sharp at zoom

## In plain words

When Sarah pinches in to 2× or 3×, the people and cats today are the tiny 20 × 40 map pictures blown up into big blocks. This spec draws them from the bigger drawings the game already has: people from their Style layers, every action pose and both cats from the bigger drawings they were first made at. Furniture, walls and floors have no bigger drawings yet, so at zoom they go through a pixel smoothing filter (MMPX) that rounds off the jagged steps but keeps every color. At 1× (the whole floor) nothing changes.

No new PixelLab gens: every picture this needs is already in the repo. Redrawing the furniture bigger with PixelLab Resize waits until January (see Later).

Mockups (rendered from the real game, Sarah's iPhone 15 Pro Max):
- `mockups/zoom-sharp-v1.png`: people today next to people from their Style layers, at 2× and 3×. Keegan's idea, approved Dec 11.
- `mockups/zoom-sharp-v2.png`: 3×: today, then big people and cats, then plus the smoothed furniture (that mockup used the simpler Scale3x filter; MMPX is the pick).
- `mockups/zoom-poses-v1.png`: the 51 zoom pose pictures with their part maps. `mockups/zoom-cats-v1.png`: each cat picture today (left, blown up) and its zoom picture (right).

## Bible sections this spec relies on

- `bible.md`, Controls and screen: zoom in whole steps (1×, 2×, 3×), from spec 014 part D.
- `bible.md`, Art and Art made with PixelLab: comfy and cute, not overly cartoony; pictures are recolored by their part maps.
- `bible.md`, Homes and people (Action poses) and Play, The cats.
- `specs/012-pixellab-art-pipeline.md`: parts A (file names), C (recoloring), D (layers and draw order), F (sizes: this spec is the one place the game itself shrinks or smooths a picture, at 2× and 3× only) and G (code art stays until a picture is ready).
- `specs/014-no-handheld.md`, parts B and D (5 phone pixels per game pixel on her phone; zoom settles at 1×, 2× or 3×).

## Part A: a sharp layer at zoom

1. At 1× nothing changes: the world is drawn as today.
2. At 2× and 3×, everything in the room (people, cats, furniture, walls, floors, plants, the yard) is drawn at the zoom's own resolution, so one picture pixel can be smaller than one zoomed world pixel. Depth order, tap areas, bubbles, bars and every effect stay exactly where they are today.
3. *Claude default:* at 2× and 3× draw only what's on screen, at zoom resolution (a canvas the size of the view in game pixels, with the camera's transform), instead of scaling up a 1× world canvas. No canvas may grow past what an iPhone allows (keep each under about 16 million pixels and the total well under Safari's canvas memory limit); the Developer picks the exact approach.
4. While a zoom pinch is in motion (between whole steps), it can use today's scaled-up drawing; the sharp drawing shows once it settles.
5. `?zoomart=off` turns this whole spec off, for comparing.

## Part B: people standing and walking

1. At 2× and 3×, Sarah, Keegan and anyone else drawn from PixelLab layers (party guests, visitors, made people) stand and walk as their **Style stack**: the same layers, colors, patterns, prints, face and hair as the Style screen, front and back (flipped for the other two facings, as the map does).
2. The stack is shrunk to the map figure's height × the zoom (Sarah 2 × 40 and 3 × 40, Keegan 2 × 44 and 3 × 44), with the same method as the map shrink (README, `people/`): a box filter on premultiplied color, alpha over 0.5 kept, colors snapped to the stack's own colors (up to 32). Cache per look, view and zoom; rebuild when the outfit, hair or colors change.
3. Feet stand on the same foot point. The shadow ellipse, the bubble and the bar sit where they do today.
4. **Walk steps:** the same split the map uses (README, `people/`), scaled by the zoom: the body above the hip row drops by the zoom's pixels, and one leg half lifts by the same.
5. **Blinks:** the eyes close for 150 ms as today, at the face points of the shrunk stack.
6. A person still in code art (no picture layers) keeps today's look at zoom.

## Part C: action poses

1. Every pose picture now has a zoom version, exactly twice its map picture's canvas: `people/pose-<id>[.<body>].zoom.<view>.png` with a `.parts.png`, for all 51 map pose pictures (sit front and back, sit-low, gift, stir, read, snack, type, game, paint, kneel, bowl, litter, sleep, phone, bath for `sarah`, `sarah-skirt` and `keegan`; hug, kiss, cuddle and bed-pair for the pair). They were cut from the PixelLab drawings the map poses were shrunk from (Dec 7 and Dec 8), shrunk to 2× map size, and their part maps carry the map picture's parts over pixel by pixel, so the recolor rules are the same (spec 012 part C; README, poses).
2. **Where:** draw the zoom picture where the map picture would go, at 2×: same anchor × 2. At 2× zoom it is drawn 1:1. At 3× it is drawn at 1.5 scale with no smoothing (on her phone each picture pixel is 7 or 8 phone pixels).
3. Hair, hats and anything the code draws over a pose (props, the phone glow, the TV, the bath bubbles) draw as they do over the map picture, scaled to the zoom.
4. A pose with no zoom picture keeps today's map picture.

## Part D: the cats

1. Every cat picture with a bigger drawing has a zoom version, twice its map canvas: `cats/<id>.zoom.<view>[.fN].png` (and an all-fixed `.parts.png`), 100 pictures. They come from the 64 px drawings the cats were first made at.
2. Drawn like Part C: same anchor × 2, 1:1 at 2×, 1.5 scale at 3×.
3. **No zoom picture** (their hats or bow were stamped on at game size): `cat-bowtie`, `cat-party-hat`, `cat-santa-hat`, every hat or bow on `box`, `flop` and `curl`, and the green and pink party walks (`louie-party-green-walk`, `ralph-party-pink-walk`). These keep today's map picture at zoom. *Claude default:* if that looks wrong beside a sharp cat, draw the plain zoom picture of the same pose instead with the map hat on top, scaled to the zoom.

## Part E: furniture and everything else (the smoothing filter)

1. At 2× and 3×, every other picture in the room (furniture, walls, wallpaper, floors, doors, windows, stairs, plants, yard pieces, minigame pieces drawn in the room) goes through the **MMPX** filter (Roblox research, 2021; paper and open-source code including JavaScript: https://casual-effects.com/research/McGuire2021PixelArt/McGuire2021PixelArt.pdf). It keeps the exact colors, transparency and single-pixel details and rounds off jagged steps.
2. MMPX doubles a picture. At 2× use it once. At 3×, *Claude default:* MMPX once, then draw at 1.5 scale with no smoothing. If that looks soft or uneven on the phone, try Scale3x (AdvMAME3x) instead and use whichever reads cleaner.
3. Filter each picture **after** it is recolored, turned and patterned, and cache it by everything that changes it (id, view, colors, patterns, state). Code-drawn effects (lights, glows, steam, sparkles, the sky) are not filtered.
4. Wall and floor tiles: filter the tile, then tile it, so seams stay clean.
5. `?smooth=off` keeps the plain blocks at zoom, for comparing.

## Part F: checks

- Extend the zoom check (spec 014 part D1) at 430 × 932, ratio 3: at 2× and 3×, Sarah and Keegan draw from their Style stack, a pose and a cat draw their zoom picture, a piece draws filtered, and nothing draws code that was a picture at 1×.
- Taps land on the same things at 1×, 2× and 3× (tap a person, a cat, a piece and the floor at each zoom).
- Frame time at 3× while walking in a full home stays smooth on her phone (no new stutter); memory stays inside the art-check memory walk's limits.
- The art check lists the 151 zoom pictures (decode, a part map each, size exactly 2× its map picture).

## Later (January, after the Jan 6 gens refill; not before Christmas)

- **Furniture redrawn bigger with PixelLab Resize** (Keegan's pick, Dec 11): PixelLab's Resize tool (`/v2/resize`, up to 200 × 200) redraws existing pixel art at a new size. Each piece's pictures at 2× map size, with new part maps; about 1 gen a picture, roughly 500 to 700 gens with walls and floors. Once a piece has a zoom picture, it replaces the filter for that piece. The art thread plans the batches; Keegan approves a test sheet first.
- Zoom pictures for the cats' stamped hats (Part D3), if Keegan still sees them.

## Changes from the spec

(The Developer lists anything built differently here.)

- Dec 11, 2026 (Developer): 98 cat zoom pictures are in the repo, not 100, so the art check expects 51 pose and 98 cat zoom pictures (149, not 151). The ones without are the stamped hats and bows of part D3.
- Part D3: the stamped-hat and bow cats use the Claude default (the plain pose's zoom picture with the map hat or bow on top, scaled up); the map picture looked wrong beside the sharp cats.
- Part E2: 3× uses Scale3x. MMPX then 1.5 scale made uneven steps along straight edges on the 430 × 932 build; Scale3x kept them straight. `?smooth=mmpx3` shows MMPX then 1.5.
- Part E3: code-drawn pieces are filtered too, not only pictures. Effects painted into a piece's own sprite (a lit lamp's shade) are filtered with it; steam, glows, sparkles, lights and the sky are not.
- Part B1: the neighbors (party guests, visitors) are single figure pictures, not Style layers, with no bigger drawing, so they keep today's map picture at zoom, unfiltered.
