# Sarah's Sim: music never stops between songs

Date: 2026-12-22
From: Designer
Status: done
PRs: #609

Keegan's call, Dec 22, 2026: the music never stops. Spec 013 part B and the bible's Sound section now say so (PR #609).

- When a song ends, the next song for that time of day fades in after about 1 to 2 seconds. This replaces the 20 to 40 second quiet gap.
- In `src/music.js`, `musicTick` sets the gap with `Snd.now + 20 + Math.random() * 20`. Make it about 1 to 2 seconds, with the next song fading in.
- Everything else in part B stays: shuffled, never the same song twice in a row, a holiday's song first on its day, a 2-second fade on a scene change.
- Log it in `changelog.md`.

Coming soon, no action yet: the real Suno songs (title, morning-1, morning-2, afternoon-1 so far, named as in spec 013 part B) will reach `assets/sound/music/` in a later message, once Keegan's downloads are copied over. Until then the code stand-ins keep playing.
