// Makes three test saves for the reality shift tools (spec 026), so npm run check proves later builds still open them.
// It plays the Dev build's test season (seasons/test-season.js) and its stand-in shift case, never a real case:
//   early.json   just inside the stand-in: a scene has played early (??:?? in the Log) and hasn't settled yet
//   loop.json    in the stand-in's looping hall, on lap 2
//   changed.json back in town after the wrong door, with the town in its changed state
// Usage: node tools/build.js && node tools/capture-shift-saves.js <label>   (e.g. 2026-12-02-shift)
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
  await page.evaluate(() => { window.__auto = setInterval(() => {
    if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
    else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis)));
  }, 25); });
  await wait(() => CB && !CB.busy && !dlg && !menu);
  await page.evaluate(() => { CB.sel = boardTargets(boardLayout()).findIndex(t => t.id === 'test-shift'); boardPress('a'); });
  const idle = () => wait(() => G.mode === 'world' && !G.busy && !dlg && !menu);
  const exit = async (m, k) => { await page.evaluate(([m, k]) => run(() => takeExit(m, k)), [m, k]); await idle(); };
  await idle();
  write('early', 'Test season, stand-in shift case just opened: the bell scene played early (??:?? in the Log), not settled.', await dump());
  await page.evaluate(() => { G.x = 14; G.y = 19; }); await exit('town', '14,19');
  await exit('hall', '13,3'); await exit('hall', '13,3');
  write('loop', 'Test season, stand-in shift case: in the looping hall on lap 2, through the wrong door from town.', await dump());
  await exit('hall', '0,3');
  write('changed', 'Test season, stand-in shift case: back in town through the way back, the town now in its changed state.', await dump());
  const chk = await page.evaluate(() => [G.map, JSON.stringify(G.fs.shift)]); console.log(chk.join(' '));
  if (errors.length) { console.log('errors:\n' + errors.join('\n')); process.exitCode = 1; }
  await browser.close();
})();
