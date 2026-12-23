# Spec 017: Lights that glow

Status: asked for now by Keegan, Dec 22, 2026 (Mountain time) · Written 2026-12-22 by the Game Designer · Game: Sarah's Sim · To do: Lights that glow

## In plain words

At night the game lays one dark color over the whole home, so the things that make light go dark too: the Christmas tree, the December wall lights and the lampshades. The lamp glow is then added on top as a pale haze that washes out the room and leaks onto the lawn. This spec turns that around. The dark stays, lamps lift it where they shine, and bulbs stay lit. Furniture also gets a soft shadow on the floor.

No PixelLab gens. No new pictures.

Mockup: `mockups/light-v1.png` (made from the real game, floor 1 at 2× zoom, 9 PM and 11 PM, now and new).

## Bible sections this spec relies on

- `bible.md`, Art: warm and cozy, warm lamp light, light from the upper left, soft shadows under everything.
- `bible.md`, Furniture art: lamps glow and flicker, tree lights twinkle.
- `specs/006-life-mode.md` part A: the four times of day and when lamps come on. Those times and night colors don't change.

## Rules

1. **Lamps lift the dark.** Where a lit lamp shines, the night color moves toward a warm, near-white light, so furniture shows its real colors. No pale haze over the room.
2. **What glows stays bright.** These are drawn at full brightness with a small warm halo: bulbs on the Christmas trees and their stars, December's wall lights, string lights, garlands, candles and lit lampshades. Only while they're on, and only the parts really in view: nothing glows through something standing in front of it.
3. **Soft, not blinding.** A lampshade keeps its shape and its own color. No pure white blobs.
4. **Trees give light** to the floor around them, about half as strong as a floor lamp.
5. **Light stays in the home.** Lamp light never lands on the lawn, the street, the houses behind, or the outside of the brick walls. It must be one even shape in all four turns, with no seams between floor tiles.
6. **Window glow.** At dusk and night, the ground floor's front windows throw a faint warm patch on the ground outside. It's drawn behind the home, so it never shows over a wall. Skip this one first if time runs short.
7. **Floor shadows.** Every piece standing on the floor gets a soft shadow at its foot, falling a little to the lower right on screen, in every turn. Not rugs, wall pieces, hanging lamps or things on tables. It's under furniture, people and cats, and over rugs. Code drawings that already have a shadow don't get a second one.
8. **Day and Sandbox** keep their bright look. Floor shadows show there too. With no night color, lamps keep today's gentle glow, kept inside the home by rule 5.

## Speed and safety

- The phone must feel as smooth as now. Work out bulbs and light shapes once and keep them until something changes. Never read pixels back from the canvas every frame.
- One switch in code turns all of it off, and with it off the game draws exactly as it does today.
- Saves don't change.

## Done when

- The screens match the mockup side by side at 9 PM and 11 PM, at 1×, 2× and 3×.
- It looks right on all 3 floors, in all 4 turns, with walls up, cut and down, at dusk, night and dawn, and in Sandbox.
- A lamp that is off looks off.
- `npm run check` passes, with a new check that a tree bulb stays bright at 11 PM, that the lawn gets no lamp light, and that the switch gives back today's picture.
- Drawing a frame at 3× at night takes no more than about 20% longer than today, on a slowed-down test browser.
- Keegan has tried it on a real iPhone.
