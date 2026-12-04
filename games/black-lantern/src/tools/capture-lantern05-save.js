// Makes one test save from the middle of LANTERN 05, Season 2's second agency case (spec 027): the last evening, on the
// shore road, with two Season 2 regular cases and LANTERN 04 closed (their marks set), the days' work done and four clues
// found. npm run check then proves later builds still open it and continue its checkpoint. An agency case isn't on the
// board until it unlocks, so this pins it first (as the Dev shortcut does).
// Usage: node tools/build.js && node tools/capture-lantern05-save.js <label>   (e.g. 2026-12-03-lantern05)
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
  // a Season 2 season after Season 1's finale, two regular cases and LANTERN 04 closed, LANTERN 05 unlocked and open
  await page.evaluate(() => { const s = freshSeason(2); s.past = [{ season: 1, finale: 'clean' }];
    s.cases['still-life'] = { file: 7, state: 'closed', ending: 'clean', at: 1, spot: 0 }; s.cases['sunrise-service'] = { file: 8, state: 'closed', ending: 'costly', at: 2, spot: 1 }; s.closed = 2;
    s.marks = (s.marks || []).concat([{ id: 's2-still-life.end-clean', by: 'still-life' }, { id: 's2-still-life.saved', by: 'still-life' }, { id: 's2-sunrise-service.end-costly', by: 'sunrise-service' }, { id: 's2-sunrise-service.side-hidden', by: 'sunrise-service' }, { id: 's2-sunrise-service.door-open', by: 'sunrise-service' }, { id: 's2-lantern-04.dot-home', by: 'lantern-04' }]);
    s.agency.push({ id: 'lantern-04', played: true }); s.cases['lantern-04'] = { file: 4, state: 'closed', ending: 'clean', at: 3, spot: 2 };
    s.agency.push({ id: 'lantern-05', played: true }); s.cases['lantern-05'] = { file: 5, state: 'open', ending: null }; store.set(seasonKey(), s); });
  // tap through the briefing (dialogs advance, menus take their first row) until Halley Point's checkpoint exists
  await page.evaluate(() => { window.__auto = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); }, 25); });
  await page.evaluate(() => { closeBoard(); const R = store.get(B.key('roster'), []), P = store.get(B.key('party'), null), ids = P && P.seats || R.slice(0, 3).map(a => a.id);
    const s = ids.map(id => R.find(a => a.id === id)).filter(Boolean).map(a => JSON.parse(JSON.stringify(a))); BLG.start(s[0], s.slice(1), 'lantern-05'); });
  const wait = async (f, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } return false; };
  if (!await wait(() => G.case === 'lantern-05' && G.mode === 'world' && G.map === 'town' && !G.busy && !dlg && !menu)) throw new Error('never reached Halley Point');
  // the last evening: the days' work so far done by hand
  await page.evaluate(() => {
    Object.assign(G.flags, { ph: 3, late: 0, bevMet: 1, under: 'talked', faith: 1, caseOpen: 'pastor', deduce: 'right', dotTip: 1, jory: 1, flare: 1, 'saw:open': 1 });
    clue('queens', 'test'); clue('bev', 'test'); clue('register', 'test'); clue('sand', 'test');
    pickup('program'); pickup('flarepistol');
  });
  await wait(() => !G.busy && !dlg && !menu);
  await page.evaluate(() => run(async () => { const S = shiftS(); StudioShift.set(S, 'icehouse', 'b'); StudioShift.set(S, 'shoreroad', 'b'); goMap('shoreroad', 6, 10, 'right'); checkpoint(); }));
  await wait(() => G.map === 'shoreroad' && !G.busy && !dlg && !menu);
  await page.evaluate(() => clearInterval(window.__auto));
  await page.evaluate(() => checkpoint());
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const g = JSON.parse(JSON.parse(keys['bl.game']));
  if (g.case !== 'lantern-05' || g.map !== 'shoreroad' || g.flags.ph !== 3) throw new Error('no LANTERN 05 checkpoint on the shore road on the last evening');
  const file = path.join(__dirname, 'test-saves', `${label}-mid-chapter.json`);
  fs.writeFileSync(file, JSON.stringify({ note: 'LANTERN 05, Season 2 agency case, mid-case on the last evening on the shore road with two regular cases and LANTERN 04 closed, from the build of ' + label, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file), '· clues', g.clues.map(c => c.id).join(', '), '· errors', errors.length);
  await browser.close();
  if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
