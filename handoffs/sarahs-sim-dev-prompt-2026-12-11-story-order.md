# Sarah's Sim: Developer prompt, Dec 11, 2026: friends' stories finish one at a time

Written by the Game Designer for Keegan, from the Dec 11 weeks 3 and 4 long-play review. Keegan said go (Dec 11). Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). It's one small job, before the **Dec 19** freeze. Read these first: spec 008 parts B and D (story visits, Pacing, Neighbors wait for their pictures), `visitors.js` `SS.visitorDue`, and the top of `changelog.md`. If a fix would change a bible rule or a spec, stop and ask Keegan, with 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else".

## The job: the oldest started story goes first

**Now:** `SS.visitorDue` picks the day's one story visit from the open stories **sorted by fewest visits done** (`story.sort` by `step`, lowest first). With seven friend stories starting on days 3, 5, 7, 8, 9, 10 and 12, they all creep forward together. Played daily, no story reaches its 4th visit (the thank-you and the set) until **day 24**, and then all seven finish on days 24 to 30. When the four neighbors switch on in January, their new stories start at 0 and jump the line, which pushes the first finish to about **day 36**. Sarah plays three weeks with no story payoff, then gets one every day.

**Fix:**
1. Sort the open stories by **most visits done first**. Break ties by the earlier start day, then by the order they're listed now. Everything else stays: one story visit a day in all, at most one visitor each time she opens the game, Not now waits a day, and a neighbor waiting for pictures is skipped.
2. That gives one finished story about every 4 days when she plays daily: days 6, 10, 14, 18, 22, 26 and 30, then the neighbors once they're on.
3. **Saves:** nothing changes in the save. A save mid-way just carries on with the new order, starting with whoever has the most visits done.
4. **On days with no story visit due** (every open story has had its visit today, or was put off with Not now), ordinary visits work as now.

**Check:** with the placeholder story rows, play Life by clock from day 1 to day 40, opening once a day and letting everyone in. Each story finishes (its 4th visit) before the next one passes visit 1, except where a story's start day hasn't come yet. Story visits never happen twice in one day. With the neighbors switched on from day 17, they come after the friends' stories already started. Paste the day each story finished in the changelog.

Add a dated `changelog.md` entry: what changed, the checks you ran (paste the passing `npm run check` lines), and any deviation from this prompt.
