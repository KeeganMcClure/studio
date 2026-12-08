# Sarah's Sim: Developer prompt, Dec 8, 2026: group visits, faces batch 2, family tree

Copy everything below the line into the Developer.

---

You're the Game Developer on KeeganMcClure/studio. This session is Sarah's Sim (`games/sarahs-sim/`). Work through the jobs below **in order**. One PR per job; merge each once its checks pass (Keegan's standing OK, Dec 5). Everything lands on Dev; don't release.

**Dates** (bible, To do, Keegan Dec 7): last features and switch-ons **Dec 19**, full real-phone test Dec 20 to 22. If you run out of road, stop at the end of a job, say which jobs are left, and leave the rest for January.

**Before you start**
- Pull `main`. Read `studio-bible/` (studio, art-style, controls, saves), `games/sarahs-sim/bible.md` (To do, Visitors, Art made with PixelLab, Creator), the top of `changelog.md` (all Dec 8 entries), `specs/008-visitors-and-neighborhood.md` part D (all of it, especially "Group visits and more stories"), `specs/012-pixellab-art-pipeline.md` and `games/sarahs-sim/src/CLAUDE.md`.
- Read the text of these merged PRs: **#487** (spec 008 part D, group visits), **#488** (faces batch 2, "For the Developer"), **#490** (family Christmas tree, "Developer items"). This prompt summarizes them; the PR text has the detail.
- **Art file rule (PR #475):** every PixelLab picture is a palette PNG. Any picture you write or re-save stays a palette PNG with no pixel changes.
- **Privacy:** who the real people are, their names, lines and which set or face goes with whom are private and go in at the final private build. Never put a real name in the repo, a commit, a PR or the changelog. Use the dummy rows in `private.example.js`.

## Job 0: Finish the Dec 7 prompt first

`handoffs/sarahs-sim-dev-prompt-2026-12-07-people.md` (PR #485) comes before anything here. As of Dec 8, Jobs 1 to 5 are merged and Job 6 is open as **PR #495**.

1. Merge #495 once its checks pass on today's `main`.
2. Then do that prompt's **Job 7** (the Creator gets the picture parts) and **Job 8** (Style picker cards and small fixes), unless they're already on `main` or in an open PR. Check first, and don't redo work.

## Job 1: Group visits and six more stories (spec 008 part D, PR #487)

Build "Group visits and more stories" as the spec writes it. In short:

1. **Group knocks.** A private row can name a group of 2 to 4 people. A group knocks as one visit, shows up together, shares one chat and gives one gig. Each chat or story line says who's talking. The knock card shows every face in the group.
2. **Mostly together.** About 1 visit in 4, one grown-up from the group comes alone, with their own chat pool.
3. **Kids.** A child never knocks alone. A child's row lists the groups it can come with; it joins one of those visits at random.
4. **Stories.** A group or a single person can carry a four-visit story. It plays by the first story friend's rules (250 coins per story gig in Life, the set unlocking in two steps with the signature piece first, the thank-you moment, then simple visits after).
5. **Start days.** Neighbors on days 1, 2, 4 and 6, the first story friend on day 8, the six new stories on days 3, 5, 7, 9, 10 and 12. Simple visitors from day 3, about one every couple of days. One story visit a day, shared by everyone. Which story starts on which day is set per private row (the placeholder uses day 3).
6. **Six new sets**, each a signature piece plus three recolors (table in the spec). Recolors are their own catalog rows (id, name, set, colors) that reuse the closest existing piece's picture with spec 012's recolor rule. Pick the closest piece; say in the changelog which one you used for each.
   - Signature pieces: draw the **wall clock, toddler bed with a star quilt, lava lamp (bubbles slowly) and baby swing (rocks gently)** in code, like any catalog piece. Their pictures may come in January.
   - The **pride flag** on an iron wall bracket is already drawn, but its picture isn't in the repo yet. Draw it in code for now; the picture switches on when it's delivered.
   - The **family Christmas tree** has its picture already: see Job 3.
7. **Placeholder.** Add one dummy group to `private.example.js`: two grown-ups and a child, with a dummy four-visit story and one of the new sets, so the checks can play it.
8. **Checks:** the dummy group knocks as one visit with every face on the card, shares one chat, sends one grown-up alone sometimes, the child only comes with its group, the story plays four visits in order, its set unlocks in its two steps, and the six sets are in the catalog. Then `node tools/check.js --private` on the private build.
9. Tick the bible's To do line "Group visits and six more stories" when it's all in.

## Job 2: Faces batch 2 and four hairstyles (PR #488)

PR #495 already moves all 21 faces (including #488's eight) into `art.json` and gives bearded heads a beard color. Once it's merged, check and finish these:

1. **`head-ginger-grin-beard`:** its beard is drawn ginger, and the person's hair is a different color. The beard part tints with the row's **own beard color** (or stays as drawn when the row gives none), **never** the hair color. Add a check that a row with brown hair and a ginger beard draws both right.
2. **The four hairstyles.** #495 kept them for real people only. Keegan wants every asset that can go in the Creator to go there (Dec 6), so also offer them in the Creator: **`kid-bowl`** on kid boy bodies, **`kid-bob`** on kid girl bodies, **`bob-bangs`** and **`high-tight`** as adult hair. Keep their code looks to fall back on.
3. **Real kids use the kid hair pictures.** A real kid's row can now name `kid-bowl` or `kid-bob` instead of the short code hair cap. Keep the cap for a kid with no hair picture. Add one dummy kid in `private.example.js` using each.
4. If any more kid hairstyle has landed in `art.json` by the time you start, offer it the same way.
5. The art check passes and knows every new id.

## Job 3: The family Christmas tree (PR #490)

1. Add a catalog entry **`family-christmas-tree`** like `christmas-tree` (`catalog2.js`): Holiday tab, floor, w 1, d 1, h about 66, `moves: 'twinkle'`, anim 8, and in the Family Christmas set from Job 1 as its signature piece. Its skirt is the paintable part.
2. Move its entry from `art-pending.json` into `art.json`. Its `fx` lists the **27 bulb spots** for the twinkle, front and back; the lights twinkle in code at those spots, the same as the Christmas tree.
3. Fine-tune the anchor so it stands right on the floor at all four turns, and switch it on if its coverage passes.

## When you're done

- `npm run check` passes in `games/sarahs-sim/src/`, in both art modes, at 430 × 932, 375 × 667 and 320 × 480. Then `node tools/check.js --private` on the private build.
- A dated `changelog.md` entry per job: what was built, what's left, and any changes from the spec.
- Tick only a To do line you finish completely, with one indented `Done <date>:` line. Leave "Six signature pieces" and "New real people's figures" open (they're art work).
- Tell Keegan in plain words what to try on the phone: a group knocking together, a kid tagging along, a new story set unlocking, the family tree twinkling, and the new hairstyles in the Creator.
- If a spec, the bible and the art disagree, or something's unclear, stop and ask Keegan: 2 to 4 options, one marked (Recommended) with a one-line reason, plus "Something else". Never change a bible or spec beyond the ticks.
