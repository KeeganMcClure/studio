# PC games

House rules for a game its `bible.md` names as a PC game. Set Dec 5, 2026, when Keegan moved Rushlight to PC (Rushlight is the first). Every other file in `studio-bible/` still applies to a PC game. Where this file and another one differ, this file wins for PC games, and each place is listed under What this replaces.

## Platform

- A PC game plays in a desktop web browser, opened from the studio launcher. Nothing to install.
- Mouse and keyboard come first. A game controller works on every screen too.
- No GBA shell and no on-screen buttons.

## Screen

- The game draws on a canvas **640 × 360** (16:9), scaled up by whole numbers with crisp pixels: 2× in a 1280 × 720 window, 3× at 1920 × 1080, 4× at 2560 × 1440.
- A window of any other shape gets dark bars around the canvas. The canvas is never stretched unevenly or blurred.
- Smallest supported window: 1280 × 720. Nothing may be cut off at any supported size.
- Before every release, check at 1280 × 720, 1366 × 768, 1920 × 1080 and 2560 × 1440.

## Controls

Every screen can be played start to finish with the mouse alone (plus the keys below for shortcuts), and with a controller alone.

| Job | Mouse | Keyboard | Controller |
| --- | --- | --- | --- |
| Pick, confirm, talk | Left click | Enter or Space | A |
| Back, cancel | Right click | Esc | B |
| Move the cursor or camera | Point; drag or screen edge pans | Arrows or WASD | Left stick or D-pad |
| Previous / next (each game says what) | Wheel over a list | Q / E | LB / RB |
| Menu | Menu button on screen | Esc on the map | Start |
| Cycle the lead or the selected character | Click their card | Tab | Select (View) |
| Action shortcuts | Click the button | Number keys 1 to 9 | Shown on the button |

- **Hover tells you.** Anything with detail (a person, enemy, item, square or button) shows a tooltip when the mouse rests on it or the controller cursor lands on it. Nothing important lives only in a tooltip: the same facts are one click away.
- **Prompts follow the device.** Button hints on screen show the device used last: key letters after a key press, controller buttons after a pad press, nothing extra for the mouse.
- **Keys can be rebound** in the game's settings. Controller buttons follow the standard layout.
- Holding a direction repeats it in menus, as in `controls.md` (once, again after 320 ms, then every 85 ms).

## Art and text

- **Scale "PC Wide":** 32 px tiles. Characters are drawn at a design size of about 34 × 50 px, about twice the detail of the phone's 14 × 26 map sprite. Portraits stay 64 × 64, drawn at 1×.
- **Mockups in the real frame:** a look mockup is drawn at 640 × 360 and shown at 1920 × 1080 (3×), with the real fonts and text sizes.
- **Text sizes on the 640 × 360 canvas:** Press Start 2P at 8 px for headings and names; VT323 at 13 px or more for text you read, 11 to 12 px only for labels and the key help line.
- **More animation than on the phone,** because still sprites look stiff at this size. At least: idle breathing and blinks for every character, walking that faces the way it moves (4 ways), attack, hit and fall frames, and moving scenery on every screen (smoke, fire, leaves, water). Each game's bible can add more.
- Everything else in `art-style.md` and `ui.md` holds: the Quality bar, lit, dressed and alive maps, Screen craft, the menu surface, the dialog box layout. How the art is made is the next section.

## How PC art is made

Set Dec 5, 2026, after Keegan's PixelLab tests (a badger kill and a rat hit in the close-up frame, and a hare crossbowman grid sprite) came out well above the code-drawn versions. Keegan picked PixelLab for all of a PC game's art.

- **PixelLab draws the art.** Characters, creatures, close-up busts, portraits, props, tiles and scenery are made with PixelLab (pixellab.ai), an AI pixel art tool, on Keegan's account. Phone games stay drawn in code unless their bible says otherwise (Sarah's Sim, Dec 5, 2026).
- **One style.** Every request uses style images: the game's approved mockups and its approved PixelLab art, with the game's style line (its bible says which). Each new piece is checked side by side with the game's reference sheet before it's used.
- **Clean-up.** Each image is cut to the game's palette, stray single pixels are removed and the outline is checked against `art-style.md` (dark outline, hard shadow side, no dither or speckle), by hand or by a small clean-up script.
- **Code still draws** the UI and text, hit effects (flashes, slashes, damage numbers), light and shadow, moving scenery effects, palette swaps for looks and variants, and anything simpler to draw than to request.
- **Saved with its recipe.** Each image is saved as a PNG in the game's `assets/`, with a recipe beside it: the prompt, style line, style images, seed and clean-up steps, so a fix or remake starts from the recipe, never from scratch. This replaces "saved with its drawing code" for PixelLab art.
- **Image files are allowed** in a PC game, as long as they are its own art. Fonts stay Google Fonts only.
- **The key stays secret.** The PixelLab API key never goes in the repo, a bible, a spec, memory or chat. Whoever generates art uses Keegan's key from a safe place and says how many generations a job will use first, then waits for Keegan's sign-off (`art-style.md`, How art is made). Keegan's plan sets the budget.

## Code

- A PC game keeps its own code in its `src/` and does not read `engine/`, so a PC change can't break a phone game and the other way round (Rushlight split off Dec 5, 2026).
- When a second PC game needs the same part, that part moves into a shared place for PC games, the same way `engine/` grew.
- The spoiler wall holds as in `studio.md`.

## Saves and the launcher

- Saves follow `saves.md`, kept in the computer browser's storage. Save export and import stays.
- On the launcher shelf, a PC game's cover carries a small **PC** tag. On a phone, tapping it says it plays on a computer instead of opening.
- A game's earlier phone build can stay on the shelf as a frozen copy: one self-contained file, never updated, with its own saves (Rushlight's phone slice, set Dec 5, 2026).

## Playtests

- Before Keegan plays, the Developer puts each new or changed screen side by side with its approved mockup at 1920 × 1080 (in place of 375 × 667).
- Keegan plays PC builds on the computer, with the mouse and with a controller.

## What this replaces

For a PC game only:

| File and section | Phone rule | PC rule |
| --- | --- | --- |
| `studio.md`, Platform and tools | PWA with GBA controls, from the iPhone home screen | Desktop browser, mouse, keyboard and controller |
| `studio.md`, Shared engine | Anything two games could use goes in `engine/` | Own code in `src/` (Code, above) |
| `studio.md`, Playtests | Side by side at 375 × 667 | Side by side at 1920 × 1080 |
| `controls.md`, all | GBA shell, 240-wide canvas, phone buttons, iPhone SE | Screen and Controls, above |
| `art-style.md`, Before a game's first build | Mockups at 375 × 667 in the shell | Mockups at 640 × 360 shown at 1920 × 1080 |
| `art-style.md`, Craft | Scale "Wide": 16 px tiles, 14 × 26 characters | Scale "PC Wide": 32 px tiles, about 34 × 50 characters |
| `art-style.md`, How art is made | Drawn in code, no image files, no pixel art tool | Drawn with PixelLab, cleaned up, saved with its recipe (How PC art is made, above) |
| `studio.md`, Platform and tools | All art is drawn in code | PixelLab art (How PC art is made, above) |
| `ui.md`, Screen craft | Strips fit at 320 × 480 | Everything fits at 1280 × 720 |
| `ui.md`, Menus | D-pad or tap a row | Click, keys or controller |
