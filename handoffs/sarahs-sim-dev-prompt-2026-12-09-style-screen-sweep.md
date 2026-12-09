# Sarah's Sim: Developer prompt, Dec 9, 2026: the Style screen sweep

Written by the Game Designer for Keegan. Sources: spec 012 (parts C, D, E, F, G), spec 002, the bible (People, Clothing, Art made with PixelLab), `style.js`, `pixart.js`, `engine/art.js`, `assets/pixellab/art.json`, and the Dec 8 after-switch-over sweep (`handoffs/sarahs-sim-dev-prompt-2026-12-08-post-switch-sweep.md`). Code read on `main` at f07dd9f. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). This is a **test-and-fix pass on the Style screen only**, plus the places that draw what Style decides (the map, poses, Favorites, the camera, the memory book). No new features.

Keegan is finding **code-drawn art showing on the Style screen**: clothes stacking wrong (it looks like two coats), action and outfit combinations falling back to code, and **a moment of code art before the PixelLab picture appears**. The Designer ran the build and found the causes below. Each item has steps and an *Expected*. Mark Pass or Fail, with a screenshot for every Fail. Fix every Fail on Dev, then make it a check in `npm run check` where it can be checked automatically.

This doesn't repeat the Dec 8 sweep. Where an item there covers the same ground (A 7, A 8, A 22, A 23, C 47, C 48, D 60, D 61), this list goes deeper. Run this one first if both are open.

## How to run it

