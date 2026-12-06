# small-succulent (PixelLab, game size), redone Dec 6, 2026

- one: 8x11 px; code drawing at the same turn (empty) is 9x11; anchor [4, 3]
- Made with create-1-direction-object (object 533993fb-a66b-4baf-8c5a-e09f36a2aa2a, slot 6 of 64). The style images were the approved game-size nightstand, side table, vase of flowers, wall clock and curtains, padded to 40x40. View: top-down.
- Description: "cozy cute home decor for a small apartment, isometric, each piece alone on an empty background, no table, no wall, no extra props, soft light from the upper left, dark outline". Item description: "tiny succulent plant with plump green leaves in a plain light grey pot".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, shrunk from 16x21 with a box filter, then snapped back to its own colors.
- Part map: light grey in the bottom half = pot; leaves fixed. Outlines (lightness under 0.15) are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
