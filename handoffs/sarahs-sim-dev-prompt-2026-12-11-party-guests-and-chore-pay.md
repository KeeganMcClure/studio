# Sarah's Sim: Developer prompt, Dec 11, 2026: party guests over Christmas, and no pay for an untouched chore

Written by the Game Designer for Keegan, from the Dec 11 money and unlock pacing review. Keegan picked (Dec 11) **the party fix and the 0% chore fix, and coin pace stays as it is**. Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). There are two jobs, before the **Dec 19** freeze, and they need no new art. Read these first: spec 009 part C (parties), spec 008 parts D and E (real people, Invite over), spec 006 part E (chores), the Dec 8 bug-round prompt's **Job 7** (`handoffs/sarahs-sim-dev-prompt-2026-12-08-bug-round.md`), and the top of `changelog.md`. If a fix would change a bible rule or a spec, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

**Privacy:** real people's names and lines go in only at the final private build. Use the dummy rows in `private.example.js`, and never put a real name in the repo, a commit, a PR or the changelog.

## Job 1: friends and family come to parties (the Dec 8 Job 7, still not built)

**Now:** `SS.PARTY_FRIENDS` in `party.js` is still empty on main, so `SS.partyGuests` only ever finds neighbors, and the neighbors wait for their pictures until January. All through Christmas break, Life shows no party card on New Year's Eve, Invite over says "NOBODY TO INVITE YET", and Sandbox's party says "NOBODY CAN COME YET", even after Sarah has let friends and family in. Your Dec 8 changelog noted the reason: real people had no small walking figure for the home. That's no longer true. In a quick test today, `SS.addAgent(G, 'rp-<id>', 'guest', ...)` made a real person's guest on the map with no error.

**Fix:** build Dec 8 Job 7 as written. In short:
1. **Who comes:** every real person she has let in at least once whose figure draws in pictures, groups together with their kids, plus Creator people she's met and neighbors once their pictures are on. Fill `SS.PARTY_FRIENDS` (or replace it) from `people.js`, so the private build's real rows join with no extra step.
2. **At most 8 guests at once**, kids counted. If more have been met, the ones with the most hearts come first, and each group stays whole.
3. **Same as neighbors:** they arrive over a few minutes, mingle, chat, give one small holiday gift each, and 4 or more at once fires "A full house of visitors". Holiday lines for real people are private: put a dummy holiday pool in `private.example.js`, plus an optional `party` pool on each row that falls back to a general holiday pool.
4. **Invite over** (`street.js` `inviteOver`) uses the same guest list, so it works from the first visit.
5. **The party card on New Year's Eve** (and any later holiday) shows once she's let anyone in. If she has met nobody, there's no card, as now.

**Checks:** with neighbor pictures off and the dummy friend let in, the NYE card shows, the guest arrives, mingles and gives a gift, and Invite over works. With the dummy group and the friend let in, the full house fires at 4. With nobody let in, there's no card, and Invite over says NOBODY TO INVITE YET.

## Job 2: tapping Done on an untouched chore pays nothing

**Now:** `SS.choreRating` in `chores.js` never goes below 1 sparkle. Opening a chore and tapping Done at once pays 20 coins and shows the chore's praise line, "A shiny stack", over dirty plates.

**Fix:**
1. **Under a third done** (`pct < .34`), Done pays nothing and doesn't use up today's pay. The end card shows **SAVED FOR LATER**, "Come back to it any time.", with no sparkles and no praise line. The chore stays ready, and its sparkle stays on.
2. A third done or more works as now: 1 to 3 sparkles, 20 to 40 coins once a day.
3. The "no way to fail" rule stays. Nothing is lost, and nothing scolds her.

**Check:** open a chore, tap Done at once. That pays 0, shows SAVED FOR LATER, and the sparkle is still there. Do it properly after that, and it pays as normal the same day.

## When you're done

Add a dated `changelog.md` entry: what changed, the checks you ran (paste the passing `npm run check` lines), and any deviation from this prompt. Tick the Dec 8 Job 7 line wherever it's tracked. Tell Keegan what to look for with his real rows (`node tools/check.js --private`): friends he has let in turning up on New Year's Eve.
