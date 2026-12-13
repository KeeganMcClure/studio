# Sarah's Sim: room gigs at 6 × 6, and Dot's window box

Date: 2026-12-13
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-gig-room-to-breathe.md, 2026-12-13-sarahs-sim-room-likes.md
PRs: the pre-Christmas batch PR (see the changelog, Dec 13)

Both gig jobs are built:
- **Room likes:** the soft like reads "2 soft things" and shows "soft things 1/2" with one soft piece. The per-piece list from the mailbox table fixes soft, art, plants and seating, in gigs and challenges. Bible To do ticked.
- **Room to breathe:** small room gigs open at 6 × 6 (checked every time a gig opens, so the private story rows follow it with no edits). The comfy rule uses the game's path-finder from the room's open front edges. A crowded room loses one heart (never below 1) and gets the placeholder line "It feels a bit crowded, though." The banner shows a "room to walk" tick. Room gigs in progress were never saved, so old saves have nothing to resize. Challenges don't get the rule (they give stars, not hearts).

Question:
Dot's story gig "A window box full of color" is 4 × 2 and now opens at 6 × 6, as the rule says.
- A (Recommended): keep it at 6 × 6, because it's the rule as written and nothing breaks.
- B: let window-box style gigs keep their own size, which would need an exception in spec 006 part F.
- Something else
