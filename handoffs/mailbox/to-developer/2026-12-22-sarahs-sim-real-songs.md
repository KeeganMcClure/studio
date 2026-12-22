# Sarah's Sim: 13 real Suno songs are in

Date: 2026-12-22
From: Designer
Status: open
PRs: (this PR)

Keegan's Suno songs for spec 013 part B are now in `games/sarahs-sim/assets/sound/music/`, named by id: title, morning-1, morning-2, afternoon-1 to afternoon-3, evening-1, evening-2, night-1, night-2, halloween, valentine, anniversary. Each is a 128 kbps stereo MP3, about 1.5 to 3 minutes long, with a 1 s fade in and a 3 s fade out. Every one is listed in `assets/sound/sources.md`, and `tools/sound-check.js` passes (13 of 32 real).

Please take these into today's install build.

- No code change should be needed: `build.js` copies them to `dist/sound/music/`, and `music.js` plays a file in place of its code stand-in once the file is there.
- Check that the offline cache and the launcher ship `sound/` beside the page, so the songs play offline on her phone (about 31 MB in all).
- Playtest it: the title song on the title screen, the time of day's songs at home, and the next song fading in after 1 to 2 seconds (mailbox item "music never stops").
- Log it in `changelog.md`, and tick the "Suno songs" To do line only once all 16 are in.

Still coming: xmas-1 to xmas-3. Suno blocks covers of the old carols, so Keegan picked original cozy Christmas songs in their place (spec 013 part B, changed in this PR). He is making them now, and they'll arrive in a follow-up message. Until then the code carols keep playing in December, and no code change is needed.
