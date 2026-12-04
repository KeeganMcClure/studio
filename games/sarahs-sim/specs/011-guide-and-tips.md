# Spec 011: The Guide and first-time tips

Status: draft, for Keegan's review · Written 2026-12-04 by the Game Designer · Game: Sarah's Sim · To do: How-to guide

## In plain words

Sarah gets help right inside the game, in two ways:

- **The Guide:** a new **Guide** row in the Start menu opens a little handbook. At the top, **Try this next** suggests three things she hasn't done yet. Below that, 16 topic tiles each open a short page: a picture of the real screen, three or four numbered steps in plain words, one tip, and a **Try it** button that takes her there.
- **First-time tips:** the first time she opens a screen, one short tip card points at the thing to touch. **Got it** closes it, and **In the guide** opens that topic's page. Each tip shows once, and a switch in the Guide turns tips off or back on.

Nothing in the Guide is ever needed to play, and nothing in it is a secret. It never blocks a screen and never shows during the first-open gift.

## Bible sections this spec relies on

The bible wins over this spec (`studio-bible/studio.md`, Specs).

| Source | Section | What it sets |
| --- | --- | --- |
| `games/sarahs-sim/bible.md` | Guide | The Guide in the Start menu, Try this next, and one first-time tip per screen (Keegan, Dec 4, 2026) |
| `games/sarahs-sim/bible.md` | Overview (reading level); Design pillars | Plain words; cozy, never stressful |
| `games/sarahs-sim/bible.md` | Art → Menu surface | The cream card with the rose border and stitched line; picked rows solid rose |
| `games/sarahs-sim/bible.md` | Decorating → Quality of life | Bigger text, the New things dot |
| `games/sarahs-sim/bible.md` | Saves | Kept once for the whole game, like favorites; backups are a file |
| `games/sarahs-sim/bible.md` | Play → Keegan's notes | Notes are hidden, so the Guide never says where |
| `games/sarahs-sim/specs/001-home-and-decorating.md` | Part A (Start menu); Part G (Bigger text, New things dot) | The Start menu rows the Guide row joins |
| `studio-bible/ui.md` | Screen craft; Menus | Readable text, no cut-off names, cards, room to breathe, rows worked by D-pad or tap |
| `studio-bible/saves.md` | All | Autosave, save version, test saves |

## Screens

| Screen | Mockup |
| --- | --- |
| Start menu, with the Guide row | `guide-v1`, state `menu` |
| Guide (contents and Try this next) | `guide-v1`, state `contents` |
| Guide page (one topic) | `guide-v1`, state `page` (Decorating shown) |
| First-time tip (on any screen) | `guide-v1`, state `tip` (the catalog shown) |

## Part A: The Guide row and contents

- **The row:** **GUIDE** joins the Start menu right after MEMORY BOOK, with a speech-bubble icon holding a question mark and a chevron (`guide-v1`, `menu`). It's there in Sandbox, Life and Challenges.
- **The contents** (`guide-v1`, `contents`) is one menu card, header **GUIDE** with "HOW IT ALL WORKS".
  - **Try this next:** three rows, each with an empty tick box, one plain line and a chevron. Tapping a row opens the page that explains it. See part C.
  - **All topics:** 16 tiles, two across, each with a small icon on a soft rose, sage or honey square and the topic's name in full. They scroll if the screen is short.
  - **Bottom line:** B BACK on the left, and the **TIPS** switch on the right (part D).
- **Order of the tiles:** Getting around, Decorating, Outfits, New people, Building, Yard & garden, Life mode, Gigs & chores, The cats, Cooking, The street, Memory book, Holidays, Faves & photos, Challenges, Backups.
- **Buttons:** the D-pad moves through the three Try rows and then the tiles, A opens, B goes back to the Start menu.

## Part B: A topic page

Every page has the same layout (`guide-v1`, `page`):

- **Header:** the topic's name and "2 OF 16".
- **The picture:** the real screen it talks about, drawn live from the game's own drawing code (not a saved image), cropped to the part that matters, with one short label in a corner. It grows to fill spare height on a tall phone and never shrinks below 72 px.
- **Steps:** three or four numbered steps in rose squares, each one short sentence in the tray ink.
- **One tip** in a blush box with a heart.
- **Bottom line:** B BACK, the previous and next arrows (swipe works too), a row of page dots, and **TRY IT**.
- **Try it** closes the menu and opens the place the page is about (the catalog, Style, Build, the yard and so on). If that place isn't open in the mode she's in (for example cooking or gigs in Challenges), Try it is hidden.
- **Mode lines:** a page about something that's only in Life says so in a small honey tag under the header ("IN LIFE MODE"). Pages are never hidden: she can read about Life while in Sandbox.

### The pages

