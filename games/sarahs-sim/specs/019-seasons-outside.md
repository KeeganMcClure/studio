# Spec 019: Seasons outside the home

Status: mockup approved by Keegan, Dec 31, 2026 · Written 2026-12-31 by the Game Designer · Game: Sarah's Sim · To do: Seasons outside the home · **Must be on Sarah's phone by Mar 1, 2027**

## In plain words

The street around the home is drawn as snow all year. On March 1 her lawn turns green, but the roofs, street and ground around it stay white. The Block goes the other way: it stays snowy until March 19. This spec makes everything outside follow one set of dates, gives each season its own look, adds a rainy day now and then, and swaps the plain brick buildings behind the home for the drawn rowhouses from The Block.

No PixelLab gens. No new pictures. Saves don't change.

Mockup: `mockups/seasons-v1.png` (the real game with the new outside added). Code reference: `mockups/seasons-v1.js`, a patched copy of `src/sky.js`. It's a picture tool, not finished code.

## Bible sections this spec relies on

- `bible.md`, Real date: seasons follow the date on her phone, and snow falls in winter.
- `bible.md`, Garden, Seasons: beds rest under snow in winter.
- `bible.md`, Title and cover: Christmas lights in December.
- `bible.md`, To do, Roadmap to March: seasons and rain outside.
- `specs/001-home-and-decorating.md` part B, The sky, The neighborhood around the home, A street in front. This spec replaces the snowy ground outside winter and the plain rowhouses. The sky's hours and colors, the far towers, the lamp and the layout of the streets stay.
- `specs/005-garden-and-yard.md` part B: planting dates. They don't change.

## Part A: One set of dates

1. What the outside **looks like** follows the months, in every mode: winter December to February, spring March to May, summer June to August, fall September to November. This is `SS.season`, which the lawn uses already.
2. What **grows and what chores show** keeps the garden's own dates (`SS.gardenSeason`, spring starts March 20).
3. *Claude default:* everything drawn as snow, blossom or leaves uses rule 1. That covers the ground, the street, the houses, The Block, the view through the windows, and the snow on garden beds. So on March 1 all the snow goes at once.
4. *Claude default:* on The Block, the string lights, the bulbs in the trees and the door wreaths show only on Christmas's own season days, not all winter.

## Part B: The ground and the streets

Day colors. Winter keeps today's day, dusk and night colors.

| | Winter | Spring | Summer | Fall |
| --- | --- | --- | --- | --- |
| Ground | `#f3f1ee` | `#a5cb8b` | `#8dba72` | `#adb874` |
| Faint lines, tufts | `#e1e5ec` | `#8fb978` | `#78a75f` | `#96a261` |
| Tuft highlights | `#ffffff` | `#c6e2ac` | `#aed394` | `#c8cf90` |
| Lawn's second square | same as ground | `#9ec583` | `#86b36b` | `#a5b06c` |
| Road | `#cfd3da` | `#b3b1b9` | `#b5b1b3` | `#b1abb0` |
| Curb | `#bfc4cc` | `#d2ccc5` | `#d4cdc3` | `#cfc6be` |
| Brick sidewalk | `#e6dcd6` | `#d5ab9b` | `#d6a78f` | `#cd9f8b` |
| Sidewalk lines | `#d5c8c1` | `#c0937f` | `#c18f77` | `#b78672` |
| Road's dashed line | `#ece6da` | `#e8dfc8` | `#ebe0c2` | `#e6d9bf` |

1. **Dusk and night** outside winter: darken each day color by the same share the snow darkens (dusk snow over day snow, night snow over day snow, red, green and blue each on their own), and make night 1.2 times brighter so the grass doesn't go black.
2. **Her lawn is the same color as the ground around it** in every season and at every hour. The winter lawn already does this with its own layer behind the light (`look.snowGround`). Use that layer all year. Soil and gravel are covered only when there is snow.
3. **On the ground:** small flowers in spring, tufts and a few pale flowers in summer, fallen leaves on the grass and sidewalks in fall, small dips in winter. In winter, a thin bank of snow lies along both curbs of the front road.
4. The ground reaches the bottom and sides of a tall phone screen, with no bare band.
5. **A brick sidewalk** one tile wide runs in front of the houses across both back streets.

