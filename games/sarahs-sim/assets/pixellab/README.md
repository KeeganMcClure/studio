# PixelLab art for Sarah's Sim

Delivery format: spec 012 (`games/sarahs-sim/specs/012-pixellab-art-pipeline.md`).

- `art.json`: the art list. A picture is used only when its id is listed here with `approved`.
- `building/`: walls, floors, yard ground, doors and windows (walls and yard thread).
- `furniture/`: catalog pieces at game size, `<id>.<view>.png` + `<id>.<view>.parts.png` + `<id>.recipe.md`. Pieces whose recipe says "Not in art.json yet" are waiting on a fixed part map or a smaller drawing and stay code art.
- `minigames/`: cooking and chore minigame pieces (plated dishes, pan, boards, chore tools), `<id>.one.png` + parts + recipe. `extras/` holds free extra pieces from the same grid calls that nothing uses yet.
- `people/`: bodies, heads, hair, beards and clothes as layers. Style size: `<id>[.<body>].style.<view>.png` on an 88 x 168 canvas, front, side and back, feet anchored at [44, 163]. Map size: `<id>[.<body>].map.<view>.png`, front and back only (the sides are made by the game as today), on a 20 x 40 canvas for Sarah's body and 22 x 44 for Keegan's, feet at the bottom center ([10, 39] and [11, 43]). Each has a `.parts.png` part map. An art list entry with `map` lists its map views. The map pictures are shrunk offline from the approved Style layers, then tidied (stray pixels removed, pinholes filled, a soft darker edge); Keegan picked this free shrink on Dec 6, 2026. The game never shrinks pictures itself. Each clothes entry has a `slot` (`top`, `coat`, `dress`, `bottom`, `shoes`, `hat`, or `under`) naming the game's wear slot it draws in, so new pieces stack in the game's order (back to front: shoes, bottom, top, dress, coat, head, hair, hat): a jacket, cardigan or vest is a `coat` and always draws over the pants. Walk steps: each map layer also has `.walk1` and `.walk2` copies of its front and back pictures (for example `bob.map.front.walk1.png`), made offline with the same split the code walk uses today (sprites.js `posed`: the body above the hip row drops 1 pixel, and one leg half lifts 1 pixel; hip row 29 on Sarah's 20 x 40 canvas, 33 on Keegan's 22 x 44). Every layer splits at the same place, so the stacked figure walks like the code figure. The art list's `map.views` lists them. The front map buzz cut was hand-fixed on Dec 6, 2026 for an even hairline.
- `code-refs/`: every catalog piece as today's code draws it (turn 0, props on). These are the design references PixelLab is given.
- `references/`: big design pictures used as PixelLab references, never drawn in the game (the approved three-seat sofa is the furniture style image).

See the bible, Art, Art made with PixelLab.

## New pieces waiting for a catalog entry (art-pending.json)
`art-pending.json` holds art.json-style entries for pieces whose pictures are ready but that the game's catalog does not have yet (Dec 6, 2026: cat-tapestry, digital-piano, round-chair, floor-mirror, garden-gnome, all from the couple's photos). The build ignores this file. When the Developer adds a catalog entry, move its entry into `art.json` and fine-tune the anchor.
