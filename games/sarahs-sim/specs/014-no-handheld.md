# Spec 014: No handheld (the game fills the phone)

Status: approved by Keegan, Dec 8, 2026 (Mountain time) · Written 2026-12-08 by the Game Designer · Game: Sarah's Sim · To do: No handheld

## In plain words

Sarah's Sim drops the pink handheld (the GBA-style shell) around the game. The game fills her phone, from just below the Dynamic Island down to just above the home bar. Every game pixel is drawn the same size, so outlines in the new PixelLab art come out clean and even. Everything the handheld's buttons did can be done with a tap.

Mockup: `mockups/shell-off-v2.png`, rendered from the real game with all the PixelLab art turned on, on an iPhone 15 Pro Max screen (430 × 932). Left: now. Right: this spec.

## Why (the numbers behind it)

- The game draws 240 game pixels wide and is stretched to fit. Inside the handheld on her phone, each game pixel becomes 4.7 phone pixels. A phone can't show part of a pixel, so some come out 4 wide and some 5. Outlines and eyes look a little uneven.
- With no handheld and the game a whole 5 phone pixels per game pixel, every pixel is the same size. The room is also 6% bigger, and the view is 20% taller (503 game pixels tall instead of 418).
- Sarah plays by touch (bible, Controls and screen). The menu, turn and walls already have on-screen buttons.

## Bible sections this spec relies on

- `bible.md`, Controls and screen (touch first, no L or R, target screen), changed by this spec's PR.
- `bible.md`, To do, Dates to Christmas: features merge by Dec 19 and are tested Dec 20 to 22.
- `studio-bible/controls.md`, Shell, Buttons, Keyboard, Target screen. This spec is a **named exception** to Shell ("every game plays inside the GBA-style shell") for Sarah's Sim only. Other studio games keep the shell.
- `studio-bible/art-style.md`, crisp pixels.
- `specs/011-guide-and-tips.md` (Guide words that name buttons).

## Part A: no handheld

1. Sarah's Sim shows no handheld: no shell body, no bezel, no brand strip, no D-pad, A, B, Select or Start. The game screen fills the page inside the phone's safe area (clear of the Dynamic Island and status bar at the top, and the home bar at the bottom), on any phone.
2. The space outside the game (the safe areas and any side edges) is painted the game's own night color (`#22171f`, bible Palette, Outside the room), so it reads as one screen, not as bars.
3. The shared shell stays exactly as it is for every other game. Sarah's Sim turns it off with its own switch. *Claude default:* a `data-shell="off"` flag on the screen, read by `engine/shell.js`, like the existing `data-shoulders="off"`.
4. The keyboard still works for testing on a computer (arrows, Z, X, Enter, Backspace), as in `studio-bible/controls.md`, Keyboard.
5. The handheld's brand strip ("SARAH'S SIM", "FOR SARAH" and its light) goes with it. Nothing replaces it (Keegan, Dec 8).

## Part B: sharp pixels

