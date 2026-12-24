# Spec 018: Tell Keegan

Status: approved by Keegan, Dec 24, 2026, with mockup `tell-keegan-v1`. **For January, not before Christmas** · Written 2026-12-24 by the Game Designer · Game: Sarah's Sim · To do: Tell Keegan

## In plain words

When something looks off, or she has an idea, Sarah opens the menu, taps **SETTINGS**, then **TELL KEEGAN**. She types a line if she feels like it, picks which of her last three screens to show, and taps **SEND A PICTURE**. The iPhone's own share menu opens with one picture. She picks Messages and Keegan, and it goes as a normal text.

Her note and the details that help fix a bug (game version, where she was, the time) are printed under the picture, so everything arrives together. Nothing sends without her. There's no account, no form and no server.

Mockup: `mockups/tell-keegan-v1.png` (the Settings row, the Tell Keegan card, and the picture Keegan gets). It's drawn over the real game. No PixelLab gens.

## Bible sections this spec relies on

- `bible.md`, Art, Menu surface (the cream card, rose picked row).
- `bible.md`, Controls and screen (touch only; every card opens and closes by tap).
- `bible.md`, Saves, Delivery (her private copy, played from the Home Screen).
- `specs/013-sound.md`, Part F (the Settings card this row joins).
- `studio-bible/ui.md`, Readable text and Menus; `studio-bible/art-style.md`, Specs list their animations.

## Part A: the row

1. Settings gets a fourth row, **TELL KEEGAN**, under BIGGER TEXT, with a speech bubble and heart icon and an arrow. It opens the card in Part C.
2. It shows in every mode and every build, so Keegan can test it on Dev.
3. The Guide's Getting around page gets one line: "Something look off? Menu, Settings, Tell Keegan."

## Part B: her last three screens

By the time she reaches the card, the problem is covered by menus. So the game remembers what she was just looking at.

1. It keeps up to three pictures, newest first, each with its screen's name and the facts in Part D taken at that moment.
2. It takes one when she opens the Start menu (the screen as it was just before) and one when she leaves a full screen such as Style, Creator, Cooking, a chore, a gig, the memory book or the street (as it was just before it closed).
3. It never takes one of the Start menu, Settings, or the Tell Keegan card.
4. A new picture of the same screen replaces that screen's older one, so the three are always different screens.
5. The pictures are the whole game screen exactly as drawn, buttons and all. This isn't the room camera's clean picture.
6. They live in memory only. They're never saved, never in a backup or the memory book, and are gone when the game closes.
7. Copy the screen once at those moments, never every frame. Keep them at the game's own size (240 px wide), and reuse the same three canvases so memory doesn't grow.

## Part C: the card

Top to bottom, as in the mockup:

1. "Something look off, or have an idea?"
2. **WHAT HAPPENED?**, marked "if you like": a box for up to 120 characters, three lines. Tapping it brings up the phone's keyboard through a real text field over the box, the way Search does it (`search.js`), with type at 16 px or bigger so the iPhone doesn't zoom the page. Autocorrect and capitals are on here. The box sits near the top so the keyboard never covers it.
3. **WHICH PICTURE?**: the pictures side by side, newest first and already picked. A tap picks one: rose edge and a check, with the others faded. With only one or two pictures, the row is centered with no empty slots.
4. "Your note goes on the picture, with a few details that help Keegan fix it." On a short screen (under 380 game px) this line is left out to make room.
5. **SEND A PICTURE**, the one rose button. It works with an empty note.
6. BACK returns to Settings. Her note stays if she comes back before closing the game.

At Bigger text the card may scroll by drag, but SEND A PICTURE is always on screen.

## Part D: the picture

One PNG, 720 px wide: the chosen screen at three times its size with crisp pixels, then a cream strip below it. The strip never covers the game.

