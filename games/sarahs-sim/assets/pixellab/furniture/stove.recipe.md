# stove (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 24x33 px; code drawing at the same turn (empty, props off) is 22x36; anchor [12, 20]
- back: 22x31 px; code drawing at the same turn (empty, props off) is 22x35; anchor [11, 19]
- Game size redraw: generate-image-v2 job cbe317a1-6db5-4d27-8f66-5d9c9f1abc22, try 0 (batch fbp/p4, drawn together with sink-cabinet). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (55x69 px, job 3be1f80c-f43a-4cc0-bf60-6d98cba11dd2), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: body, top.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
