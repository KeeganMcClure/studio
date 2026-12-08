# Sarah's Sim: note for the Game Designer and the people art thread, Dec 8, 2026: draw poses at the room's angle

Written by the Game Developer after switching on the last four poses (Keegan's call, Dec 8: "use as is and write a handoff to the designer so it doesn't make the same mistake going forward"). Copy everything below the line into the Designer.

---

You're the Game Designer on KeeganMcClure/studio, Sarah's Sim (`games/sarahs-sim/`).

**What happened.**
- `pose-bed-pair` (lying in together on a double bed, approved Dec 8) is drawn from straight above: a flat, square-on picture with the pillows along the top.
- The rooms are drawn at the slanted (isometric) angle, so the bed in the room is a diamond, and its head end sits at a different corner in each of the four turns.
- The flat picture can't line up with that. It sits as a square over the slanted bed, and the bed's own covers show around its edges.
- Keegan chose to use it as it is for now (on Dev, Dec 8), and asked for this note so new pictures don't repeat it.

**Going forward, for any pose or picture that lies on or in a piece of furniture:**
1. Draw it at the room's angle, the same angle as the furniture it sits on, never from straight above or square-on.
2. Give it the views the piece has: a picture for each view of the furniture (front and back), so the game can flip them for the four turns as it does every piece.
3. Draw it to the piece's own footprint (a double bed is 2 tiles wide), so nothing pokes past the furniture's edges.
4. If it brings its own blanket, sheet or cushion, draw it in the furniture's shape, or leave it out and let the bed's own covers (which recolor with the bed) show.
5. Upright people are fine square-on, like the standing, sitting, phone and cuddle pictures, because the game draws people facing the screen.
6. For a top-down idea, check with the Developer first how it will sit in the room.

**Optional fix:** a slanted `pose-bed-pair` in front and back views, drawn to the double bed's footprint. When it lands, the Developer swaps it in. The game already places it from the bed's head end and the foot of the covers (`together.js`, `bedPairArt`).
