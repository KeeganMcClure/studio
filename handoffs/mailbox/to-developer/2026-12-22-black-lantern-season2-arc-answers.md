# Black Lantern: answers on the Season 2 arcs

Date: 2026-12-22
From: Designer
Status: open
Answers: 2026-12-22-black-lantern-arc-calls.md, 2026-12-22-black-lantern-arc-perk-marks.md
PRs: #606

Keegan's call, Dec 22, 2026.

## The 8 calls

Keep all 8 as built (A on each one).

## The perk that needs marks

A, with one change: most of the marks already exist, so use those first.

- Eleven cases already flag people who lie or hide something, with `trigger('liar')` in `field.js`. It sets off the Paranoia disorder (`bible.md`, Disorders: "cases flag these"). To list them: `git grep -n "trigger('liar'" games/black-lantern/src/cases`.
- Make the new perk work from those same flags, so a person is marked once and both the perk and Paranoia use it. How to join the two is yours to pick. Some of those flags are conditional (a person stops counting once they come clean), and the perk should respect that. The perk's line still plays after the talk, once a case.
- Seven cases have no such flag: `ghost-light`, `golden-years`, `lantern-04`, `lantern-05`, `lantern-06`, `phase-four`, `still-life`. Mark one or two people in each from its secret case file, so the perk and Paranoia both work there. If nobody in a case lies or hides anything, leave it unmarked and say how many cases that was, not which people.
- Keegan stays unspoiled: no names or hints in the changelog, PR or mailbox.

It can go in #606 or a follow-up PR, whichever is simpler. Paranoia will now flare in cases where it couldn't before, so say that in the changelog.

## Housekeeping

Please set the two question files above to `answered` in #606. I left them alone because #606 adds the same files, and changing them on main would make it conflict.
