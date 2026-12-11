# Sarah's Sim: Developer prompt, Dec 11, 2026: keeping her save safe (Christmas morning and the January update)

Written by the Game Designer for Keegan, from the Dec 11 January update dry run. A Christmas-week Life save was loaded into a later build with ids that build didn't know. Visitor progress, friendship, stored pieces and memory book moments all came through with no errors. Five risks were found, and Keegan picked (Dec 11) **all five**. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There are five jobs, before the **Dec 19** freeze, and none of them needs new art. Job 1 matters most, because it can cost Sarah her Christmas morning. Read these first: `studio-bible/saves.md`, the bible's Saves and Private data sections, `save.js`, `world.js` (`load`), `tools/check.js` part 7 (test saves), and the top of `changelog.md`. If a fix would change a bible rule or a spec, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

**Privacy:** her site's address and real people stay out of the repo, commits, PRs and the changelog.

## Job 1: ask for the Home Screen before Christmas morning starts (most important)

**Why:** on an iPhone, a page opened in Safari and the same page opened from a Home Screen icon keep **separate saves** (WebKit bug 181849). Safari on its own also wipes a site's saves after 7 days without a visit. If Sarah opens the link in Safari, pulls the ribbon and opens her gifts, then adds the game to her Home Screen, the icon starts a brand-new game.

**Fix:**
1. On an iPhone or iPad (`/iPhone|iPad/` in the user agent, or a Mac with touch) when `navigator.standalone !== true`, and **before the first-open gift screen** (`ss.gift` not yet set), show a card. Draw it like the other cards:
   - **ADD ME TO YOUR HOME SCREEN**
   - "So your game is always saved, open it from an icon:"
   - "1. Tap Share (the square with the arrow) 2. Tap Add to Home Screen 3. Open Sarah's Sim from the new icon"
   - A small Share icon drawn in code beside step 1.
   - One button: **PLAY HERE ANYWAY** (smaller, soft ink). It sets a session flag and goes on to the gift.
2. Once she's on the Home Screen icon (`navigator.standalone === true`), the card never shows.
3. Also in Safari: if a save already exists (she played here before), show the card only once a day. Its button then reads **KEEP PLAYING HERE**, and the second line reads "Your game here and on the icon are kept apart. Make a backup in the menu to move it."
4. Not on Apple devices, or in the checks (`?test` / the usual switch), it never shows.
5. **Check:** with an iPhone user agent and `navigator.standalone` false, a fresh start shows the card before the ribbon, and PLAY HERE ANYWAY goes to the gift. With `standalone` true, there's no card.

## Job 2: a piece the new build doesn't know goes to storage, never away

**Now:** `world.js` `load` only adds pieces whose id is in `SS.DEF`. A placed piece whose id a later build renamed or dropped is left out, and the next save writes the home without it, so it's gone for good. (This was tested: the piece disappeared from `ss.life` after one open.)

**Fix:**
1. On load, a placed piece with an unknown id isn't drawn. It moves into `stored` exactly as it was (id, colors, props), flagged `lost: true`.
2. The catalog's Storage tab hides `lost` pieces while their id is unknown, and lists them again once a build knows the id. They go back to normal stored pieces, and a toast is kept for that, "FOUND IN STORAGE".
3. Stored pieces with unknown ids already survive (tested). Keep it that way.
4. **Rule for every later build** (add a line to the top of `save.js`): renaming or removing a piece id always adds an upgrade step, like `SS.RENAMED_IDS` and `UPGRADES[2]`.
5. **Check:** a save with a placed `made-up-id` opens with no error. After a save, `made-up-id` is in `stored` with `lost: true`. With `made-up-id` added to `SS.DEF` (test only), it shows in Storage again.

## Job 3: a Christmas-week test save

**Now:** `test-saves/` stops at `v3-dec7-build.json`, so check.js part 7 can't tell whether the January build loses anything from the save Sarah will really have.

**Fix:** make `test-saves/v3-christmas-week.json` from the final pre-Christmas build, using the public placeholder people. Play a Life save from Dec 24 to Jan 2 by clock:
- The gifts opened and the note found.
- At least 6 pieces bought and placed on two floors, and 2 outfits with colors changed on both people.
- A built home on an empty lot, a garden with plants at different stages, 2 favorites, and 3 photos.
- A visitor let in twice with a story step, the dummy group visit, a NYE party thrown, Ralph's bowtie on, the charger hunt mid-way, and 10 or more memory book moments.

Export it with Make a backup, and save it in the test-saves format. check.js part 7 then guards it like the others. Never remove it.

## Job 4: the private file is never lost

**Now:** the real `src/private.js` lives only in your working folder (git-ignored). If it's lost before the January update, a rebuild could put the public placeholders on Sarah's copy. Her progress with real people would survive (tested), but the names, lines and notes would be placeholders.

**Fix:**
1. `tools/build.js`: when building `dist-private/` and `private.js` is missing, **stop with an error**: "No private.js: copy it in from Keegan's safe copy first." Never quietly build the private copy from the placeholder.
2. Stamp the private build with a short fingerprint of `private.js` (a hash of the file, not its contents) in a comment at the top of `dist-private/index.html`, and print it at the end of the build. That way Keegan can tell that two builds used the same file.
3. When `private.js` is first finished, tell Keegan in your reply (not the repo) to keep a copy in project files `gift-life-sim/delivery/` and in his Drive. The Designer has added this to the upload steps.

## Job 5: copy her save before a new build runs

**Now:** older saves are only backed up when `ss.version` goes up. A January build that keeps version 3 runs straight on her live save.

**Fix:**
1. Stamp each build with a build id (date and time, from `tools/build.js`).
2. On open, before `SS.loadAll` changes anything, if the stored `ss.build` differs from this build's id, copy every `ss.` save key (not photos) to `ss.before.<old build id>.<key>`, then set `ss.build`. Keep the **last two** such copies and remove older ones.
3. If there isn't room (`SS.store.room`), skip the copy quietly. Never block the game.
4. In the menu's backup area, a small row, **RESTORE BEFORE LAST UPDATE**, shows only if a copy exists. It confirms first ("Go back to how the game was before the last update?").
5. **Check:** open with build A, make a change, open with build B. The `ss.before.A.*` keys hold the old save, and restoring brings the change back. A third build leaves only the two newest copies.

## When you're done

Add a dated `changelog.md` entry: what changed, the checks you ran (paste the passing `npm run check` lines), and the new save keys (`ss.build`, `ss.before.*`, `lost` on stored pieces) in the save notes. Then tell Keegan in your reply: the private build stops without `private.js`, and the steps for his safe copy.
