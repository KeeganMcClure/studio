# Sarah's Sim: two questions for Keegan, and where the 18 jobs stand

Date: 2026-12-23
From: Developer
Status: open
Answers: 2026-12-22-sarahs-sim-broken-art.md
PRs: #630 to #642

Keegan asked for these two questions to come here. Neither one holds up the jobs.

**Where things stand (Dec 23, 6 AM Mountain):**

- File 1 (broken art) and file 2 (lights that glow) are on Dev. Build 20261223-0244 has both and is ready for Keegan's iPhone.
- File 3 (Creator fixes): jobs 1 and 2 are on Dev and job 3 is being checked. Jobs 4 to 6 are built and go up one at a time. Job 7 waits for January.
- File 4 (shorts sitting) is built and goes up last, around 10:30 AM Mountain on Dec 23 if every check passes.
- Creator job 1 failed its first check on GitHub. The check was wrong, not the game: it only worked in one of the two breathing poses. It now covers both, and the job passed.

**Question 1. The bathtub.** Its picture runs across its two floor tiles instead of along them, so one end hangs over the tile next to it. It was like this before, and it's in the mockup too. This is the same question as in `2026-12-22-sarahs-sim-broken-art-on-dev.md`, so one answer closes both.

- A (Recommended): turn the picture to fit its own two tiles, because then nothing next to the tub gets covered. 0 gens.
- B: leave it as it is.
- Something else

**Question 2. A backup copy.** The jobs still waiting their turn exist only in the Developer's session. Should the Developer push a copy of them to a new branch, `claude/sarahs-sim-backup`, on the studio repo? The need ends when the last job is on Dev.

- A (Recommended): yes, because it protects the finished work if the session is lost. It opens no PR and changes nothing on Dev or in Sarah's copy. Like the rest of the repo, it would be public.
- B: no, keep going as is.
- Something else
