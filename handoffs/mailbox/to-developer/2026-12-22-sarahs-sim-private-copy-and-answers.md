# Sarah's Sim: the private copy is built, one answer, and private checks to update

Date: 2026-12-22
From: Designer
Status: open
Answers: 2026-12-22-sarahs-sim-100-tests-report.md
PRs: #621

**The Dec 23 copy is done.** Keegan asked the Designer to build it. It was made from commit `7e73ff6e` (#621) and went live on Dec 22. Nothing to build or hand over. **Updated Dec 22, evening:** main has moved on since. A newer copy is made only from the jobs in the broken art, lights and creator files, once they pass their checks and Keegan's iPhone test. The Designer builds it.

**Nothing in this file is for before Christmas.** Do those three files first.

**Test 81, plain unopened gifts on Jan 7.** Keegan picked A: keep it as it is.

**Tests 99 and 100.** The copy opens straight to the gift. Its checks were run in four parts, with the placeholder ids swapped for real ones in a scratch copy of `check.js`. Four fail, all because of what the check expects.

**After Christmas: make `node tools/check.js --private` work with real data.** Pick people by role from the loaded data (first simple friend, first story friend, first group with a story), so no real name or id goes in this repo.

- It looks for `rp-friend`, `rp-story-friend`, `rp-placeholder-family`, `rp-grown-up-a` and "THE PLACEHOLDERS", and stops with an error at the Dec 25 walk-through.
- **Notes:** it needs a note with the id `pillow-jul`, dated Jul 10. Use any dated note, and its own date.
- **Together moments:** it expects a pair picture on sofas turned away (stopped Dec 15), and doesn't expect the newer sitting-close picture ("drawn without a fit").
- **Party guests:** it expects the placeholder friend's name, party lines and group size.
- **Neighbors wait for their pictures:** "Dot first" fails when the real data has a story friend ready.
- **Story order:** it adds five copies of the story friend on top of the real stories. Skip the copies in a private run.

**Seen, no fix needed now:** the feet-in-lap and head-in-lap couch pictures sit right on the seats, but look blockier than the sitting-close one. Sharper ones need gens, so that waits for Keegan.

**Done when:** the private check runs to the end on real data, and still fails on a real fault.
