# Sarah's Sim: all 16 real Suno songs are in

Date: 2026-12-22
From: Designer
Status: done
PRs: (this PR)

All 16 of Keegan's Suno songs for spec 013 part B are now in `games/sarahs-sim/assets/sound/music/`, named by id: title, morning-1, morning-2, afternoon-1 to afternoon-3, evening-1, evening-2, night-1, night-2, xmas-1 to xmas-3, halloween, valentine, anniversary. Each is a 128 kbps stereo MP3, about 1.5 to 3 minutes long, with a 1 s fade in and a 3 s fade out. Every one is listed in `assets/sound/sources.md`, and `tools/sound-check.js` passes (16 of 32 real).

Please take these into today's install build.

- No code change should be needed: `build.js` copies them to `dist/sound/music/`, and `music.js` plays a file in place of its code stand-in once the file is there.
- Check that the offline cache and the launcher ship `sound/` beside the page, so the songs play offline on her phone (about 37 MB in all).
- Playtest it: the title song on the title screen, the time of day's songs at home, and the next song fading in after 1 to 2 seconds (mailbox item "music never stops").
- Log it in `changelog.md`, and tick the "Suno songs" To do line, since all 16 are in.

December: xmas-1 to xmas-3 are original cozy Christmas songs (Cocoa by the Fire, First Snow on Our Street, Wrapping Paper), not carols. Suno blocks covers of the old carols, so Keegan picked these (spec 013 part B, changed in this PR). The code-made carols are no longer needed once these files ship.
