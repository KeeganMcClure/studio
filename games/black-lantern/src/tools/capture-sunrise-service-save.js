// Makes one test save from the middle of Sunrise Service (spec 029 part B): day 2 at the crossroads, with three threshold
// clues found and the tunebook in hand, before the vestibule, the church kitchen and the deduction. Sunrise Service is a
// Season 2 case, so the save gets a Season 2 season with the case open, and the team starts it straight from Your team
// (the way the Dev map menu does). npm run check then proves later builds still open it and continue its checkpoint.
// Usage: node tools/build.js && node tools/capture-sunrise-service-save.js <label>   (e.g. 2026-12-03-sunrise-service)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const label = process.argv[2] || new Date().toISOString().slice(0, 10);
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.waitForTimeout(600);
  const row = t => page.locator('#list .row', { hasText: t }).first().click();
  await row('New game'); await page.waitForTimeout(150);
  await row('FIELD TEAM'); await page.waitForTimeout(150);
  await page.keyboard.press('Enter'); await page.waitForTimeout(400);
  // a Season 2 season after Season 1's finale, with Sunrise Service one of its open cases, so the case can close into it
  await page.evaluate(() => { const s = freshSeason(2); s.past = [{ season: 1, finale: 'clean' }]; s.cases['sunrise-service'] = { file: caseById('sunrise-service').card.file, state: 'open', ending: null }; s.slots[1] = 'sunrise-service'; store.set(seasonKey(), s); });
  // tap through the briefing (dialogs advance, menus take their first row) until Bellwether's checkpoint exists
  await page.evaluate(() => { window.__auto = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); }, 25); });
  await page.evaluate(() => { closeBoard(); const R = store.get(B.key('roster'), []), P = store.get(B.key('party'), null), ids = P && P.seats || R.slice(0, 3).map(a => a.id);
    const s = ids.map(id => R.find(a => a.id === id)).filter(Boolean).map(a => JSON.parse(JSON.stringify(a))); BLG.start(s[0], s.slice(1), 'sunrise-service'); });
  const wait = async (f, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } return false; };
  if (!await wait(() => G.case === 'sunrise-service' && G.mode === 'world' && G.map === 'crossroads' && !G.busy && !dlg && !menu)) throw new Error('never reached Bellwether');
  // day 2: the case's work so far done by hand
  await page.evaluate(() => {
    Object.assign(G.flags, { ph: 2, cameo: 1, svc: 1, oc1: 1, pas1: 1, dar1: 1, book: 1 });
    StudioShift.set(shiftS(), 'sanctuary', 'a');
    clue('stones', 'test'); clue('voice', 'test'); clue('tunebook', 'test');
    pickup('tunebook');
  });
  await wait(() => !G.busy && !dlg && !menu);
  await page.evaluate(() => run(async () => { goMap('crossroads', 14, 13, 'up'); checkpoint(); }));
  await wait(() => G.map === 'crossroads' && !G.busy && !dlg && !menu);
  await page.evaluate(() => clearInterval(window.__auto));
  await page.evaluate(() => checkpoint());
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const g = JSON.parse(JSON.parse(keys['bl.game']));
  if (g.case !== 'sunrise-service' || g.map !== 'crossroads' || g.flags.ph !== 2) throw new Error('no Sunrise Service day 2 checkpoint');
  const file = path.join(__dirname, 'test-saves', `${label}-mid-chapter.json`);
  fs.writeFileSync(file, JSON.stringify({ note: 'Sunrise Service, day 2 at the crossroads: three threshold clues and the tunebook in hand, before the vestibule and the deduction, from the build of ' + label, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file), '· clues', g.clues.map(c => c.id).join(', '), '· errors', errors.length);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
