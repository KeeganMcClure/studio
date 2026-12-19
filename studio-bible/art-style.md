# Art style

House rules for every game. Each game's `bible.md` sets its own look on top: base palette, faces, townsfolk, mood.
Sources: Black Lantern Art and Rushlight Art (Look, Art across games, Palette), Nov 15–21, 2026; Quality bar and Animation from Keegan's Rushlight review, Nov 23, 2026; more Animation rules from Keegan's picks, Dec 19, 2026.
A PC game takes its scale, mockup frame and animation minimum from `pc-games.md` (Art and text); the rest of this file applies as is.

## How art is made

- All art is drawn in code on canvas. No image files, no pixel art tool. Exceptions: a PC game's art is drawn with PixelLab (`pc-games.md`, How PC art is made; set Dec 5, 2026), and so is Sarah's Sim's, by the same rules (its `bible.md`, Art made with PixelLab; set Dec 5, 2026).
- **No generations without sign-off** (Keegan, Dec 11, 2026). In a game whose art is made in PixelLab, no generations are spent until Keegan has signed off on exactly which pieces they are for and about how many generations each will use. A job or thread never starts PixelLab art without that sign-off naming the pieces. Spending is tracked on the studio's one PixelLab budget sheet.
- **Every drawn picture is used** (set Dec 19, 2026, after Sarah's Sim had 34 finished pictures switched off and 28 chore pictures never wired in). A picture (a sprite, prop, pose, tile or piece of scenery) is wired into the game in the same job that draws it, the same way as frames (Animation, Every drawn frame plays). If it truly can't be wired yet, it goes on an **Unused art** list in the game's `bible.md` To do with the reason, until it shows in the game.
- **Small image files** (phone games, set Dec 19, 2026). Every picture a phone game ships is saved as a palette PNG, the smallest kind, and the full-size original is kept outside the build. Sarah's Sim went from 10.3 MB to 5.5 MB this way. Each phone game's `bible.md` sets a size limit for its build, and the game's check warns when a build goes over it. PC games skip the limit: their clean-up already cuts each picture to the palette (`pc-games.md`, How PC art is made).
- Mockups are still images by default. Something playable or in-engine only when Keegan approves it first.
- Every finished asset is saved with its drawing code, so fixes and remakes never start from scratch.
- Direction is set at the style level, not sprite by sprite. Claude designs new sprites within the rules without asking; only new style rules go to Keegan.
- For generic pieces (floor and wall tiles, basic props), check for a free CC0 asset first (OpenGameArt, Kenney), recolor it to the palette, and draw one only when nothing fits. Characters and monsters stay custom.

## Before a game's first build

Set Nov 23, 2026, after Rushlight's slice was built from rules alone and came out far below Black Lantern's look.

- **Reference sheet first.** Before a game's first sprite is built, the Designer draws a reference sheet at the Quality bar and Keegan approves it: the player character's portrait and map sprite, one other person, and one enemy, with the game's palette as hex codes. Every later sprite is checked against it side by side.
- **Mockups in the real frame.** A look mockup is drawn at the game's real canvas size, inside the shell, at 375 × 667, with the real fonts and text sizes, so what Keegan approves is what gets built.
- **Approved looks are the bar, not a sketch.** The Developer matches the approved mockup's light, dressing and text sizes. Simplifying is fine; going flatter is not.

## Craft

- Detailed pixel art with Stardew Valley's craft: proportions, animation, big heads and chunky bodies. Not chunky 8-bit.
- Dark outlines and hard shading on the shadow side. A light rim on the lit edge for portraits and battle sprites only; map sprites skip it.
- Maps: Stardew-style 3/4 top-down. You see building fronts and faces.
- Maps are lit (set Nov 23, 2026): every map has a light direction, a shadow under each building, prop and character, and light sources (lamps, windows, fires) that glow at dusk and night. Daylight maps still shade; nothing is flat fill.
- Maps are dressed (set Nov 23, 2026): no stretch of bare floor wider than about 3 tiles on screen. The ground varies (worn paths, puddles, moss, cracks), props break up open space, and the edges are framed with trees, walls or buildings, so the screen never ends on blank ground. A game whose bible bans texture (Life After) does this with flat shapes and tone, not grain.
- Maps are alive (set Nov 23, 2026): something on every map moves besides you, such as smoke, birds, a dog, a flickering sign or grass in the wind, and places where people would be have people in them, even if they don't talk. Night maps too.
- People pop (set Nov 23, 2026): every person and prop has a soft shadow under it, and the ground people walk on is a tone apart from their clothes, so a sprite never melts into the floor.
- No twins (set Nov 23, 2026): two enemies of the same kind on one screen never look the same. They differ by parts: face, clothes, gear or wounds.
- Scale "Wide": 16 px tiles, characters in a frame of about 14 × 26 px.
- Portraits: 64 × 64 in the dialog box.
- Talking: a two-frame mouth flap at 140 ms a frame, in bursts while text types, then a rest.

## Quality bar

Set Nov 23, 2026 from Keegan's Rushlight sprite review (reference: Rushlight's `sprite-upgrade-rough-v2`, six species as portraits, map sprites and battle back views). Every character, creature and portrait meets all of these before it ships.

