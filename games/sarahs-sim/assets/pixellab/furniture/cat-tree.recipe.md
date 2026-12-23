# cat-tree (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 17x31 px; code drawing at the same turn (empty, props off) is 22x52; anchor [8, 19]
- back: 17x30 px; code drawing at the same turn (empty, props off) is 22x50; anchor [8, 18]
- Game size redraw: generate-image-v2 job c018e2de-1d8d-4e01-8bed-33ae03517197, try 1 (batch fz/B, drawn together with floor-lamp). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (71x95 px, job a90a7c18-a6a2-4c8b-a2c3-5e7c75607640), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: carpet, post.
- Note: the front/back view is under 80% of the code drawing's size in both directions.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.

## Redrawn Dec 22, 2026

Keegan signed off a new cat tree. 0 gens: cat-tree-big with 9 (front) and 8 (back) rows taken out of its two posts, so 24x57 and 24x56 px. Same part map.
