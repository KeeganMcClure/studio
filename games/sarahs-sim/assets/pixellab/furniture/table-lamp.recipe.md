# table-lamp (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 7x14 px; code drawing at the same turn (empty, props off) is 14x22; anchor [4, 6]
- back: 8x14 px; code drawing at the same turn (empty, props off) is 14x22; anchor [4, 6]
- Game size redraw: generate-image-v2 job 5ec264cd-2dfd-4999-bda0-d588187826da, try 0 (batch fz/H, drawn together with record-player). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (32x55 px, job ae62348a-558d-4f81-9d05-8ea29bb52494), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: shade, base.
- Note: the front/back view is under 80% of the code drawing's size in both directions.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
