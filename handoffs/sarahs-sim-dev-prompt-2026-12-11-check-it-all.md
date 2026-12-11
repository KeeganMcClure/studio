# Sarah's Sim: Developer prompt, Dec 11, 2026: check that every review fix landed (run LAST)

Written by the Game Designer for Keegan, as the last step of the Dec 11 review thread. That thread ran ten reviews and turned them into ten Dev prompts. This prompt checks that every job in them is built, works, and didn't break another one, and it redoes three earlier reviews that the changes made stale. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). **Run this last**, after every prompt below is built, and after the other Dec 10 and 11 prompts in `handoffs/` (try-on and UX fixes, sharp-at-zoom, coming soon). It's a check-and-fix pass, with no new features. Read the top of `changelog.md` (every Dec 10 to 12 entry) and each prompt as you reach it.

**How to work:**
- For each job below, find its changelog entry, then **show it working in the built game** (dist, not the source): a Playwright step, a screenshot or a check line. "The changelog says done" doesn't count.
- Test at **430 × 932 with the 59 px top and 34 px bottom safe area** (Sarah's iPhone 15 Pro Max) first, then 375 × 667 and 320 × 480. Use Bigger text off and on where text changed, Life first, then Sandbox. Run at least one pass **without `SS_ART_EAGER`**, the way the phone loads pictures.
- **Fix what's broken or missing** in this same session, one small PR per area, each with the failing proof and then the passing proof. If a fix would need a bible or spec change, stop and ask Keegan (2 to 4 options, one marked (Recommended), plus "Something else").
- End with one **results table** in the changelog, one row per line below: ✓ works (with how you saw it), ✗ fixed (with the PR), or ? needs Keegan (with the question).

## A. The prompts (in the order they were run)

1. **Dec 10 chores in pictures** (`-2026-12-10-chores-in-pictures.md`): all eight chores draw only pictures, with no code flash on open, and touch, pay and the cats' moments are unchanged.
2. **First 20 minutes** (`-2026-12-11-first-20-minutes.md`), Jobs 1 to 8: the first knock with no error (pictures still decoding); the note gift visible from the opening camera; the title starts on LIFE on first open, with mode lines; toasts take turns, Christmas ≥ 6 s, and it opens on the tree's floor; + CATALOG, a gig opens with its tray, BUILD greyed in a gig; Turn re-centres; visitor speech fills the box with ▼; the small things (tips, needs card, the book's first chapter, the Guide picture, the failed-drop toast, glasses, a steady rail).
3. **Dates** (`-2026-12-11-dates.md`): an unopened note gift survives Dec 26, Dec 31 and Jan 10, and old saves get it back; holidays open on the dressing's floor; NYE midnight toast and fireworks, with streamers up until 6 AM.
4. **Minigames** (`-2026-12-11-minigames.md`), Jobs 1 to 7: chores ready on day 1; winter shows only seeds that can be planted, or says why; chore scenes follow the season; snow on the beds and yard; the camera photo has its sky; the tub stays inside its wall; cooking's stack steps show the ingredients and Keegan's prop matches his line (grater, bowl and whisk, saucepan).
5. **Repeats** (`-2026-12-11-repeats.md`): 18 gig briefs, 3 per person by stable pick, no same ask within 7 days; the battery lasts about 30 minutes; 11 charger spots, none repeated until all are used.
6. **Gentler** (`-2026-12-11-gentler.md`): a knocked-off piece goes back (PUT IT BACK, and on the next open); plants are thirsty after 60 minutes, "Ready for a drink" in soft ink; kinder charger lines; a call with Mom always finishes, then JUST MADE IT.
7. **Party guests and chore pay** (`-2026-12-11-party-guests-and-chore-pay.md`): friends and family she's let in come to NYE and later parties and to Invite over, at most 8, with groups whole, gifts and the full house at 4; Done under a third pays 0 and shows SAVED FOR LATER, with the chore still ready.
8. **Words** (`-2026-12-11-words.md`): none of the old phrases are left in dist (the list is in that prompt), and the party card and Creator face row fit at both sizes.
9. **January safety** (`-2026-12-11-january-safety.md`): the Home Screen card in iPhone Safari before the ribbon, and never in standalone; unknown placed pieces go to storage (`lost`) and come back; the `v3-christmas-week.json` test save exists and passes check part 7; the private build stops without `private.js` and prints a fingerprint; the before-update copy keeps the last two, and Restore works.
10. **Story order** (`-2026-12-11-story-order.md`): stories finish one at a time (days 6, 10, 14... with daily play), and the neighbors queue after the friends' stories already started.

## B. Do they work together?

Play one Life save by clock, **Dec 24 7 PM → Dec 25 9:30 AM → Dec 26 → Dec 31 11:58 PM → Jan 1 → Jan 8 → Jan 22**, from the Home Screen (standalone true), and watch these spots where jobs meet:
- Christmas morning: the Home Screen card isn't there (standalone), the toasts take turns, it opens on the tree, the note gift is visible, and the first knock has no error.
- NYE: friends she's let in arrive (party fix) while the NYE dressing and the midnight toast run (dates fix), and the party lines say "guests", not "neighbors" (words fix).
- A cat knocks a piece off during a party or a gig. It comes back, and the gig's lent pieces are never touched.
- The memory book: the moments from these jobs (full house, Ralph and the vacuum, calls with Mom, the note under the tree, the first friend's story) are earned on their days.
- Close the game mid-chore, mid-party, mid-hunt and mid-call, then reopen. Nothing is lost or stuck.

## C. Redo three older reviews (the changes since made them stale)

1. **Every memory book moment can be earned** (first done Dec 8): run the "every moment" check again in Life and Sandbox. List any moment that can't be earned now.
2. **The Style screen sweep** (Dec 9 to 10): with sharp-at-zoom built, re-run its list. No code flash on open, spin or switch; no two coats stacking; no hoodie poking out; only the paintable parts shown; try-on, then Keep all or Put back.
3. **iPhone memory and load** (Dec 8): on the Christmas-week save, measure first load time, decoded picture memory after 10 minutes, and memory after opening Style, cooking, every chore, the book and a party. Compare with the Dec 8 numbers in the changelog, and flag anything that grew by more than a quarter, or that comes near the limits set then. Tell Keegan the numbers. The Designer will also redo this on the built version.

## D. Last

- `npm run check` and `node tools/check.js --private` (once `private.js` is in) both pass. Paste the lines.
- Tell Keegan, in plain words: what was broken and is now fixed, anything still open, and what to look at on his phone during the Dec 20 to 22 sweep.
