# bookshelf (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 25x45 px (redrawn Dec 13, 2026, see below); code drawing at the same turn (empty, props off) is 27x64; anchor [5, 29]
- back: 24x44 px; code drawing at the same turn (empty, props off) is 27x64; anchor [8, 26]
- Game size redraw: generate-image-v2 job 1ce4c774-3ae5-44fb-8014-46f990c1cc96, try 0 (batch fz/C, drawn together with wardrobe). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (70x104 px, job a30763f7-25e9-4143-b42f-516a7ef2175a), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: wood.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.

## Front redrawn, Dec 13, 2026 (1 gen, Keegan's sign-off that day)

The Dec 6 front picture was cut off along its left edge (17x44, the left frame post and the left ends of the shelves missing); the Developer found it in studio PR #589. Only the front was redrawn; the back is unchanged.

- Tool: PixelLab `POST /v2/inpaint` (1 generation), first try kept, seed 7.
- Input: the old front placed on a 40x56 transparent canvas at (15, 7); mask white over columns 4 to 16 (the missing left side, two columns into the old edge) and the rows above the old top's left half. `color_image` = the old front, so the result uses exactly the old picture's 23 colors. `isometric: true`, `no_background: true`, text guidance 8.
- Description: "empty wooden bookshelf, warm brown wood, left side frame post and the left ends of the empty shelves and top board, dark outline"; negative "books, plants, text".
- Clean-up: the result had no half see-through pixels; trimmed to the drawn pixels (25x45). Part map by color, from the old front's map (every color maps to one part there): wood, and outline/ink fixed.
- Anchor: bottom center on the code drawing's bottom center, as before: [5, 29].
- Originals (old clipped front, raw 40x56 result, input and mask): project files `gift-life-sim/pixellab-originals-2026-12-13/bookshelf-front/`.
