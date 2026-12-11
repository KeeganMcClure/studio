# Sarah's Sim: Developer prompt, Dec 11, 2026: the Coming soon board

Written by the Game Designer for Keegan. Keegan wants Sarah to see what's coming after Christmas and to heart what she wants most, with her hearts reaching Keegan on their own. Code read on `main` at ba91424. **No new PixelLab gens:** every picture on the board is already in the repo (Biscuit came in with PR 557, the 16 props with PR 560). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Build `specs/016-coming-soon.md` before the **Dec 19** freeze. Finish any older open Sarah's Sim prompt first.

Read first: spec 016 (all), the bible's Saves and Saves, Delivery, the top of `changelog.md`, and `src/private.example.js`. Mockup: `mockups/coming-soon-v4.png` (January tab, March tab, opened card) and `mockups/coming-soon-v4-430x932.png`; its drawing code is `mockups/coming-soon-v4.js`, reuse what helps. Test at 430 × 932 at ratio 3 first (her iPhone 15 Pro Max), then 375 × 667 and 320 × 480, by tap only. If a fix would change a bible rule, a spec or an approved picture, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else". **Never spend PixelLab gens.**

Where things are today: the Start menu rows are `ROWS` / `SS.menuRows` in `ui.js` (~line 394); the memory book page frame, polaroids, tape and hearts are in `book.js`; saves in `save.js`.

## Job 1: the row, the dot and the board (spec 016 parts A and B)

COMING SOON with a pushpin icon after MEMORY BOOK in every mode; the rose new-cards dot on that row and the menu button; the corkboard page over the dimmed home with a tab per month (opening on the current month), the twelve polaroid cards from part C, the sticky note, CLOSE and the heart count; the opened card with I WANT THIS / WANTED. Hearts toggle by the card's heart or the button. The cork scrolls by drag only when the cards don't fit. Cards are one data list.

## Job 2: the card pictures (part C)

Draw each card's picture as part C says, from pictures already in the game or simple code (the mockup's `PICS` shows each one). The Creator card is a made-up Creator person built from Creator options in code, never a photo person's face or hair. And for `neighbors`, Biscuit's picture `neighbors/biscuit-stand.side` (studio PR 557) at 2×, as in the mockup, with the SNEAK PEEK tag; if that picture isn't in yet, the sheet stand-in from `coming-soon-v2`. The other cards use the props from PR 560 as part C lists them (draw them as card pictures only; don't add them to the catalog). Keep each card's picture a data field.

## Job 3: saving and sending the hearts (part D)

`ss.soon` as in D1, shared across modes, in backups and import. The send in D2 is switched on only by `private.js` (add a `soonSend: true` line to `private.example.js` with a comment); public and Dev builds never send. Same-origin `POST /hearts` with only the card ids and a time; retry on next open; never an error, never blocking.

Add `_worker.js` to the private build output only (not the public `dist/`): `POST /hearts` writes `latest` and a dated history key to the `HEARTS` KV binding; everything else goes to `env.ASSETS.fetch(request)`. Keep the `_headers` noindex file working. In the changelog, write Keegan's one-time clicks (make the KV namespace, bind it as `HEARTS` on the Pages project, where to read `latest`) and say whether dashboard drag-and-drop runs `_worker.js`; if you can't confirm it from here, say so, so the first upload checks it (spec D7).

## Job 4: checks and proof

Add spec 016's Testing items to `npm run check`. Paste the passing lines and what you saw on the board at 430 × 932 in the changelog. Changelog entry, tick the bible's "Coming soon board" To do with a Done line, and open one PR.
