# toilet (PixelLab, game size), Dec 6, 2026

- Views: front, back (front = turn 0, back = turn 2; turns 1 and 3 are these flipped)
- front: 20x29 px; code drawing at the same turn (empty, props off) is 15x31; anchor [8, 19]
- back: 21x25 px; code drawing at the same turn (empty, props off) is 17x28; anchor [10, 15]
- Game size redraw: generate-image-v2 job 1f633324-44ce-44fc-9cb4-ddf6908da80d, try 0 (batch fbr/r8). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (40x53 px, job cb48d103-383e-415e-a4dd-5ab52933df68), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: ceramic, seat.
- **Not in art.json yet:** the front/back view is more than 10% bigger than the code drawing. It stays code art until a fixed version lands.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
