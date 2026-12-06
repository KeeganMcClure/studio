# two-seat-sofa (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 36x32 px; code drawing at the same turn (empty, props off) is 36x48; anchor [13, 13]
- back: 37x30 px; code drawing at the same turn (empty, props off) is 35x45; anchor [13, 11]
- Game size redraw: generate-image-v2 job 70589f9b-e6d0-454b-91d7-a61103edbe9a, try 0 (batch fbr/r3, drawn together with window-seat-cushion). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (79x69 px, job d3dc3c4c-c720-49c5-a01b-d1b05db48bc1), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: fabric, cushion.
- **Not in art.json yet:** the part map is missing wood. It stays code art until a fixed version lands.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
