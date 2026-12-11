# Spec 016: The Coming soon board

Status: picks approved by Keegan, Dec 11, 2026 (Mountain time); mockup `coming-soon-v4` to approve · Written 2026-12-11 by the Game Designer · Game: Sarah's Sim · To do: Coming soon board

## In plain words

A **COMING SOON** row in the Start menu opens a corkboard. Pinned to it are polaroid cards for the big features coming in the next updates, grouped by month. Tap a card to read a short note about it. Tap its heart (or I WANT THIS) to say she wants it most. Her hearts are kept on her phone, show on the board, and are quietly sent to Keegan from her private copy, so she never has to send anything.

Only big features get a card, never small fixes (Keegan, Dec 11).

Mockup: `mockups/coming-soon-v4.png` (January, February and March tabs and an opened card, on her iPhone 15 Pro Max; `coming-soon-v4-430x932.png` is the January board alone). v4 uses Biscuit and the 16 Coming soon props on the cards. Every picture on a card is one already in the game, or simple code. `coming-soon-v1` was the first draft with two months on one page; `coming-soon-v2` had the sheet stand-in on the neighbors card; `coming-soon-v3` had Biscuit but code props.

## Keegan's picks (Dec 11, 2026)

1. Form: a corkboard page in the Start menu (not a piece in the home, not a memory book letter).
2. Contents: only planned features, plus Sarah's heart votes, sent to Keegan without her doing anything.
3. Only big features get a card.
4. **Everything on the board lands by the end of March 2027** (Keegan, Dec 11), so the board covers January, February and March only.
5. Pictures: cards reuse pictures already drawn. A few sneak-peek pictures may be drawn that become January's real art, but **no PixelLab gens are spent until Keegan signs off on exactly which pieces** (see Part C).

## Bible sections this spec relies on

- `bible.md`, Play, Reasons to come back (updates after Christmas) and Visitors (the neighbors and Biscuit wait for their January pictures).
- `bible.md`, To do: the January lines (Furniture redrawn bigger for zoom; neighbors and Biscuit; Creator faces) and Ideas inbox.
- `bible.md`, Saves and Saves, Delivery (her private copy on Cloudflare Pages, backups, updates to the same address).
- `bible.md`, Guide (menu pages look and work like the Guide and the memory book).
- `studio-bible/studio.md`, No real brands; `studio-bible/saves.md`.

## Part A: the board

1. **The row:** COMING SOON, with a pushpin icon, in the Start menu right after MEMORY BOOK, in every mode.
2. **A new-cards dot:** when the board has a card she hasn't seen, a small rose dot shows on the COMING SOON row (and on the menu button). Opening the board clears it. No toast, no pop-up, nothing on the title.
3. **The page:** the same cream card as the memory book, full height: a heart and COMING SOON at the top, the season on the right (WINTER), and one soft line, "Heart what you want most". Inside, the cork paper (`building/cork`) tiled in a thin wood frame.
4. **Months:** one paper tab per month across the top of the cork (JAN, FEB, MAR). The open month's tab is cream with a rose underline; the others are darker. A tab with a hearted card shows a small heart. It opens on the current month (January until Feb 1, and so on). Under the tabs, that month's cards two across, each a little tilted, held by a pin or a strip of tape, alternating.
5. **A card:** a polaroid with its picture on top, a two-line title in VT323, and a heart at the bottom right: outlined when not hearted, filled rose when hearted. Tapping the heart toggles it with a small pop. Tapping anywhere else on the card opens it.
6. **The sticky note:** the next free spot after a month's cards holds a yellow sticky note: "More on the way! Tap a card to read about it. Tap the heart to tell Keegan you want it soonest." On the last month's tab: "All by the end of March! Tap a card to read about it. Tap the heart to tell Keegan."
7. **The bottom line:** CLOSE on the left (B or a tap outside also closes), and the heart count on the right ("3 OF 12": hearted cards of all cards).
8. If the cards don't fit her screen, the cork scrolls by drag, like the memory book's pages. *Claude default:* a month's cards and the note fit at 430 × 932 and 375 × 667; at 320 × 480 it scrolls.

## Part B: an opened card

1. The card grows to the middle over the dimmed board: the picture at twice the size, the month, the title in caps, and a note of up to five short lines.
2. One big rose button: a heart and I WANT THIS. Once hearted it reads WANTED, with a filled heart, and tapping it again un-hearts it.
3. Tap outside or B closes it.

## Part C: the cards

The cards live in one data list in the code (id, month, title lines, note lines, picture). The Developer adds, moves and removes cards only from a Designer prompt.

