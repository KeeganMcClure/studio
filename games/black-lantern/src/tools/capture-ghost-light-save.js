// Makes one test save from the middle of Ghost Light (spec 033 part B): day 2 on Main Street, with three of the case's
// clues found, before the Brandt house, the archives and the deduction. Ghost Light is a Season 2 case, so the save gets
// a Season 2 season with the case open, and the team starts it straight from Your team (the way the Dev map menu does).
// npm run check then proves later builds still open it and continue its checkpoint.
// Usage: node tools/build.js && node tools/capture-ghost-light-save.js <label>   (e.g. 2026-12-03-ghost-light)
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
  // a Season 2 season after Season 1's finale, with Ghost Light one of its open cases, so the case can close into it
  await page.evaluate(() => { const s = freshSeason(2); s.past = [{ season: 1, finale: 'clean' }]; s.cases['ghost-light'] = { file: caseById('ghost-light').card.file, state: 'open', ending: null }; s.slots[5] = 'ghost-light'; store.set(seasonKey(), s); });
  // tap through the briefing (dialogs advance, menus take their first row) until Ashby's checkpoint exists
  await page.evaluate(() => { window.__auto = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); }, 25); });
  await page.evaluate(() => { closeBoard(); const R = store.get(B.key('roster'), []), P = store.get(B.key('party'), null), ids = P && P.seats || R.slice(0, 3).map(a => a.id);
    const s = ids.map(id => R.find(a => a.id === id)).filter(Boolean).map(a => JSON.parse(JSON.stringify(a))); BLG.start(s[0], s.slice(1), 'ghost-light'); });
  const wait = async (f, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } return false; };
  if (!await wait(() => G.case === 'ghost-light' && G.mode === 'world' && G.map === 'main' && !G.busy && !dlg && !menu)) throw new Error('never reached Ashby');
  // day 2: the case's work so far done by hand (night 1 seen: the hall, the applause, a changed room)
  await page.evaluate(() => {
    Object.assign(G.flags, { ph: 2, hallN1: 1, applause: 1, rosaN1: 1, noraSeen: 1, sim1: 1 });
    ['r201', 'r202', 'r203', 'r204'].forEach(r => StudioShift.set(shiftS(), r, r === 'r201' ? 'b' : 'a')); StudioShift.set(shiftS(), 'theater', 'a');
    clue('nora', 'test'); clue('rooms', 'test'); clue('simon', 'test');
  });
  await wait(() => !G.busy && !dlg && !menu);
  await page.evaluate(() => run(async () => { goMap('main', 28, 10, 'down'); checkpoint(); }));
  await wait(() => G.map === 'main' && !G.busy && !dlg && !menu);
  await page.evaluate(() => clearInterval(window.__auto));
  await page.evaluate(() => checkpoint());
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const g = JSON.parse(JSON.parse(keys['bl.game']));
  if (g.case !== 'ghost-light' || g.map !== 'main' || g.flags.ph !== 2) throw new Error('no Ghost Light day 2 checkpoint');
  const file = path.join(__dirname, 'test-saves', `${label}-mid-chapter.json`);
  fs.writeFileSync(file, JSON.stringify({ note: 'Ghost Light, day 2 on Main Street: three clues, before the Brandt house, the archives and the deduction, from the build of ' + label, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file), '· clues', g.clues.map(c => c.id).join(', '), '· errors', errors.length, errors.slice(0, 3).join(' | '));
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