*Claude draft* of the words, for Keegan's review. The Developer checks each step against the build: where the build's button name or place differs, the page uses the build's words and the changelog says so.

| # | Topic | Picture | Steps | Tip | Try it |
| --- | --- | --- | --- | --- | --- |
| 1 | Getting around | The home with the view buttons | 1. Pinch to zoom, and slide with two fingers or the D-pad. 2. The walls button lowers the walls, and the turn button spins the home. 3. The 1, 2 and 3 buttons switch floors. 4. Start opens the menu. | Lost Sarah? Tap her face in the top bar. | The home |
| 2 | Decorating | The catalog, with a lamp dragged onto the table (`guide-v1`) | 1. Tap the catalog in the tray, then pick a tab. 2. Drag a card into the room. Green means it fits there. 3. Tap a placed piece to turn, move or put it away. 4. Pick a swatch, or Paint to color each part. | Press and hold a piece to grab it. Undo brings anything back. | The catalog |
| 3 | Outfits | Style, with Sarah at the mirror | 1. Tap STYLE in the tray. 2. Pick a tab, then a piece to try it on. 3. Swatches, Paint and patterns change its colors. 4. The arrows spin her round to see the back. | Write your own words on a plain tee, front and back. | Style |
| 4 | New people | The Creator | 1. In the menu, open People, then New person. 2. Pick each part from the tabs, or tap Random. 3. Sliders fine-tune things like eyes and height. 4. Tap Done to dress them in Style. | Every hairstyle, body and outfit works for anyone. | The Creator |
| 5 | Building | Build, with a room being dragged out | 1. Tap BUILD in the tray. 2. Pick the room tool and drag a box to make a room. 3. Drag doors and windows onto any wall. 4. Floor and paper tools dress it, and stairs join the floors. | In Sandbox, Homes in the menu has New lot for a fresh start. | Build |
| 6 | Yard & garden | The yard with a planted bed | 1. Tap the Yard button, or the back door. 2. Lay out beds, paths, fences and a patio. 3. Plant seeds in a bed. They grow over real days. 4. Water anything that droops. | Plants never die. A thirsty one perks right up. | The yard |
| 7 | Life mode | The top bar with the day, time and coins | 1. Life runs on your phone's real time and date. 2. Tap Sarah or Keegan to see what they can do together. 3. Energy, hunger and fun fill as you do things. 4. Coins buy new pieces from the catalog. | Everything waits while you're away. Nothing goes wrong. | The home (Life) |
| 8 | Gigs & chores | A gig card and a chore sparkle | 1. Find a gig at the desk, or say yes to a visitor. 2. Design what they ask for, then hand it in. 3. A sparkle marks a chore that's ready. Tap it to play. 4. Gigs and chores pay coins. | Selling a piece back gives every coin back. | The desk (Life) |
| 9 | The cats | Louie and Ralph by their bowl | 1. Tap a cat to pet them, give a treat or play. 2. In Life, fill their bowl and scoop the litter. 3. They nap on cozy things you place. | They never get sick or run off. They just nudge you. | The home |
| 10 | Cooking | The recipe card | 1. Tap the stove or the fridge and pick Cook, or tap Keegan and pick Cook together. 2. Pick one of his dishes. 3. Each step is a quick hold, stir, chop or stack. | Veggies from your garden can go in. | The recipe card |
| 11 | The street | The block at dusk | 1. Tap the front door and pick Go outside. 2. Tap a home to walk there. 3. Knock, invite them over, or help redo their home. 4. Empty lots are yours to build on. | Each neighbor has a story over four visits, with a set at the end. | The street |
| 12 | Memory book | A page with a moment and a date | 1. Open Memory book in the menu. 2. Moments fill in as you play, each with its real date. 3. In Life, finishing a chapter unlocks pieces a few at a time. | Keegan hid some notes around the home. Keep an eye out. | The memory book |
| 13 | Holidays | The home dressed for the season | 1. Holidays follow your phone's real date. 2. The Holiday tab has each holiday's pieces. 3. Neighbors drop by for holiday parties. | In Sandbox, Throw a party in the menu works any day. | The catalog's Holiday tab |
| 14 | Faves & photos | The Favorites grid and the camera frame | 1. The heart in Style saves an outfit. 2. Favorites in the menu saves a whole room. 3. Use a favorite in any home or mode. 4. Camera takes a clean picture for your photos. | Photos can go in the memory book too. | Favorites |
| 15 | Challenges | The cork board | 1. Pick Challenges on the title screen. 2. Pick a client's card and read the twist. 3. Design it, then hand it in for 1 to 3 stars. | Try again as often as you like. Only your best counts. | The board (from the title) |
| 16 | Backups | The Make a backup card | 1. Saving happens on its own. 2. Make a backup in the menu saves a file to your phone. 3. Import a save on the title screen brings one back. | Make one now and then, and before a big update. | Make a backup |

