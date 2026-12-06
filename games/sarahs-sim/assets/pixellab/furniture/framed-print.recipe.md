# framed-print (PixelLab, game size), redone Dec 6, 2026

- one: 10x28 px; code drawing at the same turn (empty) is 10x28; anchor [0, 22]
- Made with create-1-direction-object (object 533993fb-a66b-4baf-8c5a-e09f36a2aa2a, slot 0 of 64). The style images were the approved game-size nightstand, side table, vase of flowers, wall clock and curtains, padded to 40x40. View: top-down.
- Description: "cozy cute home decor for a small apartment, isometric, each piece alone on an empty background, no table, no wall, no extra props, soft light from the upper left, dark outline". Item description: "framed art print in a plain light grey wooden frame, a small colorful landscape picture inside, tall portrait shape, flat, hangs on a wall".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, fitted to the wall slant from 20x32 with a box filter, then snapped back to its own colors.
- Part map: light grey pixels within 2 px of the outer edge = frame; the picture stays as drawn. Outlines (lightness under 0.15) are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
