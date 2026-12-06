# string-lights (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 25x17 px; code drawing at the same turn (empty, props off) is 26x17; anchor [0, 0]
- Game size redraw: generate-image-v2 job 0461d36b-1939-4dba-9f5b-564794d5bd0b, try 1 (batch gs1/string-lights). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (51x49 px, job 2a329372-26b0-4e33-8b36-c1196f922831), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: none.
- **Not in art.json yet:** the part map is missing bulbs. It stays code art until a fixed version lands.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