- **Volume.** Every rounded part (head, muzzle, ears, limbs, body, clothes) is shaded from its shape with one light from the upper left, in a ramp of at least four tones: light, base, shade, deep. No part is a flat fill with one dark stripe.
- **Texture that follows form.** Fur, feathers, spines and cloth break the silhouette where they would (tufted cheeks and crowns, spiky edges, frayed hems) and clump in the shade.
- **Selective outline.** The dark outline sits on the shadow side and the bottom. On the lit side the outline is a dark tone of the part's own color, so edges stay crisp without looking traced.
- **Rim and backing.** Portraits and battle sprites get a soft rim of light on the lit edge. A portrait sits on a lit backing that its outline reads against.
- **Real gear.** Clothes read as clothes: collars, seams, folds, straps, buckles, quilting. A trade or role shows in what they wear and carry.
- **Map sprites count too.** At 14 × 26 they still get three tones, separate arms with hands, a belt, and boots with a highlight.
- **Checked side by side.** A new sprite is shown next to the reference sheet at the same zoom before it's approved. If it looks flatter than its neighbors, it isn't done.

## Checks before art is shown

Set Dec 18, 2026 (Keegan's call), after pieced-together art (a head from one picture on a body from another) reached Keegan with mismatched faces, skin and necks more than once. It applies to every game and to all art: drawn in code, PixelLab, redrawn, resized or pieced together, from the Designer or the Developer.

Before a sheet, mockup or new picture is shown to Keegan or put in a game, it passes four checks:

1. **Color match (measured).** Every skin and hair color on the body is one of the face's own skin and hair colors. Parts that are recolored in the game (skin, hair, clothes) use the same ramp on every piece.
2. **Joins line up (measured).** At every seam (neck, waist, wrists, a head on a body, a prop in a hand), the edges are compared row by row and line up within 1 pixel. There is no dark band, gap or stray speck along the join.
3. **Matches the game.** A person or creature is compared with how it looks in the game right now (the standing figure at the same size, or the approved reference sheet), so faces and proportions stay the same character.
4. **Seen at real size.** It's looked at the size the game shows it (each zoom the game uses, such as 1x, 2x and 3x), not only blown up.

Every sheet carries a **confidence line** under it: High, Medium or Low, with the checks that passed and the weak spot named, for example "High: colors and joins measured; face match by eye." Checks 1 and 2 are measured; when the weak spot is 3 or 4 (judged by eye), the line says so.

## Animation

Set Nov 23, 2026. Animation is a system, not a per-sprite job, so quality can't drift.

- **One body rig per game.** Every character is built from the same parts (head, body, arms, legs, plus ears, tail or spines) on the same frame. Poses move those parts, so a new species or outfit swaps parts and inherits every animation.
- **Timing table**, shared by every game:

| Move | Frames | Timing |
| --- | --- | --- |
| Walk | 4 beats: step, pass, step, pass (2 drawn steps and the standing pose) | one beat per half tile |
| Idle | a 2-frame breath | every 2–3 s, 300 ms a frame |
| Blink | 1 frame, eyes shut | every few seconds, 150 ms |
| Talk | 2-frame mouth flap | 140 ms a frame, in bursts while text types |
| Hit (battle) | 3 frames: flinch, hold, recover | 80 ms, 160 ms, 120 ms |
| Attack (battle) | 3 frames: wind-up, strike, settle | 120 ms, 80 ms, 160 ms |
| Pose change | 1 in-between frame (stand to sit, sit to lie, and back) | 120 ms |

- **Nothing stands frozen** (set Dec 19, 2026). Every character, creature and pose on screen moves a little:
  - Every still picture (a pose, a standing figure, a resting cat) gets the code idle: a 1 px breath bob every 2–3 s and blinks where it has a face. This costs no drawing.
  - A pose where the hands or body do a job (typing, stirring, eating, washing) also gets a drawn second frame, so the job looks done, not paused.
  - Changing pose (standing to sitting, sitting to lying, and back) shows one drawn in-between frame for 120 ms instead of snapping. It's drawn once per body rig, so every outfit and character inherits it.
- **Every drawn frame plays.** A batch of frames is wired into the game in the same job that draws them. If a frame truly can't be wired yet, it goes on an **Unused frames** list in the game's `bible.md` To do with the reason, and the contact sheet marks it red until it plays.
- **Specs list their animations.** Every feature spec has a short **Animation** section: what moves, how many frames, the timing (from the table above, or a reason to differ), and whether each is drawn or code. The Developer ticks each line against the contact sheet before the feature is done, and the rules check confirms it.
- **PixelLab frames** (games whose art is made in PixelLab, per `pc-games.md`, How PC art is made, or their bible). Every frame starts from the approved still of that character or pose, with the same body, face and outfit layers, so nothing drifts between frames. A new kind of move (a walk, a pose's second frame, an idle) is piloted on 1–2 bodies first. The full batch waits for Keegan's OK on the pilot and its gen count. The usual PixelLab sign-off rule still holds: no gens are spent until Keegan has signed off on exactly what they're for.
- **Contact sheet every build.** The build check draws every sprite in every frame, side by side, into one image. Keegan reviews that sheet, not the game, to spot anything off model or missing a frame.
- **Reference strips.** Each approved character's frames are filed with its drawing code (Asset Library), so a remake starts from them.

## Color

- Each game has its own base palette, listed in its `bible.md`. Each region or case adds a few accent colors.
- Shared across games: SAN pink `#ff4fa3` and SAN cyan `#3ff0e8` mark low sanity, so it reads the same everywhere.
- A game may show low SAN its own way instead (set Nov 21, 2026). Its `bible.md` then names the signal and keeps it readable: text, the HUD, enemies and usable things are never hidden. Life After uses phantoms and SAN grit, and uses cyan for usable things.

## Fonts and sound

- Google Fonts only: Press Start 2P (headings, UI) and VT323 (body text). No other outside assets.
- No sound or music.

## Shared Shelf

The [Shared Shelf](https://claude.ai/artifact/Jmv2FBeGHXczqy7juZW8dL) holds art any game can use: generic props, tiles, lighting, seasonal pieces.

- Shared pieces are drawn with palette slots instead of hex codes, so each game paints them in its own palette.
- Add-only: nothing is changed or deleted. A fix goes in as a new version beside the old one (v2 beside v1), and each game names the versions it uses.
- A piece moves to the shelf only when it fits any setting and nothing ties it to one game's theme. Claude flags candidates and Keegan approves.
- Names are `game-kind-name-vN` (for example `shared-props-bench-v1`). Kinds: ui, sprites, portraits, icons, tiles, props, effects, mockups.
