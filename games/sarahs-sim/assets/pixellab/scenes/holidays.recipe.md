# Title holiday touches (10 pieces)

Small pieces that dress the title street for the game's holidays (SS.HOLIDAYS in src/holidays.js). Christmas keeps its code lights, wreaths and tree.

- Made: Dec 6, 2026, PixelLab generate-image-v2, one canvas with all ten items described side by side, 4 tries, 10 gens. Keegan approved Dec 6, 2026.
- References: the approved title-street pictures (style only). No photos were sent to PixelLab.
- Cut from the best try, shrunk to fit the stoop at game size, background removed. All parts are fixed (part maps all #000000).
- Placement: each art.json entry has `title.holiday`, `title.season` and `title.at`. Draw the piece over that season's title-street picture so its anchor pixel lands on `title.at` (title coordinates, 240 x 360).
- v2 (Keegan): pieces that stood beside the stoop looked like they hung off the porch, so they now stand on the sidewalk (y 266), right of the stoop under the bay window. Wreaths and streamers stay on the door; anniversary candles stay on the window sill.
- Sheet (private project files): mockups/gift-life-sim/pixellab-title-holidays-v2.png.

| Piece | Holiday | Season | Size |
|---|---|---|---|
| holiday-streamers | newyear | winter | 28 x 26 |
| holiday-heart-wreath | valentines | winter | 20 x 22 |
| holiday-green-balloons | keegan-bday | spring | 20 x 35 |
| holiday-shamrock-pot | keegan-bday | spring | 17 x 21 |
| holiday-tulip-pot | spring | spring | 18 x 21 |
| holiday-flags | july4 | summer | 25 x 23 |
| holiday-candles | anniversary | summer | 21 x 19 |
| holiday-balloons | sarah-bday | summer | 21 x 36 |
| holiday-jack-o-lanterns | halloween | fall | 26 x 16 |
| holiday-harvest-wreath | thanksgiving | fall | 22 x 24 |