1. **Her note** in large type, left out if it's empty.
2. **The small print**, for whoever fixes the bug:
   - mode, home, floor, zoom, wall view, game day and time;
   - the real date and time, and the build id (`SS.BUILD`);
   - screen size and sharpness, Bigger text if on, and whether it's running from the Home Screen or a browser tab;
   - the last error the game hit since it opened (first 120 characters and how long ago), or "none".
3. The game keeps no error log today. Add a small listener for errors and failed promises that remembers only the latest one, in memory. It must never show her anything or stop the game.
4. No save data, web address or phone details beyond this list are included.

**Why it's all on the picture:** the share menu can take a picture plus separate text, but each app decides what to do with the text. Printing it on the picture means the note can't get lost.

## Part E: sending

1. **Have the picture ready before she taps.** The iPhone only opens the share menu straight from a tap. Make the PNG when the card opens, and again when the pick or the note changes, so the tap only has to open the menu. If it isn't ready yet, the button waits, greyed.
2. **Use the shared code:** `StudioBackup.saveFile` in `engine/backup.js`, which the camera and backups already use. File name `tell-keegan-YYYY-MM-DD.png`.
3. **Tell a cancel from a failure.** Today `saveFile` answers "cancelled" for any error. Make it answer "failed" when the error isn't the phone's own cancel (`AbortError`), and check that the camera and backups still behave.
4. **What she sees after:**

| What happened | What the game does |
| --- | --- |
| Shared | Card closes to the home. Toast: THANK YOU! |
| She closed the share menu | Nothing. The card, note and pick stay as they were |
| It failed | Toast: THAT DIDN'T WORK, "Take a screenshot and text it to Keegan instead." The card stays |
| No share menu (a computer) | The picture downloads. Toast: PICTURE SAVED |

"Shared" means she finished in the share menu. The game can't tell which app she picked or whether the text arrived, so it never says SENT.

5. **Who it goes to:** she picks Keegan herself. No phone number or address goes in the game, the private file or this repo.
6. **Offline:** the card works. Messages handles the sending.

## Part F: phone check first

Apple's phones have let web pages share files since iOS 15, and the game's camera and backups already do it. But the changelog lists the share menu as **not tested on a real phone**, and nothing found on Dec 24 confirms it for a game opened from the Home Screen. So before building the card:

- On an iPhone, open the game **from the Home Screen icon**, take a picture with the room camera, pick Messages and text it. Then do it again without closing the game, because older iPhones could get stuck on the second share.
- If it works, build this spec as written.
- If it doesn't, stop and tell the Designer. The fallback is saving the picture to Photos for her to text.

## Animation

- The card opens and closes like Settings, with no motion of its own.
- The picked picture's edge and check appear at once.
- SEND A PICTURE shows the same press look as other rose buttons. Nothing else moves. All code, no new frames.

## Saves

Nothing is saved, so no save changes and no upgrade step.

## Testing

- `npm run check` at 430 × 932, 375 × 667, 375 × 550 and 320 × 480, at both text sizes: the row opens the card, each picture can be picked, typing works, BACK works, and SEND is on screen.
- After Home, Style, then the menu, the pictures are Home and Style, newest first, with no menu in them. A fourth screen drops the oldest.
- With a stand-in share menu: shared, cancelled, failed and missing each do what the table says. The share call happens inside the tap, and the file is a PNG 720 px wide.
- A long note of 120 characters wraps inside the strip. An empty note leaves no gap.
- A forced error shows up in the small print and nowhere else.
- 600 random presses with the card open.
- **On a real iPhone, from the Home Screen:** send one to Keegan with a note and one without.

## Handling what she sends

Her pictures show her private copy, so they never go in this public repo, a PR or the mailbox. Keegan drops them in the project chat, and the bug is written up in words.

## Claude defaults (Keegan can change any of these)

- Three pictures, 120 characters, and the words on the card.
- The row is in Settings only, not on the title screen or the top bar.
- Her save file isn't attached. If a bug needs it, she can use MAKE A BACKUP and text that file.
