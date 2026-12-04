// Makes one test save from the middle of LANTERN 06, Season 2's finale (spec 027 over spec 015): midnight, on the road
// of stones, with every Season 2 regular case, LANTERN 04 and LANTERN 05 closed (their marks set), the evening's work
// done and four clues found. npm run check then proves later builds still open it and continue its checkpoint. An agency
// case isn't on the board until it unlocks, so this pins it first (as the Dev shortcut does).
// Usage: node tools/build.js && node tools/capture-lantern06-save.js <label>   (e.g. 2026-12-03-lantern06)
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
  // a Season 2 season after Season 1's finale, all six regular cases, LANTERN 04 and LANTERN 05 closed, LANTERN 06 open
  await page.evaluate(() => { const s = freshSeason(2); s.past = [{ season: 1, finale: 'clean' }];
    const R = ['still-life', 'sunrise-service', 'golden-years', 'high-water', 'phase-four', 'ghost-light'], E = ['clean', 'costly', 'worst', 'clean', 'clean', 'costly'];
    R.forEach((id, i) => { s.cases[id] = { file: 7 + i, state: 'closed', ending: E[i], at: i + 1, spot: i }; s.marks.push({ id: `s2-${id}.end-${E[i]}`, by: id }); });
    s.closed = 6;
    s.marks.push({ id: 's2-still-life.saved', by: 'still-life' }, { id: 's2-sunrise-service.side-hidden', by: 'sunrise-service' }, { id: 's2-golden-years.side-burned', by: 'golden-years' }, { id: 's2-phase-four.door-open', by: 'phase-four' });
    s.agency.push({ id: 'lantern-04', played: true }); s.cases['lantern-04'] = { file: 4, state: 'closed', ending: 'clean', at: 3, spot: 'agency' }; s.marks.push({ id: 's2-lantern-04.dot-home', by: 'lantern-04' });
    s.agency.push({ id: 'lantern-05', played: true }); s.cases['lantern-05'] = { file: 5, state: 'closed', ending: 'clean', at: 5, spot: 'agency', facts: { arc: { lake: 'broken', walker: null } } }; s.marks.push({ id: 's2-lantern-05.lake-broken', by: 'lantern-05' });
    s.agency.push({ id: 'lantern-06', played: true }); s.cases['lantern-06'] = { file: 6, state: 'open', ending: null }; store.set(seasonKey(), s); });
  // tap through the briefing (dialogs advance, menus take their first row) until the lot's checkpoint exists
  await page.evaluate(() => { window.__auto = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); }, 25); });
  await page.evaluate(() => { closeBoard(); const R = store.get(B.key('roster'), []), P = store.get(B.key('party'), null), ids = P && P.seats || R.slice(0, 3).map(a => a.id);
    const s = ids.map(id => R.find(a => a.id === id)).filter(Boolean).map(a => JSON.parse(JSON.stringify(a))); BLG.start(s[0], s.slice(1), 'lantern-06'); });
  const wait = async (f, ms = 60000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } return false; };
  if (!await wait(() => G.case === 'lantern-06' && G.mode === 'world' && G.map === 'lot' && !G.busy && !dlg && !menu)) throw new Error('never reached the lot');
  // midnight: the afternoon's and the evening's work done by hand, the set struck, the lead's call answered on the shore
  await page.evaluate(() => {
    Object.assign(G.flags, { ph: 2, hands: 1, rowsSeen: 1, kitchenN: 1, pages: 1, struck: 1, deduce: 'right', dotCall: 1, phoneLead: lead().a.id, rang: [lead().a.id] });
    clue('envelope', 'test'); clue('board', 'test'); clue('lupe', 'test'); clue('pencil', 'test');
    pickup('playbill'); pickup('lupekeys');
  });
  await wait(() => !G.busy && !dlg && !menu);
  await page.evaluate(() => run(async () => { const S = shiftS(); StudioShift.set(S, 'backroom', 'c'); StudioShift.set(S, 'kitchen', 'b'); breakLoop('shore'); goMap('road', 6, 11, 'right'); checkpoint(); }));
  await wait(() => G.map === 'road' && !G.busy && !dlg && !menu);
  await page.evaluate(() => clearInterval(window.__auto));
  await page.evaluate(() => checkpoint());
  const keys = await page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const g = JSON.parse(JSON.parse(keys['bl.game']));
  if (g.case !== 'lantern-06' || g.map !== 'road' || g.flags.ph !== 2) throw new Error('no LANTERN 06 checkpoint on the road at midnight');
  const file = path.join(__dirname, 'test-saves', `${label}-mid-chapter.json`);
  fs.writeFileSync(file, JSON.stringify({ note: 'LANTERN 06, Season 2 finale, mid-case at midnight on the road with every regular case, LANTERN 04 and LANTERN 05 closed, from the build of ' + label, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file), '· clues', g.clues.map(c => c.id).join(', '), '· errors', errors.length);
  await browser.close();
  if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
