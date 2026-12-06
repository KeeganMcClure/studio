# open-shelves (PixelLab, game size), Dec 6, 2026

- one view: 26x29 px; code drawing is 26x34; anchor [4, 16]
- Made with create-1-direction-object (object 16dd66b7-d5a5-460c-9746-be12b43a59bb, slot open-shelves of 64), style images = the approved game-size curtains, wall clock, wool rug and nightstand padded to 40x40, view top-down.
- Item description: "two open wall shelves in light grey wood with pale blue plates and bowls on them, flat".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed. Then slanted onto the wall the way the game hangs wall pieces (each column drops half a pixel per pixel to the right), fitted to the code width.
- Part map: by color. #ff0000 = wood, #00ff00 = dishes (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
