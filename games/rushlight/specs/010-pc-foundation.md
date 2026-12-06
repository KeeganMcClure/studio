# Spec 010: PC foundation (the split, the frame, input and saves)

Status: approved (Keegan's picks Dec 5, 2026; merged under the PC rework's merge-as-you-go rule) · Written 2026-12-05 by the Game Designer · Game: Rushlight · To do: PC rework, The PC build plan, step 1

## In plain words

The first build of the PC rework. It doesn't add any gameplay. It moves Rushlight onto its own feet as a PC game, so every later PC spec has somewhere to land:

- **a frozen phone copy:** today's phone slice is saved once as one file and stays on the launcher for phones, never rebuilt;
- **the split:** Rushlight copies the shared `engine/` parts it uses into its own `src/` and stops reading `engine/`, so a PC change can't break Black Lantern (or the other way round);
- **the PC frame:** a 640 × 360 canvas scaled up crisp to fit the window, with no GBA shell;
- **PC input:** mouse, keyboard and controller on every screen, with hover tooltips, button hints that follow the device and keys you can rebind;
- **saves:** the first PC save step;
- **the launcher:** a PC tag on Rushlight's cover.

When it's done, the game runs in a desktop browser with the mouse, keys or a controller, ready for the next PC specs. Nothing goes on the shelf as a PC build until every screen has its approved PC look (section 5).

## Bible sections this spec relies on

| Source | Section | What it sets |
| --- | --- | --- |
| `studio-bible/pc-games.md` | All | Platform, the 640 × 360 screen, controls, hover, prompts, rebinding, own code, saves and the launcher, playtests |
| `studio-bible/launcher.md` | All | `game.json`, the shelf, the PC tag, frozen copies |
| `studio-bible/saves.md` | All | Save rules, export and import |
| `games/rushlight/bible.md` | Tech → Screen and controls; Code; Saving; Builds | Rushlight's own keys, the split, PC saves, the Dev entry and the frozen phone copy |
| `games/rushlight/bible.md` | Process → Playtest checklist | The PC checks |
| `games/rushlight/bible.md` | Art → PC look | The canvas and text sizes |

## What is built today

The phone slice (specs 002–008) on the launcher's Dev shelf: Black Lantern's GBA shell, a 240-wide canvas, touch and GBA buttons, and these shared files read from `engine/`: `studio.js`, `shell.js` and `shell.css`, `input.js`, `move.js`, `clock.js`, `light.js`, `party.js`, `seed.js`, `roll.js`, `battle.js`, `patrol.js`, `pixgrid.js`, `rig.js`, `hud.js`, `parch.js` and `parch.css`, `shelf.js`, `dialog.js`, `menu.js` and `nearest.js` (from `src/index.html`, Dec 5, 2026). `npm run check` also runs `engine/tools/sync-shared.js check`. (The Developer checks the code first; anything added since is copied too.)

## 1. The frozen phone copy (first, before anything changes)

- Build today's slice from `main` and save the one self-contained file as `games/rushlight/phone/index.html`, with a short `README.md` beside it: what it is, the commit it was built from, and that it is never rebuilt or edited.
- `game.json` gains a second entry for it, shown on the shelf as **Rushlight (phone slice)** with the current cover. It opens only on phones; on a computer the launcher shows only the PC build. It keeps the `rl.` save keys, so the saves already on Keegan's phone keep working.
- The launcher change to read the second entry is the Developer's (`launcher/`), with a line in `studio-bible/launcher.md`'s `game.json` table if the field is new; that one line goes to Keegan as a bible change in the same PR.

## 2. The split from `engine/`

