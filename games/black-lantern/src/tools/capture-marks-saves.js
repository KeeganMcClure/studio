// Makes three test saves for case marks (spec 025), so npm run check proves later builds still open them. It plays the
// Dev build's test season (seasons/test-season.js), whose stand-in cases set and read made-up marks, never real ones:
//   none.json      a new test-season board: nothing closed, no marks
//   two.json       stand-ins A and C closed, so the board holds marks from two closed cases (red strings to B)
//   gameover.json  inside stand-in B, which has set its own mark as it opened, at the game over prompt
// Real Season 2 doesn't exist yet, so these stand in for the spec's Season 2 saves.
// Usage: node tools/build.js && node tools/capture-marks-saves.js <label>   (e.g. 2026-12-02-marks)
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
  await page.evaluate(() => { Studio.channel = 'dev'; localStorage.setItem('bl.settings', JSON.stringify({ fast: false, testSeason: true })); BLG.newSeason(); });
  const row = t => page.locator('#list .row', { hasText: t }).first().click();
  await row('New game'); await page.waitForTimeout(150);
  if (await page.evaluate(() => BL.S.step === 'confirm')) await row('Yes');
  await row('FIELD TEAM'); await page.waitForTimeout(150);
  await page.keyboard.press('Enter');
  const wait = async (f, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f)) return true; await page.waitForTimeout(100); } throw new Error('timed out: ' + f); };
  const dump = () => page.evaluate(() => Object.fromEntries(Object.keys(localStorage).filter(k => k.startsWith('bl.')).sort().map(k => [k, localStorage.getItem(k)])));
  const auto = () => page.evaluate(() => { window.__auto = setInterval(() => {
    if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
    else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis)));
    else if (SCR && SCR.kind === 'db' && !SCR.lock) { if (SCR.v === 'items') { SCR.sel = dbItemRows().length; dbPress('a'); } else { dbPress('a'); if (SCR && SCR.focus === 'who') dbPress('a'); } }
    else if (SCR && SCR.kind === 'home' && !SCR.lock) homePress('a');
  }, 25); });
  await auto();
  const settled = () => wait(() => CB && !CB.busy && !dlg && !menu);
  const open = async id => {
    await settled();
    await page.evaluate(id => { CB.sel = boardTargets(boardLayout()).findIndex(t => t.id === id); boardPress('a'); }, id);
    await wait(() => G.mode === 'world' && !G.busy && !dlg && !menu);
  };
  const play = async id => {
    await open(id);
    await page.evaluate(() => { run(async () => { const c = caseById(G.case), l = c.label(); await debrief(l, c.facts(l)); }); });
    await wait(() => !!CB); await page.waitForTimeout(300); await settled();
  };
  await settled();
  write('none', 'The Dev test season\'s new board: nothing closed and no marks, from the build of ' + label, await dump());
  await play('test-a'); await play('test-c');
  const s = await page.evaluate(() => loadSeason());
  if (new Set(s.marks.map(m => m.by)).size !== 2) throw new Error('marks from two closed cases expected: ' + JSON.stringify(s.marks));
  if (await page.evaluate(() => caseTies(loadSeason(), 'test-b').length) !== 2) throw new Error('stand-in B should be tied to two closed cases');
  write('two', 'The Dev test season with stand-ins A and C closed, leaving marks that stand-in B reads, from the build of ' + label, await dump());
  await open('test-b');
  if (!(await page.evaluate(() => G.fs.marks || [])).length) throw new Error('stand-in B did not set its own mark as it opened');
  await page.evaluate(() => { clearInterval(window.__auto); run(gameOver); });
  await wait(() => !!menu || !!dlg);
  await page.evaluate(() => { const t0 = Date.now(); window.__go = setInterval(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } }, 25); });
  await wait(() => !!menu); await page.evaluate(() => clearInterval(window.__go));
  write('gameover', 'The Dev test season inside stand-in B, which set its own mark, at the game over prompt (A and C closed), from the build of ' + label, await dump());
  await browser.close();
  if (errors.length) { console.log(errors.join('\n')); process.exit(1); }
})().catch(e => { console.error(e); process.exit(1); });
