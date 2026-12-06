# bath-tub (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 27x22 px; code drawing at the same turn (empty, props off) is 31x37; anchor [8, 4]
- back: 26x22 px; code drawing at the same turn (empty, props off) is 31x40; anchor [8, 4]
- Game size redraw: generate-image-v2 job a3f9a0a4-e28c-42f7-a029-2e1f4bd205e8, try 0 (batch fz/F, drawn together with desk). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (55x50 px, job 4cad5869-d7d1-49d4-998f-049114edba5b), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: tub.
- **Not in art.json yet:** the part map is missing feet. It stays code art until a fixed version lands.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