- Copy each shared file Rushlight uses into `games/rushlight/src/pc/` with its name unchanged, and point `index.html` and the build at those copies. Nothing under `src/` reads `engine/` afterwards.
- `shelf.js` and `dialog.js` stay hand copies of their sources and are never edited here. Rushlight keeps its own `src/pc/shared-sources.json` with their versions and fingerprints, and `engine/tools/sync-shared.js` learns to sync and check a game's own copies too, so a Shared Shelf update can still reach Rushlight on purpose (and only on purpose).
- `npm run check` stops calling `engine/tools/sync-shared.js check` for the engine's copies and checks Rushlight's own instead. Black Lantern's checks stop building Rushlight.
- Copied files may now change freely for PC. Each copy's first line says where and when it was copied: `// Copied from engine/<file> on <date> for the PC split (spec 010). Rushlight's own copy from here on.`
- Window names stay (`RL`, `RLG`, `RLS`, `RLA`, `SHELF`, `BLD`).

## 3. The PC frame

- **Canvas 640 × 360**, scaled by the biggest whole number that fits the window (2× at 1280 × 720, 3× at 1920 × 1080, 4× at 2560 × 1440), centered, with dark bars around it. Never stretched unevenly, never smoothed.
- **No GBA shell** and no on-screen buttons.
- **Small windows:** below 1280 × 720 the canvas still draws at the biggest whole number that fits (1× if need be), with a one-line note at the top: "Rushlight plays best at 1280 × 720 or bigger." It never cuts anything off.
- **Full screen:** F11 (the browser's own) works; Settings also has a Full screen row, and Alt+Enter toggles it.
- **Fonts:** Press Start 2P at 8 px for headings and names, VT323 at 13 px or more for text you read, 11 to 12 px for labels and the key help line (`studio-bible/pc-games.md`).

## 4. PC input

- **The studio table** (`studio-bible/pc-games.md`, Controls) on every screen: left click / Enter / Space / A confirms; right click / Esc / B goes back; arrows or WASD / left stick or D-pad move; wheel, Q / E, LB / RB for previous and next; Esc on the map or Start opens the menu; Tab or Select cycles the lead; number keys 1 to 9 are action shortcuts.
- **Mouse:** every button, row and square can be clicked; hovering highlights it. The cursor is a small pixel pointer drawn on the canvas at the canvas's scale.
- **Controller:** the browser's Gamepad API, standard layout. A pad press shows a cursor where the mouse has none (the selection highlight on menus; a square cursor on maps).
- **Prompts follow the device:** every button hint shows the last device used (key letters after a key, pad buttons after a pad press, none for the mouse), switching the moment another device is touched.
- **Hover tells you:** one shared tooltip. Anything with detail (a merc, an enemy, an item, a square, a button) registers a short tooltip that shows after the mouse rests on it for 0.4 seconds, or as soon as the controller cursor lands on it. Nothing important lives only in a tooltip.
- **Holding a direction** repeats in menus: once, again after 320 ms, then every 85 ms.
- **Rebinding:** Settings → Keys and Settings → Controller list every action with its binding; pick one and press the new key or button. Clashes swap. A Reset row puts the defaults back. Bindings save in `rl.settings` (section 6).
- **Touch:** dropped for the PC build. (The phone copy keeps it.)

## 5. When the PC build starts and shows (Keegan's pick, Dec 5, 2026: hold until every screen is drawn)

- **No old screens in the PC frame.** The Developer starts the PC build plan only once every row in the bible's Screens list has an approved PC mockup (and Sarah's Sim has shipped, as the PC rework's To do line says). Then every screen is built straight to its PC look; no phone layout is ever shown inside the PC frame.
- **Hidden until done.** The plan's builds still land on `main` one PR at a time, but the PC entry stays off the shelf (`channels` empty) until the last step of the build plan is built. Until then the phone slice is what the shelf shows.
- **So this spec's own checks** run on the screens as they stand in the build when it is made; the side-by-side check against mockups happens screen by screen in the specs that build each one.

## 6. Saves

- **Keys:** `rl.run`, `rl.ledger` and `rl.draft` carry, plus a new **`rl.settings`** for keys, controller, close-ups, full screen and the end-turn check. Settings survive a wipe.
- **The first PC save step** bumps the save version by one. It marks the save as a PC save; later PC specs add their own steps, starting with spec 009's fight state. There is no step up from a phone save (below).
- **Phone saves and codes (Keegan's pick, Dec 5, 2026: fresh start on PC):** the PC build never loads a phone save. A phone-era `rl.run` found in the browser (no PC mark) is left alone and ignored: the title shows New run, not Continue, and the phone copy can still use it. Importing a phone save code shows: "That code is from the phone slice. Phone runs stay in the phone slice; start a new run here." The ledger and bestiary start fresh too.
- Export and import carry (Start → Export, title → Import).

## 7. The launcher

- Once the PC entry shows (section 5), Rushlight's cover carries the small **PC** tag. On a phone, tapping it says "Rushlight plays on a computer" and offers the phone slice instead.

## Checks

- `npm run check` builds the PC file and checks it at 1280 × 720, 1366 × 768, 1920 × 1080 and 2560 × 1440: loads, no errors, nothing cut off, every button on screen and working.
- Three input passes, each walking the slice's screens: mouse only, keyboard only, and a simulated controller only. Then 600 random inputs mixed across all three.
- A run saved mid-way reloads; a fresh save works; a phone-era save in the same browser is ignored and left untouched, and a phone save code is refused with the message.
- New runs on 3 seeds generate cleanly.
- The phone copy opens on a phone-sized window from the launcher and its saves still load.
- Black Lantern's own `npm run check` still passes with Rushlight gone from `engine/`'s users.

## Left out (later steps of the build plan)

- The squad walking on sites, unseen (spec 011).
- Grid fights (spec 009).
- PC sprites and animation, close-ups and the PC screens (they wait on approved art).

## Questions

1. How screens without a PC mockup show: answered Dec 5, 2026, hold the PC build until every screen is drawn (section 5).
2. Whether the PC build accepts a phone save code: answered Dec 5, 2026, no, fresh start on PC (section 6).
