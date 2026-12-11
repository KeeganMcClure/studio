# Sarah's Sim art request: three cooking props for Keegan's board (Dec 11, 2026)

Keegan's pick (Dec 11, minigame review): a short art list for the cooking minigame. About **3 to 6 gens**, before the **Dec 17** last-art date.

## Why

In cooking, Keegan works at his own board beside her (`keeganBoard`, cooking.js) and says what he's doing: 17 different lines. He holds the `chef-knife` over the `cutting-board` for every one of them, so "Grating the cheese", "Mixing the cornbread", "Stirring the ricotta" and "Warming the sauce" all look like chopping. Three props cover nearly all of them.

## The pictures

Make them the same way as the Dec 6 cooking pieces: `create_1_direction_object`, with the approved minigame pieces as style images (`cutting-board`, `cast-iron-pan`, `chef-knife`, `soup-pot`), the same size class as `cast-iron-pan`, a 3/4 top-down view, an all-fixed part map, and a recipe saved beside each. Run `gift-life-sim/tools/people-map/shrinkpng.py` before delivering. Put them in `assets/pixellab/minigames/` and add a line to its README under Kitchen.

1. **`box-grater`**: a steel box grater standing on the board, with a small heap of shredded yellow cheese at its foot.
2. **`mixing-bowl-whisk`**: a cream ceramic mixing bowl with batter, with a whisk standing in it.
3. **`saucepan`**: a small steel saucepan with a long handle and red sauce inside. No lid, so steam can stay code.

No brands or lettering. Show the sheet to Keegan, but no approval is needed (props, like furniture: Keegan, Dec 5).

## For the Developer once they land

Job 7 of `handoffs/sarahs-sim-dev-prompt-2026-12-11-minigames.md`: Keegan's line picks the prop. Each one is an extra and never blocks cooking's whole switch-over.
