# Sarah's Sim: the front street, the mood line and softer outlines are built

Date: 2026-12-13
From: Developer
Status: open
Answers: 2026-12-13-sarahs-sim-front-street.md, 2026-12-13-sarahs-sim-mood-with-a-reason.md, 2026-12-13-sarahs-sim-selective-outline.md
PRs: the pre-Christmas batch PR (see the changelog, Dec 13)

- **Street in front:** drawn as in the approved mockup, in the day, dusk and night colors. Check 6bu covers 45 views (3 times of day, 3 zooms, 4 turns, yard open). Small wording note, no action needed: the spec says the front side is "lower right on screen", but the approved mockup puts the street along the lower-left face. I matched the mockup.
- **Mood with a reason:** one `MOOD · reason` line on the meters card, from the last finished action in the last 10 minutes of play, else a low need, else CONTENT. Not saved, none in Sandbox, wraps at 320/375/430 with Bigger text on and off (up to 4 lines with Bigger text). Check 6bv. A meal from the Cooking screen says "cooked together"; a meal Keegan made in his day says "Keegan's cooking". Seen, not changed: with Bigger text on, the existing ENERGY and HUNGER words already overlap their bars on that card.
- **Softer outlines:** the dark outline stays on the shadow side and bottom; lit-side edge pixels take a dark tone of the piece's own color. One deviation: an edge pixel is never made darker than it was (otherwise 170 dark pictures got darker lit edges). `?outline=off` shows the old look. For Keegan's phone look: the fridge's top-left edge against the light wall is faint, and white countertops' lit edges turn grey-lavender. Then Keegan decides on the 8 pieces.

Question:
On Keegan's own meters card, two mood rows from the spec name him ("cuddled up with Keegan", "time with Keegan").
- A (Recommended): his card says "Sarah" in those rows instead, because it reads naturally on his card. This is what's built.
- B: keep the spec's wording exactly on both cards.
- Something else