- **Keegan's notes stay a surprise:** no page, tip or Try line says where a note is hidden (bible, Play → Keegan's notes).

## Part C: Try this next

- Three suggestions from a fixed, ordered list, picked for the mode she's in. Each one ticks itself off once she's done it, at which point the next one on the list takes its place. Done items never come back.
- Most items reuse a moment the memory book already tracks, so no new tracking is needed where one exists.
- When the list runs out, the section reads "You've tried everything. Enjoy!" with a heart, and shrinks to one line.

*Claude draft* of the order:

| Mode | Try this next, in order |
| --- | --- |
| Sandbox | Place a piece from the catalog · Change a piece's colors · Design an outfit in Style · Make a new person · Build on an empty lot · Plant something in the yard · Save a room as a favorite · Take a photo · Throw a party · Visit the street |
| Life | Buy your first piece · Cook with Keegan · Do a gig · Do a chore · Fill the cats' bowl · Plant a seed · Say hi to a visitor · Visit the street · Finish a room · Look in the memory book |
| Challenges | Do your first challenge · Get 3 stars on one · Finish 5 challenges |

## Part D: First-time tips

- **When:** the first time she opens each screen below, once it has finished opening. One tip at a time, never two.
- **Never:** during the first-open gift, a cutscene-style moment (a visitor's arrival, the note found screen), a minigame or cooking step already under way, or the camera's frame. The minigame and cooking frames already carry their own hint line.
- **The card** (`guide-v1`, `tip`): the cream menu card with a heart and **TIP**, the place's name on the right, one or two short sentences, then **IN THE GUIDE** and **GOT IT**. A small pointer on the card and a soft pulsing ring show the thing it means.
  - **Got it**, A, B or a tap anywhere else closes it, and it counts as seen. The screen under it works as normal, so a tip never gets in the way.
  - **In the guide** opens that topic's page. B there comes back to the screen.
- **The tips** (*Claude draft*):

| Screen | Points at | Tip |
| --- | --- | --- |
| Home (first time in any mode) | The tray | Drag furniture from the tray into the room. Start opens the menu, with a Guide. |
| Catalog | The first card | Drag a card into the room to place it. Tap it after to turn it or change its colors. |
| A placed piece, picked | Its buttons | Turn it, move it or put it away. Swatches change its colors. |
| Style | The arrows | Tap a piece to try it on. The arrows spin her round. |
| Creator | Random | Pick each part from the tabs, or tap Random for a surprise. |
| Build | The room tool | Drag a box to make a room. Then drag doors and windows onto the walls. |
| Yard | The Beds tab | Lay out beds, then plant seeds. They grow over real days. |
| Life top bar (first Life day) | Coins | Life runs on your real clock. Gigs and chores earn coins. |
| A person's action bubble | The first action | Pick something to do. Hearts fill their needs. |
| The street | The block strip | Tap a home to walk there. |
| Memory book | The chapter tabs | Moments fill in as you play, each with its date. |
| Favorites | Save this room | Save a whole room to use again in any home. |
| Challenges board | The first card | Pick a client's card. There's no timer and no way to fail. |

- **The TIPS switch** in the Guide: ON by default. Off stops all tips. Turning it on again shows every tip once more, as if new.
- **Bigger text** makes tip cards and Guide pages bigger like every other card, and everything still fits at 430 × 932, 375 × 667 and 320 × 480.

## Saves

- One new key, `ss.guide`, kept once for the whole game like favorites (bible, Saves): the tips switch, the tips she's seen, and the Try this next items done in each mode (where no memory book moment already tracks them).
- It goes in the backup file and comes back with Import a save.
- An older save with no `ss.guide` key opens with tips on and none seen. Nothing else in the save changes, so no upgrade step is needed beyond reading the missing key as empty (`studio-bible/saves.md`).

## Build order

1. Keegan approves `guide-v1`.
2. Part A and part B with all 16 pages, then part C.
3. Part D, the tips.
4. Keegan plays it on the phone: open the Guide, read a few pages, use Try it, start a fresh test save to see the tips.

This spec needs the screens from specs 001 to 010 already built, which they are (changelog).

**Done when:** the Guide row, the contents, all 16 pages, Try this next and every tip work by touch and by buttons; Try it reaches the right place in each mode or is hidden; tips show once, never during the times listed, and come back with the switch; everything fits at 430 × 932, 375 × 667 and 320 × 480 with Bigger text on and off; and `ss.guide` survives a reload, a backup and an import.

## Claude defaults to confirm

- The 16 topics and their words, the Try this next order, and the tip lines (all drafts above).
- Keegan's notes are never pointed to.
- Try it is hidden where the place isn't open in that mode.
- Tips are on by default, and turning them back on shows them all again.
