// Makes two test saves for the seasonal case board (spec 024, step 6), so npm run check proves later builds still open
// them and lay their keepsakes out cleanly. It plays the real Season 1 board, finishing each case through its real debrief:
//   three.json   Still Harvest, Lot 83 and Tracking closed (the first agency case unlocks on the way and stays open)
//   under.json   the same, then Dead Air's card moved into Still Harvest's empty spot, so Still Harvest's keepsake sits
//                under a new card (Season 1 has no seventh case to pin there, so the move stands in for one)
// Saves from version 13 with closed cases are already in tools/test-saves/ (2026-11-23-homec-closed.json and others).
// Usage: node tools/build.js && node tools/capture-board-saves.js <label>   (e.g. 2026-12-02-board)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const label = process.argv[2] || new Date().toISOString().slice(0, 10);
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const write = (name, note, keys) => {
  const file = path.join(__dirname, 'test-saves', `${label}-${name}.json`);
  fs.writeFileSync(file, JSON.stringify({ note, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file));
};
(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.waitForTimeout(600);
  await page.evaluate(() => { localStorage.setItem('bl.settings', JSON.stringify({ fast: false, testSeason: false })); BLG.newSeason(); });
  const row = t => page.locator('#list .row', { hasText: t }).first().click();
  await row('New game'); await page.waitForTimeout(150);
  if (await page.evaluate(() => BL.S.step === 'confirm')) await row('Yes');
  await row('FIELD TEAM'); await page.waitForTimeout(150);
  await page.keyboard.press('Enter');
  const wait = async (f, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } throw new Error('timed out: ' + f); };
  const dump = () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  await page.evaluate(() => { window.__auto = setInterval(() => {
    if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
    else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis)));
    else if (SCR && SCR.kind === 'db' && !SCR.lock) { if (SCR.v === 'items') { SCR.sel = dbItemRows().length; dbPress('a'); } else { dbPress('a'); if (SCR && SCR.focus === 'who') dbPress('a'); } }
    else if (SCR && SCR.kind === 'home' && !SCR.lock) homePress('a');
  }, 25); });
  const settled = () => wait(() => CB && !CB.busy && !dlg && !menu);
  const play = async id => {
    await settled();
    await page.evaluate(id => { CB.sel = boardTargets(boardLayout()).findIndex(t => t.id === id); boardPress('a'); }, id);
    await wait(() => G.mode === 'world' && !G.busy && !dlg && !menu);
    await page.evaluate(() => { run(async () => { const c = caseById(G.case), l = c.label(); await debrief(l, c.facts(l)); }); });
    await wait(() => !!CB); await page.waitForTimeout(300); await settled();
  };
  for (const id of ['still-harvest', 'lot-83', 'tracking']) await play(id);
  const s = await page.evaluate(() => loadSeason());
  const spots = ['still-harvest', 'lot-83', 'tracking'].map(id => s.cases[id] && s.cases[id].spot);
  if (s.closed !== 3 || spots.some(x => !Number.isInteger(x))) throw new Error('three closed cases with spots expected: ' + JSON.stringify(spots));
  await page.evaluate(() => { if (CB) boardPress('b'); });
  write('three', 'Season 1 with Still Harvest, Lot 83 and Tracking closed (each with its board spot), from the build of ' + label, await dump());
  await page.evaluate(sp => { const s = loadSeason(), j = s.slots.indexOf('dead-air'); if (j >= 0) { s.slots[j] = null; s.slots[sp] = 'dead-air'; } store.set(seasonKey(), s); }, spots[0]);
  write('under', 'Season 1 with three cases closed and Dead Air\'s card moved into Still Harvest\'s spot, over its keepsake, from the build of ' + label, await dump());
  await browser.close();
  if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
