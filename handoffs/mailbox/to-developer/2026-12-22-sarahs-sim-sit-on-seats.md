# Sarah's Sim: people sit on the cushion, facing the way the seat faces

Date: 2026-12-22
From: Designer
Status: done
PRs: #615

Keegan's calls, Dec 22, 2026: the butt is on the cushion, people face the way the seat faces, the near arm of the chair shows in front of them, and this goes in **before the Dec 23 install**. No save changes. Bible: Homes and people, Sitting ("From the front", "On the cushion", "What covers them").

Picture, round 3 is the target: `2026-12-22-sarahs-sim-sit-on-seats.png`. All of it was tried on a private copy.

**What's wrong now.** On every seat people hover, with their feet on the cushion, and they face the camera whichever way the seat faces.

**Why.** `SS.artMapPose` stands the sit picture on the floor under the seat spot and never looks at where the cushion is in the seat's picture. The only front sit picture faces the camera.

"On a seat" below means a person with `pose === 'sit'`, `a.on` set and `a.z` 9 or higher. Floor cushions and rugs don't change.

## 1. New side picture for just sitting

`pose-lounge`, view `side`, for sarah, sarah-skirt and keegan, map, zoom and zoom3 sizes, is in `assets/pixellab/people` and `art.json` on this PR. Use it for the plain sit on a seat when `sitMode` isn't `back`. It's drawn facing right, flipped for left, like `pose-read`. From behind stays `pose-sit` back. At 3x draw zoom3 1:1, as `pose-sit` does now (approved by Keegan, Dec 22).

## 2. Direction

On a seat, the facing comes from the seat. In `agents.js` the action line sets `fc` from `act.flip` and `act.back`; skip that for someone on a seat, so reading and snacking face the seat's way too.

The **desk chair's** front picture is drawn backwards compared with every other seat. Mirror it in `artPieceView` for view rotations 0 and 3. Clear the sprite cache when you test, or it looks unchanged.

## 3. On the cushion

Move only the drawing point `p`. Leave `a.x`, `a.y` and `a.z` alone, so sorting, walking and taps don't change. Do it in the person branch of `a.draw`, after `sitMode` is worked out and before the action pose.

- From the front: `p = [p[0] + (fc.flip ? x : -x), p[1] + down]`
- From behind: `p = [p[0], p[1] + behind]`

| Seat | x | down | behind |
| --- | --- | --- | --- |
| club-armchair | -2 | 7 | 2 |
| three-seat-sofa | 2 | 7 | 2 |
| two-seat-sofa, loveseat | 0 | 7 | 2 |
| reading-chair | -4 | 7 | 2 |
| calm-wingback, round-chair | -2 | 6 | 2 |
| rocking-chair | -2 | 4 | 1 |
| daybed, loft-daybed | 0 | 7 | 2 |
| wicker-chair | -3 | 3 | 0 |
| dining-chair | 0 | 5 | 2 |
| desk-chair | -3 | 2 | 0 |
| window-seat-cushion | 1 | 7 | 2 |
| egg-chair | 0 | 4 | 0 |
| kitchen-stool | 2 | -1 | 0 |
| any other seat | 0 | 6 | 2 |

These are for the side pictures in part 1 (and reading and snacking, which are side pictures too). Keep the spots with each seat's own data if that's tidier, so a new seat gets one.

The cuddle picture (`cuddleItem` in `cuddles.js`) doesn't go through that line: move it 4 px down. It still faces the camera.

## 4. The near arm in front

After the person is drawn, when they aren't seen from behind and the seat's view rotation is 0 or 3, draw the seat's own sprite again (props off) only inside this outline, on top of them.

Points are map pixels, x then y, from the floor point of the seat's **far** place: rotation 0 `SS.I.p(vq.x + .5 * w / n, vq.y + .62, Z)`, rotation 3 `SS.I.p(vq.x + .62, vq.y + .5 * w / n, Z)`, where `vq` is `SS.vplace(...)`, `w` the piece's width and `n` its number of places. Mirror x for rotation 3.

| Seat | Outline |
| --- | --- |
| club-armchair | 0,-3 2,-4 6,-6 10,-8 13,-8 13,8 0,8 |
| three-seat-sofa | 18,4 21,2 31,-2 34,-1 34,18 18,18 |
| two-seat-sofa | 10,2 13,-1 22,-4 25,-4 25,13 10,13 |
| loveseat | 10,1 14,-2 21,-6 25,-5 25,12 10,12 |
| calm-wingback | 0,-3 2,-5 6,-6 8,-9 13,-9 13,7 0,7 |
| reading-chair | 1,-4 5,-6 11,-8 13,-5 6,1 1,0 |
| rocking-chair | 1.5,-10 10,-14 13,-14 13,8 1.5,8 |
| round-chair | .5,-4 4,-6 8,-10 9,-13 13,-13 13,6 .5,6 |
| egg-chair | 0,-2 4,-4 6,-7 7,-10 7,-20 14,-20 14,6 0,6 |
| wicker-chair | 2,-5 4.5,-9 5,-20 14,-20 14,2 2,2 |

Cut each arm once and cache it. My copy cut it every frame, which is too slow to ship.

## Not tried here, please look at these

- The feet-in-lap and head-in-lap pictures (`TG.sofaItem`): probably the same 4 px down as the cuddle.
- The lap phone, gaming on a seat, and Sarah in a skirt in the home. `pose-game` has a side picture for every body.
- Memory book snapshots (`book.js` draws its own people).
- The near arm over the cuddle picture.
- Code-drawn figures (`?art=code`) were made for the code seats. Leave them as they are.

**Looked at on the private copy:** 15 seat types with both people, seen from the front, at 1x. In the starting home, all 4 view turns at 3x: sofa, armchair, desk, dining table, window seat, reading and cuddling.

**Checks on that copy:** `check.js` passed with pictures and with `--art=code`. `art-check.js` had one failure, "sharp at 3x (Dec 19 mailbox)": it expects the `pose-sit` front zoom3 picture, and the plain sit now draws `pose-lounge`. That run was before the zoom3 pictures were added. Point that check at `pose-lounge`, and keep its recolor and beard color parts.

**Known:** at 3x Sarah's hair is a little darker sitting than standing. Fine for the install.

**Done when:** on every seat the butt is on the cushion, people face the seat's way, the near arm is in front, nobody's feet show under a seat seen from behind, the full checks pass, and a new check covers it. An old check may expect the front sit picture, or expect that a seat never covers its sitter; the bible lines changed, so update those. If anything can't be settled before the install build, leave the whole job out of the install and say so. Log it in `changelog.md`.