## Part C: The drawn houses and trees

1. The two rows across the back streets use The Block's Priya, Dot, and Marco and Jules houses at the size they're drawn. The right row is as drawn and the left row is mirrored. Not Sarah's own house, and not Theo's, whose mural would repeat. The order is in the code reference.
2. **They stay in the background:** each is blended 24% toward the sky's middle color, so the home is the brightest thing on screen. At dusk and night they darken, and about two windows in three glow warm. Light or leave dark each window as a whole (the mockup's quick method lights a few windows only partway).
3. The corner where the rows meet is filled with plain brick and a roof. No ground shows through.
4. **Winter:** snow on the flat roofs, along the top edges and on the plants. Flowers in the window boxes and pots give way to greens. Most of the snow in the mockup is found from the picture itself, so no new art is needed.
5. **Street trees:** `street-tree` in spring (pink and light green), summer (two greens) and fall (orange and gold), and `street-tree-bare` in winter. They stand on the far sidewalks and on the grass well in front of the home. A tree never stands where its top would reach the lot, because the street is drawn behind the home.
6. `street-tree` has snow drawn in its pit and a few orange pixels at its top. Outside winter, color the pit snow as stone. Outside fall, clear the orange. Do the same on The Block.

## Part D: What falls, and rainy days

1. **Falling, behind the home and never over it:** petals in spring, leaves in fall, snow in winter, nothing in summer. About 16 bits on screen, or 34 of snow, drifting slowly.
2. **Through her windows** she sees the same thing fall. Snow does this today.
3. **Rainy days:** *Claude default:* about 1 day in 5 in spring, 1 in 8 in summer and 1 in 6 in fall, never in winter. The date picks it, so it rains all of that day and it's the same day if she reopens the game. Never on a holiday or a birthday. It isn't the real weather, because the game works offline.
4. On a rainy day the sky turns grey, the ground and streets get a little darker, puddles lie on the front road, and thin rain falls outside and past the windows. The Block gets the same rain and grey sky.
5. Rain is only a look. It doesn't water plants, stop chores or change anyone's mood.
6. Reduced motion on the phone: nothing falls, and the rest still shows.

## Speed and safety

- Tone each house and tree once per season, sky and rain, then keep it. In the mockup the first drawing took 0.1 to 0.35 seconds on a test computer, so do the work in small pieces and don't let the screen stop. Drop the pictures for skies no longer in use.
- During the 30-minute blends, step the tones instead of redoing them every minute.
- Pictures decode late: `StudioArt.has` says no the first time it's asked. Don't keep a saved backdrop that's missing a house. Draw the old brick buildings until the pictures are ready.
- What falls is the only thing drawn every frame. The backdrop stays cached.
- One switch in code brings back today's outside.

## Not in this spec

New sounds for rain, puddles or snowmen to tap, real weather, changes to the sky's colors, changes to the title screen or cover.

## Done when

- The screens match the mockup on the same dates and times at 430 × 932, and look right at 375 × 667 and at 1×, 2× and 3×.
- On Feb 28 everything outside is snowy, and on Mar 1 nothing is: the lawn, the ground, the roofs, the beds, the windows and The Block.
- It looks right on all 3 floors, in all 4 turns, in the yard, in Sandbox, in favorite-room pictures, and at dawn, day, dusk and night.
- `npm run check` passes, with new checks that the lawn and the ground are the same color in all four seasons, that Feb 28 and Mar 1 differ as above, that the same date gives the same rain twice, and that the switch gives back today's picture.
- Panning and zooming take no longer than about 20% more than today, on a slowed-down test browser.
- Keegan has tried it on a real iPhone.
