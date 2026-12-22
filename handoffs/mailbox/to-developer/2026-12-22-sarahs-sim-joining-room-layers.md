# Sarah's Sim: a room joined to the house draws its walls and floor edge in the wrong layers (bug)

Date: 2026-12-22
From: Designer
Status: open

Keegan's bug, phone, Sandbox, Dec 22: a room joined to the side of the home doesn't line up with it. Drawing only; the room's data is right.

**Timing (Keegan's call, Dec 22): try it today, skip it if checks fail.** Fix Keegan's room case today, on all 3 floors, before the Dec 23 install. If any check fails because of this change, or it isn't done today, leave it out and the install goes ahead without it. The two-room and floor 2 cases can wait for January.

## See it

Philly home, floor 1, view turn 0, walls cut away. From Keegan's screenshot the room is lot tiles x 12 to 15, y 6 to 12, Nina's paper: `SS._build.roomEdit(SS.toLotForm(SS.HOMES.philly), 0, 12, 6, 16, 13, 'nina')`. It reproduces on main at 98b06d5. Picture: `2026-12-22-sarahs-sim-joining-room-layers.png` (top: now; bottom: a trial fix).

1. **Walls.** The house's low brick wall is drawn over the new room's tall back wall, though the new room is nearer.
2. **Floor edge.** The brown edge under the floor runs around the empty corner of the lot, where there is no floor.

3. **Floors 2 and 3 (added Dec 22, Keegan's second screenshot).** With the same room on floor 1 only, the tan floor edge of each upper floor floats out in the air around the wider ground floor, and a gap under the upper floor's walls shows the rooms below. Same cause as 2: the edge follows the whole home's bounding box (all floors), not that floor's own tiles. Picture: `2026-12-22-sarahs-sim-joining-room-upper-floors.png` (floor 3, top: now; bottom: the trial fix).

On floor 1, it shows whenever a joined room starts or ends short of the house's own corner. A room as deep as the house (y 4 to 15) looks right today.

## Why

Both pieces of code are from when the home was always one rectangle.

1. `scene.js`, `drawFloorLayer`: walls are sorted by kind first (far outside, inside, near outside), then by depth. On an L-shaped home, a far wall of the new room can stand in front of a near wall of the house.
2. `scene.js`, `drawFloorTiles`: the slab edge is two long strips along the home's bounding box, not along the tiles that have floor.

## What a trial showed (scratch copy, not in the repo)

- Sorting by depth first, with the kind only breaking ties, and drawing the slab edge tile by tile where the next tile toward the viewer has no floor, fixes Keegan's room in turn 0, walls cut and up. The starting home stayed the same, apart from about 85 pixels across 8 pictures (floor 1, 4 turns, walls cut and up), which I didn't trace.
- The tile-by-tile edge also fixes floors 2 and 3 above Keegan's room in all 4 turns, walls cut. The starting home's floors 2 and 3 drew the same as before.
- **Not a full fix.** With two joined rooms, or a joined room on floor 2, some brick still draws over a nearer wall. `StudioIso.sort` never compares two walls, so its piece-to-wall links can still move one wall ahead of another.
- **Don't simply make the sort compare walls.** I tried it: with Keegan's room, the TV stand then drew over the Christmas tree in front of it. The rest needs its own look.
- `tools/check.js` on the trial, pictures mode: 68 blocks passed and none failed before I stopped it at 10 minutes. The rest, the code-art mode and the art check were not run.

## Please

- Confirm the cause, then fix Keegan's case at least. If the two-room and floor 2 cases can't be done safely, say so and leave them for January.
- Add a check with a joined room (not only the starting home) in all 4 turns, on floors 1 to 3, walls up and cut: no wall over a nearer one, and no floor edge where there's no floor. Check `6c` only looks at the starting home.
- The starting home must look the same as before. No save key changes.

## Second job: erasing a shared wall keeps each room's floor (Keegan's call, Dec 22)

Same timing: try it today, after the drawing fix, and leave it out of the install if any check fails. The two jobs don't depend on each other, so ship either one alone. Spec 004, part B, Moving and erasing, has the new rule.

- **Now:** `eraseRun` in `build.js` merges two rooms into one when the wall between them goes, and the bigger room's floor and paper spread over both. With Keegan's room, erasing the shared wall in two taps turned the whole floor 1 into kitchen checker and sage paper.
- **Wanted:** both rooms stay, each with its own floor and paper, and the wall between them is gone. Picture: `2026-12-22-sarahs-sim-joining-room-open.png` (top: erasing now; bottom: wanted).
- **A way that may work:** add an `open` opening on each erased edge, as the starting home has between the living room and the dining nook. I drew the bottom picture that way, on top of the trial fix. I haven't tried it through the Erase tool, or tested walking, prices or saves.
- **Check:** erase, undo, redraw the wall, reload, walk through the gap, and the coins given back in Life. Homes already saved must open as they are: rooms merged earlier stay merged.
