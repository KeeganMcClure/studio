# curtains (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 17x30 px; code drawing at the same turn (empty, props off) is 18x52; anchor [4, 23]
- Game size redraw: generate-image-v2 job 3937fd77-07e2-43b7-bb2c-c23a94a44658, try 0 (batch oz/curtains). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (69x95 px, job f6936c20-c8bd-4bd5-bcae-f2ce09607866), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: fabric.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
- Dec 6 update: slanted onto the wall the way the game hangs wall pieces (each column drops half a pixel per pixel to the right); the part map was slanted the same way.
