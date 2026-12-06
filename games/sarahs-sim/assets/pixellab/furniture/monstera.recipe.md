# monstera (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 42x45 px; code drawing at the same turn (empty, props off) is 41x50; anchor [22, 34]
- Game size redraw: generate-image-v2 job 106ef229-6de0-4ca9-b5ce-d52249a823ec, try 0 (batch oz/monstera). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (81x88 px, job b4853de3-e770-4e47-8e06-534b3388c856), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: pot.
- Leaves and stems are fixed (keep their drawn green); only the pot takes swatches (Keegan, Dec 6).
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
