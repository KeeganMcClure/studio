# mood-board (PixelLab, game size), Dec 6, 2026

- one view: 12x30 px; code drawing is 12x30; anchor [1, 24]
- Made with create-1-direction-object (object 16dd66b7-d5a5-460c-9746-be12b43a59bb, slot mood-board of 64), style images = the approved game-size curtains, wall clock, wool rug and nightstand padded to 40x40, view top-down.
- Item description: "mood board, light grey cork with pinned pictures and swatches in a pale blue frame, flat".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed. Then slanted onto the wall the way the game hangs wall pieces (each column drops half a pixel per pixel to the right), fitted to the code width.
- Part map: by color. #ff0000 = cork, #00ff00 = frame (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
