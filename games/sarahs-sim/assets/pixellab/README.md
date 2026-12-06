# PixelLab art for Sarah's Sim

Delivery format: spec 012 (`games/sarahs-sim/specs/012-pixellab-art-pipeline.md`).

- `art.json`: the art list. A picture is used only when its id is listed here with `approved`.
- `building/`: walls, floors, yard ground, doors and windows (walls and yard thread).
- `furniture/`: catalog pieces at game size, `<id>.<view>.png` + `<id>.<view>.parts.png` + `<id>.recipe.md`. Pieces whose recipe says "Not in art.json yet" are waiting on a fixed part map or a smaller drawing and stay code art.
- `minigames/`: cooking and chore minigame pieces (plated dishes, pan, boards, chore tools), `<id>.one.png` + parts + recipe. `extras/` holds free extra pieces from the same grid calls that nothing uses yet.
- `code-refs/`: every catalog piece as today's code draws it (turn 0, props on). These are the design references PixelLab is given.
- `references/`: big design pictures used as PixelLab references, never drawn in the game (the approved three-seat sofa is the furniture style image).

See the bible, Art, Art made with PixelLab.

## New pieces waiting for a catalog entry (art-pending.json)
`art-pending.json` holds art.json-style entries for pieces whose pictures are ready but that the game's catalog does not have yet (Dec 6, 2026: cat-tapestry, digital-piano, round-chair, floor-mirror, garden-gnome, all from the couple's photos). The build ignores this file. When the Developer adds a catalog entry, move its entry into `art.json` and fine-tune the anchor.
