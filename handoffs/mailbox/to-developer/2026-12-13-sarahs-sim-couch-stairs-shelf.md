# Sarah's Sim: couch pair, Santa hat on poses, stairs and bookshelf draw order, a visitor's glasses

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan's phone bug reports, Dec 13 (screenshots in the folder `2026-12-13-sarahs-sim-couch-stairs-shelf/`). These are bug fixes: no bible change, **0 PixelLab gens**. Per the repo rules, reproduce each one first and say why it happens before changing code. The Designer's read of the causes is below, from the code on main and one test render (picture 4); confirm or correct it.

## 1. On the couch together, Keegan faces sideways and Sarah faces front

Pictures 1 and 2: Keegan is gaming on the sofa, Sarah is sitting beside him on her phone.

- Likely cause: `pixart.js` `poseOf()` sends Keegan's gaming to `['pose-game', 'side']`, and `pose-game` only has a **side** picture in `art.json`. Sarah's sit goes to `pose-sit` **front**. So on one sofa he's in profile and she faces you.
- Bible, Homes and people, Sitting: on a sofa, people sit **from the front**. The side gaming picture breaks that rule on any sofa or armchair.
- Fix (0 gens): gaming on a front-facing seat uses the `pose-sit` front picture with the controller drawn in his hands in code, the way the code pose already does it (`poses.js` `o.kind === 'game'`, `frontSit` plus the controller) and the way the sofa phone is drawn on the sit picture (`lapPhone`). Keep `pose-game` side only where he really sits side-on (if anywhere). Same for any other seated side pose on a sofa (`pose-read`, `pose-snack`) if they show the same mismatch next to a front sitter: check and list them.

## 2. Sarah should draw in front of Keegan on the couch

Pictures 1 and 2: she sits nearer the camera (her feet are lower on screen) but his figure draws over hers.

- Likely cause: `scene.js` gives each person a sort box only 0.4 tiles wide (`vc ± .2`). Two people one seat apart don't overlap on screen by box, so `StudioIso.sort` (engine `iso.js`) never compares them and they draw in list order, Keegan last. Their pictures are much wider than the box (more so with his wide side picture), so they overlap anyway.
- Fix: when two people or cats overlap by what's drawn (their picture rects, like `it.drawn` for pieces against walls), sort them by depth so the one nearer the camera draws last. The fix is in the engine sort, so it should work for every game that uses it: check Rushlight isn't affected badly.

## 3. Sarah's Santa hat sits over her eyes when she sits

Pictures 1, 2 and 4 (4 is a test render: Sarah's `pose-sit` front in the Santa hat).

- Likely cause: `pixart.js` `poseHat()` places Sarah's hat by matching the standing head's **chin** to the pose face's chin. The pose heads are smaller than the standing map head, so the hat, kept at standing size and height above the chin, lands across her eyes. Keegan's is placed by the crown, which is why his looks right.
- Fix: place her hat by the top of her head too, so the brim sits at the pose face's top row (`heads[...].face[1]`), with the bun hidden under the hat as on the standing figure. Check it on every Sarah pose that has head points (sit front and back, the game, read, snack, the phone, the pair pictures) and in both bodies (`sarah`, `sarah-skirt`). Add a check: in every pose with head points, the hat's brim is never below the face's top row.

## 4. Stairs draw wrong when someone walks in front of them

Picture 2 (floor 2, the cat by the foot of the flight). Keegan saw the stairs cut into someone walking past them.

- Likely cause: `scene.js` `artStairItems()` draws the PixelLab flight as **one item with one box over the whole flight**. Someone beside the low end of a long flight is in front of that end but behind the box's middle, so the sort can put them under the stairs (or the stairs over them).
- Fix: split the flight into one item per tile (each drawing its slice of the picture, clipped to that tile's column), the way the code stairs are one box per step.

## 5. Bookshelf clipped by the wall

Picture 3 (floor 1, the bookshelf against the left wall). Keegan also called the floor-2 bookshelf clipped earlier.

- Reproduce first. It may be the same box-versus-drawing problem as 4: a tall piece against a wall, sorted by its box where its picture spills past it. Say what you find.

## 6. The visitor's glasses are drawn wrong in the chat

Picture 5 (the placeholder "A friend" from `private.example.js` at the door, chat size). The glasses sit crooked and broken across the eyes and hair instead of over the eyes.

- Likely cause: `pixart.js` places code glasses on a visitor's picture head by Sarah's or Keegan's measured glasses point (`GLASSES_AT[refW]`) moved by the head-box offset. That works on Sarah's and Keegan's own heads; on another Creator head (`head-round-w` with `face-bright-smile`) the drawn eyes aren't where that offset puts them.
- Fix: place the glasses on the eyes of the face picture actually worn (its own eye points, measured like `SS.artMapFace` does for the map), at every size the chat, the street and the party use. Add a check: on every head + face pair a visitor can wear, the glasses' lenses cover the face's eyes.
- Also check the hair color on the same figure: its art block asks for the pixie hair tinted dark brown (`#4a3a30`) with grey highlights, but it reads as mostly grey on the phone. If the highlight is winning over the tint, fix it, because the real visitors in the private build use the same tint and highlight fields.

## Show it working

Paste the passing `npm run check` lines, and a screenshot of each fix: the couple on a sofa (both facing front, Sarah in front, her Santa hat on top of her head), someone walking past the foot of the stairs, the bookshelf against the wall, and the friend at the door with glasses on the eyes. Tick nothing in the bible (these aren't To do lines); log it in the changelog. Set this file to `done` in your PR.
