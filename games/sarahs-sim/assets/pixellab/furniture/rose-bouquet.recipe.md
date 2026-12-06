# rose-bouquet (PixelLab, game size), Dec 6, 2026

- one view: 13x14 px; code drawing is 13x18; anchor [7, 6]
- Made with create-1-direction-object (object 520bcc43-b0b4-4af8-929c-17121906bfda, slot a23 of 64), style images = the approved game-size nightstand, side table, vase of flowers and wall clock padded to 24x24, view top-down.
- Item description: "bouquet of light grey roses with green stems wrapped in brown paper".
- Clean-up: alpha cut at 50%, stray bits from neighbouring slots removed, trimmed, shrunk from 21x22 with a box filter, then snapped back to its own colors.
- Part map: by color. #ff0000 = roses (the description asked for light grey, or pale blue for a second part). Outlines and everything else are fixed.
- Recolor in the game: each part pixel = swatch color x (pixel lightness / the part's mean lightness), per spec 012.