- **Read first:** spec 012 parts C, D (People), F and G; spec 002; the bible's People, Clothing and Art made with PixelLab sections; the top of `changelog.md`.
- **Turn off eager decoding for section A.** The checks set `window.SS_ART_EAGER = true` (`tools/check.js` line 59), which decodes every picture up front, so **no automated check can see the loading flash today**. Run section A with it off, the way Sarah's phone runs.
- **Sizes:** 430 × 932 at device pixel ratio 3 (Sarah's iPhone 15 Pro Max), then 375 × 667 and 320 × 480. On a real iPhone too where you can: decoding is slower there, so the flash is longer.
- **People:** Sarah, Keegan, and at least one made person of each kind in section F. Never put Keegan in Sarah's pieces, and never make a contact sheet of him in her clothes (Keegan, Dec 7).
- **Both outfits:** the sun (everyday) and the moon (sleep outfit) on the Style screen.
- **Four faces:** every figure item is checked at all four turns (front, side, back, side flipped) by swipe and by the ‹ › arrows.
- **If a fix would change a bible rule, a spec or an approved picture,** stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else". Art problems go back to the art threads: don't redraw a PixelLab picture in code.

## A. The loading flash (code art for a moment, then the picture)

**Cause found.** Since the Dec 7 memory fix (Job 2), `engine/art.js` decodes only the title's pictures at boot. Every other picture decodes the first time it's asked for, and `StudioArt.has()` says no until it has. `SS.artPersonStack` (`pixart.js`) then returns null, so `SS.figure` draws the **code figure** (52 × 124) until every layer has decoded, and the person jumps to the 88 × 168 picture. `StudioArt.warm(ids)` exists for this but is only used by Wind down (`winddown.js` line 25).

Measured on desktop Chrome at 430 × 932, eager decoding off (a phone is slower):

| Step | Frames in code | Picture after |
| --- | --- | --- |
| Open Style (Sarah) | 15 of 25 | 458 ms |
| Spin to the side | 21 of 22 | 373 ms |
| Spin to the back | 23 of 26 | 390 ms |
| Put on a new coat | 2 of 25 | 41 ms |
| Put on a beanie | 3 of 23 | 47 ms |
| Switch to Keegan | 22 of 35 | 411 ms |
| Moon (sleep outfit) | 10 of 24 | 212 ms |

**Suggested fix** (your call on the details; say what you did in the changelog):

1. **Tell "not decoded yet" apart from "no picture".** When every layer a person wears is listed and switched on but some aren't decoded, don't draw code. Keep showing the last picture figure drawn for that person and view (or nothing, with the mirror empty, on the very first open), start the decodes, and swap in the new stack when they land. Code stays only for a layer with no picture at all (spec 012 part G is unchanged: a missing picture still means code).
2. **Warm ahead.** When Style opens, warm the body, head, hair, beard and every worn layer for the person on screen in all three views (front, side, back), and the same for the other person in the name list. When a person is picked from the name list, warm theirs. When the moon is tapped, warm the sleep outfit.
3. **Warm the cards.** When a wardrobe tab or page shows, warm the front Style picture of the 8 cards on it (for the card icons, `SS.artPieceIcon`). When a card is touched (touch start, before the tap ends), warm that piece's three views.
4. **Keep the memory fix.** Warm only what's listed above, never the whole wardrobe, and keep the decode cache limits from Job 2. Report memory before and after on the 430 × 932 page.

**Checks** (eager decoding off; reopen the page fully before each):

1. **Open Style from the home**, for Sarah and for Keegan. *Expected:* the person appears in pictures on the first frame that shows a person. No 52 × 124 code figure, no size jump.
2. **Spin through all four faces** right after opening, quickly (four swipes in under a second), then with the arrows. *Expected:* no code frame at any face.
3. **Switch person** from the name list: Sarah, Keegan, each made person. *Expected:* no code frame.
4. **The moon and the sun** back and forth five times. *Expected:* no code frame.
5. **Put on a piece never worn this session,** one from each tab (tops, bottoms, dresses, shoes, extras, Ours, holiday), then a hairstyle and a hair color. *Expected:* the happy hop shows the new piece in pictures; no code frame.
6. **A favorite outfit** (the heart) with 5 or more pieces never worn this session. *Expected:* it goes on in pictures, no code frame.
7. **Card icons** on a fresh tab and page. *Expected:* each card shows its picture icon at once, never the code icon first. Same for the dragged icon under a finger (`SS.drawStyleDrag`).
8. **The Style camera** (top right) right after a spin or a new piece. *Expected:* the saved photo is in pictures. A photo must never keep a code figure (it's saved for good).
9. **Leave Style and come back** within a second, and after a minute away. *Expected:* no code frame either time.
10. **The home after Style:** close Style straight onto the home with a new outfit on. *Expected:* the map figure is a picture on its first frame too (Dec 8 sweep C 48 covers walking and poses; this is the Style hand-off).
11. **Add a check:** with eager decoding off, open Style, spin, switch person, toggle the moon and wear a new piece, and fail if `SS.figure` returns a code-sized canvas while that look is fully listed.

## B. Painting or patterning a part the picture can't show

**Cause found.** 102 of the 119 clothing pictures have **one** paintable part in their part map. The code pieces have more (sleeves, collar, hood, brim, button, buttons, straps, hem, sole). `showsPaint` in `pixart.js` sends **the whole person to code** when a painted color or a pattern sits on a part the picture doesn't have. That's by the spec's fallback rule, but it means "Paint parts → Sleeves" on a plain tee turns Sarah into code art on the Style screen and when she stands or walks on the map. Sitting and the other pose pictures still use pictures, so she flips between code and pictures as she moves.

The Designer's probe found these, for both people (each one: paint that part, or put a pattern on it):

- **Sleeves:** lilac hoodie, leopard sweater, cream turtleneck, mauve tee, plain tee, black tee, grey crewneck, cream ribbed tee, orange tee, the three camp shirts, white button-down, floral eyelet crop top, orange V-neck blouse, ditsy floral tie blouse, pink mesh top, green work shirt, leaf print shirt, forest green sweater, ugly Christmas sweater, rose flower cardigan, navy plaid cardigan, floral puffer, denim sherpa jacket, light denim jacket, yellow raincoat, denim button shirt, hot pink jacket, floral button shirt.
- **Collar:** ORANGE ROCKS tee and every tee, camp shirt and blouse above.
- **Hood:** lilac hoodie. **Buttons:** both cardigans.
- **Brim:** black cap, pink cap, cream cap, green cord cap.
- **Button:** straight jeans, light cuffed jeans, jean shorts, chino shorts, long cutoff jean shorts, grey sweat shorts, khaki chinos.
- **Straps:** pink slip dress, magenta slip dress, eyelet sundress, blue satin maxi dress, pink bralette, yellow crochet halter, black sports bra, coral tank.
- **Hem:** floral eyelet midi skirt, black mini skirt. **Sole:** strappy heels, sneakers, white sneakers.

**What to build:** Keegan is picking this on a card in the Designer's thread (Dec 9). The Designer recommended **"Only offer parts the picture has"**: while a person draws in pictures, the Paint parts row lists only the parts that piece's picture can show (`StudioArt.parts` for the view, plus `soleArtPart`), and a part it can't show follows the main part's color. Saved colors on hidden parts are kept in the save, untouched, so nothing is lost if a part map gains that part later. In code art (`?art=code`), every part shows as today. **Check the card's answer with Keegan before building this item.** If he picks "keep today's code fallback", skip the fix and keep only checks 3 and 4.

**Checks:**

1. For each piece above, on Sarah and on Keegan (where he can wear it): wear it, open Paint parts. *Expected:* only the parts the picture shows are offered (or, under the other pick, every part).
2. Paint and pattern every offered part. *Expected:* the picture changes exactly that part, at all four faces. The person never turns to code.
3. **An old save** with sleeves, a collar or a brim already painted (make one with `?art=code`, then reopen in pictures). *Expected:* the person draws in pictures; the saved colors are still in `ss.` save data; back in `?art=code` they show again.
4. **Map and poses with the same outfit:** stand, walk, sit, sleep, the phone, the bath, Cuddle up, cooking (stir), reading, the gift, painting, the cats' bowl and litter, the hug and kiss. *Expected:* pictures in every one, never code standing and picture sitting.

## C. Clothes stacking wrong ("two coats")

The Designer drew every coat over a hoodie, a tee, a tank and two dresses, on Sarah and on Keegan, front, side and back (`?art=pixellab`, eager on). Found:

**Coats with a top drawn into the picture** (from the reference photos). Over any top, they hide what she picked and show their own:

| Coat | Drawn-in top |
| --- | --- |
| `slate-puffer-vest` | cream long sleeves (shows over a tee, a tank, a dress, and on Keegan) |
| `hot-pink-jacket` | rainbow-striped sweater front |
| `floral-button-shirt` | white tank front |
| `yellow-raincoat` | lilac top front |

**A bulky top under a coat pokes out.** The lilac hoodie's sleeves show past the long wool coat, the denim sherpa jacket, the floral button shirt and the cardigans (most at the back), and its hood shows at the side. Its hem shows under shorter coats. The same is likely for other bulky tops (cable sweater, forest green sweater, leopard sweater, green flannel, ugly Christmas sweater, heart sweater).

**Overalls under a top.** The top draws over the overalls, so the bib and straps vanish and they look like jeans from the front (`ORDER` in `pixart.js`: bottom before top). Only a crop top or tank shows the straps.

**Checks:**

1. **Every coat over every top kind** (tee, tank, shirt, sweater, hoodie, flannel, crop top) and over 3 dresses (a slip dress, the sweater dress, the wrap dress), Sarah and Keegan (his own wardrobe only), all four faces. *Expected:* one coat, the picked top showing where the coat is open, nothing of the top outside the coat's sleeves or below its hem except where a real one would (a hoodie's hood is fine at the back of the neck if Keegan agrees).
2. **The four coats with drawn-in tops.** *Expected:* the top she picked shows. **Don't paint over the art in code.** List them in the changelog as a send-back: they need an open-front picture from the people art thread. Until one lands, report how they look with a tank, a tee and a dress.
3. **Bulky tops poking out.** If the top's pixels show outside a coat's own outline (sleeves wider, hem lower), suggest a fix in the changelog (for example, while a coat is on, the top layer draws only inside the body plus the coat's own pixels in the arm rows). Ask Keegan before building it if it changes how a piece looks on its own.
4. **Overalls.** With a tee, a shirt, a sweater and a hoodie. *Expected:* the bib and straps draw over the top (move overalls above the top in the stack for overalls only, or give them a bib layer). Same check for the overall dress.
5. **Scarf and bag.** The scarf with every coat and every hairstyle; the tote with every coat. *Expected:* the scarf sits at the neck over the coat and under long hair that falls in front; the tote strap goes over the coat; neither covers the face. (`ORDER` draws scarf and bag after hair and hats today.)
6. **Dress plus top or bottom.** Wear a dress, then a top, then a bottom, then the dress again (`SS.wear` removes the other). *Expected:* never a dress and a top or bottom drawn together, never the grey underlayer showing through a dress.
7. **The grey underlayer.** No top, no bottom, then a crop top, a bralette, a sports bra and a slip dress. *Expected:* the underlayer only where nothing's worn (spec 012 part D step 3), and skin where a crop top or an off-shoulder dress should show skin. Keegan with no top is bare-chested, no grey.
8. **Shoes under long bottoms and dresses:** every shoe with wide-leg trousers, the sweatpants, the maxi dress and the midi skirt. *Expected:* the shoes show below the hem; no hem swallows a boot.

## D. Hair and hats

1. **Code hair strands over hats at the side view.** In the side face, curved brown lines and a little hook are drawn over the beanie, the witch hat and the other hats. They're the code side-hair strokes (`strands()` and the `c.arc` in `sideHair`, `style.js` around lines 1014 to 1024) leaking through `SS.codeFace`: they draw with `c.stroke()`, which skips the face filter in `R()`. *Expected:* the code face overlay carries only the face's own strokes; no code hair over any picture, with or without a hat. Check every hairstyle at the side face, bare-headed and with each hat.
2. **The messy updo through hats.** The updo's curls stand up above and around the beanie, the pink cap and the green cord cap. *Expected:* a hat hides the hair above its brim (`hideHairAbove`, spec 012 part D step 11), for every hairstyle, every hat, all four faces.
3. **Every hairstyle × every hat × four faces,** Sarah's five, Keegan's three (and bald), each made person's. *Expected:* pictures in all; hair never pokes through a crown; nothing floats off the head.
4. **The sage bucket hat** is held (`SS.ART_PEOPLE_WAIT`), but it's still on the Extras tab, and wearing it turns the whole person to code everywhere (Style, map, every pose). *Expected:* while it's held, either hide its card or show it but draw it in code over a picture head. Ask Keegan which; until he answers, hide it in Life and Sandbox (no one owns it in a save yet unless she bought it: a save that wears it keeps it, and it shows in code).
5. **Hair colors:** every shade on Keegan and each made person, with highlights on and off. *Expected:* the picture hair takes the shade; Sarah stays copper (never the code ginger, never blonde).

## E. Every piece, swatch and view (Sarah and Keegan)

The Designer's probe wore every piece alone on each person, every swatch, at front, side and back, in Style and on the map (front, back and walk steps). All drew in pictures **except the sage bucket hat** (D 4). Keep that as a check:

1. **Add a check** that wears every piece each person can wear, in every swatch, and fails if `SS.artFigure` (faces 0 to 3) or the map stack is null for a piece that is switched on. Run it also on Keegan's sleep outfit and Sarah's.
2. **The renamed seven** (`tools/art-files.js`: camp shirts red floral and white, white button-down, light jean shorts, blue chino shorts and the others) and the **magenta slip dress** (borrows the pink slip dress picture). *Expected:* their own picture and colors, all four faces.
3. **Holiday pieces:** Christmas pajamas, ugly Christmas sweater, Santa hat, witch hat, heart sweater, out of season in Sandbox and in season in Life. *Expected:* pictures.
4. **Keegan's wardrobe** never shows a Sarah-only piece (dresses, skirts, the bralette and the rest of `HER_ONLY`), including through search, a favorite made on Sarah, or Copy. *Expected:* a favorite with her pieces puts only his allowed pieces on him.
5. **Prints:** the ORANGE ROCKS tee and a typed print on every tee kind, front and back, each ink color. *Expected:* the letters sit inside the print box on the picture at front and back, and don't show at the side.
6. **Code extras** (glasses, sunglasses, hoops, the claw clip) with every hairstyle and hat, all four faces. *Expected:* drawn over the picture head in the right spot; the clip hidden by a hat that covers it.

## F. Made people, kids and the Creator

The Designer's probe dressed a made person of each kind in each piece (`SS.madeArt`, `SS.artRowMissing`). Found:

- **Women's bodies** (slim, sturdy, curvy, broad, and nonbinary adults): 98 pieces in pictures, **19 in code**: the sage bucket hat and pieces drawn for one body only (`black-polo`, `light-blue-button-shirt`, `green-swirl-kimono`, `black-slim-jeans`, `black-canvas-sneakers` and the rest of that list).
- **Men's bodies:** 68 to 71 pieces in pictures, **46 to 49 in code**: every dress and skirt, the leggings, the heels and the other pieces drawn on Sarah's body only.
- **Kids and teens:** code until the Creator gives them a drawn face (`a young face without a drawn face`). Nonbinary kids and teens stay code (known and accepted).

**Checks:**

1. **For each made-person kind,** walk every wardrobe tab. *Expected:* report how many cards would turn that person to code. Don't hide cards: ask Keegan whether those cards should be hidden, marked, or left as code (2 to 4 options, one marked Recommended).
2. **Kids and teens:** make a kid and a teen of each gender in the Creator, pick a drawn face, dress them in each kid piece (`kid-*`) and both kid hairstyles. *Expected:* pictures throughout; kid hair on kid heads; a kid never offered an adult piece or an adult a kid piece.
3. **The Creator's Done → Style** for each kind. *Expected:* the same figure in the Creator preview and on the Style screen (no code in one and picture in the other).
4. **Code-only spots to confirm with Keegan.** These always draw the code figure today, even when the person has pictures:
   - the Creator's option cards (`creator.js` line 109, `SS.figureRaw`);
   - a made person's Favorites card picture (`style.js` line 1493);
   - the challenge board's client faces (`challenges.js` line 148).
   *Expected:* pictures where the person has them, with the same crop. If one of these is code on purpose, say so and leave it.
5. **Sarah's and Keegan's Favorites cards** use their map sprite. *Expected:* a picture map figure, never the code sprite, including for a favorite with a painted part (B).
6. **The Style name list thumbnails** (`style.js` line 1662). *Expected:* each person's picture head, cropped the same at 88 × 168 as at 52 × 124.

## G. The rest of the Style screen

1. **Tap a worn piece to edit it** (`slotAt`, `style.js` line 1554). Its heights were set for the 124 px code figure; the picture figure is 168 tall, so taps likely land on the wrong piece (a tap on the jeans may open the shoes, a tap on the face the top). *Expected:* a tap on each worn piece opens that piece, at all four faces, at 430 × 932, 375 × 667 and 320 × 480 (where the figure is scaled down). Measure from the picture's own layers if you can.
2. **The happy hop** on every change. *Expected:* the figure hops in pictures; the hearts sit by the picture's head.
3. **320 × 480:** the shrunk picture figure (Keegan, Dec 7: option A) with a tall hat (the witch hat) and the messy updo. *Expected:* nothing under the name button or into the tray.
4. **Gig outfits and outfit challenges** (`G.styleGig`, the guest): dress the guest in every tab. *Expected:* pictures where the guest's look has them, the same rules as made people; the result card shows the same figure.
5. **Copy colors and My colors** on clothes. *Expected:* a copied color lands only on parts the picture shows (B), and the person stays in pictures.
6. **Undo after each change** (if Style has it), leaving with Back, and reopening. *Expected:* the outfit and its colors are exactly as left, in pictures.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, plus the new checks from A 11, E 1 and the stacking checks you could automate.
- A dated `changelog.md` entry: each Fail by its number here and its fix; the boot and Style-open times and memory before and after section A's fix; the send-backs for the art threads (C 2, and anything else found); the questions for Keegan (B if not answered yet, D 4, F 1, F 4).
- Tick only a To do or Bugs line a fix closes completely.
- One PR per group of fixes. Merge each once its checks pass (Keegan's standing OK, Dec 5). Deploy to Dev; don't release.
- Tell Keegan in plain words what to try on the phone: open Style cold, spin, switch person, paint sleeves, a hoodie under a coat, overalls with a tee, a hat at the side view.
