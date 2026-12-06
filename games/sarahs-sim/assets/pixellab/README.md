# PixelLab art for Sarah's Sim

Delivery format: spec 012 (`games/sarahs-sim/specs/012-pixellab-art-pipeline.md`).

- `art.json`: the art list. A picture is used only when its id is listed here with `approved`.
- `building/`: walls, floors, yard ground, doors and windows (walls and yard thread).
- `furniture/`: catalog pieces at game size, `<id>.<view>.png` + `<id>.<view>.parts.png` + `<id>.recipe.md`. Pieces whose recipe says "Not in art.json yet" are waiting on a fixed part map or a smaller drawing and stay code art.
- `code-refs/`: every catalog piece as today's code draws it (turn 0, props on). These are the design references PixelLab is given.
- `references/`: big design pictures used as PixelLab references, never drawn in the game (the approved three-seat sofa is the furniture style image).

See the bible, Art, Art made with PixelLab.
