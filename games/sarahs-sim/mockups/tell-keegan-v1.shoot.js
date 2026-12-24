// Takes the Tell Keegan mockup's pictures from a built copy of the game. Usage: node tell-keegan-v1.shoot.js <built index.html> <out folder>
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const [, , game, out] = process.argv, js = fs.readFileSync(path.join(__dirname, 'tell-keegan-v1.js'), 'utf8');
const NOTE = "The lamp by the couch won't turn on when I tap it.";
(async () => {
  const b = await chromium.launch();
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, deviceScaleFactor: w === 430 ? 3 : 2 });
    await ctx.addInitScript(() => { localStorage.setItem('ss.gift', '1'); window.SS_CHECK_NOTIPS = true; window.SS_CHECK_NOHOME = true; window.SS_ART_EAGER = true; });
    const page = await ctx.newPage(); page.on('pageerror', e => console.log('page error', e.message));
    await page.goto('file://' + path.resolve(game)); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0);
    if (w === 430) await page.addStyleTag({ content: ':root{--safe-top:59px;--safe-bottom:34px}' });
    await page.evaluate(async () => { await (window.StudioArt && StudioArt.ready); await document.fonts.ready; });
    await page.addScriptTag({ content: js });
    await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('life'); SS.setClock(19, 10); G.tray.open = false; });
    await page.waitForTimeout(6000);
    const grab = name => page.evaluate(name => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => { const cv = document.getElementById('cv'), k = document.createElement('canvas'); k.width = cv.width; k.height = cv.height; k.getContext('2d').drawImage(cv, 0, 0); (window.shots = window.shots || []).push({ name, img: k }); ok([cv.width, cv.height, SSG.H]); }))), name);
    console.log(w, h, await grab('HOME'));
    await page.evaluate(() => { SSG.menu = { kind: 'settings', cur: 3 }; }); await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(out, `settings-${w}x${h}.png`) });
    await page.evaluate(() => { SSG.menu = null; SS.openStyle ? SS.openStyle(SSG, 'sarah') : (SSG.menu = { kind: 'style', who: 'sarah' }); }); await page.waitForTimeout(2500); await grab('STYLE');
    await page.evaluate(() => { SSG.menu = null; SSG.menu = { kind: 'soon' }; if (SS.openSoon) SS.openSoon(SSG); }); await page.waitForTimeout(1200); await grab('COMING SOON');
    await page.evaluate(n => { SSG.menu = { kind: 'tell', cur: 0, note: n, pick: 0, shots: window.shots }; }, NOTE); await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(out, `tell-${w}x${h}.png`) });
    if (w === 430) {
      const d = await page.evaluate(n => tellPicture(window.shots[0].img, n, ['Life · Home, floor 1 · game time 7:10 PM · zoom 1×', 'Sent Jan 9, 2027, 8:42 PM · version 20270109-1800', 'Screen 430 × 932 at 3× · Home Screen app', 'Last error: none']).toDataURL('image/png'), NOTE);
      fs.writeFileSync(path.join(out, 'sent.png'), Buffer.from(d.split(',')[1], 'base64'));
    }
    await ctx.close();
  }
  await b.close();
})();
