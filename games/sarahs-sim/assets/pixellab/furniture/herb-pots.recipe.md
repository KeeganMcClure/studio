# herb-pots (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 11x12 px; code drawing at the same turn (empty, props off) is 16x14; anchor [6, 4]
- Game size redraw: generate-image-v2 job 7deb1d70-a18f-4731-a242-6534c47ce96c, try 0 (batch pk/p1, drawn together with mugs, vase-of-flowers, small-succulent). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (47x47 px, job 6e8adbf7-662e-4e40-9b67-a702d590229f), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: pots.
- Leaves and stems are fixed (keep their drawn green); only the pot takes swatches (Keegan, Dec 6).
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
