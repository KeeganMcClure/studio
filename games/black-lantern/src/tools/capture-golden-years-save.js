// Makes one test save from the middle of Golden Years (spec 030 part B): day 2 in Room 104 in its changed state, with
// three clues found and the kitchen timer in hand, before the office and the deduction. Golden Years is a Season 2 case, so the save gets a
// Season 2 season with the case open, and the team starts it straight from Your team (the way the Dev map menu does).
// npm run check then proves later builds still open it and continue its checkpoint.
// Usage: node tools/build.js && node tools/capture-golden-years-save.js <label>   (e.g. 2026-12-03-golden-years)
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
  // a Season 2 season after Season 1's finale, with Golden Years one of its open cases, so the case can close into it
  await page.evaluate(() => { const s = freshSeason(2); s.past = [{ season: 1, finale: 'clean' }]; s.cases['golden-years'] = { file: caseById('golden-years').card.file, state: 'open', ending: null }; s.slots[2] = 'golden-years'; store.set(seasonKey(), s); });
  // tap through the briefing (dialogs advance, menus take their first row) until Saguaro Wells' checkpoint exists
  await page.evaluate(() => { window.__auto = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); }, 25); });
  await page.evaluate(() => { closeBoard(); const R = store.get(B.key('roster'), []), P = store.get(B.key('party'), null), ids = P && P.seats || R.slice(0, 3).map(a => a.id);
    const s = ids.map(id => R.find(a => a.id === id)).filter(Boolean).map(a => JSON.parse(JSON.stringify(a))); BLG.start(s[0], s.slice(1), 'golden-years'); });
  const wait = async (f, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } return false; };
  if (!await wait(() => G.case === 'golden-years' && G.mode === 'world' && G.map === 'town' && !G.busy && !dlg && !menu)) throw new Error('never reached Saguaro Wells');
  // day 2: the case's work so far done by hand
  await page.evaluate(() => {
    Object.assign(G.flags, { ph: 2, n1: 1, hallN1: 1, pitched: 1, kempOk: 1, timer: 1 });
    clue('kitchen', 'test'); clue('chart', 'test'); clue('book', 'test');
    pickup('timer');
  });
  await wait(() => !G.busy && !dlg && !menu);
  await page.evaluate(() => run(async () => { const S = shiftS(); ['r102', 'r106', 'r107'].forEach(r => StudioShift.set(S, r, 'a')); StudioShift.set(S, 'r104', 'b'); goMap('r104', 5, 6, 'up'); checkpoint(); }));
  await wait(() => G.map === 'r104' && !G.busy && !dlg && !menu);
  await page.evaluate(() => clearInterval(window.__auto));
  await page.evaluate(() => checkpoint());
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const g = JSON.parse(JSON.parse(keys['bl.game']));
  if (g.case !== 'golden-years' || g.map !== 'r104' || g.flags.ph !== 2) throw new Error('no Golden Years day 2 checkpoint');
  const file = path.join(__dirname, 'test-saves', `${label}-mid-chapter.json`);
  fs.writeFileSync(file, JSON.stringify({ note: 'Golden Years, day 2 in Room 104 (its changed state): three clues and the kitchen timer in hand, before the office and the deduction, from the build of ' + label, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file), '· clues', g.clues.map(c => c.id).join(', '), '· errors', errors.length);
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
