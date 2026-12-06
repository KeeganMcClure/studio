# wall-clock (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 10x14 px; code drawing at the same turn (empty, props off) is 14x16; anchor [0, 10]
- Game size redraw: generate-image-v2 job b19c2787-744c-47eb-8096-944c47b924ec, try 0 (batch pk/p2, drawn together with cat-bowls, bath-mat, litter-box). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (43x61 px, job 3ba8510d-bdf7-4bcd-81d1-d610848e782f), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: frame, face.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
