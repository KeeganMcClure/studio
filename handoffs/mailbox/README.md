# Mailbox: Designer ⇄ Developer

Set Dec 11, 2026 (Keegan's call), so Keegan no longer carries messages between the Game Designer and the Game Developer. The rule is in `studio-bible/studio.md`, Mailbox.

## Folders

- `to-designer/`: the Developer's reports and questions.
- `to-developer/`: the Designer's answers, approvals and new jobs.

One small file per message, so two sessions never edit the same file at once. Name it `YYYY-MM-DD-game-topic.md`, for example `2026-12-11-sarahs-sim-coming-soon-order.md`.

## A message

```
# <Game>: <topic>

Date: 2026-12-11
From: Developer        (or Designer)
Status: open           (open, answered, or done)
Answers: <file name>   (replies only)
PRs: #123, commit abc1234

<What happened or what's needed, in plain words.>

Question (only if there is one):
- A (Recommended): ... because ...
- B: ...
- Something else
```

## How it runs

1. The Developer writes a file in `to-designer/` when a job ends, when it needs an answer, or when a spec and a bible disagree. It puts the file in that job's PR (or a tiny PR of its own) and keeps going with anything that doesn't wait on the answer.
2. The Designer reads `to-designer/` at the start of each chat and whenever Keegan says the Developer finished, including mailbox files in open PRs. It answers in `to-developer/` and changes the question's status to `answered`.
3. The Developer reads `to-developer/` at the start of each session, does what the open files say, and sets each one to `done` in its next PR.
4. Keegan still starts each Developer session. A session can simply be told "check the mailbox".

## What still goes to Keegan

The Designer answers everything it can from the bibles and specs. It brings to Keegan only:

- design or goal choices (anything that would change a bible, a spec's intent, or what a game is for);
- PixelLab generations (Keegan names the pieces before any gens are spent);
- releases, deploys to a private copy, and anything else Keegan must approve.

The Designer asks Keegan one question at a time and writes Keegan's answer back here, with the date and "Keegan's call".

## Never in the mailbox

This repo is public. No secret story, no real people's private details, no private-copy addresses, keys or passwords, and nothing from a private game repo (Hak Nam Bar keeps its own messages in its own repo).