1. The game stays 240 game pixels wide. It's drawn at the largest **whole** number of phone pixels per game pixel that fits the width (CSS width × device pixel ratio ÷ 240, rounded down), centered, with the rest of the width as plain side edges.
2. If a whole number would leave more than about 10% of the width empty, the game fills the width instead (as today). On her iPhone 15 Pro Max this gives exactly 5 phone pixels, 400 of the 430 points wide. On an iPhone SE it gives exactly 3, 360 of 375.
3. The height still fills the screen top to bottom (the 560 game-pixel cap stays), so the room view, top bar and tray reach the safe-area edges.
4. Taps land where she taps after the change (the tap math uses the canvas's real size and place).

## Part C: everything by tap (no buttons needed)

1. Anything that only B, Start, Select, A or the D-pad could do gets a tap. Every screen, card, menu, picker and minigame can be closed or backed out of by tap. Nothing can leave her stuck.
2. *Claude default:* full screens (Style, Creator, Memory book, Guide, Camera, the street, minigames, cooking, gigs, challenges) get a small **BACK** chip at the top left, in the tray card colors (`#fff6ea`, edge `#e8cdb4`, ink `#6b4250`). Cards and menus close with an × or a tap outside them, whichever already fits each one. If a screen already has a tap way back, it doesn't get a second one.
3. What Select did (turn a piece, cycle walls) stays on the existing TURN and walls buttons. What Start did stays on the menu button (≡). What the D-pad did (pan, nudge a held piece) is two-finger slide and drag.
4. **Known button-only spots** (found by the bug sweep, Dec 8). Each gets a tap:
   - Turning a picked-up group: a TURN button on the group's card, like a single piece's.
   - Turning the person in the Creator: the same ‹ › turn arrows Style has.
   - Changing a print's ink color in Style: tap the ink swatch to cycle it, or a row of ink dots.
   - The walls button on the Camera screen: a walls button beside the close button.
   - Opening the Guide from the challenge board: a GUIDE button on the board.
5. The Guide words that name buttons change (spec 011): "Pinch to zoom, and slide with two fingers." and "The menu button in the corner opens the menu." The home tip becomes "Drag furniture from the tray into the room. The menu button opens the menu, with a Guide."

## Part D: quality of life that comes with it

1. **Zoom in whole steps.** Pinch still zooms freely, but on release it settles at 1×, 2× or 3× (not 1.5× or 2.5×), so zoomed-in art stays as sharp as the rest.
2. **Bigger tap areas for free.** Every on-screen button grows by about 6% with the bigger pixels. No layout change is needed.
3. **The status bar matches the game.** On her Home Screen app, the clock and battery sit over the game's night color, not white or black. *Claude default:* `theme-color` `#22171f` and `apple-mobile-web-app-status-bar-style` `black-translucent` on her standalone page.
4. **The "turn it upright" card stays** for a phone held sideways.

## Part E: search (Keegan, Dec 8)

Mockup: `mockups/search-v2.png`. Keegan approved it Dec 8 and asked for the button to be easy to see and pinned to the far right.

1. **The button:** the Home catalog tray, the yard tray and the Style list each get a search button. It's rose (`#e46f8b`) with a white magnifier, about 22 × 13 game pixels, pinned to the far right of the tray's label line. The page arrows move left of it.
2. **Typing:** tapping it dims the room and drops a search card under the top bar, with a real text field (so the iPhone keyboard opens) and an × to cancel. Results show in that card, above the keyboard, as she types: up to 8 cards, with "‹ ›" if there are more. The keyboard never covers them. Tapping a result takes it like a tray card does (drag or tap to place, wear in Style).
3. **Results in the tray:** tapping the keyboard's search key, or anywhere outside the card, closes the keyboard and shows every match in the tray, across all its tabs. The label line becomes a pink chip `"LAMP" · 7 FOUND` with an × that clears the search. No tab is lit during a search. Tapping a tab also clears it.
4. **What it matches:** any word she types, at the start of a word, with case ignored, in the item's name, its tab name (`chair` finds Seating), its use (sofa, bed, lamp, stove), its holiday (`christmas`), Ours for their real things, and its color names where the item has them. Typing two words finds items that match both. *Claude default:* no spelling fixes.
5. **Where it searches:** Home searches the house catalog, the yard tray searches the yard catalog (pieces, seeds, pots and ground), and Style searches the clothes and hair for whoever she's dressing. Life prices, "Back in December" and locked pieces show just as they do in the tabs.
6. **Kept:** the last search clears when she leaves the tray. Nothing is saved.

## Checks

- `npm run check` loses the tests that need the handheld (D-pad, A, B, Select and Start on screen; the title bar below the status bar) and gains these:
  - At 430 × 932 with a 59 px top and 34 px bottom safe area, the game sits inside the safe area, 400 points wide, centered, at exactly 5 phone pixels per game pixel at device pixel ratio 3. At 375 × 667 at ratio 2, it's 360 wide at exactly 3. At 320 × 480 and 390 × 844 it fills the width.
  - No handheld markup is on the page, and no other studio game changes.
  - **Touch only:** for every screen, card, menu and minigame the game can open, a tap path closes it or backs out to the home, with no key presses at all.
  - The 600 random presses become 600 random taps (plus keys on a computer).
  - Pinch settles at 1×, 2× or 3×.
  - Guide words have no "Start", "Select" or "D-pad".
  - Search: "lamp" in Home finds every lamp across the tabs, "christmas" finds the holiday pieces, Style search finds clothes by name, the results card sits above a 336 px keyboard at 430 × 932, and × clears it.
- A playtest on a real iPhone during the Dec 20 to 22 sweep, by touch only.
  - Tap close to the cats, people and furniture: the right thing is picked, never the floor beside it.
  - With Bigger text on, every small label grows (some are only 5 to 6 game pixels tall).
  - Left open on the home screen for 15 minutes, the phone doesn't get warm or drain fast.

## Part F: sharp words (Keegan, Dec 10, 2026)

Mockup: `mockups/sharp-text-v1.png` (the real tray, now and with sharp words). Keegan picked "try it before Christmas" from the Dec 10 UX review.

1. **Why:** most labels use Press Start 2P at 4 to 6 game pixels, below the 8 it was drawn for, so they smear when the game is blown up 5×. On the tray, 180 reads as 150.
2. **What she sees:** every word in the game (Press Start 2P and VT323) is drawn at the phone's full sharpness, in the same place, size and color as now. Pictures, furniture and people stay whole game pixels, exactly as now. Nothing else on screen changes.
3. **Layers stay right:** a word is covered by whatever covers it today (a card over the tray, a tip over a label).
4. **Safe to switch off:** it sits behind one switch. If it isn't solid by the Dec 19 freeze (checks, the 600 random taps, and the phone test for heat in Checks), it ships off and comes back in January. *Claude default.*
5. Bigger text still works on top of it.

## Later (January, not before Christmas)

- **Thumb reach:** move the floor, walls, turn and menu buttons from the top right down near the tray, where a thumb reaches them one-handed on her big phone. Needs its own mockup first.

## Changes from the spec

The Developer lists anything built differently here, in the changelog.
