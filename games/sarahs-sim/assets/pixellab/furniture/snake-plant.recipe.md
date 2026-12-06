# snake-plant (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 18x32 px; code drawing at the same turn (empty, props off) is 20x46; anchor [9, 22]
- Game size redraw: generate-image-v2 job 10bc3d54-b676-4fea-a9d7-3ed432b59cc3, try 0 (batch gs1/snake-plant). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (44x76 px, job 7ee191f0-40b1-42c7-b2c2-f6ac323ed51b), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: pot.
- Leaves and stems are fixed (keep their drawn green); only the pot takes swatches (Keegan, Dec 6).
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
