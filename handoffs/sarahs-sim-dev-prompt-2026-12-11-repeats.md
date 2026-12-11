# Sarah's Sim: Developer prompt, Dec 11, 2026: fewer repeats (gig briefs and the charger hunt)

Written by the Game Designer for Keegan, from the Dec 11 repetition count. Every content pool was counted against 14 days of play, opening the game morning and evening. Keegan picked (Dec 11): **new gig briefs plus the charger fixes**. The brief texts below are Claude drafts. Keegan can change any of them, and none of them names a real person. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Two jobs, before the **Dec 19** freeze. They need no new art. Read first: spec 006 part F (gigs), spec 008 part D (real people and their gigs), spec 006 part D (her phone and the charger), `studio-bible/play.md` (Picks from a pool don't repeat), and the top of `changelog.md`. If a fix would change a bible rule or a spec, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: more gig briefs, and no brief twice in a week

**Now:** the desk has the 8 neighbor briefs in `gig.js` `POOL`. Every real person (and every made person) gets the **same 3** `GENERAL_GIGS` from `people.js` (`register`), copied with their name on top. With about 20 real people, "A bright breakfast nook" comes up from one friend after another by day 3 or 4.

**Fix:**
1. Replace `GENERAL_GIGS` with the 18 briefs below: the 3 there now, plus 15 new ones.
2. **Each person gets 3 of the 18**, chosen once from their id (a stable hash, so the same person always asks for the same things, in the private build too). Two people met close together shouldn't share a brief where it can be avoided.
3. **No same ask twice in 7 real days**, across the desk and the visits: `findGigs` skips any brief whose `ask` she was offered in the last 7 days (keep the ask's text and the date in `S.shown`). If nothing else is left, it falls back to the oldest one.
4. Everything else about gigs stays the same (pay, likes, hand-in, hearts).

The new briefs. Each one has an ask, a where, a size (w × d), a floor and paper from the ones the game has, and three likes from `LIKES`:

| # | Ask | Where | Size | Floor, paper | Likes |
| --- | --- | --- | --- | --- | --- |
| 1 | A cozy spot to read on weekends | Their living room corner | 4 × 4 | planks, cream | seating, books, lights |
| 2 | A little guest corner for visitors | Their spare room | 4 × 4 | planks, sage | bed, soft, plants |
| 3 | A bright breakfast nook | By their kitchen window | 4 × 3 | planks, honey | table, warm, plants |
| 4 | A desk corner that makes work feel less like work | Their spare bedroom | 4 × 4 | planks, blue | table, lights, plants |
| 5 | A plant shelf corner that gets the morning sun | Their front window | 4 × 3 | planks, cream | plants, art, warm |
| 6 | Somewhere to watch movies all curled up | Their den | 5 × 4 | planks, lilac | seating, soft, rug |
| 7 | A little game night table for four | Their dining room | 5 × 5 | planks, honey | table, seating, lights |
| 8 | A nursery corner that's calm and soft | The baby's room | 4 × 4 | planks, rose | soft, rug, cool |
| 9 | A kid's reading nook with a fun rug | Their kid's room | 4 × 4 | planks, sage | rug, books, soft |
| 10 | An entryway that says welcome home | Just inside their front door | 3 × 3 | check, cream | art, plants, lights |
| 11 | A coffee bar corner for slow mornings | Their kitchen corner | 3 × 3 | check, honey | table, warm, lights |
| 12 | A crafting corner with room to spread out | Their sunroom | 5 × 4 | planks, cream | table, art, lights |
| 13 | A bedroom that feels like a hotel | Their bedroom | 5 × 5 | planks, blue | bed, soft, cool |
| 14 | A gallery wall and a bench to sit by it | Their hallway | 4 × 3 | planks, cream | art, seating, warm |
| 15 | A winter corner for hot cocoa nights | By their fireplace | 4 × 4 | planks, rose | seating, soft, warm |
| 16 | A tiny music corner with a comfy chair | A corner of their living room | 4 × 3 | planks, lilac | seating, art, lights |
| 17 | A pet corner their dog won't leave | Their living room | 4 × 4 | planks, honey | rug, soft, plants |
| 18 | A calm corner to stretch and breathe | Their bedroom window | 4 × 4 | planks, sage | rug, plants, cool |

If a floor or paper id above isn't one the game has, use the nearest one and say so in the changelog. **Check:** add 20 test people, and over 14 simulated days of one desk visit and one visit gig a day, no ask repeats within 7 days, and each person's 3 briefs stay the same after a reload.

## Job 2: the charger hides in more places, and the battery lasts longer

**Now:** `phone.js`: `DRAIN = 1 / (15 * 60)`, so a full battery lasts about 15 minutes of scrolling, and `HIDES` has 3 spots (a couch cushion, the bed sheets, under Ralph). She'll have seen all 3 within the first hour or two.

**Fix:**
1. **The battery lasts about 30 minutes** of scrolling: `DRAIN = 1 / (30 * 60)`. Charging time stays the same.
2. **8 more hiding spots,** each one only where the home has that piece (as `spotsOf` does now):
   - `fridge`: "on top of the fridge" (use `fridge`)
   - `basket`: "in the laundry basket" (the `laundry-basket` piece)
   - `tub`: "on the edge of the tub" (use `tub`)
   - `desk`: "on Keegan's desk, under his notes" (use `desk`)
   - `shelf`: "behind the books" (use `bookshelf`)
   - `coat`: "in her coat pocket" (use `wardrobe`)
   - `tv`: "behind the TV" (use `tv`)
   - `louie`: "under Louie" (cat `louie`)
3. The question marks and the found line work as they do now for each new spot. Picks still don't repeat until she has found it in every spot her home has.
4. **Check:** with the starting home, all 11 spots can be chosen, and 11 hunts in a row never repeat a spot.

## Checks and changelog

- Run `npm run check` in `src/` with the checks above.
- Changelog entry per job, with the passing check lines. No bible To do line closes with this prompt.
