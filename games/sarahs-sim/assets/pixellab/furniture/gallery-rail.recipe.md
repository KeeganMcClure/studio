# gallery-rail (PixelLab, game size), Dec 6, 2026

- one view: 33x27 px; code drawing is 33x31; anchor [7, 37]
- Made with create-1-direction-object (object 16dd66b7-d5a5-460c-9746-be12b43a59bb, slot gallery-rail of 64), style images = the approved game-size curtains, wall clock, wool rug and nightstand padded to 40x40, view top-down.
- Item description: "picture rail with three hanging frames, light grey rail and pale blue frames, flat on a wall".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed. Then slanted onto the wall the way the game hangs wall pieces (each column drops half a pixel per pixel to the right), fitted to the code width.
- Part map: by color. #ff0000 = rail, #00ff00 = frames (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
