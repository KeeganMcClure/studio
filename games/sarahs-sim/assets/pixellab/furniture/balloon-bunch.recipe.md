# balloon-bunch (PixelLab, game size), Dec 6, 2026

- one view: 18x24 px; code drawing is 18x38; anchor [9, 16]
- Made with create-1-direction-object (object 16dd66b7-d5a5-460c-9746-be12b43a59bb, slot balloon-bunch of 64), style images = the approved game-size curtains, wall clock, wool rug and nightstand padded to 40x40, view top-down.
- Item description: "bunch of five light grey balloons on strings tied to a little weight".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, shrunk from 25x33 with a box filter, then snapped back to its own colors.
- Part map: by color. #ff0000 = balloons (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
