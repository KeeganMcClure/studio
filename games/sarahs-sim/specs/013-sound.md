# Spec 013: Sound and music

Status: draft, for Keegan's review · Written 2026-12-07 by the Game Designer · Game: Sarah's Sim · To do: Sound

## In plain words

Sarah's Sim gets sound. It has had none until now.

- **Music:** about 10 cozy everyday songs made with Suno. They change with the time of day. In December, cozy original Christmas songs play. Halloween, Valentine's Day and their July 10 anniversary each get a song of their own.
- **The cats:** Louie and Ralph meow, chirp and purr in their own real voices, recorded by Keegan.
- **Sound effects:** soft taps, chimes and coins are made in code. A few sounds that code can't make well (a page turn, a sizzle, the fire, the mower, the vacuum and the blender) are free real recordings.
- **Room sounds:** things already in the home make a quiet sound while she's near them. A lit fire pit or fireplace crackles, candles flutter, and a napping cat purrs.
- **Silent mode:** when her iPhone is on silent, the game is silent too, the way iPhone games usually work. Her own music or podcast keeps playing alongside the game.
- **Volume:** Music and Sounds each have their own volume in the Start menu. The game remembers them.

You can hear what code-made sound is like on [Sarah's Sim sound samples](https://claude.ai/artifact/3J6Z5dijFAGwgc5vtWDPv3). The Suno songs and the cat recordings will sound warmer and more real than that.

## Decisions (Keegan, Dec 6, 2026, Mountain time)

| Question | Keegan's pick |
| --- | --- |
| Where the music comes from | Suno songs, on the paid plan for one month ($10) |
| Cat sounds | Record the real Louie and Ralph |
| Sound effects | Made in code, plus a few real recordings |
| Silent mode | Go quiet on silent, the iPhone's usual way |
| Holiday music | Christmas, plus Halloween, Valentine's Day and their anniversary |
| Room sounds | Yes, but only from things already in the home (no rainy days) |

## Bible sections this spec relies on

The bible wins over this spec (`studio-bible/studio.md`, Specs).

| Source | Section | What it sets |
| --- | --- | --- |
| `games/sarahs-sim/bible.md` | Sound (new in this PR) | The picks above, and the named exception to the studio's no-sound rule |
| `games/sarahs-sim/bible.md` | Overview; Design pillars | Cozy, never stressful; it's ours (their cats, their holidays) |
| `games/sarahs-sim/bible.md` | Play → The cats | Louie chats until he gets a treat; Ralph hates loud noises and slowly leaves when the vacuum, blender or mower starts |
| `games/sarahs-sim/bible.md` | Homes and people → Holidays; Anniversary (July 10) | Which days are holidays |
| `games/sarahs-sim/bible.md` | Title and cover | The first-open gift and the title, which give the first tap |
| `games/sarahs-sim/bible.md` | Saves | Kept once for the whole game, like favorites; backups are a file |
| `games/sarahs-sim/bible.md` | Decorating → Quality of life | The Bigger text switch, which moves into Settings (part F) |
| `studio-bible/art-style.md` | Fonts and sound | "No sound or music": Sarah's Sim is a named exception |
| `studio-bible/controls.md` | Target screen | iOS blocks sound until the first tap |
| `studio-bible/launcher.md` | (offline) | Every game plays offline once it has loaded |
| `studio-bible/saves.md` | All | Save version, backward compatible saves, test saves |

## Part A: Turning sound on safely

- **First tap:** iPhones allow no sound until the player taps. The first-open gift and the title screen already ask for a tap, so that tap starts the sound. No new Press Start screen is needed (`studio-bible/controls.md`, Target screen): the title screen plays that role.
- **Silent mode:** the game uses the iPhone's usual setting for game sound, so it is muted when the phone is on silent and mixes with her own music or podcast instead of pausing it. Where the browser offers it, the Developer sets this on purpose (the audio session type `ambient`) and doesn't rely on the default. Every sound, music included, must go quiet on silent. Test it on a real iPhone with silent mode on and off.
- **Leaving the game:** when she switches apps or locks the phone, the sound fades out and stops. It picks up again when she comes back, with the song carrying on where it was.
- **No sound never breaks the game:** if the browser blocks sound, a file can't load, or the phone is offline, the game plays on silently with no error on screen.
- **Phone calls and other apps:** if another app takes over the sound (a call, a video), the game steps back and resumes afterward, as above.

## Part B: Music

### The songs

Made with Suno on its paid plan, so they can be used. Only songs downloaded while the plan is active may be used, and Pro allows 20 downloads a month: this list uses 16 and leaves 4 for redoes.

| # | Song | When it plays | Feel |
| --- | --- | --- | --- |
| 1 | Title | The title screen | Warm and welcoming, with a hint of a music box |
| 2-3 | Morning 1 and 2 | 6 AM to noon | Light piano and acoustic guitar, slow coffee mornings |
| 4-6 | Afternoon 1 to 3 | Noon to 6 PM | Gentle and a little brighter, good for decorating |
| 7-8 | Evening 1 and 2 | 6 PM to 10 PM | Soft lo-fi keys, lamp light |
| 9-10 | Night 1 and 2 | 10 PM to 6 AM | Very quiet and sleepy |
| 11-13 | Christmas 1 to 3 | All of December, in place of the everyday songs except Title | Original cozy lo-fi Christmas songs: Cocoa by the Fire, First Snow on Our Street and Wrapping Paper. Keegan, Dec 22, 2026: Suno blocks covers of the old carols, so these replace them. The code-made carols play until the files land. |
| 14 | Halloween | Oct 24 to Oct 31 | Cozy-spooky, never scary |
| 15 | Valentine's Day | Feb 14 | Sweet and romantic |
| 16 | Our anniversary | July 10 | Their special song, tender |

- The time of day comes from the phone's clock in every mode, Sandbox included.
- On a holiday day, its song plays first when she opens the game, then joins the songs for that time of day.

### How songs play

- **Instrumental only,** no singing, so nothing competes with reading.
- **A gentle playlist:** songs for the current time play in shuffled order, never the same song twice in a row. **Always music** (Keegan, Dec 22, 2026): when a song ends, the next one fades in after about 1 to 2 seconds, so the music never stops. (Replaces the 20 to 40 second quiet gap.)
- **Changes fade:** when the time of day changes, the current song finishes first. Opening the title or a screen with its own song fades over 2 seconds.
- **Minigames and menus** keep the home's music. Nothing in the game has its own song apart from the title and the holidays.

### Making the songs (Keegan, with the Designer)

- Keegan subscribes to Suno Pro for one month. The Designer writes a prompt for each song in the table above (style words such as "cozy instrumental, soft piano, acoustic guitar, lo-fi, gentle, warm, 70 bpm, no vocals"), and Keegan or the Designer makes them in Suno while Keegan is signed in.
- Keegan picks each song he likes. Only the songs he picks are downloaded, so the 20 downloads aren't spent on tries.
- The picked songs go in the Game Designer project files first, as `gift-life-sim/sound/music/<id>.mp3`, with the prompt beside each. The Developer copies them into the game.
- Before the month ends, download everything needed (the trailer may want songs too).

### Files

- MP3, stereo, 96 to 128 kbps, trimmed so each song starts and ends softly. About 2 to 3 minutes each, about 2 to 3 MB.
- In `games/sarahs-sim/assets/sound/music/`, named by id: `title`, `morning-1`, `morning-2`, `afternoon-1` to `afternoon-3`, `evening-1`, `evening-2`, `night-1`, `night-2`, `xmas-1` to `xmas-3`, `halloween`, `valentine`, `anniversary`.
- `assets/sound/sources.md` lists each file, where it came from (Suno and the plan, a free sound site and its license, or Keegan's recording) and the date.
- **Loading:** the game never waits for music. The first song for the current time loads after the title appears, then the rest load in the background one at a time. Once a song has loaded it plays offline. A song that hasn't loaded is skipped.

## Part C: The cats

- **Recordings:** Keegan records each cat on his phone: 2 or 3 meows, a chirp or trill if they do one, and about 10 seconds of purring with the phone close. The Designer picks and trims the best and saves them in the project files as `gift-life-sim/sound/cats/<cat>-<sound>-<n>`. They go in `assets/sound/cats/` as MP3 (mono, short, trimmed to the sound).
- **When they sound:**

| Moment | Sound |
| --- | --- |
| She taps a cat | That cat's meow (one of his, at random) |
| Louie asks for a treat (he chats until he gets one) | Louie meows, a little more often than Ralph |
| A cat greets her when she opens the game or comes home | A chirp or trill |
| She pets a cat | That cat's purr, for as long as the petting lasts |
| A cat naps near Sarah | A soft purr (part E) |

- **Until the recordings arrive,** the code-made cat from the sound samples stands in, so the game can be built and tested now. Each recording swaps in when it's ready.
- **Ralph and loud noises:** when the vacuum, blender or mower starts, Ralph still slowly leaves the room as now. The purr lines and other on-screen signs stay too, so a muted phone shows everything.

## Part D: Sound effects

Soft, short and quiet, so they never get tiring. All of them play under the Sounds volume.

| Moment | Sound | Made by |
| --- | --- | --- |
| Any button or menu row | Tap: a soft pop | Code |
| A menu or card opens (Start menu, catalog, wardrobe, memory book) | Two rising chime notes | Code |
| A menu or card closes | Two falling chime notes | Code |
| She lifts a piece of furniture or clothing | A soft rising whoosh | Code |
| She puts a piece down | A soft wooden thunk | Code |
| A piece can't go there | A low, gentle bump (never a buzzer) | Code |
| Coins come in (gig, chore) | Two bright coin notes | Code |
| Something new unlocks, or a memory book page fills | A sparkle of rising notes with a bell | Code |
| A note from Keegan is found | The sparkle, slower and warmer | Code |
| Lamp or light switched on or off | A small click | Code |
| Watering the garden | Little water bubbles | Code |
| A visitor arrives | A soft door chime | Code |
| Opening the first-open gift | Paper rustle, then the sparkle | Code (rustle may use the page turn) |
| Memory book or Guide page turn | A paper page | Real recording |
| Cooking at the stove | A sizzle while the pan is on | Real recording |
| Mowing (chore minigame) | A mower, quiet and short, only while she drags it | Real recording |
| Vacuum, blender | Quiet and short, only while running | Real recording |

- **Code-made sounds** start from the drawing code on the sound samples page (tap, menu open and close, pick up, put down, coins, something new, lamp switch, watering can). The Developer copies that code into the game and may tune it.
- **Real recordings** come only from free sites whose license lets anyone use them for anything with no credit needed (CC0, such as Freesound files marked CC0, or Kenney's packs). Each one is listed in `assets/sound/sources.md`. Kept short and quiet, MP3 in `assets/sound/fx/`.
- **Loudness:** no sound is louder than the music at the same volume setting. The mower, vacuum and blender are the softest of all.
- **At most a few at once:** if many sounds would play together (for example fast taps), only the newest few play.

## Part E: Room sounds

- Only from things already in the home, never new weather or new rules:
  - A **lit fire pit or fireplace** crackles softly.
  - **Lit candles** (candles, candle trio, candle cluster, date candles) make a very faint flutter.
  - A **napping cat** purrs softly.
- They play only when the piece or cat is on screen and within about 4 tiles of Sarah, louder the closer she is. At most two at once, the closest ones.
- They fade in and out over about a second, under the Sounds volume.
- The fire crackle is a real recording (part D). The candle flutter is made in code. The nap purr uses the cat's own recorded purr, played quieter.

## Part F: Settings and saves

- **Settings row:** the Start menu's BIGGER TEXT row becomes **SETTINGS**, so the menu doesn't get longer. It opens a small menu card (Art, Menu surface) with three rows:
  - **MUSIC:** a volume bar of 10 steps, starting at 6.
  - **SOUNDS:** a volume bar of 10 steps, starting at 7.
  - **BIGGER TEXT:** the same switch as today.
  - Left and right on the D-pad, or a tap on the bar, change a volume. A short tap sound plays at the new Sounds level so she hears it. B goes back.
- **The title:** a small speaker button in a corner of the title screen turns all sound off or on. It's the same as setting both bars to 0 and back.
- **Saving:** the volumes and the title's on/off are kept once for the whole game, like the Guide, in a new key `ss.sound`. A save without it reads as the starting volumes, so old saves need no upgrade step. Backup files include it (`engine/backup.js` copies every `ss.` key).
- The Guide's Getting around page gets one line about Settings.

## Part G: Checks

- `npm run check` runs with sound blocked (the automatic checks' browser has no speaker): the game must load, play and pass every check with no audio errors.
- Add a check that every file named in the music, cat and effects lists exists, and that `sources.md` lists it.
- Phone test (Keegan, on an iPhone): sound starts after the first tap; silent mode on means no sound, off means sound; her own music keeps playing alongside; locking the phone fades the music; the volumes are remembered after closing the game.

## Claude defaults (Keegan can change any of these)

- The song list, the time-of-day hours and the Halloween week.
- BIGGER TEXT moving into the new SETTINGS card.
- The starting volumes (Music 6, Sounds 7).
- The speaker button on the title.
- The sound for each moment in part D.

## What's left after this spec

- Keegan subscribes to Suno and the songs are made and picked (part B).
- Keegan records Louie and Ralph (part C).
- The Designer finds and checks the CC0 recordings for part D's real sounds.
