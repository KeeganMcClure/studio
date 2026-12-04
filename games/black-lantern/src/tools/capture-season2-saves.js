// Makes test saves on the real Season 2 (Season 2 bug sweep, Dec 3, 2026), so npm run check proves later builds still
// open them. The Dec 2 marks and shift saves were made on the Dev test season's stand-ins; these use Season 2's own cases:
//   s2-none.json      Season 2's board after Season 1's finale: nothing closed, no marks
//   s2-two.json       Still Life and High Water played from their briefings and closed through the real debrief, so
//                     the board holds marks from two closed cases (and red strings to the cards that read them)
//   s2-gameover.json  inside Golden Years, which has set one of its own marks, at the game over prompt (the two above closed)
//   s2-debrief.json   Golden Years with its own mark set, paused partway through its debrief (closed before it ends)
//   s2-loop.json      inside LANTERN 05, on the shore road's loop at lap 2 (from the Dec 3 LANTERN 05 save)
// A room in its second state (2026-12-03-golden-years-mid-chapter) and an early scene played but not settled
// (2026-12-03-lantern06-mid-chapter) were already made on real Season 2 cases.
// Usage: node tools/build.js && node tools/capture-season2-saves.js <label>   (e.g. 2026-12-03)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const label = process.argv[2] || new Date().toISOString().slice(0, 10);
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const SAVES = path.join(__dirname, 'test-saves');
const write = (name, note, keys) => {
  const file = path.join(SAVES, `${label}-${name}.json`);
  fs.writeFileSync(file, JSON.stringify({ note, made: label, keys }, null, 1) + '\n');
  console.log('wrote', path.relative(process.cwd(), file));
};
(async () => {
  const browser = await chromium.launch();
  const errors = [];
  const fresh = async keys => {
    const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(url);
    if (keys) { await page.evaluate(k => { localStorage.clear(); for (const [a, b] of Object.entries(k)) localStorage.setItem(a, b); }, keys); await page.reload(); }
    await page.waitForTimeout(600);
    await page.evaluate(() => { Studio.channel = 'dev'; });
    page.wait = async (f, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } throw new Error('timed out: ' + f); };
    page.dump = () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
    // dialogs advance, menus take their first row, the debrief and home phase press A
    page.auto = on => page.evaluate(on => { clearInterval(window.__auto); if (on) window.__auto = setInterval(() => {
      if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
      else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis)));
      else if (SCR && SCR.kind === 'db' && !SCR.lock) { if (SCR.v === 'items') { SCR.sel = dbItemRows().length; dbPress('a'); } else { dbPress('a'); if (SCR && SCR.focus === 'who') dbPress('a'); } }
      else if (SCR && SCR.kind === 'home' && !SCR.lock) homePress('a');
    }, 25); }, on);
    return page;
  };
  // ---- a team, then Season 2's board after Season 1's finale ----
  const page = await fresh();
  const row = t => page.locator('#list .row', { hasText: t }).first().click();
  await row('New game'); await page.waitForTimeout(150);
  await row('FIELD TEAM'); await page.waitForTimeout(150);
  await page.keyboard.press('Enter'); await page.waitForTimeout(400);
  await page.evaluate(() => { closeBoard(); const s = freshSeason(2); s.past = [{ season: 1, closed: 6, agency: 3, lost: 0, step: BLS.OVERSTEP.open[0], finale: 'clean' }]; store.set(seasonKey(), s); loadSeason(); board({ from: 'team' }); });
  await page.auto(true);
  const settled = () => page.wait(() => CB && !CB.busy && !dlg && !menu);
  await settled();
  const s0 = await page.evaluate(() => loadSeason());
  if (s0.season !== 2 || s0.marks.length || s0.closed) throw new Error('expected a bare Season 2 board');
  write('s2-none', 'Season 2\'s board after Season 1\'s finale (clean): nothing closed, no marks, from the build of ' + label, await page.dump());
  // ---- two cases played from their briefings and closed through the debrief ----
  const begin = async id => {
    await settled();
    await page.evaluate(id => { CB.sel = boardTargets(boardLayout()).findIndex(t => t.id === id); boardPress('a'); }, id);
    await page.wait(() => G.mode === 'world' && !G.busy && !dlg && !menu, 60000).catch(async e => { console.log(await page.evaluate(() => JSON.stringify({ mode: G.mode, map: G.map, busy: G.busy, dlg: dlg && dlg.text, menu: menu && menu.items.map(x => x && (x.label || x)), scr: SCR && SCR.kind, cb: !!CB, sel: CB && CB.sel, box: box && box.text }))); throw e; });
  };
  const close = async () => {
    await page.evaluate(() => { const c = caseById(G.case); marksOf(c).sets.filter(x => !x.ending).slice(0, 1).forEach(x => setMark(x.id)); checkpoint();
      run(async () => { const l = c.label(); await debrief(l, c.facts(l)); }); });
    await page.wait(() => !!CB); await page.waitForTimeout(300); await settled();
  };
  for (const id of ['still-life', 'high-water']) { await begin(id); await close(); }
  const s2 = await page.evaluate(() => ({ s: loadSeason(), ties: boardTargets(boardLayout()).filter(t => t.kind === 'card').map(t => caseTies(loadSeason(), t.id).length) }));
  if (new Set(s2.s.marks.map(m => m.by)).size !== 2) throw new Error('marks from two closed cases expected: ' + JSON.stringify(s2.s.marks));
  if (!s2.ties.some(n => n > 0)) throw new Error('no open card is tied to the two closed cases');
  write('s2-two', 'Season 2 with Still Life and High Water closed through the debrief, each leaving marks, from the build of ' + label, await page.dump());
  const two = await page.dump();
  // ---- Golden Years: its own mark set, then a game over ----
  console.log('golden years: game over');
  await begin('golden-years');
  await page.evaluate(() => { const c = caseById(G.case); const m = marksOf(c).sets.find(x => !x.ending); setMark(m.id); checkpoint(); });
  await page.auto(false);
  await page.evaluate(() => { run(gameOver); });
  await page.wait(() => !!menu || !!dlg, 20000);
  await page.evaluate(() => { window.__go = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } }, 25); });
  await page.wait(() => !!menu); await page.evaluate(() => clearInterval(window.__go));
  const go = await page.dump();
  if (!JSON.parse(JSON.parse(go['bl.game'])).fs.marks.length) throw new Error('Golden Years did not keep its own mark in the checkpoint');
  write('s2-gameover', 'Season 2 inside Golden Years, which has set one of its own marks, at the game over prompt (Still Life and High Water closed), from the build of ' + label, go);
  // ---- Golden Years again: its mark set, paused partway through the debrief ----
  const p2 = await fresh(two);
  await p2.evaluate(() => { board({ from: 'title' }); });
  await p2.auto(true);
  await p2.wait(() => CB && !CB.busy && !dlg && !menu);
  await p2.evaluate(() => { CB.sel = boardTargets(boardLayout()).findIndex(t => t.id === 'golden-years'); boardPress('a'); });
  await p2.wait(() => G.mode === 'world' && !G.busy && !dlg && !menu);
  await p2.auto(false);
  await p2.evaluate(() => { const c = caseById(G.case); setMark(marksOf(c).sets.find(x => !x.ending).id); checkpoint(); run(async () => { const l = c.label(); await debrief(l, c.facts(l)); }); });
  // tap until the debrief has saved a step past its first, then stop there
  await p2.evaluate(() => { window.__db = setInterval(() => { if (G.db && G.db.step >= 2) return; if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis))); else if (SCR && SCR.kind === 'db' && !SCR.lock) dbPress('a'); }, 40); });
  await p2.wait(() => { try { const g = JSON.parse(JSON.parse(localStorage.getItem('bl.game'))); return g && g.db && g.db.step >= 2; } catch (e) { return false; } }, 60000);
  await p2.evaluate(() => clearInterval(window.__db));
  const db = await p2.dump(), dg = JSON.parse(JSON.parse(db['bl.game']));
  if (!dg.fs.marks.length || !dg.db) throw new Error('no mid-debrief checkpoint with the case\'s own mark');
  if (JSON.parse(db['bl.season']).cases['golden-years'].state === 'closed') throw new Error('Golden Years closed before its debrief ended');
  write('s2-debrief', `Season 2: Golden Years with its own mark set, paused at debrief step ${dg.db.step} (Still Life and High Water closed), from the build of ` + label, db);
  // ---- LANTERN 05: the shore road's loop, lap 2 ----
  const l5 = JSON.parse(fs.readFileSync(path.join(SAVES, '2026-12-03-lantern05-mid-chapter.json'), 'utf8')).keys;
  const p3 = await fresh(l5);
  await p3.locator('#list .row', { hasText: 'Continue Chapter One' }).click(); await p3.waitForTimeout(500);
  await p3.evaluate(() => BLG._t.skipBox());
  await p3.auto(true);
  await p3.wait(() => G.mode === 'world' && !G.busy && !dlg && !menu);
  for (let lap = 1; lap <= 2; lap++) {
    await p3.evaluate(() => run(async () => { goMap('shoreroad', 23, 10, 'right'); checkpoint(); }));
    await p3.wait(() => G.map === 'shoreroad' && !G.busy && !dlg && !menu); await p3.waitForTimeout(500);
    await p3.keyboard.down('ArrowRight'); await p3.waitForTimeout(160); await p3.keyboard.up('ArrowRight');
    await p3.wait(() => G.map === 'town' && !G.busy && !dlg && !menu && !G.mv);
  }
  await p3.auto(false);
  const lp = await p3.dump(), lg = JSON.parse(JSON.parse(lp['bl.game']));
  if (!(lg.fs.shift.loops.shore && lg.fs.shift.loops.shore.laps === 2 && !lg.fs.shift.loops.shore.broke)) throw new Error('not on lap 2 of the shore loop: ' + JSON.stringify(lg.fs.shift));
  write('s2-loop', 'Season 2 inside LANTERN 05: twice round the shore road\'s loop (lap 2, not broken), back at the boat launch, from the build of ' + label, lp);
  await browser.close();
  if (errors.length) { console.log('errors:\n' + errors.join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