| id | Month | Title | Note | Picture |
| --- | --- | --- | --- | --- |
| `neighbors` | January | The neighbors / move in | Dot, Marco and Jules, Theo and Priya move in on the block, and Priya brings Biscuit the dog. They knock, chat, ask for gigs and come to your parties. | Biscuit (`neighbors/biscuit-stand.side`, Keegan's pick, try 4) at 2× on blush, three rowhouse doors behind him and a soft shadow; a SNEAK PEEK tag |
| `sharper` | January | Sharper up / close | Furniture, walls and floors redrawn twice as big, so they stay crisp when you zoom in on a room. | The three-seat sofa at 2×, cropped, with three sparkles |
| `creator` | January | More faces / and hair | More faces, hair and clothes in the Creator for everyone you make. | A made-up Creator person in the mirror, head and shoulders, with four hair color chips (never a real person's face) |
| `walls` | January | New walls / and floors | More wallpapers, floors, doors and stairs to build with. | Two wallpapers side by side (floral, stripes) over planks, with the arched door |
| `mailbox` | January | A mailbox / (one line) | Letters, postcards and little packages from neighbors, friends and Keegan show up in a mailbox by the door. | `mailbox-flag-up` at 2×, `postcard` and `envelope-heart` at 1×, `package-ribbon` at 2× |
| `valentine` | February | Valentine's / Day | Valentine's pieces redrawn, ready for Feb 14. | Vase of roses and the hearts painting on blush pink, three hearts |
| `garden` | February | Garden to / kitchen | What you grow in the yard goes into the meals you cook with Keegan, and a recipe book fills in as you cook. | `harvest-basket` and `recipe-book-open` at 2×, `seed-packet` at 1× |
| `hobbies` | February | Hobbies get / better | Your paintings and crafts, and Keegan's crochet, get better the more you make. | `paint-palette` and `yarn-basket` at 2×, a small sparkle |
| `cats` | February | Louie and / Ralph learn | Louie and Ralph learn new tricks, find new favorite spots and get new toys as you play with them. | `cat-tunnel` at 2×, Louie playing at 1×, `cat-feather-wand` at 2× |
| `seasons` | March | Spring and / rain outside | Spring blossoms, summer green and fall leaves outside the windows, and rainy days now and then. | A crop of the spring title street (puddles), code rain streaks and a few petals, `umbrella-open` at 2× |
| `out` | March | Going out / together | Walk down the street with Keegan to a café, the park or the farmers market. Dress up, and it goes in the memory book. | `cafe-chalkboard` at 2× and the bistro set on grass |
| `homes` | March | A new home / (one line) | Move to a new place or keep a second home, with a moving day. | Sarah's rowhouse, `moving-box` and `house-key` at 2× |

- **New pictures (Dec 11, Keegan's sign-off, about 22 gens in all):** Biscuit, Priya's long-haired dachshund (`neighbors/biscuit-stand.side`), as the neighbors card's sneak peek, and 16 small props in `furniture/` (studio PR 560): `mailbox-flag-up`, `mailbox-flag-down`, `envelope-heart`, `postcard`, `package-ribbon`, `recipe-book-open`, `seed-packet`, `harvest-basket`, `cat-feather-wand`, `cat-tunnel`, `paint-palette`, `yarn-basket`, `moving-box`, `house-key`, `cafe-chalkboard`, `umbrella-open`. Each is reused in its feature when it's built. They aren't catalog pieces yet: each feature's own spec says whether one goes in the catalog.
- **When a feature ships:** its card gets a HERE NOW! stamp for that update, then is gone in the next one. New cards come with the update that adds them, and light up the new-cards dot.
- **Each card is a promise:** every feature on it gets its own spec and an approved mockup before it's built, in its month (bible To do, Roadmap to March). A card whose feature slips moves to the next tab, and the board never shows a month past March.
- No real people, brands or private story on any card. Cards and notes are the same in her private copy and the public build.

## Part D: her hearts reach Keegan

1. **Saved on her phone:** under `ss.soon`: `{ v: 1, hearts: { <cardId>: <time> }, seen: [<cardIds>], sentHash: '' }`. It is shared across modes and goes in backups. No save upgrade step is needed (a missing key means no hearts).
2. **Sent quietly, only from her private copy:** when the hearts change, and when the game opens online with unsent changes, the game sends one small `POST /hearts` to its own address with `{ hearts: [<cardIds>], at: <ISO time> }`. Nothing else from her save is sent: no name, no home, no notes. If it fails or she's offline it tries again the next time she opens the game. It never shows an error, never waits, and never blocks play.
3. **Only on her address:** the public build and Dev builds never send (the send is switched on by the private file, `private.js`). The address is same-origin, so no address goes in the code or the repo.
4. **The receiver (Cloudflare):** a tiny `_worker.js` in the private build folder (Pages advanced mode) answers `POST /hearts` by saving the latest hearts under one key in a Cloudflare KV namespace bound as `HEARTS`, plus a dated history line; every other path serves the game files as normal. Free-plan KV limits are far above this use.
5. **Keegan reads them** in his Cloudflare dashboard (Storage, KV, the namespace, the `latest` key). *Claude default:* no reading page in the game or at her address.
6. **Keegan's one-time setup:** create a KV namespace, bind it to the Pages project as `HEARTS` (Settings, Bindings). The Developer writes the exact clicks in the changelog.
7. **Check at the first upload:** Cloudflare's dashboard drag-and-drop may not run a `_worker.js` or a `functions` folder. If it doesn't, upload with `wrangler pages deploy` from Keegan's computer instead, or, if Keegan picks, leave sending off: the hearts still show on her board. Either way the game must work exactly the same with no receiver.

## Saves

- New key `ss.soon` (Part D1). Backups include it; Import a save brings it back.
- Nothing else changes.

## Testing

- `npm run check`: the COMING SOON row opens the board by tap at 430 × 932, 375 × 667 and 320 × 480; every card opens and closes; each heart toggles by tap and by I WANT THIS; hearts survive a reload and a backup round trip; the new-cards dot shows for an unseen card and clears on open; 600 random presses with the board open.
- The send: with a fake `private.js` switch on and a stubbed `fetch`, a heart change sends once with only the card ids; offline (fetch throws) sends on the next open; with the switch off, nothing is ever sent.
- The receiver: run `_worker.js` locally (`wrangler pages dev` with a local KV) and show a POST landing in KV and the game files still served.

## Claude defaults to confirm

- The row sits after MEMORY BOOK; the dot is the only nudge.
- Keegan reads hearts in the Cloudflare dashboard, with no reading page.
- A shipped card keeps a HERE NOW! stamp for one update.
