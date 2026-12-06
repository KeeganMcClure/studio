# round-rug (PixelLab, game size), redone Dec 6, 2026

- one: 23x14 px; code drawing at the same turn (empty) is 28x14; anchor [12, -4]
- Made with create-1-direction-object (object 533993fb-a66b-4baf-8c5a-e09f36a2aa2a, slot 3 of 64). The style images were the approved game-size nightstand, side table, vase of flowers, wall clock and curtains, padded to 40x40. View: top-down.
- Description: "cozy cute home decor for a small apartment, isometric, each piece alone on an empty background, no table, no wall, no extra props, soft light from the upper left, dark outline". Item description: "round rug seen from above at an isometric angle, pale grey center with one pale blue ring near the edge, flat on the floor".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, shrunk from 33x20 with a box filter, then snapped back to its own colors.
- Part map: light grey = field, pale blue = ring. Outlines (lightness under 0.15) are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
