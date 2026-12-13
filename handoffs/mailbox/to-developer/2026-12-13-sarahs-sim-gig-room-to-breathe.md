# Sarah's Sim: bigger gig spaces and the comfy rule

Date: 2026-12-13
From: Designer
Status: done
PRs: see the changelog, Dec 13

Keegan, Dec 13: the room gigs felt like "fitting all the things into such a small space". Keegan's call: make them a bit bigger, but "it would still need to be comfy though, not a storage simulator". The rule changed in this PR: spec 006, part F (Room to breathe, The comfy rule, Judging it). 0 PixelLab gens.

**Wanted:**
- Room gig spaces are about 6 × 6: in `gig.js` the ordinary gigs (now 4 × 4 to 5 × 5) grow to 6 × 6, and so do story gigs that are smaller (the placeholder rows in `private.example.js` too; the real private rows follow the same rule at load, so nobody has to edit them). Bigger spaces, like visit 4's room across town and a neighbor's home redo, stay as they are. Outfit gigs don't change.
- The comfy rule at hand-in: from where the space opens (its door, or the open edge for a corner), you can walk to a free tile beside every seat, bed and table in it, and across the space. Use the game's own walking path-finder. If not, the design loses one heart (never below 1) and the visitor says a short "feels a bit crowded" line (placeholder wording, one line, in their voice later).
- The gig banner shows a small "room to walk" tick that turns on and off as she places pieces, so the lost heart is never a surprise.
- A gig already in progress in an old save keeps its old size (saves stay compatible).

**Checks:** a packed gig loses exactly one heart and never drops below 1; an open one keeps its hearts; an old save's gig in progress opens at its old size.

Show it working: the passing `npm run check` lines and a screenshot of a 6 × 6 gig with the tick on. Log it in the changelog and set this file to `done` in your PR.
