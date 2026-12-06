# desk-chair (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 19x32 px; code drawing at the same turn (empty, props off) is 18x40; anchor [8, 21]
- back: 19x29 px; code drawing at the same turn (empty, props off) is 18x37; anchor [8, 18]
- Game size redraw: generate-image-v2 job b2b42f77-464f-4714-94c3-804885203e2a, try 0 (batch fbp/q3, drawn together with bathroom-sink). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (53x73 px, job e02e4cc8-ee3a-40a2-89fa-4a9504a60282), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: fabric, metal.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
