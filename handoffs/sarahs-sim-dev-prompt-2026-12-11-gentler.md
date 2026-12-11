# Sarah's Sim: Developer prompt, Dec 11, 2026: four gentler moments (the nag and guilt audit)

Written by the Game Designer for Keegan, from the Dec 11 nag and guilt audit. That audit read every warning, low state and "sad" line in the game, then played a Life session with every need, both cats and the phone set low. The game is gentle already: nothing drains while she's away, nothing dies, Not now is always fine, and each tip shows once. The audit found four small stings, and Keegan picked (Dec 11) **all four**. The new lines are Claude drafts, and Keegan can change them. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There are four small jobs, all before the **Dec 19** freeze, and none of them needs new art. Read these first: the bible's pillar 3 (nothing goes wrong) and The cats, spec 006 part D (the cats' needs, her phone and the charger), spec 006 part B (plants and water), and the top of `changelog.md`. If a fix would change a bible rule or a spec, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## Job 1: a knocked-off piece goes back by itself

**Now:** when a cat's play need is low, `catNudge` in `agents.js` walks it to a small piece on a table and moves the piece to the floor. It deletes `host` and `spot` and saves. The piece stays on the floor for good, so Sarah has to notice it and put it back in Build. Over a few weeks, her rooms slowly come undone.

**Fix:**
1. When the cat knocks a piece down, keep where it came from on the piece (for example `p.knocked = { host: uid, spot: n }`), and save that too.
2. **Tapping a knocked piece** shows **PUT IT BACK** as the first button. One tap puts it back on its table, in its old spot (or the nearest free spot on that table).
3. **The next time the game opens**, every knocked piece whose table still exists goes back by itself, quietly, with no toast. If the table is gone, the piece stays where it is and `knocked` is cleared.
4. Moving the piece in Build clears `knocked`, because she has placed it herself.
5. The knock itself stays, with its "!" bubble. It's a cute moment. It just shouldn't cost her anything.

Check: knock a piece, reload, and it's back on its table. Knock a piece, tap it, PUT IT BACK, and it's back. Knock a piece, delete its table, reload, and the piece stays on the floor with no error.

## Job 2: plants get thirsty more slowly, in softer words

**Now:** `plants.js` `WATER_MS` is 20 minutes of play, which makes it the fastest timer in the game. A thirsty plant's card says "Thirsty, paused" in rose, a red-ish color.

**Fix:**
1. Change `WATER_MS` to **60 minutes** of play.
2. On the plant card, show **"Ready for a drink"** in place of "Thirsty, paused", in the soft ink color (`P.soft`) and not rose. "Getting thirsty" becomes **"Could use water soon"**.
3. The droop look, the pause in growing, "PERKED RIGHT UP" and the daily Water the garden chore all stay as they are.

## Job 3: a kinder line when the charger isn't there

**Now:** a wrong guess in the charger hunt (`phone.js` `huntTap`) shows **NOT THERE**, "She looks, and sighs.", with a dots bubble.

**Fix:** keep the NOT THERE title, and pick the second line from a small pool that doesn't repeat until it's used up (`S.shown`, like the hides):
- "Not under there. Try another spot."
- "Just crumbs. And a hair tie."
- "Nope. Ralph is no help."
- "It was here a minute ago..."

Keep the dots bubble (there's no question mark bubble, and it isn't worth new art).

## Job 4: a call with her mom always finishes

**Now:** her phone drains while she's on Video-call Mom. If it reaches 0 mid-call, `agents.js` ends the call: **HER PHONE DIED**, "The call dropped." A call with her mom cut off is a sad beat, even as a joke.

**Fix:**
1. During a call, the battery stops at 1% instead of going to 0.
2. When the call ends, if the battery is at 1%, the phone dies at that moment, with the toast **JUST MADE IT**, "Her phone died right after. Charge it: tap Sarah, then Charge."
3. Starting a call on a dead phone stays refused, as it is now (`game.js`, HER PHONE IS DEAD).

Check: start a call at 5% and let it run. The call plays to the end, then JUST MADE IT shows and the phone is at 0.

## When you're done

Add a dated `changelog.md` entry: what changed, the checks you ran (paste the passing `npm run check` lines), and any deviation from this prompt. Put the save field from Job 1 in the save notes. If a To do or Bugs line covers one of these jobs, tick it.
