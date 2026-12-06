# round-rug (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 24x16 px; code drawing at the same turn (empty, props off) is 28x14; anchor [12, -2]
- Game size redraw: generate-image-v2 job 99b75461-c719-48d2-9c01-5167af0bef68, try 0 (batch oz/round-rug). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (58x36 px, job 9414aca0-5782-41a2-b9cc-cdf61b19c51d), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: field, ring.
- **Not in art.json yet:** the one view is more than 10% bigger than the code drawing. It stays code art until a fixed version lands.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
