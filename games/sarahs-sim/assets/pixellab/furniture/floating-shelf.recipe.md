# floating-shelf (PixelLab, game size), Dec 6, 2026

- Views: one (flat or face-on, one picture for every turn)
- one: 14x11 px; code drawing at the same turn (empty, props off) is 15x11; anchor [4, 3]
- Game size redraw: generate-image-v2 job 990065f3-34be-4b3a-9d8b-985f5b293abb, try 0 (batch oz/floating-shelf). One canvas held front and back side by side (or 4 small pieces in quadrants); the pieces were cut apart by their transparent gaps.
- Design reference: the approved big PixelLab pick (40x51 px, job 2aea9546-ea79-4114-a08c-08d2135925db), approved by Keegan Dec 6, 2026 on the furniture tab sheets, plus today's code drawing from `../code-refs/`. Both went in as reference_images; the canvas was sized near the code drawing so the result is 1:1.
- Description template: "<piece>, front view and back view side by side, the same piece as the reference, same isometric angle, empty (nothing on it), comfy, cozy, cute, soft light from the upper left, dark outline". The exact prompt text of this batch was not saved.
- Clean-up: alpha cut at 50% (no half see-through pixels), trimmed to the drawn pixels.
- Part map: k-means on color (chroma) per picture, clusters matched to the parts of the approved big pick. Outlines and ink (lightness under 38) are `#000000` fixed. Parts in this map: wood.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.

## Redrawn Dec 22, 2026

Keegan signed off this set (up to 75 gens; 9 used in all). Made with the Creator page, Edit image, Pixen (1 gen a try). Originals: project files gift-life-sim/pixellab-originals-2026-12-22/.
- one 15x12, from the old picture: "a clean, cozy pixel art wooden wall shelf: one thick warm brown plank slanting gently down to the right, held by two small wooden brackets underneath, empty". The left bracket copied from the right one by hand.
