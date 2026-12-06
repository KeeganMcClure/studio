# runner (PixelLab, game size), Dec 6, 2026

- one view: 30x20 px; code drawing is 40x20; anchor [4, -1]
- Made with create-1-direction-object (object 16dd66b7-d5a5-460c-9746-be12b43a59bb, slot runner of 64), style images = the approved game-size curtains, wall clock, wool rug and nightstand padded to 40x40, view top-down.
- Item description: "long narrow runner rug flat on the floor, light grey field with pale blue stripes across it".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, shrunk from 39x26 with a box filter, then snapped back to its own colors.
- Part map: by color. #ff0000 = field, #00ff00 = stripe (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
