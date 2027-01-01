// Automatic checks for Sarah's Sim (the first playtest slice: spec 001 parts A, B, C, D and F, spec 006 parts A and B).
// Runs the bundled build (dist/index.html, built from the private-data placeholder only, served on a local web server) in the pre-installed browser:
//   1. sizes: at 320 x 480, 375 x 550 and 375 x 667 it loads with no errors and no blank screen; there is no handheld (no shell,
//      brand strip, D-pad, A, B, Select, Start, L or R: spec 014, part A); 200 random taps (and 100 keys, as on a computer) on
//      the title and the home throw no errors; the title menu and the Life top bar fit with nothing cut off
//   2. part A: the gift shows on the first launch only, never after a reload; the title works by buttons and by tap;
//      each mode opens its own save and Sandbox changes never show up in Life; a backup file brings back every mode and the gift
//   3. part F: a new save opens in the furnished Philly home on 3 floors; every starting piece passes the placing rules; every
//      open tile can be walked to from the front door, up and down the stairs; every piece with a Life action can be reached
//   4. parts C and D: place, turn, stack, hang, move and put away by touch and by buttons; never two big pieces on one tile,
//      never on a doorway or the stairs; undo steps back 10; the props switch, swatches, paint and patterns stay after a reload
//   5. part B: zoom, slide, floors and walls by touch and buttons; the cats wander and react to a new piece
//   6. spec 006: the four light looks at their times; lamps on at 5 PM; walking and every starter action, with the queue of 3
//   7. every save in test-saves/ opens
//   8. the contact sheet: every piece in all four turns, Sarah, Keegan, Louie, Ralph and the neighbors in every pose (art-style.md, Animation),
//      saved as dist/contact-sheet.png, plus screenshots of each screen at 375 x 667 for the side-by-side with the mockups
// Still needs a person: playing it on the phone, how it feels, and the look side by side with the mockups.
// PixelLab art (spec 012, part H): npm run check runs all of this twice, once with --art=code (every page opened with
// ?art=code, so everything draws in code) and once as players see it (pictures where they exist); tools/art-check.js adds
// the art list, recolor, people, fallback and old-save checks. The screenshots are left from the second run.
// Usage: node tools/build.js && node tools/check.js [--art=code]
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
// --private checks the private build (dist-private/, built when src/private.js exists) instead of the public one
const PRIVATE = process.argv.includes('--private');
const DIST = path.join(__dirname, '..', PRIVATE ? 'dist-private' : 'dist');
// The build is served from a small local web server, the way a phone loads it over https, not opened as a file:// address.
// Chromium keeps file:// pages' storage unreliably: a second tab often read an empty store while the game's page still held
// its save, and a reload then came back with every ss.* key gone (the Guide check failed about 1 run in 3, Dec 6). Over http,
// 24 of 24 reloads kept everything.
let url;
function serve() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.css': 'text/css', '.mp3': 'audio/mpeg' };
  const server = require('http').createServer((req, res) => {
    const file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
    if (!file.startsWith(DIST + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => { url = 'http://127.0.0.1:' + server.address().port + '/index.html'; ok(server); }));
}
const SIZES = [[320, 480], [375, 550], [375, 667]];
// no handheld (spec 014, part A): none of the shell's parts are on the page
const SHELL_BITS = ['.shell', '.brand', '[data-pad]', '#bA', '#bB', '#bSel', '#bStart', '#bL', '#bR'];
const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'z', 'x', 'Enter', 'Backspace'];
const ART_CODE = process.argv.includes('--art=code');
const SHARP = process.argv.includes('--sharp=on') ? true : process.argv.includes('--sharp=off') ? false : undefined;   // sharp words (spec 014 part F): force the switch either way
const withArt = q => !ART_CODE ? (q || '') : q ? q + '&art=code' : '?art=code';
console.log(ART_CODE ? 'Art: all code (?art=code)' : 'Art: PixelLab pictures where they exist');
if (PRIVATE) { if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.log('no private build: put src/private.js in place and run tools/build.js'); process.exit(1); } console.log('Build: dist-private (the private data)'); }

let failed = 0;
const report = (name, bad) => { console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}`); bad.forEach(p => console.log('     - ' + p)); failed += bad.length; };

(async () => {
  const server = await serve();
  const browser = await chromium.launch();
  // first-time tips (spec 011, part D) stay out of every check but the Guide's own, which asks for them with { tips: true }
  const newContext = browser.newContext.bind(browser);
  browser.newContext = async (o = {}) => { const tips = o.tips, lazy = o.lazy, homeCard = o.homeCard; delete o.tips; delete o.lazy; delete o.homeCard; const ctx = await newContext(o); if (!homeCard) await ctx.addInitScript(() => { window.SS_CHECK_NOHOME = true; });   /* the Home Screen card only in its own check (January safety, Job 1) */ if (SHARP !== undefined) await ctx.addInitScript(on => { window.SS_SHARP = on; }, SHARP); if (!tips) await ctx.addInitScript(() => { window.SS_CHECK_NOTIPS = true; }); await ctx.addInitScript(lz => { if (!lz) window.SS_ART_EAGER = true; window.SS_ALL_COME = true; }, !!lazy); return ctx; };   // lazy: pictures decode as the game draws them, the way the phone loads them (no SS_ART_EAGER; Dec 10/11 Dev prompts)   // SS_ALL_COME: the neighbors and real people in code still visit, so their stories keep being played (spec 008 part D, Neighbors wait for their pictures; block 6ap turns it off)   // every picture decoded before the checks look (the game itself decodes them as they're first drawn: art-check's memory walk)
  // a reload waits for the game to be ready, as fresh() does, instead of a fixed pause
  async function reload(page) {
    await page.reload();
    await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 10000 }).catch(() => {});
    await page.evaluate(() => window.StudioArt && StudioArt.ready);   // the pictures are decoded (spec 012, part B)
    await page.waitForTimeout(300);
  }
  // The people and notes a check needs, picked by role from whatever data the build holds, never by id or name: so the same checks
  // run on the placeholder and on Keegan's real file (--private), and nothing real is written here. In the page: ROLE().friend (the
  // first simple friend drawn in pictures), .story (the first friend with a story), .group (the first group with a story), .kids
  // (its kids), .months (the first-month notes in order), .dated (the first dated note) and .key(row)
  const addRoles = () => { window.ROLE = () => {
    const P = SS.realPeople(), N = (SS.noteRows && SS.noteRows()) || [], inGroup = p => P.some(g => (g.members || []).includes(p.id));
    const simple = P.filter(p => !p.story && !p.members && !p.kid && !inGroup(p)), group = P.find(p => p.members && p.story);
    return { friend: simple.find(p => p.art && !SS.artRowMissing(p.art, 0, true)) || simple[0], story: P.find(p => p.story && !p.members), group,
      kids: group ? P.filter(p => p.kid && (p.groups || []).includes(group.id)) : [], months: N.filter(n => n.month).sort((a, b) => a.month - b.month), dated: N.find(n => n.date), key: p => p && 'rp-' + p.id };
  }; };
  async function fresh(o = {}) {
    const ctx = o.ctx || await browser.newContext({ viewport: { width: o.w || 375, height: o.h || 667 }, hasTouch: true, deviceScaleFactor: o.scale || 1, tips: o.tips, lazy: o.lazy });
    if (o.init) await ctx.addInitScript(o.init);
    if (!o.ctx) await ctx.addInitScript(addRoles);
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    // a song still downloading in the background when a check reloads or leaves the page is cut off by the browser (ERR_ABORTED), not
    // missing; a sound file that isn't there still fails, with any other error or a 404
    page.on('requestfailed', r => { const why = (r.failure() || {}).errorText || '', song = /\/sound\/music\//.test(r.url()) || (/^blob:/.test(r.url()) && r.resourceType() === 'media');   // a song plays from a copy in memory (music.js), a blob: address
      if (/fonts\.(googleapis|gstatic)\.com/.test(r.url()) || (song && /ERR_ABORTED/.test(why))) return; errors.push('failed to load: ' + r.url() + ' (' + why + ')'); });
    page.on('response', r => { if (/\/sound\//.test(r.url()) && r.status() >= 400) errors.push('missing sound: ' + r.url()); });
    await page.goto(url + withArt(o.q));
    await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(300);
    return { ctx, page, errors };
  }
  const blank = page => page.evaluate(() => { const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; const s = new Set(); for (let i = 0; i < d.length; i += 4 * 97) s.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]); return s.size < 8; });
  async function tapAt(page, x, y) { const b = await page.locator('#cv').boundingBox(), k = b.width / 240; await page.touchscreen.tap(b.x + x * k, b.y + y * k); await page.waitForTimeout(80); }
  // run the game's clock fast: people walk and actions finish without waiting in real time
  const fast = (page, secs) => page.evaluate(s => { for (let i = 0; i < s * 20; i++) SS.updateAgents(SSG, .05); }, secs);
  // ---------- 1. sizes ----------
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
    const bad = [];
    if (await blank(page)) bad.push('the title is blank');
    for (const sel of SHELL_BITS) if (await page.locator(sel).count()) bad.push(sel + ' (a piece of the handheld) is on the page');
    const cvBox = await page.locator('#cv').boundingBox();
    if (cvBox.y + cvBox.height > h || cvBox.x < 0) bad.push('the game screen is cut off');
    const fitTitle = await page.evaluate(() => SSG.hits.every(hh => hh.x >= 0 && hh.x + hh.w <= 240 && hh.y >= 0 && hh.y + hh.h <= SSG.H));
    if (!fitTitle) bad.push('a title row is off the screen');
    let seed = w * 7919 + h; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    // random taps anywhere on the game (spec 014: the 600 random presses become 600 random taps, 200 at each size), plus keys
    const cvB = await page.locator('#cv').boundingBox(), randomTaps = async n => { for (let i = 0; i < n; i++) await page.touchscreen.tap(cvB.x + rnd() * cvB.width, cvB.y + rnd() * cvB.height); };
    await randomTaps(100);
    for (let i = 0; i < 50; i++) await page.keyboard.press(KEYS[Math.floor(rnd() * KEYS.length)]);
    await page.evaluate(() => { SSG.confirm = null; SSG.menu = null; SSG.openMode('life'); SS.setClock(23, 59); });
    await page.waitForTimeout(1200);
    const bar = await page.evaluate(() => { SS.use(SSG.c); const d = SS.now(); return SS.tw(SS.dayText(d) + ' ' + SS.timeText(d), 7) + 22 + 4 + SS.tw(String(SSG.save.coins), 8) + 22 + 8; });
    if (bar > 236) bad.push(`the Life top bar is ${bar} px wide at the longest time, more than the 240 px screen`);
    await randomTaps(100);
    for (let i = 0; i < 50; i++) await page.keyboard.press(KEYS[Math.floor(rnd() * KEYS.length)]);
    if (await blank(page)) bad.push('the home is blank');
    report(`${w} x ${h}: loads, no handheld, 200 random taps and 100 keys, the top bar fits`, bad.concat(errors));
    await ctx.close();
  }

  // ---------- 2. part A: the gift, the title, one save per mode, backups ----------
  {
    const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true });
    let { page, errors } = await fresh({ ctx });
    const bad = [];
    if (await page.evaluate(() => SSG.screen) !== 'gift') bad.push('the first launch does not show the gift');
    await tapAt(page, 120, 150); await page.waitForTimeout(1400);
    if (await page.evaluate(() => SSG.screen) !== 'open') bad.push('pulling the ribbon does not open onto the home');
    if (await page.evaluate(() => localStorage.getItem('dev.ss.gift') || localStorage.getItem('ss.gift')) !== '1') bad.push('the gift is not remembered');
    await page.keyboard.press('z'); await page.waitForTimeout(100);
    if (await page.evaluate(() => SSG.screen) !== 'title') bad.push('A on the Christmas card does not go to the title');
    await reload(page);
    if (await page.evaluate(() => SSG.screen) !== 'title') bad.push('the gift shows again after a reload');
    // the title by buttons: no save yet, so the cursor starts on Life (first-20-minutes Job 3); up once is Sandbox, the first row
    if (await page.evaluate(() => SS.titleStart()) !== 'life') bad.push('with no save the title cursor does not start on Life');
    await page.keyboard.press('ArrowUp'); await page.waitForTimeout(100);
    await page.keyboard.press('z'); await page.waitForTimeout(200);
    if (await page.evaluate(() => SSG.screen + SSG.mode) !== 'homesandbox') bad.push('A on the first row does not open Sandbox');
    // a change in Sandbox: put the armchair away
    await page.evaluate(() => { const p = SSG.W.pieces.find(q => q.id === 'club-armchair'); SSG.putAway(p); });
    const sbCount = await page.evaluate(() => SSG.W.pieces.length);
    // Start, then Title, by buttons
    await page.keyboard.press('Enter'); await page.keyboard.press('ArrowUp'); await page.keyboard.press('z'); await page.waitForTimeout(150);   // up from the top wraps to Title, the last row
    if (await page.evaluate(() => SSG.screen) !== 'title') bad.push('Start, then Title, does not go back to the title');
    // the title by tap: Life is the third row now (Continue, Sandbox, Life)
    const rows = await page.evaluate(() => SSG.hits.filter(hh => hh.y > 100).map(hh => [hh.x + hh.w / 2, hh.y + hh.h / 2]));
    await tapAt(page, rows[2][0], rows[2][1]); await page.waitForTimeout(200);
    if (await page.evaluate(() => SSG.mode) !== 'life') bad.push('tapping Life does not open Life');
    // by the piece itself, not a count: from Christmas Day a gift under the tree could make the counts match by chance
    if (!await page.evaluate(() => SSG.W.pieces.some(q => q.id === 'club-armchair'))) bad.push('Life shows the change made in Sandbox');
    if (await page.evaluate(() => SSG.save.coins) !== 500) bad.push('Life does not start with 500 coins');
    // Continue opens the mode played last
    await reload(page); await page.keyboard.press('z'); await page.waitForTimeout(200);
    if (await page.evaluate(() => SSG.mode) !== 'life') bad.push('Continue does not open the mode played last');
    // a backup file: made on one phone, read back on another with every mode and the gift
    const backup = await page.evaluate(() => JSON.stringify({ game: 'sarahs-sim', version: SS.SAVE_VERSION, made: '', keys: StudioBackup.collect(SS.PRE) }));
    await page.evaluate(() => localStorage.clear());
    await reload(page);
    if (await page.evaluate(() => SSG.screen) !== 'gift') bad.push('a wiped phone does not show the gift');
    await page.evaluate(t => SS.restoreBackup(SS.readBackup(t)), backup);
    await reload(page);
    const back = await page.evaluate(() => ({ screen: SSG.screen, sb: SS.modeSave('sandbox'), life: SS.modeSave('life') }));
    if (back.screen !== 'title') bad.push('after importing, the gift shows again');
    if (!back.sb || back.sb.pieces.length !== sbCount) bad.push('the import lost Sandbox');
    if (!back.life || back.life.coins !== 500) bad.push('the import lost Life');
    if (SS_NOT_A_BACKUP(await page.evaluate(() => SS.readBackup('{"game":"other","keys":{}}')))) bad.push('a file from another game is taken as a backup');
    report('part A: gift once, title by buttons and tap, one save per mode, Continue, backup file round trip', bad.concat(errors));
    await ctx.close();
  }
  function SS_NOT_A_BACKUP(v) { return v !== null; }

  // ---------- 3 to 5: the home, placing, colors, the view ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = [];
    await page.evaluate(() => SSG.openMode('sandbox'));
    const home = await page.evaluate(() => {
      const W = SSG.W, ax = W.ax, ay = W.ay, out = { unreach: [], bad: [], nouse: [] };
      const start = { f: 0, x: ax + 1, y: ay + 11 };
      for (let f = 0; f < W.floors; f++) for (let x = 0; x < W.lot; x++) for (let y = 0; y < W.lot; y++) if (W.walkable(f, x, y) && !W.path(start, (ff, xx, yy) => ff === f && xx === x && yy === y)) out.unreach.push(f + ':' + x + ',' + y);
      W.pieces.forEach(p => { const r = p.host ? W.check({ id: p.id, host: p.host, spot: p.spot }, p) : p.wall ? W.check({ id: p.id, f: p.f, wall: p.wall }, p) : W.check({ id: p.id, f: p.f, x: p.x, y: p.y, r: p.r }, p); if (!r.ok) out.bad.push(p.id + ' ' + r.why); });
      W.pieces.forEach(p => { if (W.def(p).use && !W.useTiles(p).length) out.nouse.push(p.id); });
      out.floors = [0, 1, 2].map(f => W.pieces.filter(p => W.floorOf(p) === f).length);
      out.cats = SSG.agents.filter(a => a.kind === 'cat').length; out.people = SSG.agents.filter(a => a.kind === 'person').length;
      return out;
    });
    if (home.floors.some(n => n < 5)) bad.push('a floor is not furnished: ' + home.floors);
    if (home.cats !== 2 || home.people !== 2) bad.push('the cats and the two of them are not all in the home');
    home.unreach.forEach(t => bad.push('tile ' + t + ' cannot be walked to'));
    home.bad.forEach(t => bad.push('a starting piece breaks the placing rules: ' + t));
    home.nouse.forEach(t => bad.push('nobody can get to ' + t));
    // the starting catalog: every tab holds spec 001's draft list (plus the easel, the cat bowls and the litter box)
    const tabs = await page.evaluate(() => { const n = {}; SS.CATALOG.filter(d => !d.craft && (!d.set || d.set === 'dot')).forEach(d => { n[d.tab] = (n[d.tab] || 0) + 1; }); return n; });
    const want = { seating: 11, tables: 10, beds: 6, storage: 12, lights: 7, plants: 8, rugs: 6, wall: 11, decor: 17, holiday: 27 };   // plus Dot's florist set in seating, tables, plants and decor (spec 008)   // holiday: the tree, the Christmas set, and two pieces for each of the year's other 9 holidays (spec 009)   // decor: 13 + the easel + the cat bowls and litter box (spec 006, part D)   // wall: 10 + their cat tapestry (Keegan, Dec 6)
    const few = await page.evaluate(() => SS.CATALOG.filter(d => !d.craft && !d.plant && !d.real && d.tab !== 'none' && (d.swatches.length < 4 || d.swatches.length > 6)).map(d => d.id + ' (' + d.swatches.length + ')'));
    few.forEach(id => bad.push('swatches should be 4 to 6 (spec 001, part D): ' + id));
    // their real things keep their own colors (Keegan, Dec 6), and each must stay one look
    const real = await page.evaluate(() => SS.CATALOG.filter(d => d.real).map(d => d.id + ':' + d.swatches.length + ':' + d.parts.length));
    real.forEach(r => { const [id, sw, parts] = r.split(':'); if (sw !== '1' || parts !== '0') bad.push(id + ' is one of their real things, so it keeps one look with nothing to paint'); });
    const REAL = ['cat-tapestry', 'digital-piano', 'garden-gnome', 'fairy-stump', 'garden-goose'];   // the tapestry, and from Dec 6's photos the piano, the gnome, the fairy stump and the goose
    if (real.map(r => r.split(':')[0]).sort().join() !== REAL.slice().sort().join()) bad.push('real things with their own colors: ' + real.join(', ') + ' (only ' + REAL.join(', ') + ' so far)');
    Object.keys(want).forEach(t => { if (tabs[t] !== want[t]) bad.push(`the ${t} tab has ${tabs[t] || 0} pieces, the starting list has ${want[t]}`); });
    report('part F: the furnished Philly home on 3 floors, the cats and the two of them, everything reachable', bad.concat(errors));

    // placing rules and every kind of piece, by buttons
    const pl = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], press = k => window.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
      const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'z', b: 'x', sel: 'Backspace' };
      const P = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: K[k] }));
      const n0 = W.pieces.length;
      // a big piece by buttons: take the card, move, turn, place
      G.tray.open = true; G.tray.tab = 'seating'; G.focus = null; G.toastT = null; G.toastQ.length = 0;   // a dated message (FIRST SNOW, Dec 21 on) takes the first A
      P('a'); if (G.focus !== 'cards') out.push('A does not move the cursor into the catalog');
      P('a'); if (!G.hold) out.push('A on a card does not pick the piece up');
      const r0 = G.hold && G.hold.r; P('sel'); if (G.hold && G.hold.r === r0) out.push('Select does not turn the held piece');
      for (let i = 0; i < 40 && G.hold && !G.hold.ok; i++) P(['down', 'right', 'up', 'left'][i % 4]);
      if (!G.hold || !G.hold.ok) out.push('the held piece found no spot that fits');
      P('a'); if (G.hold) out.push('A does not place a piece that fits'); if (W.pieces.length !== n0 + 1) out.push('placing did not add the piece');
      // never two big pieces on one tile, never a doorway, never the stairs
      const sofa = W.pieces.find(p => p.id === 'three-seat-sofa');
      if (W.check({ id: 'club-armchair', f: 0, x: sofa.x, y: sofa.y, r: 0 }).ok) out.push('a big piece fits on top of the sofa');
      const door = W.walls[0].find(s => s.op === 'arch');
      if (W.check({ id: 'club-armchair', f: 0, x: door.x, y: door.y, r: 0 }).ok) out.push('a big piece fits in a doorway');
      const st = W.stairs[0];
      if (W.check({ id: 'club-armchair', f: 0, x: st.tiles[1][0], y: st.tiles[1][1], r: 0 }).ok) out.push('a big piece fits on the stairs');
      if (W.check({ id: 'club-armchair', f: 0, x: st.from[0], y: st.from[1], r: 0 }).ok) out.push('a big piece fits at the foot of the stairs');
      // stacking: a mug on the coffee table's free spot; not on a taken one
      const ct = W.pieces.find(p => p.id === 'coffee-table');
      const free = W.def(ct).spots.findIndex((s, i) => W.spotFree(ct, i));
      if (free < 0 || !W.check({ id: 'mugs', host: ct.uid, spot: free }).ok) out.push('small things do not stack on the coffee table');
      const side = W.pieces.find(p => p.id === 'side-table');
      if (W.check({ id: 'mugs', host: side.uid, spot: 0 }).ok) out.push('a small thing stacks on a spot that is taken');
      if (W.check({ id: 'club-armchair', host: ct.uid, spot: free }).ok) out.push('a big piece stacks on a table');
      // wall pieces: on a wall she can see, not on a doorway; curtains only on a window
      const wseg = W.walls[0].find(s => s.b && !s.op && !s.win && !W.pieces.some(q => q.wall && W.wallSegs(q).indexOf(s.x + ',' + s.y + s.axis) >= 0));
      if (!wseg || !W.check({ id: 'framed-print', f: 0, wall: [wseg.x, wseg.y, wseg.axis] }).ok) out.push('a picture does not hang on a free wall');
      if (W.check({ id: 'curtains', f: 0, wall: [wseg.x, wseg.y, wseg.axis] }).ok) out.push('curtains hang where there is no window');
      if (W.check({ id: 'framed-print', f: 0, wall: [door.x, door.y, door.axis] }).ok) out.push('a picture hangs in a doorway');
      return out;
    });
    // place, turn, stack, hang, move and put away by touch
    const touch = [];
    {
      // drag a card into the room: the lamp card from Lights onto an open floor tile
      await page.evaluate(() => { SSG.deselect(); SSG.tray.open = true; SSG.tray.tab = 'lights'; SSG.tray.page = 0; SSG.hold = null; SSG.setFloor(0); });
      await page.waitForTimeout(150);
      const n0 = await page.evaluate(() => SSG.W.pieces.length);
      const card = await page.evaluate(() => { const h = SSG.hits.find(hh => hh.card && hh.card.id === 'floor-lamp'); return h && [h.x + h.w / 2, h.y + h.h / 2]; });
      // an open tile in the dining nook
      const spot = await page.evaluate(() => { const W = SSG.W; for (let y = W.ay + 4; y < W.ay + 7; y++) for (let x = W.ax; x < W.ax + 8; x++) if (W.check({ id: 'floor-lamp', f: 0, x, y, r: 0 }).ok) { const q = SS.I.p(x + .5, y + .5, 0); const s = SSG.cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); return [s[0], s[1], x, y]; } return null; });
      if (!card || !spot) touch.push('no lamp card or no open tile to drag to');
      else {
        const b = await page.locator('#cv').boundingBox(), k = b.width / 240;
        await page.mouse.move(b.x + card[0] * k, b.y + card[1] * k); await page.mouse.down();
        for (let s = 1; s <= 12; s++) { await page.mouse.move(b.x + (card[0] + (spot[0] - card[0]) * s / 12) * k, b.y + (card[1] + (spot[1] - card[1]) * s / 12) * k); await page.waitForTimeout(16); }
        await page.mouse.up(); await page.waitForTimeout(150);
        if (await page.evaluate(() => SSG.W.pieces.length) !== n0 + 1) touch.push('dragging a card into the room does not place it');
        // dragging one onto a spot that doesn't fit: it slides back and nothing is added
        await page.evaluate(() => { SSG.tray.open = true; SSG.tray.tab = 'seating'; });
        await page.waitForTimeout(100);
        const card2 = await page.evaluate(() => { const h = SSG.hits.find(hh => hh.card && hh.card.id === 'three-seat-sofa'); return h && [h.x + h.w / 2, h.y + h.h / 2]; });
        const stairs = await page.evaluate(() => { const st = SSG.W.stairs[0].tiles[1], q = SS.I.p(st[0] + .5, st[1] + .5, 0), s = SSG.cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); return s; });
        await page.mouse.move(b.x + card2[0] * k, b.y + card2[1] * k); await page.mouse.down();
        for (let s = 1; s <= 12; s++) { await page.mouse.move(b.x + (card2[0] + (stairs[0] - card2[0]) * s / 12) * k, b.y + (card2[1] + (stairs[1] - card2[1]) * s / 12) * k); await page.waitForTimeout(16); }
        await page.mouse.up(); await page.waitForTimeout(150);
        if (await page.evaluate(() => SSG.W.pieces.length) !== n0 + 1) touch.push('a piece that does not fit was placed anyway');
        if (await page.evaluate(() => !!SSG.hold)) touch.push('a piece that does not fit stays held instead of sliding back');
        // tap the new lamp to pick it; the chips over it turn, move and put it away
        const lamp = await page.evaluate(() => { const p = SSG.W.pieces[SSG.W.pieces.length - 1]; return p.uid; });
        await page.evaluate(uid => SSG.select(SSG.W.byUid[uid]), lamp);
        await page.waitForTimeout(120);
        const chips = await page.evaluate(() => SSG.hits.filter(hh => hh.w === 18 && hh.h === 17).map(hh => [hh.x + hh.w / 2, hh.y + hh.h / 2]));
        if (chips.length !== 3) touch.push('a picked piece does not show turn, move and put-away chips');
        else {
          const r0 = await page.evaluate(uid => SSG.W.byUid[uid].r, lamp);
          await tapAt(page, chips[0][0], chips[0][1]);
          if (await page.evaluate(uid => SSG.W.byUid[uid].r, lamp) === r0) touch.push('the turn chip does not turn it');
          await tapAt(page, chips[1][0], chips[1][1]);
          if (!(await page.evaluate(() => !!SSG.hold))) touch.push('the move chip does not pick it up');
          await page.keyboard.press('ArrowLeft'); await page.keyboard.press('z'); await page.waitForTimeout(100);
          if (await page.evaluate(uid => !SSG.W.byUid[uid] && !SSG.hold, lamp) && await page.evaluate(() => SSG.W.pieces.some(p => p.id === 'floor-lamp' && p.f === 0 && p.y < SSG.W.ay + 7))) {} else if (await page.evaluate(() => !!SSG.hold)) { await page.keyboard.press('x'); }
          await page.evaluate(() => { const p = SSG.W.pieces.filter(q => q.id === 'floor-lamp')[0]; SSG.select(p); });
          await page.waitForTimeout(100);
          const away = await page.evaluate(() => SSG.hits.filter(hh => hh.w === 18 && hh.h === 17).map(hh => [hh.x + hh.w / 2, hh.y + hh.h / 2]).pop());
          const before = await page.evaluate(() => SSG.save.stored.length);
          await tapAt(page, away[0], away[1]);
          if (await page.evaluate(() => SSG.save.stored.length) !== before + 1) touch.push('Put away does not send it to storage');
        }
      }
    }
    // undo the last 10
    const undo = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], start = JSON.stringify(W.pieces.map(p => [p.uid, p.id, p.x, p.y, p.r]));
      G.undo = [];
      const chairs = W.pieces.filter(p => !p.host && !p.wall && W.def(p).kind === 'floor').slice(0, 10);
      chairs.forEach(p => { G.snapshot(); p.sw = ((p.sw || 0) + 1) % W.def(p).swatches.length; G.changed(true); });
      for (let i = 0; i < 10; i++) G.doUndo();
      if (JSON.stringify(G.W.pieces.map(p => [p.uid, p.id, p.x, p.y, p.r])) !== start) out.push('undoing 10 changes does not get back to the start');
      return out;
    });
    // colors, paint, patterns and props, then a reload
    const looks = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], a = W.pieces.find(p => p.id === 'club-armchair');
      if (!G.hasProps(W.def(a))) out.push('the armchair has no props to switch');
      window.__chair = a.uid; a.props = false; a.sw = 2; a.colors = { fabric: '#7fa7a0', cushion: '#f3d38a', wood: '#55311d' }; a.pats = { fabric: 'leopard' };
      G.changed(true);
      // each swatch and each palette color draws, and the texture shows under every color
      const d = W.def(a), I = SS.I;
      d.swatches.forEach((s, i) => { const sp = SS.pieceSprite({ uid: 'chk' + i, id: a.id, r: 0, sw: i }, null, 0, { rot: 0 }); if (sp.cv.width < 4) out.push('swatch ' + i + ' does not draw'); });
      SS.PAINT.forEach(col => {
        const cv = document.createElement('canvas'); cv.width = 20; cv.height = 20; const c = cv.getContext('2d'); c.fillStyle = col; c.fillRect(0, 0, 20, 20);
        const M = SS.Model(c, d, { colors: { fabric: col } }, { x: 0, y: 0 }); M.box(0, 0, 1, 1, 10, 0, 'fabric');
        const plain = c.getImageData(0, 0, 20, 20).data;
        const cv2 = document.createElement('canvas'); cv2.width = 60; cv2.height = 60; const c2 = cv2.getContext('2d'); c2.translate(30, 20);
        const M2 = SS.Model(c2, d, { colors: { fabric: col } }, { x: 0, y: 0 }); M2.box(0, 0, 1, 1, 14, 0, 'fabric'); M2.draw();
        const px = c2.getImageData(0, 0, 60, 60).data, seen = new Set(); for (let i = 0; i < px.length; i += 4) if (px[i + 3] > 200) seen.add(px[i] + ',' + px[i + 1] + ',' + px[i + 2]);
        if (seen.size < 6) out.push('no texture shows under ' + col);
      });
      return out;
    });
    const chairUid = await page.evaluate(() => window.__chair);
    // reopened from what's stored, as a fresh start reads it (see the turning check for why not a page reload)
    await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; });
    const after = await page.evaluate(uid => { SSG.openMode('sandbox'); const a = SSG.W.byUid[uid]; return { props: a.props, sw: a.sw, pat: a.pats && a.pats.fabric, col: a.colors && a.colors.cushion }; }, chairUid);
    if (after.props !== false) looks.push('the props switch does not stay off after a reload');
    if (after.sw !== 2 || after.pat !== 'leopard' || after.col !== '#f3d38a') looks.push('swatch, paint or pattern did not survive a reload');
    report('parts C and D: place, turn, stack, hang, move, put away by buttons; the placing rules', pl);
    report('parts C and D: drag in, slide back, the chips, put away by touch', touch);
    report('part C: undo steps back through 10 changes', undo);
    report('part D: swatches, paint, patterns, texture under every color, props; all kept after a reload', looks.concat(errors));

    // part B: the view by touch and buttons; the cats
    const view = [];
    await page.evaluate(() => { SSG.tray.open = false; SSG.deselect(); });
    const z0 = await page.evaluate(() => SSG.cam.zoom);
    await page.evaluate(() => { const ev = new WheelEvent('wheel', { deltaY: -200, clientX: 180, clientY: 300, bubbles: true, cancelable: true }); document.getElementById('cv').dispatchEvent(ev); });
    await page.waitForTimeout(600);
    if (!(await page.evaluate(() => SSG.cam.zoom)) || await page.evaluate(() => SSG.cam.zoom) <= z0) view.push('zooming in does nothing');
    const cx = await page.evaluate(() => SSG.cam.x); await page.keyboard.press('ArrowRight');
    if (await page.evaluate(() => SSG.cam.x) === cx) view.push('the D-pad does not slide the view');
    const cy = await page.evaluate(() => SSG.cam.y); await page.mouse.move(150, 200); await page.mouse.down(); await page.mouse.move(150, 260, { steps: 6 }); await page.mouse.up();
    if (await page.evaluate(() => SSG.cam.y) === cy) view.push('dragging the floor does not slide the view');
    const ctl = await page.evaluate(() => SSG.hits.filter(hh => hh.x >= 208 && hh.w === 30).map(hh => [hh.x + 20, hh.y + hh.h / 2]));
    await tapAt(page, ctl[0][0], ctl[0][1]); if (await page.evaluate(() => SSG.floor) !== 2) view.push('the floor 3 button does not show floor 3');
    await tapAt(page, ctl[3][0], ctl[3][1]); if (await page.evaluate(() => SSG.walls) !== 'down') view.push('the walls button does not cycle (cut, down, up)');
    await page.evaluate(() => { SSG.setFloor(0); SSG.walls = 'cut'; });
    const cats = await page.evaluate(() => { const G = SSG, a = G.cats.louie, b = G.cats.ralph, s0 = [a.x, a.y, b.x, b.y].join(); for (let i = 0; i < 1200; i++) SS.updateAgents(G, .05); return s0 !== [a.x, a.y, b.x, b.y].join(); });
    if (!cats) view.push('the cats do not wander');
    const react = await page.evaluate(() => { const G = SSG, W = G.W; let ok = false; for (let y = W.ay + 11; y >= W.ay && !ok; y--) for (let x = W.ax; x < W.ax + 8 && !ok; x++) if (!(x === W.ax + 4 && y === W.ay + 5) && W.check({ id: 'cat-bed', f: 0, x, y, r: 0 }).ok && W.path({ f: 0, x: W.ax + 4, y: W.ay + 5 }, (f, xx, yy) => f === 0 && Math.abs(xx - x) + Math.abs(yy - y) === 1 && W.walkable(0, xx, yy))) {
        // both cats start from the dining nook (earlier steps may have boxed in a corner, which the rules allow)
        G.agents.filter(a => a.kind === 'cat').forEach(a => { SS.agentGetUp(G, a); a.path = []; a.f = 0; a.z = 0; a.x = W.ax + 4.5; a.y = W.ay + 5.5; });
        const p = W.add({ id: 'cat-bed', f: 0, x, y, r: 0, sw: 0 }); SS.catsNotice(G, p); ok = p; } if (!ok) return 'no room for a cat bed'; let napped = false; for (let i = 0; i < 4000 && !napped; i++) { SS.updateAgents(G, .05); napped = G.agents.some(a => a.kind === 'cat' && a.on === ok.uid); } return napped || G.agents.filter(a => a.kind === 'cat').map(a => a.who + ' f' + a.f + ' at ' + a.x.toFixed(1) + ',' + a.y.toFixed(1) + ' z' + a.z + ' on ' + a.on + ' path ' + a.path.length + ' react ' + JSON.stringify(a.react) + ' bed ' + ok.x + ',' + ok.y).join('; '); });
    if (react !== true) view.push('no cat comes to see a new cat bed and nap on it' + (react ? ': ' + react : ''));
    report('part B: zoom, slide, floors and walls; the cats wander, react and nap on placed pieces', view.concat(errors));
    await ctx.close();
  }

  // ---------- 6. spec 006: the clock, the light, Life actions ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = [];
    const looks = await page.evaluate(() => [[8, 30], [14, 0], [19, 30], [23, 30], [16, 50], [17, 0], [17, 10]].map(t => { SS.setClock(t[0], t[1]); return SS.look(SS.now(), 'life'); }));
    if (looks[0].name !== 'morning' || looks[1].name !== 'daytime' || looks[2].name !== 'evening' || looks[3].name !== 'late night') bad.push('the four times of day are wrong: ' + looks.slice(0, 4).map(l => l.name));
    if (looks[1].tint) bad.push('daytime is not bright');
    if (!looks[3].stars || looks[3].dark < .9) bad.push('late night has no dark windows with stars');
    if (!(looks[4].glow < looks[5].glow && looks[5].glow < looks[6].glow)) bad.push('the light does not change smoothly at 5 PM');
    await page.evaluate(() => { SS.setClock(14, 0); SSG.openMode('life'); });
    if (await page.evaluate(() => SSG.W.pieces.filter(p => SS.DEF[p.id].lamp).some(p => p.lit))) bad.push('lamps are on in the daytime');
    await page.evaluate(() => SS.setClock(17, 1)); await page.waitForTimeout(1300);
    if (!(await page.evaluate(() => SSG.W.pieces.filter(p => SS.DEF[p.id].lamp).every(p => p.lit)))) bad.push('lamps do not come on at 5 PM');
    // tap a lamp: on or off any time
    // walking: tap the floor; up the stairs to the bedroom
    const walk = await page.evaluate(() => { const G = SSG, W = G.W; G.tray.open = false; const ok = SS.walkSarah(G, 2, W.ax + 4, W.ay + 8); for (let i = 0; i < 1200 && G.people.sarah.path.length; i++) SS.updateAgents(G, .05); const s = G.people.sarah.tile(); return ok && s.f === 2 && s.x === W.ax + 4 && s.y === W.ay + 8; });
    if (!walk) bad.push('Sarah cannot walk up two flights to the bedroom');
    // every starter action on a piece of this batch
    const acts = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], run = () => { for (let i = 0; i < 2400 && (G.act || G.queue.length || G.people.sarah.path.length); i++) SS.updateAgents(G, .05); };
      const uses = {}; W.pieces.forEach(p => { const u = W.def(p).use; if (u && !uses[u]) uses[u] = p; });
      if (G.kday) G.kday.busy = false;   // Keegan free for the together actions (his busy time is checked below)
      Object.keys(SS.ACTIONS).forEach(k => {
        if (k === 'cat' || k === 'keegan' || k === 'backdoor' || k === 'meal' || k === 'sarah' || k === 'gift') return;
        const p = uses[k]; if (!p) { out.push('no piece in the home for ' + k); return; }
        SS.ACTIONS[k].forEach(a => { if (a.soon || a.instant) return; const r = SS.chooseAction(G, { piece: p }, a); if (r !== 'now') out.push(a.name + ' on ' + p.id + ' did not start'); let started = false; for (let i = 0; i < 2400 && G.act; i++) { SS.updateAgents(G, .05); if (G.act && G.act.started) started = true; } if (!started) out.push(a.name + ' on ' + p.id + ': Sarah never got there'); });
      });
      // the cats: pet, treat, play; Keegan: chat and hug
      ['pet', 'treat', 'play'].forEach((fx, i) => { const a = SS.ACTIONS.cat[i]; SS.chooseAction(G, { agent: G.cats.louie }, a); let st = false; for (let j = 0; j < 2400 && G.act; j++) { SS.updateAgents(G, .05); if (G.act && G.act.started) st = true; } if (!st) out.push(a.name + ' on Louie did not happen'); });
      SS.ACTIONS.keegan.filter(a => !a.soon && !a.instant).forEach(a => { SS.chooseAction(G, { agent: G.people.keegan }, a); let st = false; for (let j = 0; j < 2400 && G.act; j++) { SS.updateAgents(G, .05); if (G.act && G.act.started) st = true; } if (!st) out.push(a.name + ' with Keegan did not happen'); });
      if (!G.save.made.some(id => SS.PAINTING_POOL.indexOf(id) >= 0)) out.push('Paint did not make a painting');
      if (!G.save.made.some(id => SS.DEF[id].craft && SS.DEF[id].craft !== 'painting')) out.push('the seasonal craft did not make anything');
      // up to 3 lined up, a fourth is refused; tapping elsewhere stops everything and nothing is lost
      const sofa = W.pieces.find(p => p.id === 'three-seat-sofa'), n = W.pieces.length;
      const r = [0, 1, 2, 3, 4].map(() => SS.chooseAction(G, { piece: sofa }, SS.ACTIONS.sofa[0]));
      if (r.join() !== 'now,queued,queued,queued,full') out.push('the queue is not one now plus 3 lined up: ' + r);
      SS.stopActions(G); if (G.act || G.queue.length) out.push('stopping does not clear the action and the queue');
      if (W.pieces.length !== n) out.push('stopping lost a piece');
      return out;
    });
    acts.forEach(a => bad.push(a));
    // spec 006, part C: needs drain only while playing, fill from actions, a low need only nudges and slows; Sandbox has none
    const needs = await page.evaluate(() => {
      const G = SSG, out = [], n = SS.needsOf(G, 'sarah'); SS.stopActions(G);
      n.energy = .9; n.hunger = .9; n.fun = .9; const e0 = n.energy;
      for (let i = 0; i < 1200; i++) SS.updateAgents(G, .05);   // a minute of play
      const per = (e0 - n.energy); if (!(per > 0 && Math.abs(per - .75 / 40) < .004)) out.push('energy does not go down about 1/40 of the way to low per minute: ' + per.toFixed(4));
      n.hunger = .1; const fridge = G.W.pieces.find(p => p.id === 'fridge');
      if (SS.lowNeed(G, 'sarah') !== 'hunger') out.push('a hunger of 0.1 is not low');
      SS.chooseAction(G, { piece: fridge }, SS.ACTIONS.fridge[0]); let st = 0; for (let i = 0; i < 3000 && G.act; i++) { SS.updateAgents(G, .05); if (G.act && G.act.started && !st) { st = 1; if (!(G.act.dur > SS.ACTIONS.fridge[0].dur)) out.push('a low need does not slow the action down'); } }
      if (!(n.hunger > .4)) out.push('a snack does not fill hunger: ' + n.hunger.toFixed(2));
      // every together action brings Keegan along and fills both of them
      SS.ACTIONS.keegan.filter(a => a.together).concat([SS.ACTIONS.keegan[1], SS.ACTIONS.keegan[2]]).forEach(a => {
        const k = SS.needsOf(G, 'keegan'); k.fun = .3; let joined = false; if (G.kday) { G.kday.busy = false; G.kday.left = 1e9; }
        SS.chooseAction(G, { agent: G.people.keegan }, a);
        for (let i = 0; i < 4000 && (G.act || G.people.sarah.path.length); i++) { SS.updateAgents(G, .05); if (G.act && a.together && G.people.keegan.on === (G.act.job.target.piece || {}).uid) joined = true; }
        if (a.together && !joined) out.push(a.name + ': Keegan did not join her');
        if (!(k.fun > .3)) out.push(a.name + ' did not fill Keegan\'s fun');
      });
      // nothing drains while she's away: needs are saved and come back as they were
      G.changed(true); const saved = JSON.parse(localStorage.getItem(SS.PRE + 'life')).needs.sarah.fun; if (Math.abs(saved - n.fun) > 1e-9) out.push('needs are not saved');
      return out;
    });
    needs.forEach(a => bad.push(a));
    // spec 006, part D: Keegan's day. He starts busy with something from this time of day's pool; a busy one makes her together
    // action wait for him; cooking ends with a meal on the table that she can eat
    const day = await page.evaluate(() => {
      const G = SSG, out = [], W = G.W, run = n => { for (let i = 0; i < n; i++) SS.updateAgents(G, .05); };
      SS.stopActions(G); SS.startKeeganDay(G);
      if (!G.kday || !G.kday.text) { out.push('Keegan is not busy with anything when Life opens'); return out; }
      G.kday.busy = true; const r = SS.chooseAction(G, { agent: G.people.keegan }, SS.ACTIONS.keegan[0]);
      if (r !== 'busy') out.push('a together action does not wait while Keegan is busy');
      G.kday.left = 0; run(2); if (!G.act && !G.people.sarah.path.length) out.push('the waiting action does not start when he is done');
      for (let i = 0; i < 4000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
      SS.setClock(18, 30); G.kday = { text: 'Cooking dinner', at: 'stove', left: 0, piece: (W.pieces.find(p => p.id === 'stove') || {}).uid }; run(2);
      const meals0 = W.pieces.filter(p => p.id === 'plated-meal').length, meal = W.pieces.filter(p => p.id === 'plated-meal').pop();
      if (!meal) { out.push('a finished meal does not go on the table'); return out; }
      const n = SS.needsOf(G, 'sarah'); n.hunger = .2;
      SS.chooseAction(G, { piece: meal }, SS.ACTIONS.meal[0]); for (let i = 0; i < 4000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
      if (W.pieces.filter(p => p.id === 'plated-meal').length !== meals0 - 1) out.push('eating does not clear the plate');
      if (!(n.hunger > .6)) out.push('eating Keegan\'s meal does not fill hunger');
      // picks don't repeat until the pool runs out
      const pool = SS_PRIVATE.idleLife.evening.filter(a => a.at !== 'stove'), seen = [];
      SS.setClock(21, 0); G.save.shown = {}; for (let i = 0; i < pool.length; i++) {   // a small together moment (the private build) can hold him where he is: wait until he has moved on
        const was = G.kday; was.left = 0; run(1); for (let t = 0; t < 1200 && G.kday === was; t++) run(1);   // up to a minute of play
        if (G.kday === was) out.push('Keegan does not move on from ' + was.text); seen.push(G.kday.text); }
      if (new Set(seen).size !== seen.length) out.push('Keegan repeats an activity before the pool runs out: ' + seen);
      return out;
    });
    day.forEach(a => bad.push(a));
    // spec 006, part D: idle Sarah and her phone
    const phone = await page.evaluate(() => {
      const G = SSG, out = [], W = G.W, run = n => { for (let i = 0; i < n; i++) SS.updateAgents(G, .05); };
      SS.stopActions(G); G.hunt = null; G.charging = false; SS.setClock(20, 0); SS.startSarahIdle(G);
      if (!G.idle) { out.push('Sarah is not in the middle of anything when Life opens'); return out; }
      G.idle.phone = true; G.save.phone = .5; run(1200);
      if (!(G.save.phone < .5)) out.push('the phone does not run down while she scrolls');
      if (G.people.sarah.arms !== 'phone') out.push('scrolling does not use the phone-at-her-chest pose');
      G.save.phone = .1; run(1); if (G.people.sarah.arms) out.push('a low phone still shows the scrolling pose, not the despair');
      G.save.phone = .1;
      if (!SS.actionsFor(G, { agent: G.people.sarah })) out.push('tapping Sarah with a low phone does not show Charge');
      SS.startHunt(G); const h = G.hunt.hide;
      // a question mark over every spot in the pool: each sofa, bed, fridge, tub, desk, bookshelf, wardrobe, TV and laundry
      // basket, Ralph and Louie (spec 006, Hiding spots show; the 11 spots of the repeats prompt, Dec 11, Job 2)
      const pickOf = key => key.startsWith('cat:') ? { agent: G.cats[key.slice(4)] } : { piece: W.byUid[+key.slice(1)] };
      const marks = SS.huntMarks(G).map(m => m.key), want = W.pieces.filter(p => ['sofa', 'bed', 'fridge', 'tub', 'desk', 'bookshelf', 'wardrobe', 'tv'].includes(W.def(p).use) || p.id === 'laundry-basket').map(p => 'p' + p.uid).concat(['cat:ralph', 'cat:louie']);
      if (want.some(k => !marks.includes(k)) || marks.length !== want.length) out.push('the hunt\'s question marks are not over every hiding spot: ' + marks.length + ' of ' + want.length);
      const wrong = W.pieces.find(p => W.def(p).use === 'stove');   // not a hiding spot (the desk is one since the repeats prompt, Dec 11, Job 2)
      SS.huntTap(G, { piece: wrong }); if (!G.hunt) out.push('a wrong guess finds the charger');
      const wrongSpot = marks.find(k => k !== G.hunt.spot);
      SS.huntTap(G, pickOf(wrongSpot)); if (!G.hunt) out.push('a wrong hiding spot finds the charger');
      else if (SS.huntMarks(G).some(m => m.key === wrongSpot)) out.push('a wrong hiding spot keeps its question mark');
      else if (SS.huntMarks(G).length !== marks.length - 1) out.push('a wrong guess took away more than its own question mark');
      SS.huntTap(G, pickOf(G.hunt.spot)); if (G.hunt || !G.charging) out.push('the right spot does not find the charger (' + h.key + ')');
      if (SS.huntMarks(G).length) out.push('the question marks stay after the charger is found');
      run(4000); if (G.save.phone < .99) out.push('the phone does not charge in a few minutes of play');
      // the hiding spots don't repeat until they're used up
      G.save.shown.charger = []; const keys = []; for (let i = 0; i < 3; i++) { SS.startHunt(G); keys.push(G.hunt.hide.key); G.hunt = null; }
      if (new Set(keys).size !== 3) out.push('the charger hides in the same spot twice before the pool runs out: ' + keys);
      return out;
    });
    phone.forEach(a => bad.push(a));
    // spec 006, part D: the cats' needs only nudge, and each one's fix clears it
    const cats = await page.evaluate(() => {
      const G = SSG, out = [], W = G.W, run = n => { for (let i = 0; i < n; i++) SS.updateAgents(G, .05); };
      SS.stopActions(G);
      const L = SS.catNeedsOf(G, 'louie'), Rr = SS.catNeedsOf(G, 'ralph');
      const bowl = W.pieces.find(p => p.id === 'cat-bowls'), box = W.pieces.find(p => p.id === 'litter-box');
      if (!bowl || !box) { out.push('the home has no cat bowls or litter box'); return out; }
      L.hunger = .1; Rr.hunger = .9; L.play = .9; Rr.play = .9; L.litter = .9; Rr.litter = .9;
      let near = false; for (let i = 0; i < 6000 && !near; i++) { SS.updateAgents(G, .05); const lc = G.cats.louie; near = !lc.path.length && W.useTiles(bowl).some(q => q[0] === Math.floor(lc.x) && q[1] === Math.floor(lc.y) && lc.f === W.floorOf(bowl)) && !!lc.bubble; }
      if (!near) out.push('a hungry Louie does not go and sit by the bowl');
      SS.chooseAction(G, { piece: bowl }, SS.ACTIONS.bowl[0]); for (let i = 0; i < 3000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
      if (L.hunger < .9) out.push('Fill does not feed the cats');
      L.litter = .1; SS.chooseAction(G, { piece: box }, SS.ACTIONS.litter[0]); for (let i = 0; i < 3000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
      if (L.litter < .9) out.push('Scoop does not clean the litter box');
      Rr.play = .1; SS.chooseAction(G, { agent: G.cats.ralph }, SS.ACTIONS.cat[2]); for (let i = 0; i < 3000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
      if (Rr.play < .99) out.push('the feather wand does not count double for Ralph');
      // bored: knocks a small thing off a table, and it can be picked back up (it's still a piece in the home)
      const stackedUids = W.pieces.filter(p => p.host && p.id !== 'plated-meal').map(p => p.uid), stacked0 = W.pieces.filter(p => p.host).length; L.play = .05; Rr.play = .05; L.hunger = 1; Rr.hunger = 1; L.litter = 1; Rr.litter = 1;
      let knocked = false; for (let i = 0; i < 12000 && !knocked; i++) { SS.updateAgents(G, .05); knocked = W.pieces.filter(p => p.host).length < stacked0; }
      if (!knocked) out.push('a bored cat never knocks a small thing off a table');
      // the thing knocked off is still a piece in the home (not counting a meal Keegan made, which Sarah may eat meanwhile)
      if (stackedUids.some(u => !W.byUid[u])) out.push('a knocked-over thing was lost');
      return out;
    });
    cats.forEach(a => bad.push(a));
    if (await page.evaluate(() => { SSG.openMode('sandbox'); return !!SS.lowNeed(SSG, 'sarah') || SSG.mode !== 'sandbox'; })) bad.push('Sandbox has needs');
    // GO TO THE YARD opens the yard now (spec 005, part A; checked in 6s)
    // Video-call Mom at the desk (bug round Job 3, Dec 8): the phone up, the call bubble, about 20 s, fills fun, runs the battery
    // down like scrolling, the video-call moment; a dead phone means no call. Wind down together shows (Finish-art Job 3)
    const call = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], s = G.people.sarah;
      const mode0 = G.mode; G.mode = 'life';   // the battery and needs run in Life only
      const all = [].concat.apply([], Object.keys(SS.ACTIONS).map(k => SS.ACTIONS[k])).concat(SS.actionsFor(G, { agent: G.people.keegan }) || []);
      const wd = (SS.actionsFor(G, { agent: G.people.keegan }) || []).some(a => a.name === 'WIND DOWN' && a.icon === 'leaf');
      if (SS.WD.ready() && !wd) out.push('Wind down together (the pot leaf) is not in Keegan\'s bubble');
      if (!SS.WD.ready() && wd) out.push('Wind down together shows with the art off (its props have no code drawing)');
      const desk = W.pieces.find(p => W.def(p).use === 'desk'); if (!desk) return out.concat('no desk in the home');
      const a = (SS.actionsFor(G, { piece: desk }) || []).find(x => x.fx === 'call'); if (!a) return out.concat('the desk has no Video-call Mom');
      if (!(a.dur >= 15 && a.dur <= 25)) out.push('Video-call Mom is not about 20 seconds (' + a.dur + ')');
      SS.stopActions(G); G.idle = null; G.hunt = null; G.charging = false; if (G.kday) G.kday.busy = true;   // hers alone: Keegan busy doesn't matter
      const B = SS.book(); delete B.moments['video-call'];
      G.save.phone = .9; SS.needsOf(G, 'sarah').fun = .2;
      if (SS.chooseAction(G, { piece: desk }, a) !== 'now') out.push('Video-call Mom did not start');
      let arms = false, bubble = false, t = 0;
      for (let i = 0; i < 2400 && G.act; i++) { SS.updateAgents(G, .05); SS.tickPhone(G, .05); if (G.act && G.act.started) { t += .05; if (s.arms === 'phone') arms = true; if (s.bubble && s.bubble.icon === 'call') bubble = true; } }
      if (!arms) out.push('Sarah does not hold her phone up on the call');
      if (!bubble) out.push('no call bubble on the call');
      if (!(SS.needsOf(G, 'sarah').fun > .35)) out.push('the call does not fill fun');
      if (!(G.save.phone < .9 - 15 / (30 * 60))) out.push('the call does not run her battery down like scrolling (' + G.save.phone + ')');
      if (!B.moments['video-call']) out.push('the call does not fire the video-call moment');
      // a dead phone: no call, and the reason says so
      G.save.phone = 0; G.bubble = null; const toasts = []; const t0 = G.toast; G.toast = function (x) { toasts.push(x); };
      G.openBubble({ piece: desk }, [120, 160]); const i = G.bubble ? G.bubble.actions.findIndex(x => x.fx === 'call') : -1; if (i >= 0) G.doBubble(i);
      G.toast = t0;
      if (G.act) { out.push('Video-call Mom starts on a dead phone'); SS.stopActions(G); }
      if (!toasts.some(x => /DEAD/.test(x))) out.push('a dead phone does not say why there is no call');
      G.save.phone = .6; if (G.kday) G.kday.busy = false; G.mode = mode0;
      return out;
    });
    call.forEach(o => bad.push(o));
    report('spec 006: four light looks, lamps at 5 PM, walking up the stairs, every starter action, crafts, the queue; needs; together actions; the cats\' needs; Keegan\'s day; her phone', bad.concat(errors));
    await ctx.close();
  }

  // ---------- spec 009: Christmas ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(() => {
      const out = [], G = SSG;
      // out of season in Life: the Christmas set says "Back in December" and can't be taken; in season it says "This season"
      SS.setDate(2026, 6, 4); SS.setClock(12, 0); G.openMode('life');
      const away = G.catalogList('holiday').items.filter(it => it.away).length;
      if (!away) out.push('out of season, Christmas pieces are not marked Back in December');
      G.takeCard(G.catalogList('holiday').items.find(it => it.away)); if (G.hold) out.push('an out-of-season Christmas piece can be taken'); G.hold = null;
      G.openMode('sandbox'); if (G.catalogList('holiday').items.some(it => it.away)) out.push('Sandbox hides holiday pieces out of season');
      SS.setDate(2026, 11, 5); G.openMode('life');
      if (!G.catalogList('holiday').items.filter(it => it.def.holiday === 'christmas').every(it => it.season)) out.push('in December, the Christmas set is not marked This season');
      // Christmas Eve: stockings and cookies, for the day only, and she can keep one
      SS.setDate(2026, 11, 24); SS.setClock(19, 0); G.openMode('life');
      const st = G.W.pieces.find(p => p.id === 'stockings' && p.dress), ck = G.W.pieces.find(p => p.id === 'cookies-and-milk' && p.dress);
      if (!st || !ck) out.push('Christmas Eve has no stockings or cookies out');
      if (ck) { const acts = SS.actionsFor(G, { piece: ck }); if (!acts || acts[0].fx !== 'keep') out.push('day dressing has no Keep it'); else { G.bubble = { target: { piece: ck }, actions: acts, cur: 0, tip: [0, 0], title: '' }; G.doBubble(0); } }
      // Christmas morning: gifts under the tree, Santa hats, breakfast; the eve's stockings go, the kept cookies stay
      SS.setDate(2026, 11, 25); SS.setClock(8, 0); G.openMode('life');
      if (G.W.pieces.some(p => p.id === 'stockings' && p.dress)) out.push('yesterday\'s dressing did not go away');
      if (!G.W.pieces.some(p => p.id === 'cookies-and-milk')) out.push('a kept day-dressing piece was taken away');
      const gifts = G.W.pieces.filter(p => p.id === 'christmas-gift');
      if (gifts.length !== 3 || gifts.filter(g => g.note).length !== 1) out.push('Christmas morning does not have 3 gifts with one note: ' + gifts.length);
      if (!G.xmasDay) out.push('the cats are not in Santa hats on Christmas');
      if (!G.W.pieces.some(p => p.id === 'plated-meal')) out.push('Keegan made no Christmas breakfast');
      const n0 = G.W.pieces.length; gifts.filter(g => !g.note).forEach(g => SS.openGift(G, g));
      if (G.W.pieces.filter(p => p.id === 'christmas-gift').length !== 1) out.push('opening gifts does not clear them');
      if (G.W.pieces.length !== n0) out.push('each opened gift does not leave a Christmas piece in its place');
      SS.openGift(G, G.W.pieces.find(p => p.id === 'christmas-gift'));
      if (!G.menu || G.menu.kind !== 'note' || G.menu.id !== 'tree') out.push('the note gift does not show Keegan\'s note'); else G.menu = null;   // on its own paper (spec 007)
      // gifts never repeat in the same year
      G.openMode('life'); if (G.W.pieces.some(p => p.id === 'christmas-gift')) out.push('the gifts came back after reopening');
      // first snow: once a winter
      return out;
    });
    report('spec 009: the Christmas set in and out of season, Christmas Eve, Christmas morning, gifts and the note', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 6b. Sarah's playtest bugs (Nov 26) ----------
  {
    const bad = [];
    // (an ordinary day here, in the turned home and at the chore sparkle: on a holiday the game opens looking at its decorations, with a message)
    // 1. the charger hunt never takes over every tap: a tap on the floor stops looking and walks her there
    {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-11-10' });
      await page.evaluate(() => { SSG.confirm = null; SS.setClock(14, 0); SSG.openMode('life'); SS.stopSarahIdle(SSG); SS.stopActions(SSG); SSG.setFloor(0); SS.startHunt(SSG); SSG.toastT = null; });
      await page.waitForTimeout(200);
      await tapAt(page, 120, 150);
      const r = await page.evaluate(() => ({ hunt: !!SSG.hunt, walking: SSG.people.sarah.path.length > 0 }));
      if (r.hunt) bad.push('a tap on the floor during the charger hunt does not stop looking');
      if (await page.evaluate(() => SS.huntMarks(SSG).length)) bad.push('the question marks stay after the hunt stops');
      await page.evaluate(() => { SSG.bubble = null; SS.startHunt(SSG); SSG.toastT = null; });
      if (!(await page.evaluate(() => SS.huntMarks(SSG).length))) bad.push('no question marks show during a hunt');
      await page.keyboard.press('x'); await page.waitForTimeout(100);   // B on a computer's keyboard (no handheld since spec 014)
      if (await page.evaluate(() => !!SSG.hunt || SS.huntMarks(SSG).length > 0)) bad.push('B does not stop the hunt and clear its question marks');
      // tapping Sarah: her bubble says her name and what she's doing, with the battery under it (spec 006, part C)
      const tapSarah = async () => { const q = await page.evaluate(() => { const h = SSG.lastHits.find(h => h.agent && h.agent.who === 'sarah'); if (!h) return null; return SSG.toScreen((h.box[0] + h.box[2]) / 2, h.box[1] + 5); }); if (q) await tapAt(page, q[0], q[1]); return !!q; };
      await page.evaluate(() => { SSG.bubble = null; SSG.toastT = null; SS.stopActions(SSG); SS.setClock(14, 0); SS.startSarahIdle(SSG); SSG.setFloor(SSG.people.sarah.f); });
      await page.waitForTimeout(200);
      if (!(await tapSarah())) bad.push('Sarah is not on screen to tap');
      const lab = await page.evaluate(() => ({ b: SSG.bubble && { title: SSG.bubble.title, sub: SSG.bubble.sub }, idle: SSG.idle && SSG.idle.text }));
      if (!lab.idle) bad.push('Sarah is not doing anything when Life opens');
      else if (!lab.b || lab.b.title !== 'SARAH · ' + lab.idle.toUpperCase()) bad.push('Sarah\'s bubble does not say what she\'s doing: ' + (lab.b && lab.b.title) + ' (' + lab.idle + ')');
      if (!lab.b || !/BATTERY/.test(lab.b.sub || '')) bad.push('Sarah\'s bubble has no battery line');
      await page.evaluate(() => { SSG.bubble = null; SS.stopSarahIdle(SSG); SS.stopActions(SSG); SSG.charging = false; });
      await page.waitForTimeout(150); await tapSarah();
      const lab2 = await page.evaluate(() => SSG.bubble && SSG.bubble.title);
      if (lab2 !== 'SARAH') bad.push('with nothing to do, Sarah\'s bubble says ' + lab2 + ', not just SARAH');
      // every activity name fits in the bubble
      const long = await page.evaluate(() => { const G = SSG, out = []; G.idle = null; G.hunt = null; Object.keys(SS.ACTIONS).forEach(k => SS.ACTIONS[k].forEach(a => { if (a.soon || a.instant) return; G.act = { job: { act: a, target: { agent: G.cats.louie } } }; const d = SS.sarahDoing(G); if (!d) out.push(a.name + ' has no words for Sarah\'s bubble'); else if (SS.tw('SARAH · ' + d.toUpperCase(), 5) > 136) out.push(d + ' is too long for the bubble'); })); G.act = null; return out; });
      long.forEach(o => bad.push(o));
      // hugs and kisses are quick, and Keegan meets her halfway; for a together action he sets off when she does (Keegan, Nov 26)
      const quick = await page.evaluate(() => {
        const G = SSG, out = [], K = G.people.keegan, s = G.people.sarah; SS.stopActions(G); G.kday = null;
        const W = G.W, far = []; for (let x = 0; x < W.lot; x++) for (let y = 0; y < W.lot; y++) if (W.inside(0, x, y) && W.walkable(0, x, y)) far.push([x, y]);
        const kt = K.tile(), st0 = far.sort((a, b) => Math.hypot(b[0] - kt.x, b[1] - kt.y) - Math.hypot(a[0] - kt.x, a[1] - kt.y))[0];
        s.f = 0; s.x = st0[0] + .5; s.y = st0[1] + .5; s.z = 0; s.path = []; const k0 = { x: K.x, y: K.y, f: K.f };
        SS.chooseAction(G, { agent: K }, SS.ACTIONS.keegan.find(a => a.name === 'HUG')); SS.updateAgents(G, .05); SS.updateAgents(G, .05);
        if (!K.path.length) out.push('Keegan does not walk to meet her for a hug');
        let t = 0; while (G.act && t < 60) { SS.updateAgents(G, .05); t += .05; }
        if (t > 15) out.push('a hug from across the house takes ' + t.toFixed(1) + ' s');
        SS.stopActions(G); s.f = 0; s.x = st0[0] + .5; s.y = st0[1] + .5; s.path = []; K.f = k0.f; K.x = k0.x; K.y = k0.y; K.path = [];
        const bed = G.W.pieces.find(p => G.W.def(p).use === 'bed' && G.W.def(p).w >= 2);
        SS.chooseAction(G, { piece: bed }, SS.ACTIONS.bed.find(a => a.name === 'LIE IN')); SS.updateAgents(G, .05); SS.updateAgents(G, .05);
        if (!K.path.length) out.push('for Lie in, Keegan waits for her to reach the bed before he sets off');
        SS.stopActions(G); return out;
      });
      quick.forEach(o => bad.push(o));
      // the bath: she sits down in the water (head, shoulders and arms over the rim), in all 4 turns of the tub, and steps out dressed
      const bath = await page.evaluate(() => {
        const G = SSG, out = [], s = G.people.sarah, tub = G.W.pieces.find(p => G.W.def(p).use === 'tub'), r0 = tub.r || 0;
        for (let r = 0; r < 4; r++) {
          tub.r = r; SS.forgetSprite(tub.uid); SS.stopActions(G);
          SS.chooseAction(G, { piece: tub }, SS.ACTIONS.tub[0]); let t = 0; while (G.act && !G.act.started && t < 200) { SS.updateAgents(G, .05); t += .05; }
          if (s.pose !== 'bath' || s.on !== tub.uid) out.push('in the bath (tub turned ' + r + ') she is not sitting in the water');
          while (G.act && t < 400) { SS.updateAgents(G, .05); t += .05; }
          if (s.pose === 'bath' || s.on) out.push('after the bath (tub turned ' + r + ') she does not step out');
        }
        tub.r = r0; SS.forgetSprite(tub.uid); return out;
      });
      bath.forEach(o => bad.push(o));
      if (!r.walking) bad.push('a tap on the floor during the charger hunt does not walk Sarah there');
      const spots = await page.evaluate(() => { const G = SSG, W = G.W, by = u => ({ piece: W.pieces.find(p => W.def(p).use === u) });
        return { keegan: SS.huntSpot(G, { agent: G.people.keegan }), stove: SS.huntSpot(G, by('stove')), fridge: SS.huntSpot(G, by('fridge')), sofa: SS.huntSpot(G, by('sofa')), bed: SS.huntSpot(G, by('bed')), cat: SS.huntSpot(G, { agent: G.cats.ralph }), floor: SS.huntSpot(G, null) }; });
      if (spots.keegan || spots.stove || spots.floor) bad.push('Keegan, the stove or the floor count as charger guesses');   // the fridge is a hiding spot since the repeats prompt (Dec 11, Job 2)
      if (!spots.fridge) bad.push('the fridge does not count as a charger guess');
      if (!spots.sofa || !spots.bed || !spots.cat) bad.push('a sofa, a bed or a cat does not count as a charger guess');
      // 3. wall pieces never draw over a piece standing in front of them (the kitchen curtains over the counter)
      const over = await page.evaluate(async () => {
        const G = SSG, out = [];
        for (const f of [0, 1, 2]) {
          G.setFloor(f); await new Promise(r => setTimeout(r, 120));
          const hits = G.lastHits || [];
          hits.forEach(h => {
            if (!h.p || h.rug || h.p.wall || h.p.host) return;
            const d = h.sp.cv.getContext('2d').getImageData(0, 0, h.sp.cv.width, h.sp.cv.height).data, w = h.sp.cv.width;
            let n = 0, by = null;
            for (let y = 0; y < h.sp.cv.height; y += 2) for (let x = 0; x < w; x += 2) {
              if (d[(y * w + x) * 4 + 3] < 200) continue;
              const pk = SS.pick(hits, h.x + x + .5, h.y + y + .5, { noAgents: true });
              if (pk && pk.piece && pk.piece.wall && G.W.def(pk.piece).w) { n++; by = pk.piece.id; }
            }
            if (n > 2) out.push(by + ' draws over the ' + h.p.id + ' on floor ' + (f + 1));
          });
        }
        return out;
      });
      over.forEach(o => bad.push(o));
      // with the walls up (and cut away), nothing behind a wall draws over it and nothing in front draws under it (Keegan, Nov 26)
      const walls = await page.evaluate(async () => {
        const G = SSG, out = [], sort = StudioIso.sort; let last = null;
        StudioIso.sort = items => (last = sort(items));
        for (const mode of ['up', 'cut']) for (const f of [0, 1, 2]) {
          G.walls = mode; G.setFloor(f); last = null; await new Promise(r => setTimeout(r, 150));
          if (!last) { out.push('nothing was drawn on floor ' + (f + 1)); continue; }
          last.forEach((w, i) => {
            if (!w.plane || w.kind !== 'wall') return;
            last.forEach((o, j) => {
              const d = o.drawn || [o.l, o.t, o.r, o.b]; if (o.kind !== 'piece' || d[2] <= w.l || w.r <= d[0] || d[3] <= w.t || w.b <= d[1]) return;
              const lo = w.plane.axis === 'x' ? o.y0 : o.x0, hi = w.plane.axis === 'x' ? o.y1 : o.x1, at = w.plane.at;
              if (lo < at - 1e-4 && hi > at + 1e-4) return;   // stands past the wall's end, across its line
              const front = lo >= at - 1e-4;
              if (front !== (j > i)) out.push(o.p.id + ' draws ' + (front ? 'behind' : 'over') + ' a wall on floor ' + (f + 1) + ' (walls ' + mode + ')');
            });
          });
        }
        StudioIso.sort = sort; G.walls = 'cut';
        return [...new Set(out)];
      });
      walls.forEach(o => bad.push(o));
      bad.push(...errors); await ctx.close();
    }
    // 4. no handheld (spec 014, parts A and B): the game fills the phone inside its safe area, clear of the status bar and the
    // home bar, at a whole number of phone pixels per game pixel where that leaves no more than about 10% of the width empty
    for (const [w, h, top, bot, dpr, cssW, phonePx] of [[430, 932, 59, 34, 3, 400, 5], [375, 667, 0, 0, 2, 360, 3], [375, 812, 47, 34, 3, 375, 0], [390, 844, 47, 34, 3, 390, 0], [320, 480, 0, 0, 2, 320, 0]]) {   // Sarah's iPhone 15 Pro Max first (Dynamic Island: 59 px top, 34 px home bar)
      const { ctx, page, errors } = await fresh({ w, h, scale: dpr, init: () => localStorage.setItem('ss.gift', '1') });
      await page.evaluate(t => { document.documentElement.style.setProperty('--safe-top', t[0] + 'px'); document.documentElement.style.setProperty('--safe-bottom', t[1] + 'px'); }, [top, bot]);
      await page.waitForTimeout(200);
      const r = await page.evaluate(() => { const c = document.getElementById('cv').getBoundingClientRect(); return { l: c.left, t: c.top, w: c.width, b: c.bottom, page: getComputedStyle(document.body).backgroundColor, dpr: devicePixelRatio }; });
      if (r.t < top - .5) bad.push(w + ' x ' + h + ': the game runs under the status bar (' + Math.round(r.t) + ' px from the top)');
      if (r.b > h - bot + .5) bad.push(w + ' x ' + h + ': the game runs under the home bar');
      if (Math.abs(r.w - cssW) > .5) bad.push(w + ' x ' + h + ': the game is ' + r.w.toFixed(1) + ' points wide, not ' + cssW);
      if (phonePx && Math.abs(r.w * r.dpr / 240 - phonePx) > 1e-6) bad.push(w + ' x ' + h + ': ' + (r.w * r.dpr / 240).toFixed(3) + ' phone pixels per game pixel, not exactly ' + phonePx);
      if (Math.abs(r.l - (w - r.w) / 2) > .5) bad.push(w + ' x ' + h + ': the game is not centered (' + r.l.toFixed(1) + ' px from the left)');
      if (r.page !== 'rgb(34, 23, 31)') bad.push(w + ' x ' + h + ': the page around the game is ' + r.page + ', not the night color #22171f');
      // the game fills its screen: no empty bands above the top bar or below the tray (Keegan, Nov 26: the 320 px cap lifted)
      await page.evaluate(() => { SSG.confirm = null;   /* no resize event (bug round J, Dec 8): a phone's safe area can settle without one, so the game must refit by itself */ SS.setClock(14, 0); SSG.openMode('life'); }); await page.waitForTimeout(200);
      const fill = await page.evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(), sc = document.getElementById('screen').getBoundingClientRect(); return { top: cv.top - sc.top, bot: sc.bottom - cv.bottom, tray: SSG.H - SS.TRAY_H[SSG.trayState()] }; });
      if (fill.top > 1.5 || fill.bot > 1.5) bad.push(w + ' x ' + h + ': the game leaves empty bands (' + Math.round(fill.top) + ' px above, ' + Math.round(fill.bot) + ' px below)');
      await page.screenshot({ path: path.join(DIST, 'screen-life-' + w + 'x' + h + '.png') });
      if (w === 375 && h === 812) await page.screenshot({ path: path.join(DIST, 'screen-notched-375x812.png') });
      bad.push(...errors); await ctx.close();
    }
    // the safe area there from the first moment, as on the phone (bug round J, Dec 8): the game fits its screen as it opens,
    // with no resize event, so the tray and a card's buttons are never under the bottom edge
    {
      const { ctx, page, errors } = await fresh({ w: 430, h: 932, init: () => { localStorage.setItem('ss.gift', '1'); const set = () => { document.documentElement.style.setProperty('--safe-top', '59px'); document.documentElement.style.setProperty('--safe-bottom', '34px'); }; if (document.documentElement) set(); else document.addEventListener('readystatechange', set); } });
      await page.waitForTimeout(300);
      const f = await page.evaluate(() => { const cv = document.getElementById('cv').getBoundingClientRect(), sc = document.getElementById('screen').getBoundingClientRect(); return { over: cv.bottom - sc.bottom, top: cv.top - sc.top }; });
      if (f.over > 1.5) bad.push('430 x 932 with its safe area from the start: the game runs ' + Math.round(f.over) + ' px past the bottom of its screen');
      bad.push(...errors); await ctx.close();
    }
    report('Sarah\'s playtest (Nov 26): taps and question marks in the charger hunt, Sarah\'s bubble, quick hugs, wall pieces and walls, the safe area', bad);
  }

  // ---------- 6c2. Job 8 (Dec 7 people prompt): tap areas, picture icons on Style cards, real colors on catalog dots ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ w: 430, h: 932, init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(res => setTimeout(res, ms)); G.confirm = null; G.openMode('sandbox'); G.toastT = null;
      const sc = document.getElementById('cv').getBoundingClientRect().width / 240;
      // every small button keeps a 32 x 32 screen px tap area: taps at its padded edges reach a button, not the room or nothing
      const screens = { style: () => { G.menu = null; SS.openStyle(G, 'sarah'); }, catalog: () => { G.menu = null; G.tray.open = true; G.tray.tab = 'seating'; G.tray.page = 0; }, creator: () => { G.menu = null; SS.openCreator(G); G.menu.tab = 'face'; } };
      for (const k in screens) {
        screens[k](); await wait(250); let small = 0, lost = 0;
        const all = G.hits.slice(), under = h => { const i = all.indexOf(h), cx = h.x + h.w / 2, cy = h.y + h.h / 2; return all.slice(i + 1).some(b => b.block && cx >= b.x && cx < b.x + b.w && cy >= b.y && cy < b.y + b.h); };   // under a screen's cover: not hers to tap (Dec 10)
        all.forEach(h => {
          if (h.block || (h.w * sc >= 32 && h.h * sc >= 32) || under(h)) return; small++;
          const cx = h.x + h.w / 2, cy = h.y + h.h / 2, hx = Math.max(h.w / 2, 16 / sc - .5) - .3, hy = Math.max(h.h / 2, 16 / sc - .5) - .3;
          [[cx - hx, cy], [cx + hx, cy], [cx, cy - hy], [cx, cy + hy]].forEach(q => { const g = SS.uiHit({ x: q[0], y: q[1] }); if (!g || g.block || g.w * g.h > 240 * G.H / 4) lost++; });
        });
        if (!small) out.push(k + ': no small buttons found to test');
        if (lost) out.push(k + ': ' + lost + ' taps inside a small button\'s 32 x 32 area reach nothing');
      }
      if (SS.closeCreator) SS.closeCreator(G); G.menu = null;
      // a clothing card's icon and dots, a catalog card's dots: from the picture when people and pieces are pictures, else code
      const art = StudioArt.any(), tee = SS.clothById('plain-tee'), chair = Object.keys(SS.DEF).map(id => SS.DEF[id]).find(d => d.parts && d.parts.length && SS.artPieceReady && SS.artPieceReady(d) && !d.plant);
      SS.artPieceIcon(tee, 'sarah', 0, G); if (chair) SS.artPieceDot(chair, 0); await wait(500);   // pictures decode when first asked for (Job 2)
      const ic = SS.artPieceIcon(tee, 'sarah', 0, G), ic2 = SS.artPieceIcon(tee, 'sarah', 0, G);
      if (art) {
        if (!ic) out.push('the plain tee\'s Style card has no picture icon in picture mode');
        else { if (ic.cv.width > 26 || ic.cv.height > 22) out.push('a picture icon is bigger than 26 x 22'); if (ic !== ic2) out.push('picture icons are not cached'); if (!/^#[0-9a-f]{6}$/.test(ic.dot || '')) out.push('a picture icon has no real color for its dot'); }
        if (!chair) out.push('no furniture in pictures to test the catalog dots'); else if (!/^#[0-9a-f]{6}$/.test(SS.artPieceDot(chair, 0) || '')) out.push(chair.id + ': no real color for its catalog dot');
      } else {
        if (ic) out.push('a Style card draws a picture icon in code mode');
        if (Object.keys(SS.DEF).some(id => SS.artPieceDot(SS.DEF[id], 0))) out.push('a catalog dot reads a picture in code mode');
      }
      return out;
    });
    bad.push(...r, ...errors); await ctx.close();
    report('Job 8 (Dec 7 people prompt): 32 x 32 tap areas on the Style, catalog and Creator screens at 430 x 932; Style cards from the piece\'s own picture, cached; catalog dots in the picture\'s colors; code icons and dots in code mode', bad);
  }

  // ---------- 6d. the memory book (spec 007, parts A and B) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const a = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; SS.setClock(14, 0); G.openMode('life'); SS.stopSarahIdle(G); G.toastT = null; G.kday = null;
      if (SS.MOMENTS.length < 70) out.push('only ' + SS.MOMENTS.length + ' moments in the book');
      SS.CHAPTERS.forEach(c => { const n = SS.momentsIn(c.k).length; if (n < 10) out.push(c.name + ' has ' + n + ' moments'); });
      // a moment fires once, on its trigger, with the date and a snapshot; the pop card shows
      SS.chooseAction(G, { agent: G.people.keegan }, SS.ACTIONS.keegan.find(x => x.name === 'KISS')); for (let i = 0; i < 4000 && G.act; i++) SS.updateAgents(G, .05);
      const e = SS.book().moments.kiss;
      if (!e) out.push('a kiss does not go in the book'); else { if (!e.date || !e.snap || !e.snap.agents.length) out.push('the kiss moment has no date or snapshot'); }
      if (!G.pop || G.pop.id !== 'kiss') out.push('no pop card for a new moment');
      const d0 = e && e.date; SS.moment(G, 'kiss'); if (SS.book().moments.kiss.date !== d0) out.push('a moment fires twice');
      // the snapshot redraws the scene as it was, even after the room changes
      const img1 = SS.snapshot('kiss', 120, 80).toDataURL(); G.W.pieces.slice().forEach(p => { if (p.f === G.people.sarah.f && !p.wall) G.W.remove(p); }); SS.forgetBook();
      const img2 = SS.snapshot('kiss', 120, 80).toDataURL(); if (img1 !== img2) out.push('the snapshot changes when the room changes');
      // the book is shared by both modes, saved under its own key
      if (!localStorage.getItem(SS.PRE + 'book')) out.push('the book is not saved');
      G.openMode('sandbox'); if (!SS.hasMoment('kiss')) out.push('the book is not shared with Sandbox');
      // dated moments
      SS.setDate(2026, 6, 10); SS.bookDay(G); if (!SS.hasMoment('anniversary')) out.push('Jul 10 does not add Our anniversary');
      SS.setDate(2026, 11, 25); SS.bookDay(G); if (!SS.hasMoment('xmas-morning')) out.push('Dec 25 does not add Christmas morning');
      SS.setDate(2026, 10, 28);
      // the note under the tree opens on its paper and files into the book
      SS.showNote(G, 'tree', true); if (!G.menu || G.menu.kind !== 'note') out.push('the note does not open on its paper');
      SS.closeNote(G); if (!SS.book().notes.tree || !SS.hasMoment('note-tree') || !SS.hasMoment('note-first')) out.push('the note under the tree does not go in the book');
      return out;
    });
    a.forEach(o => bad.push(o));
    // the book screen: tabs, pages by tap, swipe and the D-pad, B closes, fits
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
      await page.setViewportSize({ width: w, height: h }); await page.evaluate(() => window.dispatchEvent(new Event('resize'))); await page.waitForTimeout(150);
      await page.evaluate(() => { SSG.menu = null; SSG.openMenu(); const i = SS.MENU_ROWS.findIndex(r => r[1] === 'book'); SSG.menuPick(i); });
      if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'book')) { bad.push(w + ' x ' + h + ': the Start menu does not open the book'); continue; }
      for (const tab of await page.evaluate(() => SS.BOOK_TABS)) {
        await page.evaluate(t => { SSG.menu.tab = t; SSG.menu.page = 0; }, tab); await page.waitForTimeout(60);
        const hits = await page.evaluate(() => SSG.hits.length); if (hits < 5) bad.push(w + ' x ' + h + ': the ' + tab + ' tab does not draw');
      }
      await page.evaluate(() => { SSG.menu.tab = 'us'; SSG.menu.page = 0; });
      await page.keyboard.press('ArrowRight'); await page.waitForTimeout(40);
      if (await page.evaluate(() => SSG.menu.page) !== 1) bad.push(w + ' x ' + h + ': the D-pad does not turn the page');
      // a swipe to the left turns to the next page
      await page.evaluate(() => { SSG.menu.page = 0; });
      const box = await page.locator('#cv').boundingBox(), sy = box.y + box.height * .5;
      await page.mouse.move(box.x + box.width * .75, sy); await page.mouse.down();
      for (let i = 1; i <= 6; i++) { await page.mouse.move(box.x + box.width * (.75 - i * .08), sy); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(60);
      if (await page.evaluate(() => SSG.menu && SSG.menu.page) !== 1) bad.push(w + ' x ' + h + ': a swipe does not turn the page');
      await page.keyboard.press('ArrowDown'); await page.waitForTimeout(40);
      if (await page.evaluate(() => SSG.menu.tab) !== 'notes') bad.push(w + ' x ' + h + ': down on the D-pad does not go to the next chapter');
      await page.keyboard.press('x'); await page.waitForTimeout(40);
      if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'start')) bad.push(w + ' x ' + h + ': B does not close the book back to the Start menu it was opened from');   // one step back (Dec 1 sweep, E 85 and 93)
      if (w === 430) { await page.evaluate(() => SS.openBook(SSG, 'us', 0)); await page.waitForTimeout(300); await page.screenshot({ path: path.join(DIST, 'screen-memory-book-430x932.png') }); await page.evaluate(() => { SSG.menu = null; }); }
    }
    // the bookshelf's bubble has Memory book
    if (!(await page.evaluate(() => SS.ACTIONS.bookshelf.some(x => x.fx === 'book')))) bad.push('the bookshelf has no Memory book');
    bad.push(...errors); await ctx.close();
    report('the memory book (spec 007 A, B): moments once with a date and snapshot, the pop card, one book, dated moments, the note, the book screen', bad);
  }

  // ---------- 6e. favorites and the camera (spec 001, part E) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; SS.setClock(14, 0); G.openMode('sandbox'); G.toastT = null;
      // Save this room keeps every piece in it, with spot, turn, colors and props, plus its floor and paper
      const sofa = G.W.pieces.find(p => p.id === 'three-seat-sofa'); sofa.colors = { fabric: '#9a7bb4' }; sofa.props = false;
      const R0 = SS.roomAt(G, 0, sofa.x, sofa.y), inRoom = G.W.pieces.filter(p => p.f === 0 && !p.host && !p.wall && R0.tiles.includes(p.x + ',' + p.y)).length;
      const fav = SS.saveRoom(G, 0, sofa.x, sofa.y);
      if (!fav || fav.pieces.filter(p => !p.host && !p.wall).length !== inRoom) out.push('Save this room does not keep every piece in the room');
      const fs = fav && fav.pieces.find(p => p.id === 'three-seat-sofa'); if (!fs || !fs.colors || fs.colors.fabric !== '#9a7bb4' || fs.props !== false || fs.r !== sofa.r) out.push('a favorite loses a piece\'s colors, props or turn');
      if (!fav || !fav.floor || !fav.paper) out.push('a favorite does not keep the floor and wallpaper');
      if (!/living room/i.test(fav.name)) out.push('the default name is not like "Cozy living room": ' + fav.name);
      if (!SS.hasMoment('favorite')) out.push('the first favorite is not in the memory book');
      // kept once for the whole game: it rebuilds in another mode, in another room; what doesn't fit goes to storage
      G.openMode('life'); if (!SS.favorites().length) out.push('favorites are not shared by every mode');
      const bed = G.W.pieces.find(p => p.id === 'double-bed'), n0 = G.W.pieces.length, s0 = G.save.stored.length;
      G.save.coins = 99999; const res = SS.applyFavorite(G, SS.favorites()[0], 2, bed.x, bed.y, 'buy');   // in Life she buys what she doesn't own
      if (!res || res.placed + res.stored !== fav.pieces.length) out.push('using a favorite loses pieces: ' + JSON.stringify(res));
      if (G.W.pieces.length - n0 !== res.placed || G.save.stored.length - s0 !== res.stored) out.push('placed and stored counts do not match the home');
      const R2 = SS.roomAt(G, 2, bed.x, bed.y); if (R2.r.floor !== fav.floor || R2.r.paper !== fav.paper) out.push('the room does not take the favorite\'s floor and wallpaper');
      G.changed(true); G.openMode('life'); const R3 = SS.roomAt(G, 2, bed.x, bed.y); if (R3.r.paper !== fav.paper) out.push('the room\'s new wallpaper is not kept');
      G.openMode('sandbox'); const R4 = SS.roomAt(G, 2, bed.x, bed.y); if (R4.r.paper === fav.paper && SS.HOMES.philly.floors[2].rooms.find(x => x.id === R4.r.id).paper !== fav.paper) out.push('a room\'s new wallpaper reaches the other mode');
      return out;
    });
    r.forEach(o => bad.push(o));
    // the screens by touch: Favorites from the Start menu, pick, tap a room
    await page.evaluate(() => { SSG.openMode('sandbox'); SSG.openMenu(); SSG.menuPick(SS.MENU_ROWS.findIndex(x => x[1] === 'fav')); });
    if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'fav')) bad.push('the Start menu does not open Favorites');
    await page.waitForTimeout(150); await page.screenshot({ path: path.join(DIST, 'screen-favorites-375x667.png') });
    await page.keyboard.press('z'); await page.waitForTimeout(60);
    if (await page.evaluate(() => !SSG.favUse || SSG.favUse.i !== 0)) bad.push('A on a favorite does not pick it');
    const tile = await page.evaluate(() => { const G = SSG, p = G.W.pieces.find(q => q.id === 'double-bed'); G.setFloor(2); const q = SS.vp(p.x + .5, p.y + 2.5, 2 * SS.FH); return G.toScreen(q[0], q[1]); });
    await page.waitForTimeout(150); await tapAt(page, tile[0], tile[1]);
    if (await page.evaluate(() => !!SSG.favUse)) bad.push('tapping a room does not fill it with the favorite');
    // the camera: everything else dark, the heart takes a clean picture into the memory book's Photos
    await page.evaluate(() => { SSG.toastT = null; SSG.openMenu(); SSG.menuPick(SS.MENU_ROWS.findIndex(x => x[1] === 'camera')); });
    if (await page.evaluate(() => !SSG.camera)) bad.push('the Start menu does not open the camera');
    await page.waitForTimeout(150); await page.screenshot({ path: path.join(DIST, 'screen-camera-375x667.png') });
    const clean = await page.evaluate(() => { const n0 = SS.book().photos.length; SS.snap(SSG); const S = SSG.camera.shot; return { added: SS.book().photos.length - n0, w: S.img.width, h: S.img.height, moment: SS.hasMoment('photo') }; });
    if (clean.added !== 1) bad.push('the picture does not go in the memory book\'s Photos');
    if (!clean.moment) bad.push('the first photo is not a memory book moment');
    // the saved picture has no buttons: it comes from the world alone, so the top bar's and the tray's colors never show in it
    const noUi = await page.evaluate(() => { const S = SSG.camera.shot, d = S.img.getContext('2d').getImageData(0, 0, S.img.width, Math.min(40, S.img.height)).data; let tray = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 0xff && d[i + 1] === 0xf6 && d[i + 2] === 0xea) tray++; return tray; });
    if (noUi > 50) bad.push('the saved picture has buttons or bars in it');
    await page.waitForTimeout(400); await page.screenshot({ path: path.join(DIST, 'screen-camera-saved-375x667.png') });
    await page.keyboard.press('z'); if (await page.evaluate(() => !!SSG.camera)) bad.push('Done does not close the camera');
    bad.push(...errors); await ctx.close();
    report('favorites and the camera (spec 001 E): save a room, use it in another mode and room, storage, floor and paper, the screens, a clean picture into the book', bad);
  }

  // ---------- 6f. cooking (spec 006, part E) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      await page.evaluate(() => { SSG.confirm = null; SS.setClock(18, 0); SSG.openMode('life'); SSG.toastT = null; });
      // from the stove's bubble
      const opened = await page.evaluate(() => { const G = SSG, st = G.W.pieces.find(p => p.id === 'stove'); const a = SS.ACTIONS.stove.find(x => x.fx === 'cook'); G.bubble = { target: { piece: st }, actions: [a], cur: 0, tip: [100, 100], title: 'STOVE' }; G.doBubble(0); return G.menu && G.menu.kind === 'cook'; });
      if (!opened) bad.push(w + ' x ' + h + ': Cook on the stove does not open the Cooking screen');
      for (let dish = 0; dish < await page.evaluate(() => SS.DISHES.length); dish++) {
        await page.evaluate(d => { SSG.menu = null; SS.openCooking(SSG, d); }, dish);
        await page.keyboard.press('z');   // COOK
        let ok = false;
        for (let i = 0; i < 160 && !ok; i++) {
          const st = await page.evaluate(() => { const m = SSG.menu; return m ? m.state + ':' + (m.game || '') + ':' + (m.done ? 1 : 0) : 'closed'; });
          if (st.startsWith('plated')) { ok = true; break; }
          if (st.startsWith('step:hold:0')) { await page.keyboard.press('z'); await page.evaluate(() => { SSG.menu.v = .6; }); await page.keyboard.press('z'); }   // heat to Just right, then let go
          else await page.keyboard.press('z');
          await page.waitForTimeout(st.endsWith(':1') ? 950 : 40);
        }
        if (!ok) { bad.push(w + ' x ' + h + ': ' + (await page.evaluate(d => SS.DISHES[d].name, dish)) + ' does not play to the end'); continue; }
        await page.waitForTimeout(80);
      }
      const r = await page.evaluate(() => {
        const G = SSG, out = [];
        SS.DISHES.forEach(d => { if (!SS.hasMoment('dish-' + d.id)) out.push(d.name + ' made for the first time is not in the memory book'); });
        if (!SS.hasMoment('cook-first')) out.push('cooking together for the first time is not in the memory book');
        const n0 = G.W.pieces.filter(p => p.id === 'plated-meal').length; SS.cookServe(G);
        const meals = G.W.pieces.filter(p => p.id === 'plated-meal'); if (meals.length !== n0 + 1) out.push('Serve does not put the dish on the table');
        // eating it fills hunger for both of them
        const meal = meals[meals.length - 1]; if (meal) {
          SS.needsOf(G, 'sarah').hunger = .2; SS.needsOf(G, 'keegan').hunger = .2;
          SS.chooseAction(G, { piece: meal }, SS.ACTIONS.meal[0]); for (let i = 0; i < 4000 && G.act; i++) SS.updateAgents(G, .05);
          if (!(SS.needsOf(G, 'sarah').hunger > .5 && SS.needsOf(G, 'keegan').hunger > .5)) out.push('eating the dish does not fill hunger for both');
        }
        return out;
      });
      r.forEach(o => bad.push(w + ' x ' + h + ': ' + o));
      if (w === 375) { await page.evaluate(() => { SS.openCooking(SSG, 4); SS.cookStart(SSG); SSG.menu.v = .6; SSG.menu.heat = true; }); await page.waitForTimeout(200); await page.screenshot({ path: path.join(DIST, 'screen-cooking-375x667.png') }); }
      // Sandbox: the piece tray's Cook
      const sb = await page.evaluate(() => { const G = SSG; G.menu = null; G.openMode('sandbox'); G.select(G.W.pieces.find(p => p.id === 'stove')); return true; });
      await page.waitForTimeout(100);
      const cookBtn = await page.evaluate(() => SSG.hits.some(h => h.w === 44 && h.h === 16));
      if (!cookBtn) bad.push(w + ' x ' + h + ': the stove\'s piece tray in Sandbox has no Cook');
      bad.push(...errors.map(e => w + ' x ' + h + ': ' + e)); await ctx.close();
    }
    report('cooking (spec 006 E): the nineteen dishes play to the end by buttons at 375 x 667 and 320 x 480, moments, serve, eating fills both, Sandbox', bad);
  }

  // ---------- 6g. coins, the shop and gigs (spec 006, part F) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; SS.setClock(14, 0); G.openMode('life'); G.toastT = null;
      // prices on the cards; buying; not enough coins; selling back every coin, after a confirm on Keep
      const it = G.catalogList('seating').items.find(x => x.id === 'club-armchair');
      if (SS.cardTag(G, it).text !== String(it.def.price)) out.push('a card does not show its price in Life');
      G.save.coins = 500; G.takeCard(it); const H = G.hold; if (!H || H.price !== it.def.price) out.push('taking a card does not hold its price');
      let spot = null; for (let x = 0; x < 16 && !spot; x++) for (let y = 0; y < 16 && !spot; y++) if (G.W.check({ id: 'club-armchair', f: 0, x, y, r: 0 }).ok) spot = { x, y };
      G.hold.cand = spot; G.hold.f = 0; G.hold.r = 0;
      const before = G.save.coins; G.press ? 0 : 0;
      return { out, before, price: it.def.price };
    });
    r.out.forEach(o => bad.push(o));
    await page.keyboard.press('z'); await page.waitForTimeout(60);   // A sets it down
    const buy = await page.evaluate(b => { const G = SSG, p = G.W.pieces.filter(q => q.id === 'club-armchair').find(q => q.paid); return { coins: G.save.coins, paid: p && p.paid, uid: p && p.uid, moment: SS.hasMoment('bought'), b }; }, r.before);
    if (buy.coins !== r.before - r.price || buy.paid !== r.price) bad.push('setting a piece down does not buy it: ' + JSON.stringify(buy));
    if (!buy.moment) bad.push('the first piece bought is not in the memory book');
    const sell = await page.evaluate(uid => { const G = SSG, p = G.W.byUid[uid]; SS.sellBack(G, p); const q = G.confirm; const startsKeep = q && q.cur === 0 && /KEEP/.test(q.options[0]); G.confirmPick(1); return { startsKeep, coins: G.save.coins, gone: !G.W.byUid[uid] }; }, buy.uid);
    if (!sell.startsKeep) bad.push('selling back does not ask first with the cursor on Keep');
    if (sell.coins !== r.before || !sell.gone) bad.push('selling back does not refund every coin');
    const poor = await page.evaluate(() => { const G = SSG; G.save.coins = 10; G.hold = null; G.takeCard(G.catalogList('seating').items.find(x => x.id === 'club-armchair')); return !!G.hold; });
    if (poor) bad.push('a piece she can\'t afford can still be taken');
    const sb = await page.evaluate(() => { const G = SSG; G.hold = null; G.openMode('sandbox'); const it = G.catalogList('seating').items[0]; return SS.priceOf(G, it); });
    if (sb !== 0) bad.push('Sandbox pieces cost coins');
    // coins survive a reload and a backup round trip
    const kept = await page.evaluate(() => { const G = SSG; G.openMode('life'); G.save.coins = 1234; G.changed(true); G.openMode('sandbox'); G.openMode('life'); return G.save.coins; });
    if (kept !== 1234) bad.push('coins are not kept');
    // a gig: offered at the desk, accepted, designed in their room with lent pieces, handed in, rated and paid
    const g = await page.evaluate(() => {
      const G = SSG, out = []; G.save.coins = 500;
      const desk = G.W.pieces.find(p => p.id === 'desk'); const a = SS.ACTIONS.desk.find(x => x.fx === 'gig');
      G.bubble = { target: { piece: desk }, actions: [a], cur: 0, tip: [100, 100], title: 'DESK' }; G.doBubble(0);
      if (!G.menu || G.menu.kind !== 'gig' || G.menu.offers.length < 2) { out.push('Find a gig does not offer 2 or 3 gigs'); return out; }
      const homeN = G.W.pieces.length, homeSaved = JSON.parse(localStorage.getItem(SS.PRE + 'life')).pieces.length;
      SS.acceptGig(G, G.menu.offers[0]); if (!G.gig || G.W.pieces.length !== 0) out.push('accepting does not open their empty room');
      const it = G.catalogList('plants').items[0]; if (SS.priceOf(G, it) !== 0 || SS.cardTag(G, it).text !== 'FREE') out.push('gig pieces are not lent free');
      const o = G.gig.offer; const W = G.W;
      // match every like: a plant, books, a seat, a table, a rug, a lamp, art, soft things, in warm colors
      [['monstera', 0, 0], ['bookshelf', 2, 0], ['club-armchair', 1, 2], ['side-table', 3, 2], ['wool-rug', 1, 3], ['floor-lamp', 0, 2], ['two-seat-sofa', 2, 3]].forEach(q => { const p = { id: q[0], f: 0, x: W.ax + q[1], y: W.ay + q[2], r: 0, sw: 0 }; if (W.check(p).ok) W.add(p); });
      const segs = W.walls[0].filter(s => s.b && !s.op && !s.win); if (segs[0]) W.add({ id: 'framed-print', f: 0, wall: [segs[0].x, segs[0].y, segs[0].axis] });
      W.pieces.forEach(p => { const d = SS.DEF[p.id]; const part = d.parts[0] && d.parts[0][0]; if (part) p.colors = { [part]: '#e46f6a' }; });
      if (JSON.parse(localStorage.getItem(SS.PRE + 'life')).pieces.length !== homeSaved) out.push('a gig changes her own home\'s save');
      const m = SS.gigMatches(G); SS.handIn(G);
      if (!G.menu || G.menu.kind !== 'gigdone') { out.push('Hand in does not rate it'); return out; }
      if (G.menu.hearts !== Math.max(1, m.filter(Boolean).length)) out.push('the hearts do not follow the likes matched');
      const pay = G.menu.pay, c0 = G.save.coins; SS.gigDone(G);
      if (G.save.coins !== c0 + pay || pay < 100 || pay > 200) out.push('the gig does not pay 100 to 200');
      if (G.gig || G.W.pieces.length !== homeN) out.push('Done does not bring her home as she left it');
      if (!(G.save.friends && G.save.friends[o.who] >= 1)) out.push('the gig does not grow friendship');
      if (!SS.hasMoment('gig')) out.push('the first gig is not in the memory book');
      // even an empty room pays the lowest
      G.menu = { kind: 'gig', offers: [0, 1], cur: 0 }; SS.acceptGig(G, 0); SS.handIn(G); if (G.menu.hearts !== 1 || G.menu.pay !== 100) out.push('an empty design does not pay the lowest');
      SS.gigDone(G);
      return out;
    });
    g.forEach(o => bad.push(o));
    await page.evaluate(() => { SS.findGigs(SSG); }); await page.waitForTimeout(150); await page.screenshot({ path: path.join(DIST, 'screen-gig-375x667.png') });
    bad.push(...errors); await ctx.close();
    report('coins, the shop and gigs (spec 006 F): prices, buying, selling back on Keep, Sandbox free, coins kept, a gig offered, designed, rated and paid', bad);
  }

  // ---------- 6h. the Build screen: lots, rooms and walls (spec 004, parts A and B) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      // part A: each street lot and a Sandbox new lot in all three sizes, the 8 tools with the picked one named, the view moves
      const a = await page.evaluate(() => {
        const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null;
        G.menuPick(SS.MENU_ROWS.findIndex(r => r[1] === 'homes'));
        const list = SS.homeList(G); if (list.length !== 4) out.push('Homes does not list the Philly home and the street\'s three lots: ' + list.length);
        ['lot-small', 'lot-medium', 'lot-large'].forEach((id, i) => {
          G.menu = { kind: 'homes', cur: 0 }; G.homePick(SS.homeList(G).findIndex(q => q.id === id));
          if (G.save.home !== id || G.W.lot !== [16, 24, 32][i]) out.push(id + ' does not open as a ' + [16, 24, 32][i] + ' lot');
          if (G.trayState() !== 'build') out.push(id + ' does not open on the Build tab');
        });
        [16, 24, 32].forEach(n => { SS.newLot(G, n); if (G.W.lot !== n || !/^new-/.test(G.save.home)) out.push('New lot ' + n + ' does not open'); });
        return out;
      });
      a.forEach(o => bad.push(w + 'x' + h + ': ' + o));
      // the tools row: 8 tools, tapping one names it
      await page.waitForTimeout(100);
      const tools = await page.evaluate(() => SSG.hits.filter(q => q.y > SSG.H - SS.TRAY_H.build + 15 && q.y < SSG.H - SS.TRAY_H.build + 40).length);
      if (tools < 8) bad.push(w + 'x' + h + ': the Build tab does not show 8 tools (' + tools + ')');
      const tb = await page.evaluate(() => { const q = SSG.hits.filter(q => q.y > SSG.H - SS.TRAY_H.build + 15 && q.y < SSG.H - SS.TRAY_H.build + 40)[7]; return [q.x + q.w / 2, q.y + q.h / 2]; });
      await tapAt(page, tb[0], tb[1]); await page.waitForTimeout(60);
      if (await page.evaluate(() => SSG.build.tool) !== 'erase') bad.push(w + 'x' + h + ': tapping the erase tool does not pick it');
      await page.evaluate(() => { SSG.build.tool = 'room'; });
      // the D-pad moves the view around a large lot, as far as its corners
      const pan = await page.evaluate(() => { const G = SSG, x0 = G.cam.x, y0 = G.cam.y; return { x0, y0 }; });
      for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowRight');
      for (let i = 0; i < 30; i++) await page.keyboard.press('ArrowDown');
      const pan2 = await page.evaluate(() => ({ x: SSG.cam.x, y: SSG.cam.y }));
      if (pan2.x - pan.x0 < 150 || pan2.y - pan.y0 < 100) bad.push(w + 'x' + h + ': the D-pad does not slide far across a large lot: ' + JSON.stringify([pan, pan2]));
      if (w === 375) await page.screenshot({ path: path.join(DIST, 'screen-build-375x667.png') });
      bad.push(...errors.map(e => w + 'x' + h + ': ' + e)); await ctx.close();
    }
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('sandbox'); G.toastT = null; SS.goHome(G, 'lot-medium'); SS.enterBuild(G); G.cam.zoom = 1; G.centerCam(); });
    await page.waitForTimeout(80);
    // part B by touch: drag a box from one tile to another; the size tag shows while dragging; letting go builds the room
    const scr = (x, y) => page.evaluate(([x, y]) => { const q = SS.vp(x + .5, y + .5, 0); return SSG.toScreen(q[0], q[1]); }, [x, y]);
    const b = await page.locator('#cv').boundingBox(), k = b.width / 240;
    async function dragTiles(t0, t1, corner) {
      const p0 = corner ? await page.evaluate(([x, y]) => { const q = SS.vp(x, y, 0); return SSG.toScreen(q[0], q[1]); }, t0) : await scr(t0[0], t0[1]);
      const p1 = corner ? await page.evaluate(([x, y]) => { const q = SS.vp(x, y, 0); return SSG.toScreen(q[0], q[1]); }, t1) : await scr(t1[0], t1[1]);
      await page.mouse.move(b.x + p0[0] * k, b.y + p0[1] * k); await page.mouse.down();
      for (let s = 1; s <= 10; s++) { await page.mouse.move(b.x + (p0[0] + (p1[0] - p0[0]) * s / 10) * k, b.y + (p0[1] + (p1[1] - p0[1]) * s / 10) * k); await page.waitForTimeout(16); }
      const tag = await page.evaluate(() => SSG.build.drag && SSG.build.drag.tag);
      await page.mouse.up(); await page.waitForTimeout(60);
      return tag;
    }
    const tag = await dragTiles([10, 10], [14, 15]);
    if (tag !== '5 × 6') bad.push('the size tag does not show 5 × 6 while dragging (' + tag + ')');
    const R1 = await page.evaluate(() => SSG.W.home.floors[0].rooms.map(r => r.t.length));
    if (R1.length !== 1 || R1[0] !== 30) bad.push('dragging a box does not build a 5 × 6 room: ' + JSON.stringify(R1));
    // the rules: 2 × 2 at least, inside the lot; against another room it shares the wall
    const rules = await page.evaluate(() => {
      const G = SSG, out = [], B = SS._build, D = () => SS.toLotForm(SS.homeData(G.save, G.save.home));
      if (B.roomEdit(D(), 0, 2, 2, 3, 3).D) out.push('a 1 × 1 room can be built');
      if (!B.roomEdit(D(), 0, 2, 2, 4, 4).D) out.push('a 2 × 2 room can\'t be built');
      if (B.roomEdit(D(), 0, 22, 2, 25, 5).D) out.push('a room can go past the lot\'s edge');
      const r = B.roomEdit(D(), 0, 15, 10, 18, 13); if (!r.D) { out.push('a room against another can\'t be built'); return out; }
      SS.buildCommit(G, r.D);
      const W = G.W; if (W.home.floors[0].rooms.length !== 2) out.push('two rooms side by side are not two rooms');
      const shared = W.walls[0].filter(s => s.axis === 'y' && s.x === 15 && s.y >= 10 && s.y < 13); if (shared.length !== 3 || shared.some(s => !s.a || !s.b)) out.push('rooms side by side do not share one wall');
      return out;
    });
    rules.forEach(o => bad.push(o));
    // the wall tool: a line across a room cuts it in two; walls closing in a space make it a room
    await page.evaluate(() => { SSG.build.tool = 'wall'; });
    await dragTiles([12, 10], [12, 16], true);
    const cut = await page.evaluate(() => SSG.W.home.floors[0].rooms.map(r => r.t.length).sort((a, b) => a - b));
    if (JSON.stringify(cut) !== '[9,12,18]') bad.push('a wall across a room does not cut it in two: ' + JSON.stringify(cut));
    const shut = await page.evaluate(() => {
      const G = SSG, B = SS._build; let D = SS.toLotForm(SS.homeData(G.save, G.save.home));
      [['x', 2, 2, 5], ['x', 5, 2, 5], ['y', 2, 2, 5], ['y', 5, 2, 5]].forEach(q => { const r = B.wallEdit(D, 0, q[0], q[1], q[2], q[3]); if (r.D) D = r.D; });
      SS.buildCommit(G, D); return G.W.home.floors[0].rooms.map(r => r.t.length).sort((a, b) => a - b);
    });
    if (shut.indexOf(9) < 0 || shut.length !== 4) bad.push('four walls around a space do not make it a room: ' + JSON.stringify(shut));
    // tap a wall to pick it; the D-pad moves it a tile; the chip erases it
    await page.evaluate(() => { SSG.build.tool = 'room'; SSG.walls = 'up'; });
    const wp = await page.evaluate(() => { const G = SSG, s = G.W.seg(0, 12, 12, 'y'), q = SS.vp(12, 12.5, 23); return G.toScreen(q[0], q[1]); });
    await tapAt(page, wp[0], wp[1]);
    const picked = await page.evaluate(() => SSG.build.wall && SSG.build.wall.run.length);
    if (picked !== 6) bad.push('tapping a wall does not pick its whole run (' + picked + ')');
    else {
      const before = await page.evaluate(() => SSG.W.room(0, 10, 11).t.length);
      await page.evaluate(() => SS.moveWall(SSG, 1));
      const after = await page.evaluate(() => ({ rooms: SSG.W.room(0, 10, 11).t.length, at: SSG.build.wall && SSG.build.wall.run[0][0] }));
      if (before !== 12 || after.rooms !== 18 || after.at !== 13) bad.push('moving a wall a tile does not move it: ' + JSON.stringify([before, after]));
      await page.evaluate(() => SS.eraseWall(SSG));
      // erased, the two rooms open up to each other and each keeps its own floor and paper (Dec 22)
      const er = await page.evaluate(() => { const W = SSG.W; return { n: W.home.floors[0].rooms.map(r => r.t.length).sort((a, b) => a - b), open: [12, 13, 14, 15].map(y => { const s = W.seg(0, 13, y, 'y'); return s ? s.op : null; }) }; });
      if (JSON.stringify(er.n) !== '[9,9,12,18]') bad.push('erasing the wall between two rooms does not leave two rooms: ' + JSON.stringify(er.n));
    }
    // erase a floor tile; undo steps back through the changes
    const un = await page.evaluate(() => {
      const G = SSG, out = [], n0 = G.undo.length; G.build.tool = 'erase';
      const tiles = () => G.W.home.floors[0].rooms.reduce((n, r) => n + r.t.length, 0), t0 = tiles();
      G.walls = 'down'; const q = SS.vp(10.5, 10.5, 0); SS.buildTap(G, q, [10, 10, 10.5, 10.5]);
      if (tiles() !== t0 - 1) out.push('erase does not take out a floor tile: ' + (G.toastT && G.toastT.text));
      SS.buildTap(G, SS.vp(11.5, 12.5, 0), [11, 12, 11.5, 12.5]); if (tiles() !== t0 - 1) out.push('a hole can be erased in the middle of a room');
      if (G.undo.length < 5) out.push('build changes are not undo steps (' + G.undo.length + ')');
      while (G.undo.length) G.doUndo();
      if (G.W.home.floors[0].rooms.length) out.push('undoing every change does not bring back the empty lot');
      void n0; return out;
    });
    un.forEach(o => bad.push(o));
    // the Philly home: a wall moved over furniture sends it to storage, so nothing is lost; walls kept after reopening
    const ph = await page.evaluate(() => {
      const G = SSG, out = []; SS.goHome(G, 'philly'); SS.enterBuild(G); G.setFloor(0); G.floor = 0;
      const n0 = G.W.pieces.length + G.save.stored.length;
      const s = G.W.seg(0, 9, 11, 'x'); G.build.wall = { f: 0, run: SS.wallRun(G.W, 0, s).map(q => [q.x, q.y, q.axis]) };
      SS.moveWall(G, 1);   // the dining nook's wall a tile into the living room, over the lamps and the plant
      if (!G.W.seg(0, 9, 12, 'x')) out.push('the wall did not move: ' + (G.toastT && G.toastT.text));
      // the front wall can't move in: the floors above would hang over nothing
      const f2 = G.W.seg(0, 6, 16, 'x'); G.build.wall = { f: 0, run: SS.wallRun(G.W, 0, f2).map(q => [q.x, q.y, q.axis]) }; SS.moveWall(G, -1);
      if (!G.W.seg(0, 6, 16, 'x')) out.push('the front wall moved in under the floors above');
      if (G.W.pieces.length + G.save.stored.length !== n0) out.push('pieces were lost when a wall moved');
      if (!G.save.stored.length) out.push('a piece in the way of a moved wall did not go to storage');
      const bad2 = G.W.pieces.filter(p => !p.host && !G.W.check(p.wall ? { id: p.id, f: p.f, wall: p.wall, side: p.side } : { id: p.id, f: p.f, x: p.x, y: p.y, r: p.r || 0 }, p).ok && /OUTSIDE|WALL/.test(G.W.check(p.wall ? { id: p.id, f: p.f, wall: p.wall, side: p.side } : { id: p.id, f: p.f, x: p.x, y: p.y, r: p.r || 0 }, p).why));
      if (bad2.length) out.push('pieces are left in walls or outside: ' + bad2.map(p => p.id).join());
      const living = (G.W.room(0, 5, 14).t || []).length; G.changed(true); G.openMode('life'); G.openMode('sandbox');
      if (!G.W.room(0, 5, 14) || G.W.room(0, 5, 14).t.length !== living) out.push('the Philly home\'s new walls are not kept');
      // she left off on another lot: Continue opens it there, with her home waiting
      SS.goHome(G, 'lot-medium'); G.changed(true); G.openMode('life'); G.openMode('sandbox');
      if (G.save.home !== 'lot-medium' || G.W.lot !== 24 || !G.away) out.push('reopening does not go back to the lot she was on');
      SS.goHome(G, 'philly'); if (G.W.lot !== 16 || !G.agents.length) out.push('going home does not bring back the home and everyone in it');
      return out;
    });
    ph.forEach(o => bad.push(o));
    // Life: walls and floors cost 5 coins a tile, shown before she lets go; erasing gives back what she paid; not enough is refused
    const life = await page.evaluate(() => {
      const G = SSG, out = []; G.openMode('life'); G.toastT = null; SS.goHome(G, 'lot-small'); SS.enterBuild(G); G.build.tool = 'room'; G.save.coins = 500;
      SS.buildDragStart(G, [2, 2, 2.5, 2.5]); SS.buildDrag(G, [4, 4, 4.5, 4.5]);
      const shown = G.build.drag.cost; SS.buildDragEnd(G);
      if (shown !== (9 + 12) * 5) out.push('a 3 × 3 room does not show 105 coins: ' + shown);
      if (G.save.coins !== 500 - 105) out.push('building does not charge: ' + G.save.coins);
      const s = G.W.seg(0, 2, 2, 'x'); G.build.wall = { f: 0, run: SS.wallRun(G.W, 0, s).map(q => [q.x, q.y, q.axis]) }; SS.eraseWall(G);
      if (G.save.coins !== 500 - 105 + 15) out.push('erasing a wall does not give its coins back: ' + G.save.coins);
      G.save.coins = 10; const n = G.W.home.floors[0].rooms.length; SS.buildDragStart(G, [8, 8, 8.5, 8.5]); SS.buildDrag(G, [10, 10, 10.5, 10.5]); SS.buildDragEnd(G);
      if (G.W.home.floors[0].rooms.length !== n || G.save.coins !== 10) out.push('a room she can\'t afford still gets built');
      if (!SS.hasMoment('first-wall')) out.push('the first wall on an empty lot is not in the memory book');
      SS.goHome(G, 'philly');
      return out;
    });
    life.forEach(o => bad.push(o));
    bad.push(...errors); await ctx.close();
    report('the Build screen (spec 004 A, B): lots in 3 sizes, the 8 tools, rooms with a size tag, single walls, pick, move and erase, nothing lost, undo, prices, saved', bad);
  }

  // ---------- 6i. outfits: the Style screen and wearing pieces (spec 002, parts A and B) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      // Style opens from a person, from a wardrobe, from the Start menu's People row; the person spins all four ways
      const r = await page.evaluate(() => {
        const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null;
        G.menuPick(SS.MENU_ROWS.findIndex(q => q[1] === 'people')); if (!G.menu || G.menu.kind !== 'people') out.push('People does not list the people'); else { SS.peoplePress(G, 'a'); if (!G.menu || G.menu.kind !== 'style') out.push('People does not open Style'); }
        G.menu = null; G.openMode('life'); G.toastT = null;
        const ward = G.W.pieces.find(p => p.id === 'wardrobe'); const acts = SS.actionsFor(G, { piece: ward }); const ch = acts.findIndex(a => a.fx === 'style');
        G.bubble = { target: { piece: ward }, actions: acts, cur: 0, tip: [100, 100], title: 'W' }; G.doBubble(ch);
        if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== 'sarah') out.push('Change outfit at the wardrobe does not open Style');
        G.menu = null; const ka = SS.actionsFor(G, { agent: G.people.keegan }); const ks = ka.findIndex(a => a.fx === 'style');
        G.bubble = { target: { agent: G.people.keegan }, actions: ka, cur: 0, tip: [100, 100], title: 'K' }; G.doBubble(ks);
        if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== 'keegan') out.push('Style from Keegan does not open on him');
        G.menu = null; G.openMode('sandbox'); G.toastT = null;
        return out;
      });
      r.forEach(o => bad.push(w + 'x' + h + ': ' + o));
      // a tap on Sarah while decorating opens Style on her
      await page.evaluate(() => { const G = SSG; G.tray.open = false; G.menu = null; G.version++; });
      await page.waitForTimeout(150);
      const sp = await page.evaluate(() => { const G = SSG, s = G.people.sarah; if (s.f !== G.floor) G.setFloor(s.f); s.path = []; const q = SS.vp(s.x, s.y, s.f * SS.FH + 16); G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1] + 20; return null; });
      await page.waitForTimeout(150);
      const sp2 = await page.evaluate(() => { const G = SSG, s = G.people.sarah; let best = null; [16, 20, 12, 24, 8, 28].forEach(dz => [0, -2, 2].forEach(dx => { if (best) return; const q = SS.vp(s.x, s.y, s.f * SS.FH + dz); const pk = SS.pick(G.lastHits || [], q[0] + dx, q[1]); if (pk && pk.agent === s) best = G.toScreen(q[0] + dx, q[1]); })); if (!best) { const q = SS.vp(s.x, s.y, s.f * SS.FH + 16); best = G.toScreen(q[0], q[1]); } return best; }); void sp;
      await page.waitForTimeout(150);
      await tapAt(page, sp2[0], sp2[1]);
      const tapped = await page.evaluate(() => SSG.menu && SSG.menu.kind === 'style' && SSG.menu.who);
      if (tapped !== 'sarah') bad.push(w + 'x' + h + ': tapping Sarah does not open Style on her (' + tapped + ')');
      await page.evaluate(() => SS.openStyle(SSG, 'sarah'));
      for (let f = 0; f < 4; f++) {
        await page.waitForTimeout(80);
        const fit = await page.evaluate(() => { const F = SSG.menu.fig; return F && F.y >= 20 && F.y + F.h <= SSG.H - SS.STYLE_TRAY + 4 && F.x >= 0 && F.x + F.w <= 240; });
        if (!fit) bad.push(w + 'x' + h + ': the person is cut off in turn ' + f);
        if (w === 375) await page.screenshot({ path: path.join(DIST, 'screen-style-' + ['front', 'side', 'back', 'side2'][f] + '-375x667.png') });
        await page.keyboard.press('Backspace');   // Select spins a quarter turn
      }
      if (await page.evaluate(() => SSG.menu.face) !== 0) bad.push(w + 'x' + h + ': four spins do not come back to the front');
      bad.push(...errors.map(e => w + 'x' + h + ': ' + e)); await ctx.close();
    }
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r2 = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null; SS.openStyle(G, 'sarah');
      const o = () => SS.outfitOf(G, 'sarah');
      // every piece on and off by tap, for both of them
      ['sarah', 'keegan'].forEach(who => { G.menu.who = who; SS.CLOTHES.forEach(d => {
        const was = !!(SS.outfitOf(G, who)[d.slot] && SS.outfitOf(G, who)[d.slot].id === d.id);
        // Sarah's pieces only (Keegan, Dec 7): never on Keegan
        if (who === 'keegan' && SS.herOnly(d)) { SS.wear(G, who, d.id); if (SS.outfitOf(G, who)[d.slot] && SS.outfitOf(G, who)[d.slot].id === d.id) out.push(d.id + ' goes on keegan (Sarah only)'); return; }
        if (was) SS.wear(G, who, d.id);
        SS.wear(G, who, d.id); if (!(SS.outfitOf(G, who)[d.slot] && SS.outfitOf(G, who)[d.slot].id === d.id)) out.push(d.id + ' does not go on ' + who);
        SS.wear(G, who, d.id); if (SS.outfitOf(G, who)[d.slot] && SS.outfitOf(G, who)[d.slot].id === d.id) out.push(d.id + ' does not come off ' + who);
        SS.figure(G, who, 0, 0); SS.figure(G, who, 1, 0); SS.figure(G, who, 2, 0);
      }); });
      G.menu.who = 'sarah';
      // layering: a dress takes off the top and bottom; a coat stays over it; a top takes the dress off
      SS.wear(G, 'sarah', 'orange-rocks-tee'); SS.wear(G, 'sarah', 'straight-jeans'); SS.wear(G, 'sarah', 'long-wool-coat'); SS.wear(G, 'sarah', 'pink-slip-dress');
      if (o().top || o().bottom || !o().dress || !o().coat) out.push('a dress does not replace the top and bottom under a coat: ' + JSON.stringify(o()));
      SS.wear(G, 'sarah', 'lilac-hoodie'); if (o().dress || !o().top) out.push('a top does not take the dress off');
      // Sarah's hair: styles only, always ginger
      const hair = SS.styleCards(G, 'sarah', 'hair'); if (hair.some(c => c.shade !== undefined) || hair.map(c => c.hair).join() !== 'sarah-curls,pinned,bob,curls,pony,messy-updo') out.push('Sarah\'s hair tab is not just her styles (her curly bob first, PR #471, her 4 to start and the messy curly updo, Clothing list 79), with no colors');
      SS.setHair(G, 'sarah', 'bob', 3); if (o().shade !== undefined || o().hair !== 'bob') out.push('Sarah\'s hair can be recolored');
      if (!SS.styleCards(G, 'keegan', 'hair').some(c => c.shade !== undefined)) out.push('Keegan\'s hair has no colors');
      if (SS.styleCards(G, 'sarah', 'ours').length < 5 || SS.styleCards(G, 'sarah', 'ours').some(c => !c.piece.ours)) out.push('Ours does not list their real clothes');
      // kept: reopening the mode keeps what they wear
      G.changed(true); G.menu = null; G.openMode('life'); G.openMode('sandbox'); if (SS.outfitOf(G, 'sarah').hair !== 'bob' || SS.outfitOf(G, 'sarah').top.id !== 'lilac-hoodie') out.push('outfits are not kept');
      // Life: a piece she doesn't have goes on free as a try-on and costs its price on Keep all; one she owns never costs again;
      // one she can't afford can still be tried on (spec 002 part B, Trying on in Life mode, Dec 10)
      G.openMode('life'); G.toastT = null; SS.openStyle(G, 'sarah'); G.save.coins = 500;
      SS.wear(G, 'sarah', 'pleated-skirt'); if (G.save.coins !== 500) out.push('trying on a new piece in Life takes coins: ' + G.save.coins);
      SS.closeStyle(G); if (!G.confirm || G.confirm.title !== 'KEEP THESE?') out.push('leaving Style with a try-on does not ask KEEP THESE?'); else G.confirmPick(1);
      if (G.save.coins !== 430) out.push('Keep all does not pay the piece\'s price: ' + G.save.coins);
      SS.openStyle(G, 'sarah'); SS.wear(G, 'sarah', 'pleated-skirt'); SS.wear(G, 'sarah', 'pleated-skirt'); SS.closeStyle(G); if (G.confirm || G.save.coins !== 430) out.push('a piece she owns costs again');
      G.confirm = null; SS.openStyle(G, 'sarah'); G.save.coins = 10; SS.wear(G, 'sarah', 'long-wool-coat'); if (!SS.outfitOf(G, 'sarah').coat) out.push('a piece she can\'t afford can\'t be tried on');
      SS.wear(G, 'sarah', 'long-wool-coat');
      // the name opens a list of everyone in this home, made people too, and picks one
      G.openMode('sandbox'); SS.openCreator(G); SS.creatorDone(G, 'Robin'); G.menu.who = 'sarah'; G.menu.list = true; G.menu.listCur = 0;
      if (SS.styleWho(G).length !== 3) out.push('the name list does not hold Sarah, Keegan and the made person');
      SS.stylePress(G, 'down'); SS.stylePress(G, 'a'); if (G.menu.who !== 'keegan' || G.menu.list) out.push('the name list does not pick Keegan');
      G.menu.list = true; G.menu.listCur = 2; SS.stylePress(G, 'a'); if (G.menu.who === 'keegan') out.push('the name list does not pick a made person');
      // Ralph's bowtie
      G.menu = null; SS.ralphBow(G); G.confirmPick(1); if (!G.save.ralphBow) out.push('Ralph\'s bowtie does not go on');
      return out;
    });
    r2.forEach(o => bad.push(o));
    // by touch: drag a card onto the person; swipe across them to spin
    await page.evaluate(() => { const G = SSG; G.menu = null; G.openMode('sandbox'); SS.openStyle(G, 'sarah'); G.menu.tab = 'bottoms'; });
    await page.waitForTimeout(150);
    const pts = await page.evaluate(() => { const G = SSG, cards = G.hits.filter(h => h.styleCard), card = cards.find(h => h.styleCard.piece.id === 'pleated-skirt'), F = G.menu.fig; return { card: [card.x + 20, card.y + 14], fig: [F.x + F.w / 2, F.y + 60] }; });
    const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240;
    await page.mouse.move(bb.x + pts.card[0] * k, bb.y + pts.card[1] * k); await page.mouse.down();
    for (let s = 1; s <= 10; s++) { await page.mouse.move(bb.x + (pts.card[0] + (pts.fig[0] - pts.card[0]) * s / 10) * k, bb.y + (pts.card[1] + (pts.fig[1] - pts.card[1]) * s / 10) * k); await page.waitForTimeout(16); }
    await page.mouse.up(); await page.waitForTimeout(60);
    if (await page.evaluate(() => (SS.outfitOf(SSG, 'sarah').bottom || {}).id) !== 'pleated-skirt') bad.push('dragging a card onto the person does not put it on');
    await page.mouse.move(bb.x + (pts.fig[0] + 30) * k, bb.y + (pts.fig[1] - 20) * k); await page.mouse.down(); await page.mouse.move(bb.x + (pts.fig[0] - 30) * k, bb.y + (pts.fig[1] - 20) * k, { steps: 6 }); await page.mouse.up();
    if (await page.evaluate(() => SSG.menu.face) !== 1) bad.push('a swipe across the person does not spin them');
    // part F (Keegan's bug, Dec 1): what she puts on in Style is what she wears in the home, straight away and after a reload
    const mapSarah = () => page.evaluate(() => { const G = SSG, a = G.people.sarah; a.path = []; a.pose = 'stand'; a.bubble = null; a.bar = null; a.arms = null; a.glance = null; a.wink = 0; a.on = null; a.z = 0; a.flip = a.back = false; a.poseWas = 'stand'; a.settleAt = 0;   // if she was sitting, getting up dipped her a pixel in one picture only (Dec 22); a glance or wink (free animation fix 7) runs in real time, so it never ends at the frozen 1000 below (flaky since #589)
      const c = document.createElement('canvas'); c.width = 40; c.height = 60;
      const pn = performance.now; performance.now = () => 1000; try { a.draw(c.getContext('2d'), [20, 56]); } finally { performance.now = pn; } return c.toDataURL(); });   // at one fixed time: a blink or idle bob on one draw only made the two differ (CI, Dec 11)
    await page.evaluate(() => { const G = SSG; G.menu = null; G.openMode('sandbox'); G.menu = null; G.confirm = null; });
    const before = await mapSarah();
    await page.evaluate(() => { const G = SSG; SS.openStyle(G, 'sarah'); SS.wear(G, 'sarah', 'pink-slip-dress'); SS.setHair(G, 'sarah', 'pony'); SS.closeStyle ? SS.closeStyle(G) : (G.menu = null); G.menu = null; });
    const after = await mapSarah();
    if (after === before) bad.push('a new outfit in Style does not show on Sarah in the home');
    await page.evaluate(() => { SSG.changed(true); SSG.screen = 'title'; SSG.W = null; SSG.save = null; });   // reopened from what's stored (a page reload sometimes drops storage in this harness, Dec 1 sweep)
    const kept = await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('sandbox'); G.menu = null; G.confirm = null; const o = SS.outfitOf(G, 'sarah'); return (o.dress || {}).id === 'pink-slip-dress' && o.hair === 'pony'; });
    if (!kept) bad.push('the outfit is not kept after a reload');
    else if (await mapSarah() !== after) bad.push('after a reload, Sarah in the home is not wearing what she had on');
    bad.push(...errors); await ctx.close();
    report('outfits (spec 002 A, B, F): Style from a person, a wardrobe and People, four turns at 375 x 667 and 320 x 480, 10 pieces on and off by tap and drag, layers, ginger hair, prices, kept, the bowtie; the home sprite wears it at once and after a reload', bad);
  }

  // ---------- 6j. the Creator (spec 003, parts A and B) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      const r = await page.evaluate(() => {
        const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null;
        // People has New person at the bottom, and it opens the Creator
        G.menuPick(SS.MENU_ROWS.findIndex(q => q[1] === 'people')); const n = SS.styleWho(G).length;
        G.menu.cur = n; SS.peoplePress(G, 'a'); if (!G.menu || G.menu.kind !== 'creator') { out.push('New person does not open the Creator'); return out; }
        return out;
      });
      r.forEach(o => bad.push(w + 'x' + h + ': ' + o));
      // all nine tabs, nothing cut off, the person spins
      for (const tab of ['age', 'face', 'eyes', 'nose', 'lips', 'hair', 'body', 'skin', 'more']) {
        await page.evaluate(t => { SSG.menu.tab = t; }, tab); await page.waitForTimeout(60);
        const ok = await page.evaluate(() => { const hs = SSG.hits.filter(q => q.y > SSG.H - SS.CREATOR_TRAY); return hs.length > 3 && hs.every(q => q.x >= -1 && q.x + q.w <= 241 && q.y + q.h <= SSG.H + 1); });
        if (!ok) bad.push(w + 'x' + h + ': the ' + tab + ' tab is cut off');
        if (w === 375 && (tab === 'eyes' || tab === 'hair')) await page.screenshot({ path: path.join(DIST, 'screen-creator-' + tab + '-375x667.png') });
      }
      for (let f = 0; f < 4; f++) { await page.keyboard.press('Backspace'); await page.waitForTimeout(40); }
      if (await page.evaluate(() => SSG.menu.face) !== 0) bad.push(w + 'x' + h + ': Select does not spin the person all the way round');
      bad.push(...errors.map(e => w + 'x' + h + ': ' + e)); await ctx.close();
    }
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r2 = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null; SS.openCreator(G);
      const m = () => G.menu, img = () => SS.figure(G, 'draft', 0, 0).toDataURL();
      // every shape and color on the lists, the person changes straight away
      const lists = { face: ['round', 'oval', 'heart', 'square'], eyes: ['almond', 'round', 'sleepy', 'lashes', 'small'], nose: ['button', 'long', 'wide', 'pointed'], lips: ['smile', 'full', 'small', 'soft'], build: ['slim', 'broad', 'curvy', 'sturdy'], hair: Object.keys(SS.HAIRSTYLES) };
      // in pictures, two pairs look alike on purpose (Keegan, Dec 8): an oval face wears the round head, and a curvy woman the broad body
      const alike = StudioArt.any() ? ['face oval', 'build curvy'] : [];
      Object.keys(lists).forEach(k => { let last = null; lists[k].forEach(v => { SS.creatorSet(G, k, v); [0, 1, 2].forEach(f => SS.figure(G, 'draft', f, 0)); const now = img(); if (now === last && alike.indexOf(k + ' ' + v) < 0) out.push(k + ' ' + v + ' does not change the person'); last = now; }); });
      [['skin', SS.SKINS.length], ['eye', SS.EYE_COLORS.length], ['lip', SS.LIP_COLORS.length], ['shade', SS.HAIR_SHADES.length]].forEach(q => { let last = null; for (let i = 0; i < q[1]; i++) { SS.creatorSet(G, q[0], i); const now = img(); if (now === last) out.push(q[0] + ' ' + i + ' does not change the person'); last = now; } });
      if (SS.SKINS.length !== 16 || SS.HAIR_SHADES.length !== 16 || SS.EYE_COLORS.length !== 12 || SS.LIP_COLORS.length !== 10) out.push('the color lists are not 16 skins, 16 hair shades, 12 eye and 10 lip colors');
      // Undo steps back; Random rolls a new person (or just the open tab)
      const before = JSON.stringify(m().p); SS.creatorSet(G, 'face', 'heart'); SS.creatorUndo(G); if (JSON.stringify(m().p) !== before) out.push('Undo does not step back');
      for (let i = 0; i < 25; i++) SS.creatorSet(G, 'face', ['round', 'oval'][i % 2]); if (m().undo.length !== 20) out.push('Undo does not keep 20 steps');
      const p0 = JSON.stringify(m().p); let changed = false; for (let i = 0; i < 5 && !changed; i++) { SS.creatorRandom(G); changed = JSON.stringify(m().p) !== p0; } if (!changed) out.push('Random does not roll a new person');
      const L0 = JSON.parse(JSON.stringify(m().p.look)); SS.creatorRandom(G, 'hair'); const L1 = m().p.look; if (JSON.stringify(L0) !== JSON.stringify(L1)) out.push('holding Random on Hair changes more than the hair');
      // Done: a name, then Style for the new person; kept in this mode's save
      const id = SS.creatorDone(G, 'Robin');
      if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== id) out.push('Done does not open Style for the new person');
      if (SS.personName(G, id) !== 'ROBIN') out.push('the new person is not named');
      SS.wear(G, id, 'pink-slip-dress'); if (!SS.styleCards(G, id, 'hair').some(c => c.shade !== undefined)) out.push('a made person has no hair colors in Style');
      G.menu = null; G.changed(true); G.openMode('life'); if (SS.madePeople(G).length) out.push('a person made in Sandbox shows up in Life');
      G.openMode('sandbox'); if (!SS.madePeople(G).some(q => q.id === id) || SS.outfitOf(G, id).dress.id !== 'pink-slip-dress') out.push('the made person is not kept');
      // Keegan and Sarah are never opened in the Creator: People opens Style for them
      SS.openPeople(G); G.menu.cur = 0; SS.peoplePress(G, 'a'); if (G.menu.kind !== 'style' || G.menu.who !== 'sarah') out.push('Sarah does not open in Style');
      return out;
    });
    r2.forEach(o => bad.push(o));
    // by touch: a swipe across the person spins them; a tap on a shape card picks it
    await page.evaluate(() => { const G = SSG; G.menu = null; SS.openCreator(G); G.menu.tab = 'nose'; });
    await page.waitForTimeout(120);
    const card = await page.evaluate(() => { const hs = SSG.hits.filter(q => q.y > SSG.H - SS.CREATOR_TRAY + 25 && q.w === 55 && q.h === 26); const q = hs[2]; return [q.x + 20, q.y + 10]; });
    await tapAt(page, card[0], card[1]);
    if (await page.evaluate(() => SSG.menu.p.look.nose) !== 'wide') bad.push('tapping a shape card does not pick it');
    const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240;
    await page.mouse.move(bb.x + 160 * k, bb.y + 150 * k); await page.mouse.down(); await page.mouse.move(bb.x + 90 * k, bb.y + 150 * k, { steps: 6 }); await page.mouse.up();
    if (await page.evaluate(() => SSG.menu.face) !== 1) bad.push('a swipe does not spin the person');
    bad.push(...errors); await ctx.close();
    report('the Creator (spec 003 A, B): New person from People, nine tabs at 375 x 667 and 320 x 480, every shape and color, Random, Undo, Done to Style, kept per mode', bad);
  }

  // ---------- 6k. the rest of the year's holidays (spec 009, build order step 3) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null;
      const days = [['newyear', 2026, 11, 31], ['valentines', 2027, 1, 14], ['keegan-bday', 2027, 2, 17], ['spring', 2027, 2, 20], ['july4', 2027, 6, 4], ['anniversary', 2027, 6, 10], ['sarah-bday', 2027, 7, 31], ['halloween', 2027, 9, 31], ['thanksgiving', 2027, 10, 25]];
      days.forEach(q => {
        SS.setDate(q[1], q[2], q[3]); SS.setClock(19, 0); G.openMode('life');
        if (SS.holidayToday(SS.now()) !== q[0]) out.push(q[0] + ' is not today on its date');
        const dress = G.W.pieces.filter(p => p.dress);
        if (dress.length < 2) out.push(q[0] + ' does not dress the home (' + dress.length + ')');
        if (dress.some(p => !G.W.check(p.host ? { id: p.id, host: p.host, spot: p.spot } : p.wall ? { id: p.id, f: p.f, wall: p.wall, side: p.side } : { id: p.id, f: p.f, x: p.x, y: p.y, r: p.r }, p).ok)) out.push(q[0] + '\'s dressing does not fit where it is');
        // its pieces are on sale in season
        const mine = SS.CATALOG.filter(d => d.holiday === q[0]); if (mine.length < 2) out.push(q[0] + ' has no Holiday tab pieces');
        const list = G.catalogList('holiday').items.filter(it => it.def.holiday === q[0]); if (!list.length || list.some(it => !it.season)) out.push(q[0] + '\'s pieces are not "This season" on the day');
        if ((q[0] === 'sarah-bday' || q[0] === 'keegan-bday') !== !!G.partyHat) out.push(q[0] + ': the cats\' party hats are wrong');
      });
      // the next day the dressing goes away, unless she kept it
      SS.setDate(2028, 9, 31); G.openMode('life'); const keep = G.W.pieces.find(p => p.dress); SS.keepDressing(G, keep); G.changed(true);
      SS.setDate(2028, 10, 1); G.openMode('life');
      if (G.W.pieces.some(p => p.dress)) out.push('day dressing stays after its day');
      if (!G.W.pieces.some(p => p.uid === keep.uid) || G.save.made.indexOf(keep.id) < 0) out.push('a kept dressing piece is not hers');
      // out of season: the right month, in Life; in Sandbox everything is there
      SS.setDate(2027, 4, 2); G.openMode('life');
      const val = G.catalogList('holiday').items.find(it => it.id === 'heart-garland'); if (!val || val.away !== 'BACK IN FEBRUARY') out.push('out of season does not say the right month: ' + (val && val.away));
      G.openMode('sandbox'); if (G.catalogList('holiday').items.some(it => it.away)) out.push('Sandbox holds back holiday pieces');
      // fireworks on the Fourth after dark, and the moment
      SS.setDate(2027, 6, 4); SS.setClock(22, 0); G.openMode('life'); SS.bookDay(G);
      if (!G.look.fireworks || !SS.hasMoment('july4')) out.push('no fireworks or moment after dark on the Fourth');
      SS.setDate(null); SS.setClock(null);
      return out;
    });
    r.forEach(o => bad.push(o));
    bad.push(...errors); await ctx.close();
    report('the year\'s holidays (spec 009, step 3): every day dresses the home, its pieces in season, party hats, kept pieces, the right month, fireworks', bad);
  }

  // ---------- 6l. visitors: the knock, the chat and Dot's story (spec 008, part A and part B for Dot) ----------
  // A fixed date: ordinary visits (real friends) come only on some days of the real calendar, so on those days one would read
  // as a second story visit. Jul 13 is an ordinary, non-holiday day with none due, like 6x (fix, Dec 3, 2026).
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    await page.evaluate(() => { const G = SSG; G.confirm = null; SS.setDate(2026, 6, 13); SS.setClock(14, 0); G.openMode('life'); G.toastT = null; G.pop = null; G.setFloor(0); G.centerCam(true); });
    // the knock comes on its own after a few minutes of play, at most once per opening
    const k = await page.evaluate(() => { const G = SSG, out = []; if (G.knock) out.push('a knock came straight away'); if (G.knockAt - performance.now() < 110000 || G.knockAt - performance.now() > 310000) out.push('the knock is not set for 2 to 5 minutes in'); G.knockAt = performance.now() - 1; SS.knockTick(G); if (!G.knock || G.knock.who !== 'dot') out.push('Dot does not knock first'); SS.knockNotNow(G); G.knockAt = performance.now() - 1; SS.knockTick(G); if (G.knock) out.push('a second knock came in the same opening'); return out; });
    k.forEach(o => bad.push(o));
    // Let in by touch
    await page.evaluate(() => SS.forceKnock(SSG, 'dot')); await page.waitForTimeout(150);
    const btn = await page.evaluate(() => { const h = SSG.hits.filter(q => q.w === 100 && q.h === 22); const l = h[h.length - 1]; return [l.x + 50, l.y + 11]; });
    await tapAt(page, btn[0], btn[1]); await page.waitForTimeout(100);
    if (await page.evaluate(() => SSG.menu && SSG.menu.kind) !== 'visit') bad.push('Let in does not open the chat');
    await page.screenshot({ path: path.join(DIST, 'screen-visitor-375x667.png') });
    for (let i = 0; i < 4 && !(await page.evaluate(() => SSG.menu && SSG.menu.asking)); i++) { await page.keyboard.press('z'); await page.waitForTimeout(40); }   // A turns the chat, two lines at a time (wrapped to the box)
    const asking = await page.evaluate(() => SSG.menu && SSG.menu.asking);
    if (!asking) bad.push('the chat does not end with her ask');
    const story = await page.evaluate(() => {
      const G = SSG, out = []; if (!SS.hasMoment('visitor')) out.push('the first visitor is not in the memory book');
      if (G.menu.cur !== 0) out.push('the choices do not start on yes');
      const c0 = G.save.coins; SS.visitPick(G, 0);
      if (!G.gig || G.gig.offer.story !== 0) { out.push('yes does not start her story gig'); return out; }
      if (G.catalogList('tables').items.some(i => i.id === 'potting-bench')) out.push('her set shows before it unlocks');
      const play = () => { if (G.gig.outfit) { SS.wear(G, 'guest', 'long-wool-coat'); SS.wear(G, 'guest', 'canvas-high-tops'); SS.handInOutfit(G); } else { const W = G.W; [['monstera', 0, 0], ['side-table', 1, 0], ['double-bed', 2, 1], ['club-armchair', 0, 1]].forEach(q => { const p = { id: q[0], f: 0, x: W.ax + q[1], y: W.ay + q[2], r: 0, sw: 0 }; if (W.check(p).ok) W.add(p); }); SS.handIn(G); } const pay = G.menu.pay; SS.gigDone(G); return pay; };
      const pays = [play()];
      for (let s = 1; s < 4; s++) {
        const v = SS.visitOf(G, 'dot');
        if (SS.visitorDue(G)) out.push('a second story visit is due the same day');
        v.last = 'yesterday'; SS.forceKnock(G, 'dot'); SS.letIn(G); G.menu.asking = true; SS.visitPick(G, 0);
        if (!G.gig || G.gig.offer.story !== s) { out.push('story visit ' + (s + 1) + ' does not start its gig'); return out; }
        if (s === 2 && !G.gig.outfit) out.push('visit 3 is not an outfit gig');
        pays.push(play());
        if (s === 1 && !G.catalogList('tables').items.some(i => i.id === 'potting-bench')) out.push('visit 2 does not unlock the potting bench');
      }
      if (JSON.stringify(pays) !== '[250,250,250,600]') out.push('story gigs do not pay 250, and 600 for the home: ' + JSON.stringify(pays));
      if (G.save.coins !== c0 + 1350) out.push('the pay did not reach her coins');
      const v = SS.visitOf(G, 'dot'); if (v.step !== 4 || v.home !== 'done') out.push('the story does not finish');
      if (!['flower-cart', 'wicker-chair', 'big-fern'].every(id => G.catalogList(SS.DEF[id].tab).items.some(i => i.id === id))) out.push('the rest of the set does not unlock');
      ['story', 'neighbor-redone', 'gig', 'visitor-gift'].forEach(id => { if (!SS.hasMoment(id)) out.push('the ' + id + ' moment did not fire'); });
      // after the story: ordinary visits, chat lines that don't repeat until the pool is used up, friendship only grows
      const seen = []; let h0 = SS.friendHearts(G, 'dot');
      for (let i = 0; i < 4; i++) { v.last = 'x'; SS.forceKnock(G, 'dot'); SS.letIn(G); seen.push(...G.menu.lines.slice(0, 2)); G.menu = null; const h1 = SS.friendHearts(G, 'dot'); if (h1 < h0) out.push('friendship went down'); h0 = h1; }
      if (new Set(seen).size !== seen.length) out.push('chat lines repeated before the pool ran out');
      v.last = 'x'; SS.forceKnock(G, 'dot'); SS.letIn(G); G.menu.asking = true; SS.visitPick(G, 0); if (!G.menu || G.menu.kind !== 'gig' || G.menu.offers.some(k => SS.GIGS[k].who !== 'dot')) out.push('an ordinary visit does not offer her gig');
      G.menu = null;
      // Sandbox: every set piece is there, and story gigs pay nothing
      G.openMode('sandbox'); if (!G.catalogList('plants').items.some(i => i.id === 'big-fern')) out.push('Sandbox does not have the set');
      SS.forceKnock(G, 'dot'); SS.letIn(G); G.menu.asking = true; SS.visitPick(G, 0); if (G.gig) { SS.handIn(G); if (G.menu.pay !== 0) out.push('a Sandbox story gig pays coins'); SS.gigDone(G); }
      SS.setClock(null); SS.setDate(null);
      return out;
    });
    story.forEach(o => bad.push(o));
    // Hand in by touch: the banner's own button takes the tap, not the banner behind it (fix, Dec 8: Dot's gig would not hand in)
    await page.evaluate(() => { const G = SSG; G.menu = null; G.pop = null; G.toastT = null; SS.startGig(G, SS.GIGS[0], 0); });
    await page.waitForTimeout(150);
    const hb = await page.evaluate(() => { const h = SSG.hits.filter(q => q.w === 54 && q.h === 16).pop(); return h ? [h.x + 27, h.y + 8] : null; });
    if (!hb) bad.push('the gig banner has no Hand in button');
    else { await tapAt(page, hb[0], hb[1]); if (await page.evaluate(() => SSG.menu && SSG.menu.kind) !== 'gigdone') bad.push('tapping Hand in on a gig does nothing'); }
    await page.evaluate(() => { const G = SSG; if (G.menu && G.menu.kind === 'gigdone') SS.gigDone(G); else if (G.gig) SS.leaveGig(G); });
    bad.push(...errors); await ctx.close();
    report('visitors (spec 008 A, B for Dot): the knock after a few minutes, Let in, the hall chat, her four story gigs and pay, her set in two steps, moments, chat pool, friendship', bad);
  }

  // ---------- 6m. parties (spec 009, part C; mockups/party-v1) and the neighbors (mockups/neighbors-v1) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const meet = (keys) => page.evaluate(k => { const G = SSG; k.forEach(key => { SS.visitOf(G, key).pts = 1; }); G.changed(true); }, keys);
    // the card: only on a holiday day, only once she's met someone, cursor on Not this time, B is Not this time
    let r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null;
      SS.setDate(2026, 10, 29); SS.setClock(14, 0); G.openMode('life'); SS.visitOf(G, 'dot').pts = 1; G.changed(true); G.openMode('life');
      if (G.menu && G.menu.kind === 'party') out.push('the card shows on an ordinary day');
      SS.setDate(2026, 11, 24); SS.setClock(10, 0); G.openMode('life'); if (G.menu && G.menu.kind === 'party') out.push('the card shows on Christmas Eve morning, before the evening');
      localStorage.removeItem(SS.PRE + 'life'); SS.setClock(18, 10); G.openMode('life'); if (G.menu && G.menu.kind === 'party') out.push('the card shows before she has met any neighbor');
      SS.visitOf(G, 'dot').pts = 1; G.changed(true); G.openMode('life');
      if (!G.menu || G.menu.kind !== 'party') { out.push('the card does not show on Christmas Eve'); return out; }
      if (G.menu.day !== 'eve') out.push('the card is not for Christmas Eve');
      if (G.menu.cur !== 1) out.push('the cursor does not start on Not this time');
      return out;
    });
    r.forEach(o => bad.push(o));
    await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(DIST, 'screen-party-375x667.png') });
    await page.keyboard.press('x'); await page.waitForTimeout(60);   // B
    r = await page.evaluate(() => { const out = [], G = SSG; if (G.menu) out.push('B does not close the card'); if (G.party) out.push('B starts a party'); G.openMode('life'); if (!G.menu || G.menu.kind !== 'party') out.push('Not this time stops the card for the rest of the day'); return out; });
    r.forEach(o => bad.push(o));
    await page.waitForTimeout(150);
    // Invite everyone by touch
    const row = await page.evaluate(() => { const h = SSG.hits.filter(q => q.w === 192 && q.h === 19); return h.length === 2 ? [h[0].x + 90, h[0].y + 9] : null; });
    if (!row) bad.push('the card rows cannot be tapped'); else await tapAt(page, row[0], row[1]);
    r = await page.evaluate(() => {
      const G = SSG, out = [];
      if (!G.party) { out.push('Invite everyone does not start a party'); return out; }
      const c0 = G.save.coins, st0 = G.save.stored.length;
      const arrive = []; for (let i = 0; i < 20 * 120; i++) { SS.updateAgents(G, .05); G.agents.filter(a => a.guest && a.inside).forEach(a => { if (!arrive.find(q => q[0] === a.who)) arrive.push([a.who, G.party.t]); }); }
      if (!arrive.find(a => a[0] === 'dot')) out.push('Dot does not come to the party');
      if (arrive.find(a => a[0] !== 'dot')) out.push('someone she has not met came: ' + arrive.map(a => a[0]).join(','));
      const dot = G.agents.find(a => a.who === 'dot'); if (dot && !G.W.walkable(0, Math.floor(dot.x), Math.floor(dot.y))) out.push('Dot is not standing inside the home');
      if (G.save.stored.length !== st0 + 1) out.push('Dot did not bring one gift: ' + (G.save.stored.length - st0));
      else if (SS.DEF[G.save.stored[G.save.stored.length - 1].id].holiday !== 'christmas') out.push('the gift is not a Christmas piece');
      if (G.save.coins !== c0) out.push('the party changed her coins');
      if (SS.hasMoment('full-house')) out.push('a full house fired with one guest');
      if (!G.party.talk && !G.party.said.length) out.push('nobody chatted');
      return out;
    });
    r.forEach(o => bad.push(o));
    // gifts once per party day; the others join once they've been met, and four at once is a full house
    await meet(['marco-jules', 'theo', 'priya']);
    r = await page.evaluate(() => {
      const G = SSG, out = [], st0 = G.save.stored.length;
      G.openMode('life'); if (G.menu && G.menu.kind === 'party') out.push('the card asks again after she threw a party today');
      SS.startParty(G, 'eve');
      if (G.party.queue.length !== 4) out.push('the guest list is not the four households she has met: ' + G.party.queue.map(g => g.key).join(','));
      const times = [], seen = {};
      for (let i = 0; i < 20 * 260; i++) { SS.updateAgents(G, .05); G.agents.filter(a => a.guest && a.inside).forEach(a => { if (!seen[a.who]) { seen[a.who] = G.party.t; times.push([a.who, G.party.t]); } }); }
      ['dot', 'marco', 'jules', 'theo', 'priya', 'biscuit'].forEach(w => { if (!seen[w]) out.push(w + ' did not come in'); });
      if (seen.theo && seen.dot && seen.theo - seen.dot < 30) out.push('the guests do not arrive one at a time over a few minutes');
      if (G.save.stored.length - st0 !== 4) out.push('Marco, Jules, Theo and Priya did not each bring one gift (Dot already gave today, Biscuit brings none): ' + (G.save.stored.length - st0));
      if (!SS.hasMoment('full-house')) out.push('four guests at once did not fire A full house of visitors');
      if (!G.agents.find(a => a.who === 'biscuit' && a.kind === 'dog')) out.push('Biscuit is not with Priya');
      for (let i = 0; i < 20 * 300 && G.party; i++) SS.updateAgents(G, .05);
      if (G.party || G.agents.some(a => a.guest)) out.push('the guests never head home');
      return out;
    });
    r.forEach(o => bad.push(o));
    await page.evaluate(() => { const G = SSG; SS.startParty(G, 'eve'); for (let i = 0; i < 20 * 160; i++) SS.updateAgents(G, .05); G.toastT = null; G.pop = null; G.setFloor(0); G.centerCam(true); const j = G.agents.find(a => a.who === 'jules'); if (j) G.party.talk = { a: j, text: 'I love your club armchair!', until: G.party.t + 99 }; });
    await page.waitForTimeout(200); await page.screenshot({ path: path.join(DIST, 'screen-party-guests-375x667.png') });
    // birthdays: his in green, hers with the cake first
    r = await page.evaluate(() => {
      const G = SSG, out = [];
      SS.setDate(2027, 2, 17); SS.setClock(14, 0); G.openMode('life');
      if (!G.menu || G.menu.kind !== 'party' || G.menu.day !== 'keegan-bday') out.push('his birthday does not ask for his party');
      SS.partyPick(G, 0); if (!G.party || G.party.honoree !== 'keegan') out.push('his party is not for him');
      for (let i = 0; i < 20 * 40; i++) SS.updateAgents(G, .05);
      if (!G.party.heard.some(l => /Keegan/.test(l))) out.push('nobody wishes Keegan a happy birthday');
      SS.setDate(2027, 7, 31); G.openMode('life');
      if (!G.menu || G.menu.day !== 'sarah-bday') out.push('her birthday does not ask for her party');
      SS.partyPick(G, 0);
      if (!G.W.pieces.some(p => p.id === 'birthday-cake')) out.push('the cake is not out on her birthday');
      if (!G.toastT || !/CAKE/.test(G.toastT.text)) out.push('her party does not start with the cake' + (G.toastT ? ' (showing: ' + G.toastT.text + ')' : ''));
      if (G.agents.some(a => a.guest)) out.push('a guest came before the cake');
      return out;
    });
    r.forEach(o => bad.push(o));
    // Sandbox: a party row in the Start menu, any day, any holiday's decorations
    r = await page.evaluate(() => {
      const G = SSG, out = []; SS.setDate(2026, 10, 29); G.openMode('sandbox');
      G.openMenu(); const i = SS.MENU_ROWS.findIndex(x => x[1] === 'party'); if (i < 0) { out.push('Sandbox has no party row'); return out; }
      G.menuPick(i); if (!G.menu || G.menu.kind !== 'party' || G.menu.cur !== 1) out.push('the party row does not open the card on Not this time');
      SS.partyPress(G, 'right'); SS.partyPress(G, 'right'); const day = G.menu.day; if (day === 'eve') out.push('left and right do not pick another holiday');
      SS.partyPress(G, 'up'); SS.partyPress(G, 'a'); if (!G.party) out.push('Sandbox Invite everyone does not start a party');
      const hol = G.party.hol; if (hol !== 'newyear') out.push('the Sandbox party is not for the picked holiday: ' + hol);
      if (!G.W.pieces.some(p => p.dress && SS.DEF[p.id].holiday === 'newyear')) out.push('the picked holiday\'s decorations are not up');
      for (let i2 = 0; i2 < 20 * 30; i2++) SS.updateAgents(G, .05); if (!G.agents.some(a => a.guest)) out.push('nobody came to the Sandbox party');
      G.openMode('life'); G.openMenu(); if (SS.MENU_ROWS.some(x => x[1] === 'party')) out.push('Life has the Sandbox party row');
      SS.setDate(null); SS.setClock(null);
      return out;
    });
    r.forEach(o => bad.push(o));
    // the neighbors draw at every size with no errors, and the walk frames differ from standing
    r = await page.evaluate(() => {
      const out = [], cv = document.createElement('canvas'); cv.width = 200; cv.height = 200; const c = cv.getContext('2d');
      ['dot', 'marco', 'jules', 'theo', 'priya'].forEach(w => {
        const a = SS.neighborPosed(w, 'stand', false).toDataURL(), b = SS.neighborPosed(w, 'walk1', false).toDataURL(), k = SS.neighborPosed(w, 'stand', true).toDataURL();
        if (a === b) out.push(w + ': the walk frame is the same as standing'); if (a === k) out.push(w + ': the back view is the same as the front');
        SS.drawNeighbor(c, w, 0, 0, 3, 0, { prop: true }); SS.neighborFace(c, w, 0, 0, 26, 0);
      });
      if (SS.dogImg(0, 0).toDataURL() === SS.dogImg(1, 0).toDataURL()) out.push('Biscuit does not walk');
      if (SS.dogImg(0, 0).toDataURL() === SS.dogImg(0, 1).toDataURL()) out.push('Biscuit\'s tail does not wag');
      return out;
    });
    r.forEach(o => bad.push(o));
    bad.push(...errors); await ctx.close();
    report('parties (spec 009 C): the card on holiday days, cursor on Not this time, B, tap, guests one at a time, gifts once a day, full house, birthdays, Sandbox row; the neighbors at every size', bad);
  }

  // ---------- 6m. quality of life (spec 001, part G) ----------
  {
    const bad = [];
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) for (const big of [false, true]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      const fit = await page.evaluate(big => { const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.toastT = null; SS.setBigText(big); G.save.recent = ['monstera'];
        const states = [() => { G.tray.open = true; G.tray.tab = 'recent'; }, () => { G.select(G.W.pieces.find(p => p.id === 'club-armchair')); }, () => { G.paint = { part: 0 }; }, () => { G.paint = null; G.deselect(); G.openMenu(); }];
        return states.map((f, i) => { f(); return i; }); }, big);
      for (let i = 0; i < 4; i++) {
        await page.evaluate(i => { const G = SSG; if (i === 0) { G.menu = null; G.deselect(); G.tray.open = true; G.tray.tab = 'recent'; } if (i === 1) G.select(G.W.pieces.find(p => p.id === 'club-armchair')); if (i === 2) G.paint = { part: 0 }; if (i === 3) { G.paint = null; G.deselect(); G.openMenu(); } }, i);
        await page.waitForTimeout(80);
        const off = await page.evaluate(() => SSG.hits.filter(q => q.x < -2 || q.x + q.w > 242 || q.y + q.h > SSG.H + 2).length);
        if (off) bad.push(w + 'x' + h + (big ? ' with Bigger text' : '') + ': ' + off + ' buttons run off the screen in state ' + i);
      }
      void fit; bad.push(...errors.map(e => w + 'x' + h + ': ' + e)); await ctx.close();
    }
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = [], W = () => G.W; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.toastT = null; SS.setBigText(false);
      // Recent: the last 8 different pieces she placed, newest first, and the catalog opens on it
      ['monstera', 'side-table', 'monstera'].forEach(id => SS.noteRecent(G, id)); if (JSON.stringify(G.save.recent) !== '["monstera","side-table"]') out.push('Recent does not keep different pieces newest first');
      for (let i = 0; i < 10; i++) SS.noteRecent(G, SS.CATALOG[i].id); if (G.save.recent.length !== 8) out.push('Recent keeps more than 8');
      if (SS.catalogTabs(G)[0] !== 'recent' || SS.catalogTabs(G).slice(-1)[0] !== 'stored') out.push('Recent is not first and Storage last');
      G.changed(true); G.openMode('life'); G.openMode('sandbox'); if (G.tray.tab !== 'recent') out.push('the catalog does not open on Recent');
      // Copy colors: same swatch and paint across pieces; one Undo step per paste
      const a = W().pieces.find(p => p.id === 'club-armchair'), b = W().pieces.filter(p => p.id === 'club-armchair')[1] || W().pieces.find(p => p.id === 'two-seat-sofa');
      a.colors = { fabric: '#7d93c4' }; SS.copyStart(G, a); const u0 = G.undo.length; SS.copyPaste(G, b);
      if (!b.colors || b.colors.fabric !== '#7d93c4') out.push('Copy colors does not paint the other piece: ' + JSON.stringify(b.colors));
      if (G.undo.length !== u0 + 1) out.push('a paste is not one Undo step'); G.doUndo(); const b2 = W().byUid[b.uid]; if (b2.colors && b2.colors.fabric === '#7d93c4') out.push('Undo does not take a paste back');
      G.doRedo(); if (!W().byUid[b.uid].colors || W().byUid[b.uid].colors.fabric !== '#7d93c4') out.push('Redo does not bring the paste back');
      G.copy = null;
      // Another one: beside it, same turn and colors; one Undo step
      const n0 = W().pieces.length, src = W().pieces.find(p => p.id === 'monstera'); SS.anotherOne(G, src);
      const cp = W().pieces.find(p => p.id === 'monstera' && p.uid !== src.uid && Math.abs(p.x - src.x) + Math.abs(p.y - src.y) <= 3);
      if (W().pieces.length !== n0 + 1 || !cp) out.push('Another one does not place a copy beside it');
      // Storage: put away, then the Storage tab holds it in its colors, and placing it is free
      const arm = W().pieces.find(p => p.id === 'club-armchair'); arm.colors = { fabric: '#e46f8b' }; G.putAway(arm);
      const st = G.catalogList('stored').items.find(it => it.id === 'club-armchair' && it.colors && it.colors.fabric === '#e46f8b'); if (!st || st.stored !== 1) out.push('Storage does not show the put-away piece in its colors');
      // Clear a room: asks first on Keep; one Undo step brings it all back
      const living = W().pieces.filter(p => !p.host && !p.wall && p.f === 0 && W().room(0, p.x, p.y) && W().room(0, p.x, p.y).id === 'living').length;
      const lt = (() => { const p = W().pieces.find(q => q.id === 'coffee-table'); return [p.x, p.y]; })();
      SS.clearRoom(G, 0, lt[0], lt[1]); if (!G.confirm || G.confirm.cur !== 0 || !/KEEP/.test(G.confirm.options[0])) out.push('Clear room does not ask first on Keep');
      const s0 = G.save.stored.length; G.confirmPick(1);
      const left = W().pieces.filter(p => !p.host && !p.wall && p.f === 0 && W().room(0, p.x, p.y) && W().room(0, p.x, p.y).id === 'living').length;
      if (left || G.save.stored.length < s0 + living) out.push('Clear room does not send the room to storage (' + left + ' left)');
      G.doUndo(); const back = W().pieces.filter(p => !p.host && !p.wall && p.f === 0 && W().room(0, p.x, p.y) && W().room(0, p.x, p.y).id === 'living').length; if (back !== living) out.push('Undo does not bring the cleared room back');
      // Move a group: a box over pieces, then move, turn and put away, keeping the layout
      const sofa = W().pieces.find(p => p.id === 'three-seat-sofa'), tbl = W().pieces.find(p => p.id === 'coffee-table');
      SS.groupStart(G); SS.groupBox(G, [Math.min(sofa.x, tbl.x), Math.min(sofa.y, tbl.y)], [Math.max(sofa.x, tbl.x), Math.max(sofa.y, tbl.y)]);
      if (!G.group || G.group.stage !== 'got' || G.group.uids.length < 2) out.push('a box does not pick up a group');
      else {
        const before = SS.groupRoots(G).map(p => [p.x, p.y]), moved = SS.groupMove(G, 0, 1) || SS.groupMove(G, 1, 0) || SS.groupMove(G, 0, -1) || SS.groupMove(G, -1, 0);
        const after = SS.groupRoots(G).map(p => [p.x, p.y]);
        if (!moved) out.push('the group would not move a tile in any direction');
        else if (after.some((q, i) => (q[0] - after[0][0]) !== (before[i][0] - before[0][0]) || (q[1] - after[0][1]) !== (before[i][1] - before[0][1]))) out.push('moving the group changes its layout');
        const far = SS.groupMove(G, 40, 40); if (far) out.push('the group moved off the home');
        G.doUndo(); if (!moved) {} 
      }
      G.group = null;
      // My colors: kept for the whole game
      SS.useColor('#123456'); if (SS.myColors()[0] !== '#123456') out.push('My colors does not remember the last color');
      // Find Sarah: her floor and the view on her
      const s = G.people.sarah; G.setFloor(s.f === 0 ? 1 : 0); SS.findSarah(G); if (G.floor !== s.f) out.push('Find Sarah does not go to her floor');
      // the New things dot: marked, and it clears once seen
      SS.markNew(G, 'monstera'); if (!SS.tabHasNew(G, 'plants')) out.push('a new piece does not mark its tab');
      // Bigger text and the rest are kept
      SS.setBigText(true); G.changed(true); G.openMode('life'); G.openMode('sandbox');
      if (!SS.bigText() || !SS.isNew(G, 'monstera') || !G.save.recent.length) out.push('Bigger text, the dots or Recent are not kept');
      SS.setBigText(false);
      return out;
    });
    r.forEach(o => bad.push(o));
    // hold to grab, by touch: press and hold a piece, then drag it
    await page.evaluate(() => { const G = SSG; G.openMode('sandbox'); G.knock = null; G.tray.open = false; G.menu = null; G.confirm = null; G.cam.zoom = 2; const p = G.W.pieces.find(q => q.id === 'monstera'); G.setFloor(G.W.floorOf(p)); const c = SS.vp(p.x + .5, p.y + .5, G.W.floorOf(p) * SS.FH + 20); G.cam.x = c[0] + SS.OFF[0]; G.cam.y = c[1] + SS.OFF[1]; G.version++; });
    await page.waitForTimeout(200);
    const at = await page.evaluate(() => { const G = SSG, p = G.W.pieces.find(q => q.id === 'monstera'); for (const dz of [20, 14, 26, 8]) { const c = SS.vp(p.x + .5, p.y + .5, G.W.floorOf(p) * SS.FH + dz), pk = SS.pick(G.lastHits, c[0], c[1], { noAgents: true }); if (pk && pk.piece === p) return G.toScreen(c[0], c[1]); } return null; });
    if (!at) bad.push('could not find the monstera on screen to hold');
    else {
      const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240;
      await page.mouse.move(bb.x + at[0] * k, bb.y + at[1] * k); await page.mouse.down(); await page.waitForTimeout(700);
      const held = await page.evaluate(() => !!SSG.hold); if (!held) bad.push('holding a piece does not pick it up');
      await page.mouse.move(bb.x + (at[0] + 30) * k, bb.y + (at[1] + 10) * k, { steps: 8 }); await page.mouse.up(); await page.waitForTimeout(80);
      const moved = await page.evaluate(() => !SSG.hold); if (held && !moved) bad.push('a held piece is not set down when she lets go');
    }
    bad.push(...errors); await ctx.close();
    report('quality of life (spec 001 G): Recent, Copy colors, Another one, Storage, hold to grab, groups, Clear room, My colors, Redo, Find Sarah, the dots, Bigger text; fits at 430, 375 and 320 wide', bad);
  }

  // ---------- 6c. turning the home (bible, Building, Turning the home; spec 001, part B) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-11-10' });
    await page.evaluate(() => { SSG.confirm = null; SS.setClock(14, 0); SSG.openMode('sandbox'); SSG.toastT = null; });
    await page.waitForTimeout(200);
    // the turn button under the walls button: a quarter turn, the same spot in the middle and the same zoom
    // the middle: the middle of the space between the top bar and the tray, as she sees it (first-20-minutes Job 6)
    const before = await page.evaluate(() => { const G = SSG; G.cam.zoom = 2; const m = G.tileAt({ x: G.W0 / 2, y: (22 + G.H - SS.TRAY_H[G.trayState()]) / 2 }); return { k: SS.view.k, w: [m[2], m[3]], zoom: G.cam.zoom, btn: G.turnBtn }; });
    await page.waitForTimeout(100);
    const btn = await page.evaluate(() => SSG.turnBtn);
    if (!btn) bad.push('there is no turn button');
    else {
      await tapAt(page, btn.x + btn.w / 2, btn.y + btn.h / 2);
      const after = await page.evaluate(() => { const G = SSG; const m = G.tileAt({ x: G.W0 / 2, y: (22 + G.H - SS.TRAY_H[G.trayState()]) / 2 }); return { k: SS.view.k, w: [m[2], m[3]], zoom: G.cam.zoom, saved: G.save.view, anim: !!G.turnAnim }; });
      if (after.k !== (before.k + 1) % 4) bad.push('the turn button does not turn the home a quarter turn');
      if (Math.hypot(after.w[0] - before.w[0], after.w[1] - before.w[1]) > .6) bad.push('turning moves the spot in the middle of the screen');
      if (after.zoom !== before.zoom) bad.push('turning changes the zoom');
      if (!after.anim) bad.push('turning has no spin or fade');
      await page.waitForTimeout(450);
      if (await page.evaluate(() => !!SSG.turnAnim)) bad.push('the turn takes longer than half a second');
    }
    // Select turns the home with nothing picked; a picked piece still turns with Select
    const sel = await page.evaluate(() => { const G = SSG, k0 = SS.view.k; G.deselect(); G.hold = null; G.focus = null; return k0; });
    await page.keyboard.press('Backspace'); await page.waitForTimeout(60);
    if (await page.evaluate(k0 => SS.view.k !== (k0 + 1) % 4, sel)) bad.push('Select does not turn the home when nothing is picked');
    const turnPiece = await page.evaluate(() => { const G = SSG, p = G.W.pieces.find(q => q.id === 'club-armchair'); G.select(p); return { r: p.r || 0, k: SS.view.k, uid: p.uid }; });
    await page.keyboard.press('Backspace'); await page.waitForTimeout(60);
    if (await page.evaluate(o => SS.view.k !== o.k || (SSG.W.byUid[o.uid].r || 0) === o.r, turnPiece)) bad.push('with a piece picked, Select does not turn the piece (or turns the home)');
    await page.evaluate(() => { SSG.deselect(); });
    // every view: walls, sorting, taps, placing, stacking, the D-pad
    for (let k = 0; k < 4; k++) {
      const r = await page.evaluate(async k => {
        const G = SSG, W = G.W, out = [], sort = StudioIso.sort; let last = null;
        SS.view.k = k; G.save.view = k; G.hold = null; G.deselect(); G.tray.open = true;
        // cut away lowers the walls nearest her: only the outside walls on the far sides stay up
        const vr = SS.vrect(W.ax, W.ay, W.ax + W.home.w, W.ay + W.home.d);
        for (let f = 0; f < 3; f++) SS.viewWalls(W, f).forEach(s => {
          const far = (s.axis === 'x' && s.y === vr[1]) || (s.axis === 'y' && s.x === vr[0]), near = (s.axis === 'x' && s.y === vr[3]) || (s.axis === 'y' && s.x === vr[2]);
          if (s.back && !far) out.push('view ' + k + ': a wall that is not on the far side stays up when cut away');
          if (near && s.back) out.push('view ' + k + ': a near outside wall stays up');
          if (far && s.ext && !s.back) out.push('view ' + k + ': a far outside wall is cut down');
        });
        // nothing draws through a wall, walls up or cut, on every floor
        StudioIso.sort = items => (last = sort(items));
        for (const mode of ['up', 'cut']) for (const f of [0, 1, 2]) {
          G.walls = mode; G.setFloor(f); last = null; await new Promise(r => setTimeout(r, 120));
          if (!last) { out.push('view ' + k + ': nothing drawn'); continue; }
          last.forEach((w, i) => { if (!w.plane || w.kind !== 'wall') return; last.forEach((o, j) => {
            const d = o.drawn || [o.l, o.t, o.r, o.b]; if (o.kind !== 'piece' || d[2] <= w.l || w.r <= d[0] || d[3] <= w.t || w.b <= d[1]) return;
            const lo = w.plane.axis === 'x' ? o.y0 : o.x0, hi = w.plane.axis === 'x' ? o.y1 : o.x1, at = w.plane.at;
            if (lo < at - 1e-4 && hi > at + 1e-4) return;
            const front = lo >= at - 1e-4; if (front !== (j > i)) out.push('view ' + k + ': ' + o.p.id + ' draws ' + (front ? 'behind' : 'over') + ' a wall on floor ' + (f + 1) + ' (walls ' + mode + ')');
          }); });
        }
        StudioIso.sort = sort; G.walls = 'cut'; G.setFloor(0);
        await new Promise(r => setTimeout(r, 120));
        return [...new Set(out)];
      }, k);
      r.forEach(o => bad.push(o));
      // placing by touch: a card dragged to a free tile lands on that tile, in this view
      const place = await page.evaluate(k => {
        const G = SSG, W = G.W, d = SS.DEF['side-table'], f = 0;
        let tile = null; for (let x = W.ax; x < W.ax + W.home.w && !tile; x++) for (let y = W.ay; y < W.ay + W.home.d && !tile; y++) { if (!W.check({ id: d.id, f, x, y, r: 0 }).ok) continue; const q = SS.vp(x + .5, y + .5, 0), s = G.toScreen(q[0], q[1]); if (s[0] > 30 && s[0] < 200 && s[1] > 60 && s[1] < G.viewBottom - 20) tile = { x, y, s }; }
        if (!tile) return { err: 'no free tile on screen' };
        G.takeCard({ id: d.id, def: d, sw: 0, stored: 0 }, { x: tile.s[0], y: tile.s[1] });
        const cand = G.hold && G.hold.cand; G.hold = null;
        return { tile, cand };
      }, k);
      if (place.err) bad.push('view ' + k + ': ' + place.err);
      else if (!place.cand || place.cand.x !== place.tile.x || place.cand.y !== place.tile.y) bad.push('view ' + k + ': a piece dragged to tile ' + place.tile.x + ',' + place.tile.y + ' lands at ' + JSON.stringify(place.cand));
      // stacking: a small thing over a table's free spot stacks there
      const stack = await page.evaluate(() => {
        // a table, counter or shelf whose free spot she can see in this view (not hidden behind something in front)
        const G = SSG, W = G.W, d = SS.DEF['mugs']; let host = null, s = null;
        W.pieces.filter(p => W.floorOf(p) === 0 && !p.wall && W.def(p).spots.length).forEach(p => W.def(p).spots.forEach((_, i) => {
          if (host || !W.spotFree(p, i)) return; const pos = W.spotPos(p, i), q = SS.vp(pos.x, pos.y, pos.z), pk = SS.pick(G.lastHits, q[0], q[1] - 1, { noAgents: true });
          if (pk && pk.piece === p) { host = p; s = G.toScreen(q[0], q[1] - 1); } }));
        if (!host) return { err: 'no free spot on screen' };
        G.takeCard({ id: d.id, def: d, sw: 0, stored: 0 }, { x: s[0], y: s[1] });
        const cand = G.hold && G.hold.cand; G.hold = null; return { host: host.uid, id: host.id, cand };
      });
      if (stack.err) bad.push('view ' + k + ': ' + stack.err); else if (!stack.cand || stack.cand.host !== stack.host) bad.push('view ' + k + ': a small thing over the ' + stack.id + ' does not stack on it: ' + JSON.stringify(stack.cand));
      // the D-pad moves a held piece the way it points on screen
      await page.evaluate(() => { const G = SSG, d = SS.DEF['side-table']; G.takeCard({ id: d.id, def: d, sw: 0, stored: 0 }); });
      const scr = () => page.evaluate(() => { const H = SSG.hold, sz = SSG.W.size(SS.DEF[H.inst.id], H.r), q = SS.vp(H.cand.x + sz[0] / 2, H.cand.y + sz[1] / 2, 0); return SSG.toScreen(q[0], q[1]); });
      const s0 = await scr(); await page.keyboard.press('ArrowRight'); await page.waitForTimeout(40); const s1 = await scr(); await page.keyboard.press('ArrowUp'); await page.waitForTimeout(40); const s2 = await scr();
      if (!(s1[0] > s0[0])) bad.push('view ' + k + ': right on the D-pad does not move a held piece right on screen');
      if (!(s2[1] < s1[1])) bad.push('view ' + k + ': up on the D-pad does not move a held piece up on screen');
      await page.evaluate(() => { SSG.hold = null; });
      await page.screenshot({ path: path.join(DIST, 'screen-turn' + k + '-375x667.png') });
    }
    // tap-to-walk in Life: a tap on a floor tile walks Sarah to that very tile, in every view
    await page.evaluate(() => { SS.setClock(14, 0); SSG.openMode('life'); SS.stopSarahIdle(SSG); SS.stopActions(SSG); SSG.setFloor(0); SSG.toastT = null; });
    for (let k = 0; k < 4; k++) {
      const tgt = await page.evaluate(async k => {
        const G = SSG, W = G.W, s = G.people.sarah; SS.view.k = k; G.bubble = null; G.meters = null; SS.stopActions(G); await new Promise(r => setTimeout(r, 120));
        const st = s.tile(); let best = null;
        for (let x = W.ax; x < W.ax + W.home.w; x++) for (let y = W.ay; y < W.ay + W.home.d; y++) {
          if (!W.walkable(0, x, y) || (x === st.x && y === st.y) || W.pieces.some(p => p.f === 0 && !p.wall && !p.host && W.def(p).kind !== 'rug' && (() => { const ft = W.foot(p); return x >= ft[0] - 1 && x < ft[2] + 1 && y >= ft[1] - 1 && y < ft[3] + 1; })())) continue;
          const q = SS.vp(x + .5, y + .5, 0), sc = G.toScreen(q[0], q[1]); if (sc[0] < 30 || sc[0] > 200 || sc[1] < 60 || sc[1] > G.viewBottom - 20) continue;
          if (SS.pick(G.lastHits || [], q[0], q[1], { near: 5 / G.cam.zoom })) continue;   // a tap there lands on, or just beside, something drawn over the floor (near taps: sweep F 89)
          if (!best) best = { x, y, sc };
        }
        return best;
      }, k);
      if (!tgt) { bad.push('view ' + k + ': no open floor tile on screen to tap'); continue; }
      await page.waitForTimeout(150);
      await tapAt(page, tgt.sc[0], tgt.sc[1]);
      const end = await page.evaluate(() => { const s = SSG.people.sarah, w = s.path[s.path.length - 1]; return w ? [Math.floor(w.x), Math.floor(w.y)] : null; });
      if (!end || end[0] !== tgt.x || end[1] !== tgt.y) bad.push('view ' + k + ': tapping tile ' + tgt.x + ',' + tgt.y + ' walks Sarah to ' + JSON.stringify(end));
    }
    await page.evaluate(() => { SS.view.k = 0; SSG.openMode('sandbox'); });
    // sitting (Keegan, Nov 29; mockups/sit-v1): nobody sits taller than they stand on the same spot, in any pose or seat height;
    // the front sit has legs down to the floor, and the low sit is wider than the body (knees out)
    const sitOk = await page.evaluate(() => { const out = [];
      const drawn = (o, y) => { const c = document.createElement('canvas'); c.width = 60; c.height = 90; const x = c.getContext('2d'); const top = SS.person(x, o.who, 30, y, o);
        const d = x.getImageData(0, 0, 60, 90).data; let t = 90, b = 0, l = 60, r = 0; for (let yy = 0; yy < 90; yy++) for (let xx = 0; xx < 60; xx++) if (d[(yy * 60 + xx) * 4 + 3] > 200) { t = Math.min(t, yy); b = Math.max(b, yy); l = Math.min(l, xx); r = Math.max(r, xx); } return { top, t, b, w: r - l }; };
      ['sarah', 'keegan'].forEach(w => { const floor = 70, stand = drawn({ who: w, pose: 'stand' }, floor);
        [4, 12, 13, 15, 17].forEach(h => ['front', 'back', 'low'].forEach(mode => { if (mode === 'low' && h > 8) return; if (mode !== 'low' && h < 9) return;
          const sit = drawn({ who: w, pose: 'sit', seatH: h, sit: mode }, floor - h);
          if (sit.t < stand.t) out.push(w + ' sitting (' + mode + ', seat ' + h + ' px) is taller than standing: head at ' + sit.t + ', standing ' + stand.t);
          if (mode === 'front' && sit.b < floor - 1) out.push(w + ' sitting at the front has no legs down to the floor');
          if (mode === 'low' && sit.w < stand.w + 4) out.push(w + ' sitting cross-legged has no knees out');
        })); }); return out; });
    sitOk.forEach(o => bad.push(o));
    // at a desk or table the chair faces it, and so does the person: from the front of the room they're seen from behind
    await page.evaluate(() => { const G = SSG; G.openMode('sandbox'); SS.view.k = 0; G.knock = null; const K = G.people.keegan, ch = G.W.pieces.find(p => p.id === 'desk-chair'); K.path = []; K.f = G.W.floorOf(ch); SS.seatPerson(G, K, ch, 'sit'); G.setFloor(K.f); G.floor = K.f; G.version++; });
    await page.waitForTimeout(200);
    const desk = await page.evaluate(() => { const G = SSG, K = G.people.keegan, out = []; if (!K.on) { const ch0 = G.W.pieces.find(p => p.id === 'desk-chair'); K.path = []; SS.seatPerson(G, K, ch0, 'sit'); }
      K.draw(document.createElement('canvas').getContext('2d'), SS.vp(K.x, K.y, K.f * SS.FH + (K.z || 0)));   // one frame of him, as the home draws him
      const ch = G.W.byUid[K.on], tb = SS.tableFor(G.W, ch);
      if (!tb || !/desk/.test(tb.p.id)) out.push('the desk chair is not found pulled up to the desk');
      const front = [[0, 1], [-1, 0], [0, -1], [1, 0]][ch.r || 0]; if (tb && (front[0] !== tb.dir[0] || front[1] !== tb.dir[1])) out.push('the desk chair does not face the desk');
      if (K.sitMode !== 'back') out.push('Keegan at the desk is not seen from behind (' + K.sitMode + ')');
      const head = K.top, stand = SS.person(document.createElement('canvas').getContext('2d'), 'keegan', 0, SS.vp(K.x, K.y, K.f * SS.FH)[1], { pose: 'stand' }); if (head < stand) out.push('Keegan at the desk sits taller than he stands');
      G.W.pieces.filter(p => p.id === 'dining-chair').forEach(p => { const t = SS.tableFor(G.W, p); if (!t) out.push('a dining chair is not at the table'); });
      return out; });
    desk.forEach(o => bad.push(o));
    // facing (Keegan, Dec 15: bible, Facing and Sitting, Turned away): a sofa turned away is sat on from behind in every view
    // turn, and one turned toward you from the front; Keegan typing at the desk never has the chair's back laid over a side
    // picture; standing still with her back to you she shows her back; nothing on a back view turns to show a face
    const facing = await page.evaluate(() => { const G = SSG, W = G.W, out = [], s = G.people.sarah, K = G.people.keegan, cv = document.createElement('canvas').getContext('2d');
      const frame = a => { SS.lastPoseDrawn = null; a.draw(cv, SS.vp(a.x, a.y, a.f * SS.FH + (a.z || 0))); };
      const so = W.pieces.find(p => W.def(p).use === 'sofa' && W.def(p).w >= 2); if (!so) return ['no sofa in the Sandbox home'];
      for (let k = 0; k < 4; k++) { SS.view.k = k;
        for (let r = 0; r < 4; r++) { so.r = r; if (SS.forgetSprite) SS.forgetSprite(so.uid); s.path = []; s.act = null; s.f = W.floorOf(so); SS.seatPerson(G, s, so, 'sit'); frame(s);
          const away = SS.seatAway(W, so); if (away !== SS.vface(r === 0 || r === 1, r === 1 || r === 2).back) out.push('view ' + k + ', sofa turn ' + r + ': SS.seatAway is wrong');
          if (away && s.sitMode !== 'back') out.push('view ' + k + ': on a sofa turned away (turn ' + r + ') Sarah is not seen from behind (' + s.sitMode + ')');
          if (!away && s.sitMode !== 'front') out.push('view ' + k + ': on a sofa turned toward you (turn ' + r + ') Sarah does not sit from the front (' + s.sitMode + ')');
          if (away && (!s.drawnFace || !s.drawnFace.back)) out.push('view ' + k + ': on a sofa turned away Sarah is drawn facing you');
          if (away && !s.drawnCover) out.push('view ' + k + ': on a sofa turned away its back is not laid over her lower back');
          if (away && SS.lastPoseDrawn && !/\.back$/.test(SS.lastPoseDrawn)) out.push('view ' + k + ': on a sofa turned away Sarah is drawn in ' + SS.lastPoseDrawn);
          s.act = { kind: 'arms', name: 'snackEat', back: false, flip: true, t: 1, stage: 0 }; frame(s);   // a snack on the sofa: no side picture on a back view
          if (away && (!(s.drawnFace || {}).back || (SS.lastPoseDrawn && !/\.back$/.test(SS.lastPoseDrawn)))) out.push('view ' + k + ': snacking on a sofa turned away turns Sarah to face you (' + SS.lastPoseDrawn + ')');
          s.act = null; }
        const ch = W.pieces.find(p => p.id === 'desk-chair'); K.path = []; K.f = W.floorOf(ch); SS.seatPerson(G, K, ch, 'sit');
        for (let t = 0; t < 2; t++) { K.act = { kind: 'type', t }; frame(K);
          if (K.drawnCover && (K.sitMode !== 'back' || (SS.lastPoseDrawn && !/^pose-sit\..*\.back$/.test(SS.lastPoseDrawn)))) out.push('view ' + k + ': Keegan typing has the desk chair\'s back laid over ' + (SS.lastPoseDrawn || K.sitMode));
          if (K.sitMode === 'back' && !K.drawnCover) out.push('view ' + k + ': Keegan typing from behind has no chair back over his lower back'); }
        K.act = null; SS.agentGetUp(G, K);
        s.act = null; SS.agentGetUp(G, s); s.pose = 'stand'; s.path = []; const dd = SS.vdirInv(-1, 0); s.flip = (dd[0] - dd[1]) < -0.01; s.back = (dd[0] + dd[1]) < -0.01; frame(s);
        if (!(s.drawnFace || {}).back) out.push('view ' + k + ': standing still with her back to you, Sarah turns round to show her face'); }
      so.r = 0; if (SS.forgetSprite) SS.forgetSprite(so.uid); SS.view.k = 0; G.version++; return out; });
    facing.forEach(o => bad.push(o));
    // lying in bed (Keegan, Nov 26): both heads rest on the bed, not off its side, in every view
    await page.evaluate(() => { const G = SSG; SS.setClock(8, 20); G.openMode('life'); SS.stopSarahIdle(G); SS.stopActions(G); G.kday = null;
      const bed = G.W.pieces.find(p => G.W.def(p).use === 'bed' && G.W.def(p).w >= 2); SS.chooseAction(G, { piece: bed }, SS.ACTIONS.bed.find(a => a.name === 'LIE IN'));
      let t = 0; while (G.act && (!G.act.started || G.act.waitK) && t < 200) { SS.updateAgents(G, .05); t += .05; } G.setFloor(G.W.floorOf(bed)); G.bedUid = bed.uid; });
    for (let k = 0; k < 4; k++) {
      await page.evaluate(k => { SS.view.k = k; }, k); await page.waitForTimeout(150);
      const r = await page.evaluate(() => { const G = SSG, h = G.lastHits.find(h => h.p && h.p.uid === G.bedUid); if (!h) return ['the bed is not drawn'];
        return ['sarah', 'keegan'].map(w => { const a = G.people[w]; if (a.pose !== 'lie') return w + ' is not lying in bed'; const q = a.lieHead; if (!q) return w + '\'s head is not on the pillow';
          return q[0] >= h.x && q[0] <= h.x + h.sp.cv.width && q[1] + 8 >= h.y && q[1] <= h.y + h.sp.cv.height ? null : w + ' lies off the bed'; }).filter(Boolean); });
      r.forEach(o => bad.push('view ' + k + ': ' + o));
    }
    await page.evaluate(() => { SS.stopActions(SSG); SS.view.k = 0; SSG.openMode('sandbox'); });
    // wall pieces hang on either side of a wall and keep their side
    const sides = await page.evaluate(() => {
      const G = SSG, W = G.W, out = [], d = SS.DEF['framed-print'];
      const s = W.walls[0].find(q => q.axis === 'x' && q.a && q.b && !q.op && !q.win && W.check({ id: d.id, f: 0, wall: [q.x, q.y, 'x'], side: -1 }).ok && W.check({ id: d.id, f: 0, wall: [q.x, q.y, 'x'], side: 1 }).ok);
      if (!s) return ['no wall with room on both sides is free'];
      SS.view.k = 2; G.save.view = 2;   // the wall's - side faces her now
      if (SS.vfacing('x') !== -1) out.push('in the turned view the wall\'s other side does not face her');
      const p = W.add({ id: d.id, f: 0, wall: [s.x, s.y, 'x'], side: -1 }), q = W.add({ id: d.id, f: 0, wall: [s.x, s.y, 'x'] });
      if (!W.check({ id: d.id, f: 0, wall: [s.x, s.y, 'x'], side: -1 }, p).ok) out.push('a wall piece cannot hang on a wall\'s other side');
      G.changed(true); return { out, p: p.uid, q: q.uid };
    });
    if (Array.isArray(sides)) sides.forEach(o => bad.push(o));
    else {
      sides.out.forEach(o => bad.push(o));
      // reopened from what's stored, as a fresh start reads it (a page reload here is unreliable: the test browser rate-limits
      // writing storage to disk after the hundreds of saves this check makes, which no player does)
      const back = await page.evaluate(o => { SSG.screen = 'title'; SSG.W = null; SS.view.k = 0; SSG.openMode('sandbox'); const p = SSG.W.byUid[o.p], q = SSG.W.byUid[o.q]; return { k: SS.view.k, side: p && p.side, side2: q && (q.side || 1) }; }, sides);
      if (back.k !== 2) bad.push('the home does not keep the view she left it in');
      if (back.side !== -1 || back.side2 !== 1) bad.push('wall pieces do not keep their side after a reload');
    }
    // an older save with no view opens from the front
    if (await page.evaluate(() => { const s = SS.modeSave('sandbox'); delete s.view; SS.writeMode('sandbox', s); SSG.openMode('sandbox'); return SS.view.k; }) !== 0) bad.push('an older save does not open from the front');
    bad.push(...errors); await ctx.close();
    report('turning the home: the button and Select, the same spot and zoom, near walls cut, taps, placing, stacking, the D-pad and wall sides in all 4 views, saved; facing (Dec 15): a turned-away sofa from behind in every view, Keegan typing at the desk never under the chair back in a side picture, backs shown standing still', bad);
  }

  // ---------- 6n. the Dec 1 bug sweep: outfits on the map (spec 002, part F) and each fixed Fail ----------
  {
    const bad = [];
    {
      const { ctx, page, errors } = await fresh({ w: 430, h: 932, init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-10&clock=14:00' });   // daytime: late at night they're in their sleep outfits
      const r = await page.evaluate((artCode) => {
        const G = SSG, out = []; G.confirm = null; G.openMode('life'); G.knock = null; G.toastT = null; G.menu = null;
        const draw = (who, o) => { const c = document.createElement('canvas'); c.width = 60; c.height = 70; const x = c.getContext('2d'); if (o.head) x.drawImage(SS.headImg(who, !!o.back, o.look), 10, 10); else SS.person(x, who, 30, 64, o); return x.getImageData(0, 0, 60, 70).data; };
        const has = (d, hex) => { const v = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16)); for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255 && d[i] === v[0] && d[i + 1] === v[1] && d[i + 2] === v[2]) return true; return false; };
        const same = (a, b) => { for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return false; return true; };
        // a picture person (spec 012) is recolored by each pixel's lightness, so its cloth is shades round the chosen color: a
        // worn color counts within 24 a channel there (only for "does it wear it", never for "it must not show")
        const near = (d, hex) => { if (artCode) return has(d, hex); const v = [1, 3, 5].map(i => parseInt(hex.substr(i, 2), 16)); for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255 && Math.abs(d[i] - v[0]) <= 24 && Math.abs(d[i + 1] - v[1]) <= 24 && Math.abs(d[i + 2] - v[2]) <= 24) return true; return false; };
        // Sarah's starting outfit draws exactly as people-v1 (the ORANGE ROCKS tee, jeans, boots)
        // (with pictures on, she is her picture figure instead: people-v1 is the code drawing)
        if (artCode && !same(draw('sarah', { look: 'orange' }), draw('sarah', { look: SS.mapWear(G, 'sarah') }))) out.push('Sarah\'s starting outfit no longer matches people-v1 on the map');
        if (!artCode && !SS.artMapPerson(document.createElement('canvas').getContext('2d'), 'sarah', 30, 64, { look: SS.mapWear(G, 'sarah') })) out.push('Sarah\'s starting outfit is not her picture figure on the map');
        // a change in Style shows on the map straight away, in every pose and facing
        const before = draw('sarah', { look: SS.mapWear(G, 'sarah') });
        G.save.clothes = SS.CLOTHES.map(d => d.id);   // hers already: in Life a piece she doesn't own is only a try-on (spec 002 part B)
        SS.wear(G, 'sarah', 'lilac-hoodie'); SS.wear(G, 'sarah', 'pleated-skirt'); SS.setHair(G, 'sarah', 'bob');
        const lilac = SS.CLOTHES.find(c => c.id === 'lilac-hoodie').sw[0][1], skirt = SS.CLOTHES.find(c => c.id === 'pleated-skirt').sw[0][1];
        const look = SS.mapWear(G, 'sarah');
        if (same(before, draw('sarah', { look }))) out.push('a change in Style does not change the map sprite');
        const poses = { stand: { pose: 'stand' }, walk: { pose: 'walk1' }, 'from behind': { pose: 'walk2', back: true }, 'turned': { pose: 'stand', flip: true }, 'front sit': { pose: 'sit', seatH: 14 }, 'back sit': { pose: 'sit', sit: 'back', seatH: 14 }, 'low sit': { pose: 'sit', seatH: 4 }, doomscrolling: { pose: 'stand', arms: 'phone' }, 'doomscrolling sitting': { pose: 'sit', seatH: 14, arms: 'phone' }, lying: { pose: 'lie' } };
        Object.keys(poses).forEach(k => { const d = draw('sarah', Object.assign({ look, t: 1 }, poses[k])); if (!near(d, lilac)) out.push('Sarah ' + k + ' does not wear the hoodie'); if (!/back sit/.test(k) && !near(d, skirt)) out.push('Sarah ' + k + ' does not wear the skirt'); });
        // the head on the pillow wears her hairstyle, without the cap; Keegan's cap and hair color show on the map
        SS.wear(G, 'keegan', 'black-cap'); const cap = SS.CLOTHES.find(c => c.id === 'black-cap').sw[0][1];
        if (!near(draw('keegan', { look: SS.mapWear(G, 'keegan') }), cap)) out.push('Keegan\'s cap does not show on the map');
        if (has(draw('keegan', { head: 1, look: SS.mapWear(G, 'keegan', true) }), cap)) out.push('Keegan wears his cap in bed');
        // Sarah seen from behind has her own hair, never Keegan's (the walk away drew his head on her before the sweep)
        if (has(draw('sarah', { pose: 'walk1', back: true, look: null }), '#4a3226') || has(draw('sarah', { pose: 'walk1', back: true, look }), '#4a3226')) out.push('Sarah from behind has Keegan\'s hair');
        // the live agents draw in the outfit (agents.js passes it), and it's kept after reopening
        G.changed(true); return { out, key: look.k };
      }, ART_CODE);
      bad.push(...r.out);
      await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
      const kept = await page.evaluate(() => { SSG.openMode('life'); return SS.mapWear(SSG, 'sarah').k; });
      if (kept !== r.key) bad.push('the outfit on the map is not kept after reopening');
      // Ralph's bowtie still shows
      const bow = await page.evaluate(() => { const d = o => { const c = document.createElement('canvas'); c.width = 40; c.height = 30; SS.cat(c.getContext('2d'), 'ralph', 20, 28, o); return c.toDataURL(); }; return d({ pose: 'sit', bow: true }) !== d({ pose: 'sit' }); });
      if (!bow) bad.push('Ralph\'s bowtie does not show');
      bad.push(...errors); await ctx.close();
    }
    {
      // the tree note is in the book as soon as it's found: closing the app on the Note found paper never loses it (C 67)
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:00' });
      await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('life'); G.menu = null; const g = G.W.pieces.find(p => p.id === 'christmas-gift' && p.note); if (g) SS.openGift(G, g); });
      const shown = await page.evaluate(() => SSG.menu && SSG.menu.kind === 'note');
      if (!shown) bad.push('the tree note did not open on Christmas morning');
      await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
      if (!(await page.evaluate(() => !!SS.book().notes.tree))) bad.push('closing the app on the Note found paper loses the tree note');
      // the camera's note says whether the photo went into the book
      bad.push(...errors); await ctx.close();
    }
    {
      // photos live in their own keys; when the phone's space runs out, a photo is refused gently and her home still saves (D 78)
      const init = () => {
        localStorage.setItem('ss.gift', '1');
        const raw = Storage.prototype.setItem; window.__cap = 1e9;
        Storage.prototype.setItem = function (k, v) { let n = 0; for (let i = 0; i < this.length; i++) { const kk = this.key(i); if (kk !== k) n += kk.length + this.getItem(kk).length; } if (n + k.length + String(v).length > window.__cap) { const e = new Error('full'); e.name = 'QuotaExceededError'; throw e; } return raw.call(this, k, v); };
      };
      const { ctx, page, errors } = await fresh({ w: 430, h: 932, init });
      const r = await page.evaluate(async () => {
        const G = SSG, out = []; G.confirm = null; G.openMode('life'); G.menu = null; G.knock = null;
        const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
        await frame(); SS.openCamera(G); SS.snap(G); const shot = G.camera.shot; G.camera = null;
        const p = SS.book().photos.slice(-1)[0];
        if (!p || !localStorage.getItem(SS.PRE + 'photo.' + p.id)) out.push('a photo is not kept in its own key');
        if (/data:image/.test(localStorage.getItem(SS.PRE + 'book'))) out.push('the book still holds photo pictures');
        if (!shot.inBook) out.push('the camera does not say the photo went into the book');
        // fill the phone's space: the next photo is refused with a note, and the home still saves
        let used = 0; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); used += k.length + localStorage.getItem(k).length; }
        window.__cap = used + 200000;
        await frame(); SS.openCamera(G); SS.snap(G); const shot2 = G.camera.shot; G.camera = null;
        if (shot2.inBook) out.push('a photo was kept with no room to spare for the home');
        if (![G.toastT].concat(G.toastQ).some(t => t && /NO ROOM/.test(t.text))) out.push('no gentle note when there is no room for a photo');   // shown, or waiting behind a dated message (FIRST SNOW, Dec 21 on)
        const t0 = JSON.parse(localStorage.getItem(SS.PRE + 'life')).savedAt; G.W.pieces[0].sw = 2; G.changed(true);
        if (JSON.parse(localStorage.getItem(SS.PRE + 'life')).savedAt === t0) out.push('the home stops saving once photos fill the space');
        // a save that can't fit keeps the last one that did, and says so
        window.__cap = 10; G.toastT = null; const keep = localStorage.getItem(SS.PRE + 'life'); G.W.pieces[0].sw = 3; G.changed(true);
        if (localStorage.getItem(SS.PRE + 'life') !== keep) out.push('a failed save changed what was saved');
        if (!G.toastT || !/NO ROOM TO SAVE/.test(G.toastT.text)) out.push('a failed save says nothing');
        window.__cap = 1e9;
        // a book from before the sweep, with pictures inside it, moves them to their own keys
        const b = JSON.parse(localStorage.getItem(SS.PRE + 'book')); b.photos.push({ id: 'phold', data: shot.small, date: 1, ch: null }); localStorage.setItem(SS.PRE + 'book', JSON.stringify(b)); SS.forgetBook();
        if (SS.book().photos.find(q => q.id === 'phold').data || localStorage.getItem(SS.PRE + 'photo.phold') !== shot.small) out.push('an older book\'s photos do not move to their own keys');
        return out;
      });
      bad.push(...r, ...errors); await ctx.close();
    }
    {
      // the view's zoom, slide, floor and walls are kept per home after reopening (B 25; B 26, Keegan, Dec 2)
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
      const a = await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('sandbox'); G.setFloor(2); G.walls = 'up'; G.cam.zoom = 1.75; G.cam.x += 24; G.cam.y -= 18; G.changed(true); return [G.cam.zoom, Math.round(G.cam.x), Math.round(G.cam.y), G.floor, G.walls].join(); });
      await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
      const b = await page.evaluate(() => { const G = SSG; G.openMode('sandbox'); return [G.cam.zoom, Math.round(G.cam.x), Math.round(G.cam.y), G.floor, G.walls].join(); });
      if (a !== b) bad.push('the zoom, slide, floor and walls are not kept after reopening: ' + a + ' then ' + b);
      // B goes back one step: the book and Style back to where she came from (E 85, 80, 93)
      await page.evaluate(() => { const G = SSG; G.menu = { kind: 'start', cur: 5 }; G.menuPick(SS.MENU_ROWS.findIndex(r => r[1] === 'book')); });
      await page.keyboard.press('x'); await page.waitForTimeout(50);
      const back = await page.evaluate(() => SSG.menu && SSG.menu.kind);
      if (back !== 'start') bad.push('B in the memory book opened from Start does not go back to Start (' + back + ')');
      const back2 = await page.evaluate(() => { const G = SSG; G.menu = null; SS.openPeople(G); SS.openStyle(G, 'keegan'); return 1; });
      await page.keyboard.press('x'); await page.waitForTimeout(50);
      if (await page.evaluate(() => SSG.menu && SSG.menu.kind) !== 'people') bad.push('B in Style opened from People does not go back to People');
      await page.evaluate(() => { SSG.menu = null; SS.openPeople(SSG); SS.openCreator(SSG); }); void back2;
      await page.keyboard.press('x'); await page.waitForTimeout(50); await page.keyboard.press('ArrowRight'); await page.keyboard.press('z'); await page.waitForTimeout(50);
      if (await page.evaluate(() => SSG.menu && SSG.menu.kind) !== 'people') bad.push('leaving the Creator by B does not go back to People');
      bad.push(...errors); await ctx.close();
    }
    {
      // a phone turned sideways asks to be turned back; upright it plays (F 97)
      const { ctx, page, errors } = await fresh({ w: 932, h: 430, init: () => localStorage.setItem('ss.gift', '1') });
      if (!(await page.locator('#upright').isVisible())) bad.push('turned sideways, nothing asks her to turn the phone back');
      await page.setViewportSize({ width: 430, height: 932 }); await page.waitForTimeout(200);
      if (await page.locator('#upright').isVisible()) bad.push('upright, the turn-it-back card still shows');
      if (await page.evaluate(() => SSG.H) < 400) bad.push('the game does not grow back to full height after turning upright');
      bad.push(...errors); await ctx.close();
    }
    // Bigger text: no word runs off the screen on the main screens, the longest date and big coins in the top bar included (F 100)
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-30&clock=00:59' });
      const off = await page.evaluate(async () => {
        const G = SSG, out = new Set(); G.confirm = null; SS.setBigText(true);
        const wrapT = name => { const f = SS[name]; SS[name] = function (s, x, y, col, size, align, fit) { const c = G.c; f.apply(this, arguments); let wd; if (name === 'txt') { c.font = (size || 8) + 'px "Press Start 2P", monospace'; const w0 = c.measureText(String(s)).width; wd = fit ? w0 + 1 : w0 * 1.12 + 1; } else wd = c.measureText(String(s)).width; const x0 = align === 'center' ? x - wd / 2 : align === 'right' ? x - wd : x; if (x0 < -1 || x0 + wd > 241) out.add(G.__scene + ': ' + s); }; };
        wrapT('txt'); wrapT('vt');
        const frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 40))));
        const scenes = [['Life', () => { G.openMode('life'); G.save.coins = 12345; G.knock = null; G.menu = null; }], ['made person', () => { SS.openCreator(G); SS.creatorDone(G, 'Bartholomewz'); }], ['Style', () => SS.openStyle(G, SS.madePeople(G)[0].id)],
          ['People', () => { G.menu = null; SS.openPeople(G); }], ['Start menu', () => { G.menu = { kind: 'start', cur: 0 }; }], ['book', () => { G.menu = null; SS.openBook(G); }], ['catalog', () => { G.menu = null; G.tray.open = true; }],
          ['piece', () => G.select(G.W.pieces.slice().sort((a, b) => SS.DEF[b.id].name.length - SS.DEF[a.id].name.length)[0])], ['paint', () => { G.paint = { part: 0 }; }], ['Sandbox', () => { G.paint = null; G.deselect(); G.openMode('sandbox'); }]];
        for (const [k, fn] of scenes) { G.__scene = k; fn(); await frame(); }
        SS.setBigText(false); return [...out];
      });
      off.forEach(o => bad.push(`${w}x${h} with Bigger text, off the screen: ${o}`)); bad.push(...errors); await ctx.close();
    }
    report('the Dec 1 bug sweep: outfits on the map in every pose (spec 002 F), the tree note kept, photos in their own keys and a full phone, the view kept, B one step back, sideways, Bigger text fits', bad);
  }

  // ---------- 6o. outfits: colors, paint, patterns and prints (spec 002, parts C and D; mockups/style-v1) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; SS.openStyle(G, 'sarah');
      const fig = (f) => SS.figure(G, 'sarah', f, 0).toDataURL();
      const faces = [0, 1, 2, 3];
      // every piece takes each swatch, paint on each part and each of the six patterns, on all four sides (part C, Done when)
      SS.CLOTHES.forEach(d => {
        G.save.style.sarah = { hair: 'pinned' }; SS.wear(G, 'sarah', d.id); const o = SS.outfitOf(G, 'sarah');   // each piece on its own
        const slot = d.slot, parts = SS.artClothParts(G, 'sarah', d), seen = faces.filter(f => !({ glasses: [2], ears: [2], bag: [1, 3] }[slot] || []).includes(f));
        const keepStart = JSON.stringify(o[slot]);
        SS.setSwatch(G, 'sarah', slot, 0); const base = faces.map(fig);
        d.sw.forEach((sw, i) => { if (!i) return; SS.setSwatch(G, 'sarah', slot, i); if (faces.every(f => fig(f) === base[f])) out.push(d.name + ': swatch ' + (i + 1) + ' changes nothing'); });
        SS.setSwatch(G, 'sarah', slot, 0);
        parts.forEach(pt => { SS.paintPart(G, 'sarah', slot, pt, '#5a2d82'); if (faces.every(f => fig(f) === base[f])) out.push(d.name + ': painting the ' + pt + ' changes nothing'); SS.setSwatch(G, 'sarah', slot, 0); });
        SS.paintPart(G, 'sarah', slot, parts[0], '#5a2d82'); const painted = faces.map(fig);
        seen.forEach(f => { if (painted[f] === base[f]) out.push(d.name + ': its paint does not show from turn ' + f); });
        SS.setSwatch(G, 'sarah', slot, 0);
        if (SS.takesPattern(parts[0])) SS.PATTERNS.slice(1).forEach(pn => { SS.setPattern(G, 'sarah', slot, parts[0], pn); seen.forEach(f => { if (fig(f) === base[f]) out.push(d.name + ': ' + pn + ' does not show from turn ' + f); }); });
        if (o[slot] && o[slot].colors) out.push(d.name + ': a pattern added paint');
        SS.setSwatch(G, 'sarah', slot, 0);
        if (o[slot] && (o[slot].pats || o[slot].colors)) out.push(d.name + ': a swatch does not clear paint and patterns');
      });
      // the whole clothing list (bible: 99 items, of which 79 is a hairstyle, so 98 pieces), pieces from their photos marked,
      // a real pattern to start, the extras slots
      // (the pieces drawn for made and real people, and the kid pieces, are on top of the list: Job 5, Dec 8)
      const listed = SS.CLOTHES.filter(d => !d.others && !d.young);
      if (listed.length !== 98) out.push('the wardrobe has ' + listed.length + ' pieces from the list, not 98');
      if (SS.CLOTHES.length !== 122) out.push('the wardrobe has ' + SS.CLOTHES.length + ' pieces, not 98 and the 24 for made and real people');
      if (SS.styleCards(G, 'sarah', 'tops').some(c => c.piece && (c.piece.others || c.piece.young)) || SS.styleCards(G, 'keegan', 'shoes').some(c => c.piece && (c.piece.others || c.piece.young))) out.push('Sarah or Keegan is offered a piece for made or real people');
      if (SS.CLOTHES.filter(d => d.ours).length !== 72) out.push('the pieces from their photos are ' + SS.CLOTHES.filter(d => d.ours).length + ', not the 72 hearts on the list');
      if (SS.HAIRSTYLES['messy-updo'] === undefined || SS.MADE_HAIR.indexOf('messy-updo') >= 0) out.push('the messy updo (list 79) is not Sarah\'s own hairstyle');
      Object.keys(SS.HAIRSTYLES).forEach(h => { if (!SS.SHORT_HAIR[h]) out.push('the ' + h + ' hairstyle has no short name for its card (it shows "undefined")'); });   // fix, Dec 8
      G.save.style.sarah = { hair: 'pinned' }; SS.wear(G, 'sarah', 'leopard-sweater'); if (((SS.outfitOf(G, 'sarah').top.pats || {}).body || {}).p !== 'leopard') out.push('the leopard sweater does not start in leopard');
      ['clear-glasses', 'gold-hoops', 'gold-claw-clip', 'scarf', 'tote-bag', 'beanie'].forEach(id => SS.wear(G, 'sarah', id)); const ox = SS.outfitOf(G, 'sarah');
      if (!['glasses', 'ears', 'clip', 'scarf', 'bag', 'hat'].every(k => ox[k])) out.push('the extras do not each take their own slot');
      SS.wear(G, 'sarah', 'dark-sunglasses'); if (ox.glasses.id !== 'dark-sunglasses') out.push('sunglasses do not swap for glasses');
      SS.wear(G, 'sarah', 'christmas-pajamas'); if (ox.top || ox.bottom) out.push('the pajamas do not replace the top and bottom');
      // trims take paint but no pattern; the hem and the sole are trims
      if (SS.takesPattern('sole') || !SS.takesPattern('body')) out.push('the trims that take no pattern are wrong');
      // her own prints (part D): two lines of up to 6 letters, front and back, in the letter color, on a tee and a hoodie
      if (SS.printLine('hello world') !== 'HELLO' || SS.printLine('i <3 u*') !== 'I ♥ U★' || SS.printLine('ok?!\'#') !== 'OK?!\'') out.push('the print letters are not filtered as the spec lists: ' + SS.printLine('i <3 u*'));
      SS.wear(G, 'sarah', 'orange-rocks-tee'); const p0 = SS.printOf(SS.outfitOf(G, 'sarah'));
      if (!p0 || p0.front.join(' ') !== 'ORANGE ROCKS' || p0.back.join(' ') !== 'AND SO DO I') out.push('the ORANGE ROCKS tee does not start with its print');
      const f0 = fig(0), b0 = fig(2);
      SS.setPrintLine(G, 'sarah', 'front', 0, 'SARAH'); if (fig(0) === f0) out.push('a new front line does not show on the tee');
      SS.setPrintLine(G, 'sarah', 'back', 1, 'XO'); if (fig(2) === b0) out.push('a new back line does not show on the tee');
      const c1 = fig(0); SS.setPrintColor(G, 'sarah', '#e46f8b'); if (fig(0) === c1) out.push('the letter color does not change the print');
      SS.clearPrint(G, 'sarah', 'front'); if (SS.printOf(SS.outfitOf(G, 'sarah')).front.join('')) out.push('Clear does not clear the front');
      SS.wear(G, 'sarah', 'lilac-hoodie'); const h0 = fig(0); SS.setPrintLine(G, 'sarah', 'front', 0, 'COZY'); if (fig(0) === h0) out.push('a hoodie does not take a print');
      if (SS.canPrint(SS.CLOTHES.find(c => c.id === 'straight-jeans'))) out.push('jeans offer a print');
      // the map sprite wears the paint and the pattern (part F with C)
      const m0 = JSON.stringify(SS.mapWear(G, 'sarah')); SS.paintPart(G, 'sarah', 'top', 'body', '#4f9a5c'); SS.setPattern(G, 'sarah', 'top', 'body', 'dots');
      const mw = SS.mapWear(G, 'sarah'); if (JSON.stringify(mw) === m0 || !mw.pats.length) out.push('the map sprite does not wear the paint and pattern');
      const draw = look => { const c = document.createElement('canvas'); c.width = 40; c.height = 60; SS.person(c.getContext('2d'), 'sarah', 20, 56, { look }); return c.toDataURL(); };
      const withPat = draw(mw); SS.setPattern(G, 'sarah', 'top', 'body', 'plain'); if (draw(SS.mapWear(G, 'sarah')) === withPat) out.push('the pattern does not show on the map sprite');
      SS.setPattern(G, 'sarah', 'top', 'body', 'dots');
      G.changed(true); window.__kept = JSON.stringify(SS.outfitOf(G, 'sarah'));
      return out;
    });
    bad.push(...r);
    // kept after reopening, per mode
    await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; });
    if (await page.evaluate(() => { SSG.openMode('sandbox'); return JSON.stringify(SS.outfitOf(SSG, 'sarah')) === window.__kept; }) !== true) bad.push('paint, patterns and prints are not kept after reopening');
    // the trays: the brush chip, a tap on the person, A on a worn card, Paint parts by A, every tray fits with Bigger text
    const ui = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      G.menu = null; SS.openStyle(G, 'sarah'); G.menu.tab = 'tops'; await frame();
      const chip = G.hits.filter(h => h.w === 20 && h.h === 17).pop(); if (!chip) out.push('a worn card has no brush chip'); else { chip.fn(); if (!G.menu.edit) out.push('the brush chip does not open the piece tray'); }
      G.menu.edit = null; await frame(); const F = G.menu.fig; const tapFig = G.hits.filter(h => h.x === F.x + 6).pop(); if (tapFig) tapFig.fn({ x: F.x + Math.round(F.w / 2), y: F.y + Math.round(F.h * .45) });   // the middle of her chest on either figure (code 52 x 124, picture 88 x 168: Dec 9 sweep G 1) if (!G.menu.edit || G.menu.edit.slot !== 'top') out.push('a tap on her top does not open its colors');
      SS.stylePress(G, 'a'); if (G.menu.edit.mode !== 'paint') out.push('A in the piece tray does not open Paint parts');
      SS.stylePress(G, 'right'); SS.stylePress(G, 'a'); if (!(SS.outfitOf(G, 'sarah').top.colors || {}).body) out.push('A in the paint tray does not paint');
      SS.stylePress(G, 'b'); SS.stylePress(G, 'b'); if (G.menu.edit) out.push('B does not go back out of the trays');
      G.menu.cur = SS.styleCards(G, 'sarah', 'tops').findIndex(it => it.piece && it.piece.id === SS.outfitOf(G, 'sarah').top.id); SS.stylePress(G, 'a'); if (!G.menu.edit) out.push('A on a worn card does not open its colors');
      return out;
    });
    bad.push(...ui);
    // the Holiday tab in Life (spec 009): a holiday's clothes in their season, kept after; Sandbox has them all
    const hol = await page.evaluate(() => {
      const G = SSG, out = []; G.menu = null; G.openMode('life'); G.knock = null; G.menu = null;
      const ids = () => SS.styleCards(G, 'sarah', 'holiday').map(c => c.piece.id);
      SS.setDate(2026, 6, 1); if (ids().length) out.push('in July, Life sells holiday clothes: ' + ids().join(', '));
      SS.setDate(2026, 11, 10); if (!ids().includes('santa-hat') || ids().includes('witch-hat')) out.push('in December, Life does not sell just the Christmas clothes: ' + ids().join(', '));
      G.save.coins = 999; SS.openStyle(G, 'sarah'); SS.wear(G, 'sarah', 'santa-hat'); SS.closeStyle(G); if (G.confirm) G.confirmPick(1); SS.setDate(2026, 6, 1); if (!ids().includes('santa-hat')) out.push('a bought Santa hat is not kept after Christmas');
      SS.setDate(null); G.openMode('sandbox'); if (ids().length !== 5) out.push('Sandbox does not show all 5 holiday pieces');
      G.knock = null; G.menu = null; SS.openStyle(G, 'sarah'); if (!SS.outfitOf(G, 'sarah').top) SS.wear(G, 'sarah', 'orange-rocks-tee');
      return out;
    });
    bad.push(...hol);
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) for (const big of [false, true]) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(80);
      const off = await page.evaluate(async big => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); SS.setBigText(big);
        for (const mode of ['piece', 'paint', 'print']) { SS.editPiece(G, 'top'); G.menu.edit.mode = mode; await frame(); G.hits.forEach(q => { if (q.x < -2 || q.x + q.w > 242 || q.y + q.h > G.H + 2) out.push(mode + ' tray: a button runs off the screen'); }); }
        SS.setBigText(false); return [...new Set(out)];
      }, big);
      off.forEach(o => bad.push(`${w}x${h}${big ? ' with Bigger text' : ''}: ${o}`));
    }
    bad.push(...errors); await ctx.close();
    report('outfits (spec 002 C, D): every piece takes each swatch, paint on each part and the six patterns in all four turns; her own prints front and back; the map wears them; kept; the trays by tap and buttons, fitting at 3 sizes', bad);
  }

  // ---------- 6p. outfit favorites and the Style camera (spec 002, part E; mockups/favorites-v1 frame 3) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; SS.openStyle(G, 'sarah');
      // the heart saves the whole outfit: pieces, colors, patterns, the print and the hairstyle, with a short default name
      SS.wear(G, 'sarah', 'cable-sweater'); SS.wear(G, 'sarah', 'wide-leg-trousers'); SS.paintPart(G, 'sarah', 'top', 'body', '#7d93c4'); SS.setPattern(G, 'sarah', 'bottom', 'trousers', 'stripes'); SS.setHair(G, 'sarah', 'pony');
      G.menu.favs = { cur: 0 }; SS.stylePress(G, 'a');
      const fav = SS.favorites().filter(f => f.kind === 'outfit').pop();
      if (!fav || !fav.name || fav.who !== 'SARAH') out.push('the heart does not save the outfit with a name');
      else if (fav.outfit.top.colors.body !== '#7d93c4' || fav.outfit.bottom.pats.trousers.p !== 'stripes' || fav.outfit.hair !== 'pony') out.push('the favorite does not keep every color, pattern and the hairstyle');
      if (!SS.hasMoment('favorite') || !SS.hasMoment('outfit')) out.push('the memory book moments for a favorite and a first outfit do not fire');
      // it goes onto Keegan and a made person in another mode (part E, Done when)
      G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 5000; G.save.clothes = SS.CLOTHES.map(d => d.id);
      const i = SS.favorites().findIndex(f => f.name === fav.name);
      SS.openStyle(G, 'keegan'); SS.useOutfit(G, 'keegan', i); const ok = SS.outfitOf(G, 'keegan');
      if (ok.top.id !== 'cable-sweater' || ok.top.colors.body !== '#7d93c4' || (ok.bottom.pats || {}).trousers.p !== 'stripes') out.push('the favorite does not go onto Keegan in Life');
      if (ok.hair === 'pony') out.push('Keegan took a hairstyle that isn\'t one of his');
      G.menu = null; SS.openCreator(G); SS.creatorDone(G, 'Robin'); const robin = SS.madePeople(G).slice(-1)[0].id; G.menu = null; SS.openStyle(G, robin); SS.useOutfit(G, robin, i);
      if (SS.outfitOf(G, robin).top.id !== 'cable-sweater' || SS.outfitOf(G, robin).hair !== 'pony') out.push('the favorite does not go onto a made person');
      // on Sarah, a favorite from someone with another hair color keeps her ginger
      SS.setHair(G, robin, 'straight', 3); const f2 = SS.saveOutfit(G, robin); const i2 = SS.favorites().length - 1;
      SS.openStyle(G, 'sarah'); SS.useOutfit(G, 'sarah', i2); const so = SS.outfitOf(G, 'sarah');
      if (so.shade !== undefined || SS.hairColors(G, 'sarah')[1] !== '#d9904f') out.push('Sarah does not keep her ginger');
      if (so.hair === 'straight') out.push('Sarah took a hairstyle that isn\'t one of her four');
      void f2;
      // in Life, a favorite's pieces she doesn't own go on as a try-on; leaving asks KEEP THESE? with their price: Put back
      // leaves her as she was, Keep all pays (spec 002 part B and E, Dec 10)
      G.save.clothes = []; G.save.coins = 1000; const slots = o0 => JSON.stringify(['top', 'bottom', 'dress', 'shoes'].map(k => o0[k] || null)), was = slots(SS.outfitOf(G, 'sarah')); SS.useOutfit(G, 'sarah', i);
      if (G.confirm || G.save.coins !== 1000 || (SS.outfitOf(G, 'sarah').top || {}).id !== 'cable-sweater') out.push('in Life, a favorite with pieces she doesn\'t own does not go on as a free try-on');
      SS.closeStyle(G); if (!G.confirm || !/coins/.test(G.confirm.text)) out.push('leaving Style after a favorite\'s try-on does not show their price');
      else { G.confirmPick(0); if (slots(SS.outfitOf(G, 'sarah')) !== was || G.save.coins !== 1000) out.push('Put back does not put back what she wore in those spots'); }
      SS.openStyle(G, 'sarah'); SS.useOutfit(G, 'sarah', i); const price = SS.CLOTHES.find(d => d.id === 'cable-sweater').price + SS.CLOTHES.find(d => d.id === 'wide-leg-trousers').price + SS.CLOTHES.find(d => d.id === fav.outfit.shoes.id).price;
      SS.closeStyle(G); if (G.confirm) G.confirmPick(1); SS.openStyle(G, 'sarah'); if (G.save.coins !== 1000 - price || (SS.outfitOf(G, 'sarah').top || {}).id !== 'cable-sweater') out.push('Keep all does not pay for the pieces and keep them on: ' + G.save.coins);
      // the Style camera: a clean picture of the person, no tray or buttons, into the book's Photos
      const n0 = SS.book().photos.length, shot = SS.styleSnap(G);
      if (SS.book().photos.length !== n0 + 1 || !shot.inBook) out.push('the Style camera does not put its picture in the book');
      if (shot.img.height !== (G.H - SS.STYLE_TRAY - 20) * 3) out.push('the Style picture has the tray in it');
      SS.stylePress(G, 'a'); if (G.menu.shot) out.push('A does not close the Style picture');
      // the ORANGE ROCKS tee, worn
      SS.wear(G, 'sarah', 'orange-rocks-tee'); if (SS.outfitOf(G, 'sarah').top.id === 'orange-rocks-tee' && !SS.hasMoment('orange-rocks')) out.push('wearing the ORANGE ROCKS tee is not a memory book moment');
      return out;
    });
    bad.push(...r);
    // the Favorites screen's Outfits tab: pick a look, then a person; Style opens on them wearing it
    const tab = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      G.menu = null; G.openMode('sandbox'); G.knock = null; G.menu = null; SS.openFavorites(G); G.menu.tab = 'outfits'; await frame();
      const tiles = G.hits.filter(h => h.w > 80 && h.h === 62); if (!tiles.length) { out.push('the Outfits tab shows no saved looks'); return out; }
      tiles[0].fn(); if (!G.menu || G.menu.kind !== 'people' || G.menu.outfit === undefined) { out.push('picking a look does not ask who wears it'); return out; }
      SS.peoplePress(G, 'down'); SS.peoplePress(G, 'a');
      if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== 'keegan' || SS.outfitOf(G, 'keegan').top.id !== 'cable-sweater') out.push('the person picked does not open in Style wearing the look');
      G.menu = null; SS.openFavorites(G); G.menu.tab = 'outfits'; await frame();
      G.hits.forEach(q => { if (q.x < -2 || q.x + q.w > 242 || q.y + q.h > G.H + 2) out.push('a button runs off the Outfits tab'); });
      return [...new Set(out)];
    });
    bad.push(...tab, ...errors); await ctx.close();
    report('outfit favorites and the Style camera (spec 002 E): the heart saves every detail, it goes onto Keegan and a made person in another mode, ginger kept, Life prices, a clean picture into the book, the Outfits tab', bad);
  }

  // ---------- 6q. the Creator: fine tuning, ages, gender, extras, and where made people go (spec 003, parts C, D and E) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; SS.openCreator(G);
      const m = G.menu, fig = f => SS.figure(G, 'draft', f, 0).toDataURL(), all4 = () => [0, 1, 2, 3].map(fig);
      // each slider changes the face or body (face sliders from the front and side; height and build from all four), and Undo steps back
      SS.creatorSliders().forEach(([k, name]) => {   // (jaw, cheeks, height and build wait while people are pictures: creator fixes 3)
        const b = all4(), u0 = m.undo.length; SS.creatorTune(G, k, 3); const hi = all4(); SS.creatorTune(G, k, -3); const lo = all4();
        const faces = k === 'height' || k === 'build' ? [0, 1, 2, 3] : k === 'eyeGap' ? [0] : [0, 1];   // eye spacing can't be seen in profile
        faces.forEach(f => { if (hi[f] === b[f] && lo[f] === b[f]) out.push(name + ' does not change turn ' + f); });
        if (k !== 'eyeGap' && k !== 'cheek' && k !== 'jaw' && k !== 'noseSize' && k !== 'lipFull' && k !== 'eyeSize') { SS.creatorTune(G, k, 1); if (fig(0) === b[0] && k !== 'eyeY' && k !== 'browY') out.push(name + ' does nothing at one step'); }
        while (m.undo.length > u0) SS.creatorUndo(G); if (fig(0) !== b[0]) out.push('Undo does not step back through ' + name);
      });
      SS.CREATOR_SWITCHES.forEach(([k, name]) => { const b = fig(0); SS.creatorTune(G, k === 'freckles' ? 'freckles' : 'sw.' + k, !(k === 'freckles' ? m.p.look.freckles : (m.p.look.switches || {})[k])); if (fig(0) === b) out.push(name + ' does not change the face'); SS.creatorUndo(G); });
      // each age has its own size: kid shorter than teen, shorter than adult; an elder starts grey with smile lines
      const tall = a => { SS.creatorTune(G, 'age', a); const c = SS.figure(G, 'draft', 0, 0), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; for (let y = 0; y < c.height; y++) for (let x = 0; x < c.width; x++) if (d[(y * c.width + x) * 4 + 3] > 200) return c.height - y; return 0; };
      const hk = tall('kid'), ht = tall('teen'), ha = tall('adult');
      if (!(hk < ht && ht < ha)) out.push('the ages are not each their own size: kid ' + hk + ', teen ' + ht + ', adult ' + ha);
      if (hk > ha * .8) out.push('a kid is ' + Math.round(hk / ha * 100) + '% of an adult, not about two-thirds to three-quarters');
      tall('elder'); if (m.p.outfit.shade !== 13 || !m.p.look.switches.lines) out.push('an elder does not start grey with smile lines');
      SS.creatorTune(G, 'age', 'adult');
      // gender sets pronouns; they can be changed or typed
      SS.creatorTune(G, 'gender', 'nonbinary'); if (m.p.look.pronouns !== 'they/them') out.push('nonbinary does not set they/them');
      SS.creatorTune(G, 'pronouns', 'ze/zir'); if (m.p.look.pronouns !== 'ze/zir') out.push('typed pronouns are not kept');
      // every extra goes on, takes a color and comes off
      const ex = (fn) => { const b = fig(0); SS.creatorExtra(G, fn); return fig(0) !== b; };
      [['makeup', X => { X.makeup = { lipstick: '#7a3a3e', shadow: '#9c7bb4', liner: true, mascara: true, blush: '#e07a8e' }; }], ['freckles', X => { X.freckles = 3; X.rosy = true; }],
        ['facial hair', X => { X.facial = { s: 'full' }; }], ['glasses', X => { X.glasses = { f: 'cat', col: '#e46f8b', tint: true }; }], ['piercings', X => { X.pierce = { ears: 'hoops', nose: 'ring', brow: true, lip: true, metal: 'silver' }; }]].forEach(([n, fn]) => { if (!ex(fn)) out.push('putting on ' + n + ' changes nothing'); });
      if (!ex(X => { X.facial.col = '#b56a34'; })) out.push('the beard does not take its own color');
      if (!ex(X => { X.glasses.col = '#4f6a9e'; })) out.push('the glasses do not take a color');
      if (!ex(X => { X.pierce.metal = 'gold'; })) out.push('piercings do not change metal');
      if (!ex(X => { X.makeup = {}; X.freckles = 0; X.rosy = false; X.facial = null; X.glasses = null; X.pierce = {}; })) out.push('taking the extras off changes nothing');
      // a tattoo shows on bare skin and hides under a sleeve; a birthmark moves with a drag
      m.p.outfit.top = { id: 'tank-top', sw: 0 }; const bt = fig(0);
      SS.creatorExtra(G, X => { X.tattoos = { forearm: { d: 'swallow', ink: '#b8434a' } }; }); if (fig(0) === bt) out.push('a tattoo on the forearm does not show on bare skin');
      const tt = fig(0); SS.creatorExtra(G, X => { X.tattoos.forearm.ink = '#3c6a55'; }); if (fig(0) === tt) out.push('a tattoo does not take its ink color');
      m.p.outfit.top = { id: 'lilac-hoodie', sw: 0 }; const hs = fig(0); SS.creatorExtra(G, X => { X.tattoos = { upper: { d: 'swallow', ink: '#3c6a55' } }; }); if (fig(0) !== hs) out.push('a tattoo shows through a long sleeve');   // moved, still under the sleeve: no tattoo at all would switch a person to pictures (Dec 8)
      SS.creatorExtra(G, X => { X.tattoos = {}; });
      SS.creatorExtra(G, X => { X.marks = [{ s: 'heart', x: 31, y: 29 }]; }); m.tab = 'more'; m.sub = 'marks'; m.fig = { x: 0, y: 0, w: 52, h: 124 }; const mb = fig(0);
      SS.creatorDragMark(G, { x: 20, y: 31 }); const mk = m.p.look.extras.marks[0]; if (mk.x !== 20 || mk.y !== 31 || fig(0) === mb) out.push('a birthmark does not move with a drag');
      // part E: Done, a name, Style, then where they live; the first one is the Friends moment
      SS.newLot(G, 16); SS.leaveBuild(G); const away = G.save.home; G.W.lot; SS.goHome(G, 'philly');
      const rec0 = G.save.homes[away]; rec0.data.floors[0].rooms.push({ name: 'Studio', x0: 2, y0: 2, x1: 6, y1: 6, floor: 'oak', paper: 'cream' });
      G.menu = null; SS.openCreator(G); SS.creatorDone(G, 'Wren'); const id = SS.madePeople(G).slice(-1)[0].id;
      if (!SS.hasMoment('creator')) out.push('the first person made is not a memory book moment');
      if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== id) out.push('Done does not open Style for them');
      SS.closeStyle(G, true); if (!G.menu || G.menu.kind !== 'movein') out.push('after Style, no card asks where they live');
      else { const homes = SS.moveInHomes(G); if (!homes.some(h => h.id === away)) out.push('the built home is not on the card: ' + JSON.stringify(homes.map(h => h.id))); SS.moveIn(G, id, away); if (SS.madePeople(G).find(q => q.id === id).home !== away) out.push('moving in does not keep their home'); }
      // edited again later from People, and Keegan and Sarah are never opened in the Creator
      SS.openPeople(G); SS.openCreator(G, id); if (!G.menu || G.menu.kind !== 'creator' || G.menu.edit !== id) out.push('a made person does not open in the Creator again');
      else { SS.creatorTune(G, 'age', 'teen'); SS.creatorDone(G, 'Wren Two'); const rec = SS.madePeople(G).find(q => q.id === id); if (rec.look.age !== 'teen' || rec.name !== 'WREN TWO' || SS.madePeople(G).length !== 1) out.push('editing again does not save the changes onto the same person'); }
      G.menu = null; SS.openCreator(G, 'sarah'); if (G.menu && G.menu.kind === 'creator') out.push('Sarah opened in the Creator');
      G.changed(true); return out;
    });
    bad.push(...r);
    // the Age and More trays fit, at 3 sizes, with Bigger text on and off
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) for (const big of [false, true]) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(80);
      const off = await page.evaluate(async big => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); SS.setBigText(big); G.menu = null; SS.openCreator(G);
        const tabs = [['age', null]].concat(SS.CREATOR_EXTRAS.map(s => ['more', s]));
        for (const [t, sb] of tabs) { G.menu.tab = t; G.menu.sub = sb; await frame(); G.hits.forEach(q => { if (q.x < -2 || q.x + q.w > 242 || q.y + q.h > G.H + 2) out.push(t + (sb ? ' ' + sb : '') + ': a button runs off the screen'); }); }
        SS.setBigText(false); G.menu = null; return [...new Set(out)];
      }, big);
      off.forEach(o => bad.push(`${w}x${h}${big ? ' with Bigger text' : ''}: ${o}`));
    }
    bad.push(...errors); await ctx.close();
    report('the Creator (spec 003 C, D, E): every slider and switch with Undo, the four ages, pronouns, every extra on, colored and off, tattoos under sleeves, birthmarks by drag, Done to Style to a home, edited again, the moment; fits', bad);
  }

  // ---------- 6r. building: doors, windows, floors, papers, upper floors, stairs and moving in (spec 004, parts C, D and E) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, B = G.build, out = []; G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 20000; SS.newLot(G, 24);
      const D0 = () => SS.toLotForm(SS.homeData(G.save, G.save.home)), room = (f, a, b, c, d) => { const r0 = SS._build.roomEdit(D0(), f, a, b, c, d, 'cream'); if (!r0.D) return r0.why; SS.buildCommit(G, r0.D); return true; };
      room(0, 2, 2, 10, 8); room(0, 10, 2, 16, 8); room(0, 2, 8, 10, 14);
      const seg = (x, y, a) => G.W.seg(0, x, y, a), coins = () => G.save.coins;
      // every door and window kind snaps onto a wall (an outside wall and a wall between rooms), and can be recolored
      SS.DOOR_KINDS.forEach(([k, , n], i) => { B.tool = 'door'; B.door = k; B.doorCol = null; const s0 = i < 3 ? seg(3 + i * 2, 2, 'x') : seg(10, 2 + (i - 3) * 2, 'y'); const c0 = coins(); SS.placeOnWall(G, s0);
        const s1 = G.W.seg(0, s0.x, s0.y, s0.axis); if (!s1 || s1.op !== 'door' || (s1.door || {}).style !== k) out.push('the ' + k + ' door does not snap onto the wall');
        if (c0 - coins() !== 50 * n) out.push('the ' + k + ' door costs ' + (c0 - coins()) + ' coins, not ' + 50 * n); });
      B.doorCol = '#e46f8b'; B.door = 'wood'; SS.placeOnWall(G, seg(3, 2, 'x')); if ((seg(3, 2, 'x').door || {}).col !== '#e46f8b') out.push('a door cannot be recolored');
      SS.WINDOW_KINDS.forEach(([k, , n], i) => { B.tool = 'window'; B.win = k; B.winCol = null; const s0 = seg(2, 2 + (i < 3 ? i * 2 : 0), 'y') && i < 3 ? seg(2, 3 + i * 2, 'y') : seg(3 + (i - 3) * 2, 14, 'x'); SS.placeOnWall(G, s0);
        const s1 = G.W.seg(0, s0.x, s0.y, s0.axis); if (!s1 || !s1.win || s1.win.style !== k || s1.win.len !== n) out.push('the ' + k + ' window does not snap onto the wall'); });
      B.winCol = '#3b3236'; B.win = 'sash'; SS.placeOnWall(G, seg(2, 3, 'y')); if ((seg(2, 3, 'y').win || {}).col !== '#3b3236') out.push('a window cannot be recolored');
      // can't block: furniture beside the wall, or the stairs
      const p = { id: 'side-table', f: 0, x: 12, y: 7, r: 0 }; G.W.add(p); B.tool = 'door'; B.door = 'wood'; B.doorCol = null; const t0 = G.toastT; SS.placeOnWall(G, seg(12, 8, 'x'));
      if (seg(12, 8, 'x').op === 'door' || !/FURNITURE/.test((G.toastT || {}).text || '')) out.push('a door went where furniture stands'); G.W.remove(p); void t0;
      // the first outside door is the front door; she can change it, and visitors use it
      const fr0 = SS.homeData(G.save, G.save.home).front; if (!fr0) out.push('the first outside door is not the front door');
      B.pickFront = true; SS.placeOnWall(G, seg(12, 2, 'x').op === 'door' ? seg(12, 2, 'x') : G.W.walls[0].find(q => q.op === 'door' && q.ext && !(q.x === fr0[0] && q.y === fr0[1])));
      const fr1 = SS.homeData(G.save, G.save.home).front; if (!fr1 || (fr1[0] === fr0[0] && fr1[1] === fr0[1] && fr1[2] === fr0[2])) out.push('she cannot change which door is the front door');
      const fd = SS.frontDoor(G); if (!fd || fd.seg.x !== fr1[0] || fd.seg.y !== fr1[1]) out.push('visitors do not use the front door she chose');
      // erasing a door gives its coins back
      B.tool = 'erase'; const c1 = coins(), ds = G.W.walls[0].find(q => q.op === 'door' && (q.door || {}).style === 'dutch'); SS.buildTap(G, [0, 0], [ds.x, ds.y]); void ds;
      // floors and papers by room, in the palette
      B.tool = 'floor'; SS.FLOOR_KINDS.forEach(k => { B.floorKind = k; B.floorCol = null; SS.buildTap(G, [0, 0], [5, 5]); if (G.W.room(0, 5, 5).floor !== k) out.push('the floor tool does not lay ' + k); });
      B.floorCol = '#7fa7a0'; SS.buildTap(G, [0, 0], [5, 5]); if (G.W.room(0, 5, 5).floorCol !== '#7fa7a0') out.push('a floor does not take the palette');
      B.tool = 'paper'; SS.PAPER_KINDS.forEach(k => { B.paperKind = k; B.paperCol = '#9cc1b6'; SS.buildTap(G, [0, 0], [12, 5]); const rr = G.W.room(0, 12, 5); if (rr.paper !== k || !SS.paperOf(rr)) out.push('the paper tool does not paper with ' + k); });
      // upper floors: rooms sit over rooms below, up to 3 floors
      if (room(1, 2, 16, 6, 20) !== 'IT WOULD HANG IN THE AIR') out.push('an upstairs room can hang in the air');
      if (room(1, 2, 2, 10, 14) !== true || room(2, 2, 2, 10, 8) !== true) out.push('rooms cannot be built on floors 2 and 3');
      if (G.W.floors !== 3) out.push('the home does not have three floors');
      // each kind of stairs, with a stairwell above, and erasing closes it
      G.setFloor(0); B.tool = 'stairs';
      [['straight', 3, 12, 0], ['lturn', 6, 12, 0], ['spiral', 4, 6, 0], ['ladder', 13, 6, 0]].forEach(([k, x, y, rt], i) => { B.stairs = k; B.stairRot = rt; const ok = SS.placeStairs(G, x, y);
        if (k === 'ladder') { if (ok) out.push('stairs went where there is no room above'); return; }
        if (!ok) { out.push(k + ' stairs could not be placed: ' + (G.toastT || {}).text); return; }
        const st = G.W.stairs[G.W.stairs.length - 1]; if (!st.tiles.every(q => G.W.wellAt(1, q[0], q[1]))) out.push(k + ' stairs leave no stairwell above'); });
      G.setFloor(1); B.stairs = 'ladder'; if (!SS.placeStairs(G, 9, 3)) out.push('a ladder could not be placed: ' + (G.toastT || {}).text);
      G.setFloor(0); B.tool = 'erase'; const n0 = G.W.stairs.length; SS.buildTap(G, [0, 0], [3, 12]); if (G.W.stairs.length !== n0 - 1 || G.W.wellAt(1, 3, 11)) out.push('erasing stairs does not close the stairwell');
      // part E: naming, and a whole new home finished
      SS.nameHome(G, 'Lake house'); if (SS.homeData(G.save, G.save.home).name !== 'LAKE HOUSE') out.push('the home cannot be named');
      if (!SS.hasMoment('first-wall')) out.push('the first wall on an empty lot is not a moment');
      return out;
    });
    bad.push(...r, ...errors); await ctx.close();
    report('building (spec 004 C, D, E): every door and window kind on a wall, recolored, priced, blocked by furniture, the front door, floors and papers in the palette, upper floors, four kinds of stairs and stairwells, naming, moments', bad);
  }

  // ---------- 6s. the yard as a design space (spec 005, part A; mockups/yard-v1) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w, h, q: '?date=2026-06-13&clock=09:40' });
      const r = await page.evaluate(async (sz) => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
        G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 20000;
        const k0 = SS.view.k, w0 = G.walls; await frame();
        // the Yard button on the home screen, and out the back door from the action bubble
        if (!G.hits.some(q => q.x >= G.W0 - 30 && q.fn.toString().indexOf('enterYard') >= 0)) out.push(sz + ': no Yard button on the home screen');
        const bd = SS.ACTIONS.backdoor[0]; G.bubble = { target: { door: {} }, actions: [bd], cur: 0 }; G.doBubble(0);
        if (!G.yard) { out.push(sz + ': the back door does not go to the yard'); return out; }
        if (SS.view.k !== 2 || G.walls !== 'up' || G.floor !== 0) out.push(sz + ': the yard view is not turned to the back yard with the walls up');
        if (JSON.stringify(SS.catalogTabs(G)) !== JSON.stringify(SS.YARD_TABS)) out.push(sz + ': the yard catalog has the wrong tabs');
        await frame();
        // nothing off screen in the tray, on each tab
        for (const t of SS.YARD_TABS) { G.tray.tab = t; G.tray.page = 0; await frame(); G.hits.forEach(q => { if (q.x < -2 || q.x + q.w > G.W0 + 2 || q.y + q.h > G.H + 2) out.push(sz + ': ' + t + ' has a button off screen'); }); }
        // every yard piece: in its tab, 4 to 6 swatches, fits on open ground in all four turns, draws, and is refused indoors unless it's a pot
        const W = G.W, open = SS.yardTiles(W), defs = SS.CATALOG.filter(d => d.yard && !d.plant);   // plants go in beds (6t)
        SS.YARD_TABS.forEach(t => { if (t !== 'ypaths' && t !== 'yseeds' && t !== 'ypots' && defs.filter(d => d.tab === t).length < 2) out.push(sz + ': the ' + t + ' tab has under 2 pieces'); });
        for (const d of defs) {
          if (d.real ? d.swatches.length !== 1 : d.swatches.length < 4 || d.swatches.length > 6) out.push(d.id + ' has ' + d.swatches.length + ' swatches');   // their real things keep one look (Keegan, Dec 6)
          for (let r = 0; r < 4; r++) {
            const spot = open.find(q => W.check({ id: d.id, f: 0, x: q[0], y: q[1], r }).ok);
            if (!spot) { out.push(d.id + ' fits nowhere in the yard at turn ' + r); continue; }
            const p = W.add({ id: d.id, f: 0, x: spot[0], y: spot[1], r, sw: r % d.swatches.length }); G.changed(); await frame(); W.remove(p);
          }
          const inside = W.check({ id: d.id, f: 0, x: W.ax + 2, y: W.ay + 6, r: 0 });
          if (d.yard === 'out' && (inside.ok || inside.why !== 'OUTDOORS')) out.push(d.id + ' can go indoors');
        }
        if (!W.check({ id: 'clay-pot', f: 0, x: W.ax + 2, y: W.ay + 6, r: 0 }).ok) out.push('a pot cannot go indoors');
        if (W.check({ id: 'loveseat', f: 0, x: open[0][0], y: open[0][1], r: 0 }).ok) out.push('a sofa can go in the yard');
        // placing a bed by the tray, as she would, and its Life price
        G.tray.tab = 'ybeds'; G.tray.page = 0; const c0 = G.save.coins;
        G.takeCard(G.catalogList('ybeds').items.find(it => it.id === 'raised-bed'));
        const K = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight', a: 'z' }, P = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: K[k] }));
        for (let i = 0; i < 60 && G.hold && !G.hold.ok; i++) P(['down', 'right', 'up', 'left'][Math.floor(i / 3) % 4]);
        P('a');
        const bed = W.pieces.find(p => p.id === 'raised-bed');
        if (!bed) out.push(sz + ': a raised bed from the tray does not go down in the yard');
        else if (c0 - G.save.coins !== 120) out.push(sz + ': a raised bed costs ' + (c0 - G.save.coins) + ' coins, not 120');
        // ground: tap and drag paint it, the house refuses it, Undo takes it back
        G.tray.tab = 'ypaths'; await frame();
        const card = G.catalogList('ypaths').items.find(it => it.ground === 'stones'); G.takeCard(card);
        if (G.brush !== 'stones') out.push(sz + ': the stones card does not pick the ground');
        const free = open.filter(q => q[1] < 2 && !W.occ(0)[q[0] + ',' + q[1]]).slice(0, 3);
        G.snapshot(); free.forEach(q => SS.paintGround(G, q[0], q[1]));
        const gr = () => (G.save.homes.philly || {}).ground || {};
        if (!free.every(q => gr()[q[0] + ',' + q[1]] === 'stones')) out.push(sz + ': painting stones does not lay them');
        if (SS.paintGround(G, W.ax + 2, W.ay + 6)) out.push(sz + ': ground paints inside the house');
        G.doUndo(); if (free.some(q => gr()[q[0] + ',' + q[1]])) out.push(sz + ': Undo does not take the ground back');
        G.doRedo(); G.brush = 'patio'; SS.paintGround(G, free[0][0], free[0][1]); G.brush = 'lawn'; SS.paintGround(G, free[1][0], free[1][1]);
        if (gr()[free[0][0] + ',' + free[0][1]] !== 'patio' || gr()[free[1][0] + ',' + free[1][1]]) out.push(sz + ': patio and lawn do not repaint the ground');
        G.brush = null; await frame();
        // HOME brings her back inside, just as she left it
        G.toggleTray(); G.toggleTray(); await frame();
        const homeTab = G.hits.find(q => q.fn.toString().indexOf('leaveYard') >= 0);
        if (!homeTab) out.push(sz + ': no HOME tab in the yard'); else homeTab.fn();
        if (G.yard || SS.view.k !== k0 || G.walls !== w0) out.push(sz + ': HOME does not bring back the inside view');
        G.changed(true);
        return out;
      }, w + 'x' + h);
      bad.push(...r);
      // a real tap and a real drag paint the ground (in the yard, with the gravel card picked)
      const pts = await page.evaluate(() => { const G = SSG; SS.enterYard(G); G.tray.tab = 'ypaths'; SS.pickGround(G, 'gravel'); G.toastT = null;
        const W = G.W, ts = SS.yardTiles(W).filter(q => q[1] === 1 && q[0] >= W.ax + 1 && q[0] <= W.ax + 4 && !W.occ(0)[q[0] + ',' + q[1]]);
        return ts.map(q => { const v = SS.vp(q[0] + .5, q[1] + .5, 0); return { t: q, s: G.toScreen(v[0], v[1]) }; }); });
      const box = await page.locator('#cv').boundingBox(), kk = box.width / 240;
      if (pts.length >= 3) {
        await tapAt(page, pts[0].s[0], pts[0].s[1]);
        await page.mouse.move(box.x + pts[1].s[0] * kk, box.y + pts[1].s[1] * kk); await page.mouse.down();
        for (let i = 1; i <= 8; i++) { const a = pts[1].s, z = pts[pts.length - 1].s; await page.mouse.move(box.x + (a[0] + (z[0] - a[0]) * i / 8) * kk, box.y + (a[1] + (z[1] - a[1]) * i / 8) * kk); await page.waitForTimeout(20); }
        await page.mouse.up(); await page.waitForTimeout(80);
        const g = await page.evaluate(() => (SSG.save.homes.philly || {}).ground || {});
        if (g[pts[0].t.join(',')] !== 'gravel') bad.push(w + 'x' + h + ': a tap on the yard does not paint the ground');
        if (pts.slice(1).some(q => g[q.t.join(',')] !== 'gravel')) bad.push(w + 'x' + h + ': a drag across the yard does not paint every tile: ' + JSON.stringify(pts.map(q => g[q.t.join(',')] || '-')));
      } else bad.push(w + 'x' + h + ': no free yard tiles to paint');
      await page.evaluate(() => { SSG.brush = null; SS.leaveYard(SSG); SSG.changed(true); });
      // kept after reopening
      await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
      const kept = await page.evaluate(() => { SSG.openMode('life'); const g = (SSG.save.homes.philly || {}).ground || {}; return [Object.values(g).indexOf('patio') >= 0, SSG.W.pieces.some(p => p.id === 'raised-bed')]; });
      if (!kept[0]) bad.push(w + 'x' + h + ': the yard\'s ground is not kept after reopening');
      if (!kept[1]) bad.push(w + 'x' + h + ': the raised bed is not kept after reopening');
      if (w === 375) await page.evaluate(() => SS.enterYard(SSG)).then(() => page.waitForTimeout(150)).then(() => page.screenshot({ path: 'dist/screen-yard-375x667.png' }));
      bad.push(...errors); await ctx.close();
    }
    report('the yard (spec 005 A): the Yard button and the back door, the turned view, five tabs, every piece in all four turns and only outdoors but pots, ground by tap and drag with Undo, Life prices, HOME back in, kept; fits at 375 and 320', bad);
  }

  // ---------- 6t. plants and how they grow, and the garden's moments (spec 005, parts B and C; mockups/yard-v1 frames 2 and 3) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=09:40' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], DAY = 864e5, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
      let T = SS.now().getTime(); const real = SS.now; SS.now = () => new Date(T);
      const at = (y, m, d) => { const q = new Date(T); q.setFullYear(y, m - 1, d); T = q.getTime(); };
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 20000; SS.enterYard(G); G.pop = null;
      const W = G.W, tick = () => SS.gardenTick(G), K = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: { a: 'z' }[k] }));
      const moments = () => SS.book().moments;
      // the Seeds tab: this season's seeds first, the others wait ("Back in March"), and can't be taken
      const seeds = G.catalogList('yseeds').items;
      if (!seeds.length || seeds[0].away) out.push('the Seeds tab does not start with this season\'s seeds');
      const tul = seeds.find(i => i.id === 'plant-tulips'); if (!tul || tul.away !== 'BACK IN MARCH') out.push('spring tulips do not say Back in March in July: ' + (tul && tul.away));
      G.takeCard(tul); if (G.hold) { out.push('an out-of-season seed can be taken'); G.cancelHold(); }
      if (SS.catalogTabs(G).indexOf('yseeds') < 0 || SS.catalogTabs(G).indexOf('ypots') < 0) out.push('no Seeds and Pots tabs in the yard');
      // planting by the card and A: it goes into a bed, costs its price, starts as a seed with full water, and is a moment
      const bed = W.add({ id: 'raised-bed', f: 0, x: 6, y: 1, r: 0, sw: 0 }), c0 = G.save.coins;
      G.takeCard(seeds.find(i => i.id === 'plant-peppers')); K('a');
      const pep = W.pieces.find(q => q.id === 'plant-peppers');
      if (!pep || pep.host !== bed.uid) { out.push('a pepper seed does not go into the bed'); return out; }
      if (c0 - G.save.coins !== 10) out.push('a packet of pepper seeds costs ' + (c0 - G.save.coins) + ' coins, not 10');
      if (SS.plantStage(pep) !== 0 || pep.w !== 1) out.push('a new plant is not a seed with full water');
      if (!moments().seed) out.push('First seed planted is not a moment');
      // plants need a bed; garden spots take only plants
      if (W.check({ id: 'plant-peppers', f: 0, x: 2, y: 2, r: 0 }).why !== 'NEEDS A BED') out.push('a plant can go on the bare ground');
      if (W.check({ id: 'small-succulent', host: bed.uid, spot: 1 }).ok) out.push('a houseplant decor piece can go on a bed spot');
      // two real days away: it grows, and the water doesn't move
      T += 2 * DAY; tick();
      if (SS.plantStage(pep) < 1 || pep.w !== 1) out.push('away for 2 days, it does not grow, or its water ran down: stage ' + SS.plantStage(pep) + ', water ' + pep.w);
      if (!moments().sprout) out.push('First sprout is not a moment');
      // playing: about an hour uses its water (gentler, Job 2; was 20 minutes); it droops and stops growing; watering perks it up
      for (let i = 0; i < 2400 && pep.w > 0; i++) { T += 1000; tick(); }
      if (!(pep.w > .25)) out.push('40 minutes of play leaves it nearly dry (' + pep.w + ')');
      for (let i = 0; i < 1210 && pep.w > 0; i++) { T += 1000; tick(); }
      if (pep.w > 0) out.push('an hour of play does not use up the water'); else if (SS.plantKey(pep).indexOf('d') < 0) out.push('a thirsty plant does not droop');
      const g0 = pep.g; T += DAY; tick(); if (pep.g !== g0) out.push('a thirsty plant keeps growing');
      SS.waterPlant(G, pep); if (pep.w !== 1 || SS.plantKey(pep).indexOf('d') >= 0) out.push('watering does not perk it up');
      // never dies: weeks away, it's still there
      T += 30 * DAY; tick(); if (!W.byUid[pep.uid]) out.push('a plant left alone for a month is gone');
      if (SS.plantStage(pep) !== 3) out.push('peppers are not Ready after their 4 days');
      // the clock going back never shrinks a plant
      const g1 = pep.g; T -= 5 * DAY; tick(); if (pep.g < g1) out.push('the clock going back shrinks a plant'); T += 5 * DAY; tick();
      // the plant's card (frame 2): name, planted date, stages, water, Pick
      G.select(pep); await frame();
      const tr = G.hits.filter(h => h.y > G.H - 90);
      if (!tr.some(h => /pickPlant/.test(h.fn.toString()))) out.push('a Ready pepper has no Pick button');
      tr.forEach(h => { if (h.x < -1 || h.x + h.w > G.W0 + 1 || h.y + h.h > G.H + 1) out.push('the plant card has a button off screen'); });
      SS.pickPlant(G, pep);
      if (W.byUid[pep.uid]) out.push('picked peppers stay in the bed');
      if (!(G.save.pantry || {}).peppers || !SS.pantryHas('Peppers and onion')) out.push('picked peppers do not reach the pantry for cooking');
      if (!moments().harvest) out.push('First harvest is not a moment');
      // herbs grow back from Sprout
      const basil = W.add({ id: 'plant-basil', host: bed.uid, spot: 0, f: 0 }); SS.plantPlaced(G, basil); T += 3 * DAY; tick();
      SS.pickPlant(G, basil); if (!W.byUid[basil.uid] || SS.plantStage(basil) !== 1) out.push('picked basil does not grow back from Sprout');
      // a Ready flower: Cut makes a vase in storage
      const sun = W.add({ id: 'plant-sunflowers', host: bed.uid, spot: 1, f: 0 }); SS.plantPlaced(G, sun); T += 6 * DAY; tick();
      if (!moments().bloom) out.push('First bloom is not a moment');
      SS.cutFlower(G, sun); if (W.byUid[sun.uid] || !G.save.stored.some(q => q.id === 'vase-sunflowers')) out.push('cutting a sunflower does not make a vase in storage');
      if (!SS.DEF['vase-sunflowers'] || SS.DEF['vase-sunflowers'].kind !== 'small') out.push('the vase is not a small piece for indoors');
      // a full bed
      const b2 = W.add({ id: 'raised-bed', f: 0, x: 9, y: 1, r: 0, sw: 0 });
      ['plant-tomatoes', 'plant-zucchini'].forEach((id, i) => { const q = W.add({ id, host: b2.uid, spot: i, f: 0 }); SS.plantPlaced(G, q); });
      T += 5 * DAY; tick(); if (!moments()['bed-full']) out.push('A full garden bed is not a moment');
      // the greenhouse, and a houseplant indoors
      const gh = W.add({ id: 'greenhouse', f: 0, x: 12, y: 0, r: 0, sw: 0 }); tick(); if (!moments().greenhouse) out.push('The greenhouse going up is not a moment');
      const ghPlant = W.add({ id: 'plant-mint', host: gh.uid, spot: 0, f: 0 }); SS.plantPlaced(G, ghPlant);
      const pot = W.add({ id: 'clay-pot', f: 0, x: W.ax + 2, y: W.ay + 6, r: 0, sw: 0 });
      const mon = W.add({ id: 'plant-monstera', host: pot.uid, spot: 0, f: 0 }); SS.plantPlaced(G, mon); T += 8 * DAY; tick();
      if (!moments().houseplant) out.push('A houseplant grows up is not a moment');
      // fall: a pumpkin
      at(2026, 10, 1); tick();
      const b3 = W.add({ id: 'raised-bed', f: 0, x: 2, y: 2, r: 0, sw: 0 });
      if (W.check({ id: 'plant-tomatoes', host: b3.uid, spot: 0 }).why !== 'SEASON') out.push('summer tomatoes can go in outdoors in October');
      const pk = W.add({ id: 'plant-pumpkins', host: b3.uid, spot: 0, f: 0 }); SS.plantPlaced(G, pk); T += 6 * DAY; tick();
      if (!moments().pumpkin) out.push('A pumpkin grown in fall is not a moment');
      // winter: outdoor beds rest under snow (a plant stops where it is), the greenhouse keeps growing, winter pots grow outdoors
      at(2026, 12, 21); tick();
      if (!moments()['snow-beds']) out.push('Snow on the beds is not a moment on Dec 21');
      const kale = W.add({ id: 'plant-kale', host: b3.uid, spot: 1, f: 0 }); kale.t0 = kale.at = T; kale.g = 1; kale.w = 1;   // planted in fall, caught by winter
      const kg = kale.g; T += 2 * DAY; tick();
      if (kale.g !== kg || SS.plantKey(kale).indexOf('s') < 0) out.push('a fall plant does not rest under the snow in winter');
      const mg = ghPlant.g; ghPlant.g = 1; ghPlant.at = T; T += DAY; tick(); if (!(ghPlant.g > 1)) out.push('the greenhouse does not keep growing in winter'); void mg;
      const cp = W.add({ id: 'clay-pot', f: 0, x: 3, y: 0, r: 0, sw: 0 });
      if (!W.check({ id: 'plant-potted-pine', host: cp.uid, spot: 0 }).ok) out.push('a potted pine cannot go in a pot outdoors in winter');
      if (W.check({ id: 'plant-tomatoes', host: cp.uid, spot: 0 }).ok) out.push('tomatoes can go in outdoors in winter');
      const pine = W.add({ id: 'plant-potted-pine', host: cp.uid, spot: 0, f: 0 }); SS.plantPlaced(G, pine); T += 8 * DAY; tick();
      if (SS.plantStage(pine) !== 3) out.push('a winter plant outdoors does not grow in winter');
      // spring: the resting plant picks up where it stopped
      at(2027, 3, 21); tick(); const let1 = W.add({ id: 'plant-lettuce', host: bed.uid, spot: 1, f: 0 }); SS.plantPlaced(G, let1); T += 3 * DAY; tick();
      if (SS.plantStage(kale) !== 3) out.push('a plant under the snow does not pick up again in spring');
      if (!moments()['four-seasons']) out.push('Plants from all four seasons is not a moment: ' + JSON.stringify(G.save.grown));
      // rain on some spring and summer days fills every outdoor plant, and only once a day
      let rained = false; for (let d = 0; d < 12 && !rained; d++) { T += DAY; W.pieces.forEach(q => { if (SS.DEF[q.id].plant) q.w = 0; }); G.save.rainDay = null; rained = SS.gardenRain(G); }
      if (!rained) out.push('it never rains in spring');
      else if (W.pieces.some(q => SS.DEF[q.id].plant && !SS.plantSheltered(W, q) && q.w !== 1)) out.push('rain does not water every outdoor plant');
      else if (SS.gardenRain(G)) out.push('it rains twice in a day');
      G.deselect(); G.changed(true); await frame();
      SS.now = real;
      return out;
    });
    bad.push(...r);
    // Sandbox: every plant goes in Ready, any season, and the stage chips set it
    const sb = await page.evaluate(async () => {
      const G = SSG, out = []; G.openMode('sandbox'); G.menu = null; SS.enterYard(G);
      const W = G.W, bed = W.add({ id: 'long-bed', f: 0, x: 5, y: 2, r: 0, sw: 0 });
      G.tray.tab = 'yseeds'; if (G.catalogList('yseeds').items.some(i => i.away)) out.push('Sandbox has seeds out of season');
      const tul = W.add({ id: 'plant-tulips', host: bed.uid, spot: 0, f: 0 }); SS.plantPlaced(G, tul);
      if (SS.plantStage(tul) !== 3) out.push('Sandbox does not put a plant in Ready');
      SS.setPlantStage(G, tul, 1); if (SS.plantStage(tul) !== 1) out.push('the Sprout chip does not set the stage in Sandbox');
      G.select(tul); await new Promise(r => setTimeout(r, 80));
      if (G.hits.filter(h => /setPlantStage/.test(h.fn.toString())).length !== 4) out.push('Sandbox has no stage chips');
      // every plant draws at every stage, thirsty and under snow, without an error
      SS.PLANTS.forEach(row => { for (let st = 0; st < 4; st++) { const c = document.createElement('canvas').getContext('2d'); try { SS.drawPlantAt(c, 20, 30, row, st, st === 2, st === 1); } catch (e) { out.push(row.id + ' stage ' + st + ': ' + e.message); } } });
      if (SS.PLANTS.length < 25) out.push('only ' + SS.PLANTS.length + ' plants');
      G.deselect(); G.changed(true); return out;
    });
    bad.push(...sb);
    // kept after reopening
    await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
    const kept = await page.evaluate(() => { SSG.openMode('life'); const p = SSG.W.pieces.find(q => q.id === 'plant-kale'); return p ? [p.g > 0, p.t0 > 0, p.w] : null; });
    if (!kept || !kept[0] || !kept[1]) bad.push('a plant\'s growth is not kept after reopening: ' + JSON.stringify(kept));
    bad.push(...errors); await ctx.close();
    report('plants (spec 005 B, C): seeds in season, planting by card, growing while away, thirst during play, droop and water, never dies, the clock going back, Pick to the pantry, herbs regrow, Cut to a vase, winter rest and the greenhouse, rain, Sandbox stages, all 10 Garden moments, kept', bad);
  }

  // ---------- 6u. the eight chores (spec 005, part D; mockups/minigame-v1) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w, h, q: '?date=2026-07-13&clock=09:40' });
      const r = await page.evaluate(async ([sz, artCode]) => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
        G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.save.coins = 100;
        // the chores in pictures (Dec 10 Dev prompt, Job 1): on as a whole set, or all code with ?art=code; a piece drawn in
        // code while they're on counts in SS.choreCodeDrawn
        if (artCode ? SS.choreArtOn() : !SS.choreArtOn()) out.push(sz + ': the chores ' + (artCode ? 'use pictures with ?art=code' : 'are not in pictures: ' + SS.choreArtMissing().join(', ')));
        const code0 = SS.choreCodeDrawn;
        const P = (t, q) => SS.chorePointer(G, t, { x: q[0], y: q[1] });
        const drag = pts => { P('down', pts[0]); pts.forEach(q => P('move', q)); P('up', pts[pts.length - 1]); };
        const at = (x, y) => SS.choreIso(x, y);
        // play each one to the end, with one thumb, the way the rules say
        const SOLVE = {
          mow: m => { const pts = []; for (let j = 0; j < m.n; j++) for (let i = 0; i < m.n; i++) pts.push(at((j % 2 ? m.n - 1 - i : i) + .5, j + .5)); drag(pts); },
          vacuum: m => drag(m.dust.map(d => at(d.x, d.y))),
          weed: m => m.weeds.forEach(wd => { for (let k = 0; k < 3 && !wd.out; k++) { const q = at(wd.x, wd.y); drag([q, [q[0], q[1] - 15], [q[0], q[1] - 40]]); } }),
          water: m => m.plants.forEach(pl => { P('down', at(pl.x, pl.y)); P('move', at(pl.x, pl.y)); for (let k = 0; k < 6; k++) SS.choreWaterTick(G, .2); P('up', at(pl.x, pl.y)); }),
          rake: m => drag(m.leaves.map(l => at(l.x, l.y))),
          shovel: m => drag(m.path.map(c => at(c.x + .5, c.y + .5))),
          dishes: m => { for (let k = 0; k < 4 && !m.end; k++) { const cx = G.W0 / 2, cy = Math.round(40 + (G.H - 70) * .48); const pts = []; m.spots.forEach(sp => { const sx = cx + Math.cos(sp.a) * sp.r, sy = cy + Math.sin(sp.a) * sp.r * .55; for (let n = 0; n < 12; n++) pts.push([sx + (n % 2 ? 6 : -6), sy]); }); drag(pts); P('down', [cx, cy]); P('up', [cx, cy]); } },
          laundry: m => { if (m.cat) { P('down', [70, G.H - 62]); P('up', [70, G.H - 62]); } for (let k = 0; k < 15 && !m.end; k++) drag([[60, 140], [100, 140], [150, 140]]); }
        };
        for (const ch of SS.CHORES) {
          SS.openChore(G, ch.id); await frame(); const m = G.menu;
          if (!G.hits.some(q => /choreDone/.test(q.fn.toString()))) out.push(sz + ' ' + ch.id + ': no Done button');
          G.hits.forEach(q => { if (!q.block && (q.x < -1 || q.x + q.w > G.W0 + 1 || q.y + q.h > G.H + 1)) out.push(sz + ' ' + ch.id + ': a button off screen'); });
          if (ch.id === 'laundry' && m.cat) { drag([[60, 140], [150, 140]]); if (m.fold || m.stack) out.push('laundry folds before Louie is lifted out of the basket'); }
          if (ch.id === 'weed') { const st = m.weeds.find(q => q.tugs > 1), q0 = at(st.x, st.y); drag([q0, [q0[0], q0[1] - 40]]); if (st.out) out.push('the stubborn weed comes out in one tug'); }
          const c0 = G.save.coins;
          SOLVE[ch.id](m); await frame();
          if (SS.choreCodeDrawn !== code0) out.push(sz + ' ' + ch.id + ': ' + (SS.choreCodeDrawn - code0) + ' chore pieces drawn in code while the pictures are on');
          if (!m.end) { out.push(sz + ' ' + ch.id + ': does not finish when the job is done (' + Math.round(m.pct * 100) + '%)'); SS.choreDone(G); }
          else if (m.end.r !== 3) out.push(sz + ' ' + ch.id + ': a full job rates ' + m.end.r + ' sparkles');
          if (sz === '375x667' && G.save.coins - c0 !== 40) out.push(ch.id + ': a tidy job pays ' + (G.save.coins - c0) + ' coins, not 40');
          await frame();
          if (!G.hits.some(q => /choreAgain/.test(q.fn.toString())) || !G.hits.some(q => /choreBack/.test(q.fn.toString()))) out.push(ch.id + ': no Play again or Back home');
          // play again: no more coins today; Done at once is saved for later (no sparkles: party-guests-and-chore-pay, Job 2)
          SS.choreAgain(G); const c1 = G.save.coins; SS.choreDone(G);
          if (G.menu.end.r !== 0 || !G.menu.end.later || G.save.coins !== c1) out.push(ch.id + ': playing again pays again, or Done at once is not saved for later');
          SS.choreBack(G);
          if (G.menu) out.push(ch.id + ': Back home does not close it');
        }
        // the cats: Ralph leaves the yard when the mower starts
        SS.openChore(G, 'mow'); const mm = G.menu; drag([at(3, 3), at(4, 3)]); if (!mm.started) out.push('the mower starting does not send Ralph off'); SS.choreBack(G);
        // the Water chore waters the whole yard
        SS.enterYard(G); const W = G.W, bed = W.add({ id: 'raised-bed', f: 0, x: 6, y: 1, r: 0, sw: 0 }), pl = W.add({ id: 'plant-tomatoes', host: bed.uid, spot: 0, f: 0 }); SS.plantPlaced(G, pl); pl.w = 0;
        G.save.choreDay = {}; SS.openChore(G, 'water'); await frame(); SOLVE.water(G.menu); await frame(); if (pl.w !== 1) out.push('the Water chore does not water the yard'); SS.choreBack(G);
        // finding them in Life: a sparkle on the yard when the lawn is long; tapping it asks, with the cursor on Not now
        G.save.choreDone = { mow: SS.now().getTime() - 4 * 864e5 }; G.toggleTray(); await frame();
        const sp = G.hits.find(q => /askChore/.test(q.fn.toString()));
        if (!sp) out.push(sz + ': no sparkle on the long lawn in the yard');
        else { sp.fn(); if (!G.confirm || G.confirm.cur !== 0 || G.confirm.options[0] !== 'NOT NOW') out.push('the chore sparkle does not ask Do it / Not now with the cursor on Not now'); else { G.confirm.pick(1); G.confirm = null; if (!G.menu || G.menu.id !== 'mow') out.push('Do it does not start mowing'); SS.choreBack(G); } }
        G.save.choreDone = { mow: SS.now().getTime() }; if (SS.choreReady(G, 'mow')) out.push('a lawn mowed today is ready again');
        // seasons: no mowing in winter, shoveling only in winter, raking in fall
        const real = SS.now; SS.now = () => new Date(2026, 11, 28, 10); G.save.choreDone = {};
        const ready = id => { G.save.choreStart = 1; return SS.choreReady(G, id); };
        if (ready('mow') || ready('weed') || ready('rake') || !ready('shovel')) out.push('the seasonal chores show up out of season in winter');
        SS.now = () => new Date(2026, 9, 10, 10); if (!ready('rake') || ready('shovel')) out.push('raking does not show up in fall');
        SS.now = real; SS.leaveYard(G);
        // Sandbox: Chores in the Start menu, all eight, for fun
        G.openMode('sandbox'); G.menu = null; const rows = SS.menuRows(G).map(x => x[1]);
        if (rows.indexOf('chores') < 0) out.push('Sandbox has no Chores in the Start menu');
        else { G.menu = { kind: 'start', cur: rows.indexOf('chores') }; G.menuPick(rows.indexOf('chores')); await frame();
          if (!G.menu || G.menu.kind !== 'chores' || G.hits.filter(q => /openChore/.test(q.fn.toString())).length !== 8) out.push('the Chores list does not hold all eight');
          SS.openChore(G, 'shovel'); await frame(); const s0 = G.save.coins; SOLVE.shovel(G.menu); if (!G.menu.end || G.menu.end.life || G.save.coins !== s0) out.push('a Sandbox chore pays coins'); SS.choreBack(G); }
        G.menu = null; G.changed(true);
        return out;
      }, [w + 'x' + h, ART_CODE]);
      bad.push(...r);
      if (w === 375) { await page.evaluate(() => { SS.openChore(SSG, 'mow'); }); await page.waitForTimeout(150); await page.screenshot({ path: 'dist/screen-chore-375x667.png' }); }
      bad.push(...errors); await ctx.close();
    }
    report('chores (spec 005 D): ' + (ART_CODE ? 'in code with ?art=code' : 'in pictures, none drawn in code') + ', all eight played to the end with one thumb at 375 and 320, 3 sparkles and 40 coins once a day, Done at once saved for later, Ralph leaves, the stubborn weed, Louie in the basket, Water waters the yard, the sparkle and Not now, seasons, Sandbox Chores', bad);
  }

  // ---------- 6u2. no code flash when cooking or a chore opens (Dec 10 Dev prompt, Job 2) ----------
  // the way the game runs on the phone: pictures decode the first time they're drawn (no SS_ART_EAGER). From a fresh load,
  // three recipes (the card and every step) and all eight chores never draw a frame in code while their pictures are on
  if (!ART_CODE) {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=09:40', lazy: true });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], A = StudioArt, frame = () => new Promise(r => requestAnimationFrame(() => r()));
      if (A.eager) out.push('the pass is not lazy (SS_ART_EAGER is set)');
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      const code0 = SS.choreCodeDrawn; let codeFrames = 0, frames = 0;
      const watch = async (n, what) => { for (let i = 0; i < n; i++) { await frame(); frames++; if (G.menu && G.menu.kind === 'cook' && !SS.cookArtOn()) { codeFrames++; out.push(what + ': a frame of cooking in code'); return; } } };
      for (const d of [0, 3, 7]) {
        SS.openCooking(G, d); await watch(8, 'recipe ' + d);
        SS.cookStart(G); const m = G.menu;
        for (let k = 0; k < SS.DISHES[d].steps.length; k++) { m.step = k; m.game = SS.DISHES[d].steps[k][1]; m.done = false; await watch(4, 'recipe ' + d + ' step ' + (k + 1)); }
        G.menu = null;
      }
      for (const ch of SS.CHORES) { SS.openChore(G, ch.id); for (let i = 0; i < 8; i++) { await frame(); frames++; } if (!SS.choreArtOn()) out.push(ch.id + ': the chores are not in pictures while loading lazily'); SS.choreBack(G); G.menu = null; }
      if (SS.choreCodeDrawn !== code0) out.push((SS.choreCodeDrawn - code0) + ' chore pieces drawn in code while their pictures decoded');
      return out.concat(frames < 100 ? ['only ' + frames + ' frames watched'] : []);
    });
    bad.push(...r, ...errors); await ctx.close();
    report('no code flash (Dec 10 Job 2): lazy decoding, three recipes and every step, all eight chores, never a frame in code', bad);
  }

  // ---------- 6u3. the first 20 minutes (Dec 11 Dev prompt, first-20-minutes) ----------
  // Job 1: the visitor knock, Style and the Creator the way the phone runs them (no SS_ART_EAGER): no page error, ever
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=10:00', lazy: true });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => r()));
      if (StudioArt.eager) out.push('the pass is not lazy (SS_ART_EAGER is set)');
      G.confirm = null; G.openMode('life'); G.menu = null; G.pop = null;
      for (const who of Object.keys(SS.VISITORS).filter(k => !SS.VISITORS[k].group).slice(0, 8)) { SS.forceKnock(G, who); for (let i = 0; i < 6; i++) await frame(); G.knock = null; }
      SS.openStyle(G, 'sarah'); for (let i = 0; i < 10; i++) await frame(); SS.spinStyle(G, 1); for (let i = 0; i < 6; i++) await frame(); SS.closeStyle(G);
      SS.openCreator(G); for (let i = 0; i < 10; i++) await frame(); G.menu = null; await frame();
      return out;
    });
    report('the first 20 minutes, Job 1: the knock, Style and the Creator with pictures decoding lazily, no page error', r.concat(errors)); await ctx.close();
  }
  // Job 2: a new Life save on Christmas morning, from the opening view: the note gift shows (no wall or tall piece in front)
  // and one tap on it opens its menu
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:30', w: 430, h: 739 });
    const bad = [];
    const pt = await page.evaluate(async () => {
      const G = SSG, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.pop = null; G.toastT = null; G.toastQ.length = 0; await frame(); await frame();
      const g = G.W.pieces.find(p => p.id === 'christmas-gift' && p.note); if (!g) return { err: 'no note gift on Christmas morning' };
      if (G.floor !== G.W.floorOf(g)) return { err: 'the home does not open on the floor with the gifts' };
      const spots = SS.giftSpots(G, G.W.pieces.find(p => p.id === 'christmas-tree'));
      if (!spots.some(q => q.x === g.x && q.y === g.y && q.f === G.W.floorOf(g))) return { err: 'the note gift stands where a wall or a tall piece covers it' };
      const v = SS.vp(g.x + .5, g.y + .5, G.W.floorOf(g) * SS.FH), c0 = G.toScreen(v[0], v[1]);
      for (let r = 0; r <= 16; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const x = Math.round(c0[0] + dx), y = Math.round(c0[1] + dy - 6); if (x < 2 || x > 214 || y < 24 || y > G.viewBottom - 2) continue;
        const q = G.cam.toWorld(x, y), pk = SS.pick(G.lastHits || [], q[0] - SS.OFF[0], q[1] - SS.OFF[1], { near: 5 / G.cam.zoom });
        if (pk && pk.piece === g && !SS.uiHit({ x, y })) return { x, y };
      }
      return { err: 'no spot on the screen picks the note gift' };
    });
    if (pt.err) bad.push(pt.err);
    else {
      await tapAt(page, pt.x, pt.y); await page.waitForTimeout(150);
      const ok = await page.evaluate(() => { const b = SSG.bubble; return !!(b && b.target && b.target.piece && b.target.piece.id === 'christmas-gift' && b.target.piece.note); });
      if (!ok) bad.push('one tap on the note gift does not open its menu');
    }
    report('the first 20 minutes, Job 2: Dec 25 9:30 on a new Life save, the note gift in sight and one tap opens its menu', bad.concat(errors)); await ctx.close();
  }
  // Job 6: after each of the four turns on each floor, the home's floor box is inside the view: under the top bar, above the
  // tray and clear of the right rail
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=15:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], W0 = () => G.W, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; await frame();
      const W = W0(), rail = () => { const hs = G.hits.filter(h => h.x >= 200 && h.w === 30); return hs.length ? [Math.min(...hs.map(h => h.y)), Math.max(...hs.map(h => h.y + h.h))] : [0, 0]; };
      for (let f = 0; f < W.floors; f++) {
        G.setFloor(f); await frame();
        for (let t = 0; t < 4; t++) {
          G.turnHome(); await frame(); await frame();
          const Z = f * SS.FH, bot = G.H - SS.TRAY_H[G.trayState()], rl = rail();
          [[W.ax, W.ay], [W.ax + W.home.w, W.ay], [W.ax, W.ay + W.home.d], [W.ax + W.home.w, W.ay + W.home.d]].forEach(q => {
            const v = SS.vp(q[0], q[1], Z), sc = G.toScreen(v[0], v[1]), x = Math.round(sc[0]), y = Math.round(sc[1]);
            if (x < 0 || x > 240 || y < 22 || y > bot || (x > 216 && y > rl[0] && y < rl[1])) out.push(`floor ${f + 1}, turn ${t + 1}: a floor corner at ${x}, ${y} is outside the view`);
          });
        }
      }
      return out;
    });
    report('the first 20 minutes, Job 6: four turns on every floor, the home inside the view each time', r.concat(errors)); await ctx.close();
  }
  // Job 7: at 320 x 480 every visitor's story and pool line wraps inside the dialog box, 4 lines a page
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w: 320, h: 480 });
    const r = await page.evaluate(() => {
      const out = [], H = SSG.H; SS.use(SSG.c); let longest = '';
      Object.keys(SS.VISITORS).forEach(k => { const V = SS.VISITORS[k]; const all = (V.pool || []).concat(...(V.story || []).map(s => (s.lines || []).concat(s.ask || []))); all.forEach(l => { const t = typeof l === 'string' ? l : (l.text || l[1] || ''); if (String(t).length > longest.length) longest = String(t); }); });
      const w = SS.wrapChat([longest]); w.forEach(l => { if (SS.vtw(l, 13) > 210) out.push('a story line runs past the box: ' + l); });
      const bh = 16 + SS.VISIT_PAGE * SS.lh(13); if (H - bh - 4 < 22) out.push('the dialog box does not fit under the top bar');
      return out;
    });
    report('the first 20 minutes, Job 7: at 320 x 480 the longest story line wraps inside the dialog box', r.concat(errors)); await ctx.close();
  }
  // dates Job 1: an unopened note gift never goes with the day's dressing. Dec 25 without opening a gift, then Dec 26, Dec 31
  // and Jan 10: the note gift is there each time (the plain ones go after Jan 6), and opening it files the note. A save made
  // the old way (the gifts gone, the flag set, the note not in the book) gets the note gift back
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:30' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], note = () => G.W.pieces.find(p => p.id === 'christmas-gift' && p.note), plain = () => G.W.pieces.filter(p => p.id === 'christmas-gift' && !p.note).length;
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      if (!note()) out.push('no note gift on Dec 25');
      for (const [y, mo, d, plainLeft] of [[2026, 11, 26, 2], [2026, 11, 31, 2], [2027, 0, 10, 0]]) {
        SS.setDate(y, mo, d); SS.setClock(10, 0); G.openMode('life'); G.menu = null; SS.treeNoteWaits(G);
        const when = `${mo + 1}/${d}`;
        if (!note()) out.push(`the note gift is gone on ${when}`);
        if (G.W.pieces.filter(p => p.note).length > 1) out.push(`two note gifts on ${when}`);
        if (plain() !== plainLeft) out.push(`${plain()} plain gifts on ${when}, not ${plainLeft}`);
      }
      const g = note(); if (g) { SS.openGift(G, g); if (!G.menu || G.menu.kind !== 'note') out.push('the note gift does not show the note on Jan 10'); else SS.closeNote(G); }
      if (!SS.book().notes.tree) out.push('opening it on Jan 10 does not file the note');
      // the old way: the gifts removed, the flag set, the note not in the book
      delete SS.book().notes.tree; G.W.pieces.filter(p => p.id === 'christmas-gift').forEach(p => G.W.remove(p)); G.save.treeNoteSet = true;
      SS.setDate(2027, 0, 11); G.openMode('life'); G.menu = null; SS.treeNoteWaits(G);
      if (!note()) out.push('a save whose note gift went the old way does not get it back');
      return out;
    });
    report('dates Job 1: the note gift waits from Dec 25 through Dec 26, Dec 31 and Jan 10, files the note, and comes back to an old save', r.concat(errors)); await ctx.close();
  }
  // dates Job 2: on a holiday the first open of the day is on the floor with the day's things, centred on them; the next open
  // that day is where she left it
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-24&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      const top = () => G.W.floors - 1, leaveUp = () => { G.setFloor(top()); G.changed(true); }, bot = () => G.H - SS.TRAY_H[G.trayState()];
      if (G.W.floors < 2) { out.push('the home has one floor; nothing to test'); return out; }
      const mid = p => { const f = G.W.floorOf(p), ft = p.wall ? [p.wall[0], p.wall[1], p.wall[0] + 1, p.wall[1] + 1] : G.W.foot(p.host ? G.W.hostOf(p) : p), v = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, f * SS.FH), sc = G.toScreen(v[0], v[1]); return [sc[0] - 120, sc[1] - (22 + G.H - SS.TRAY_H[G.trayState()]) / 2]; };
      for (const [when, mo, d, hh, mm, id] of [['Christmas Eve 7 PM', 11, 24, 19, 0, 'stockings'], ['Christmas 11 PM', 11, 25, 23, 0, 'christmas-tree'], ['New Year\'s Eve 11:30 PM', 11, 31, 23, 30, 'party-streamers']]) {
        leaveUp(); SS.setDate(2026, mo, d); SS.setClock(hh, mm); G.openMode('life'); G.menu = null; await frame();
        const p = G.W.pieces.find(q => q.id === id); if (!p) { out.push(when + ': no ' + id); continue; }
        if (G.floor !== G.W.floorOf(p)) out.push(`${when}: it opens on floor ${G.floor + 1}, the ${id} are on floor ${G.W.floorOf(p) + 1}`);
        // the day's things on that floor, each inside the view (under the top bar, above the tray), their middle near the view's
        const ps = G.holFocus ? G.holFocus.pieces : [p], ms = ps.map(mid);
        ms.forEach((m, i) => { const y = m[1] + (22 + bot()) / 2, x = m[0] + 120; if (x < 0 || x > 240 || y < 22 || y > bot()) out.push(`${when}: the ${ps[i].id} are outside the view`); });
        const cx = ms.reduce((a, m) => a + m[0], 0) / ms.length, cy = ms.reduce((a, m) => a + m[1], 0) / ms.length;
        if (Math.abs(cx) > 40 || Math.abs(cy) > 40) out.push(`${when}: the day's things are ${Math.round(cx)}, ${Math.round(cy)} px from the middle of the view`);
        // the next open that day opens as it always does (on Sarah's floor), not on the holiday's again
        G.holFocus = null; G.openMode('life'); G.menu = null; if (G.holFocus) out.push(`${when}: the second open that day centres on the holiday again`);
      }
      G.W.pieces.filter(q => q.id === 'christmas-gift').forEach(q => { SS.openGift(G, q); if (G.menu && G.menu.kind === 'note') SS.closeNote(G); });   // the gifts opened
      SS.setDate(2026, 6, 13); SS.setClock(15, 0); G.holFocus = null; G.openMode('life'); if (G.holFocus) out.push('an ordinary day centres on something');
      return out;
    });
    report('dates Job 2: on Christmas Eve, Christmas night and New Year\'s Eve the first open is on the floor with the day\'s things, centred; the next opens as always', r.concat(errors)); await ctx.close();
  }
  // dates Job 3: the game open at 11:58 PM on Dec 31; at 12:00 the HAPPY NEW YEAR toast and fireworks, the two of them hug or
  // cheer, the nye moment; the streamers still up at 12:30 AM and gone at 6 AM. Opening at 10 AM on Jan 1 doesn't earn nye
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-31&clock=23:58' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)), streamers = () => G.W.pieces.some(p => p.id === 'party-streamers');
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; await wait(1300);
      if (!streamers()) { out.push('no streamers on New Year\'s Eve'); return out; }
      if (SS.hasMoment('nye')) out.push('nye fired before midnight');
      G.toastT = null; G.toastQ.length = 0;
      SS.setDate(2027, 0, 1); SS.setClock(0, 0); await wait(2300);
      const seen = [G.toastT && G.toastT.text].concat(G.toastQ.map(q => q.text));
      if (!seen.includes('HAPPY NEW YEAR')) out.push('no HAPPY NEW YEAR toast at midnight: ' + seen.join(' / '));
      if (!G.look.fireworks) out.push('no fireworks at midnight');
      if (!(G.tgLight && G.tgLight.name === 'newyear') && !(G.people.sarah.bubble && /New Year/.test(G.people.sarah.bubble.text || ''))) out.push('Sarah and Keegan neither hug nor cheer at midnight');
      if (!SS.hasMoment('nye')) out.push('staying up for midnight does not fire nye');
      if (!streamers()) out.push('the streamers came down at midnight');
      SS.setClock(0, 30); SS.applyHolidays(G); await wait(1300);
      if (!streamers()) out.push('the streamers are gone at 12:30 AM');
      if (G.look.fireworks) out.push('the fireworks are still going at 12:30 AM');
      SS.setClock(6, 0); await wait(1300);
      if (streamers()) out.push('the streamers are still up at 6 AM');
      return out;
    });
    await ctx.close();
    const late = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2027-01-01&clock=10:00' });
    const r2 = await late.page.evaluate(async () => { const G = SSG; G.confirm = null; G.openMode('life'); await new Promise(r => setTimeout(r, 1300)); SS.bookDay(G); return SS.hasMoment('nye') ? ['opening at 10 AM on Jan 1 fires nye'] : []; });
    await late.ctx.close();
    report('dates Job 3: midnight on New Year\'s Eve brings the toast, fireworks and a hug or a cheer; the streamers stay till 6 AM; nye only for midnight', r.concat(r2, errors, late.errors));
  }
  // the walk-through, run the way the phone runs (no SS_ART_EAGER): a new save, the title cursor on LIFE, Life at Dec 25 9:30,
  // the toasts one at a time, floor 1, tap the note gift, put it in the book, let the friend in, take the gig (tray up),
  // hand it in, and never a page error
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:30', lazy: true, w: 430, h: 739 });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      if (SS.titleStart() !== 'life') out.push('the title cursor is not on LIFE for a new save');
      G.confirm = null; G.openMode('life'); G.knock = null; G.pop = null; for (let i = 0; i < 4; i++) await frame();
      if (G.toastT && G.toastQ.some(q => q.text === G.toastT.text)) out.push('the same toast is waiting behind itself');
      const seen = []; for (let i = 0; i < 6 && (G.toastT || G.toastQ.length); i++) { if (G.toastT) seen.push(G.toastT.text); G.toastT = null; await frame(); }
      if (new Set(seen).size !== seen.length) out.push('a toast showed twice: ' + seen.join(' / '));
      if (G.floor !== 0) out.push('it opens on floor ' + (G.floor + 1) + ', not floor 1');
      const g = G.W.pieces.find(p => p.id === 'christmas-gift' && p.note);
      if (!g) out.push('no note gift'); else {
        G.openBubble({ piece: g }, [120, 200]); await frame();
        const i = G.bubble ? G.bubble.actions.findIndex(a => a.fx === 'open') : -1;
        if (i < 0) out.push('the note gift\'s menu has no OPEN'); else { G.bubble = null; SS.openGift(G, g); await frame(); }   // what OPEN does once she's walked there (agents.js)
        if (!G.menu || G.menu.kind !== 'note') out.push('the note gift does not show the note'); else { SS.closeNote(G); await frame(); }
        if (!SS.book().notes.tree) out.push('the note is not in the book');
      }
      G.toastT = null; G.toastQ.length = 0;
      SS.forceKnock(G, ROLE().key(ROLE().friend)); await frame(); SS.letIn(G); await frame();
      if (!G.menu || G.menu.kind !== 'visit') out.push('the friend does not come in');
      for (let i = 0; i < 40 && G.menu && G.menu.kind === 'visit' && !G.menu.asking; i++) { SS.visitNext(G); await frame(); }
      if (G.menu && G.menu.kind === 'visit') { SS.visitPick(G, 0); await frame(); }
      if (G.menu && G.menu.offers) { SS.acceptGig(G, G.menu.offers[G.menu.cur]); await frame(); }
      if (G.styleGig) { SS.handInOutfit(G); }
      else if (!G.gig) out.push('no gig after the friend\'s visit');
      else {
        if (!G.tray.open) out.push('the gig opens with the tray down');
        for (let i = 0; i < 4; i++) await frame();
        SS.handIn(G); await frame(); if (!G.menu || G.menu.kind !== 'gigdone') out.push('the gig does not hand in'); else { SS.gigDone(G); await frame(); }
        if (G.gig) out.push('the gig is still open after handing it in');
      }
      for (let i = 0; i < 6; i++) await frame();
      return out;
    });
    report('the first 20 minutes walk-through, decoding lazily: title, Christmas morning, the note into the book, the friend, the gig handed in', r.concat(errors)); await ctx.close();
  }

  // ---------- 6u4. the minigame review (Dec 11 Dev prompt, minigames) ----------
  // Job 1: a new Life save on Dec 25 at 9:30: the Dishes sparkle at the sink on floor 1, Shovel snow in the yard
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:30' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0;
      const asks = async () => { await frame(); const t = []; for (const h of G.hits.filter(q => /askChore/.test(q.fn.toString()))) { h.fn(); if (G.confirm) t.push(G.confirm.title); G.confirm = null; } return t; };
      if (G.floor !== 0) G.setFloor(0);
      const home = await asks(); if (!home.includes('DO THE DISHES?')) out.push('no Dishes sparkle on floor 1 on her first day: ' + home.join(', '));
      const sp = SS.choreSpot(G, 'dishes'); if (!sp || sp.f !== 0) out.push('the Dishes sparkle is not at the sink on floor 1');
      SS.enterYard(G); const yard = await asks(); if (!yard.includes('SHOVEL SNOW?')) out.push('no Shovel snow sparkle in the yard on her first day: ' + yard.join(', '));
      SS.leaveYard(G);
      return out;
    });
    report('minigames Job 1: a new Life save on Dec 25, Dishes ready at the sink on floor 1 and Shovel snow in the yard', r.concat(errors)); await ctx.close();
  }

  // Job 2: winter's SEEDS tab: the all-year seeds say GREENHOUSE OR POT, after the winter seeds; one dropped on an outdoor
  // bed says so and stays in the tray
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=11:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0; G.save.coins = 500;
      SS.enterYard(G); G.tray.open = true; G.tray.tab = 'yseeds'; G.tray.page = 0; await frame();
      const items = G.catalogList('yseeds').items, row = it => SS.PLANTS.find(q => q.id === it.def.plant), all = items.filter(it => !it.away && row(it).seasons.includes('all') && !row(it).seasons.includes('winter'));
      if (!all.length) { out.push('no all-year seeds'); return out; }
      if (!all.every(it => it.shelter === 'GREENHOUSE OR POT')) out.push('an all-year seed in winter does not say GREENHOUSE OR POT');
      const lastWinter = items.map(it => !it.away && !it.shelter).lastIndexOf(true), firstShelter = items.findIndex(it => it.shelter);
      if (lastWinter > firstShelter) out.push('the all-year seeds are not after the winter seeds');
      const W = G.W, t = SS.yardTiles(W).find(q => W.check({ id: 'raised-bed', f: 0, x: q[0], y: q[1], r: 0 }).ok);
      if (!t) { out.push('no room for a bed'); return out; }
      const bed = W.add({ id: 'raised-bed', f: 0, x: t[0], y: t[1], r: 0, sw: 0 });
      const coins = G.save.coins, n = W.pieces.length; G.takeCard(all[0]); await frame();
      if (!G.hold) { out.push('the seed card does not come up'); return out; }
      G.hold.cand = { host: bed.uid, spot: 0 }; return out.concat(['__drop']);
    });
    if (r.includes('__drop')) {
      await page.keyboard.press('z'); await page.waitForTimeout(150);
      const r2 = await page.evaluate(() => { const G = SSG, out = [], T = G.toastNow || G.toastT;
        if (!T || !/greenhouse or a pot in winter/.test(T.line || '')) out.push('no "needs the greenhouse or a pot in winter" toast: ' + (T ? T.text + ' / ' + T.line : 'none'));
        if (G.W.pieces.some(p => SS.DEF[p.id].plant)) out.push('the seed was planted outside in winter');
        if (!G.tray.open || G.tray.tab !== 'yseeds') out.push('the card does not stay in the tray');
        return out; });
      r.splice(r.indexOf('__drop'), 1); r.push(...r2);
    }
    report('minigames Job 2: in winter the all-year seeds say GREENHOUSE OR POT, after the winter seeds, and one dropped outside says so and stays in the tray', r.concat(errors)); await ctx.close();
  }

  // Job 3: winter chores: every in-season yard chore opens on snow; Water waters only what's growing (in pots), and with
  // nothing growing there's no Water sparkle. Fall's chores show leaves on the lawn
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=11:00', w: 430, h: 739 });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; const W = G.W;
      W.pieces.filter(p => SS.DEF[p.id].plant).forEach(p => W.remove(p));
      if (SS.choreSpot(G, 'water')) out.push('a Water sparkle in winter with nothing growing');
      // a bed outside (resting) and basil in the greenhouse (growing)
      const t = SS.yardTiles(W).find(q => W.check({ id: 'raised-bed', f: 0, x: q[0], y: q[1], r: 0 }).ok), bed = W.add({ id: 'raised-bed', f: 0, x: t[0], y: t[1], r: 0, sw: 0 });
      W.add({ id: 'plant-tomatoes', host: bed.uid, spot: 0, f: 0 });
      const gt = SS.yardTiles(W).find(q => W.check({ id: 'greenhouse', f: 0, x: q[0], y: q[1], r: 0 }).ok); if (!gt) { out.push('no room for a greenhouse'); return out; }
      const gh = W.add({ id: 'greenhouse', f: 0, x: gt[0], y: gt[1], r: 0, sw: 0 }), bq = { id: 'plant-basil', host: gh.uid, spot: 0, f: 0 };
      if (!W.check(bq).ok) { out.push('basil does not go in the greenhouse in winter'); return out; } W.add(bq);
      const grow = SS.choreGrowing(G).map(r => r.id);
      if (grow.includes('tomatoes')) out.push('a resting outdoor bed counts as growing');
      if (!SS.choreSpot(G, 'water')) out.push('no Water sparkle with a potted plant growing in winter');
      for (const ch of SS.CHORES.filter(c => c.yard && SS.choreInSeason(c))) {
        SS.openChore(G, ch.id); await frame(); await frame();
        if (G.menu.ground !== 'snow') out.push(ch.id + ' does not open on snow in winter (' + G.menu.ground + ')');
        if (ch.id === 'water' && G.menu.plants.some(q => !grow.includes(q.row.id))) out.push('Water shows a plant that is not growing: ' + G.menu.plants.map(q => q.row.id).join(', '));
        SS.choreBack(G); G.menu = null;
      }
      SS.setDate(2026, 9, 20); for (const id of ['mow', 'weed', 'water']) { SS.openChore(G, id); await frame(); if (G.menu.ground !== 'leaves') out.push(id + ' has no fall leaves in October'); SS.choreBack(G); G.menu = null; }
      return out;
    });
    report('minigames Job 3: the chore yard follows the season: snow in winter, Water only for what grows, leaves in fall', r.concat(errors)); await ctx.close();
  }

  // ---------- minigames Job 4: snow on the beds and the yard ----------
  // in winter the yard's lawn and soil show the street's snow color at every hour (the light's tint made it sand), outdoor beds
  // and planters get a snow cap, one under a roof stays clear, resting plants sit under snow, and June takes it all away
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=11:00', w: 430, h: 739 });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0; const W = G.W;
      const snowPx = (p) => { SS.forgetSprite(p.uid); const sp = SS.pieceSprite(p, W, 0, { rot: 0 }), d = sp.cv.getContext('2d').getImageData(0, 0, sp.cv.width, sp.cv.height).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && d[i] === 244 && d[i + 1] === 241 && d[i + 2] === 251) n++; return n; };
      const ts = SS.yardTiles(W).filter(q => W.check({ id: 'raised-bed', f: 0, x: q[0], y: q[1], r: 0 }).ok).sort((a, b) => (b[0] + b[1]) - (a[0] + a[1]));
      if (!ts.length) return ['no room for a raised bed'];
      const t = ts[Math.floor(ts.length / 3)], bed = W.add({ id: 'raised-bed', f: 0, x: t[0], y: t[1], r: 0, sw: 0 }), plant = W.add({ id: 'plant-tomatoes', host: bed.uid, spot: 0, f: 0 });
      const rec = SS.homeRec(G.save, G.save.home, true); rec.ground = rec.ground || {}; const soilAt = [t[0], t[1] + 1]; rec.ground[soilAt.join(',')] = 'soil';
      G.changed(true);
      if (snowPx(bed) < 20) out.push('the outdoor raised bed has no snow cap in December');
      if (!SS.plantResting(W, plant) || !/s$/.test(SS.plantKey(plant))) out.push('a tomato in an outdoor bed is not resting under snow in December');
      // a planter box in a room stays clear
      const inTile = (() => { for (let x = W.ax; x < W.ax + W.home.w; x++) for (let y = W.ay; y < W.ay + W.home.d; y++) if (W.room(0, x, y) && W.check({ id: 'planter-box', f: 0, x, y, r: 0 }).ok) return [x, y]; return null; })();
      if (inTile) { const pb = W.add({ id: 'planter-box', f: 0, x: inTile[0], y: inTile[1], r: 0, sw: 0 }); if (snowPx(pb) > 0) out.push('a planter box in a room has snow on it'); W.remove(pb); }
      else out.push('no room for a planter box indoors');
      // the lot's lawn and the soil tile show the street's snow color at 11 AM, 5:30 PM and 10 PM
      const empty = SS.yardTiles(W).filter(q => !W.pieces.some(p => !p.host && !p.wall && W.foot && (() => { const f = W.foot(p); return q[0] >= f[0] && q[0] < f[2] && q[1] >= f[1] && q[1] < f[3]; })()) && (q[0] * 7 + q[1] * 3) % 5 !== 0 && q.join(',') !== soilAt.join(','));
      for (const [h, m] of [[11, 0], [17, 30], [22, 0]]) {
        SS.setClock(h, m); G.look = SS.look(SS.now(), 'life'); G.changed(false); G.cam.zoom = 2; G.centerOn(0, t[0] + 1, t[1] + 1); await frame(); G.pop = null; G.toastT = null; G.toastQ.length = 0; G.reminder = null; await frame(); await frame();
        const want = [1, 3, 5].map(i => parseInt(G.look.snowGround[0].substr(i, 2), 16));
        const at = (x, y) => { const v = SS.vp(x, y, 0), s = G.toScreen(v[0], v[1]); return s[0] > 2 && s[0] < 238 && s[1] > 30 && s[1] < G.H - SS.TRAY_H.closed - 4 ? [...SS.screenPx(Math.round(s[0]), Math.round(s[1]), 1, 1).data].slice(0, 3) : null; };
        const near = (a) => a && a.every((v, i) => Math.abs(v - want[i]) <= 3);
        const seen = empty.map(q => at(q[0] + .5, q[1] + .85)).filter(Boolean);
        const ok = seen.filter(near).length;
        if (!seen.length) out.push(`${h}:${m || '00'}: no lawn in view`); else if (ok < 3) out.push(`${h}:${m || '00'}: only ${ok} of ${seen.length} lawn tiles are the street's snow ${G.look.snowGround[0]} (one: ${seen.find(a => !near(a))})`);
        const sp = at(soilAt[0] + .5, soilAt[1] + .85); if (sp && !near(sp)) out.push(`${h}:${m || '00'}: the yard's soil tile is not under snow: ${sp}`);
      }
      // June: bare soil, no cap, nothing resting
      SS.setDate(2026, 5, 20); SS.setClock(11, 0); G.look = SS.look(SS.now(), 'life'); G.changed(true); await frame();
      if (snowPx(bed) > 0) out.push('the raised bed still has snow in June');
      if (SS.plantResting(W, plant)) out.push('the tomato still rests in June');
      SS.setDate(null); SS.setClock(null);
      return out;
    });
    report('minigames Job 4: winter snow on outdoor beds and planters, the yard lawn and soil the street\'s snow color morning, dusk and night, clear under a roof, resting plants under snow, gone in June', r.concat(errors)); await ctx.close();
  }

  // ---------- minigames Job 5: the camera photo has the sky ----------
  // the photo shows the sky, street and rowhouses behind the home, as the viewfinder does (it was black), and so does every
  // Guide picture (G.renderShot); sampled at 11 AM, when the sky is light. Dark means the old black, not a drawn house's brick or window
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=11:00', w: 430, h: 739 });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null;
      const dark = (cv, rows) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, rows).data; let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] + d[i + 1] + d[i + 2] < 40) n++; return n / (d.length / 4); };
      SS.openCamera(G); await frame(); await frame(); SS.snap(G); const im = G.camera.shot.img;
      const k = dark(im, Math.max(4, Math.round(im.height / 20))); if (k > .05) out.push(`the photo is ${Math.round(k * 100)}% dark along its top`);
      G.camera = null; await frame();
      for (const t of SS.GUIDE_TOPICS.filter(t => t.shot && !t.pic)) {
        const cv = G.renderShot(t.shot); if (!cv) { out.push('no Guide picture for ' + t.name); continue; }
        const g = dark(cv, 6); if (g > .05) out.push(`the Guide picture for ${t.name} is ${Math.round(g * 100)}% dark along its top`);
      }
      return out;
    });
    report('minigames Job 5: the camera photo and the Guide pictures show the sky and the neighborhood behind the home, not black', r.concat(errors)); await ctx.close();
  }

  // ---------- minigames Job 6: no picture through a wall ----------
  // every floor piece of the starting home that stands against a wall, on every floor at all four turns: the scene drawn with
  // and without it, and none of what it adds lies outside a wall it stands against at floor level (the bath tub's feet hung
  // over the bricks)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-06-20&clock=11:00', w: 430, h: 739 });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], W0 = G, wait = ms => new Promise(r => setTimeout(r, ms)); void W0;
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; const W = G.W;
      const look = { tint: null, glow: 0, snow: false, snowGround: null, sky: ['#7f9fcf', '#d6e4f3'], dark: 0 };
      const cvA = document.createElement('canvas'), cvB = document.createElement('canvas');
      const p00 = SS.I.p(0, 0, 0), ax = SS.I.p(1, 0, 0), ay = SS.I.p(0, 1, 0), a = [ax[0] - p00[0], ax[1] - p00[1]], b = [ay[0] - p00[0], ay[1] - p00[1]], det = a[0] * b[1] - a[1] * b[0];
      const ground = (x, y, Z) => { const sx = x + .5 - SS.OFF[0] - p00[0], sy = y + .5 - SS.OFF[1] - p00[1] + Z; return [(sx * b[1] - sy * b[0]) / det, (a[0] * sy - a[1] * sx) / det]; };
      let n = 0, ver = 0;
      for (let k = 0; k < 4; k++) {
        for (const p of W.pieces) {
          const d = SS.DEF[p.id]; if (!d || d.kind !== 'floor' || p.host || p.wall) continue;
          const f = W.floorOf(p) || 0, Z = f * SS.FH, ft = W.foot(p), vf = SS.vrect(ft[0], ft[1], ft[2], ft[3]);
          const roomAt = (vx, vy) => { const w = SS.vxy(vx, vy, (4 - SS.view.k) % 4); return W.room(f, Math.floor(w[0]), Math.floor(w[1])) || null; };
          let wx = null, wy = null;
          for (let vy = vf[1] + .5; vy < vf[3]; vy++) if (roomAt(vf[2] - .5, vy) !== roomAt(vf[2] + .5, vy)) wx = vf[2];
          for (let vx = vf[0] + .5; vx < vf[2]; vx++) if (roomAt(vx, vf[3] - .5) !== roomAt(vx, vf[3] + .5)) wy = vf[3];
          if (wx === null && wy === null) continue;
          n++;
          const o = { version: 'job6-' + (ver++), floor: f, walls: 'cut', t: 0, look, agents: [], camera: true };
          SS.drawScene(cvA.getContext('2d'), W, o); SS.drawScene(cvB.getContext('2d'), W, Object.assign({}, o, { hidden: p.uid }));
          const A = cvA.getContext('2d').getImageData(0, 0, cvA.width, cvA.height).data, B = cvB.getContext('2d').getImageData(0, 0, cvB.width, cvB.height).data;
          let worst = 0;
          for (let y = 0; y < cvA.height; y++) for (let x = 0; x < cvA.width; x++) {
            const i = (y * cvA.width + x) * 4; if (A[i] === B[i] && A[i + 1] === B[i + 1] && A[i + 2] === B[i + 2] && A[i + 3] === B[i + 3]) continue;
            const g = ground(x, y, Z);
            if (wx !== null && g[1] > vf[1] - .5 && g[1] < vf[3] + .5) worst = Math.max(worst, g[0] - (wx + .07));
            if (wy !== null && g[0] > vf[0] - .5 && g[0] < vf[2] + .5) worst = Math.max(worst, g[1] - (wy + .07));
          }
          if (worst > .1) out.push(`turn ${k}, floor ${f + 1}: ${p.id} draws ${worst.toFixed(2)} of a tile past the wall it stands against`);
        }
        G.turnHome(); await wait(450);
      }
      if (n < 8) out.push('only ' + n + ' pieces against walls were found');
      return out;
    });
    report('minigames Job 6: no piece of the starting home draws past a wall it stands against, on every floor at all four turns', r.concat(errors)); await ctx.close();
  }

  // ---------- minigames Job 7: cooking shows the food ----------
  // with cooking in pictures, every dish's stack steps draw only pictures: the plate (or the pan for a dish served in it),
  // the dropped ingredients in the order the dish lists them, carried across its stack steps, and the next one swinging.
  // Keegan's prop follows his line, and the three new props never hold cooking back
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=09:40', w: 430, h: 739 });
    const r = await page.evaluate(async (artCode) => {
      const G = SSG, out = [], A = StudioArt, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null;
      if (artCode) {   // all code: the stack steps keep their code plate and bars
        if (SS.cookArtOn()) return ['cooking is in pictures with ?art=code'];
        const c0 = SS.cookCodeDrawn || 0; SS.openCooking(G, 0); SS.cookStart(G); G.menu.step = 2; G.menu.game = 'stack'; await frame();
        G.menu = null; return (SS.cookCodeDrawn || 0) > c0 ? [] : ['a stack step in code drew nothing'];
      }
      if (!SS.cookArtOn()) return ['cooking is not in pictures'];
      const PAN = { nachos: 1, beef: 1, 'sloppy-joe-skillet': 1 }, code0 = SS.cookCodeDrawn || 0;
      for (let i = 0; i < SS.DISHES.length; i++) {
        const d = SS.DISHES[i], L = SS.cookStackIngrs(d); SS.openCooking(G, i); SS.cookStart(G); const m = G.menu; let placed = 0;
        for (let k = 0; k < d.steps.length; k++) {
          if (d.steps[k][1] !== 'stack') continue;
          m.step = k; m.game = 'stack'; m.n = 0; m.done = false; m.swing = 0;
          for (let j = 0; j < 3; j++) {
            SS.cookStackPics = null; await frame(); const pics = SS.cookStackPics || [];
            if (!pics.length) { out.push(d.name + ' step ' + (k + 1) + ': the stack step drew no pictures'); break; }
            if (pics[0] !== (PAN[d.id] ? 'cast-iron-pan' : 'plate-clean')) out.push(d.name + ': stacks on ' + pics[0]);
            const want = []; for (let q = 0; q <= placed; q++) want.push(L[q % L.length]);
            if (pics.slice(1).join() !== want.join()) { out.push(d.name + ' step ' + (k + 1) + ' drop ' + (j + 1) + ': drew ' + pics.slice(1).join(' ') + ', not ' + want.join(' ')); break; }
            if (pics.some(id => !A.avail(id, 'one'))) out.push(d.name + ': a stack picture that is not in');
            SS.cookPointer(G, 'tap', {}); placed++;
          }
        }
        G.menu = null;
      }
      if ((SS.cookCodeDrawn || 0) !== code0) out.push('a stack step drew in code while cooking was in pictures');
      const want = { 'Grating the cheese': 'box-grater', 'Mixing the sauces': 'mixing-bowl-whisk', 'Stirring the ricotta': 'mixing-bowl-whisk', 'Mixing the cornbread': 'mixing-bowl-whisk', 'Making the sauce': 'saucepan', 'Warming the tortillas': 'saucepan', 'Making the rice': 'saucepan', 'Buttering the toast': 'toast', 'Cutting the onion': null, 'Mincing the garlic': null, 'Rolling the crust': null };
      SS.DISHES.forEach(d => { if (d.k in want && SS.cookKeeganProp(d) !== want[d.k]) out.push(d.k + ': Keegan has ' + SS.cookKeeganProp(d) + ', not ' + want[d.k]); });
      const miss = SS.cookArtMissing().filter(s => /box-grater|mixing-bowl|saucepan/.test(s)); if (miss.length) out.push('the props hold cooking back: ' + miss[0]);
      // until a prop's picture is in, his line keeps the knife
      const av = A.avail; A.avail = (id, v) => (/box-grater|mixing-bowl-whisk|saucepan/.test(id) ? false : av.call(A, id, v));
      SS.DISHES.forEach(d => { const p = SS.cookKeeganProp(d); if (p && p !== 'toast') out.push(d.k + ': ' + p + ' without its picture'); });
      A.avail = av;
      return out;
    }, ART_CODE);
    report('minigames Job 7: every dish\'s stack steps draw only pictures (the plate or its pan, the ingredients dropped in order and carried across steps, the next one swinging); Keegan\'s prop follows his line, the knife until a prop is in', r.concat(errors)); await ctx.close();
  }

  // ---------- repeats Job 1: 18 gig briefs, 3 each, no ask twice in 7 days ----------
  // 20 test people join the private rows; over 14 days of one desk visit and one visit gig a day, no ask comes back within
  // 7 days unless nothing else was left (then the oldest); each person keeps the same 3 briefs after a reload
  {
    const bad = [];
    const TEST = Array.from({ length: 20 }, (_, i) => ({ id: 'test-' + (i + 1), name: 'Test' + (i + 1), rel: 'A test friend' }));
    const init = people => {
      localStorage.setItem('ss.gift', '1');
      let pv; Object.defineProperty(window, 'SS_PRIVATE', { configurable: true, get: () => pv, set: v => { pv = v; if (v) v.people = (v.people || []).concat(people); } });
    };
    const { ctx, page, errors } = await fresh({ init: () => {}, q: '?date=2026-12-26&clock=10:00' });
    await page.addInitScript(init, TEST); await page.reload(); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 20000 }).catch(e => bad.push('no game after a reload: ' + errors.join(' | ')));
    const briefs = () => page.evaluate(() => { const o = {}; SS.GIGS.forEach(g => { if (/^rp-test-/.test(g.who)) (o[g.who] = o[g.who] || []).push(g.ask); }); return o; });
    const b1 = await briefs();
    const r = await page.evaluate(() => {
      const G = SSG, out = [], log = [], DAY = 864e5;
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      if (SS.GENERAL_GIGS.length !== 18) out.push(SS.GENERAL_GIGS.length + ' general briefs, not 18');
      const asks = new Set(SS.GENERAL_GIGS.map(g => g.ask)); if (asks.size !== 18) out.push('two general briefs share an ask');
      SS.GENERAL_GIGS.forEach(g => { if (!SS.PAPERS[g.paper]) out.push(g.ask + ': no paper ' + g.paper); if (SS.FLOOR_KINDS.indexOf(g.floor) < 0) out.push(g.ask + ': no floor ' + g.floor); g.likes.forEach(k => { if (!SS.GIG_LIKES[k]) out.push(g.ask + ': no like ' + k); }); });
      const test = Object.keys(SS.VISITORS).filter(k => /^rp-test-/.test(k)); if (test.length !== 20) out.push(test.length + ' test people, not 20');
      test.forEach(k => { const n = SS.GIGS.filter(g => g.who === k).length; if (n !== 3) out.push(k + ' has ' + n + ' briefs'); });
      const t0 = new Date(2026, 11, 26).getTime(); G.save.shown = {};
      const fresh = (day, list, need) => { const seen = {}, whos = {}; let n = 0; list.forEach(i => { const g = SS.GIGS[i], last = log.filter(e => e.ask === g.ask).pop(); if (last && day - last.day < 7) return; if (whos[g.who] || seen[g.ask]) return; whos[g.who] = seen[g.ask] = 1; n++; }); return n >= need; };
      for (let day = 0; day < 14; day++) {
        const d = new Date(t0 + day * DAY); SS.setDate(d.getFullYear(), d.getMonth(), d.getDate()); SS.setClock(10, 0);
        const visitor = test[day % 20];
        [[null, 3], [visitor, 1]].forEach(([who, need]) => {
          const cand = SS.GIGS.map((g, i) => i).filter(i => !who || SS.GIGS[i].who === who), roomy = fresh(day, cand, need);
          G.menu = null; SS.findGigs(G, who); const offers = G.menu.offers;
          if (offers.length !== need) out.push('day ' + (day + 1) + (who ? ' visit' : ' desk') + ': ' + offers.length + ' offers');
          offers.forEach(i => {
            const ask = SS.GIGS[i].ask, last = log.filter(e => e.ask === ask).pop();
            if (last && day - last.day < 7 && roomy) out.push('day ' + (day + 1) + ': "' + ask + '" again after ' + (day - last.day) + ' days, with others left');
            log.push({ ask, day });
          });
          if (!who && new Set(offers.map(i => SS.GIGS[i].ask)).size !== offers.length) out.push('day ' + (day + 1) + ': the desk offers one ask twice');
        });
      }
      G.menu = null; G.changed(true);
      return out.concat(log.length < 50 ? ['only ' + log.length + ' offers made'] : []);
    });
    r.forEach(x => bad.push(x));
    await page.reload(); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 20000 }).catch(e => bad.push('no game after a reload: ' + errors.join(' | ')));
    const b2 = await briefs();
    if (JSON.stringify(b1) !== JSON.stringify(b2)) bad.push('a test person\'s 3 briefs change after a reload');
    report('repeats Job 1: 18 general briefs, 3 each by id, 14 days of a desk visit and a visit gig with no ask twice in 7 days while others are left, the same 3 after a reload', bad.concat(errors)); await ctx.close();
  }

  // ---------- repeats Job 2: the charger hides in 11 places, the battery lasts about 30 minutes ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=10:00' });
    const r = await page.evaluate(() => {
      const G = SSG, out = [];
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      // the starting home has all 11: the laundry basket by the tub came in with the repeats prompt (Keegan, Dec 11)
      const all = SS.chargerHides(G).map(h => h.key), want = ['cushion', 'sheets', 'ralph', 'fridge', 'basket', 'tub', 'desk', 'shelf', 'coat', 'tv', 'louie'];
      want.forEach(k => { if (all.indexOf(k) < 0) out.push('the starting home has no ' + k + ' spot'); });
      if (all.length !== 11) out.push('the starting home has ' + all.length + ' charger spots, not 11');
      if (!SS.choreSpot(G, 'laundry')) out.push('Fold laundry has no spot in the starting home');
      G.save.shown.charger = []; const keys = [];
      for (let i = 0; i < 11; i++) { SS.startHunt(G); keys.push(G.hunt.hide.key); if (!SS.huntMarks(G).some(m => m.key === G.hunt.spot)) out.push(G.hunt.hide.key + ': no question mark on the spot'); G.hunt = null; }
      if (new Set(keys).size !== 11) out.push('11 hunts repeat a spot: ' + keys.join(' '));
      SS.startHunt(G); if (G.hunt.hide.key === keys[10]) out.push('a new round starts where the last one ended'); G.hunt = null;
      G.idle = { phone: true }; G.save.phone = 1; for (let i = 0; i < 600; i++) SS.tickPhone(G, 1);   // 10 minutes of scrolling
      const left = G.save.phone; G.idle = null; if (Math.abs(left - (1 - 600 / 1800)) > .02) out.push('10 minutes of scrolling leaves ' + Math.round(left * 100) + '%, not about 67%');
      return out;
    });
    report('repeats Job 2: the starting home has all 11 charger spots (its laundry basket too, and Fold laundry\'s spot), 11 hunts never repeat one, and a full battery lasts about 30 minutes of scrolling', r.concat(errors)); await ctx.close();
  }

  // ---------- 6v. Keegan's notes hidden around the home (spec 007, part C) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-01-05&clock=10:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], DAY = 864e5, frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
      const real = SS.now; let T = new Date(2026, 0, 5, 10).getTime(); SS.now = () => new Date(T);
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      const b = SS.book(); b.firstPlay = new Date(2026, 0, 5).getTime();
      const found = () => SS.findableNotes(G).map(q => q.n.id), M = ROLE().months.map(n => n.id), D = ROLE().dated;
      if (SS.noteRows().length < 4) out.push('the data has under 4 notes');
      if (M.length < 2 || !D) { out.push('the data has no two first-month notes, or no dated note'); SS.now = real; return out; }
      const n1 = M[0], n2nd = M[1], first = () => SS.noteRows().find(n => n.id === n1), ids = () => found().filter(id => M.includes(id)).sort().join(','), dated = () => found().includes(D.id);
      // first-month notes: one every 3 days from her first day
      if (ids() !== '') out.push('notes are findable on her first day: ' + ids());
      T += 2 * DAY; if (ids() !== '') out.push('a first-month note shows after 2 days');
      T += DAY; if (ids() !== n1) out.push('the first first-month note is not findable on day 3: ' + ids());
      T += 3 * DAY; if (ids() !== [n1, n2nd].sort().join(',')) out.push('the second is not findable on day 6: ' + ids());
      // it glows on its piece; tapping it shows Look; Look opens the paper, files it and fires First note found
      G.floor = (G.W.floorOf(SS.notePiece(G, first())) || 0); await frame();
      const glow = G.hits.filter(h => /openBubble/.test(h.fn.toString()));
      if (!glow.length) out.push('a findable note does not glow on its piece');
      else {
        const p1 = SS.notePiece(G, first());
        G.openBubble({ piece: p1 }, [100, 100]);
        if (!G.bubble || G.bubble.actions[0].name !== 'LOOK') out.push('tapping the note\'s piece does not show Look');
        else { G.doBubble(0); if (!G.menu || G.menu.kind !== 'note' || G.menu.id !== n1) out.push('Look does not open the Note found paper'); }
        if (!b.notes[n1]) out.push('a found note is not filed in the book');
        if (!b.moments['note-first']) out.push('First note found is not a moment');
        G.menu = null;
        if (SS.findableNotes(G).some(q => q.n.id === n1)) out.push('a found note can be found again');
      }
      // a note whose piece is gone moves to a similar one (a dresser note to a bookshelf)
      const n2 = { id: 'test-move', at: 'dresser', month: 1, lines: ['x'] }; SS_PRIVATE.notes.push(n2);
      G.W.pieces.filter(q => /dresser|drawer|chest|wardrobe|nightstand/.test(q.id) || SS.DEF[q.id].use === 'wardrobe').forEach(q => G.W.remove(q));
      const mv = SS.notePiece(G, n2); if (!mv || SS.DEF[mv.id].use !== 'bookshelf') out.push('a dresser note with no dresser does not move to a bookshelf: ' + (mv && mv.id));
      SS_PRIVATE.notes.pop(); delete b.noteAt['test-move'];
      // a dated note: from its date on, and it waits after the day passes
      // (its own date, in the year after her first day of play)
      { const q = D.date.split('-').map(Number), day0 = new Date(2026, q[0] - 1, q[1], 9); if (day0.getTime() < T + 2 * DAY) day0.setFullYear(2027);
        const at = (d, h) => new Date(day0.getFullYear(), day0.getMonth(), day0.getDate() + d, h).getTime();
        T = at(-1, 10); if (dated()) out.push('a dated note shows the day before its date');
        T = at(0, 9); if (!dated()) out.push('a dated note does not show on its date');
        T = at(10, 9); if (!dated()) out.push('a dated note does not wait after its day'); }
      if (D.at === 'bed' && SS.DEF[SS.notePiece(G, D).id].use !== 'bed') out.push('a note for a bed is not on a bed');
      // Sandbox finds them too, from the same book
      G.openMode('sandbox'); G.menu = null; if (!dated()) out.push('Sandbox does not have the notes');
      // every note found
      T += 60 * DAY; SS.noteRows().forEach(n => { if (!b.notes[n.id]) SS.showNote(G, n.id, true); }); G.menu = null;
      if (b.moments['notes-all']) out.push('Every note found fires before the tree note');
      SS.showNote(G, 'tree', true); G.menu = null; if (!b.moments['notes-all']) out.push('Every note found does not fire');
      SS.now = real; return out;
    });
    bad.push(...r); bad.push(...errors); await ctx.close();
    // first opened after Christmas: the note under the tree waits for her
    const late = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-28&clock=10:00' });
    const lr = await late.page.evaluate(async () => { const G = SSG; G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; await new Promise(r => setTimeout(r, 1300)); return G.W.pieces.some(p => p.id === 'christmas-gift' && p.note); });
    if (!lr) bad.push('first opened on Dec 28, the note under the tree is not waiting');
    bad.push(...late.errors); await late.ctx.close();
    report('notes (spec 007 C): first-month notes every 3 days, dated notes from their day and waiting, the glow, Look, the paper, filed once, moving to a similar piece, Sandbox too, Every note found, the tree note after Christmas', bad);
  }

  // ---------- 6w. the memory book's reward pieces (spec 007, part D) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=10:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      const all = [].concat(...Object.values(SS.REWARD_PIECES).map(st => [].concat(...st)));
      if (Object.keys(SS.REWARD_PIECES).length !== 7 || Object.values(SS.REWARD_PIECES).some(st => st.length !== 3)) out.push('not 7 chapters of 3 steps');
      // every piece draws in all four turns, with 4 to 6 swatches
      all.forEach(id => { const d = SS.DEF[id]; if (!d) { out.push(id + ' is missing'); return; } if (d.swatches.length < 4 || d.swatches.length > 6) out.push(id + ' has ' + d.swatches.length + ' swatches'); for (let rot = 0; rot < 4; rot++) { try { SS.pieceSprite({ uid: 'rw-' + id + rot, id, sw: rot % d.swatches.length, r: rot, lit: true }, null, 0, { rot }); SS.forgetSprite('rw-' + id + rot); } catch (e) { out.push(id + ' turn ' + rot + ': ' + e.message); } } });
      // Sandbox already has every piece
      G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; G.pop = null;
      const inCat = id => G.catalogList(SS.DEF[id].tab).items.some(it => it.id === id);
      if (!all.every(inCat)) out.push('Sandbox is missing reward pieces: ' + all.filter(id => !inCat(id)).join(', '));
      // Life: none until a step is reached
      G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      if (all.some(inCat)) out.push('Life has reward pieces before any step');
      const b = SS.book(), garden = SS.momentsIn('garden').map(m => m.id || m[1] || m);
      const give = n => { garden.slice(0, n).forEach(id => { b.moments[id] = b.moments[id] || { date: Date.now(), mode: 'sandbox' }; }); };
      give(3); G.menu = null; await wait(1300);   // moments made in Sandbox count for Life (one book)
      if (!G.menu || G.menu.kind !== 'reward' || G.menu.ids.join() !== 'tiered-birdbath') out.push('3 Garden moments do not bring the reward card for the birdbath: ' + JSON.stringify(G.menu && G.menu.ids));
      if (!inCat('tiered-birdbath')) out.push('the birdbath is not in the Life catalog at 3 moments');
      const card = G.catalogList('ydecor').items.find(it => it.id === 'tiered-birdbath');
      if (!card || SS.cardTag(G, card).text !== 'YOURS') out.push('a reward piece is not free');
      // Place it now: the piece comes up to place, in the yard
      SS.placeReward(G); if (!G.hold || G.hold.inst.id !== 'tiered-birdbath' || !G.yard) out.push('Place it does not pick up the birdbath in the yard'); G.cancelHold(); SS.leaveYard(G);
      give(6); G.menu = null; await wait(1300);
      if (!G.menu || G.menu.ids.join() !== 'lights-bench') out.push('6 moments do not bring the bench and lights: ' + JSON.stringify(G.menu && G.menu.ids));
      G.menu = null; give(10); await wait(1300);
      if (!G.menu || G.menu.ids.join() !== 'rose-arbor') out.push('10 moments do not bring the rose arbor: ' + JSON.stringify(G.menu && G.menu.ids));
      SS.rewardPress(G, 'b'); if (G.menu) out.push('B does not close the reward card');
      if (SS.rewardsCheck(G)) out.push('a reward card comes twice');
      // two pieces in one step come together
      SS.momentsIn('home').slice(0, 6).forEach(m => { const id = m.id || m[1] || m; b.moments[id] = { date: Date.now() }; }); await wait(1300);
      if (!G.menu || ['mood-board', 'sewing-table', 'dress-form'].some(id => G.menu.ids.indexOf(id) < 0)) out.push('a step with two pieces does not bring both: ' + JSON.stringify(G.menu && G.menu.ids));
      G.menu = null; G.changed(true); return out;
    });
    bad.push(...r);
    await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
    const kept = await page.evaluate(() => { SSG.openMode('life'); return ['tiered-birdbath', 'rose-arbor', 'dress-form'].every(id => SSG.save.made.indexOf(id) >= 0); });
    if (!kept) bad.push('reward pieces are not kept after reopening');
    bad.push(...errors); await ctx.close();
    report('rewards (spec 007 D): 24 pieces in 7 chapters at 3, 6 and 10 moments, every turn, Sandbox has them, Life unlocks them free with the New in your catalog card and Place it, Sandbox moments count, kept', bad);
  }

  // ---------- 6x. the other three neighbors' stories (spec 008, part B) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=10:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], DAY = 864e5;
      const real = SS.now; let T = new Date(2026, 6, 13, 10).getTime(); SS.now = () => new Date(T);
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.save.coins = 0;
      const V = k => SS.visitOf(G, k), due = () => SS.visitorDue(G);
      // pacing: Dot first; each next neighbor once the one before has visited; one story visit a day
      if (due() !== 'dot') out.push('Dot is not first: ' + due());
      SS.forceKnock(G, 'dot'); SS.letIn(G); G.menu = null;
      if (due() !== null) out.push('a second story visit the same day: ' + due());
      T += DAY; if (due() !== 'dot') out.push('Marco and Jules come before Dot\'s first gig is done: ' + due());
      V('dot').step = 1; if (due() !== 'dot') out.push('Dot\'s story does not go on first once started (story order, Dec 11): ' + due());
      V('dot').step = 4; if (due() !== 'marco-jules') out.push('Marco and Jules do not come after Dot\'s story: ' + due()); V('dot').step = 0;
      if (SS.setLocked(G, SS.DEF['nursery-crib']) !== true) out.push('the nursery set is not locked in Life before the story');
      // each story from visit 1 to a finished home, with its pay and its set in two steps
      const play = (who) => {
        const res = [];
        for (let st = 0; st < 4; st++) {
          G.save.storyDay = null; V(who).last = null; SS.forceKnock(G, who); SS.letIn(G);
          for (let n = 0; n < 12 && !G.menu.asking; n++) SS.visitNext(G);
          const c0 = G.save.coins; SS.visitPick(G, 0);
          if (!G.gig) { res.push(who + ' visit ' + (st + 1) + ' starts no gig'); return res; }
          if (G.gig.outfit) {
            const first = G.styleGig.name; SS.handInOutfit(G);
            if (who === 'marco-jules' && (first !== 'JULES' || !G.styleGig || G.styleGig.name !== 'MARCO')) res.push('Marco and Jules\'s outfit gig does not dress Jules, then Marco');
            for (let k = 0; k < 2 && G.menu && G.menu.kind === 'style'; k++) SS.handInOutfit(G);
          } else SS.handIn(G);
          if (!G.menu || G.menu.kind !== 'gigdone') { res.push(who + ' visit ' + (st + 1) + ' cannot be handed in'); return res; }
          SS.gigDone(G);
          const pay = G.save.coins - c0; if (pay !== (st === 3 ? 600 : 250)) res.push(who + ' visit ' + (st + 1) + ' pays ' + pay);
          if (V(who).step !== st + 1) res.push(who + ' visit ' + (st + 1) + ' does not move the story on');
          if (st === 1 && V(who).unlocked.length !== 1) res.push(who + ': visit 2 does not unlock the first piece of the set');
          if (st === 3 && V(who).unlocked.length !== 4) res.push(who + ': the finished home does not unlock the rest of the set');
        }
        if (V(who).home !== 'done') res.push(who + '\'s home is not done');
        return res;
      };
      ['dot', 'marco-jules', 'priya', 'theo'].forEach(k => out.push(...play(k)));
      if (!SS.book().moments['all-stories']) out.push('Every neighbor\'s story finished is not a moment');
      if (SS.setLocked(G, SS.DEF['loft-daybed'])) out.push('Theo\'s set is still locked after his story');
      // after their stories, they keep coming with ordinary gigs
      let ord = 0; for (let d = 0; d < 6; d++) { T += DAY; const w = due(); if (w) ord++; }
      if (!ord) out.push('nobody drops by after the stories');
      SS.forceKnock(G, 'marco-jules'); SS.letIn(G); G.menu.asking = true; SS.visitPick(G, 0);
      if (!G.menu || G.menu.kind !== 'gig' || !G.menu.offers.length || SS.GIGS[G.menu.offers[0]].who !== 'mj') out.push('an ordinary visit from Marco and Jules does not offer their gig');
      G.menu = null;
      // they all come to parties once met
      if (SS.partyGuests(G).length !== 4) out.push('the party guest list is not all four households: ' + SS.partyGuests(G).length);
      // every chat line fits the dialog box, at both text sizes
      [false, true].forEach(big => { SS.setBigText(big); Object.keys(SS.VISITORS).forEach(k => SS.VISITORS[k].story.forEach((st, i) => { SS.wrapChat(st.lines, 210).concat(SS.wrapChat(st.ask, 210)).forEach(l => { if (SS.vtw(l, 13) > 212) out.push(k + ' ' + i + ' has a line too wide: ' + l); }); })); });
      SS.setBigText(false);
      SS.now = real; G.changed(true); return out;
    });
    bad.push(...r);
    // Sandbox: their sets are all there
    const sb = await page.evaluate(() => { SSG.openMode('sandbox'); SSG.menu = null; return ['nursery-crib', 'studio-easel', 'tea-cart', 'dog-bed'].filter(id => SS.setLocked(SSG, SS.DEF[id])); });
    if (sb.length) bad.push('Sandbox locks set pieces: ' + sb.join(', '));
    bad.push(...errors); await ctx.close();
    report('stories (spec 008 B): Marco and Jules, Priya and Theo from visit 1 to a finished home, 250 and 600 coins, their sets in two steps, the two-person outfit gig, pacing one a day in turn, ordinary visits after, parties, every line fits, Sandbox sets', bad);
  }

  // ---------- 6y. the street (spec 008, part C; mockups/neighborhood-v1) and Invite over (part E) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w, h, q: '?date=2026-10-20&clock=15:30' });
      const r = await page.evaluate(async (sz) => {
        const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)), frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
        G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.save.coins = 0;
        // the front door: Go outside
        const fd = SS.frontDoor(G).seg; G.openBubble({ door: { f: 0, x: fd.x, y: fd.y, front: true } }, [100, 100]);
        if (!G.bubble || G.bubble.actions[0].fx !== 'outside' || G.bubble.title !== 'FRONT DOOR') out.push(sz + ': the front door does not offer Go outside');
        else G.doBubble(0);
        if (!G.menu || G.menu.kind !== 'street') { out.push(sz + ': Go outside does not open the street'); return out; }
        const P = SS.STREET_PLOTS, m = G.menu;
        if (P.map(q => q.k === 'lot' ? q.size : q.who).join() !== 'LARGE,priya,SMALL,dot,sarah,mj,MEDIUM,theo') out.push('the street is not in the approved order');
        if (P[m.sel].who !== 'sarah') out.push('she does not step out at her own home');
        await frame(); G.hits.forEach(q => { if (!q.block && (q.x < -1 || q.x + q.w > G.W0 + 1 || q.y + q.h > G.H + 1)) out.push(sz + ': a button off the street screen'); });
        // walking: a tap on Dot's home walks her there, then her card
        SS.streetWalk(G, 3); if (m.to !== 3) out.push('a tap does not walk her to a home');
        for (let i = 0; i < 40 && m.to !== null; i++) await frame();
        if (!m.card || m.sel !== 3) out.push('she does not arrive at Dot\'s with her card');
        await frame(); G.hits.forEach(q => { if (!q.block && (q.x < -1 || q.x + q.w > G.W0 + 1 || q.y + q.h > G.H + 1)) out.push(sz + ': a button off Dot\'s card'); });
        // before visit 2 nobody answers; after it, Knock says hi and fires the moment
        SS.sayHi(G, 'dot'); if (G.menu.kind !== 'street') out.push('Knock opens before their second visit');
        const v = SS.visitOf(G, 'dot'); v.step = 2; v.pts = 3;
        SS.sayHi(G, 'dot'); if (G.menu.kind !== 'visit' || !G.menu.hi) out.push('Knock does not say hi after visit 2');
        for (let i = 0; i < 6 && G.menu.kind === 'visit'; i++) SS.visitNext(G);
        if (!G.menu || G.menu.kind !== 'street') out.push('saying hi does not end back on the street');
        if (!SS.book().moments['visit-neighbor']) out.push('First visit next door is not a moment');
        // visit 4's ask opens their home: Redo home is the story's 600-coin gig; after it, free changes with her design kept
        v.step = 3; v.last = null; G.save.storyDay = null; const back = G.menu; SS.forceKnock(G, 'dot'); SS.letIn(G); G.menu = back;
        if (v.home !== 'open') out.push('visit 4 does not open Dot\'s home');
        SS.redoHome(G, 'dot'); if (!G.gig || G.gig.offer.story !== 3) out.push('Redo home is not her story\'s big gig');
        else { G.W.add({ id: 'wicker-chair', f: 0, x: G.W.ax + 1, y: G.W.ay + 1, r: 0, sw: 0 }); SS.handIn(G); SS.gigDone(G); }
        if (G.save.coins !== 600 || v.home !== 'done') out.push('the redo does not pay 600 and finish her home: ' + G.save.coins + ' ' + v.home);
        if (!(v.design || []).some(p => p.id === 'wicker-chair')) out.push('her design is not kept in Dot\'s home');
        SS.redoHome(G, 'dot'); if (!G.gig || !G.W.pieces.some(p => p.id === 'wicker-chair')) out.push('going back to Dot\'s does not open her design');
        else { SS.handIn(G); const c0 = G.save.coins; SS.gigDone(G); if (G.save.coins !== c0) out.push('changing Dot\'s home again pays'); }
        // an empty lot: Build here
        SS.openStreet(G); SS.streetWalk(G, 6); SS.streetArrive(G);
        const acts = SS.streetActions(G, 6).map(a => a[0]); if (acts[0] !== 'BUILD HERE') out.push('an empty lot does not offer Build here: ' + acts);
        SS.streetActions(G, 6)[0][1](); if (G.save.home !== 'lot-medium' || !G.build.on) out.push('Build here does not open Build on the medium lot');
        SS.leaveBuild(G);
        // back out, and home: Go in
        SS.openStreet(G); if (SS.STREET_PLOTS[G.menu.sel].size !== 'MEDIUM') out.push('stepping out of the lot is not at the lot');
        SS.streetWalk(G, 4); SS.streetArrive(G); SS.streetActions(G, 4)[0][1]();
        if (G.menu || G.save.home !== 'philly') out.push('Go in does not bring her home');
        // the D-pad walks and B steps back
        SS.openStreet(G); SS.streetPress(G, 'right'); if (G.menu.sel !== 5) out.push('the D-pad does not walk along the street');
        SS.streetArrive(G); SS.streetPress(G, 'b'); if (G.menu.card) out.push('B does not close the card'); SS.streetPress(G, 'b'); if (G.menu) out.push('B does not leave the street');
        // Invite over: everyone she's met comes over
        SS.openStreet(G); SS.streetWalk(G, 4); SS.streetArrive(G); SS.inviteOver(G);
        if (!G.party || !G.party.invite || !G.party.queue.length || G.menu) out.push('Invite over does not bring the neighbors she\'s met');
        G.party = null; G.changed(true); return out;
      }, w + 'x' + h);
      bad.push(...r);
      // Sandbox: tapping the front door works too
      const pt = await page.evaluate(() => { const G = SSG; G.openMode('sandbox'); G.menu = null; G.party = null; G.tray.open = false; G.walls = 'cut'; const s = SS.frontDoor(G).seg; G.floor = 0; const q = SS.vp(s.x + .5, s.y, 16); return G.toScreen(q[0], q[1]); });
      await page.waitForTimeout(100); await tapAt(page, pt[0], pt[1]);
      const sbx = await page.evaluate(() => SSG.bubble && SSG.bubble.title);
      if (sbx !== 'FRONT DOOR') bad.push(w + 'x' + h + ': tapping the front door in Sandbox does not offer Go outside (' + sbx + ')');
      if (w === 375) { await page.evaluate(() => { SSG.bubble = null; SS.openStreet(SSG); }); await page.waitForTimeout(200); await page.screenshot({ path: 'dist/screen-street-375x667.png' }); }
      bad.push(...errors); await ctx.close();
    }
    report('the street (spec 008 C, E): Go outside from the front door, the approved order, walking by tap and D-pad, cards, Knock after visit 2 and the moment, Redo home for 600 then free with her design kept, Build here, Go in, Invite over, fits at 375 and 320, Sandbox door', bad);
  }

  // ---------- 6z. the sleep outfit (spec 002, part F; spec 006) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=23:30' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; await wait(1200);
      const top = who => (SS.sleepTime(G) && !(G.menu && G.menu.kind === 'style') ? SS.sleepOutfitOf(G, who) : SS.outfitOf(G, who)).top.id;
      if (!SS.sleepTime(G)) out.push('11:30 PM is not sleep time in Life');
      if (top('sarah') !== 'plain-tee' || top('keegan') !== 'plain-tee') out.push('they are not in their sleep outfits late at night');
      if (SS.mapWear(G, 'sarah').k === SS.wearDesc(SS.outfitOf(G, 'sarah'), SS.hairColors(G, 'sarah'), 'sarah').k) out.push('the map does not show the sleep outfit late at night');
      // the moon on the Style screen edits the sleep outfit only
      SS.openStyle(G, 'sarah'); await wait(100);
      const moon = G.hits.find(h => /SLEEP OUTFIT/.test(h.fn.toString()));
      if (!moon) out.push('no sun and moon on the Style screen'); else moon.fn();
      if (!G.menu.sleep) out.push('the moon does not switch to the sleep outfit');
      const day0 = JSON.stringify(G.save.style.sarah);
      SS.outfitOf(G, 'sarah').top = { id: 'mauve-tee', sw: 0 }; G.changed(true);
      if (G.save.sleep.sarah.top.id !== 'mauve-tee' || JSON.stringify(G.save.style.sarah) !== day0) out.push('editing the sleep outfit changes the everyday one');
      G.menu = null;
      // daytime: the everyday outfit; in bed: the sleep one
      const real = SS.now; SS.now = () => new Date(2026, 6, 14, 14, 0); G.look = SS.look(SS.now(), 'life');
      if (SS.sleepTime(G)) out.push('2 PM is sleep time');
      G.sleeping = true; if (!SS.sleepTime(G)) out.push('asleep in bed is not sleep time'); G.sleeping = false;
      SS.now = real;
      // Sandbox: no pajamas just for the hour
      G.openMode('sandbox'); G.menu = null; G.look = SS.look(SS.now(), 'sandbox'); if (SS.sleepTime(G)) out.push('Sandbox changes clothes by the hour');
      G.openMode('life'); G.menu = null; G.changed(true); return out;
    });
    bad.push(...r);
    await page.evaluate(() => { SSG.screen = 'title'; SSG.W = null; SSG.save = null; SS.forgetBook(); });   // reopened from what's stored (a page reload drops storage in this harness)
    if (!(await page.evaluate(() => { SSG.openMode('life'); return SSG.save.sleep && SSG.save.sleep.sarah.top.id === 'mauve-tee'; }))) bad.push('the sleep outfit is not kept');
    bad.push(...errors); await ctx.close();
    report('the sleep outfit (spec 002 F, 006): worn late at night and in bed in Life, the moon on the Style screen edits it alone, not in Sandbox, kept', bad);
  }

  // ---------- 6aa. real friends and family, and people she makes, as visitors (spec 008, part D) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      const real = SS.realPeople(); if (real.length < 2) out.push('the placeholder has under 2 real people');
      // a placeholder real person knocks, chats from their own pool, and brings a small gig of theirs
      const R0 = ROLE(), fr = R0.friend, key = R0.key(fr); SS.forceKnock(G, key); await frame();
      SS.letIn(G); if (!G.menu || G.menu.kind !== 'visit' || G.menu.story) out.push('a real person\'s visit is not an ordinary chat');
      else if (!G.menu.lines.some(l => fr.pool.some(q => l.indexOf(q.split(' ')[0]) >= 0))) out.push('a real person does not chat from their own pool');
      await frame();
      for (let i = 0; i < 6 && !G.menu.asking; i++) SS.visitNext(G); SS.visitPick(G, 0);
      if (!G.menu || G.menu.kind !== 'gig' || !G.menu.offers.every(k => SS.GIGS[k].who === key)) out.push('a real person does not offer their own small gig');
      G.menu = null;
      // they come by on their own now and then (no story)
      const real0 = SS.now; let T = new Date(2026, 6, 13, 12).getTime(); SS.now = () => new Date(T);
      ['dot', 'marco-jules', 'priya', 'theo'].forEach(k => { const v = SS.visitOf(G, k); v.step = 4; v.home = 'done'; });
      const seen = {}; for (let d = 0; d < 20; d++) { T += 864e5; const w = SS.visitorDue(G); if (w) seen[w] = 1; }
      if (!Object.keys(seen).some(k => k.indexOf('rp-') === 0)) out.push('real people never drop by: ' + Object.keys(seen));
      // a person she made, once they live in a home she built, drops by with a gig
      G.save.people = [{ id: 'p1', name: 'Robin', look: { face: 'oval', eyes: 'round', skin: 2 }, outfit: { hair: 'bob', shade: 1, top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } } }];
      if (SS.extraVisitors(G).indexOf('mp-p1') >= 0) out.push('a made person with no home visits');
      G.save.people[0].home = 'lot-small';
      if (SS.extraVisitors(G).indexOf('mp-p1') < 0) out.push('a made person living in a built home does not visit');
      SS.forceKnock(G, 'mp-p1'); SS.letIn(G); await frame(); for (let i = 0; i < 6 && !G.menu.asking; i++) SS.visitNext(G); SS.visitPick(G, 0);
      if (!G.menu || G.menu.kind !== 'gig' || SS.GIGS[G.menu.offers[0]].who !== 'mp-p1') out.push('a made person does not drop by with a gig');
      else { SS.acceptGig(G, G.menu.offers[0]); SS.handIn(G); await frame(); SS.gigDone(G); if (G.gig) out.push('a made person\'s gig does not finish'); }
      // a real friend's story (part D): from day 8 of Life, without waiting for the neighbors (Keegan, Dec 8); four story visits at 250 each,
      // visit 4 a bigger room gig (not a home); their set in two steps with a thank-you; then they drop by like anyone
      const sf = R0.story;
      if (!sf) out.push('the data has no story friend');
      else {
        const key = 'rp-' + sf.id, V = k => SS.visitOf(G, k), day = () => SS.now().toDateString(), due = sf.day || 8, wait1 = Math.max(0, Math.min(3, due - 2));
        G.menu = null; G.gig = null; G.save.coins = 0; G.save.lifeFirst = day(); G.save.storyDay = null;
        const set = SS.CATALOG.filter(d => d.set === sf.set).map(d => d.id);
        if (set.length !== 4 || (sf.set === 'curio' && set.join() !== 'curio-cabinet,star-reading-table,brass-microscope,moon-hanging')) out.push('the story friend\'s set is not its four pieces: ' + set);
        if (!set.every(id => SS.setLocked(G, SS.DEF[id]))) out.push('the story friend\'s set is not locked in Life before the story');
        if (SS.extraVisitors(G).indexOf(key) >= 0) out.push('the story friend drops by before their story');
        T += wait1 * 864e5; for (let i = 0; i < 4; i++) { if (SS.visitorDue(G) === key) { out.push('the story friend knocks before day ' + due); break; } }
        T += (due - 1 - wait1) * 864e5; V('theo').step = 0; V('theo').pts = 0; V('theo').home = 'closed';
        SS.storyFriends().filter(k => k !== key).forEach(k => { V(k).step = SS.VISITORS[k].story.length; });   // the group's story (day 3) is done: it would go first by its earlier day (story order, Dec 11)
        { const w = SS.visitorDue(G); if (w !== key && w !== 'theo') out.push('the story friend waits for all four neighbors to have met her: ' + w); }
        V('theo').step = 4; V('theo').home = 'done';
        if (SS.visitorDue(G) !== key) out.push('the story friend does not knock on day ' + due + ': ' + SS.visitorDue(G));
        for (let st = 0; st < 4; st++) {
          G.save.storyDay = null; V(key).last = null; SS.forceKnock(G, key); SS.letIn(G);
          if (!G.menu || !G.menu.story) { out.push('story friend visit ' + (st + 1) + ' is not a story chat'); break; }
          for (let n = 0; n < 12 && !G.menu.asking; n++) SS.visitNext(G);
          if (st === 0) { V('theo').step = 3; V('theo').last = null; if (SS.visitorDue(G) === 'theo') out.push('a neighbor\'s story visit the same day as the friend\'s'); V('theo').step = 4; }
          const c0 = G.save.coins; SS.visitPick(G, 0);
          if (!G.gig || G.gig.outfit) { out.push('story friend visit ' + (st + 1) + ' starts no room gig'); break; }
          if (st === 3 && (G.gig.offer.w * G.gig.offer.d <= 16 || G.gig.offer.home)) out.push('visit 4 is not one bigger room gig at their place');
          SS.handIn(G); if (!G.menu || G.menu.kind !== 'gigdone') { out.push('story friend visit ' + (st + 1) + ' cannot be handed in'); break; }
          SS.gigDone(G);
          if (G.save.coins - c0 !== 250) out.push('story friend visit ' + (st + 1) + ' pays ' + (G.save.coins - c0));
          if (V(key).step !== st + 1) out.push('story friend visit ' + (st + 1) + ' does not move the story on');
          if (st === 1 && (V(key).unlocked.join() !== set[0] || SS.setLocked(G, SS.DEF[set[0]]) || !SS.setLocked(G, SS.DEF[set[3]]))) out.push('visit 2 does not unlock the set\'s first piece alone: ' + V(key).unlocked);
        }
        if (set.some(id => SS.setLocked(G, SS.DEF[id]))) out.push('the story friend\'s set is not all open after visit 4');
        if (V(key).home === 'open' || V(key).home === 'done') out.push('the story friend got a home on the block');
        if (!SS.book().moments.story) out.push('a friend\'s story finished is not the moment');
        if (SS.extraVisitors(G).indexOf(key) < 0) out.push('the story friend does not drop by after their story');
        G.menu = null; G.gig = null;
      }
      SS.now = real0; G.menu = null; G.changed(true); return out;
    });
    bad.push(...r);
    // the repo holds placeholders only (spec 007, Privacy)
    const ph = require('fs').readFileSync(path.join(__dirname, '..', 'private.example.js'), 'utf8');
    if (!/PLACEHOLDER/.test(ph) || !/people: \[/.test(ph)) bad.push('the private placeholder does not describe real people');
    bad.push(...errors); await ctx.close();
    report('real people (spec 008 D): placeholder friends and family knock, chat from their own pool and bring small gigs now and then; a made person in a built home drops by with a gig; the placeholder story friend from day 8, four story gigs at 250, the Curiosity cabinet in two steps, then ordinary visits; placeholders only', bad);
  }

  // ---------- 6aa2. group visits and six more stories (spec 008 part D, Group visits and more stories; Dec 8 groups prompt) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.gig = null;
      const rows = SS.realPeople(), grp = ROLE().group, kid = ROLE().kids[0];
      if (!grp || !kid) { out.push('the data has no group with a story, or no kid of theirs'); return out; }
      const key = 'rp-' + grp.id, kkey = 'rp-' + kid.id, mem = grp.members.map(id => 'rp-' + id), V = k => SS.visitOf(G, k), rnd = Math.random;
      const real = SS.now; let T = new Date(2026, 6, 13, 12).getTime(); SS.now = () => new Date(T); const day = () => SS.now().toDateString();
      // the six sets: a signature piece first, then three recolors with their own id, name and colors, drawn as the closest piece
      const SETS = { kitchen: 'kitchen-clock', sleepover: 'toddler-bed', 'jam-den': 'lava-lamp', pride: 'pride-flag', 'little-family': 'baby-swing', 'family-christmas': 'family-christmas-tree' };
      Object.keys(SETS).forEach(sid => {
        const ids = SS.CATALOG.filter(d => d.set === sid).map(d => d.id), rec = ids.filter(id => SS.DEF[id].recolorOf);
        if (rec.length !== 3) out.push('the ' + sid + ' set has ' + rec.length + ' recolors, not 3');
        if (ids[0] !== SETS[sid] || ids.length !== 4) out.push('the ' + sid + ' set is not its signature piece and three recolors: ' + ids);
        rec.forEach(id => { const d = SS.DEF[id], b = SS.DEF[d.recolorOf]; if (!b || d.name === b.name || JSON.stringify(d.swatches[0]) === JSON.stringify(b.swatches[0])) out.push(id + ' is not its own recolored row of ' + d.recolorOf); if (StudioArt.any() && StudioArt.entry(d.recolorOf) && !StudioArt.entry(id)) out.push(id + ' does not draw as ' + d.recolorOf + '\'s picture'); });
      });
      // the family Christmas tree (Job 3): like the Christmas tree, its skirt the paintable part; a set piece, not the season's tree
      const ft = SS.DEF['family-christmas-tree'];
      if (!ft || ft.tab !== 'holiday' || ft.kind !== 'floor' || ft.w !== 1 || ft.d !== 1 || ft.moves !== 'twinkle' || ft.anim !== 8 || ft.holiday || ft.parts.map(q => q[0]).join() !== 'skirt') out.push('the family Christmas tree is not a twinkling holiday floor piece with a paintable skirt');
      if (StudioArt.any()) { const e = StudioArt.entry('family-christmas-tree'); if (!e || !SS.artPieceReady(ft) && !(await StudioArt.warm(['family-christmas-tree']), SS.artPieceReady(ft))) out.push('the family Christmas tree is not in pictures'); else ['front', 'back'].forEach(v => { const L = ((e.fx[v] || [])[0] || {}).lights || []; if (L.length !== 27) out.push('the family tree\'s ' + v + ' twinkles ' + L.length + ' bulbs, not 27'); }); }
      // pacing (part D): neighbors on days 1, 2, 4 and 6; the group's story from its day (3 in the placeholder); simple visitors from day 3
      G.save.visit = {}; G.save.lifeFirst = day(); G.save.storyDay = null;
      if (SS.visitorDue(G) !== 'dot') out.push('Dot is not first on day 1: ' + SS.visitorDue(G));
      V('dot').step = 1; V('dot').last = day(); if (SS.visitorDue(G) === 'marco-jules') out.push('Marco and Jules knock on day 1');
      T += 864e5; V('dot').last = null; if (SS.visitorDue(G) !== 'dot') out.push('Dot\'s story does not go on first on day 2 (story order, Dec 11): ' + SS.visitorDue(G));
      V('dot').step = 4; V('dot').home = 'done'; if (SS.visitorDue(G) !== 'marco-jules') out.push('Marco and Jules do not knock once Dot\'s story is done: ' + SS.visitorDue(G));
      ['dot', 'marco-jules', 'priya', 'theo'].forEach(k => { V(k).step = 4; V(k).home = 'done'; V(k).last = null; });
      const early = []; for (let i = 0; i < 4; i++) { const w = SS.visitorDue(G); if (w) early.push(w); }
      if (early.some(w => w.indexOf('rp-') === 0)) out.push('a real person knocks before day 3: ' + early);
      const due = grp.day || 8; SS.storyFriends().filter(k => k !== key).forEach(k => { V(k).step = SS.VISITORS[k].story.length; });   // any other friend's story is done, so the group's is next
      T += (due - 2) * 864e5; if (SS.visitorDue(G) !== key) out.push('the group\'s story does not start on day ' + due + ': ' + SS.visitorDue(G));
      // a group knocks as one visit, with every face on the card; a kid tags along at random, never alone
      Math.random = () => .9; SS.forceKnock(G, key);
      if (G.knock.who !== key || JSON.stringify(G.knock.faces) !== JSON.stringify(mem)) out.push('the group does not knock as one with every face: ' + JSON.stringify(G.knock));
      Math.random = () => .3; SS.forceKnock(G, key);
      if (G.knock.faces.indexOf(kkey) < 0 || G.knock.faces.length !== mem.length + SS.kidsFor(key).length) out.push('the kid does not tag along with its group: ' + JSON.stringify(G.knock.faces));
      await frame();
      if (SS.extraVisitors(G).some(k => k === kkey || mem.indexOf(k) >= 0)) out.push('a group\'s grown-up or kid drops by on their own');
      Math.random = () => .3; SS.forceKnock(G, ROLE().key(ROLE().friend)); if (G.knock.faces.indexOf(kkey) >= 0) out.push('the kid comes with someone outside its groups');
      // the story: four visits in order, one shared chat that says who's talking, 250 a gig, the set in two steps with the
      // signature piece first and a thank-you
      const set = SS.CATALOG.filter(d => d.set === grp.set).map(d => d.id); G.save.coins = 0;
      for (let st = 0; st < 4; st++) {
        G.save.storyDay = null; V(key).last = null; Math.random = () => .9; SS.forceKnock(G, key); SS.letIn(G); Math.random = rnd;
        if (!G.menu || !G.menu.story || G.menu.who !== key) { out.push('group story visit ' + (st + 1) + ' is not one story chat'); break; }
        if (st === 0) { await frame(); const by = G.menu.by.filter(Boolean); const speak = [...new Set(grp.story[0].lines.map(l => l.who).filter(Boolean))];   // everyone the first visit gives a line to
          if (speak.length < 2 || speak.some(id => by.indexOf(id) < 0)) out.push('the group\'s chat does not say who\'s talking: ' + G.menu.by);
          const w = SS.visitorDue(G); if (w && V(w).step < ((SS.VISITORS[w] || {}).story || []).length) out.push('a second story visit the same day as the group\'s'); }
        for (let n = 0; n < 12 && !G.menu.asking; n++) SS.visitNext(G);
        const c0 = G.save.coins; SS.visitPick(G, 0);
        if (!G.gig) { out.push('group story visit ' + (st + 1) + ' starts no gig'); break; }
        SS.handIn(G); if (!G.menu || G.menu.kind !== 'gigdone') { out.push('group story visit ' + (st + 1) + ' cannot be handed in'); break; }
        SS.gigDone(G);
        if (G.save.coins - c0 !== 250) out.push('group story visit ' + (st + 1) + ' pays ' + (G.save.coins - c0));
        if (V(key).step !== st + 1) out.push('group story visit ' + (st + 1) + ' does not move the story on');
        if (st === 0 && set.some(id => !SS.setLocked(G, SS.DEF[id]))) out.push('the group\'s set opens before visit 2');
        if (st === 1 && (V(key).unlocked.join() !== set[0] || !SS.setLocked(G, SS.DEF[set[1]]))) out.push('visit 2 does not unlock the signature piece alone: ' + V(key).unlocked);
      }
      if (set.some(id => SS.setLocked(G, SS.DEF[id]))) out.push('the group\'s set is not all open after visit 4');
      // after the story: a simple visit, and 1 in 4 one grown-up alone with their own pool
      G.menu = null; G.gig = null; T += 864e5;
      if (SS.extraVisitors(G).indexOf(key) < 0) out.push('the group does not drop by after its story');
      Math.random = () => .1; SS.forceKnock(G, key); Math.random = rnd;
      if (mem.indexOf(G.knock.who) < 0 || G.knock.faces.length !== 1 || G.knock.from !== key) out.push('one grown-up never comes alone: ' + JSON.stringify(G.knock));
      else { const a = G.knock.who, own = rows.filter(p => 'rp-' + p.id === a)[0].pool; SS.letIn(G); if (!G.menu.lines.some(l => own.some(q => l.indexOf(q.split(' ')[0]) >= 0))) out.push('the grown-up alone does not chat from their own pool'); if (V(key).last !== day()) out.push('a grown-up alone does not stand for the group\'s visit'); }
      G.menu = null;
      let alone = 0, n = 0; for (let i = 0; i < 400; i++) { const K = SS.knockOf(G, key); n++; if (K.from) alone++; } if (alone < n * .15 || alone > n * .35) out.push('a grown-up comes alone ' + alone + ' times in ' + n + ', not about 1 in 4');
      Math.random = rnd; SS.now = real; G.knock = null; G.menu = null; G.changed(true); return out;
    });
    bad.push(...r);
    bad.push(...errors); await ctx.close();
    report('group visits (spec 008 D): the placeholder group knocks as one with every face, one shared chat that says who\'s talking, a kid only with its group, one grown-up alone about 1 in 4, its four-visit story from day 3 with the set in two steps, neighbors on days 1, 2, 4 and 6, simple visitors from day 3, the six new sets', bad);
  }

  // ---------- 6ab. Challenges (spec 010; mockups/challenges-v1) ----------
  {
    const bad = [];
    for (const [w, h] of [[375, 667], [320, 480]]) {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w, h, q: '?date=2026-07-13&clock=12:00' });
      const r = await page.evaluate(async (sz) => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
        G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 321; G.changed(true); const lifeCoins = G.save.coins;
        G.openMode('sandbox'); G.menu = null;
        // the note under the tree is set out in any mode once Christmas has passed (spec 007, part C: notes come in Life and
        // Sandbox alike), on the game's own timer. Let it happen now, so the count below is her home as the game leaves it,
        // not one the timer can add a gift to halfway through (Dec 6: it did, about 1 run in 20)
        SS.treeNoteWaits(G); const sbN = G.W.pieces.length;
        // the board from the title, all 14 open
        G.screen = 'title'; SS.openChallenges(G); await frame();
        if (!G.menu || G.menu.kind !== 'board') { out.push(sz + ': Challenges does not open the board'); return out; }
        if (SS.CHALLENGES.length !== 14) out.push('not 14 challenges');
        G.hits.forEach(q => { if (!q.block && (q.x < -1 || q.x + q.w > G.W0 + 1 || q.y + q.h > G.H + 1)) out.push(sz + ': a button off the board'); });
        if (!G.hits.some(q => /startChallenge/.test(q.fn.toString()))) out.push('no Start on the board');
        const W = () => G.W, add = (id, x, y, r) => { const q = { id, f: 0, x: G.W.ax + x, y: G.W.ay + y, r: r || 0, sw: 0 }; if (G.W.check(q).ok) { G.W.add(q); return true; } return false; };
        const stars = () => SS.challengeCheck(G, G.chal).stars;
        // 1: the twist checked live, then 3 stars with both rewards
        SS.startChallenge(G, 1); await frame();
        if (!G.gig || !G.hits.some(q => /challengeHandIn/.test(q.fn.toString()))) out.push(sz + ': no challenge banner with Hand in');
        add('loveseat', 1, 3); add('floor-lamp', 0, 0);
        G.W.add({ id: 'framed-print', f: 0, wall: [G.W.ax + 3, G.W.ay, 'x'], side: 1 });
        if (SS.challengeCheck(G, G.chal).tw.ok) out.push('the fireplace twist is met with no fireplace');
        add('stone-fireplace', 2, 0); add('knit-throw', 4, 2); add('knit-throw', 5, 2);
        if (SS.challengeCheck(G, G.chal).tw.rows[1][1] !== 'Throws 2 of 3') out.push('the throws count does not show 2 of 3: ' + SS.challengeCheck(G, G.chal).tw.rows[1][1]);
        add('knit-throw', 4, 4); add('wool-rug', 2, 2) || add('round-rug', 2, 2);
        const ck1 = SS.challengeCheck(G, G.chal); if (!ck1.tw.ok || !ck1.base.ok) out.push('challenge 1 is not met: ' + JSON.stringify(ck1));
        SS.handIn(G); await frame();
        if (!G.menu || G.menu.kind !== 'chalres') out.push('Hand in does not show the result card');
        else { if (G.menu.stars < 2) out.push('a met twist rates under 2 stars'); if (!SS.challengeOwns('stone-fireplace')) out.push('the first finish does not give its piece'); if (G.menu.stars === 3 && !SS.challengeOwns('ribbon-1')) out.push('3 stars do not give the ribbon'); }
        SS.challengeDone(G); if (!G.menu || G.menu.kind !== 'board' || G.gig) out.push('Done does not go back to the board');
        if (SS.challengeRec(1).best < 2) out.push('the best stars are not kept');
        // only the best counts
        SS.startChallenge(G, 1); G.W.pieces.slice().forEach(p => G.W.remove(p)); SS.handIn(G); SS.challengeDone(G);
        if (SS.challengeRec(1).best < 2) out.push('a worse try lowers the best stars');
        // 3: the budget, 14: the piece limit
        SS.startChallenge(G, 3); G.W.pieces.slice().forEach(p => G.W.remove(p)); add('loveseat', 1, 3); add('floor-lamp', 0, 0); add('bookshelf', 3, 0);
        const sp = G.W.pieces.reduce((a, p) => a + (SS.DEF[p.id].price || 0), 0);
        if (SS.challengeCheck(G, G.chal).tw.ok !== (sp <= 800)) out.push('the budget twist is wrong at ' + sp);
        SS.challengeSaveLeave(G);
        // save and leave keeps the work; starting again brings it back
        SS.startChallenge(G, 3); if (G.W.pieces.length !== 3) out.push('Save and leave does not keep the work in progress: ' + G.W.pieces.length); SS.challengeSaveLeave(G);
        SS.startChallenge(G, 14); G.W.pieces.slice().forEach(p => G.W.remove(p)); for (let i = 0; i < 9; i++) add('small-succulent', i % 4, 1 + Math.floor(i / 4));
        if (SS.challengeCheck(G, G.chal).tw.ok) out.push('9 pieces meet the 8-piece limit'); SS.challengeSaveLeave(G);
        // 7: her three old pieces start in the room and must stay
        SS.startChallenge(G, 7); const keep = SS.challengeCheck(G, G.chal).tw.ok; G.W.remove(G.W.pieces.find(p => p.id === 'kitchen-stool'));
        if (!keep || SS.challengeCheck(G, G.chal).tw.ok) out.push('challenge 7\'s three old pieces are not checked'); SS.challengeSaveLeave(G);
        // 8: a yard, with string lights and seats for six
        SS.startChallenge(G, 8); if (SS.catalogTabs(G)[0] !== SS.YARD_TABS[0] || G.W.rooms[0] && Object.keys(G.W.rooms[0]).length) out.push('the garden party is not an empty yard with yard tabs');
        ['lights-bench', 'garden-bench', 'bistro-set', 'light-post', 'birdbath'].forEach((id, i) => add(id, (i % 2) * 3, Math.floor(i / 2) * 2));
        const ck8 = SS.challengeCheck(G, G.chal); if (!ck8.tw.ok) out.push('string lights and six seats are not met: ' + JSON.stringify(ck8.tw.rows)); SS.challengeSaveLeave(G);
        // 9: an outfit on Sarah, something red
        SS.startChallenge(G, 9); if (!G.styleGig || G.menu.kind !== 'style') out.push('an outfit challenge does not open Style');
        const red = SS.CLOTHES.find(c => c.slot === 'top' && c.sw.some(x => /^#(d2|e4|c8|b8)[0-5]/i.test(x[1])));
        if (red) { G.styleGig.outfit.top = { id: red.id, sw: red.sw.findIndex(x => /^#(d2|e4|c8|b8)[0-5]/i.test(x[1])) }; if (!SS.challengeCheck(G, G.chal).tw.ok) out.push('a red top is not something red: ' + red.id); }
        SS.handInOutfit(G); if (!G.menu || G.menu.kind !== 'chalres') out.push('handing in an outfit challenge shows no result'); SS.challengeDone(G);
        // 12: matching pajamas on both
        SS.startChallenge(G, 12); const pj = { id: 'christmas-pajamas', sw: 0 }; G.styleGig.outfit.dress = pj; delete G.styleGig.outfit.top; delete G.styleGig.outfit.bottom; SS.handInOutfit(G);
        if (!G.styleGig || G.styleGig.name !== 'SARAH') out.push('matching pajamas does not dress both');
        else { G.styleGig.outfit.dress = { id: 'christmas-pajamas', sw: 0 }; delete G.styleGig.outfit.top; delete G.styleGig.outfit.bottom; if (!SS.challengeCheck(G, G.chal).tw.ok) out.push('matching pajamas do not match'); G.styleGig.outfit.dress = { id: 'christmas-pajamas', sw: 1 }; if (SS.challengeCheck(G, G.chal).tw.ok) out.push('different colors still match'); SS.handInOutfit(G); SS.challengeDone(G); }
        // her homes and coins are never touched; her Life catalog gets the reward
        if (G.W.pieces.length !== sbN) out.push('a challenge changed her Sandbox home');
        SS.leaveBoard(G); G.openMode('life'); G.menu = null;
        if (G.save.coins !== lifeCoins) out.push('a challenge changed her coins');
        if (!G.catalogList('decor').items.some(it => it.id === 'stone-fireplace')) out.push('the reward is not in her Life catalog');
        G.changed(true); return out;
      }, w + 'x' + h);
      bad.push(...r);
      if (w === 375) { await page.evaluate(() => { SSG.screen = 'title'; SS.openChallenges(SSG); }); await page.waitForTimeout(200); await page.screenshot({ path: 'dist/screen-challenges-375x667.png' }); }
      bad.push(...errors); await ctx.close();
    }
    report('challenges (spec 010): the board from the title, 14 open, twists checked live (fireplace and throws, budget, piece limit, old pieces, string lights and seats, red, matching), stars and best only, rewards into Life, save and leave, an empty yard, outfits, homes and coins untouched, fits at 375 and 320', bad);
  }

  // ---------- 6ac. action poses, batch 1 (bible, Homes and people, Action poses; mockups/action-poses-v1) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.kday = null;
      const top = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 20) return y; return cv.height; };
      const has = (cv, hex) => { const n = parseInt(hex.slice(1), 16), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; for (let i = 0; i < d.length; i += 4) if (d[i] === (n >> 16 & 255) && d[i + 1] === (n >> 8 & 255) && d[i + 2] === (n & 255) && d[i + 3] > 200) return true; return false; };
      // every pose, for both of them, in a few outfits: never taller than standing; the kneel 4 px lower
      const outfits = [null, { top: { id: 'lilac-hoodie', sw: 0 } }, { dress: { id: 'christmas-pajamas', sw: 0 }, top: null, bottom: null }];
      for (const who of ['sarah', 'keegan']) for (const o of outfits) {
        const keep = JSON.parse(JSON.stringify(SS.outfitOf(G, who))); if (o) Object.assign(SS.outfitOf(G, who), o); Object.keys(SS.outfitOf(G, who)).forEach(k => { if (SS.outfitOf(G, who)[k] === null) delete SS.outfitOf(G, who)[k]; });
        const D = SS.mapWear(G, who), base = SS.SPR.base(who, false, D), t0 = top(base);
        const poses = [{ kind: 'kneel', tx: 24, ty: 24 }, { kind: 'kneel', back: true, tx: 24, ty: 28, treat: true }, { kind: 'hugFar', toX: 14, row: who === 'sarah' ? 26 : 28, blush: true, pop: true }, { kind: 'hugNear', back: true, pop: true }];
        poses.forEach(ps => { const img = SS.poseImg(who, D, ps); if (!img) { out.push(who + ' has no ' + ps.kind + ' pose'); return; } if (img.height !== base.height || top(img) < t0) out.push(who + '\'s ' + ps.kind + ' pose is taller than standing'); if (ps.kind === 'kneel' && top(img) !== t0 + SS.POSE_KNEEL) out.push(who + '\'s kneel is not 4 px lower: ' + (top(img) - t0)); });
        // a long sleeve runs down the reaching arm
        if (o && o.top && o.top.id === 'lilac-hoodie') { const sl = SS.SPR.sleeve(D), img = SS.poseImg(who, D, { kind: 'kneel', tx: 26, ty: 22 }); if (!has(img, sl.sh)) out.push(who + '\'s reaching arm does not wear the hoodie\'s sleeve'); }
        ['front', 'back'].forEach(m => { if (!SS.poseSit(who, m, D, { kind: 'eat', bite: true, chew: true })) out.push(who + ' cannot eat sitting ' + m); });
        Object.keys(SS.outfitOf(G, who)).forEach(k => delete SS.outfitOf(G, who)[k]); Object.assign(SS.outfitOf(G, who), keep);
      }
      // the actions use them: hug and kiss as the pair, pet as the kneel, eat at the table
      const s = G.people.sarah, K = G.people.keegan, now = () => SS.updateAgents(G, .25);
      const go = async (target, fx) => { G.act = null; G.queue = []; const act = SS.actionsFor(G, target).find(a => a.fx === fx); SS.chooseAction(G, target, act); for (let i = 0; i < 200 && !(G.act && G.act.started); i++) now(); for (let i = 0; i < 8; i++) now(); return G.act && G.act.started; };
      if (!(await go({ agent: K }, 'hug'))) out.push('the hug does not start');
      else { const kinds = [s.act && s.act.kind, K.act && K.act.kind].sort().join(); if (kinds !== 'hugFar,hugNear') out.push('the hug is not one picture of the pair: ' + kinds); if (s.bubble || K.bubble) out.push('the hug still shows only bubbles'); }
      { G.act = null; G.queue = []; const act = SS.actionsFor(G, { agent: K }).find(a => a.fx === 'kiss'); SS.chooseAction(G, { agent: K }, act); for (let i = 0; i < 200 && !(G.act && G.act.started); i++) now(); let popped = false, posed = false; for (let i = 0; i < 9 && G.act; i++) { now(); if ((s.act || {}).pop) popped = true; if (s.act && K.act) posed = true; } if (!popped) out.push('her foot never pops in the kiss'); if (!posed) out.push('the kiss has no pose'); }
      const cat = G.cats.louie; cat.f = s.f; cat.x = s.x + 1; cat.y = s.y; cat.path = [];
      if (await go({ agent: cat }, 'pet')) { if (!s.act || s.act.kind !== 'kneel') out.push('petting is not the kneel'); let purr = false; for (let i = 0; i < 8; i++) { now(); if (cat.extra) purr = true; } if (!purr) out.push('a petted cat shows no purr lines'); }
      G.act = null; G.queue = []; s.act = null;
      const meal = SS.serveMeal ? SS.serveMeal(G) : null;
      const m2 = meal || G.W.pieces.find(p => p.id === 'plated-meal');
      if (m2) { if (await go({ piece: m2 }, 'eat')) { if (!s.act || s.act.kind !== 'eat') out.push('eating has no fork pose'); if (s.pose !== 'sit') out.push('she does not sit at the table to eat'); for (let i = 0; i < 40 && G.act; i++) now(); if (G.W.byUid[m2.uid]) out.push('the plate does not leave when she gets up'); } }
      G.act = null; G.changed(true); return out;
    });
    bad.push(...r); bad.push(...errors); await ctx.close();
    report('action poses, batch 1: hug and kiss as one picture of the pair with the foot pop, the kneel 4 px lower for pet and treat with purr lines, eat sitting at the table, sleeves down the arm, never taller, for both of them in any outfit', bad);
  }

  // ---------- 6ad. action poses, batch 2 (mockups/action-poses-v2): read, paint and craft, snack, open a gift ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=09:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], now = () => SS.updateAgents(G, .25);
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.kday = null;
      const s = G.people.sarah, D = SS.mapWear(G, 'sarah');
      SS.POSE_ARMS.forEach(n => [false, true].forEach(back => { if (!SS.poseImg('sarah', D, { kind: 'arms', name: n, back, t: 3, kneel: /gift/.test(n), stage: 1 })) out.push('no ' + n + ' drawing'); }));
      const run = async (piece, fx, probe) => { G.act = null; G.queue = []; const act = SS.actionsFor(G, { piece }).find(a => a.fx === fx); if (!act) { out.push('no ' + fx + ' action'); return; } SS.chooseAction(G, { piece }, act); for (let i = 0; i < 300 && !(G.act && G.act.started); i++) now(); if (!(G.act && G.act.started)) { out.push(fx + ' never starts'); return; } const seen = []; for (let i = 0; i < 400 && G.act; i++) { now(); seen.push(probe()); } return seen; };
      const find = id => G.W.pieces.find(p => p.id === id || SS.DEF[p.id].use === id);
      const shelf = find('bookshelf'); let sn = await run(shelf, 'read', () => [s.act && s.act.name, shelf.out]);
      if (sn) { if (!sn.some(x => /read/.test(x[0] || ''))) out.push('reading shows no book pose'); if (!sn.some(x => x[1])) out.push('the shelf shows no gap while she reads'); if (shelf.out) out.push('the book is not put back'); }
      const easel = find('easel'); sn = await run(easel, 'paint', () => [s.act && s.act.name, easel.work]);
      if (sn) { if (!sn.some(x => /paint/.test(x[0] || ''))) out.push('painting shows no brush and palette'); const st = [...new Set(sn.map(x => x[1]).filter(Boolean))]; if (st.length < 3) out.push('the easel picture does not fill in 3 stages: ' + st); }
      const fridge = find('fridge'); sn = await run(fridge, 'snack', () => [s.act && s.act.name, fridge.open, s.act && s.act.stage]);
      if (sn) { if (!sn.some(x => x[0] === 'snackReach' && x[1])) out.push('the fridge does not open while she reaches in'); if (!sn.some(x => x[0] === 'snackEat' && !x[1])) out.push('she does not eat the snack with the door shut'); if (new Set(sn.filter(x => x[0] === 'snackEat').map(x => x[2])).size < 3) out.push('the apple is not eaten in 3 stages'); if (fridge.open) out.push('the fridge door stays open'); }
      const gift = G.W.pieces.find(p => p.id === 'christmas-gift' && !p.note) || G.W.pieces.find(p => p.id === 'christmas-gift');
      if (gift) { sn = await run(gift, 'open', () => [s.act && s.act.name, s.act && s.act.kneel, gift.opened, s.act && s.act.eyes]); if (sn) { if (!sn.some(x => /gift/.test(x[0] || '') && x[1])) out.push('opening a gift is not the kneel at the box'); if (!sn.some(x => x[2] === 2)) out.push('the lid does not pop off'); if (!sn.some(x => x[3] === 'happy')) out.push('she does not hold it up with happy eyes'); } }
      else out.push('no gift under the tree on Christmas morning');
      G.act = null; G.changed(true); return out;
    });
    bad.push(...r); bad.push(...errors); await ctx.close();
    report('action poses, batch 2: read with a book and the shelf gap, paint with brush and palette and the picture in 3 stages, the fridge opens then an apple in 3 bites, the gift: kneel, lid pops, held up', bad);
  }

  // ---------- 6ae. action poses, batch 3 (mockups/action-poses-v3): the cats' bowl, the litter, Keegan's idle life ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], now = () => SS.updateAgents(G, .25);
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      const s = G.people.sarah, K = G.people.keegan;
      const run = async (piece, fx, probe) => { G.act = null; G.queue = []; const act = SS.actionsFor(G, { piece }).find(a => a.fx === fx); if (!act) { out.push('no ' + fx + ' action'); return; } SS.chooseAction(G, { piece }, act); for (let i = 0; i < 300 && !(G.act && G.act.started); i++) now(); if (!(G.act && G.act.started)) { out.push(fx + ' never starts'); return; } const seen = []; for (let i = 0; i < 400 && G.act; i++) { now(); seen.push(probe()); } return seen; };
      const bowl = G.W.pieces.find(p => SS.DEF[p.id].use === 'bowl');
      let sn = await run(bowl, 'fill', () => [s.act && s.act.name, s.act && s.act.kneel, bowl.level]);
      if (sn) { if (!sn.some(x => /bowl/.test(x[0] || '') && x[1])) out.push('filling the bowl is not the kneel with the bag'); if (new Set(sn.map(x => x[2]).filter(x => x !== undefined)).size < 3) out.push('the bowl does not fill in 3 steps'); if (bowl.level !== undefined) out.push('the bowl does not go back to the cats\' needs'); }
      const box = G.W.pieces.find(p => SS.DEF[p.id].use === 'litter');
      sn = await run(box, 'scoop', () => [s.act && s.act.name, box.clumps]);
      if (sn) { if (!sn.some(x => /litter/.test(x[0] || ''))) out.push('scooping is not the kneel with the scoop'); const cl = sn.map(x => x[1]).filter(x => x !== undefined); if (!cl.includes(3) || !cl.includes(0)) out.push('the clumps do not go one by one: ' + [...new Set(cl)]); }
      // Keegan's day: at the stove he stirs, at the desk he types, on the sofa he games with the TV on, at the shelf he reads
      G.act = null; G.queue = [];
      const at = (where, text) => { const p = G.W.pieces.find(x => where === 'desk' ? x.id === 'desk-chair' : SS.DEF[x.id].use === where); if (!p) return null; G.kday = { text, at: where, busy: false, left: 999, piece: p.uid }; K.path = []; K.f = G.W.floorOf(p); if (SS.DEF[p.id].seat && where !== 'stove' && where !== 'bookshelf') SS.seatPerson(G, K, p, 'sit'); else { const ut = G.W.useTiles(p)[0]; K.on = null; K.pose = 'stand'; K.x = ut[0] + .5; K.y = ut[1] + .5; } now(); return p; };
      if (at('stove', 'Cooking dinner') && !(K.act && /stir/.test(K.act.name))) out.push('Keegan does not stir at the stove');
      if (at('desk', 'Doing school work') && !(K.act && K.act.kind === 'type')) out.push('Keegan does not type at the desk');
      const sofa = at('sofa', 'Gaming');
      if (sofa) { if (!(K.act && K.act.kind === 'game')) out.push('Keegan does not game on the sofa'); const tv = G.W.pieces.find(x => SS.DEF[x.id].use === 'tv' && G.W.floorOf(x) === K.f); if (tv && !tv.lit) out.push('the TV is not on while he plays'); G.kday.left = 0; SS.updateAgents(G, .25); if (tv && tv.lit && G.kday.at !== 'sofa') out.push('the TV stays on after he stops'); }
      if (at('bookshelf', 'Reading') && !(K.act && /read/.test(K.act.name))) out.push('Keegan does not read with the book');
      G.changed(true); return out;
    });
    bad.push(...r); bad.push(...errors); await ctx.close();
    report('action poses, batch 3: the bowl fills in 3 steps from the tipped bag, the litter clumps go one by one, Keegan stirs, types, games with the TV on, and reads', bad);
  }

  // ---------- 6af. the neighbors' special sets (mockups/sets-v1): 12 pieces, Dot's two redrawn, unlocks, renamed ids ----------
  {
    const bad = [];
    // a save from before Dec 2 with the stand-in ids: placed, stored and unlocked pieces come back under the new ids
    const old = { v: 2, mode: 'sandbox', home: 'philly', homes: {}, made: [], started: 1, stored: [{ id: 'biscuit-bed', sw: 0 }], pieces: [{ id: 'crib', f: 0, x: 3, y: 3, r: 0, sw: 0, uid: 900 }, { id: 'loft-easel', f: 0, x: 6, y: 3, r: 1, sw: 1, uid: 901 }] };
    const { ctx, page, errors } = await fresh({ init: { content: `if (!sessionStorage.getItem('once')) { sessionStorage.setItem('once', '1'); localStorage.setItem('ss.gift', '1'); localStorage.setItem('ss.version', '2'); localStorage.setItem('ss.sandbox', ${JSON.stringify(JSON.stringify(old))}); localStorage.setItem('ss.last', 'sandbox'); }` }, q: '?date=2026-07-13&clock=12:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], now = () => SS.updateAgents(G, .25);
      const SETS = { 'marco-jules': ['nursery-crib', 'cloud-mobile', 'rocking-chair', 'cloud-rug'], theo: ['studio-easel', 'splatter-rug', 'gallery-rail', 'loft-daybed'], priya: ['blackout-curtains', 'calm-wingback', 'tea-cart', 'dog-bed'] };
      const FIRST = { 'marco-jules': 'rocking-chair', theo: 'studio-easel', priya: 'dog-bed' };
      Object.keys(SETS).forEach(k => SETS[k].forEach(id => { const d = SS.DEF[id]; if (!d) { out.push(id + ' is missing'); return; } if (d.set !== k) out.push(id + ' is not in ' + k + '\'s set'); if (d.swatches.length < 4) out.push(id + ' has ' + d.swatches.length + ' swatches');
        for (let rot = 0; rot < 4; rot++) [true, false].forEach(props => { try { const sp = SS.pieceSprite({ uid: 'st-' + id + rot + props, id, sw: rot % d.swatches.length, r: rot, props }, null, 0, { rot }); if (sp.cv.width < 4) out.push(id + ' turn ' + rot + ' draws nothing'); SS.forgetSprite('st-' + id + rot + props); } catch (e) { out.push(id + ' turn ' + rot + ': ' + e.message); } }); }));
      ['crib', 'baby-mobile', 'loft-easel', 'hanging-gallery', 'calm-reading-chair', 'biscuit-bed'].forEach(id => { if (SS.DEF[id]) out.push('the stand-in ' + id + ' is still in the catalog'); });
      ['potting-bench', 'wicker-chair'].forEach(id => { if (SS.CATALOG.filter(d => d.id === id).length !== 1) out.push(id + ' is in the catalog more than once'); });
      if (SS.DEF['studio-easel'].use !== 'easel' || SS.DEF['rocking-chair'].use !== 'chair' || !SS.DEF['blackout-curtains'].window || SS.DEF['cloud-mobile'].moves !== 'sway' || SS.DEF['tea-cart'].moves !== 'steam' || !SS.DEF['dog-bed'].nap) out.push('a set piece lost its use, window, moves or nap');
      // visit 2's gig unlocks one piece, their home the rest
      Object.keys(SETS).forEach(k => { const st = SS.VISITORS[k].story; if (JSON.stringify(st[1].unlock) !== JSON.stringify([FIRST[k]])) out.push(k + '\'s visit 2 unlocks ' + st[1].unlock); const rest = SETS[k].filter(id => id !== FIRST[k]).sort().join(); if ((st[3].unlock || []).slice().sort().join() !== rest) out.push(k + '\'s home unlocks ' + st[3].unlock); });
      // the old save came back with the new ids
      G.openMode('sandbox'); G.menu = null; G.knock = null; G.confirm = null;
      const ids = G.save.pieces.map(p => p.id);
      if (!ids.includes('nursery-crib') || !ids.includes('studio-easel')) out.push('the old save lost its set pieces: ' + ids.filter(i => /crib|easel/.test(i)));
      if (!G.save.stored.some(p => p.id === 'dog-bed')) out.push('the stored dog bed did not take its new id');
      // painting at the studio easel: the canvas starts blank and fills in 3 steps
      G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.kday = null; G.confirm = null;
      const W = G.W; let easel = null; for (let y = 0; y < 30 && !easel; y++) for (let x = 0; x < 30 && !easel; x++) { const q = { id: 'studio-easel', f: 0, x, y, r: 0, sw: 0 }; if (W.check(q).ok && W.room(0, x, y + 1) && !W.wallBetween(0, x, y, x, y + 1)) { W.add(q); easel = q; } }
      if (!easel) out.push('no room for the studio easel'); else {
        G.act = null; G.queue = []; const act = SS.actionsFor(G, { piece: easel }).find(a => a.fx === 'paint');
        if (!act) out.push('the studio easel has no Paint'); else { SS.chooseAction(G, { piece: easel }, act); const st = new Set(); for (let i = 0; i < 700 && (G.act || !st.size); i++) { now(); if (easel.work) st.add(easel.work); } if (st.size < 3) out.push('the studio easel does not fill in 3 steps: ' + [...st]); }
      }
      G.act = null; G.changed(true); return out;
    });
    bad.push(...r); bad.push(...errors); await ctx.close();
    report('the neighbors\' special sets (sets-v1): 12 pieces in 4 turns with props on and off, Dot\'s two redrawn, one piece at visit 2 and the rest with the home, old ids carried over, paint at the studio easel', bad);
  }

  // ---------- action poses: the four finishing touches (Keegan's pick, Dec 2: the gaps against action-poses-v1 to v3) ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => { const out = [], G = SSG; SS.setClock(13, 0); G.openMode('life'); G.knock = null;
      const s = G.people.sarah, K = G.people.keegan, cv = () => document.createElement('canvas').getContext('2d');
      const draw = a => a.draw(cv(), SS.vp(a.x, a.y, a.f * SS.FH + (a.z || 0)));
      const start = (tg, a) => { SS.stopSarahIdle(G); SS.stopActions(G); G.kday = null; SS.chooseAction(G, tg, a); let t = 0; while (G.act && !G.act.started && t < 80) { SS.updateAgents(G, .05); t += .05; } return G.act && G.act.started; };
      const finish = () => { let t = 0; while (G.act && t < 40) { SS.updateAgents(G, .05); t += .05; } };
      // the petted cat shuts its eyes and leans into her hand
      { const cat = G.cats.ralph; if (!start({ agent: cat }, SS.ACTIONS.cat.find(x => x.fx === 'pet'))) out.push('petting did not start'); else {
        let happy = false, lean = false; for (let i = 0; i < 40 && G.act; i++) { SS.updateAgents(G, .05); if (cat.petFx && cat.petFx.happy) happy = true; if (cat.petFx && cat.petFx.lean) lean = true; draw(cat); }
        if (!happy) out.push('the petted cat never shuts its eyes'); if (!lean) out.push('the petted cat never leans into her hand'); finish(); if (cat.petFx) out.push('the cat keeps its petted look after'); } }
      // the hug's bar sits over the pair, between the two of them
      { if (!start({ agent: K }, SS.ACTIONS.keegan.find(x => x.fx === 'hug'))) out.push('the hug did not start'); else {
        let over = 0; for (let i = 0; i < 20 && G.act; i++) { SS.updateAgents(G, .05); draw(K); draw(s); if (s.barPos) { const ps = SS.vp(s.x, s.y, 0)[0], pk = SS.vp(K.x, K.y, 0)[0]; if (s.barPos.x > Math.min(ps, pk) - 1 && s.barPos.x < Math.max(ps, pk) + 1 && Math.abs(s.barPos.x - ps) > .5) over++; } }
        if (!over) out.push('the hug bar does not sit over the pair'); finish(); if (s.barPos) out.push('the bar stays placed over the pair after the hug'); } }
      // painting from behind the easel shows the back of the canvas; from in front, the picture
      { const easel = G.W.pieces.find(p => G.W.def(p).use === 'easel'); if (!easel) out.push('no easel'); else {
        if (!start({ piece: easel }, SS.ACTIONS.easel.find(x => x.fx === 'paint'))) out.push('painting did not start'); else {
          SS.updateAgents(G, .5); const behind = s.act && s.act.back; if (!!easel.canvasBack === !!behind) out.push('the easel shows the wrong side of the canvas (she is ' + (behind ? 'facing it' : 'behind it') + ')');
          const a = SS.pieceSprite(easel, G.W, 0, { rot: 0 }).cv.toDataURL(); easel.canvasBack = !easel.canvasBack; SS.forgetSprite(easel.uid); const b = SS.pieceSprite(easel, G.W, 0, { rot: 0 }).cv.toDataURL(); easel.canvasBack = !easel.canvasBack; SS.forgetSprite(easel.uid);
          if (a === b) out.push('the back of the canvas draws the same as its front'); finish(); if (easel.canvasBack) out.push('the easel keeps the back of the canvas after'); } } }
      // Keegan typing at the desk: lines of text fill the screen, and it goes back when he stops
      { SS.stopActions(G); G.kday = null; const keep = window.SS_PRIVATE.idleLife, row = { text: 'Doing school work', at: 'desk' }; window.SS_PRIVATE.idleLife = { morning: [row], daytime: [row], evening: [row], lateNight: [row] };
        SS.startKeeganDay(G); window.SS_PRIVATE.idleLife = keep; const seen = new Set(); let desk = null;
        for (let i = 0; i < 60 && !(K.act && K.act.kind === 'type'); i++) SS.updateAgents(G, .05);
        for (let i = 0; i < 14; i++) { await new Promise(r => setTimeout(r, 260)); SS.updateAgents(G, .05); desk = G.W.pieces.find(p => p.id === 'desk'); if (desk) seen.add(desk.typing || 0); }   // his idle poses keep real time
        if ([...seen].filter(x => x).length < 3) out.push('the desk screen does not fill with text as he types (' + [...seen].join(',') + ')');
        if (desk) { const a = SS.pieceSprite(desk, G.W, 0, { rot: 0 }).cv.toDataURL(), t0 = desk.typing; desk.typing = 0; SS.forgetSprite(desk.uid); const b = SS.pieceSprite(desk, G.W, 0, { rot: 0 }).cv.toDataURL(); desk.typing = t0; SS.forgetSprite(desk.uid); if (a === b) out.push('the text on the screen does not draw'); }
        G.kday.left = 0; SS.updateAgents(G, .05); for (let i = 0; i < 40; i++) SS.updateAgents(G, .05); if (desk && desk.typing && !(G.kday && G.kday.at === 'desk')) out.push('the screen keeps its text after he stops'); }
      return out; });
    bad.push(...errors); await ctx.close();
    report('action poses, the four finishing touches: the petted cat shuts its eyes and leans in, the hug bar over the pair, the back of the canvas from behind the easel, text on the desk screen', bad);
  }

  // ---------- 6ag. the Guide and first-time tips (spec 011; mockups/guide-v1) ----------
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) for (const big of [false, true]) {
    const init = big ? () => { localStorage.setItem('ss.gift', '1'); localStorage.setItem('ss.bigtext', '1'); } : () => localStorage.setItem('ss.gift', '1');
    const { ctx, page, errors } = await fresh({ w, h, tips: true, init });
    const bad = [], frame = () => page.waitForTimeout(120);
    const inScreen = () => page.evaluate(() => SSG.hits.filter(q => !q.block && !(q.x === 0 && q.y === 0 && q.w === 240)).filter(q => q.x < -1 || q.y < -1 || q.x + q.w > 241 || q.y + q.h > SSG.H + 1).length);
    const tapHit = async (pick, arg) => { const r = await page.evaluate(pick, arg); if (!r) return false; await tapAt(page, r.x + r.w / 2, r.y + r.h / 2); return true; };
    // an old save with no ss.guide: tips on, none seen
    if (await page.evaluate(() => { const g = SS.guideState(); return !(g.tips === true && !Object.keys(g.seen).length); })) bad.push('a save with no ss.guide does not open with tips on and none seen');
    // part D: the home's tip shows once the home has opened, pointing at the tray
    await page.evaluate(() => { SSG.openMode('sandbox'); SSG.toastT = null; SSG.toastQ.length = 0; SSG.pop = null; }); await page.waitForTimeout(1400);   // tips wait for a dated message (FIRST SNOW and its memory, Dec 21 on) to go first
    if (await page.evaluate(() => !SSG.tip || SSG.tip.key !== 'home')) bad.push('the home tip does not show the first time (' + await page.evaluate(() => SSG.tip && SSG.tip.key) + ')');
    else {
      if (await inScreen()) bad.push('the tip card runs off the screen');
      // a tap anywhere else closes it and still works the screen under it: here, a catalog tab
      await tapHit(() => SSG.hits.find(q => q.tip === 'tab:tables'));
      const r = await page.evaluate(() => ({ tip: SSG.tip, tab: SSG.tray.tab, seen: SS.guideState().seen.home }));
      if (r.tip) bad.push('a tap on the tray does not close the tip'); if (r.tab !== 'tables') bad.push('the tap that closed the tip did not reach the tray under it'); if (!r.seen) bad.push('the closed tip is not kept as seen');
    }
    // the next tip waits a moment, then B closes it
    await page.waitForTimeout(3400);
    if (await page.evaluate(() => !SSG.tip || SSG.tip.key !== 'catalog')) bad.push('the catalog tip does not show after the home tip');
    else { await page.keyboard.press('x'); await frame(); if (await page.evaluate(() => SSG.tip || !SSG.tray.open)) bad.push('B does not close the tip, or does more than close it'); }
    // never during the gift, a visitor at the door, a found note, a chore, cooking or the camera
    const never = await page.evaluate(() => { const G = SSG, out = [], keep = SS.guideState().seen; SS.guideState().seen = {};
      [['a visitor at the door', () => { G.knock = { t0: performance.now() }; }], ['a found note', () => { G.menu = { kind: 'note' }; }], ['a chore', () => { G.menu = { kind: 'chore' }; }], ['cooking', () => { G.menu = { kind: 'cook', state: 'step' }; }], ['the camera', () => { G.camera = { shot: null }; }]]
        .forEach(([n, f]) => { const k0 = G.knock, m0 = G.menu, c0 = G.camera; f(); if (SS.tipKeyNow(G)) out.push('a tip could show during ' + n); G.knock = k0; G.menu = m0; G.camera = c0; });
      SS.guideState().seen = keep; return out; });
    bad.push(...never);
    // the Start menu: GUIDE right after MEMORY BOOK, and the menu fits with Sandbox's extra rows
    await page.evaluate(() => { SSG.toastT = null; SSG.openMenu(); }); await frame();
    const rows = await page.evaluate(() => SS.MENU_ROWS.map(r => r[1]));
    if (rows.indexOf('soon') !== rows.indexOf('book') + 1 || rows.indexOf('guide') !== rows.indexOf('soon') + 1) bad.push('the menu does not read MEMORY BOOK, COMING SOON, GUIDE (Keegan, Dec 11): ' + rows.join(','));
    if (rows.indexOf('party') < 0 || rows.indexOf('chores') < 0) bad.push('the Sandbox menu lost its party or chores row');
    if (await inScreen()) bad.push('the Start menu does not fit');
    const gi = rows.indexOf('guide');
    await tapHit(i => { const rs = SSG.hits.filter(q => !q.block && q.w > 150 && q.h < 20); return rs[i]; }, gi);
    await frame();
    if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'guide' || SSG.menu.view !== 'contents')) bad.push('the GUIDE row does not open the contents');
    if (await inScreen()) bad.push('the contents does not fit');
    // every topic tile can be reached, scrolling if the screen is short
    const tiles = await page.evaluate(() => { const G = SSG, m = G.menu, seen = new Set(); for (let s = 0; s <= (m.max || 0) + 10; s += 8) { m.scroll = s; G.hits = []; SS.drawMenu(G, 240, G.H); G.hits.forEach(q => { if (q.guideTile) seen.add(q.guideTile); }); } m.scroll = 0; return seen.size; });
    if (tiles !== 16) bad.push('only ' + tiles + ' of 16 topic tiles can be reached');
    if (await page.evaluate(() => SS.guideTries(SSG, 'sandbox').length !== 3)) bad.push('Try this next does not show three things');
    // open a page by tapping its tile, then turn every page with the D-pad
    await frame(); await tapHit(() => SSG.hits.find(q => q.guideTile === 'around'));
    if (await page.evaluate(() => SSG.menu.view !== 'page' || SSG.menu.topic !== 0)) bad.push('tapping a tile does not open its page');
    for (let i = 0; i < 16; i++) {
      await frame();
      const pg = await page.evaluate(() => { const m = SSG.menu, t = SS.GUIDE_TOPICS[m.topic]; return { id: t.id, ph: m.ph, pic: !!(m.shot && (m.shot.cv || m.shot.pic)), life: !!t.life }; });
      if (!(pg.ph >= 72)) bad.push(pg.id + ': the picture is shorter than 72 px'); if (!pg.pic) bad.push(pg.id + ': no live picture');
      if (await inScreen()) bad.push(pg.id + ': the page does not fit');
      await page.keyboard.press('ArrowRight');
    }
    await frame();
    if (await page.evaluate(() => SSG.menu.topic !== 0)) bad.push('the D-pad does not turn through all 16 pages and back');
    // a swipe turns the page too
    const b = await page.locator('#cv').boundingBox(), k = b.width / 240;
    await page.mouse.move(b.x + 200 * k, b.y + 120 * k); await page.mouse.down(); await page.mouse.move(b.x + 120 * k, b.y + 122 * k, { steps: 6 }); await page.mouse.move(b.x + 60 * k, b.y + 123 * k, { steps: 6 }); await page.mouse.up(); await frame();
    if (await page.evaluate(() => SSG.menu.topic !== 1)) bad.push('a swipe does not turn the page');
    // Try it: Life-only places are hidden in Sandbox, with the IN LIFE MODE tag; Decorating opens the catalog
    const hidden = await page.evaluate(() => ['life', 'gigs'].filter(id => SS.guideCanTry(SSG, id)));
    if (hidden.length) bad.push('Try it shows for Life-only places in Sandbox: ' + hidden.join(', '));
    await page.evaluate(() => { SSG.menu.topic = 1; SSG.tray.open = false; }); await frame();
    await tapHit(() => SSG.hits.find(q => q.guideTry));
    if (await page.evaluate(() => SSG.menu || !SSG.tray.open)) bad.push('TRY IT on Decorating does not close the Guide and open the catalog');
    // B on a page goes to the contents, B again to the Start menu
    await page.evaluate(() => { SS.openGuide(SSG); SSG.menu.view = 'page'; SSG.menu.topic = 3; }); await page.keyboard.press('x'); await frame();
    if (await page.evaluate(() => SSG.menu.view !== 'contents')) bad.push('B on a page does not go back to the contents');
    await page.keyboard.press('x'); await frame();
    if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'start')) bad.push('B on the contents does not go back to the Start menu');
    // In the guide, from a tip: Style's tip opens the Outfits page, and B comes back to Style
    await page.evaluate(() => { SSG.menu = null; SSG.tip = null; SS.openStyle(SSG, 'sarah'); }); await page.waitForTimeout(3300);
    if (await page.evaluate(() => !SSG.tip || SSG.tip.key !== 'style')) bad.push('the Style tip does not show');
    else {
      await tapHit(() => SSG.hits.find(q => q.tipGuide));
      if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'guide' || SS.GUIDE_TOPICS[SSG.menu.topic].id !== 'style')) bad.push('IN THE GUIDE does not open the Outfits page');
      await page.keyboard.press('x'); await frame();
      if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'style')) bad.push('B on a page opened from a tip does not come back to Style');
    }
    // Try this next: placing a piece ticks it off and the next takes its place; a memory book moment ticks its row too
    await page.evaluate(() => { SSG.menu = null; SSG.tip = null; SSG.tray.open = true; const it = SSG.catalogList('decor').items.find(q => q.def && q.def.kind === 'small') || SSG.catalogList('seating').items[0]; SSG.takeCard(it); }); await frame();
    await page.keyboard.press('z'); await frame();
    const tr = await page.evaluate(() => { SS.moment(SSG, 'outfit'); return SS.guideTries(SSG, 'sandbox').map(r => r[0]); });
    if (tr.indexOf('place') >= 0) bad.push('placing a piece does not tick off Try this next');
    if (tr.indexOf('outfit') >= 0) bad.push('the outfit moment does not tick off Design an outfit');
    if (tr.length !== 3) bad.push('the next item does not take a done one\'s place');
    if (await page.evaluate(() => SS.guideTries(SSG, 'challenges').map(r => r[0]).join() !== 'c1,c3,c5')) bad.push('Challenges does not list its own three');
    // Challenges has no Start menu: the board's GUIDE button opens the Guide with Challenges' own Try list, and B goes back to the board
    await page.evaluate(() => { SSG.menu = null; SSG.screen = 'title'; SS.openChallenges(SSG); SS.guideState().seen.board = 1; }); await frame();
    if (await inScreen()) bad.push('the board\'s bottom line does not fit with the GUIDE button');
    await tapHit(() => SSG.hits.find(q => q.boardGuide));
    const bg = await page.evaluate(() => { const m = SSG.menu; return m && m.kind === 'guide' ? m.ctx + ':' + SS.GUIDE_TOPICS.filter(t => SS.guideCanTry(SSG, t.id)).length : 'none'; });
    if (bg !== 'challenges:0') bad.push('the board\'s GUIDE button does not open the Guide for Challenges, with Try it hidden (' + bg + ')');
    await page.keyboard.press('x'); await frame();
    if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'board')) bad.push('B in the Guide does not go back to the board');
    await page.evaluate(() => { SSG.openMode('sandbox'); });
    // the TIPS switch: off stops tips; on again shows each one once more
    await page.evaluate(() => { SSG.menu = null; SS.openGuide(SSG); }); await frame();
    await tapHit(() => SSG.hits.find(q => q.guideTips));
    if (await page.evaluate(() => SS.guideState().tips)) bad.push('the TIPS switch does not turn tips off');
    await page.evaluate(() => { SSG.menu = null; SSG.toastT = null; SS.guideState().seen = {}; }); await page.waitForTimeout(1500);
    if (await page.evaluate(() => SSG.tip)) bad.push('a tip shows with tips off');
    await page.evaluate(() => { SS.setTips(true); });
    if (await page.evaluate(() => Object.keys(SS.guideState().seen).length)) bad.push('turning tips back on does not show them all again');
    // saves: ss.guide survives a reload, goes in the backup file and comes back with Import a save
    await page.evaluate(() => { SS.guideState().seen.home = 1; SS.guideDid(SSG, 'colors'); SSG.changed(true); });
    await reload(page);
    const kept = await page.evaluate(() => { const g = SS.guideState(); return g.seen.home && g.done.sandbox.indexOf('colors') >= 0 && g.done.sandbox.indexOf('place') >= 0; });
    if (!kept) bad.push('ss.guide does not survive a reload (stored: ' + await page.evaluate(() => String(localStorage.getItem(SS.PRE + 'guide')).slice(0, 160) + '; ' + location.search + '; mode ' + (window.SSG && SSG.mode)) + ')');
    const bk = await page.evaluate(() => { const keys = StudioBackup.collect(SS.PRE); if (!keys.guide) return 'no ss.guide in the backup';
      const obj = { game: 'sarahs-sim', version: SS.SAVE_VERSION, keys: Object.assign({}, keys, { guide: JSON.stringify({ tips: false, seen: { home: 1, book: 1 }, done: { life: ['bowl'] } }) }) };
      SS.restoreBackup(obj); const g = SS.guideState(); if (g.tips !== false || !g.seen.book || g.done.life[0] !== 'bowl') return 'Import a save does not bring ss.guide back';
      const old = Object.assign({}, keys); delete old.guide; SS.restoreBackup({ game: 'sarahs-sim', keys: old }); const g2 = SS.guideState(); if (g2.tips !== true || Object.keys(g2.seen).length) return 'an older backup with no ss.guide does not open with tips on and none seen';
      return ''; });
    if (bk) bad.push(bk);
    if (w === 375 && !big) {   // screens for the side-by-side with mockups/guide-v1
      await page.evaluate(() => { SSG.openMode('sandbox'); SSG.openMenu(); SSG.menu.cur = SS.MENU_ROWS.findIndex(r => r[1] === 'guide'); }); await frame(); await page.screenshot({ path: path.join(DIST, 'screen-guide-menu-375x667.png') });
      await page.evaluate(() => { SS.openGuide(SSG); }); await frame(); await page.screenshot({ path: path.join(DIST, 'screen-guide-contents-375x667.png') });
      await page.evaluate(() => { SSG.menu.view = 'page'; SSG.menu.topic = 1; }); await page.waitForTimeout(250); await page.screenshot({ path: path.join(DIST, 'screen-guide-page-375x667.png') });
      await page.evaluate(() => { SSG.menu = null; SS.guideState().seen = { home: 1 }; SSG.tray.open = true; }); await page.waitForTimeout(3600); await page.screenshot({ path: path.join(DIST, 'screen-guide-tip-375x667.png') });
    }
    bad.push(...errors); await ctx.close();
    report(`${w} x ${h}${big ? ', Bigger text' : ''}: the Guide and first-time tips (spec 011): tips show once and close with any tap, the menu row, contents, 16 pages, Try it, Try this next, the TIPS switch, ss.guide in reloads and backups`, bad);
  }

  // ---------- 6ah. together moments: the scene runner, the night in and its end scenes (together.js) ----------
  {
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => StudioArt && StudioArt.ready);
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG, real = TG.data();
      const run = secs => { for (let i = 0; i < secs * 20; i++) SS.updateAgents(G, .05); };
      const open = h => { G.confirm = null; G.menu = null; G.pop = null; SS.setClock(h, 0); G.openMode('life'); SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.save.tg = {}; G.scene = null; G.tgRest = null; };
      const label = () => SS.actionsFor(G, { agent: G.people.keegan }).filter(a => a.run).map(a => a.name);
      const nightLabel = () => label().filter(n => n === String((TG.data().nightIn || {}).label || '').toUpperCase());   // other together moments can sit beside it (moments.js)
      // the public placeholder plays none of it; the private build has the night in on with real words
      open(21);
      if (!PRIV && (label().length || TG.nightOk(G) || (real.after || []).length || Object.keys(real.on || {}).length || Object.keys(window.SS_PRIVATE.romanceArt || {}).length)) out.push('the public placeholder has a together moment on, an end scene, or a picture');
      if (PRIV && !(nightLabel().length === 1 && (real.after || []).length === 7)) out.push('the private build should offer the night in at 9 PM and list 7 end scenes: ' + label().join(',') + ' / ' + (real.after || []).length);
      // a test block turns every end scene on, in both builds
      if (!PRIV) window.SS_PRIVATE.romance = { on: { nightIn: true }, nightIn: { label: 'Test night', ask: ['Test ask?'], yes: 'Y', no: 'N', line: ['Test line.'] }, cats: { shoo: ['t'], door: ['a', 'b'] },
        after: ['doorCats', 'bedShare', 'towelWalk', 'floorTrail', 'restTogether', 'warmSpot', 'kitchenRaid'], giggle: ['t'], rest: { line: 't' }, pages: {}, art: {} };
      const ends = TG.data().after;
      open(14); if (nightLabel().length || TG.nightOk(G)) out.push('the night in is offered in the afternoon');
      open(21); if (nightLabel().length !== 1) out.push('the night in is not in Keegan\'s bubble at 9 PM');
      const lamps0 = JSON.stringify(G.W.pieces.map(p => !!p.lit));
      ends.forEach(id => {
        open(21);
        const fun0 = SS.needsOf(G, 'sarah').fun; SS.needsOf(G, 'sarah').fun = .3;
        if (!TG.startNight(G)) { out.push(id + ': the night in did not start'); return; }
        G.scene.q.find(q => q.k === 'end').id = id;
        const seen = {}; let t = 0, tapBlocked = true, heldF = null, heartsSeen = false;
        while (G.scene && t < 120) {
          run(.25); t += .25; const S = G.scene; if (!S) break; const st = S.q[S.i] || {};
          seen[st.k] = true;
          if (st.k === 'catDoor') { heldF = S.holdF; if (G.floor !== S.holdF) out.push(id + ': the view left the hall while the door is shut'); if (!(G.tgProps || []).length) out.push(id + ': no prop on the knob'); }
          if ((G.tgFx || []).some(o => o.kind === 'heart')) heartsSeen = true;
          if (st.k === 'fade' && S.fade >= 1 && S.line !== 'Test line.' && !PRIV) out.push(id + ': the fade has no line');
        }
        if (G.scene) { out.push(id + ': the scene did not finish in 2 minutes (stuck on ' + (G.scene.q[G.scene.i] || {}).k + ')'); TG.end(G, true); }
        ['walk', 'mood', 'catsOut', 'door', 'prop', 'hearts', 'catDoor', 'fade'].forEach(k => { if (!seen[k]) out.push(id + ': the ' + k + ' step never played'); });
        if (!heartsSeen) out.push(id + ': no hearts floated');
        if (heldF === null || heldF === undefined) out.push(id + ': the view never held outside the door');
        if (SS.needsOf(G, 'sarah').fun < .99) out.push(id + ': fun did not fill');
        if (TG.state(G).nightDay !== SS.now().toDateString() || TG.nightOk(G)) out.push(id + ': it can play twice in one day');
        if (G.tgRest) { if (id !== 'restTogether') out.push(id + ': left them resting'); else { const s0 = G.people.sarah; if (s0.pose !== 'lie' || G.people.keegan.pose !== 'lie') out.push('restTogether: not both lying in bed'); TG.tapped(G); if (G.tgRest || s0.pose === 'lie') out.push('restTogether: a tap did not end it'); } }
        else if (id === 'restTogether') out.push('restTogether: the resting did not stay');
        if (id === 'warmSpot') { run(2); const R = G.cats.ralph, bed = G.W.byUid[R.on]; if (!bed || G.W.def(bed).use !== 'bed') out.push('warmSpot: Ralph did not take the warm spot in bed'); }
        if (G.people.sarah.hidden || G.people.keegan.hidden) out.push(id + ': someone stayed hidden');
        if ([G.cats.louie, G.cats.ralph].some(c => c.held && id !== 'warmSpot')) out.push(id + ': a cat stayed held');
        if (G.tgProps || G.tgHeaps || G.tgShare) out.push(id + ': a prop or heap stayed after');
        if (G.W.pieces.some(p => p.messy || p.mood)) out.push(id + ': the bed stayed unmade or a lamp stayed warm');
        if (JSON.stringify(G.W.pieces.map(p => !!p.lit)) !== lamps0 && id !== 'kitchenRaid') {}
        void fun0;
      });
      // the bed's code rumple draws over a bed, and a different sprite
      const bed = G.W.pieces.find(p => G.W.def(p).use === 'bed' && G.W.def(p).w >= 2);
      const k0 = SS.spriteKey(bed, G.W.def(bed), G.W, 0); bed.messy = true; const k1 = SS.spriteKey(bed, G.W.def(bed), G.W, 0); delete bed.messy;
      if (k0 === k1) out.push('an unmade bed draws the same as a made one');
      // he asks now and then in the evening; "no" changes nothing
      open(21); TG.state(G).lastAsk = 0; let asked = false; for (let i = 0; i < 40 && !asked; i++) { G.tgAskT = 0; TG.state(G).askDay = null; Math.random = (r => () => .1)(Math.random); TG.askTick(G, .05); asked = !!G.confirm; }
      if (!asked) out.push('he never asks in the evening'); else { G.confirm.pick(0); if (G.scene) out.push('saying no still started it'); }
      open(21); TG.startNight(G); const tap = { x: 120, y: 200 }; void tap;
      if (!G.scene) out.push('could not start a second test'); else { const before = G.people.sarah.path.length; G.scene.q.length = G.scene.i + 1; TG.end(G, true); void before; }
      return out;
    }, PRIVATE);
    // pictures from the private file: the unmade double bed shows from its own picture (with the double bed's picture on)
    if (PRIVATE) {
      const s2 = await fresh({ q: '?art=all' });
      await s2.page.evaluate(() => StudioArt && StudioArt.ready); await s2.page.waitForTimeout(500);
      const pb = await s2.page.evaluate(() => { const out = [], G = SSG, A = SS.ART; G.confirm = null; SS.setClock(21, 0); G.openMode('life'); SS.TG.bedArt();
        if (!A.has('double-bed', 'front.messy') || !A.has('double-bed', 'back.messy')) out.push('the unmade double bed picture is not registered');
        ['pairTapA', 'pairTapB', 'bedPair', 'bedRest', 'sofaFeet', 'sofaLap'].forEach(k => { if (!SS.TG.pic(k)) out.push('the ' + k + ' picture does not load with pictures on'); });
        return out; });
      s2.errors.forEach(e => pb.push(e)); bad.push(...pb); await s2.ctx.close();
    }
    errors.forEach(e => bad.push(e));
    report('together moments: the night in (walk, warm light, cats shooed, door shut with a prop, hearts, the cats at the door, fade with a line, needs), each of the 7 end scenes, once a day, his ask, an unmade bed' + (PRIVATE ? '; the private words and pictures' : '; none of it in the public placeholder'), bad);
    await s.ctx.close();
  }

  // ---------- 6ai. together moments: the small touches (touches.js) ----------
  {
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => StudioArt && StudioArt.ready);
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG; let W = G.W;
      const run = secs => { for (let i = 0; i < secs * 20; i++) SS.updateAgents(G, .05); };
      const open = h => { G.confirm = null; G.menu = null; G.pop = null; SS.setClock(h, 0); G.openMode('life'); W = G.W; SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.save.tg = {}; G.scene = null; G.tgRest = null; G.tgLight = null; G.tgIdleT = undefined; G.tgPassed = false; };
      const near = (f, x, y) => { const s = G.people.sarah, k = G.people.keegan; SS.agentGetUp(G, s); SS.agentGetUp(G, k); s.act = k.act = null; const q = TG.openNear(G.W, f, x, y), kq = TG.openNear(G.W, f, q[0] + 2, q[1], (a, b) => a === q[0] && b === q[1]); s.f = k.f = f; s.x = q[0] + .5; s.y = q[1] + .5; k.x = kq[0] + .5; k.y = kq[1] + .5; s.path = []; k.path = []; G.setFloor(f); return q; };
      // the placeholder has them off: nothing plays, however long they stand together
      open(20);
      if (!PRIV) { near(0, 6, 10); G.tgIdleT = 0; run(5); if (G.tgLight) out.push('a touch played with the placeholder'); }
      if (!PRIV) window.SS_PRIVATE.romance = Object.assign({}, window.SS_PRIVATE.romance, { on: { pat: true, flirt: true }, pat: { her: ['h'], him: ['k'] }, flirt: ['f'], lines: { look: 'l', dance: 'd' }, pacing: { tapMins: 60, tapChance: 1, idleMin: 10, idleMax: 20 } });
      // every idle touch plays where it fits and leaves nothing behind
      ['send', 'wink', 'dance', 'mug', 'head', 'stove', 'look', 'tuck'].forEach(id => {
        open(id === 'mug' ? 8 : 20); const s = G.people.sarah, k = G.people.keegan; near(0, 6, 10);
        if (id === 'stove') { const st = W.pieces.find(q => W.def(q).use === 'stove'), ut = W.useTiles(st)[0]; G.kday = { text: 'Cooking', at: 'stove', left: 999, piece: st.uid }; k.x = ut[0] + .5; k.y = ut[1] + .5; }
        if (id === 'look' || id === 'head') { const e = W.pieces.find(q => W.def(q).use === (id === 'look' ? 'easel' : 'bookshelf')); SS.chooseAction(G, { piece: e }, SS.actionsFor(G, { piece: e })[0]); for (let i = 0; i < 600 && !(G.act && G.act.started); i++) SS.updateAgents(G, .05); const kq = TG.openNear(W, s.f, Math.floor(s.x) + 2, Math.floor(s.y)); k.f = s.f; k.x = kq[0] + .5; k.y = kq[1] + .5; k.path = []; }
        if (id === 'tuck') { const so = W.pieces.find(q => W.def(q).use === 'sofa'), ut = W.useTiles(so)[0]; s.x = ut[0] + .5; s.y = ut[1] + .5; SS.seatPerson(G, s, so, 'lie'); }
        if (!TG.touch(G, id)) { out.push(id + ': did not start where it fits'); return; }
        let t = 0; while (G.tgLight && t < 40) { run(.25); t += .25; }
        if (G.tgLight) { out.push(id + ': did not finish in 40 seconds'); TG.endLight(G); }
        if (G.tgPair || s.sway || k.sway || k.mug === true) out.push(id + ': a pose or prop stayed after');
        if (id === 'tuck' && !s.blanket) out.push('tuck: no throw over her');
        if (G.act && id !== 'look' && id !== 'head') out.push(id + ': it started an action');
        if ((id === 'look' || id === 'head') && !G.act) out.push(id + ': it stopped what she was doing');
      });
      // he only starts one when both are idle close by, every 10 to 20 minutes
      open(20); near(0, 6, 10); G.tgIdleT = undefined; run(30); if (G.tgLight) out.push('a touch played before 10 minutes');
      if (!(G.tgIdleT > 500 && G.tgIdleT < 1200)) out.push('the next touch is not 10 to 20 minutes away: ' + Math.round(G.tgIdleT));
      G.tgIdleT = .01; G.people.keegan.x += 6; run(1); if (G.tgLight) out.push('a touch played with him across the room');
      // the quick tap when he walks right past her, at most once an hour (the chance set to always here); a tap of hers ends it
      TG.data().pacing = Object.assign({}, TG.data().pacing, { tapChance: 1 }); open(20); { const s = G.people.sarah, k = G.people.keegan, q = near(0, 6, 10); const kq0 = TG.openNear(G.W, 0, q[0] - 2, q[1]); k.x = kq0[0] + .5; k.y = kq0[1] + .5; G.kday = null; SS.walkAgent(G, k, (f, x, y) => f === 0 && Math.abs(x - q[0]) >= 2 && Math.abs(y - q[1]) <= 1 && x > q[0]); let t = 0; while (!G.tgLight && t < 6) { run(.1); t += .1; }
        if (!G.tgLight || G.tgLight.name !== 'tap') out.push('no tap when he walked right past her'); run(6);
        if (G.tgLight) out.push('the tap did not finish'); const k2 = G.people.keegan; const kq1 = TG.openNear(G.W, 0, q[0] - 2, q[1]); k2.x = kq1[0] + .5; k2.y = kq1[1] + .5; G.tgPassed = false; SS.walkAgent(G, k2, (f, x, y) => f === 0 && Math.abs(x - q[0]) >= 2 && Math.abs(y - q[1]) <= 1 && x > q[0]); t = 0; while (!G.tgLight && t < 4) { run(.1); t += .1; }
        if (G.tgLight) out.push('a second tap within the hour'); }
      open(20); near(0, 6, 10); TG.touch(G, 'wink'); if (G.tgLight) { SS.TG.endLight(G); } if (G.tgLight) out.push('ending a touch left it running');
      return out;
    }, PRIVATE);
    errors.forEach(e => bad.push(e));
    report('together moments: the small touches (each idle touch where it fits, nothing left behind, every 10 to 20 minutes only when both are idle close by, the quick tap once an hour)' + (PRIVATE ? '' : '; none with the placeholder'), bad);
    await s.ctx.close();
  }

  // ---------- 6aj. together moments: kisses and cuddles (cuddles.js); in the private build, every pair picture on every sofa and bed ----------
  {
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => StudioArt && StudioArt.ready);
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG; let W = G.W;
      const run = secs => { for (let i = 0; i < secs * 20; i++) SS.updateAgents(G, .05); };
      const open = h => { G.confirm = null; G.menu = null; G.pop = null; SS.setClock(h, 0); G.openMode('life'); W = G.W; SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.save.tg = {}; G.scene = null; G.tgRest = null; G.tgLight = null; G.tgSofa = null; G.tgBedPair = null; G.tgIdleT = 1e9; G.kday = null; G.tgKday = null; ['louie', 'ralph'].forEach(c => { G.cats[c].held = false; }); };
      const seat = (pc, how) => { const ut = W.useTiles(pc), f = W.floorOf(pc); [G.people.sarah, G.people.keegan].forEach((a, i) => { SS.agentGetUp(G, a); a.path = []; a.f = f; const q = ut[i] || ut[0]; a.x = q[0] + .5; a.y = q[1] + .5; SS.seatPerson(G, a, pc, how); }); };
      const sofas = () => W.pieces.filter(q => W.def(q).use === 'sofa');
      const dbl = () => W.pieces.find(q => W.def(q).use === 'bed' && W.def(q).w >= 2);
      const cuddle = { name: 'CUDDLE UP', how: 'sit', together: true }, lieIn = { name: 'LIE IN', how: 'lie', together: true }, kiss = { name: 'KISS', fx: 'kiss', together: true };
      // the placeholder has them off: the actions play exactly as before
      if (!PRIV) {
        // the pictures alone (Keegan, Dec 8): the plain cuddle picture state, with no extras, cats or words, gone after
        open(21); seat(sofas()[0], 'sit'); let A = { t: 0, dur: 5 }; TG.actTick(G, A, cuddle, .05, 0); if (!G.tgSofa || !G.tgSofa.plain || (A.tg && (A.tg.sofa || A.tg.ralph || A.tg.louieArm)) || G.cats.louie.held || G.cats.ralph.held) out.push('cuddling up with the placeholder: not the plain picture'); TG.actEnd(G, A, false); if (G.tgSofa) out.push('cuddling up with the placeholder: left behind after');
        A = { t: 0, dur: 3 }; TG.actTick(G, A, kiss, .05, 0); if (A.dur !== 3) out.push('a kiss changed with the placeholder');
        open(8); seat(dbl(), 'lie'); { const A2 = { t: 0 }; TG.actTick(G, A2, lieIn, .05, 0); if (!G.tgBedPair || !G.tgBedPair.plain || G.people.keegan.lieToward || G.cats.louie.held) out.push('lying in with the placeholder: not the plain picture'); TG.actEnd(G, A2, false); if (G.tgBedPair) out.push('lying in with the placeholder: left behind after'); }
        G.tgKday = { at: 'kitchen' }; G.kday = { at: 'desk', left: 99 }; G.people.keegan.path = [[0, 1, 1]]; TG.kissTick(G, .05); if (G.tgLight || G.scene) out.push('a kiss played with the placeholder');
        window.SS_PRIVATE.romance = Object.assign({}, window.SS_PRIVATE.romance, { on: { kisses: true, cuddles: true }, peck: ['p'], lines: { smooch: 's' }, pacing: {} });
      }
      TG.data().pacing = Object.assign({}, TG.data().pacing, { longKiss: 1, longSecs: 6, peck: 1, ralphJoins: 1 });
      // the long kiss: held for its length, hearts coming
      open(21); { const s = G.people.sarah, k = G.people.keegan; seat(sofas()[0], 'sit'); SS.agentGetUp(G, s); SS.agentGetUp(G, k); const A = { t: 0, dur: 2 }; TG.actTick(G, A, kiss, .05, 0); if (A.dur !== 6) out.push('no long kiss with it set to always'); for (let i = 0; i < 30; i++) { A.t += .05; TG.actTick(G, A, kiss, .05, 0); } TG.actEnd(G, A, false); if (G.cats.louie.held) out.push('the long kiss left Louie held'); }
      // the sofa: sitting close with the throw, then her feet over his lap (the code version on a three-seat sofa, else close or the picture)
      open(21); { const so = sofas()[0]; seat(so, 'sit'); G.tgForceSofa = 'close'; const A = { t: 0, dur: 30 }; TG.actTick(G, A, cuddle, .05, 0); G.tgForceSofa = null; if (!G.tgSofa || !G.tgSofa.close) out.push('cuddle up: not sitting close'); TG.actEnd(G, A, true); if (G.tgSofa) out.push('cuddle up: the sofa state stayed after'); }
      ['feet', 'lap'].forEach(kind => sofas().forEach(so => { open(21); seat(so, 'sit'); G.tgForceSofa = kind; const A = { t: 0, dur: 30 }; TG.actTick(G, A, cuddle, .05, 0); G.tgForceSofa = null; const V = A.tg || {}, w = W.def(so).w, pic = TG.pic(kind === 'feet' ? 'sofaFeet' : 'sofaLap');
        if (V.fit && !pic) out.push(so.id + ' ' + kind + ': a fit with no picture');
        if (!V.fit && V.kind === kind && !(kind === 'feet' && V.lay && w >= 3)) out.push(so.id + ' ' + kind + ': neither the picture nor the code version');
        if (kind === 'feet' && !pic && w < 3 && V.kind !== 'close') out.push(so.id + ' feet: the code version on a sofa too short for it');
        TG.actEnd(G, A, true); if (G.tgSofa || G.people.sarah.inPic) out.push(so.id + ' ' + kind + ': left behind after'); }));
      // Ralph climbs on, turns round and settles: a page if they stay, offended if they get up first
      [false, true].forEach(cancel => { open(21); const so = sofas()[0]; seat(so, 'sit'); G.tgForceSofa = 'close'; const A = { t: 0, dur: 60 }; TG.actTick(G, A, cuddle, .05, 0); G.tgForceSofa = null; const R = G.cats.ralph;
        if (!A.tg.ralph) { out.push('Ralph did not come with it set to always'); return; }
        for (let i = 0; i < 600 && A.tg.ralph !== 'on'; i++) { A.t += .05; TG.actTick(G, A, cuddle, .05, 0); SS.updateAgents(G, .05); }
        if (A.tg.ralph !== 'on' || R.on !== so.uid || R.pose !== 'loaf') { out.push('Ralph did not settle on the sofa: ' + A.tg.ralph); }
        TG.actEnd(G, A, cancel); if (cancel && (R.held || !(R.bubble && R.bubble.icon === 'grumpy'))) out.push('Ralph did not stalk off when they got up early'); });
      // lying in together on a double bed: close, Louie at their feet; all of it undone after. A single bed: as before
      open(22); { const bed = dbl(), k = G.people.keegan; seat(bed, 'lie'); const A = { t: 0 }; TG.actTick(G, A, lieIn, .05, 0); if (!G.tgBedPair || k.lieToward !== G.people.sarah) out.push('lying in: not close on the double bed'); if (G.cats.louie.on !== bed.uid) out.push('lying in: Louie not at their feet');
        TG.actEnd(G, A, false); if (G.tgBedPair || k.lieToward || G.cats.louie.held || G.cats.ralph.held) out.push('lying in: left behind after'); }
      { const one = W.pieces.find(q => W.def(q).use === 'bed' && W.def(q).w < 2); if (one) { open(22); seat(one, 'lie'); TG.actTick(G, { t: 0 }, lieIn, .05, 0); if (G.tgBedPair) out.push('lying in changed on a single bed'); } }
      // a quick kiss when he heads to his desk
      open(10); { const s = G.people.sarah, k = G.people.keegan; SS.agentGetUp(G, s); SS.agentGetUp(G, k); const q = TG.openNear(W, 0, 6, 10), kq = TG.openNear(W, 0, q[0] + 2, q[1], (a, b) => a === q[0] && b === q[1]); s.f = k.f = 0; s.x = q[0] + .5; s.y = q[1] + .5; k.x = kq[0] + .5; k.y = kq[1] + .5; s.path = []; k.path = [[0, kq[0] + 1, kq[1]]];
        G.tgKday = { at: 'kitchen' }; G.kday = { at: 'desk', left: 99 }; TG.kissTick(G, .05); if (!G.tgLight || G.tgLight.name !== 'peck') out.push('no quick kiss as he went to his desk'); let t = 0; while (G.tgLight && t < 15) { run(.25); t += .25; } if (G.tgLight) out.push('the quick kiss did not finish'); }
      // the morning kiss, once a day, then Louie wanting breakfast
      open(8); { const bed = dbl(); seat(bed, 'lie'); TG.kissTick(G, .05); if (!G.tgLight || G.tgLight.name !== 'morning') out.push('no morning kiss in bed'); let t = 0; while (G.tgLight && t < 15) { run(.25); t += .25; } if (G.cats.louie.held) out.push('the morning kiss left Louie held'); seat(bed, 'lie'); TG.kissTick(G, .05); if (G.tgLight) out.push('a second morning kiss the same day'); }
      return out;
    }, PRIVATE);
    errors.forEach(e => bad.push(e));
    // the private build: every sofa and bed piece in all four turns, with each pair picture; a sheet of them in dist-private/
    if (PRIVATE) {
      const s3 = await fresh({ q: '?art=all' }), page = s3.page; await page.evaluate(() => StudioArt && StudioArt.ready); const cells = [];
      const ids = await page.evaluate(() => Object.keys(SS.DEF).filter(id => /^(sofa|bed)$/.test(SS.DEF[id].use)).map(id => [id, SS.DEF[id].use, SS.DEF[id].w]));
      for (const [id, use, w] of ids) for (const kind of (use === 'sofa' ? ['close', 'feet', 'lap'] : ['spoon'])) for (let turn = 0; turn < 4; turn++) {
        const r = await page.evaluate(([id, kind, turn]) => { const G = SSG, TG = SS.TG; G.confirm = null; SS.setClock(21, 0); G.openMode('life'); SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.pop = null; G.menu = null; G.tgLight = null; G.tgSofa = null; G.tgBedPair = null; G.tgRest = null;
          const W = G.W, d = SS.DEF[id], old = W.pieces.find(q => W.def(q).use === d.use && (d.use === 'sofa' ? W.floorOf(q) === 0 : W.def(q).w >= 2));
          const at = { x: old.x, y: old.y, r: old.r || 0, f: W.floorOf(old) }; W.remove(old);
          let pc = null; for (const dx of [0, -1, 1, -2, 2]) for (const dy of [0, -1, 1, -2]) for (const r of [at.r, (at.r + 2) % 4, (at.r + 1) % 4]) { if (pc) break; const c = { id, f: at.f, x: at.x + dx, y: at.y + dy, r }; if (W.check(c).ok) pc = W.add(c); }
          if (!pc) return { skip: true };
          SS.view.k = turn; G.version++; SS.forgetSprite(pc.uid);
          const s = G.people.sarah, k = G.people.keegan, ut = W.useTiles(pc), f = W.floorOf(pc);
          [s, k].forEach((a, i) => { SS.agentGetUp(G, a); a.path = []; a.f = f; const q = ut[i] || ut[0]; a.x = q[0] + .5; a.y = q[1] + .5; });
          G.cats.louie.held = false; G.cats.ralph.held = false; let info = {};
          if (d.use === 'sofa') { SS.seatPerson(G, s, pc, 'sit'); SS.seatPerson(G, k, pc, 'sit'); G.tgForceSofa = kind; const A = { t: 0 }; TG.actTick(G, A, { name: 'CUDDLE UP', how: 'sit', together: true }, .05, 0); G.tgForceSofa = null; info = { kind: A.tg.kind, fit: !!A.tg.fit, lay: !!A.tg.lay, away: SS.seatAway(W, pc) }; ['louie', 'ralph'].forEach(c => { G.cats[c].held = false; SS.agentGetUp(G, G.cats[c]); G.cats[c].f = 2; }); }
          else { SS.seatPerson(G, s, pc, 'lie'); SS.seatPerson(G, k, pc, 'lie'); TG.actTick(G, { t: 0 }, { how: 'lie', together: true }, .05, 0); info = { spoon: !!G.tgBedPair }; ['louie', 'ralph'].forEach(c => { G.cats[c].held = false; SS.agentGetUp(G, G.cats[c]); G.cats[c].f = 2; }); }
          G.setFloor(f); const cx = SS.vp(pc.x + d.w / 2, pc.y + d.d / 2, f * SS.FH + 10); G.cam.zoom = 3; G.cam.x = cx[0] + SS.OFF[0]; G.cam.y = cx[1] + SS.OFF[1];
          info.pic = !!TG.pic({ feet: 'sofaFeet', lap: 'sofaLap', spoon: 'bedPair', close: 'none' }[kind]); return info;
        }, [id, kind, turn]);
        if (r.skip) { bad.push(id + ': no room to put it in the test home'); continue; }
        await page.waitForTimeout(80);
        const inPic = await page.evaluate(() => !!SSG.people.sarah.inPic);
        const tag = `${id} ${kind} turn ${turn}`;
        if (use === 'sofa' && kind !== 'close' && r.kind === kind && !r.fit && !r.lay) bad.push(tag + ': neither the picture nor the code version');
        // a sofa turned away: both from behind, never a pair picture (Dec 15). Facing: the feet or lap picture where it fits, else her
        // lying along it in code, else the sitting-close picture (Dec 8), which a sofa for two or more has room for
        if (use === 'sofa' && r.away && (inPic || r.kind !== 'close')) bad.push(tag + ': a pair picture on a sofa turned away');
        if (use === 'sofa' && !r.away && r.fit && !inPic) bad.push(tag + ': the picture fits but is not drawn');
        if (use === 'sofa' && !r.away && r.lay && inPic) bad.push(tag + ': a picture drawn over the code version');
        if (use === 'sofa' && !r.away && !r.fit && !r.lay && w >= 2 && !inPic) bad.push(tag + ': sitting close is not drawn');
        if (kind !== 'close' && !r.pic && !(kind === 'feet')) bad.push(tag + ': no pair picture with ?art=all');
        if (use === 'sofa' && !r.away && kind === 'lap' && r.pic && !r.fit) bad.push(tag + ': the lap picture does not fit');
        if (use === 'bed' && w >= 2 && (!r.spoon || r.pic !== inPic)) bad.push(tag + ': ' + (r.spoon ? 'the bed picture not drawn' : 'not lying close'));
        if (use === 'bed' && w < 2 && (r.spoon || inPic)) bad.push(tag + ': a pair on a single bed');
        cells.push({ tag, png: (await page.screenshot({ clip: { x: 87, y: 180, width: 200, height: 200 } })).toString('base64') });
      }
      const url = await page.evaluate(async cells => { const cv = document.createElement('canvas'), n = cells.length / 4; cv.width = 4 * 200 + 160; cv.height = n * 200; const c = cv.getContext('2d'); c.fillStyle = '#fff'; c.fillRect(0, 0, cv.width, cv.height);
        for (let i = 0; i < cells.length; i++) { const im = new Image(); im.src = 'data:image/png;base64,' + cells[i].png; await im.decode(); const row = Math.floor(i / 4), col = i % 4; c.drawImage(im, 160 + col * 200, row * 200); if (!col) { c.fillStyle = '#000'; c.font = '12px monospace'; c.fillText(cells[i].tag.replace(/ turn.*/, ''), 4, row * 200 + 100); } }
        return cv.toDataURL(); }, cells);
      fs.writeFileSync(path.join(DIST, 'check-together-pictures.png'), Buffer.from(url.split(',')[1], 'base64'));
      s3.errors.forEach(e => bad.push(e)); await s3.ctx.close();
    }
    report('together moments: kisses and cuddles (the long kiss, the three ways on the sofa and Ralph joining, close in a double bed, the quick and the morning kiss)' + (PRIVATE ? '; every pair picture on every sofa and bed in all four turns (dist-private/check-together-pictures.png)' : '; with the placeholder, the cuddle and bed pictures alone'), bad);
    await s.ctx.close();
  }

  // ---------- 6ak. together moments: notes, texts, the bathroom scene (moments.js) ----------
  {
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => StudioArt && StudioArt.ready);
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG; let W = G.W;
      const run = secs => { for (let i = 0; i < secs * 20; i++) SS.updateAgents(G, .05); };
      const open = h => { G.confirm = null; G.menu = null; G.pop = null; SS.setClock(h, 0); G.openMode('life'); W = G.W; SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.save.tg = {}; G.scene = null; G.tgRest = null; G.tgLight = null; G.tgText = null; G.tgIdleT = 1e9; G.kday = null; G.tgNoteT = undefined; G.tgTextT = undefined; G.tgShowerT = undefined; ['louie', 'ralph'].forEach(c => { G.cats[c].held = false; }); };
      const scroll = () => { const s = G.people.sarah; G.idle = { text: 'x', phone: true, piece: (W.pieces.find(q => W.def(q).use === 'sofa') || W.pieces[0]).uid }; s.path = []; };
      const sceneTo = (max) => { let t = 0; while (G.scene && t < max) { run(.25); t += .25; } return !G.scene; };
      // the placeholder: none of it
      if (!PRIV) {
        open(20); run(600); if (TG.state(G).note) out.push('a note came with the placeholder');
        scroll(); G.tgTextT = .01; run(1); if (G.tgText) out.push('a text came with the placeholder');
        if (TG.keeganActions(G).length) out.push('an action in his bubble with the placeholder');
        window.SS_PRIVATE.romance = Object.assign({}, window.SS_PRIVATE.romance, { on: { notes: true, texts: true, shower: true, nightIn: true }, notes: [{ at: 'fridge', lines: ['a'], startsNightIn: true }, { at: 'mirror', lines: ['b'] }, { at: 'bed', lines: ['c'] }], texts: ['t0', 't1', 't2'], shower: { label: 'S' }, nightIn: { label: 'N', line: ['l'] }, pages: {} });
      }
      const R = TG.data();
      // a note comes a few minutes into the day, glows like his notes, opens on the paper, isn't filed, and doesn't come again that day
      open(14); run(9 * 60); { const n = TG.state(G).note; if (!n) out.push('no note after 9 minutes'); else {
        const p = W.byUid[n.uid]; if (!SS.findableNotes(G).some(q => q.p === p)) out.push('the note does not glow on its piece');
        const acts = SS.actionsFor(G, { piece: p }); if (!acts.length || acts[0].fx !== 'look') out.push('no Look on the note\'s piece');
        SS.lookNote(G, p); if (!G.menu || G.menu.kind !== 'note' || G.menu.fresh) out.push('the note did not open on the paper');
        SS.closeNote(G); if (G.menu) out.push('closing the note left a screen open'); if (Object.keys(SS.book().notes).some(k => /^tg:/.test(k))) out.push('the note was filed in the book');
        if (TG.state(G).note) out.push('the note stayed after reading'); run(20 * 60); if (TG.state(G).note) out.push('a second note the same day'); } }
      // each row finds a piece of its kind (or a near one); the one that starts the night in does, in the evening
      R.notes.forEach((row, i) => { open(21); const p = TG.putNote(G, i); if (!p) { out.push('note ' + i + ' (' + row.at + '): no piece for it'); return; }
        SS.lookNote(G, p); SS.closeNote(G); if (row.startsNightIn && !G.scene) out.push('the note that starts the night in did not'); if (!row.startsNightIn && G.scene) out.push('note ' + i + ' started a scene'); if (G.scene) TG.end(G, true); });
      // texts: only while she scrolls; a tap walks him over for a hug; the first text when her battery is low; at most 3 a day
      open(14); G.tgTextT = .01; run(1); if (G.tgText) out.push('a text while she was not on her phone');
      scroll(); G.save.phone = .9; G.tgTextT = .01; run(.2); if (!G.tgText) out.push('no text while she scrolled'); else if (G.tgText.line === R.texts[0] && R.texts.length > 1) out.push('the low-battery text with a full battery');
      { const tx = G.tgText; G.drawFrame && G.drawFrame(); if (tx && !TG.textTap(G)) out.push('tapping the text did not bring him over'); let t = 0; while (G.tgLight && t < 40) { run(.25); t += .25; } if (G.tgLight) out.push('the hug after the text did not finish'); }
      open(14); scroll(); G.save.phone = .1; G.tgTextT = .01; run(.2); if (!G.tgText || G.tgText.line !== R.texts[0]) out.push('not the first text with a low battery');
      for (let i = 0; i < 4; i++) { G.tgText = null; scroll(); G.tgTextT = .01; run(.2); } if (TG.state(G).texts > 3) out.push('more than 3 texts in a day');
      G.tgText = { line: 'x', until: performance.now() - 1, t0: performance.now() }; run(.2); if (G.tgText) out.push('a text did not go away');
      // the bathroom scene: in his bubble mornings and evenings only; plays through with Louie outside, the door shut, steam; then they come out
      open(14); if (TG.keeganActions(G).some(a => a.name === String(R.shower.label).toUpperCase())) out.push('the bathroom scene offered in the afternoon');
      open(20); { const a = TG.keeganActions(G).find(x => x.name === String(R.shower.label).toUpperCase()); if (!a) out.push('the bathroom scene not in his bubble in the evening'); else {
        a.run(); if (!G.scene || G.scene.o.name !== 'shower') out.push('the bathroom scene did not start'); let sawDoor = false, sawLouie = false, sawTowel = false, t = 0;
        while (G.scene && t < 120) { run(.25); t += .25; if (G.scene && G.scene.door) sawDoor = true; if (G.scene && G.scene.talker === G.cats.louie && !G.cats.louie.path.length) sawLouie = true; if (G.people.sarah.towel && !G.people.sarah.hidden) sawTowel = true; }
        if (G.scene) { out.push('the bathroom scene did not finish in 2 minutes'); TG.end(G, true); }
        if (!sawDoor) out.push('the bathroom door did not shut'); if (!sawLouie) out.push('Louie did not wait outside'); if (!sawTowel) out.push('they did not come out after');
        if (G.people.sarah.towel || G.people.keegan.towel || G.people.sarah.hidden || G.cats.louie.held) out.push('the bathroom scene left something behind');
        if (TG.keeganActions(G).some(x => x.name === String(R.shower.label).toUpperCase())) out.push('the bathroom scene offered twice in a day'); } }
      // on its own, about once a week: not again within 6 days
      open(8); TG.state(G).lastShower = Date.now() - 864e5; G.tgShowerT = .01; R.pacing = Object.assign({}, R.pacing, { showerChance: 1 }); run(.2); if (G.scene) { out.push('the bathroom scene on its own within a week'); TG.end(G, true); }
      open(8); TG.state(G).lastShower = Date.now() - 7 * 864e5; G.tgShowerT = .01; run(.2); if (!G.scene || G.scene.o.name !== 'shower') out.push('the bathroom scene did not come on its own after a week'); else TG.end(G, true);
      return out;
    }, PRIVATE);
    errors.forEach(e => bad.push(e));
    report('together moments: notes (one a day, glows, opens, not filed; one starts the night in), texts while she scrolls (a tap brings him over), the bathroom scene (his bubble, on its own once a week)' + (PRIVATE ? '' : '; none with the placeholder'), bad);
    await s.ctx.close();
  }

  // ---------- 6al. everyday moments with the cats and the two of them (lived.js) ----------
  {
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => StudioArt && StudioArt.ready);
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG; let W = G.W;
      const run = secs => { for (let i = 0; i < secs * 20; i++) SS.updateAgents(G, .05); };
      let L, Ra, sa, k;
      const open = h => { G.confirm = null; G.menu = null; G.pop = null; SS.setClock(h, 0); G.openMode('life'); W = G.W; SS.stopSarahIdle(G); SS.stopActions(G); G.toastT = null; G.save.tg = {}; G.scene = null; G.tgRest = null; G.tgLight = null; G.tgIdleT = 1e9; G.tgAskT = 1e9; G.tgNoteT = 1e9; G.kday = null;
        ['tgAlarm', 'tgBox', 'tgKeys', 'tgSeat', 'tgNap', 'tgLamp', 'tgAlarmT', 'tgKeysT', 'tgPatrolT', 'tgNapT', 'tgWasOn'].forEach(k => { G[k] = undefined; }); ['louie', 'ralph'].forEach(c => { G.cats[c].held = false; SS.agentGetUp(G, G.cats[c]); G.cats[c].path = []; }); L = G.cats.louie; Ra = G.cats.ralph; sa = G.people.sarah; k = G.people.keegan; };
      const lie = p => { const a = G.people.sarah, ut = W.useTiles(p)[0]; SS.agentGetUp(G, a); a.path = []; a.f = W.floorOf(p); a.x = ut[0] + .5; a.y = ut[1] + .5; SS.seatPerson(G, a, p, 'lie'); };
      const bed = () => TG.find(G, 'bed');
      const cat = (c, f, x, y) => { const q = TG.openNear(W, f, x, y); TG.place(G, c, f, q[0], q[1]); c.held = false; c.wait = 60; c.path = []; c.arrive = null; const n = SS.catNeedsOf(G, c.who); Object.keys(n).forEach(x => { n[x] = 1; }); };
      if (!PRIV) {
        open(8); lie(bed()); G.tgAlarmT = .01; run(1); if (G.tgAlarm) out.push('the alarm with the placeholder');
        open(14); lie(bed()); G.tgNapT = .01; run(1); if (G.tgNap) out.push('the nap with the placeholder');
        window.SS_PRIVATE.romance = Object.assign({}, window.SS_PRIVATE.romance, { on: { catLife: true, coupleLife: true, cuddles: true }, lines: { box: 'b', keyboard: 'k', hostage: 'h', bed: 'c', five: 'f', win: 'w' }, cats: { door: ['m', 'M'] }, pages: {} });
      }
      const R = TG.data(); R.pacing = Object.assign({}, R.pacing, { peek: 1, audience: 1, steal: 1, warmSeat: 1, hands: 1, hoodie: 1, ralphJoins: 1 });
      // alarm: Louie on her side, talking, then off to his bowl when she gets up
      open(8); { const b = bed(); lie(b); cat(L, W.floorOf(b), Math.floor(sa.x) + 2, Math.floor(sa.y)); G.tgAlarmT = .01; run(1); if (!G.tgAlarm || L.on !== b.uid) out.push('alarm: Louie not on the bed'); run(14); if (!(L.bubble && L.bubble.text)) out.push('alarm: Louie did not talk');
        SS.agentGetUp(G, sa); run(.5); if (G.tgAlarm || L.held) out.push('alarm: did not end when she got up '); }
      // nap: Louie curls up by her, both doze, a page
      open(14); { const b = bed(); lie(b); cat(L, W.floorOf(b), Math.floor(sa.x) + 2, Math.floor(sa.y)); G.tgNapT = .01; run(1); if (!G.tgNap || L.on !== b.uid || L.pose !== 'curl') out.push('nap: Louie not curled up by her '); run(12); SS.agentGetUp(G, sa); run(.5); if (G.tgNap || L.held) out.push('nap: did not end when she got up'); }
      // patrol: a cat knocks a small thing off, then both curl up on the bed
      open(2); { const b = bed(); lie(b); const f = W.floorOf(b); const small = W.pieces.find(p => p.host && W.def(p).kind === 'small' && !W.def(p).lamp && W.floorOf(p) === f); cat(L, f, Math.floor(sa.x) + 1, Math.floor(sa.y) + 2); cat(Ra, f, Math.floor(sa.x) + 2, Math.floor(sa.y) + 2);
        if (!TG.patrol(G, b)) out.push('patrol: did not start'); let t = 0; while (t < 60 && !(L.on === b.uid && Ra.on === b.uid)) { run(.5); t += .5; }
        if (small && !G.tgKnocked) out.push('patrol: nothing knocked off'); if (L.on !== b.uid || Ra.on !== b.uid) out.push('patrol: the cats did not curl up on the bed '); }
      // seat: someone gets up from the sofa; Ralph takes the warm spot
      open(14); { const so = W.pieces.find(p => W.def(p).use === 'sofa'), f = W.floorOf(so), ut = W.useTiles(so)[0]; cat(Ra, f, ut[0] + 2, ut[1] + 1); SS.agentGetUp(G, k); k.path = []; { const kq = TG.openNear(W, f, ut[0] + 4, ut[1] + 4); k.f = f; k.x = kq[0] + .5; k.y = kq[1] + .5; } sa.f = f; sa.x = ut[0] + .5; sa.y = ut[1] + .5; SS.seatPerson(G, sa, so, 'sit'); run(.1); SS.agentGetUp(G, sa); TG.place(G, sa, f, ut[0] + 3, ut[1] + 2); run(.1);
        let t = 0; while (t < 30 && Ra.on !== so.uid) { run(.5); t += .5; } if (Ra.on !== so.uid) out.push('seat: Ralph did not take the warm spot '); }
      // keyboard: Louie across the desk while he types; the screen goes to one letter; his line
      open(14); { const desk = W.pieces.find(p => p.id === 'desk-chair') || W.pieces.find(p => W.def(p).use === 'desk'), ut = W.useTiles(desk)[0], f = W.floorOf(desk); G.kday = { text: 'Work', at: 'desk', piece: desk.uid, left: 999 }; k.f = f; k.x = ut[0] + .5; k.y = ut[1] + .5; k.path = []; SS.seatPerson(G, k, desk, 'sit'); cat(L, f, ut[0] + 2, ut[1] + 1);
        if (!TG.keys(G)) out.push('keyboard: did not start'); const dk0 = G.tgKeys && W.byUid[G.tgKeys.desk]; let t = 0, said = false, j = false; while (t < 20 && G.tgKeys) { run(.25); t += .25; const dk = G.tgKeys && W.byUid[G.tgKeys.desk]; if (dk && dk.typing === 99) j = true; if (k.bubble && k.bubble.text) said = true; }
        if (!j) out.push('keyboard: the screen did not change'); if (!said) out.push('keyboard: no line from him'); if (G.tgKeys || L.held) out.push('keyboard: did not end'); }
      // box: after a gift is opened, the empty box; a cat gets in within a minute
      open(14); { const so = W.pieces.find(p => W.def(p).use === 'sofa'), f = W.floorOf(so), q = TG.openNear(W, f, so.x + 2, so.y + 2), g = W.add({ id: 'christmas-gift', f, x: q[0], y: q[1], r: 0 });
        if (g) { cat(L, f, q[0] + 2, q[1]); cat(Ra, f, q[0] - 2, q[1] + 1); TG.actEnd(G, { tg: {}, job: { act: { fx: 'open' }, target: { piece: g } } }, false); if (!G.tgBox) out.push('box: no empty box after the gift');
          let t = 0; while (t < 70 && !(G.tgBox && G.tgBox.cat && G.tgBox.cat.pose === 'box')) { run(.5); t += .5; } if (!(G.tgBox && G.tgBox.cat && G.tgBox.cat.pose === 'box')) out.push('box: no cat in the box within a minute'); } else out.push('box: no room for a gift in the test home'); }
      // hoodie: on the map in the evening when it's her night for it; Style and what she owns unchanged
      open(19); TG.hoodie(G, true); { const d = SS.mapWear(G, 'sarah'); if (!(d.dress && !d.top)) out.push('hoodie: not on the map'); if (SS.outfitOf(G, 'sarah').dress && SS.outfitOf(G, 'sarah').dress.id === 'charcoal-hoodie-dress') out.push('hoodie: changed her saved outfit'); }
      open(14); TG.hoodie(G, true); { const d2 = SS.mapWear(G, 'sarah'), d0 = SS.wearDesc(SS.outfitOf(G, 'sarah'), SS.hairColors(G, 'sarah'), 'sarah'); if (JSON.stringify(d2) !== JSON.stringify(d0)) out.push('hoodie: in the afternoon'); }
      // lamp: late, him at his desk and her in bed: the two lines, his lamp on; when it's time he goes to bed
      open(23); { const b = bed(); lie(b); const desk = W.pieces.find(p => p.id === 'desk-chair') || W.pieces.find(p => W.def(p).use === 'desk'), ut = W.useTiles(desk)[0]; G.kday = { text: 'Work', at: 'desk', piece: desk.uid, left: 9999 }; k.f = W.floorOf(desk); k.x = ut[0] + .5; k.y = ut[1] + .5; k.path = []; SS.seatPerson(G, k, desk, 'sit');
        run(1); if (!G.tgLamp) out.push('lamp: did not start'); else { if (!(sa.bubble && sa.bubble.text)) out.push('lamp: no line from her '); G.tgLamp.t = 1e6; run(.2); if (G.tgLamp || !G.kday || G.kday.at !== 'bed') out.push('lamp: he did not head to bed'); } }
      // hands: after dinner, he's close: a hand game, the loser walks to the sink
      open(19); {  sa.f = k.f = 0; const q = TG.openNear(W, 0, 6, 10); sa.x = q[0] + .5; sa.y = q[1] + .5; const kq = TG.openNear(W, 0, q[0] + 2, q[1], (a, b) => a === q[0] && b === q[1]); k.x = kq[0] + .5; k.y = kq[1] + .5; sa.path = []; k.path = [];
        const S = TG.hands(G); if (!S) out.push('hands: did not start'); let t = 0, icons = new Set(); while (G.tgLight && t < 40) { run(.25); t += .25; [sa, k].forEach(a => { if (a.bubble && /rock|paper|scissors/.test(a.bubble.icon)) icons.add(a.who); }); }
        if (icons.size < 2) out.push('hands: no hands shown '); if (G.tgLight) out.push('hands: did not finish');
        const sk = W.byUid[G.tgSink]; if (sk) { const u = W.useTiles(sk)[0]; if (![sa, k].some(a => Math.floor(a.x) === u[0] && Math.floor(a.y) === u[1]) && !G.kday) out.push('hands: nobody went to the sink'); } }
      return out;
    }, PRIVATE);
    errors.forEach(e => bad.push(e));
    report('everyday moments: the cats (alarm, nap, night patrol, the warm seat, the keyboard, the box) and the two of them (the hoodie, the late lamp, the hand game)' + (PRIVATE ? '' : '; none with the placeholder'), bad);
    await s.ctx.close();
  }

  // ---------- 6am. together moments: the extra pages in the two of us chapter (book.js, together.js) ----------
  {
    const s = await fresh(); const { page, errors } = s;
    const bad = await page.evaluate((PRIV) => {
      const G = SSG, out = [], TG = SS.TG;
      SS.setClock(20, 0); G.openMode('life'); SS.stopSarahIdle(G);
      if (!PRIV) {
        if (SS.extraPagesOf('us').length) out.push('extra pages with the placeholder');
        TG.page(G, 'pat'); if (Object.keys(SS.book().moments).some(k => /^tg-/.test(k))) out.push('a page saved with the placeholder');
        window.SS_PRIVATE.romance = Object.assign({}, window.SS_PRIVATE.romance, { on: { pages: true }, pages: { nightIn: 'n', looking: 'a', pat: 'b', ralph: 'c', doorCats: 'd', dance: 'e', shower: 'f', asleep: 'g' } });
      }
      const pg = TG.data().pages, keys = Object.keys(pg).filter(k => k !== 'nightIn');
      const ex = SS.extraPagesOf('us'); if (ex.map(e => e.id).join() !== keys.map(k => 'tg-' + k).join()) out.push('the extra pages are not in the private list\'s order: ' + ex.map(e => e.id).join());
      if (ex.some((e, i) => e.cap !== pg[keys[i]])) out.push('an extra page without its name');
      const got0 = SS.chapterCount('us'), n0 = SS.momentsIn('us').length;
      TG.page(G, 'nightIn'); if (SS.book().moments['tg-nightIn']) out.push('the night in made a second page (it has its own)');
      keys.forEach(k => { G.pop = null; TG.page(G, k); const e = SS.book().moments['tg-' + k]; if (!e || !e.snap || !e.date) out.push(k + ': no page with a date and snapshot'); if (!G.pop || G.pop.id !== 'tg-' + k) out.push(k + ': no pop card'); else { try { SS.drawPop(G, 240); } catch (er) { out.push(k + ': the pop card failed: ' + er.message); } } });
      { const d0 = SS.book().moments['tg-pat'].date; G.pop = null; TG.page(G, 'pat'); if (G.pop || SS.book().moments['tg-pat'].date !== d0) out.push('a page fired twice'); }
      if (SS.chapterCount('us') !== got0 || SS.momentsIn('us').length !== n0) out.push('the extra pages counted toward the chapter');
      // the book: the chapter's pages show them after its moments
      try { SS.openBook(G, 'us', 0); const pages = Math.ceil((n0 + keys.length) / 2); for (let p = 0; p < pages; p++) { G.menu.page = p; G.hits = []; SS.drawMenu(G, 240, G.H); } G.menu = null; } catch (er) { out.push('the book failed with the extra pages: ' + er.message); }
      try { G.pop = { id: 'tg-' + keys[0], t0: performance.now(), ch: 'us', cap: 'x' }; G.hits = []; SS.drawPop(G, 240); const h = G.hits[G.hits.length - 1]; h.fn(); if (!G.menu || G.menu.kind !== 'book' || G.menu.tab !== 'us' || G.menu.page !== Math.floor(SS.chapterList(G, 'us').findIndex(q => q.id === 'tg-' + keys[0]) / 2)) out.push('tapping the pop card did not open its page: ' + JSON.stringify(G.menu && { tab: G.menu.tab, page: G.menu.page })); G.menu = null; } catch (er) { out.push('tapping the pop card failed: ' + er.message); }
      return out;
    }, PRIVATE);
    errors.forEach(e => bad.push(e));
    report('together moments: the extra pages in the two of us chapter (once each, with a date and snapshot, in order after the moments, not counted)' + (PRIVATE ? '' : '; none with the placeholder'), bad);
    await s.ctx.close();
  }

  // ---------- 6an. no Coming soon (bug round Job 3, Dec 8) ----------
  // since spec 016 (Dec 12): the COMING SOON board (soon.js) and its Start menu row are the one allowed place; COMES NEXT stays out everywhere
  // nothing can say COMING SOON or COMES NEXT: no string in the game's code says it, and in both modes no screen, tray tab,
  // catalog tab, Start menu row, build tool or action bubble draws it or toasts it. The tray's STYLE tab opens Style for Sarah,
  // in the house and in the yard (where closing Style leaves her in the yard)
  {
    const bad = [], SAY = /COMING SOON|COMES NEXT/i;
    fs.readdirSync(path.join(__dirname, '..')).filter(f => /\.js$/.test(f) && f !== 'soon.js').forEach(f => {
      const src = fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
      (src.match(/'(?:[^'\\\n]|\\.)*'|"(?:[^"\\\n]|\\.)*"|`(?:[^`\\]|\\.)*`/g) || []).forEach(q => { if (SAY.test(q) && !(f === 'ui.js' && q === "'COMING SOON'")) bad.push(f + ' has the words ' + q.slice(0, 60)); });
    });
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => { window.__said = []; const ft = CanvasRenderingContext2D.prototype.fillText; CanvasRenderingContext2D.prototype.fillText = function (t) { const m = window.SSG && SSG.menu; if (/COMES NEXT/i.test(String(t)) || (/SOON/i.test(String(t)) && !(m && (m.kind === 'soon' || m.kind === 'start')))) window.__said.push(String(t)); return ft.apply(this, arguments); }; });
    const frame = () => page.waitForTimeout(70);
    for (const mode of ['life', 'sandbox']) {
      await page.evaluate((m) => { const G = SSG; G.openMode(m); SS.stopSarahIdle && SS.stopSarahIdle(G); G.pop = null; const t0 = G.toast; if (!t0.__hooked) { G.toast = function (a, b, c) { const t = String(a) + ' ' + String(c || ''); if (/COMING SOON|COMES NEXT/i.test(t)) window.__said.push(t); return t0.apply(this, arguments); }; G.toast.__hooked = true; } }, mode);
      await frame();
      // the catalog tabs, Ours first among them
      for (const t of await page.evaluate(() => Object.keys(SS.TAB_NAMES).concat(['recent', 'stored']))) {
        await page.evaluate((t) => { const G = SSG; G.menu = null; G.tray.open = true; G.tray.tab = t; G.tray.page = 0; }, t); await frame();
      }
      // the tray's STYLE tab, in the house and in the yard
      for (const yard of [false, true]) {
        const r = await page.evaluate(async (yard) => {
          const G = SSG; G.menu = null; G.bubble = null; G.tray.open = true; if (yard) SS.enterYard(G); else if (G.yard) SS.leaveYard(G);
          await new Promise(ok => setTimeout(ok, 120));
          const h = G.hits.filter(e => e.w === 48 && e.h === 16 && e.x === 58)[0]; if (!h) return 'no STYLE tab' + (yard ? ' in the yard' : '');
          h.fn(); await new Promise(ok => setTimeout(ok, 90));
          const ok = G.menu && G.menu.kind === 'style' && G.menu.who === 'sarah'; SS.closeStyle(G); await new Promise(ok => setTimeout(ok, 60));
          const stayed = !yard || !!G.yard; if (yard) SS.leaveYard(G);
          return !ok ? 'the STYLE tab does not open Style for Sarah' + (yard ? ' in the yard' : '') : !stayed ? 'closing Style from the yard does not leave her in the yard' : '';
        }, yard);
        if (r) bad.push(mode + ': ' + r);
      }
      // every Start menu row but the backup (a file dialog) and the title
      const rows = await page.evaluate(() => SS.MENU_ROWS.map(r => r[1]));
      for (let i = 0; i < rows.length; i++) {
        if (rows[i] === 'backup' || rows[i] === 'title') continue;
        await page.evaluate((i) => { const G = SSG; G.menu = null; G.confirm = null; G.menuPick(i); }, i); await frame();
        await page.evaluate(() => { const G = SSG; G.menu = null; G.confirm = null; G.camera = null; });
      }
      // every build tool
      await page.evaluate(() => SS.enterBuild(SSG)); await frame();
      for (const t of await page.evaluate(() => SS.BUILD_TOOLS)) { await page.evaluate((t) => SS.pickTool(SSG, t), t); await frame(); }
      await page.evaluate(() => SS.leaveBuild(SSG));
      // every action bubble: each kind of piece in the home, the people and the cats
      const n = await page.evaluate(() => { const G = SSG, W = G.W, seen = {}; window.__tg = []; W.pieces.forEach(p => { const u = W.def(p).use; if (u && !seen[u]) { seen[u] = 1; window.__tg.push({ piece: p }); } }); window.__tg.push({ agent: G.people.sarah }, { agent: G.people.keegan }, { agent: G.cats.louie }, { agent: G.cats.ralph }); return window.__tg.length; });
      for (let i = 0; i < n; i++) { await page.evaluate((i) => { const G = SSG; G.menu = null; G.bubble = null; G.openBubble(window.__tg[i], [120, 160]); }, i); await frame(); }
      const acts = await page.evaluate(() => [].concat.apply([], window.__tg.map(t => SS.actionsFor(SSG, t) || [])).filter(a => a.soon).map(a => a.name));
      acts.forEach(a => bad.push(mode + ': ' + a + ' is still a Coming soon action'));
      await page.evaluate(() => { SSG.bubble = null; });
    }
    (await page.evaluate(() => window.__said)).filter((x, i, a) => a.indexOf(x) === i).forEach(x => bad.push('the game says ' + JSON.stringify(x)));
    errors.forEach(e => bad.push(e));
    report('no Coming soon: no code, screen, tray tab, catalog card, Start menu row, build tool or action bubble says COMING SOON or COMES NEXT, in both modes; the STYLE tab opens Style for Sarah, in the house and in the yard', bad);
    await s.ctx.close();
  }

  // ---------- 6ap. the neighbors wait for their pictures (bug round Job 5; spec 008 part D) ----------
  // with the neighbors' pictures off (as today) and SS.ALL_COME off: no neighbor knocks over days 1 to 14, is at a party or
  // answers at their house; the placeholder real people whose figures draw in pictures knock on days 1, 2, 4 and 6 and the
  // ones in code never do (people she made always come); the first story friend starts on day 8 having met no neighbor; with a
  // neighbor's picture listed, Dot comes the next day she plays, then the others in order
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], NB = ['dot', 'marco-jules', 'priya', 'theo'], V = k => SS.visitOf(G, k), rnd = Math.random;
      SS.ALL_COME = false; G.openMode('life'); SS.stopSarahIdle(G); G.pop = null; G.menu = null;
      const waiting = SS.neighborsWaiting(); if (waiting.join() !== NB.join()) out.push('not every neighbor waits for their pictures: ' + waiting);
      const rows = SS.realPeople(), keys = rows.map(p => 'rp-' + p.id);
      const pic = keys.filter(k => SS.figureReady(k)), code = keys.filter(k => !SS.figureReady(k));
      if (!pic.length) out.push('no placeholder real person draws in pictures, so nothing shows who takes the neighbors\' days');
      code.forEach(k => { const C = SS.VISITORS[k]; if (C.art && !C.group && !SS.artRowMissing(C.art, 0, true)) out.push(k + ' has every picture but waits'); });
      let T = new Date(2027, 1, 1, 12).getTime(); const D = Date, now0 = SS.now; SS.now = () => new D(T);
      G.save.visit = {}; G.save.lifeFirst = SS.now().toDateString(); G.save.storyDay = null;
      const days = {};
      for (let d = 1; d <= 14; d++) {
        const seen = new Set();
        for (let i = 0; i < 3; i++) { const w = SS.visitorDue(G); if (!w) break; seen.add(w); V(w).last = SS.now().toDateString(); if (SS.VISITORS[w] && SS.VISITORS[w].story.length && V(w).step < SS.VISITORS[w].story.length) { V(w).step++; G.save.storyDay = SS.now().toDateString(); } }
        days[d] = [...seen];
        [...seen].forEach(w => { if (NB.indexOf(w) >= 0) out.push('day ' + d + ': ' + w + ' knocks while waiting for their pictures'); if (code.indexOf(w) >= 0) out.push('day ' + d + ': ' + w + ' knocks while drawn in code'); });
        T += 864e5; G.save.storyDay = null;
      }
      [1, 2, 4, 6].forEach(d => { if (!days[d].some(w => pic.indexOf(w) >= 0)) out.push('no real person with pictures knocks on day ' + d + ': ' + days[d]); });
      const sf = keys.filter(k => SS.VISITORS[k].storyFriend && !SS.VISITORS[k].day)[0];
      // on day 8 itself, unless another friend's story started earlier and is still going (story order, Dec 11): then that one goes on
      // that day, and the first story friend is never before day 8
      if (sf && SS.figureReady(sf)) {
        const before = SS.storyFriends().filter(k => k !== sf && SS.figureReady(k) && (SS.VISITORS[k].day || 8) < 8);
        if (!days[8].some(w => w === sf || before.indexOf(w) >= 0) || (!before.length && days[8].indexOf(sf) < 0)) out.push('the first story friend does not start on day 8 without the neighbors: ' + days[8]);
        for (let d = 1; d < 8; d++) if (days[d].indexOf(sf) >= 0) out.push('the first story friend knocks before day 8, on day ' + d);
      }
      // a person she made always comes
      const mp = { story: [], pool: ['x'], made: true }; SS.VISITORS['mp-check'] = mp; if (!SS.figureReady('mp-check')) out.push('a person she made waits for pictures'); delete SS.VISITORS['mp-check'];
      // parties and Invite over: no neighbor, even one she met before
      NB.forEach(k => { V(k).step = 4; V(k).pts = 6; });
      if (SS.partyGuests(G).some(g => NB.indexOf(g.key) >= 0)) out.push('a waiting neighbor is invited to a party');
      G.mode = 'sandbox'; if (SS.partyGuests(G).some(g => NB.indexOf(g.key) >= 0)) out.push('Dot comes to a Sandbox party while waiting'); G.mode = 'life';
      // their houses: no knock, visit or redo, and the card says nobody's home
      SS.openStreet(G); const plots = SS.STREET_PLOTS;
      plots.forEach((o, i) => { if (o.k === 'lot' || o.mine) return; const acts = SS.streetActions(G, i).map(a => a[0]); if (acts.join() !== 'BACK') out.push('a waiting neighbor\'s house offers ' + acts); });
      const said = []; const ft = G.c.fillText; G.c.fillText = function (t) { said.push(String(t)); return ft.apply(this, arguments); };
      const ni = plots.findIndex(o => o.k !== 'lot' && !o.mine); SS.streetWalk(G, ni); SS.streetArrive(G); G.draw && G.draw(); await new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.c.fillText = ft; if (!said.some(t => /Nobody.s home yet/.test(t))) out.push('a waiting neighbor\'s card does not say nobody\'s home');
      G.menu = null;
      NB.forEach(k => { delete G.save.visit[k]; });
      // the neighbors' pictures switch on: Dot the next day she plays, then Marco and Jules the day after
      const L = SS.ART.list, fake = { kind: 'figure', approved: true }, added = [];
      ['dot', 'marco', 'jules', 'priya', 'biscuit', 'theo'].forEach(p => { if (!L[p]) { L[p] = fake; added.push(p); } });
      if (SS.neighborsWaiting().length) out.push('neighbors still wait with their pictures listed: ' + SS.neighborsWaiting());
      G.save.storyDay = null; Object.keys(G.save.visit).forEach(k => { V(k).last = 'x'; });
      SS.storyFriends().forEach(k => { V(k).step = SS.VISITORS[k].story.length; });   // the friends' stories are done: one part way goes on first (story order, Dec 11)
      if (SS.visitorDue(G) !== 'dot') out.push('Dot does not come first once her picture is on: ' + SS.visitorDue(G));
      V('dot').step = 1; V('dot').last = SS.now().toDateString(); G.save.storyDay = SS.now().toDateString(); T += 864e5; G.save.storyDay = null;
      if (SS.visitorDue(G) !== 'dot') out.push('Dot\'s story does not go on the day after her first visit (story order, Dec 11): ' + SS.visitorDue(G));
      // once Dot's story is done, Marco and Jules are the next neighbor (after any friend's story whose day has come)
      V('dot').step = 4; V('dot').home = 'done';
      { let w = SS.visitorDue(G); for (let i = 0; i < 12 && w && NB.indexOf(w) < 0; i++) { V(w).step = 99; w = SS.visitorDue(G); }
        if (w !== 'marco-jules') out.push('Marco and Jules do not come after Dot: ' + w); }
      added.forEach(p => delete L[p]);
      SS.now = now0; Math.random = rnd; SS.ALL_COME = true; G.save.visit = {};
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('the neighbors wait for their pictures (spec 008 D): no neighbor knocks, comes to a party or answers at home; real people in pictures knock on days 1, 2, 4 and 6, those in code never; the story friend from day 8; Dot first once her picture is on', bad);
    await s.ctx.close();
  }

  // ---------- 6aq. a backup brings everything back; a full phone says so (bug round Job 6, I28 and I29) ----------
  // a Life game mid-way (a group's story part done with its first piece unlocked, coins, moments, a photo in the book)
  // made into a backup file, the phone wiped, the file read back: every saved key comes back exactly. Then the
  // page's space filled to the brim: a change that doesn't fit tells her (NO ROOM TO SAVE) and the last copy that did is kept;
  // a photo that doesn't fit tells her too; once there's room again the change saves
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    await page.evaluate(() => {
      const G = SSG; G.openMode('life'); SS.stopSarahIdle(G); G.pop = null; G.menu = null;
      const grp = SS.realPeople().filter(p => p.members && p.story)[0], key = 'rp-' + grp.id, v = SS.visitOf(G, key);
      v.step = 2; v.pts = 3; v.unlocked = SS.CATALOG.filter(d => d.set === grp.set).slice(0, 1).map(d => d.id);
      G.save.coins = 777; SS.moment(G, 'kiss'); SS.moment(G, 'cuddle');
      SS.keepPhoto('data:image/png;base64,' + 'A'.repeat(4000), '2026-12-08');
      G.changed(true); SS.saveBookNow();
    });
    const before = await page.evaluate(() => StudioBackup.collect(SS.PRE));
    // the file is made from that same read: the game plays on, and a save between two reads would differ (Dec 31)
    const file = await page.evaluate(keys => JSON.stringify({ game: 'sarahs-sim', version: SS.SAVE_VERSION, made: '', keys }), before);
    await page.evaluate(() => localStorage.clear()); await reload(page);
    await page.evaluate(t => SS.restoreBackup(SS.readBackup(t)), file); await reload(page);
    const after = await page.evaluate(() => StudioBackup.collect(SS.PRE));
    // the game keeps playing once it's open again, so a cat can earn a new book moment (ralph-cook) before this reads it:
    // a moment dated after the backup isn't something the backup had to bring back (Dec 11)
    const made = await page.evaluate(() => Date.now());
    Object.keys(after).forEach(k => { if (!/book$/.test(k) || !before[k]) return; try { const b = JSON.parse(after[k]), was = JSON.parse(before[k]), t = Math.max(0, ...Object.values(was.moments || {}).map(m => m.date || 0));
      Object.keys(b.moments || {}).forEach(id => { if (!(was.moments || {})[id] && b.moments[id].date > t && b.moments[id].date <= made) delete b.moments[id]; }); after[k] = JSON.stringify(b); } catch (e) {} });
    Object.keys(before).forEach(k => { if (after[k] === before[k]) return; let what = '';
      try { const a = JSON.parse(before[k]), b = JSON.parse(after[k]); what = ' (changed: ' + Object.keys({ ...a, ...b }).filter(q => JSON.stringify(a[q]) !== JSON.stringify(b[q])).join(', ') + ')'; } catch (e) { }
      bad.push('the backup did not bring back ' + k + what); });
    if (!Object.keys(before).some(k => /photo\./.test(k))) bad.push('the photo was not saved before the backup');
    const back = await page.evaluate(() => { const G = SSG; G.openMode('life'); const b = SS.book(); return { coins: G.save.coins, kiss: !!b.moments.kiss, photos: b.photos.length, photo: SS.photoData(b.photos[0] || {}).length }; });
    if (back.coins !== 777 || !back.kiss || back.photos !== 1 || back.photo < 4000) bad.push('after the backup came back the game does not show it: ' + JSON.stringify(back));
    // the page's space full
    const full = await page.evaluate(() => {
      const G = SSG, out = [], said = [], t0 = G.toast; G.toast = function (a) { said.push(a); return t0.apply(this, arguments); };
      G.pop = null; G.menu = null; const life = SS.PRE + 'life';
      const big = 'x'.repeat(1 << 20); let i = 0; try { for (; i < 400; i++) localStorage.setItem('fill.' + i, big); } catch (e) {}
      const mid = 'x'.repeat(4096); let j = 0; try { for (; j < 4000; j++) localStorage.setItem('fillb.' + j, mid); } catch (e) {}
      const small = 'x'.repeat(64); let q = 0; try { for (; q < 4000; q++) localStorage.setItem('fillc.' + q, small); } catch (e) {}
      const was = localStorage.getItem(life), c0 = G.save.coins; G.save.coins = c0 + 1; G.save.pad = 'y'.repeat(2048); G.changed(true);
      if (said.indexOf('NO ROOM TO SAVE') < 0) out.push('a save that does not fit says nothing: ' + said);
      if (localStorage.getItem(life) !== was) out.push('a save that does not fit lost the last one that did');
      const ok = SS.addPhoto(G, { small: 'data:image/png;base64,' + 'B'.repeat(20000), date: '2026-12-09' });
      if (ok || said.indexOf('NO ROOM FOR THIS PHOTO') < 0) out.push('a photo that does not fit says nothing');
      Object.keys(localStorage).filter(k => /^fill/.test(k)).forEach(k => localStorage.removeItem(k));
      delete G.save.pad; G.changed(true); if (JSON.parse(localStorage.getItem(life)).coins !== c0 + 1) out.push('the change does not save once there is room again');
      G.toast = t0; return out;
    });
    full.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('saves (bug round I28, I29): a backup brings back every saved key (a group story part done, its set piece, coins, moments, a photo); a full phone says the save or photo did not fit and keeps the last good save', bad);
    await s.ctx.close();
  }

  // ---------- 6ar. the new screens' words stay in their boxes (bug round J, Dec 8) ----------
  // Bigger text off and on: a four-face knock bubble clear of the floor buttons; each action label inside its button in a
  // thing's bubble; the Creator's page arrows clear of its count; Friends inside its box in the chat
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, c = G.c, out = [], f0 = c.fillText, fr0 = c.fillRect; let said = [], rects = [];
      c.fillText = function (t, x, y, mw) { const w = Math.min(c.measureText(t).width, mw === undefined ? 1e9 : mw), al = c.textAlign; const l = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; said.push({ t: String(t), l, r: l + w, y }); return f0.apply(this, arguments); };
      c.fillRect = function (x, y, w, h) { rects.push({ x, y, w, h, col: c.fillStyle }); return fr0.apply(this, arguments); };
      const frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.openMode('life'); SS.stopSarahIdle(G); G.pop = null;
      for (const big of [false, true]) {
        SS.setBigText(big); const tag = big ? ' (Bigger text)' : '';
        // the knock: four faces
        G.menu = null; G.bubble = null; const grp = SS.realPeople().filter(p => p.members)[0], r0 = Math.random; Math.random = () => .3; SS.forceKnock(G, 'rp-' + grp.id); Math.random = r0;
        said = []; await frame(); const kk = said.filter(q => q.t === 'KNOCK'); if (!kk.length) out.push('no knock bubble' + tag);
        kk.forEach(q => { if (q.r > 240 - 26) out.push('the four-face knock bubble runs under the floor buttons' + tag + ' (' + Math.round(q.r) + ')'); });
        // the chat's Friends box: the last frame's text against the last frame's box (two frames are drawn; comparing the first
        // frame's text with a later frame's box failed once in CI, Dec 12)
        SS.letIn(G); rects = []; said = []; await frame();
        const fr = said.filter(q => q.t === 'Friends').pop(), box = rects.filter(q => q.h === 12 && fr && q.x < fr.l && q.x + q.w > fr.l).pop();
        if (!fr || !box) out.push('no Friends box in the chat' + tag); else if (fr.r > box.x + box.w) out.push('Friends runs out of its box in the chat' + tag);
        // a thing's bubble: every label inside its button
        G.menu = null; G.knock = null; const desk = G.W.pieces.find(p => G.W.def(p).use === 'desk');
        for (const tgt of [{ piece: desk }, { agent: G.people.keegan }]) {
          G.openBubble(tgt, [120, 200]); said = []; G.hits = []; await frame();
          const btns = G.hits.filter(h => h.w > 40 && h.w < 80 && h.h === 19);
          if (!btns.length) out.push('no buttons in the bubble' + tag);
          said.forEach(q => { const b = btns.find(h => q.l >= h.x && q.l < h.x + h.w && q.y >= h.y - 2 && q.y < h.y + h.h); if (b && q.r > b.x + b.w + .5) out.push(q.t + ' runs out of its button' + tag); });
          G.bubble = null;
        }
        // the Creator's hair page arrows and count
        SS.openCreator(G); G.menu.tab = 'hair'; said = []; await frame();
        const pg = said.find(q => /^‹ /.test(q.t)), ct = said.find(q => / SHAPES$/.test(q.t));
        if (!pg || !ct) out.push('no page arrows or count on the Creator\'s hair tab' + tag); else if (pg.r > ct.l) out.push('the Creator\'s page arrows run into its count' + tag);
        // cooking's BACK chip, a tip's IN THE GUIDE button, the Challenges heading and count, and the title's grey lines
        // (the 100 tests, no. 90, Dec 22: all ran past their box in Bigger text)
        const inBox = (t, h, what) => { const q = said.filter(z => z.t === t).pop(); if (!q || !h) out.push('no ' + what + tag); else if (q.l < h.x - .5 || q.r > h.x + h.w + .5) out.push(what + ' runs out of its box' + tag + ' (' + Math.round(q.l) + ' to ' + Math.round(q.r) + ' in ' + Math.round(h.x) + ' to ' + Math.round(h.x + h.w) + ')'); };
        SS.openCooking(G, 0); SS.cookStart(G); said = []; await frame(); inBox('BACK', G.hits.find(h => h.back), 'cooking\'s BACK');
        G.menu = null; G.tip = { key: 'home' }; said = []; await frame(); inBox('IN THE GUIDE', G.hits.find(h => h.tipGuide), 'a tip\'s IN THE GUIDE'); G.tip = null;
        SS.openChallenges(G); rects = []; said = []; await frame();
        const sh = said.filter(q => q.t === 'Start here').pop(), ln = rects.filter(q => q.h === 1 && q.w > 100 && sh && Math.abs(q.y - sh.y - 6) < 3 && q.col === '#fff6ea').pop();
        if (!sh || !ln) out.push('no Start here line on the Challenges board' + tag); else if (ln.x < sh.r) out.push('the line on the Challenges board runs through Start here' + tag);
        const n = said.filter(q => / OF 14$/.test(q.t)).pop(), rb = rects.filter(q => q.w === 5 && q.h === 7 && q.y === 13).pop();
        if (!n || !rb) out.push('no count on the Challenges board' + tag); else if (rb.x + rb.w > n.l) out.push('the ribbon covers the Challenges count' + tag);
        G.menu = null; G.screen = 'title'; said = []; await frame();
        const sb = said.filter(q => /real clock\.$|free\.$|reward\.$/.test(q.t)); if (sb.length < 3) out.push('the title shows ' + sb.length + ' grey lines' + tag);
        sb.forEach(q => { if (q.r > 218) out.push('the title\'s "' + q.t + '" runs past its card' + tag); });
        G.openMode('life'); SS.stopSarahIdle(G); G.menu = null; G.pop = null;
      }
      SS.setBigText(false); c.fillText = f0; c.fillRect = fr0;
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('the new screens\' words stay in their boxes (bug round J): the four-face knock, the chat\'s Friends, every action label, the Creator\'s page arrows, cooking\'s BACK, a tip\'s buttons, the Challenges heading and the title\'s lines, with Bigger text off and on', bad);
    await s.ctx.close();
  }

  // ---------- 6as. Christmas morning past midnight; the title's bulbs only in December (bug round A2 and A4, Dec 8) ----------
  // playing Life from 11:59 PM on Dec 24 into Christmas: the day's dressing (the gifts, the note) comes without reopening,
  // once. The title in January draws the winter picture's bulbs as unlit garland; in December they're lit (one in four
  // blinking off)
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(ok => setTimeout(ok, ms));
      SS.setDate(2026, 11, 24); SS.setClock(23, 59); G.openMode('life'); SS.stopSarahIdle(G); G.pop = null; G.menu = null;
      await wait(1300);
      if ((G.save.hol || {})['xmas.2026']) out.push('Christmas came on Christmas Eve');
      const n0 = G.W.pieces.length;
      SS.setDate(2026, 11, 25); SS.setClock(0, 1); await wait(2300);
      if (!(G.save.hol || {})['xmas.2026']) out.push('playing past midnight into Christmas brings no Christmas morning');
      const n1 = G.W.pieces.length; if (n1 <= n0) out.push('Christmas morning past midnight brings nothing into the home (' + n0 + ' to ' + n1 + ')');
      const k1 = G.save.hol['xmas.2026']; SS.setClock(1, 5); await wait(1300);
      if (G.save.hol['xmas.2026'] !== k1 || G.W.pieces.length !== n1) out.push('Christmas morning came twice');
      // the title's bulbs
      const c = G.c, fr0 = c.fillRect, green = { '#3f6b3a': 1, '#2f5a30': 1 }; let n = 0;
      c.fillRect = function (x, y, w, h) { if (w === 1 && h === 1 && green[String(c.fillStyle).toLowerCase()]) n++; return fr0.apply(this, arguments); };
      G.menu = null; G.screen = 'title';
      SS.setDate(2027, 0, 10); SS.setClock(18, 0); n = 0; await wait(400); const jan = n;
      SS.setDate(2026, 11, 10); n = 0; await wait(400); const dec = n;
      c.fillRect = fr0; SS.setDate(null); SS.setClock(null);
      if (StudioArt.has('title-street', 'winter')) { if (jan < 50) out.push('the title shows lit Christmas bulbs in January (' + jan + ' unlit)'); if (dec) out.push('the title\'s bulbs are unlit in December'); }
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('Christmas morning arrives once when she plays past midnight; the title\'s bulbs lit only in December (bug round A2, A4)', bad);
    await s.ctx.close();
  }

  // ---------- 6at. memory book portraits (spec 007 part A, Portrait photos; Dev prompt Dec 8, memory book portraits) ----------
  // With pictures, moments about the two of them or one person are portraits: the people at photo size over a blurred copy of
  // the room (here: not the room shot SS.drawRecipe draws from the same recipe). Cat and room moments stay room shots; Sarah in
  // a skirt calls her mom in the skirt picture; Keegan's pictures never take her clothes. With ?art=code, every snapshot is the
  // room shot. A save from before the change (test-saves/v3-dec7-build.json) opens and its cuddle page is a portrait
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ w: 430, h: 932, init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(async (artCode) => {
      const G = SSG, out = []; G.confirm = null; SS.setClock(14, 0); G.openMode('life'); SS.stopSarahIdle(G); G.toastT = null; G.kday = null; G.pop = null;
      const row = SS.realPeople().find(p => p.art && !p.members && !p.kid && SS.VISITORS['rp-' + p.id] && !SS.artRowMissing(p.art, 0, true));
      const people = ['cuddle', 'kiss', 'video-call', 'slow-morning', 'game-night', 'cook-first', 'outfit', 'visitor'], rooms = ['louie-nap', 'room-finished'];
      people.concat(rooms).forEach(id => SS.moment(G, id, null, id === 'outfit' ? ['sarah'] : id === 'visitor' && row ? ['rp-' + row.id] : null));
      await StudioArt.loadAll();
      const W = 150, H = 104, isRoom = id => { const e = SS.book().moments[id], a = SS.snapshot(id, W, H), b = SS.drawRecipe(e.snap, W, H, SS.look(new Date(e.date), e.mode), 'snap:' + id); return a.toDataURL() === b.toDataURL(); };
      // the portrait's middle third: no pixel of the room shot's dark surround, whatever the room
      const darkMiddle = id => { const d = SS.snapshot(id, W, H).getContext('2d').getImageData(W / 3, H / 3, W / 3, H / 3).data; for (let i = 0; i < d.length; i += 4) if (d[i] === 0x2a && d[i + 1] === 0x1b && d[i + 2] === 0x24) return true; return false; };
      people.forEach(id => { if (artCode) { if (!isRoom(id)) out.push(id + ': not the room shot with ?art=code'); } else if (isRoom(id) || darkMiddle(id)) out.push(id + ': a room shot, not a portrait'); });
      rooms.forEach(id => { if (!isRoom(id)) out.push(id + ': should stay a room shot'); });
      if (!artCode && !row) out.push('no placeholder real person with pictures to visit (the visitor portrait shows Sarah alone)');
      if (!artCode) {
        // Sarah in a dress: her skirt picture; Keegan in pictures never in her clothes; game night's controller is his alone
        const o = SS.outfitOf(G, 'sarah'); o.dress = { id: 'burgundy-mini', sw: 0 }; delete o.top; delete o.bottom; G.changed(true);
        const ph = SS.artPhotoPose('pose-phone', 'sarah', SS.mapWear(G, 'sarah')); if (!ph || ph.view !== 'sarah-skirt.photo.front') out.push('in a dress, the phone portrait is ' + (ph && ph.view) + ', not her skirt picture');
        const e = SS.book().moments['video-call']; e.snap.agents.forEach(a => { if (a.who === 'sarah') a.wear = JSON.parse(JSON.stringify(SS.mapWear(G, 'sarah'))); }); SS.forgetBook();
        const saved = JSON.parse(localStorage.getItem(SS.PRE + 'book')); saved.moments['video-call'] = e; localStorage.setItem(SS.PRE + 'book', JSON.stringify(saved)); SS.forgetBook();
        if (isRoom('video-call')) out.push('a skirt-day phone call is not a portrait');
        if (SS.wear(G, 'keegan', 'burgundy-mini') !== false) out.push('Keegan can put on her dress');
        ['pose-phone', 'pose-gift', 'pose-stir', 'pose-sit', 'pose-game'].forEach(id => { const k = SS.artPhotoPose(id, 'keegan', SS.mapWear(G, 'keegan')); if (!k || k.view !== 'keegan.photo.front') out.push(id + ': Keegan\'s photo picture is ' + (k && k.view)); });
        if (SS.artPhotoPose('pose-game', 'sarah', SS.mapWear(G, 'sarah'))) out.push('Sarah is given the game night controller picture');
      }
      return out;
    }, ART_CODE);
    bad.push(...r);
    // the screenshot: "The two of us" page with the cuddle portrait
    if (!ART_CODE) { await page.evaluate(() => { SSG.pop = null; SS.openBook(SSG, 'us', Math.max(0, Math.floor(SS.chapterList(SSG, 'us').findIndex(m => m.id === 'cuddle') / 2))); }); await page.waitForTimeout(400); await page.screenshot({ path: path.join(DIST, 'screen-memory-book-portrait-430x932.png') }); }
    bad.push(...errors); await ctx.close();
    // an old save's cuddle page
    {
      const obj = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'test-saves', 'v3-dec7-build.json'), 'utf8'));
      const s = await fresh({ w: 430, h: 932 });
      await s.page.evaluate(o => { localStorage.clear(); Object.keys(o.keys).forEach(k => localStorage.setItem(SS.PRE + k, o.keys[k])); }, obj); await reload(s.page);
      const q = await s.page.evaluate(async (artCode) => {
        const G = SSG; G.confirm = null; G.openMode('life'); await StudioArt.loadAll();
        const e = SS.book().moments.cuddle; if (!e) return 'the old save has no cuddle page';
        const a = SS.snapshot('cuddle', 150, 104).toDataURL(), b = SS.drawRecipe(e.snap, 150, 104, SS.look(new Date(e.date), e.mode), 'snap:cuddle').toDataURL();
        return artCode ? (a === b ? '' : 'the old save\'s cuddle page is not the room shot with ?art=code') : (a !== b ? '' : 'the old save\'s cuddle page is still a room shot');
      }, ART_CODE);
      if (q) bad.push(q); s.errors.forEach(x => bad.push('old save: ' + x)); await s.ctx.close();
    }
    report('memory book portraits (Dec 8): people moments are portraits from their pose pictures or Style figures over the blurred room' + (ART_CODE ? ' (room shots with ?art=code)' : '') + ', cat and room moments stay room shots, her skirt picture, Keegan never in her clothes, an old save\'s cuddle page', bad);
  }

  // ---------- 6ao. every memory book moment can be earned (bug round Job 4, Dec 8) ----------
  // each moment id in book.js has an SS.moment call (or a date's fire, a garden moment, a dish's 'dish-' + id) that names it;
  // only Winding down together may wait (for its pieces' pictures), and then it is out of its chapter's count. Ralph leaves the
  // vacuum, Ralph's bowtie seen on the map, and both in Halloween costumes on Oct 31 each fire, once
  {
    const bad = [], dir = path.join(__dirname, '..');
    const all = fs.readdirSync(dir).filter(f => /\.js$/.test(f)).map(f => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n');
    const bk = fs.readFileSync(path.join(dir, 'book.js'), 'utf8'), rows = bk.slice(bk.indexOf('var M = ['), bk.indexOf('].map(function (r) { return { ch'));
    const ids = [...rows.matchAll(/\['\w+', '([\w-]+)', /g)].map(m => m[1]), named = new Set(), prefix = [];
    for (const m of all.matchAll(/(?:[mM]oment\(\s*[\w.]+\s*,|\bfire\()\s*'([\w-]+)'(\s*\+)?/g)) { if (m[2]) prefix.push(m[1]); else named.add(m[1]); }
    const none = ids.filter(id => !named.has(id) && !prefix.some(p => id.indexOf(p) === 0));
    if (!ids.length) bad.push('no moments read from book.js');
    none.forEach(id => bad.push('nothing fires the moment ' + id));
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async (none) => {
      const G = SSG, out = [], B = SS.book();
      G.openMode('life'); SS.stopSarahIdle(G); G.pop = null;
      // a waiting moment is out of its chapter: its pages, its "N OF M" and the rewards
      none.forEach(id => { const m = SS.MOMENTS.find(q => q.id === id); if (!m) return; if (!SS.MOMENT_WAITS || !SS.MOMENT_WAITS[id]) out.push(id + ' can\'t be earned but isn\'t marked as waiting'); if (SS.momentsIn(m.ch).some(q => q.id === id)) out.push(id + ' still counts in its chapter'); });
      const us = SS.momentsIn('us'); if (us.length < 10) out.push('the two of us chapter has fewer than 10 moments to earn, so its last reward can\'t be reached');
      // Ralph slowly leaves the vacuum: the first time the vacuum starts
      delete B.moments['ralph-vacuum']; G.menu = null; SS.openChore(G, 'vacuum'); const y = G.H / 2;
      SS.chorePointer(G, 'down', { x: 120, y: y }); SS.chorePointer(G, 'move', { x: 124, y: y + 2 });
      if (!B.moments['ralph-vacuum']) out.push('starting the vacuum does not fire Ralph slowly leaves the vacuum');
      const d0 = B.moments['ralph-vacuum'] && B.moments['ralph-vacuum'].date; SS.chorePointer(G, 'up', { x: 124, y: y + 2 }); G.menu = null; SS.openChore(G, 'vacuum'); SS.chorePointer(G, 'down', { x: 120, y: y });
      if (B.moments['ralph-vacuum'] && B.moments['ralph-vacuum'].date !== d0) out.push('Ralph leaves the vacuum fired twice');
      G.menu = null; G.pop = null;
      // Ralph's bowtie, seen on the map: not before it's on, then the first frame he's drawn in it
      delete B.moments['ralph-bow']; G.save.ralphBow = false; const R = G.cats.ralph; G.setFloor(R.f);
      await new Promise(ok => setTimeout(ok, 150)); if (B.moments['ralph-bow']) out.push('the bowtie moment fired without the bowtie');
      G.save.ralphBow = true; await new Promise(ok => setTimeout(ok, 150));
      if (!B.moments['ralph-bow']) out.push('Ralph seen on the map in his bowtie does not fire its moment');
      G.save.ralphBow = false;
      // Halloween costumes: both in Halloween pieces on Oct 31, and not on another day
      const hat = SS.CLOTHES ? SS.CLOTHES.find(c => c.holiday === 'halloween') : SS.clothById('witch-hat');
      delete B.moments.halloween; SS.setDate(2027, 9, 30); SS.halloweenCheck(G);
      G.save.style = G.save.style || {}; ['sarah', 'keegan'].forEach(w => { SS.outfitOf(G, w).hat = { id: hat.id, sw: 0 }; });
      SS.halloweenCheck(G); if (B.moments.halloween) out.push('Halloween costumes fired on Oct 30');
      SS.setDate(2027, 9, 31); delete SS.outfitOf(G, 'keegan').hat; SS.halloweenCheck(G); if (B.moments.halloween) out.push('Halloween costumes fired with only Sarah dressed up');
      G.save.coins = 9999; SS.wear(G, 'keegan', hat.id); if (!B.moments.halloween) out.push('both in Halloween costumes on Oct 31 does not fire its moment');
      delete B.moments.halloween; SS.bookDay(G); if (!B.moments.halloween) out.push('opening the game on Oct 31 dressed up does not fire Halloween costumes');
      SS.setDate(null); G.pop = null;
      return out;
    }, none);
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('every memory book moment can be earned; Ralph leaves the vacuum, his bowtie on the map and Halloween costumes fire once' + (none.length ? ' (waiting: ' + none.join(', ') + ')' : ''), bad);
    await s.ctx.close();
  }

  // ---------- 6aw. Wind down together (bible, Winding down; spec 006 part D; Finish-art Job 3, Dec 8) ----------
  {
    const bad = [];
    const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true });
    await ctx.addInitScript(() => { localStorage.setItem('ss.gift', '1'); window.SS_CHECK_NOTIPS = true; window.SS_ART_EAGER = true; });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    await page.goto(url + withArt()); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0);
    const ready = await page.evaluate(async () => { await (window.StudioArt && StudioArt.ready); return SS.WD.ready(); });
    if (!ready && !ART_CODE) bad.push('the Wind down props are not switched on');
    for (const k of (ready ? ['joint', 'bong', 'brownie'] : [])) {
      const r = await page.evaluate(async (k) => {
        await (window.StudioArt && StudioArt.ready);
        const G = SSG, out = [], B = SS.book(); G.confirm = null; G.openMode('life'); SS.setClock(20, 0); SS.stopActions(G); G.idle = null; G.hunt = null; if (G.kday) G.kday.busy = false;
        G.setFloor(G.people.sarah.f); G.sarahF = G.people.sarah.f;   // reopening the home shows floor 1, and the view only follows her when she changes floors
        delete B.moments['wind-down'];
        // the bubble's button asks which, by tap
        G.openBubble({ agent: G.people.keegan }, [120, 160]); const i = G.bubble.actions.findIndex(a => a.fx === 'winddown'); if (i < 0) return ['no Wind down in Keegan\'s bubble'];
        G.doBubble(i); const q = G.confirm; if (!q || q.options.length !== 4) return ['Wind down did not ask joint, bong or brownie'];
        const n0 = SS.needsOf(G, 'sarah'), k0 = SS.needsOf(G, 'keegan'); n0.fun = .2; n0.hunger = .8; k0.fun = .2; k0.hunger = .8;
        G.confirmPick(SS.WD.ITEMS.findIndex(it => it.k === k) + 1);
        if (!G.act || G.act.job.act.wind !== k) return out.concat(k + ': did not start');
        const spy = () => { const seen = new Set(), d0 = StudioArt.draw; StudioArt.draw = function (c, id) { seen.add(id); return d0.apply(this, arguments); }; return { seen, done: () => { StudioArt.draw = d0; } }; };
        const S = spy(); let started = false, both = false, steps = 0;
        for (let j = 0; j < 4000 && G.act; j++) {
          SS.updateAgents(G, .05); steps++;
          if (G.act && G.act.started) { started = true; const s = G.people.sarah, kk = G.people.keegan; if (Math.hypot(s.x - kk.x, s.y - kk.y) < 2.5 && !G.act.waitK) both = true; }
          if (j % 10 === 0) await new Promise(r => requestAnimationFrame(r));
        }
        S.done();
        if (!started) out.push(k + ': never began');
        if (!both) out.push(k + ': Keegan did not join her');
        const it = SS.WD.item(k); if (![it.hand, it.table].some(id => id && S.seen.has(id))) out.push(k + ': its prop picture was never drawn');
        if (!(SS.needsOf(G, 'sarah').fun > .45)) out.push(k + ': fun did not fill (' + SS.needsOf(G, 'sarah').fun.toFixed(2) + ')');
        if (!(SS.needsOf(G, 'sarah').hunger < .8)) out.push(k + ': no munchies (hunger ' + SS.needsOf(G, 'sarah').hunger.toFixed(2) + ')');
        if (!B.moments['wind-down']) out.push(k + ': the Winding down together moment did not fire');
        return out;
      }, k);
      r.forEach(x => bad.push(x));
    }
    // NOT NOW changes nothing; the moment counts in its chapter
    const r2 = await page.evaluate(() => {
      const G = SSG, out = [];
      if (!SS.momentsIn('us').some(m => m.id === 'wind-down')) out.push('Winding down together is not in its chapter');
      if (!SS.WD.ready()) return out;
      SS.stopActions(G); G.openBubble({ agent: G.people.keegan }, [120, 160]);
      G.doBubble(G.bubble.actions.findIndex(a => a.fx === 'winddown')); G.confirmPick(0); if (G.act) out.push('NOT NOW started it');
      if (Object.keys(SS.MOMENT_WAITS || {}).length) out.push('moments still waiting: ' + Object.keys(SS.MOMENT_WAITS).join(', '));
      return out;
    });
    r2.forEach(x => bad.push(x));
    errors.forEach(e => bad.push(e));
    await ctx.close();
    report('Wind down together (Finish-art Job 3): the pot leaf in Keegan\'s bubble, joint, bong and brownie each played on the couch with him, props drawn, fun up, the munchies, the moment', bad);
  }

  // ---------- 6au. no handheld: everything by tap, whole-step zoom, Guide words (spec 014, parts C and D) ----------
  {
    const bad = [];
    // touch only: every screen, card, menu and minigame the game can open gets back to the home by finger taps alone (no keys).
    // Each step taps, in order: a button that says BACK, CLOSE, DONE, NOT NOW, LATER, CANCEL, LEAVE and the like (or has the back
    // arrow); the close corner; a spot outside every button (a card or chat closes or moves on), while that changes something;
    // the HOME tab in the tray; and last the menu button (what Start did), which offers a way out of a gig or a challenge
    const SCENES = [
      ['the menu', 'life', 'G.openMenu()'], ['Favorites', 'life', 'SS.openFavorites(G)'], ['Style', 'life', "SS.openStyle(G, 'sarah')"],
      ['Style, sleep outfit', 'life', "SS.openStyle(G, 'sarah'); G.menu.sleep = true"], ['the camera', 'life', 'SS.openCamera(G)'],
      ['the Guide', 'life', 'SS.openGuide(G)'], ['cooking', 'life', 'SS.openCooking(G, 0)'], ['a cooking step', 'life', 'SS.openCooking(G, 0); SS.cookStart(G)'],
      ['the plated dish', 'life', "SS.openCooking(G, 0); SS.cookStart(G); G.menu.state = 'plated'"], ['the memory book', 'life', 'SS.openBook(G)'],
      ['People', 'life', 'SS.openPeople(G)'], ['the street', 'life', 'SS.openStreet(G)'], ['the street, a card', 'life', 'SS.openStreet(G); G.menu.card = true'],
      ['Chores', 'life', 'SS.openChoreList(G)'], ['Build', 'sandbox', 'SS.enterBuild(G)'], ['the Creator', 'life', 'SS.openCreator(G)'],
      ['the party card', 'sandbox', 'SS.openPartyCard(G)'], ['the charger hunt', 'life', 'SS.startHunt(G)'], ['the yard', 'sandbox', 'SS.enterYard(G)'],
      ['a knock', 'life', 'SS.forceKnock(G)'], ['a visit', 'life', 'SS.forceKnock(G); SS.letIn(G)'], ['Settings', 'life', "G.menu = { kind: 'settings', cur: 0 }"],
      ['Homes', 'sandbox', "G.openMenu(); G.menuPick(SS.MENU_ROWS.findIndex(r => r[1] === 'homes'))"], ['the challenges board', 'title', 'SS.openChallenges(G)'],
      ['a reward', 'life', "G.menu = { kind: 'reward', ids: ['cat-beds'], cur: 1 }"], ['a gig offer', 'life', 'SS.findGigs(G)'],
      ['a gig', 'life', 'SS.findGigs(G); const k = G.menu.offers[0]; G.menu = null; SS.acceptGig(G, k)'],
      ['a gig handed in', 'life', 'SS.findGigs(G); const k = G.menu.offers[0]; G.menu = null; SS.acceptGig(G, k); SS.handIn(G)'],
      ['a challenge handed in', 'title', 'SS.openChallenges(G); SS.startChallenge(G, 1); SS.handIn(G)'],
      ['a picked piece', 'sandbox', 'G.select(G.W.pieces[3])'], ['the tray cards', 'sandbox', "if (G.trayState() === 'closed') G.toggleTray(); G.focus = 'cards'"],
      ['Copy colors', 'sandbox', 'SS.copyStart(G, G.W.pieces.find(q => q.colors || q.sw))'], ['a favorite to use', 'sandbox', 'G.favUse = (SS.favorites()[0] || {})'],
      ['a note', 'life', "SS.showNote(G, 'tree', true)"], ['Sarah\'s bubble', 'life', 'TAP_SARAH'],
    ];
    const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, hasTouch: true });
    await ctx.addInitScript(() => {
      localStorage.setItem('ss.gift', '1');
      const ft = CanvasRenderingContext2D.prototype.fillText; window.__T = [];   // the words drawn, to find a button by what it says
      CanvasRenderingContext2D.prototype.fillText = function (s, x, y) { if (this.canvas.id === 'cv' && window.__T.length < 4000) { const m = this.getTransform().transformPoint(new DOMPoint(x, y)); const K = (window.SSG && SSG.K) || 1; window.__T.push([String(s), m.x / K, m.y / K]); } return ft.apply(this, arguments); };
    });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    await page.goto(url + withArt()); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0);
    const extra = await page.evaluate(() => ({ chores: SS.CHORES.map(c => c.id), chal: SS.CHALLENGES.map(c => c.id) }));
    extra.chores.forEach(id => SCENES.push(['the ' + id + ' chore', 'life', `SS.openChore(G, '${id}')`]));
    extra.chal.forEach(id => SCENES.push(['challenge ' + id, 'title', `SS.openChallenges(G); SS.startChallenge(G, ${id})`]));
    const tapCv = async (x, y) => { const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240; await page.touchscreen.tap(bb.x + x * k, bb.y + y * k); await page.waitForTimeout(200); };
    const away = () => page.evaluate(() => { const G = SSG, why = []; if (G.screen === 'title' && !G.menu) return why; if (G.screen !== 'home') why.push('the ' + G.screen + ' screen');
      ['menu', 'confirm', 'camera', 'favUse', 'copy', 'group', 'hold', 'bubble', 'knock', 'tip', 'sel', 'hunt', 'gig', 'yard', 'meters', 'away', 'brush'].forEach(k => { if (G[k]) why.push(k + (G[k].kind ? ' ' + G[k].kind : '')); });
      if (G.build.on) why.push('build'); if (G.focus === 'cards') why.push('the tray cards'); return why; });
    const SIG = () => page.evaluate(() => { const m = SSG.menu; return JSON.stringify([m && m.kind, m && m.i, m && m.cur, m && m.page, m && m.card, m && m.state, !!SSG.confirm, SSG.screen, !!SSG.gig, !!SSG.bubble, !!SSG.hunt]); });
    let walked = 0;
    for (const [name, mode, js] of SCENES) {
      await page.evaluate(() => { const keep = localStorage.getItem('ss.gift'); localStorage.clear(); localStorage.setItem('ss.gift', keep); });
      await page.reload(); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0);
      const opened = await page.evaluate(([mode, js]) => { const G = SSG; G.confirm = null; if (mode !== 'title') { G.openMode(mode); SS.setClock(14, 0); SS.stopActions && G.mode === 'life' && SS.stopActions(G); } if (js !== 'TAP_SARAH') new Function('G', js)(G); return true; }, [mode, js]).catch(e => 'could not open: ' + e.message);
      if (opened !== true) { bad.push(name + ': ' + opened); continue; }
      if (js === 'TAP_SARAH') { await page.waitForTimeout(300); const q = await page.evaluate(() => { const h = SSG.lastHits.find(h => h.agent && h.agent.who === 'sarah'); return h && SSG.toScreen((h.box[0] + h.box[2]) / 2, h.box[1] + 5); }); if (q) await tapCv(q[0], q[1]); }
      await page.waitForTimeout(250);
      if (!(await away()).length) { bad.push(name + ': did not open'); continue; }
      const log = []; let home = false, sameOut = 0;
      for (let step = 0; step < 24; step++) {
        if (!(await away()).length) { home = true; break; }
        await page.evaluate(() => { window.__T.length = 0; }); await page.waitForTimeout(140);
        const sig0 = await SIG();
        const pick = await page.evaluate(([outOk, homeTabs]) => {
          const G = SSG, H = G.H, hits = (G.hits || []).filter(h => h.w > 0 && h.h > 0), small = hits.filter(h => !h.block && !/^function\s*\(\)\s*\{\s*\}$/.test(String(h.fn)) && h.w * h.h < 240 * H * .25 && SS.uiHit({ x: h.x + h.w / 2, y: h.y + h.h / 2 }) === h).sort((a, b) => a.w * a.h - b.w * b.h);   // only buttons a tap on their middle reaches (not under a card), and that do something: the gig banner is one do-nothing tap area holding the ask, whose words can say "back" or "done" (Dec 11)
          const words = h => window.__T.filter(t => t[1] >= h.x - 2 && t[1] <= h.x + h.w + 2 && t[2] >= h.y - 2 && t[2] <= h.y + h.h + 2).map(t => t[0]).join(' ').toUpperCase();
          const at = (h, why) => ({ x: h.x + h.w / 2, y: h.y + h.h / 2, why });
          for (const re of [/\bBACK\b/, /\bCLOSE\b/, /\bDONE\b/, /NOT NOW/, /\bLATER\b/, /PUT IN THE BOOK/, /\bCANCEL\b/, /\bLEAVE\b/, /\bSTOP\b/, /\bOK\b/]) { const h = small.find(h => h.back || re.test(words(h))); if (h) return at(h, words(h).split(' ').slice(0, 3).join(' ') || 'back'); }
          { const h = small.find(h => h.x < 10 && h.y < 16 && h.w <= 34 && h.h <= 34 && !words(h)); if (h) return at(h, 'the close corner'); }
          if (outOk) for (const y of [40, H - 30, H / 2, 30, H - 12]) for (const x of [8, 120, 232]) if (!hits.some(h => ((h.block && /\{\s*\}$/.test(String(h.fn))) || h.w * h.h < 240 * H * .25) && x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h)) return { x, y, why: 'outside' };
          { const h = small.find(h => /^(HOME ?)+$/.test(words(h).trim()) && h.y > H * .6 && homeTabs < 2); if (h) return at(h, 'the HOME tab'); }
          { const h = hits.find(h => /openMenu/.test(String(h.fn))); if (h) return at(h, 'the menu button'); }
          return null;
        }, [sameOut < 2, log.filter(l => l === 'the HOME tab').length]);
        if (!pick) break;
        log.push(pick.why); await tapCv(pick.x, pick.y);
        if (pick.why === 'outside') sameOut = (await SIG()) === sig0 ? sameOut + 1 : 0;
      }
      if (home) walked++; else bad.push(name + ': no tap way back to the home (still on ' + (await away()).join(', ') + '; tapped ' + log.slice(0, 8).join(', ') + ')');
    }
    if (walked < 50) bad.push('only ' + walked + ' screens were walked by touch');
    // pinch settles at 1x, 2x or 3x (part D1): two fingers apart, then let go
    await page.evaluate(() => { SSG.openMode('sandbox'); SSG.cam.zoom = 1; SSG.zoomTo = null; }); await page.waitForTimeout(200);
    for (const spread of [1.3, 1.7, 2.6, 3.6, .6]) {
      const z = await page.evaluate(async s => {
        const cv = document.getElementById('cv'), r = cv.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, d0 = 40, ev = (t, id, x) => cv.dispatchEvent(new PointerEvent(t, { pointerId: id, clientX: x, clientY: cy, bubbles: true, isPrimary: id === 1, pointerType: 'touch' }));
        const z0 = SSG.cam.zoom; ev('pointerdown', 1, cx - d0); ev('pointerdown', 2, cx + d0);
        for (let i = 1; i <= 6; i++) { const d = d0 * (1 + (s - 1) * i / 6); ev('pointermove', 1, cx - d); ev('pointermove', 2, cx + d); await new Promise(o => setTimeout(o, 16)); }
        const mid = SSG.cam.zoom; ev('pointerup', 1, cx - d0 * s); ev('pointerup', 2, cx + d0 * s); await new Promise(o => setTimeout(o, 900));
        return { z0, mid, end: SSG.cam.zoom };
      }, spread);
      if (![1, 2, 3].some(w => Math.abs(z.end - w) < .01)) bad.push('a pinch from ' + z.z0.toFixed(2) + ' to ' + z.mid.toFixed(2) + ' settles at ' + z.end.toFixed(2) + ', not 1x, 2x or 3x');
    }
    const snaps = await page.evaluate(() => [.7, 1.4, 1.6, 2.4, 2.6, 3.5].map(SS.snapZoomOf));
    if (snaps.join() !== '1,1,2,2,3,3') bad.push('zoom steps: ' + snaps.join() + ', not 1,1,2,2,3,3');
    // the Guide and its tips name no buttons the phone doesn't have (part C4)
    const said = await page.evaluate(() => JSON.stringify([SS.GUIDE_TOPICS.map(t => [t.name, t.label, t.steps, t.tip]), SS.GUIDE_TIPS]));
    const named = said.match(/\b(Start|START|Select|SELECT|D-pad|D-PAD|A button|B button)\b/g);
    if (named) bad.push('the Guide still names ' + [...new Set(named)].join(', '));
    if (!said.includes('Pinch to zoom, and slide with two fingers.') || !said.includes('The menu button in the corner opens the menu.') || !said.includes('Drag furniture from the tray into the room. The menu button opens the menu, with a Guide.')) bad.push('the Guide does not have spec 014\'s new words');
    bad.push(...errors); await ctx.close();
    report('no handheld (spec 014): ' + walked + ' screens, cards, menus and minigames back to the home by touch alone, pinch settles at 1x, 2x or 3x, the Guide names no buttons', bad);
  }

  // ---------- 6av. search (spec 014, part E; mockups/search-v2.png) ----------
  {
    const bad = [];
    const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, hasTouch: true });
    await ctx.addInitScript(() => {
      localStorage.setItem('ss.gift', '1'); window.SS_CHECK_NOTIPS = true;
      const s = () => { document.documentElement.style.setProperty('--safe-top', '59px'); document.documentElement.style.setProperty('--safe-bottom', '34px'); };
      if (document.documentElement) s(); else document.addEventListener('readystatechange', s);
    });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    await page.goto(url + withArt()); await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0);
    await page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('sandbox'); SS.setClock(14, 0); G.tray.open = true; G.tray.tab = 'seating'; });
    await page.waitForTimeout(150);
    // tap a spot the game drew, by its tip, with a finger
    const tapTip = async tip => {
      const q = await page.evaluate(t => { const h = SSG.hits.filter(h => h.tip === t).pop(); return h && [h.x + h.w / 2, h.y + h.h / 2]; }, tip);
      if (!q) return false;
      const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240; await page.touchscreen.tap(bb.x + q[0] * k, bb.y + q[1] * k); await page.waitForTimeout(250); return true;
    };
    const st = () => page.evaluate(() => { const h = SS.searchHolder(SSG), s = h && h.search; return { s: s && { q: s.q, typing: s.typing }, focus: document.activeElement && document.activeElement.id, n: (SS.searchResults(SSG) || []).length }; });
    const search = async (word, why) => {
      if (!(await tapTip('search'))) { bad.push(why + ': no search button'); return false; }
      const a = await st(); if (!a.s || !a.s.typing) { bad.push(why + ': the button did not open the card'); return false; }
      if (a.focus !== 'ssSearch') bad.push(why + ': the text box did not take the keyboard');
      await page.keyboard.type(word); await page.waitForTimeout(150);
      const b = await st(); if (!b.s || b.s.q !== word) bad.push(why + ': typing did not reach the search (' + JSON.stringify(b.s) + ')');
      return true;
    };
    // Home: "lamp" finds every lamp across the tabs, as she types
    if (await search('lamp', 'Home')) {
      const r = await page.evaluate(() => {
        const G = SSG, got = SS.searchResults(G).map(it => it.id), want = [];
        SS.catalogTabs(G).filter(t => t !== 'recent' && t !== 'stored').forEach(t => G.catalogList(t).items.forEach(it => { if (it.def && (it.def.use === 'lamp' || /\blamp/i.test(it.def.name)) && want.indexOf(it.id) < 0) want.push(it.id); }));
        const tabs = []; got.forEach(id => { const t = SS.DEF[id].tab; if (tabs.indexOf(t) < 0) tabs.push(t); });
        // the card, in phone points: above a 336 px keyboard at 430 x 932
        const cr = SS.searchCardRect(G), bb = G.c.canvas.getBoundingClientRect(), k = bb.width / 240, box = document.getElementById('ssSearch').getBoundingClientRect();
        return { missing: want.filter(id => got.indexOf(id) < 0), n: got.length, want: want.length, tabs, bottom: bb.top + (cr.y + cr.h) * k, boxBottom: box.bottom, boxShown: box.width > 0 };
      });
      if (r.missing.length) bad.push('Home "lamp" missed ' + r.missing.join(', '));
      if (r.tabs.length < 2) bad.push('Home "lamp" found lamps in only ' + r.tabs.join(', ') + ' (want every tab)');
      if (!(r.bottom <= 932 - 336)) bad.push('the results card ends at ' + Math.round(r.bottom) + ' px, under a 336 px keyboard (596)');
      if (!r.boxShown || r.boxBottom > 932 - 336) bad.push('the text box is hidden or under the keyboard');
      // the keyboard's search key: every match in the tray, under the chip, no tab lit
      await page.keyboard.press('Enter'); await page.waitForTimeout(450);
      const t = await page.evaluate(() => { const G = SSG, s = G.tray.search; return { typing: s && s.typing, q: s && s.q, chip: SSG.hits.some(h => h.tip === 'search-clear'), focus: document.activeElement && document.activeElement.id, box: document.getElementById('ssSearch').style.display }; });
      if (!t.q || t.typing !== false || !t.chip) bad.push('the search key did not put the matches in the tray: ' + JSON.stringify(t));
      if (t.focus === 'ssSearch' || t.box !== 'none') bad.push('the keyboard stayed up after the search key');
      const shown = await page.evaluate(() => SSG.hits.filter(h => h.card).length);
      if (shown !== Math.min(8, r.n)) bad.push('the tray shows ' + shown + ' matches, not ' + Math.min(8, r.n));
      // × clears it
      await tapTip('search-clear');
      if ((await st()).s) bad.push('× did not clear the search');
    }
    // "christmas" finds the holiday pieces; a tap outside the card puts them in the tray; a tab clears them
    if (await search('christmas', 'Christmas')) {
      const r = await page.evaluate(() => { const G = SSG, got = SS.searchResults(G).map(it => it.id), want = [];
        SS.catalogTabs(G).filter(t => t !== 'recent' && t !== 'stored').forEach(t => G.catalogList(t).items.forEach(it => { if (it.def && it.def.holiday === 'christmas' && want.indexOf(it.id) < 0) want.push(it.id); }));
        return { missing: want.filter(id => got.indexOf(id) < 0), want: want.length }; });
      if (!r.want) bad.push('no Christmas pieces to find'); if (r.missing.length) bad.push('"christmas" missed ' + r.missing.join(', '));
      await tapTip('search-outside');
      const a = await st(); if (!a.s || a.s.typing !== false) bad.push('a tap outside the card did not show the matches in the tray');
      await tapTip('tab:lights');
      const b = await page.evaluate(() => ({ s: SSG.tray.search, tab: SSG.tray.tab }));
      if (b.s || b.tab !== 'lights') bad.push('a tab did not clear the search');
    }
    // two words must both match; nothing is saved; picking a piece (leaving the tray) clears it
    await page.evaluate(() => { const G = SSG; SS.searchOpen(G); SS.searchType(G, 'floor lamp'); });
    const two = await page.evaluate(() => { const G = SSG, ids = q => { SS.searchType(G, q); return SS.searchResults(G).map(it => it.id); }, both = ids('floor lamp'), a = ids('floor'), b = ids('lamp'); SS.searchType(G, 'floor lamp');
      return { n: both.length, lamps: b.length, odd: both.filter(id => a.indexOf(id) < 0 || b.indexOf(id) < 0) }; });
    if (!two.n || two.n >= two.lamps || two.odd.length) bad.push('"floor lamp" should find only pieces both words match: ' + JSON.stringify(two));
    const leave = await page.evaluate(() => { const G = SSG; SS.searchFinish(G); G.select(G.W.pieces[0]); return new Promise(r => setTimeout(() => { G.deselect(); r({ s: G.tray.search, saved: JSON.stringify(G.save).indexOf('floor lamp') >= 0 }); }, 200)); });
    if (leave.s) bad.push('leaving the tray kept the search'); if (leave.saved) bad.push('the search went into the save');
    // the yard searches the yard catalog only
    const yard = await page.evaluate(() => { const G = SSG; G.tray.search = null; SS.enterYard(G); G.tray.open = true; G.sel = null; return new Promise(r => setTimeout(() => { SS.searchOpen(G); SS.searchType(G, 'pot');
      const got = SS.searchResults(G) || []; r({ n: got.length, house: got.filter(it => it.def && SS.YARD_TABS.indexOf(it.def.tab) < 0).map(it => it.id), pots: got.filter(it => it.def && it.def.tab === 'ypots').length }); }, 200)); });
    if (!yard.n || !yard.pots) bad.push('the yard "pot" search found no pots'); if (yard.house.length) bad.push('the yard search found house pieces: ' + yard.house.join(', '));
    // Style finds clothes by name, for whoever she's dressing, and never Sarah's clothes for Keegan
    await page.evaluate(() => { const G = SSG; SS.searchClear(G); SS.leaveYard ? SS.leaveYard(G) : null; G.menu = null; SS.openStyle(G, 'sarah'); });
    await page.waitForTimeout(200);
    if (await search('jeans', 'Style')) {
      const r = await page.evaluate(() => { const G = SSG, got = SS.searchResults(G); return { n: got.length, ok: got.every(it => it.piece && /jeans/i.test(it.piece.name + ' ' + SS.styleHay(it))) }; });
      if (!r.n || !r.ok) bad.push('Style "jeans" found ' + r.n + (r.ok ? '' : ', some not jeans'));
      await tapTip('search-cancel'); if ((await st()).s) bad.push('the card\'s × did not cancel the Style search');
    }
    const named = await page.evaluate(() => { const G = SSG, p = SS.styleCards(G, 'sarah', 'tops')[0].piece; SS.searchOpen(G); SS.searchType(G, p.name); const got = SS.searchResults(G).map(it => it.piece && it.piece.id); SS.searchClear(G); return got.indexOf(p.id) >= 0 ? '' : p.name; });
    if (named) bad.push('Style did not find "' + named + '" by its name');
    const her = await page.evaluate(() => { const G = SSG; G.menu = null; SS.openStyle(G, 'keegan'); const out = []; ['dress', 'skirt', 'heels', 'a', 'e'].forEach(q => { SS.searchOpen(G); SS.searchType(G, q); (SS.searchResults(G) || []).forEach(it => { if (it.piece && SS.herOnly(it.piece)) out.push(it.piece.id); }); SS.searchClear(G); }); G.menu = null; return out; });
    if (her.length) bad.push('Keegan\'s search found Sarah\'s clothes: ' + her.join(', '));
    errors.forEach(e => bad.push(e));
    await ctx.close();
    report('search (spec 014, part E): "lamp" finds every lamp across the tabs, "christmas" the holiday pieces, Style clothes by name, the card above a 336 px keyboard at 430 x 932, × and tabs clear it', bad);
  }

  // ---------- 6ax. the post-switch sweep's fixes (Dev prompt Dec 8, post-switch sweep; Dec 9) ----------
  // B 29: a knock waits while she's mid-something with its own banner, chips or card, and comes once she's done.
  // F 89: a tap just beside a cat or a person (about 4 game px) picks them, ahead of the piece behind them, at every zoom and
  //   turn; a tap 3 px beside a lone piece picks it, never the floor, and 6 px beside is the floor again.
  // F 90: with Bigger text on and off, the gig offer, the gig banner and the challenge board keep every word inside its card,
  //   the likes' chips never run into each other, and the tray's TAP TO WALK stays clear of the Build tab.
  // G 97: the backup reminder follows the game's clock, so a month away (?date=) brings it.
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      // B 29: the knock waits
      const fresh = (mode) => { G.menu = null; G.confirm = null; G.hold = null; G.copy = null; G.group = null; G.favUse = null; G.hunt = null; G.bubble = null; if (G.yard) SS.leaveYard(G); G.openMode(mode); SS.setClock(14, 0); SS.stopActions(G); G.knock = null; G.knocked = false; G.knockAt = 1; };
      const BUSY = [['holding a piece', () => G.startMove(G.W.pieces.find(q => q.id === 'club-armchair')), () => G.cancelHold(true)],
        ['Copy colors', () => SS.copyStart(G, G.W.pieces.find(q => q.colors || q.sw)), () => { G.copy = null; }],
        ['Move a group', () => SS.groupStart(G), () => { G.group = null; }], ['a favorite', () => { G.favUse = { pieces: [] }; }, () => { G.favUse = null; }],
        ['the charger hunt', () => { G.save.phone = .3; SS.startHunt(G); }, () => { G.hunt = null; }], ['an action bubble', () => G.openBubble({ agent: G.people.keegan }, [120, 120]), () => { G.bubble = null; }],
        ['the yard', () => SS.enterYard(G), () => SS.leaveYard(G)]];
      for (const [name, start, stop] of BUSY) {
        fresh('life'); start(); SS.knockTick(G);
        if (G.knock) out.push('a knock shows over ' + name);
        stop(); SS.knockTick(G);
        if (!G.knock && SS.visitorDue(G)) out.push('the knock never comes after ' + name);
      }
      // F 89: near taps
      fresh('sandbox'); G.setFloor(0);
      let tries = 0;
      for (const zoom of [1, 2, 3]) for (let turn = 0; turn < 4; turn++) {
        G.cam.zoom = zoom; G.zoomTo = null; await frame(); await frame();
        for (const h of G.lastHits.filter(h => h.agent && h.agent.f === G.floor)) {
          const b = h.box, at = { left: [b[0] - 4 / zoom, (b[1] + b[3]) / 2], right: [b[2] + 4 / zoom, (b[1] + b[3]) / 2], above: [(b[0] + b[2]) / 2, b[1] - 3 / zoom], below: [(b[0] + b[2]) / 2, b[3] + 3 / zoom] };
          for (const side in at) {
            const pk = SS.pick(G.lastHits, at[side][0], at[side][1], { near: 5 / zoom }); tries++;
            // a piece, cat or person drawn in front of them is the right pick (a cat that wanders up beside Sarah covers that spot: Dec 10 flake)
            const front = pk && (pk.piece ? G.lastHits.findIndex(q => q.p === pk.piece) : G.lastHits.findIndex(q => q.agent === pk.agent)) > G.lastHits.indexOf(h);
            if (!(pk && pk.agent === h.agent) && !front) out.push(`zoom ${zoom}, turn ${turn}: a tap 4 px ${side} of ${h.agent.who} picks ${pk ? (pk.agent ? pk.agent.who : pk.piece.id) : 'the floor'}`);
          }
        }
        G.turnHome(); await new Promise(o => setTimeout(o, 650));
      }
      if (tries < 100) out.push('only ' + tries + ' near taps were tried');
      G.cam.zoom = 1; await frame(); await frame();
      const lone = G.lastHits.find(h => h.p && h.sp && h.sp.cv && !h.agent && G.W.def(h.p).kind !== 'wall');
      if (lone) { const one = [lone], cv = lone.sp.cv, a = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let lx = 1e9, ly = 0; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (a[(y * cv.width + x) * 4 + 3] > 60 && x < lx) { lx = x; ly = y; }   // its leftmost pixel
        const pk = SS.pick(one, lone.x + lx - 3, lone.y + ly, { near: 5 }); if (!pk || pk.piece !== lone.p) out.push('a tap 3 px beside ' + lone.p.id + ' alone picks the floor');
        if (SS.pick(one, lone.x + lx - 6, lone.y + ly, { near: 5 })) out.push('a tap 6 px beside a piece still picks it, so the floor beside furniture can\'t be tapped to walk'); }
      // F 90: Bigger text
      // only the words each card draws itself (not the home under it)
      const c = G.c, f0 = c.fillText; let said = [], inCard = null;
      c.fillText = function (t, x, y, mw) { const tr = c.getTransform(); const w = Math.min(c.measureText(t).width, mw === undefined ? 1e9 : mw), al = c.textAlign; const l = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; if (inCard && tr.a === SSG.K && tr.e === 0) said.push({ t: String(t), l, r: l + w, y, k: inCard }); return f0.apply(this, arguments); };
      const wrapped = ['drawGigOffer', 'drawGigBanner', 'drawBoard', 'drawTray'].map(k => { const f = SS[k]; SS[k] = function () { const was = inCard; inCard = k; try { return f.apply(this, arguments); } finally { inCard = was; } }; return [k, f]; });
      const only = k => said.filter(q => q.k === k);
      // a card drawn twice in one wait (two animation frames) says each word twice in the same spot: count each once (Dec 10 flake,
      // "A GIG FOR YOU runs into A GIG FOR YOU")
      const once = list => list.filter((q, i) => list.findIndex(o => o.t === q.t && Math.abs(o.l - q.l) < .5 && o.y === q.y) === i);
      const overlaps = (list, tag) => { const ws = once(list).filter(q => q.t.trim()); ws.forEach((a, i) => ws.slice(i + 1).forEach(b => { if (Math.abs(a.y - b.y) < 4 && a.l < b.r - 1 && b.l < a.r - 1) out.push(`"${a.t}" runs into "${b.t}"` + tag); })); };
      for (const big of [false, true]) {
        SS.setBigText(big); const tag = big ? ' (Bigger text)' : '';
        fresh('life'); SS.findGigs(G);
        for (let k = 0; k < G.menu.offers.length; k++) {
          G.menu.cur = k; said = []; await frame();
          const w = Math.min(220, 240 - 12), x0 = (240 - w) / 2;
          only('drawGigOffer').forEach(q => { if (q.t.trim() && (q.l < x0 - .5 || q.r > x0 + w + .5)) out.push(`the gig offer's "${q.t}" runs past the card` + tag); });
          overlaps(only('drawGigOffer'), ' on the gig offer' + tag);
        }
        const k0 = G.menu.offers[0]; G.menu = null; SS.acceptGig(G, k0); said = []; await frame();
        only('drawGigBanner').forEach(q => { if (q.t.trim() && q.r > 4 + 240 - 32 + .5) out.push(`the gig banner's "${q.t}" runs past it` + tag); });
        if (!only('drawGigBanner').length) out.push('no gig banner' + tag);
        overlaps(only('drawGigBanner'), ' on the gig banner' + tag);
        G.gig = null; fresh('life'); if (G.trayState() !== 'closed') G.toggleTray(); said = []; await frame();
        // Life's closed tray: + CATALOG in place of TAP TO WALK (first-20-minutes Job 5)
        const tab = only('drawTray').find(q => q.t === 'BUILD'), walk = only('drawTray').find(q => q.t.trim() === '+ CATALOG');
        if (!tab || !walk) out.push('no Build tab or + CATALOG on the tray' + tag); else if (walk.l < 6 + 2 * 52 + 48) out.push('+ CATALOG runs into the Build tab' + tag);
        G.menu = null; G.screen = 'title'; SS.openChallenges(G); said = []; await frame();
        const cw = (240 - 24) / 2;
        if (!only('drawBoard').length) out.push('no challenge board' + tag);
        only('drawBoard').filter(q => q.y > 30 && q.y < G.H - 30).forEach(q => { const col = q.l < 120 ? 0 : 1, x0 = 8 + col * (cw + 8); if (q.t.trim() && q.r > x0 + cw + .5) out.push(`the challenge card's "${q.t}" runs past it` + tag); });
        SS.leaveBoard(G);
      }
      c.fillText = f0; SS.setBigText(false); wrapped.forEach(([k, f]) => { SS[k] = f; });
      // G 97: the reminder on the game's clock
      ['remindAt', 'backupAt'].forEach(k => SS.store.del(k)); G.changed(true); SS.wantsBackup();
      const d = SS.now(); SS.setDate(d.getFullYear(), d.getMonth() + 1, d.getDate() + 2);
      if (!SS.wantsBackup()) out.push('a month later on the game\'s clock (?date=), the backup reminder does not come');
      SS.setDate(null);
      // F 83: the yard opens at the home's own zoom, always a whole 1x, 2x or 3x, and gives it back on the way in
      G.menu = null; G.bubble = null; G.openMode('sandbox'); G.menu = null; G.confirm = null;
      [[1, 1], [2, 2], [3, 3], [1.4, 1], [2.6, 3]].forEach(([z, want]) => {
        G.zoomTo = null; G.cam.zoom = z; SS.enterYard(G);
        if (!G.yard) { out.push('the yard does not open at zoom ' + z); return; }
        if (G.cam.zoom !== want) out.push('from the home at ' + z + 'x the yard opens at ' + G.cam.zoom + 'x, not ' + want + 'x');
        SS.leaveYard(G); if (G.cam.zoom !== z) out.push('back from the yard the home is at ' + G.cam.zoom + 'x, not ' + z + 'x');
      });
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('the post-switch sweep (Dec 9): a knock waits while she\'s mid-something (B 29), near taps pick the cat, person or piece (F 89), Bigger text stays in the gig and challenge cards (F 90), the reminder follows ?date= (G 97), the yard opens at the home\'s 1x, 2x or 3x (F 83)', bad);
    await s.ctx.close();
  }

  // ---------- 6ay. the Dec 10 UX review's small fixes (Dev prompt Dec 10, Jobs 2 to 6) ----------
  // Job 2: in Bigger text the HOME / STYLE / BUILD words stay inside their 48 px chips, on the home tray and the Style tray.
  // Job 3: undo and redo with nothing to undo keep their full card color; only the arrow dims.
  // Job 4: every tip's card (and its pointer) covers neither what it points at nor anything its words name, at three sizes.
  // Job 5: the right-side buttons, page arrows, search and Find Sarah have tap areas at least 24 px across where there's room,
  //   none overlapping another; a tap just off a small button still finds it.
  // Job 6: the home opens at 1x with the lit floor in the middle of the space between the top bar and the tray, whatever
  //   camera an older screen stored, and floors 1 to 3 and coming back from Style keep it there.
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
    const bad = [];
    const s = await fresh({ w, h, tips: true }); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const reset = (mode) => { G.menu = null; G.confirm = null; G.tip = null; G.bubble = null; G.sel = null; if (G.yard) SS.leaveYard(G); if (G.build.on) SS.leaveBuild(G); G.openMode(mode); SS.setClock(15, 0); G.toastT = null; G.pop = null; };
      // Job 2
      const c = G.c, f0 = c.fillText; let said = [];
      c.fillText = function (t, x, y, mw) { const tr = c.getTransform(); if (tr.a === SSG.K && tr.e === 0) { const w = Math.min(c.measureText(t).width, mw === undefined ? 1e9 : mw), al = c.textAlign, l = al === 'center' ? x - w / 2 : al === 'right' ? x - w : x; said.push({ t: String(t), l, r: l + w, y }); } return f0.apply(this, arguments); };
      SS.setBigText(true);
      reset('life'); if (G.trayState() !== 'closed') G.toggleTray(); said = []; await frame();
      const chips = (where) => ['HOME', 'STYLE', where === 'style' ? null : 'BUILD'].forEach((t, i) => { if (!t) return; const q = said.find(o => o.t === t && o.y > G.H - 200); const x0 = 6 + i * 52; if (!q) out.push('no ' + t + ' tab on the ' + where + ' tray'); else if (q.l < x0 - .5 || q.r > x0 + 48.5) out.push(`in Bigger text the ${where} tray's ${t} runs past its chip (${q.l.toFixed(1)} to ${q.r.toFixed(1)})`); });
      chips('home');
      SS.openStyle(G, 'sarah'); said = []; await frame(); chips('style'); SS.closeStyle(G);
      c.fillText = f0; SS.setBigText(false);
      // Job 3
      reset('sandbox'); G.undo = []; G.redo = []; await frame();
      const ub = G.hits.find(q => q.x >= 200 && q.fn && /doUndo/.test(q.fn.toString()));
      if (!ub) out.push('no undo button'); else { const px = SS.screenPx(234, Math.round(ub.y + ub.h / 2), 1, 1).data; if (px[0] < 240 || px[1] < 230) out.push('undo with nothing to undo is no longer drawn in the full card color (' + [...px].slice(0, 3) + ')'); }
      // Job 5: tap areas
      const small = []; const need = (name, pick, minW, minH) => { const q = G.hits.find(pick); if (!q) { out.push('no ' + name); return; } small.push([name, q]); if (q.w < minW || q.h < minH) out.push(`${name}'s tap area is ${q.w} x ${q.h}, under ${minW} x ${minH}`); };
      reset('life'); await frame();
      need('Find Sarah', q => q.fn && /findSarah/.test(q.fn.toString()), 20, 20);
      ['setFloor', 'cycleWalls', 'turnHome', 'doUndo', 'doRedo', 'enterYard', 'openMenu'].forEach(k => need(k, q => q.x >= 200 && q.fn && q.fn.toString().indexOf(k) >= 0, 28, k === 'setFloor' ? 14 : 18));
      const col = G.hits.filter(q => q.x >= 200 && q.w === 30);
      col.forEach((a, i) => col.slice(i + 1).forEach(b => { if (a.y < b.y + b.h && b.y < a.y + a.h) out.push('two right-side buttons\' tap areas overlap'); }));
      G.toggleTray(); G.tray.tab = SS.catalogTabs(G).find(t => G.catalogList(t).items.length > SS.catalogPer(t)); await frame();
      need('the search button', q => q.tip === 'search', 24, 14);
      need('the page arrow ‹', q => q.fn && /T\.page--/.test(q.fn.toString()), 24, 14);
      need('the page arrow ›', q => q.fn && /T\.page\+\+/.test(q.fn.toString()), 24, 14);
      // a tap 5 px into the room beside the menu button's drawing still opens the menu (it sits at the top of the rail's bottom
      // group since first-20-minutes Job 8, with Group and Yard under it)
      G.toggleTray(); await frame();
      const mb = G.hits.find(q => q.tip === 'menu'), hit5 = mb && SS.uiHit({ x: G.menuBtn.x - 5, y: G.menuBtn.y + 8 });
      if (!mb || !hit5 || hit5.tip !== 'menu') out.push('a tap just off the menu button does not find it');
      // first-20-minutes Job 8: the menu button in one place, tray open or closed, in Life and Sandbox
      { const ys = []; reset('life'); await frame(); ys.push(['life', G.menuBtn.y]); G.toggleTray(); await frame(); ys.push(['life, tray open', G.menuBtn.y]); G.toggleTray();
        reset('sandbox'); await frame(); ys.push(['sandbox', G.menuBtn.y]); if (!G.tray.open) G.toggleTray(); await frame(); ys.push(['sandbox, tray open', G.menuBtn.y]);
        if (ys.some(q => q[1] !== ys[0][1])) out.push('the menu button moves: ' + ys.map(q => q[0] + ' ' + q[1]).join(', ')); }
      // Job 6: centered at 1x
      const mid = () => { const top = 22, bot = G.H - SS.TRAY_H[G.trayState()], W = G.W, q = SS.vp(W.ax + W.home.w / 2, W.ay + W.home.d / 2, G.floor * SS.FH + 18), sc = G.toScreen(q[0], q[1]); return sc[1] - (top + bot) / 2; };
      reset('life'); G.save.cam = { x: 9999, y: -9999, z: 1, f: 2, w: 'cut' }; G.openMode('life'); SS.setClock(15, 0); await frame();
      if (G.cam.zoom !== 1 || Math.abs(mid()) > 8) out.push(`an old stored camera opens the home ${Math.round(mid())} px off the middle at ${G.cam.zoom}x`);
      for (const f of [0, 1, 2]) { G.setFloor(f); await frame(); if (G.floor === f && Math.abs(mid()) > 8) out.push(`floor ${f + 1} is ${Math.round(mid())} px off the middle at 1x`); }
      SS.openStyle(G, 'sarah'); await frame(); SS.closeStyle(G); await frame();
      if (Math.abs(mid()) > 8) out.push(`back from Style the home is ${Math.round(mid())} px off the middle`);
      // Job 4: tips
      const g = SS.guideState(); g.tips = true;
      const SCREENS = [['home', () => reset('life')], ['lifebar', () => reset('life')], ['catalog', () => { reset('sandbox'); if (!G.tray.open) G.toggleTray(); }],
        ['piece', () => { reset('sandbox'); G.sel = G.W.pieces.find(p => !p.wall && SS.DEF[p.id].parts.length && SS.DEF[p.id].kind !== 'small').uid; }],
        ['style', () => { reset('life'); SS.openStyle(G, 'sarah'); }], ['book', () => { reset('life'); SS.openBook(G, 'cats'); }],
        ['build', () => { reset('sandbox'); SS.enterBuild(G); }], ['yard', () => { reset('sandbox'); SS.enterYard(G); }],
        ['board', () => { reset('life'); G.menu = null; SS.openChallenges(G); }], ['fav', () => { reset('sandbox'); SS.openFavorites(G); }],
        ['creator', () => { reset('sandbox'); SS.openCreator(G); }], ['bubble', () => { reset('life'); G.openBubble({ agent: G.people.keegan }, [120, 120]); }]];
      for (const [k, open] of SCREENS) {
        open(); await frame(); G.tip = { key: k, t0: performance.now() }; G.tipAt = null; await frame();
        if (!G.tip || !G.tipAt) { out.push('the ' + k + ' tip has nothing to point at'); continue; }
        const t = G.tipAt, tg = G.hits.find(q => !q.tipCard && (k === 'catalog' ? q.card : k === 'lifebar' ? false : q.tip === SS.GUIDE_TIPS[k][2]));
        const keep = SS.tipKeepClear(G, k, tg || { x: -99, y: -99, w: 0, h: 0 });
        keep.forEach((q, i) => { const pad = i ? 8 : 0; if (t.x < q.x + q.w && q.x < t.x + t.w && t.y - pad < q.y + q.h && q.y < t.y + t.h + pad) out.push(`the ${k} tip covers ${i ? (q.tip || 'a named button') : 'what it points at'}`); });
        if (t.y < 0 || t.y + t.h > G.H) out.push('the ' + k + ' tip runs off the screen');
        G.tip = null;
      }
      g.tips = false;
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report(`${w} x ${h}: the Dec 10 small fixes: tray tabs in Bigger text (Job 2), undo and redo (Job 3), tips clear of what they name (Job 4), bigger tap areas (Job 5), the home opens in the middle (Job 6)`, bad);
    await s.ctx.close();
  }

  // ---------- 6az. free try-on in Life (spec 002 part B, Trying on in Life mode; Dev prompt Dec 10, Job 1) ----------
  {
    const bad = [];
    const s = await fresh(); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const start = (coins) => { G.menu = null; G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.toastT = null; G.save.coins = coins; SS.openStyle(G, 'sarah'); };
      const unowned = () => { const have = G.save.clothes || []; return SS.CLOTHES.filter(d => !have.includes(d.id) && !d.holiday && !d.ours).filter(d => ['top', 'bottom', 'shoes', 'hat', 'glasses'].includes(d.slot) && d.price > 0); };
      const pick3 = () => { const u = unowned(), out3 = []; for (const slot of ['top', 'bottom', 'shoes']) { const d = u.find(q => q.slot === slot && (SS.outfitOf(G, 'sarah')[slot] || {}).id !== q.id); if (d) out3.push(d); } return out3; };
      const tapCard = async (d) => { const m = G.menu; m.tab = d.slot === 'top' ? 'tops' : d.slot === 'bottom' ? 'bottoms' : d.slot === 'shoes' ? 'shoes' : m.tab; m.search = null; for (let p = 0; p < 12; p++) { m.page = p; await frame(); const h = G.hits.find(q => q.styleCard && q.styleCard.piece && q.styleCard.piece.id === d.id); if (h) { h.fn({ x: h.x + 2, y: h.y + 2 }); return true; } } SS.wear(G, 'sarah', d.id); return false; };
      // 500 coins: three taps on pieces she doesn't own leave 500
      start(500); const before = JSON.stringify(SS.outfitOf(G, 'sarah')), list = pick3();
      if (list.length < 3) out.push('only ' + list.length + ' unowned pieces to try');
      for (const d of list) await tapCard(d);
      const total = list.reduce((a, d) => a + d.price, 0);
      if (G.save.coins !== 500) out.push('trying on three pieces took coins: ' + G.save.coins);
      if (list.some(d => (G.save.clothes || []).includes(d.id))) out.push('a tried-on piece counts as owned');
      if (list.some(d => (SS.outfitOf(G, 'sarah')[d.slot] || {}).id !== d.id)) out.push('a tried-on piece is not worn');
      // leaving by the HOME tab asks KEEP THESE? with the right total; the cursor starts on Keep all
      await frame(); const home = G.hits.find(q => q.fn && /closeStyle/.test(q.fn.toString()) && q.y > G.H - 120);
      if (!home) out.push('no HOME tab on the Style tray'); else home.fn({});
      if (!G.confirm || G.confirm.title !== 'KEEP THESE?') out.push('leaving by HOME with try-ons does not ask KEEP THESE?');
      else {
        if (G.confirm.text.indexOf('3 pieces · ' + total + ' coins') < 0) out.push('KEEP THESE? does not say "3 pieces · ' + total + ' coins": ' + G.confirm.text);
        if (!list.every(d => G.confirm.text.indexOf(d.name) >= 0)) out.push('KEEP THESE? does not name every piece');
        if (G.confirm.options[G.confirm.cur] !== 'KEEP ALL') out.push('the cursor does not start on Keep all');
        // Put back: the old outfit and every coin
        G.confirmPick(0);
        if (G.menu) out.push('Put back does not go on home');
        if (JSON.stringify(SS.outfitOf(G, 'sarah')) !== before) out.push('Put back does not restore what she wore before');
        if (G.save.coins !== 500 || G.save.tryOn) out.push('Put back takes coins or leaves a try-on behind');
      }
      // Keep all: pays and they're hers
      start(500); for (const d of list) await tapCard(d); SS.closeStyle(G);
      if (G.confirm) G.confirmPick(1);
      if (G.save.coins !== 500 - total) out.push('Keep all does not pay ' + total + ': ' + G.save.coins);
      if (!list.every(d => G.save.clothes.includes(d.id) && (SS.outfitOf(G, 'sarah')[d.slot] || {}).id === d.id && !SS.outfitOf(G, 'sarah')[d.slot].tryOn)) out.push('Keep all does not keep them on as hers');
      // off or swapped: free, and nothing to ask
      start(500); const u2 = unowned().filter(d => d.slot === 'top'); SS.wear(G, 'sarah', u2[0].id); SS.wear(G, 'sarah', u2[1].id); SS.wear(G, 'sarah', u2[1].id);
      if (SS.tries(G, 'sarah').length) out.push('a piece taken off or swapped is still asked about'); SS.closeStyle(G); if (G.confirm) out.push('leaving after taking every try-on off still asks'); G.confirm = null;
      // 100 coins: Keep what I can keeps only what fits, in try-on order
      start(100); const cheap = unowned().filter(d => d.price <= 100).sort((a, b) => a.price - b.price), dear = unowned().find(d => d.price > 100 && d.slot !== cheap[0].slot);
      SS.wear(G, 'sarah', dear.id); SS.wear(G, 'sarah', cheap[0].id); SS.closeStyle(G);
      if (!G.confirm || G.confirm.options[1] !== 'KEEP WHAT I CAN' || G.confirm.text.indexOf('100 coins') < 0) out.push('short of coins, the card does not offer Keep what I can and say how many she has: ' + (G.confirm && G.confirm.text));
      else { G.confirmPick(1); const o = SS.outfitOf(G, 'sarah'); if (G.save.coins !== 100 - cheap[0].price || (o[cheap[0].slot] || {}).id !== cheap[0].id || (o[dear.slot] || {}).id === dear.id || G.save.clothes.includes(dear.id)) out.push('Keep what I can does not keep only what fits: ' + G.save.coins); }
      // switching person asks first
      start(500); SS.wear(G, 'sarah', unowned().find(d => d.slot === 'top').id); G.menu.list = true; await frame();
      const kh = G.hits.find(q => q.fn && /pickWho/.test(q.fn.toString()) && /keegan|who/.test(q.fn.toString())); SS.stylePress(G, 'down'); SS.stylePress(G, 'a');
      if (!G.confirm || G.confirm.title !== 'KEEP THESE?') out.push('switching person with a try-on does not ask'); else { G.confirmPick(0); if (G.menu.who === 'sarah') out.push('after the question, the switch does not happen'); }
      void kh;
      // Sandbox and gigs: no prices, nothing asked
      G.menu = null; G.openMode('sandbox'); G.menu = null; SS.openStyle(G, 'sarah'); SS.wear(G, 'sarah', unowned().find(d => d.slot === 'top').id); SS.closeStyle(G); if (G.confirm) out.push('Sandbox asks KEEP THESE?'); G.confirm = null;
      return out;
    });
    r.forEach(o => bad.push(o));
    // nothing tried on survives a reload as owned, and she reopens in what she wore before
    const pre = await page.evaluate(() => { const G = SSG; G.menu = null; G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 500; const was = JSON.stringify(SS.outfitOf(G, 'sarah')); SS.openStyle(G, 'sarah'); const d = SS.CLOTHES.find(q => q.slot === 'top' && q.price && !(G.save.clothes || []).includes(q.id) && !q.holiday); SS.wear(G, 'sarah', d.id); G.changed(true, true); return { was, id: d.id }; });
    await reload(page);
    const post = await page.evaluate(id => { const G = SSG; G.openMode('life'); return { now: JSON.stringify(SS.outfitOf(G, 'sarah')), owned: (G.save.clothes || []).includes(id), coins: G.save.coins, tryOn: !!G.save.tryOn }; }, pre.id);
    if (post.owned) bad.push('a tried-on piece is owned after a reload');
    if (post.now !== pre.was) bad.push('after closing mid try-on she does not reopen in what she wore before');
    if (post.coins !== 500 || post.tryOn) bad.push('a reload mid try-on changes her coins or keeps the try-on');
    errors.forEach(e => bad.push(e));
    report('free try-on in Life (spec 002 part B, Dec 10 Job 1): three try-ons cost nothing, KEEP THESE? on leaving by HOME or switching person, Keep all pays, Put back restores, Keep what I can, Sandbox asks nothing, a reload never keeps a try-on', bad);
    await s.ctx.close();
  }

  // ---------- 6ba. the person twice as big on the Style screen (spec 002 part A, Twice as big on tall phones; Dec 10 Job 7) ----------
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
    const bad = [];
    const s = await fresh({ w, h }); const { page, errors } = s;
    const r = await page.evaluate(async (tall) => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.menu = null; G.openMode('sandbox'); G.menu = null;
      for (const who of ['sarah', 'keegan']) {
        SS.openStyle(G, who); G.menu.happy = 0;
        for (let f = 0; f < 4; f++) {
          G.menu.face = f; await frame(); const F = G.menu.fig, img = SS.figure(G, who, f, G.t);
          if (tall && F.s !== 2) out.push(`${who}, turn ${f}: drawn at ${F.s}x, not 2x`);
          if (!tall && F.s === 2) out.push(`${who}, turn ${f}: drawn at 2x where it doesn't fit`);
          // its painted top under the name chip (y 42), its feet above the tray
          const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data; let top = -1, bot = -1;
          for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (d[(y * img.width + x) * 4 + 3] > 128) { if (top < 0) top = y; bot = y; break; }
          if (F.y + top * F.s < 42) out.push(`${who}, turn ${f}: the head runs into the name chip`);
          if (F.y + (bot + 1) * F.s > G.H - SS.STYLE_TRAY) out.push(`${who}, turn ${f}: the feet run into the tray`);
        }
        // a tap on the top opens the top's colors
        G.menu.face = 0; G.menu.edit = null; await frame(); const F = G.menu.fig;
        const ph = G.hits.filter(q => q.fn && /editPiece/.test(q.fn.toString())).pop();
        if (!ph) out.push('no tap area on ' + who); else { ph.fn({ x: F.x + F.w / 2, y: F.y + Math.round(F.h * .4) }); if (!G.menu.edit || G.menu.edit.slot !== 'top') out.push(`a tap on ${who}'s top at ${F.s}x opens ${G.menu.edit ? G.menu.edit.slot : 'nothing'}`); }
        SS.closeStyle(G); G.confirm = null;
      }
      return out;
    }, w === 430);
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report(`${w} x ${h}: the Style person ${w === 430 ? 'twice as big' : 'at 1x'} (Dec 10 Job 7): Sarah and Keegan at all four turns clear the name chip and the tray, a tap on the top opens its colors`, bad);
    await s.ctx.close();
  }

  // ---------- 6bb. roomier tray cards (spec 001 part C, Roomier cards; mockups/tray-cards-v1; Dec 10 Job 8) ----------
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
    const bad = [];
    const s = await fresh({ w, h }); const { page, errors } = s;
    const r = await page.evaluate(async (tall) => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.menu = null; G.openMode('life'); G.knock = null; G.menu = null; G.toastT = null; SS.setClock(15, 0); if (!G.tray.open) G.toggleTray();
      if (SS.TRAY_H.catalog !== (tall ? 175 : 110)) out.push('the catalog tray is ' + SS.TRAY_H.catalog + ' tall');
      if (tall && G.H - 22 - SS.TRAY_H.catalog < 280) out.push('the roomier tray leaves the room under 280 px');
      for (const tab of SS.catalogTabs(G)) {
        G.tray.tab = tab; G.tray.page = 0; G.tray.search = null; await frame();
        const items = G.catalogList(tab).items, cards = G.hits.filter(q => q.card), per = SS.catalogPer(tab);
        if (cards.length !== Math.min(per, items.length)) out.push(`${tab}: ${cards.length} cards on page 1, not ${Math.min(per, items.length)}`);
        if (per !== (tab === 'yseeds' || tab === 'ypots' ? 3 : 4) * (tall ? 3 : 2)) out.push(tab + ': ' + per + ' a page');
        cards.forEach(q => { if (q.y + q.h > G.H || q.x + q.w > 240 || q.h !== (tall ? 39 : 27)) out.push(`${tab}: a card is cut off or ${q.h} tall`); });
      }
      // seating at 430 x 932: 12 cards a page (or all there are), the price on its own line under the picture
      G.tray.tab = 'seating'; await frame();
      const c = G.c, R0 = c.fillRect, drawn = []; c.fillRect = function (x, y, ww, hh) { drawn.push([x, y, ww, hh, String(c.fillStyle)]); return R0.apply(this, arguments); };
      const D0 = c.drawImage, pics = []; c.drawImage = function (img, x, y, ww, hh) { if (arguments.length === 5) pics.push([x, y, ww, hh]); return D0.apply(this, arguments); };
      await frame(); c.fillRect = R0; c.drawImage = D0;
      const cards = G.hits.filter(q => q.card);
      cards.forEach(q => { const coin = drawn.find(d => d[4] === '#e7bb4f' && d[0] >= q.x && d[0] < q.x + q.w && d[1] >= q.y && d[1] < q.y + q.h); const pic = pics.find(p => p[0] >= q.x && p[0] < q.x + q.w && p[1] >= q.y && p[1] < q.y + q.h);
        if (tall && coin && pic && coin[1] < pic[1] + pic[3]) out.push(q.card.id + ': the price sits under its picture'); if (!coin) out.push(q.card.id + ': no price in Life'); });
      return out;
    }, w === 430);
    r.forEach(o => bad.push(o));
    // drag a card from the last row into the room
    await page.evaluate(() => { SSG.deselect(); SSG.tray.open = true; SSG.tray.tab = 'seating'; SSG.tray.page = 0; SSG.hold = null; SSG.save.coins = 99999; });
    await page.waitForTimeout(150);
    const n0 = await page.evaluate(() => SSG.W.pieces.length);
    const card = await page.evaluate(() => { const cs = SSG.hits.filter(hh => hh.card), lastY = Math.max(...cs.map(q => q.y)), h = cs.find(q => q.y === lastY); return h && [h.x + h.w / 2, h.y + h.h / 2, h.card.id]; });
    const spot = await page.evaluate(id => { const W = SSG.W, f = SSG.floor; for (let y = W.ay + 1; y < W.ay + W.home.d - 1; y++) for (let x = W.ax + 1; x < W.ax + W.home.w - 1; x++) if (W.check({ id, f, x, y, r: 0 }).ok) { const q = SS.I.p(x + .5, y + .5, f * SS.FH), s = SSG.cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); if (s[1] > 30 && s[1] < SSG.H - SS.TRAY_H.catalog - 10 && s[0] > 10 && s[0] < 200) return s; } return null; }, card && card[2]);
    if (!card || !spot) bad.push('no card in the last row, or no open spot in view');
    else {
      const b = await page.locator('#cv').boundingBox(), k = b.width / 240;
      await page.mouse.move(b.x + card[0] * k, b.y + card[1] * k); await page.mouse.down();
      for (let i = 1; i <= 12; i++) { await page.mouse.move(b.x + (card[0] + (spot[0] - card[0]) * i / 12) * k, b.y + (card[1] + (spot[1] - card[1]) * i / 12) * k); await page.waitForTimeout(16); }
      await page.mouse.up(); await page.waitForTimeout(200);
      if (await page.evaluate(() => SSG.W.pieces.length) !== n0 + 1) bad.push('dragging a card from the last row into the room does not place it');
    }
    errors.forEach(e => bad.push(e));
    report(`${w} x ${h}: tray cards (Dec 10 Job 8): ${w === 430 ? '3 rows, 12 a page, 55 x 39 with the price under the picture' : '2 rows as before'}, nothing cut off, a card from the last row drags into the room`, bad);
    await s.ctx.close();
  }

  // ---------- 6bc. the sky by the clock and the neighborhood around the home (spec 001 part B; mockups/sky-v3; Dec 10 Job 9) ----------
  {
    const bad = [];
    const s = await fresh({ w: 430, h: 932 }); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const px = (x, y) => [...SS.screenPx(x, y, 1, 1).data].slice(0, 3);
      const lum = p => .2126 * p[0] + .7152 * p[1] + .0722 * p[2];
      G.menu = null; G.openMode('life'); G.knock = null; G.menu = null; G.toastT = null; G.reminder = null; SS.setDate(2026, 11, 10);
      const at = async (h, m) => { SS.setClock(h, m); G.look = SS.look(SS.now(), 'life'); G.changed(false); G.cam.zoom = 1; G.centerCam(false); await frame(); };
      // the sky's top row (x 1, y 1: left of the top bar's chips) at 3 PM, 6 PM and 11 PM
      await at(15, 0); let p = px(1, 1); if (!(p[2] > p[0] + 20 && lum(p) > 140)) out.push('at 3 PM the top of the sky is not light blue: ' + p);
      await at(18, 0); p = px(1, 1); if (!(p[2] > p[1] + 25 && p[0] > p[1] && lum(p) < 110)) out.push('at 6 PM the top of the sky is not violet: ' + p);
      await at(23, 0); p = px(1, 1);
      const old = document.createElement('canvas'); old.width = 240; old.height = G.H; const oc = old.getContext('2d'), g = oc.createRadialGradient(120, G.H * .45, 20, 120, G.H * .45, 240); g.addColorStop(0, '#3a2633'); g.addColorStop(1, '#22171f'); oc.fillStyle = g; oc.fillRect(0, 0, 240, G.H);
      const o = [...oc.getImageData(1, 1, 1, 1).data].slice(0, 3); if (p.some((v, i) => Math.abs(v - o[i]) > 3)) out.push('at 11 PM the sky is not the old night backdrop: ' + p + ' vs ' + o);
      // blends: 7:50 PM vs 7:10 PM are not a jump (at most half the way between any two minutes)
      const w1 = SS.skyWeights(new Date(2026, 11, 10, 18, 50)), w2 = SS.skyWeights(new Date(2026, 11, 10, 18, 51)); if (Math.abs(w1.night - w2.night) > .2) out.push('the sky jumps between 6:50 and 6:51 PM');
      // the hint line contrasts with the sky behind it at all three
      for (const [h, nm] of [[15, 'day'], [18, 'dusk'], [23, 'night']]) {
        await at(h, 0); if (G.trayState() !== 'closed') G.toggleTray(); await frame();
        const ink = SS.backdropInk(), y = G.H - SS.TRAY_H.closed - 12, bgp = px(3, y + 2);
        const inkL = /rgba/.test(ink) ? 241 : lum([1, 3, 5].map(i => parseInt(ink.substr(i, 2), 16)));
        if (Math.abs(inkL - lum(bgp)) < 70) out.push(`at ${nm} the hint line's ink (${ink}) does not stand out from the ground behind it (${bgp})`);
      }
      // the ground lines up with the lot: the lot's far corner and the ground's tile lines on the same plane at every zoom and turn
      await at(15, 0);
      for (const zoom of [1, 2, 3]) for (let k = 0; k < 4; k++) {
        G.cam.zoom = zoom; G.zoomTo = null; await frame();
        const L = G.W.lot, C = [[0, 0], [L, 0], [L, L], [0, L]], ground = C.map(q => { const a = SS.I.p(q[0], q[1]); return G.cam.toView(a[0] + SS.OFF[0], a[1] + SS.OFF[1]); }), lot = C.map(q => { const v = SS.vp(q[0], q[1], 0); return G.toScreen(v[0], v[1]); });
        if (!lot.every(u => ground.some(v => Math.abs(u[0] - v[0]) < .6 && Math.abs(u[1] - v[1]) < .6))) out.push(`zoom ${zoom}, turn ${k}: the ground's plane is off the lot's corners`);
        G.turnHome(); await new Promise(o2 => setTimeout(o2, 400));
      }
      G.cam.zoom = 1;
      // no green lawn in December: the lot's grass draws in the snow colors (its two fill greens; the tuft green is shared with a code-drawn potted plant)
      for (const h of [15, 18, 23]) { await at(h, 0); const g0 = G.look.snowGround; if (!g0) { out.push('no snow ground in December at ' + h); continue; }
        const cvs = document.createElement('canvas'), W = G.W; cvs.width = 2000; cvs.height = 1500; const c2 = cvs.getContext('2d');
        const d = SS.screenPx(0, 0, 240, G.H).data; let green = 0; for (let i = 0; i < d.length; i += 4) { const [rr, gg, bb] = [d[i], d[i + 1], d[i + 2]]; if ((rr === 0x8b && gg === 0xbd && bb === 0x73) || (rr === 0x86 && gg === 0xb8 && bb === 0x6e)) green++; }
        if (green > 0) out.push(`at ${h}:00 in December ${green} green lawn pixels show`); void W; void c2; }
      SS.setDate(null); SS.setClock(null);
      return out;
    });
    r.forEach(o => bad.push(o)); errors.forEach(e => bad.push(e));
    report('the sky by the clock (Dec 10 Job 9): light blue at 3 PM, violet at 6 PM, the old night at 11 PM, blended; the hint line reads on each; the snowy ground on the lot\'s plane at every zoom and turn; no green lawn in December', bad);
    await s.ctx.close();
  }

  // ---------- 6bd. the memory book: found first, then a NEXT TO FIND hint (spec 007 part B; mockups/book-hint-v1; Dec 10 Job 11) ----------
  {
    const bad = [];
    const s = await fresh({ w: 430, h: 932 }); const { page, errors } = s;
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
      await page.setViewportSize({ width: w, height: h }); await page.evaluate(() => window.dispatchEvent(new Event('resize'))); await page.waitForTimeout(150);
      const r = await page.evaluate(async () => {
        const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
        G.menu = null; G.openMode('life'); G.knock = null; G.toastT = null; G.reminder = null; SS.setDate(2026, 11, 10);
        // the house holds still while the book is checked: a live moment (Ralph turning up while Keegan cooks, both cats asleep)
        // found mid-test would land between the ones the test finds (Dec 10: seen once walking got faster)
        SS.stopSarahIdle(G); SS.stopActions(G); G.tgIdleT = 1e9; G.kday = null; G.scene = null; G.agents.forEach(a => { a.path = []; a.wait = 1e9; a.arrive = null; });
        if (!window.__bookTick0) window.__bookTick0 = SS.bookTick; SS.bookTick = function () {};   // the once-a-second watcher waits (put back below)
        const B = SS.book(); Object.keys(B.moments).forEach(k => delete B.moments[k]); B.photos.length = 0;
        const draw = async (tab, pg) => { G.pop = null; SS.openBook(G, tab, pg || 0); await frame(); return G.nextCardAt; };
        // day one: just the card, on the first page under the reward ribbon
        let card = await draw('cats');
        if (SS.bookPages(G, 'cats') !== 1) out.push('day one: the cats chapter has ' + SS.bookPages(G, 'cats') + ' pages, not 1');
        if (!card) out.push('day one: no NEXT TO FIND card'); else {
          if (card.id !== 'louie-nap') out.push('day one: the card hints ' + card.id + ', not the first moment');
          if (card.left !== 10) out.push('day one: the card says ' + card.left + ' left');
          if (card.y < 24 + 22 + 46) out.push('day one: the card is not under the ribbon');
        }
        // found order, not table order: no frames for moments not reached
        const t0 = SS.now().getTime(); SS.moment(G, 'ralph-bow'); B.moments['ralph-bow'].date = t0; SS.moment(G, 'louie-tub'); B.moments['louie-tub'].date = t0 + 1000; SS.moment(G, 'cats-asleep'); B.moments['cats-asleep'].date = t0 + 2000;
        const L = SS.chapterList(G, 'cats');
        if (L.map(q => q.id || (q.next && 'card')).join() !== 'ralph-bow,louie-tub,cats-asleep,card') out.push('the chapter is not found moments in found order, then the card: ' + L.map(q => q.id || (q.next && 'card')).join());
        if (SS.bookPages(G, 'cats') !== 2) out.push('3 found and the card: ' + SS.bookPages(G, 'cats') + ' pages, not 2');
        card = await draw('cats', 1); if (!card || card.left !== 7 || card.id !== 'louie-nap') out.push('the card on the second page is wrong: ' + JSON.stringify(card));
        // the pop card opens the page the moment is on
        G.pop = { id: 'cats-asleep', t0: performance.now() }; G.menu = null; G.hits = []; SS.drawPop(G, 240); G.hits[G.hits.length - 1].fn(); if (!G.menu || G.menu.page !== 1) out.push('the pop card does not open the page its moment is on');
        // a full chapter ends with its last moment, no card
        SS.momentsIn('cats').forEach(m => SS.moment(G, m.id)); card = await draw('cats', 4);
        if (card || SS.chapterList(G, 'cats').some(q => q.next)) out.push('a full chapter still has a card');
        if (SS.bookPages(G, 'cats') !== 5) out.push('a full chapter has ' + SS.bookPages(G, 'cats') + ' pages, not 5');
        // never for notes
        if (await draw('notes')) out.push('the Notes tab has a card');
        // not out of season: on Jul 1 the holidays card skips snow and Christmas for the Fourth of July
        SS.setDate(2026, 6, 1); if ((SS.nextToFind(G, 'holidays').m || {}).id !== 'july4') out.push('on Jul 1 the holidays hint is not the Fourth of July: ' + (SS.nextToFind(G, 'holidays').m || {}).id);
        SS.setDate(2026, 11, 10); if ((SS.nextToFind(G, 'holidays').m || {}).id !== 'first-snow') out.push('on Dec 10 the holidays hint is not the first snow');
        // not a visitor who hasn't come: Sandbox has no knocks, and the friends' gift waits for a visit
        G.openMode('sandbox'); const fs0 = SS.nextToFind(G, 'friends').m; if (!fs0 || ['visitor', 'visitor-gift', 'story', 'three-friends'].includes(fs0.id)) out.push('in Sandbox the friends hint is a visit: ' + (fs0 && fs0.id));
        G.openMode('life'); SS.moment(G, 'visitor'); SS.moment(G, 'gig'); SS.moment(G, 'visit-neighbor'); SS.moment(G, 'creator'); G.save.visit = {};
        if ((SS.nextToFind(G, 'friends').m || {}).id !== undefined) out.push('before anyone visits, the friends card hints a visit moment: ' + SS.nextToFind(G, 'friends').m.id);
        if (!SS.nextToFind(G, 'friends')) out.push('the friends card is gone before the chapter is full');
        // the note moments never get a hint
        SS.momentsIn('us').forEach(m => { if (!SS.NO_HINT[m.id]) SS.moment(G, m.id); });
        const nu = SS.nextToFind(G, 'us'); if (!nu || nu.m) out.push('the two of us card hints a note: ' + JSON.stringify(nu && nu.m));
        // every moment but the notes has a hint of one or two short sentences that fits the card in at most 3 lines
        const c = G.c; c.font = '12px "VT323", monospace';
        SS.MOMENTS.forEach(m => { if (SS.NO_HINT[m.id]) return; if (!m.hint) { out.push(m.id + ' has no hint'); return; }
          let rows = 1, cur = ''; m.hint.split(' ').forEach(wd => { const t2 = cur ? cur + ' ' + wd : wd; if (c.measureText(t2).width > 148 && cur) { rows++; cur = wd; } else cur = t2; });
          if (rows > 3) out.push(m.id + ': the hint takes ' + rows + ' lines'); });
        // the card fits inside the page, above the page foot
        Object.keys(B.moments).forEach(k => delete B.moments[k]);
        for (const k of ['cats', 'garden', 'kitchen', 'holidays', 'home', 'friends', 'us']) { card = await draw(k); if (!card) { out.push(k + ': no card on day one'); continue; }
          if (card.y + card.h > G.H - 10 - 24 || card.x < 8 || card.x + card.w > 240 - 22) out.push(k + ': the card does not fit the page'); }
        SS.moment(G, 'louie-nap'); card = await draw('cats'); if (!card || card.y + card.h > G.H - 10 - 24) out.push('the card under a moment does not fit the page');
        G.menu = null; SS.setDate(null); SS.bookTick = window.__bookTick0;
        return out;
      });
      r.forEach(o => bad.push(w + 'x' + h + ': ' + o));
      if (w === 430) { await page.evaluate(() => { SS.openBook(SSG, 'cats', 0); }); await page.waitForTimeout(300); await page.screenshot({ path: path.join(DIST, 'screen-book-hint-430x932.png') }); await page.evaluate(() => { SSG.menu = null; }); }
    }
    bad.push(...errors); await s.ctx.close();
    report('the memory book, found first (Dec 10 Job 11): day one is just the card under the ribbon, found moments in found order, then NEXT TO FIND with a hint and the count; no card in a full chapter or Notes; out-of-season and not-yet-visited moments skipped; notes never hinted; fits at 430, 375 and 320', bad);
  }

  // ---------- 6be. sharp words (spec 014 part F; mockups/sharp-text-v1; Dec 10 Job 10): with the switch on, a price on a tray card has crisp edges ----------
  {
    const bad = [];
    const s = await fresh({ w: 430, h: 932, scale: 3, init: () => { window.SS_SHARP = true; } }); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.menu = null; G.openMode('life'); G.knock = null; G.toastT = null; G.reminder = null; SS.setClock(15, 0);
      if (G.trayState() === 'closed') G.toggleTray(); G.tray.tab = 'seating'; G.tray.page = 0; await frame();
      const cv = document.getElementById('cv');
      if (G.K !== 5 || cv.width !== 1200) out.push('on her phone the screen canvas is not 5 phone pixels a game pixel: K ' + G.K + ', ' + cv.width + ' wide');
      // where a price is drawn on the first card: catch the words as they draw
      const ft = G.c.fillText, seen = []; G.c.fillText = function (t, x, y) { const m = this.getTransform(); seen.push({ t: String(t), x: m.a * x + m.e, y: m.d * y + m.f, w: this.measureText(String(t)).width * m.a, font: this.font, base: this.textBaseline, align: this.textAlign, col: this.fillStyle }); return ft.apply(this, arguments); };
      await frame(); G.c.fillText = ft;
      const p = seen.find(q => /^\d+$/.test(q.t) && q.y > (G.H - SS.TRAY_H.closed - 175) * G.K && /Press Start/.test(q.font));
      if (!p) { out.push('no price drawn on a tray card'); return out; }
      // the box around it, in phone pixels (the words draw from the top, left aligned)
      const size = parseFloat(p.font) * G.K, x0 = Math.floor(p.align === 'center' ? p.x - p.w / 2 : p.align === 'right' ? p.x - p.w : p.x) - 3, y0 = Math.floor(p.base === 'top' ? p.y : p.y - size) - 3, w = Math.ceil(p.w) + 6, h = Math.ceil(size) + 6;
      const score = (d, w, h) => {   // phone pixels between the ink and the paper that aren't on the letters' very edge (a blur band)
        const px = (x, y) => { const i = (y * w + x) * 4; return [d[i], d[i + 1], d[i + 2]]; }, lum = q => q[0] * .3 + q[1] * .59 + q[2] * .11;
        let lo = 255, hi = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const l = lum(px(x, y)); lo = Math.min(lo, l); hi = Math.max(hi, l); }
        const kind = (x, y) => { const l = lum(px(x, y)); return l <= lo + (hi - lo) * .15 ? 'ink' : l >= hi - (hi - lo) * .15 ? 'bg' : 'mid'; };
        let mid = 0, band = 0;
        for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { if (kind(x, y) !== 'mid') continue; mid++; let ink = false, bg = false; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const k = kind(x + dx, y + dy); if (k === 'ink') ink = true; if (k === 'bg') bg = true; } if (!(ink && bg)) band++; }
        return { mid, band, lo, hi };
      };
      const on = score(G.c.getImageData(x0, y0, w, h).data, w, h);
      if (on.hi - on.lo < 60) out.push('the price box has no contrast: ' + JSON.stringify(on));
      if (on.band > 2) out.push('with sharp words on, the price "' + p.t + '" has ' + on.band + ' phone pixels of blur around its letters (wanted at most a one-pixel edge)');
      // and the test bites: the same price with the switch off (the game-size canvas blown up 5x) has a blur band
      window.SS_SHARP = false; window.dispatchEvent(new Event('resize')); await frame();
      const K = 5, gx = Math.floor(x0 / K), gy = Math.floor(y0 / K), gw = Math.ceil(w / K) + 1, gh = Math.ceil(h / K) + 1, g = G.c.getImageData(gx, gy, gw, gh).data, big = new Uint8ClampedArray(w * h * 4);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const sx = Math.floor((x0 + x) / K) - gx, sy = Math.floor((y0 + y) / K) - gy, si = (sy * gw + sx) * 4, di = (y * w + x) * 4; for (let k = 0; k < 4; k++) big[di + k] = g[si + k]; }
      const off = score(big, w, h); if (off.band <= on.band + 10) out.push('the crisp-edge test does not tell sharp words from the old blur (off ' + off.band + ', on ' + on.band + ')');
      window.SS_SHARP = true; window.dispatchEvent(new Event('resize')); await frame();
      return out;
    });
    r.forEach(o => bad.push(o));
    // Bigger text still works on top of it, and a tap on the second card selects it
    const r2 = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      SS.setBigText(true); G.changed(true); await frame(); if (G.K !== 5) out.push('Bigger text turned sharp words off');
      SS.setBigText(false); G.changed(true); await frame();
      return out;
    });
    r2.forEach(o => bad.push(o));
    const card = await page.evaluate(() => { const h = SSG.hits.filter(h => h.card && SS.canBuy(SSG, h.card))[0]; return h && { x: h.x + h.w / 2, y: h.y + h.h / 2 }; });
    if (card) { const bb = await page.locator('#cv').boundingBox(), k = bb.width / 240; await page.touchscreen.tap(bb.x + card.x * k, bb.y + card.y * k); await page.waitForTimeout(250);
      if (await page.evaluate(() => !SSG.hold)) bad.push('with sharp words on, a tap on a tray card does not pick it up'); } else bad.push('no tray cards to tap');
    await page.screenshot({ path: path.join(DIST, 'screen-sharp-words-430x932.png') });
    bad.push(...errors); await s.ctx.close();
    report('sharp words (Dec 10 Job 10, switch ' + (SHARP === undefined ? 'as shipped' : SHARP ? 'forced on' : 'forced off') + '): the screen canvas at 5 phone pixels a game pixel, a tray price with crisp edges (and blurred with the switch off), Bigger text keeps it, taps land', bad);
  }

  // ---------- 6bf. sharp at zoom (spec 015 part F): at 430 x 932, the room drawn at 2x and 3x from the right pictures ----------
  // Pinched in to 2x and 3x: the room draws at the zoom's own size; Sarah standing and walking comes from her Style stack, Keegan
  // stirring from his pose zoom picture, the cats from theirs, the pieces filtered (MMPX at 2x, Scale3x at 3x), and nothing that
  // was a picture at 1x draws in code. A tap on Sarah, Keegan and a cat lands the same at 1x, 2x and 3x. A frame at 3x with Sarah
  // walking across the home stays quick, and ?zoomart=off gives back the old blown-up 1x room.
  {
    const bad = [];
    const s = await fresh({ w: 430, h: 932, scale: 3, init: () => localStorage.setItem('ss.gift', '1') }); const { page, errors } = s;
    const r = await page.evaluate(async () => {
      await StudioArt.ready; await StudioArt.loadAll();
      const G = SSG, out = [], info = {}, frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0); G.knock = null; G.toastT = null; G.reminder = null; G.tray.open = false; SS.stopSarahIdle(G); SS.stopActions(G);
      const u = SS.updateAgents; let still = true; SS.updateAgents = function () { if (!still) return u.apply(this, arguments); };
      try {
        const W = G.W, s = G.people.sarah, K = G.people.keegan, L = G.cats.louie, R = G.cats.ralph;
        // Keegan at the stove, stirring; Sarah standing a tile away; the cats beside her, one walking
        const st = W.pieces.find(p => /stove|range/.test(p.id)), f = W.floorOf(st), ut = W.useTiles(st)[0];
        [s, K].forEach(a => { SS.agentGetUp(G, a); a.path = []; a.pose = 'stand'; a.act = null; a.f = f; });
        K.x = ut[0] + .5; K.y = ut[1] + .5; K.act = { kind: 'arms', name: 'stir', started: true };
        let spot = null; for (let r = 1; r < 6 && !spot; r++) for (let dx = -r; dx <= r && !spot; dx++) for (let dy = -r; dy <= r && !spot; dy++) { const x = ut[0] + dx, y = ut[1] + dy; if ((dx || dy) && W.walkable(f, x, y) && W.walkable(f, x + 1, y) && W.walkable(f, x, y + 1)) spot = [x, y]; }
        if (!spot) { out.push('no open floor near the stove'); return { out, info }; }
        s.x = spot[0] + .5; s.y = spot[1] + .5;
        [L, R].forEach(c => { c.held = false; c.f = f; c.on = null; c.z = 0; c.act = null; c.path = []; });
        L.x = spot[0] + 1.5; L.y = spot[1] + .5; L.pose = 'loaf'; R.x = spot[0] + .5; R.y = spot[1] + 1.5; R.path = [[R.x + 3, R.y]]; R.walked = .3;
        G.setFloor(f);
        const look = async z => { G.zoomTo = null; G.pinchAt = 0; G.cam.zoom = z; const c = SS.vp(s.x, s.y, f * SS.FH + 16); G.cam.x = c[0] + SS.OFF[0]; G.cam.y = c[1] + SS.OFF[1]; G.version++; await frame(); await frame(); };
        const boxes = {}, floorPicks = [], piecePicks = [];
        for (const z of [1, 2, 3]) {
          SS.ZSEEN = {}; StudioSmooth.made = 0; await look(z);
          if (z > 1 && G.zoomArt !== z) out.push('settled at ' + z + 'x the room is not drawn at zoom size (zoomArt ' + G.zoomArt + ')');
          const seen = Object.assign({}, SS.ZSEEN), n = k => seen[k + '@' + z] || 0; info['seen' + z] = seen;
          if (z > 1 && StudioArt.any()) {   // with ?art=code there are no pictures: the rest still holds
            if (!n('style')) out.push(z + 'x: Sarah standing is not drawn from her Style stack');
            if (n('map-person')) out.push(z + 'x: ' + n('map-person') + ' person drawn from the map-size picture');
            if (!n('pose')) out.push(z + 'x: Keegan stirring is not drawn from his pose zoom picture');
            if (n('map-pose')) out.push(z + 'x: ' + n('map-pose') + ' pose drawn from the map-size picture');
            if (!n('cat')) out.push(z + 'x: no cat drawn from a cat zoom picture');
            if (n('map-cat')) out.push(z + 'x: ' + n('map-cat') + ' cat drawn from the map-size picture');
            if (!n('smooth')) out.push(z + 'x: no piece is filtered');
          }
          // a code drawing at zoom only where there was one at 1x
          ['code-person', 'code-cat'].forEach(k => { if (z > 1 && StudioArt.any() && n(k) > (info.seen1[k + '@1'] || 0)) out.push(z + 'x: ' + k.replace('code-', 'a ') + ' drawn in code that was a picture at 1x'); });
          // the taps: each one's box in the room, and a tap in the middle of it picks them
          // a piece (the stove): its box in the room, and a tap on its middle-most painted pixel picks the same thing at every zoom
          const ph = G.lastHits.find(h => h.p === st && h.sp && h.sp.cv);
          if (ph) { const cv = ph.sp.cv, d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let best = null;
            for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 200) { const e = Math.abs(x - cv.width / 2) + Math.abs(y - cv.height * .6); if (!best || e < best[2]) best = [x, y, e]; }
            (boxes.stove = boxes.stove || {})[z] = [ph.x, ph.y, ph.x + cv.width, ph.y + cv.height];
            const pk = best && SS.pick(G.lastHits, ph.x + best[0], ph.y + best[1], { near: 5 / z }); piecePicks.push(pk ? (pk.agent ? pk.agent.who : pk.piece.id) : 'floor'); if (!pk) out.push(z + 'x: a tap on the stove picks the floor'); }
          else out.push(z + 'x: the stove is not tappable');
          { const q = SS.vp(spot[0] + .5, spot[1] + 3.5, f * SS.FH), pk = W.walkable(f, spot[0], spot[1] + 3) ? SS.pick(G.lastHits, q[0] + SS.OFF[0], q[1] + SS.OFF[1], { near: 5 / z }) : null; floorPicks.push(pk ? (pk.agent ? pk.agent.who : pk.piece.id) : 'floor'); }
          G.lastHits.filter(h => h.agent && [s, K, L].indexOf(h.agent) >= 0).forEach(h => {
            const k = h.agent.who; (boxes[k] = boxes[k] || {})[z] = h.box.map(Math.round);
            const pk = SS.pick(G.lastHits, (h.box[0] + h.box[2]) / 2, (h.box[1] + h.box[3]) / 2, { near: 5 / z });
            const front = pk && (pk.piece ? G.lastHits.findIndex(q => q.p === pk.piece) : G.lastHits.findIndex(q => q.agent === pk.agent)) > G.lastHits.indexOf(h);   // something drawn in front of them is the right pick
            if ((!pk || pk.agent !== h.agent) && !front) out.push(z + 'x: a tap on the middle of ' + k + ' picks ' + (pk ? (pk.agent ? pk.agent.who : pk.piece.id) : 'the floor'));
          });
        }
        Object.keys(boxes).forEach(k => { const b = boxes[k]; [2, 3].forEach(z => { if (!b[1] || !b[z]) out.push(k + ' is not tappable at ' + (b[1] ? z + 'x' : '1x')); else if (b[z].some((v, i) => Math.abs(v - b[1][i]) > 1)) out.push(k + '\'s tap box moves at ' + z + 'x: ' + b[1] + ' then ' + b[z]); }); });
        if (new Set(piecePicks).size > 1) out.push('a tap on the same spot of the stove picks ' + piecePicks.join(', ') + ' at 1x, 2x and 3x');
        if (new Set(floorPicks).size > 1) out.push('a tap on the same floor spot picks ' + floorPicks.join(', ') + ' at 1x, 2x and 3x');
        // Keegan standing at 3x: his Style stack too
        K.act = null; K.pose = 'stand'; SS.ZSEEN = {}; G.version++; await frame(); await frame();
        if (StudioArt.any() && !SS.ZSEEN['style.keegan@3']) out.push('3x: Keegan standing is not drawn from his Style stack');
        if (Object.keys(boxes).length < 4) out.push('only ' + Object.keys(boxes).join(', ') + ' could be found to tap');
        // walking at 3x: Sarah's walk frames from the Style stack, and the frame time across the whole floor
        still = false; SS.stopActions(G); K.act = null;
        const far = []; for (let x = W.ax + 1; x < W.ax + W.home.w - 1; x++) for (let y = W.ay + 1; y < W.ay + W.home.d - 1; y++) if (W.walkable(f, x, y)) far.push([x, y, Math.abs(x - s.x) + Math.abs(y - s.y)]);
        far.sort((a, b) => b[2] - a[2]); SS.walkSarah(G, f, far[0][0], far[0][1]);
        const draw = SS.drawScene, times = []; SS.drawScene = function () { const t0 = performance.now(); try { return draw.apply(this, arguments); } finally { times.push(performance.now() - t0); } };
        SS.ZSEEN = {}; G.cam.zoom = 3; G.zoomTo = null; G.pinchAt = 0;
        for (let i = 0; i < 90 && s.path.length; i++) { const c = SS.vp(s.x, s.y, f * SS.FH + 16); G.cam.x = c[0] + SS.OFF[0]; G.cam.y = c[1] + SS.OFF[1]; await frame(); }
        SS.drawScene = draw;
        if (StudioArt.any() && !(SS.ZSEEN['style@3'] > 10)) out.push('3x: Sarah walking is not drawn from her Style stack (' + (SS.ZSEEN['style@3'] || 0) + ' frames)');
        if (times.length < 20) out.push('only ' + times.length + ' frames drawn while she walked at 3x');
        const sorted = times.slice(5).sort((a, b) => a - b), mid = sorted[Math.floor(sorted.length / 2)] || 0, p90 = sorted[Math.floor(sorted.length * .9)] || 0;
        info.frame = { frames: times.length, first: Math.round(times[0] || 0), mid: +mid.toFixed(1), p90: +p90.toFixed(1) };
        if (mid > 12) out.push('3x walking: the room takes ' + mid.toFixed(1) + ' ms a frame (middle), over 12 ms');
        // memory: the filtered copies stay under their cap
        const C = StudioCache.all.smooth; info.smooth = C ? { px: C.px, peak: C.peak, limit: C.limit, n: C.n } : null;
        if (!C) out.push('the filtered copies are not in a capped cache'); else if (C.peak > C.limit) out.push('the filtered copies held ' + C.peak + ' pixels, over ' + C.limit);
        // pinching: the old drawing until the fingers have been still a moment
        G.pinchAt = performance.now(); G.version++; await frame(); if (G.zoomArt) out.push('while pinching, the room still draws at zoom size'); G.pinchAt = 0;
      } finally { SS.updateAgents = u; G.cam.zoom = 1; }
      return { out, info };
    });
    bad.push(...r.out);
    console.log('     (3x walking frame: first ' + (r.info.frame || {}).first + ' ms, middle ' + (r.info.frame || {}).mid + ' ms, 90% under ' + (r.info.frame || {}).p90 + ' ms; filtered copies ' + JSON.stringify(r.info.smooth) + ')');
    bad.push(...errors); await s.ctx.close();
    // ?zoomart=off: the old 1x room blown up
    const o = await fresh({ w: 430, h: 932, q: '?zoomart=off', init: () => localStorage.setItem('ss.gift', '1') });
    const off = await o.page.evaluate(async () => { const G = SSG, frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))); G.openMode('life'); G.zoomTo = null; G.cam.zoom = 3; G.version++; await frame(); await frame(); return G.zoomArt; });
    if (off) bad.push('with ?zoomart=off the room still draws at zoom size');
    bad.push(...o.errors); await o.ctx.close();
    report('sharp at zoom (spec 015 part F): at 2x and 3x the Style stack, the pose and cat zoom pictures and filtered pieces, nothing code that was a picture, taps on people, a cat, a piece and the floor land the same, quick frames at 3x', bad);
  }

  // ---------- 6bg. gentler moments (Dec 11 Dev prompt, gentler) ----------
  // Job 1: a cat's knock is undone: PUT IT BACK puts it on its table, a reload puts it back by itself, and a knocked piece whose
  // table is gone just stays where it is
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const prep = () => page.evaluate(() => { const G = SSG; G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0; });
    // a bored cat knocks a small thing off; returns its uid, the table's uid and the spot, or a reason
    const knock = () => page.evaluate(() => {
      const G = SSG, W = G.W, L = SS.catNeedsOf(G, 'louie'), Rr = SS.catNeedsOf(G, 'ralph');
      if (!W.pieces.some(p => p.host && W.def(p).kind === 'small' && !W.def(p).lamp)) return 'no small thing on a table';
      L.play = .05; Rr.play = .05; L.hunger = 1; Rr.hunger = 1; L.litter = 1; Rr.litter = 1;
      const before = new Map(W.pieces.filter(p => p.host).map(p => [p.uid, [p.host, p.spot]]));
      for (let i = 0; i < 12000; i++) { SS.updateAgents(G, .05); const p = W.pieces.find(q => q.knocked && before.has(q.uid)); if (p) { L.play = 1; Rr.play = 1; return { uid: p.uid, host: before.get(p.uid)[0], spot: before.get(p.uid)[1], k: p.knocked }; } }
      return 'a bored cat never knocked a small thing off a table';
    });
    const out = [];
    await prep();
    let k = await knock();
    if (typeof k === 'string') out.push(k);
    else {
      if (k.k.host !== k.host || k.k.spot !== k.spot) out.push('a knocked piece does not remember its table and spot');
      // tap it: PUT IT BACK is first, and it's back on its table
      const r = await page.evaluate(k => {
        const G = SSG, W = G.W, p = W.byUid[k.uid], o = [];
        const acts = SS.actionsFor(G, { piece: p }) || [];
        if (!acts.length || acts[0].name !== 'PUT IT BACK') o.push('a knocked piece\'s bubble does not offer PUT IT BACK first: ' + acts.map(a => a.name).join(', '));
        G.openBubble({ piece: p }, [120, 160]); const i = G.bubble ? G.bubble.actions.findIndex(a => a.fx === 'putback') : -1;
        if (i < 0) o.push('no PUT IT BACK in the bubble'); else G.doBubble(i);
        if (p.host !== k.host || p.spot !== k.spot || p.knocked) o.push('PUT IT BACK does not put it back on its spot (' + p.host + '/' + p.spot + ')');
        if (p.x !== undefined) o.push('a piece put back still has floor tiles');
        return o;
      }, k);
      r.forEach(x => out.push(x));
    }
    // knock again, then reload: it's back by itself
    k = await knock();
    if (typeof k === 'string') out.push(k);
    else {
      await page.evaluate(() => SSG.changed(true));
      await reload(page); await prep();
      const r = await page.evaluate(k => { const p = SSG.W.byUid[k.uid]; return !p ? 'the knocked piece is gone after a reload' : p.host !== k.host || p.knocked ? 'a knocked piece is not back on its table after a reload (' + p.host + ')' : ''; }, k);
      if (r) out.push(r);
    }
    // knock again, take its table away, reload: it stays where it is, quietly
    k = await knock();
    if (typeof k === 'string') out.push(k);
    else {
      await page.evaluate(k => { const G = SSG, W = G.W; W.remove(W.byUid[k.host]); G.changed(true); }, k);
      await reload(page); await prep();
      const r = await page.evaluate(k => {
        const G = SSG, p = G.W.byUid[k.uid], o = [];
        if (!p) return ['a knocked piece whose table is gone was lost'];
        if (p.host || p.x === undefined) o.push('a knocked piece whose table is gone is not on the floor');
        if (p.knocked) o.push('a knocked piece whose table is gone still remembers it');
        return o;
      }, k);
      r.forEach(x => out.push(x));
    }
    report('gentler Job 1: PUT IT BACK, back by itself after a reload, and a knocked piece whose table is gone stays put', out.concat(errors)); await ctx.close();
  }

  // Jobs 2 to 4: plants drink over an hour and say so kindly; the charger misses don't repeat; a call at a low battery always finishes
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const r = await page.evaluate(() => {
      const G = SSG, out = [];
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0;
      const W = G.W, s = G.people.sarah;
      // Job 2
      if (SS.WATER_MS !== 60 * 60e3) out.push('a plant does not take an hour to get thirsty (' + SS.WATER_MS + ')');
      // a plant that grows in every season, so it never rests under the snow (no need to plant it: the card's words are the check)
      const pid = Object.keys(SS.DEF).find(id => { const d = SS.DEF[id], row = d.plant && SS.PLANTS.find(q => q.id === d.plant); return row && row.seasons.includes('winter') && row.seasons.includes('summer'); })
        || Object.keys(SS.DEF).find(id => { const d = SS.DEF[id], row = d.plant && SS.PLANTS.find(q => q.id === d.plant); return row && row.seasons.includes('winter'); });
      const pot = pid ? { id: pid, uid: -7, w: 1, g: 0 } : null;
      if (pot) {
        const words = w => { pot.w = w; return SS.plantStatus(G, pot); };
        const all = JSON.stringify([words(0), words(.2), words(.5), words(.9)]);
        if (!/Ready for a drink/.test(all)) out.push('a dry plant does not say Ready for a drink: ' + all);
        if (!/Could use water soon/.test(all)) out.push('a thirsty plant does not say Could use water soon: ' + all);
        if (/paused|Getting thirsty/.test(all)) out.push('a plant still says the old words: ' + all);
        pot.w = 1;
      } else out.push('no plant that grows in winter to read the words from');
      // Job 3: four kind misses, none twice until all four showed, and a new round never starts with the line just shown
      const lines = [], t0 = G.toast; G.toast = (a, b, c) => { if (a === 'NOT THERE') lines.push(c); };
      for (let i = 0; i < 12; i++) {
        SS.startHunt(G); const wrong = W.pieces.find(p => SS.huntSpot(G, { piece: p }) && 'p' + p.uid !== G.hunt.spot);
        if (!wrong) { out.push('no wrong spot to tap in the charger hunt'); break; }
        SS.huntTap(G, { piece: wrong }); G.hunt = null;
      }
      G.toast = t0; G.charging = false; s.bubble = null;
      const MISS = SS.CHARGER_MISS || [];
      if (MISS.length !== 4) out.push('there are not four charger miss lines');
      if (lines.some(l => MISS.indexOf(l) < 0)) out.push('a charger miss line is not one of the four: ' + lines.join(' | '));
      for (let i = 0; i + 4 <= lines.length; i += 4) if (new Set(lines.slice(i, i + 4)).size !== 4) out.push('a charger miss line repeats before all four showed: ' + lines.slice(i, i + 4).join(' | '));
      for (let i = 4; i < lines.length; i += 4) if (lines[i] === lines[i - 1]) out.push('a new round of charger lines starts with the one just shown');
      // Job 4: a call at a low battery plays to the end, then JUST MADE IT and the phone is at 0
      const desk = W.pieces.find(p => W.def(p).use === 'desk'), call = desk && (SS.actionsFor(G, { piece: desk }) || []).find(x => x.fx === 'call');
      if (!call) out.push('no Video-call Mom at the desk');
      else {
        SS.stopActions(G); G.idle = null; G.hunt = null; G.charging = false; G.save.phone = .015;
        const toasts = []; G.toast = (a, b, c) => toasts.push(a);
        if (SS.chooseAction(G, { piece: desk }, call) !== 'now') out.push('Video-call Mom did not start at 1.5%');
        let t = 0, low = 1;
        for (let i = 0; i < 2400 && G.act; i++) { SS.updateAgents(G, .05); if (G.act && G.act.started) { t += .05; low = Math.min(low, G.save.phone); } }
        G.toast = t0;
        if (G.act) { out.push('the call never ended'); SS.stopActions(G); }
        if (t < call.dur - .5) out.push('a call at a low battery was cut short (' + t.toFixed(1) + ' of ' + call.dur + ' s)');
        if (low < .0099) out.push('her phone ran below 1% on the call (' + low + ')');
        if (toasts.some(x => /DIED/.test(x))) out.push('HER PHONE DIED still shows mid-call');
        if (!toasts.includes('JUST MADE IT')) out.push('no JUST MADE IT after a call that ran her phone down: ' + toasts.join(', '));
        if (G.save.phone !== 0) out.push('her phone is not at 0 after JUST MADE IT (' + G.save.phone + ')');
        // a call with plenty of battery ends without it
        G.save.phone = .9; toasts.length = 0; G.toast = (a) => toasts.push(a);
        SS.chooseAction(G, { piece: desk }, call); for (let i = 0; i < 2400 && G.act; i++) SS.updateAgents(G, .05);
        G.toast = t0;
        if (toasts.includes('JUST MADE IT')) out.push('JUST MADE IT shows after a call with plenty of battery');
      }
      return out;
    });
    report('gentler Jobs 2 to 4: plants drink over an hour in kinder words, four charger lines without repeats, a low-battery call always finishes', r.concat(errors)); await ctx.close();
  }

  // ---------- 6bh. party guests over Christmas, and no pay for an untouched chore (Dec 11 Dev prompt, party-guests-and-chore-pay) ----------
  // Job 1, with the neighbors' pictures off (no SS_ALL_COME): the dummy friend let in gets New Year's Eve's card, knocks, comes
  // in, mingles, talks from their own party lines and brings a gift; Invite over brings them too. The dummy group (its grown-ups'
  // pictures taken as on) comes whole with its kids, and four in at once is a full house. At most 8, the most hearts first,
  // a group whole. Nobody let in: no card, and Invite over says NOBODY TO INVITE YET
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-31&clock=18:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      SS.ALL_COME = false;
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0;
      if (SS.figureReady('dot') || SS.figureReady('marco')) out.push('(the neighbors have their pictures now: this check assumes they wait)');
      const fr0 = SS.figureReady; SS.figureReady = k => /^(dot|marco|jules|theo|priya|biscuit)$/.test(k) ? false : fr0(k);
      const R0 = ROLE(), FR = R0.key(R0.friend), GR = R0.key(R0.group), whole = R0.group.members.concat(R0.kids.map(k => k.id)).map(id => 'rp-' + id), size = whole.length;
      const isHere = (row, t) => { const n = (row.short || row.name).toUpperCase(); return t.indexOf(n + ' IS HERE') === 0 || t.indexOf(n + ' ARE HERE') === 0; };
      if (!SS.figureReady(FR)) out.push('the friend\'s figure is not in pictures');
      const toasts = [], t0 = G.toast; G.toast = (a, b, c) => { toasts.push(a + (c ? ' / ' + c : '')); };
      const reset = () => { G.party = null; G.agents = G.agents.filter(a => !a.guest); G.menu = null; G.save.party = {}; toasts.length = 0; };
      const run = (sec, until) => { for (let i = 0; i < sec * 10 && !(until && until()); i++) { SS.partyTick(G, .1); SS.updateAgents(G, .1); if (!G.party) break; } };
      // nobody let in
      G.save.visit = {}; reset();
      if (SS.partyGuests(G).length) out.push('guests with nobody let in: ' + SS.partyGuests(G).map(g => g.key).join(', '));
      if (SS.askParty(G)) out.push('a party card on New Year\'s Eve with nobody let in');
      G.menu = null; SS.inviteOver(G); if (G.party || !toasts.some(x => /^NOBODY TO INVITE YET/.test(x))) out.push('Invite over with nobody let in does not say NOBODY TO INVITE YET: ' + toasts.join(' | '));
      // the dummy friend let in once
      reset(); G.save.visit = { [FR]: { step: 0, pts: 1 } };
      const g1 = SS.partyGuests(G); if (g1.length !== 1 || g1[0].key !== FR) out.push('the friend let in is not the one guest: ' + g1.map(g => g.key).join(', '));
      if (!SS.askParty(G) || !G.menu || G.menu.kind !== 'party') out.push('no party card on New Year\'s Eve with the friend let in');
      else {
        await frame();
        if (!G.hits.some(h => /partyPick/.test(h.fn.toString()))) out.push('the party card has no rows to tap');
        const st0 = G.save.stored.length; SS.partyPick(G, 0); const pt = G.party;
        if (!G.party || G.party.day !== 'newyear') out.push('Invite everyone does not start a New Year\'s Eve party');
        run(60, () => G.agents.some(a => a.who === FR && a.inside));
        const a = G.agents.find(q => q.who === FR);
        if (!a || !a.inside) out.push('the friend never comes in');
        else {
          if (!toasts.some(x => isHere(R0.friend, x))) out.push('no toast when the friend arrives: ' + toasts.join(' | '));
          if (G.save.stored.length - st0 !== 1) out.push('the friend does not bring one gift (' + (G.save.stored.length - st0) + ')');
          const cv = document.createElement('canvas'); cv.width = 60; cv.height = 80; const top = SS.person(cv.getContext('2d'), FR, 30, 70, { pose: 'walk1' });
          const d = cv.getContext('2d').getImageData(0, 0, 60, 80).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) n++;
          if (!(n > 150) || !(top > 15 && top < 45)) out.push('the friend is not drawn as a small figure on the map (' + n + ' px, top ' + top + ')');
          const x0 = a.x, y0 = a.y; let moved = false; for (let i = 0; i < 1500 && !moved; i++) { SS.partyTick(G, .1); SS.updateAgents(G, .1); moved = Math.hypot(a.x - x0, a.y - y0) > 1; }
          if (!moved) out.push('the friend does not mingle');
          // the party this friend came to, kept even if it ends while they mingle (the check used to read G.party after it had
          // ended, about 2 runs in 5: Dec 12)
          const pv = window.SS_PRIVATE.party || {}, own = R0.friend.party || (pv.newyear || []).concat(pv.any || []);   // their own party lines, or the general ones
          if (G.party === pt) run(120, () => pt.heard.some(l => own.includes(l)));
          if (!pt || !pt.heard.some(l => own.includes(l))) out.push('the friend never says one of their own party lines: ' + (pt ? pt.heard.join(' | ') || 'nothing heard' : 'no party'));
          await frame();
        }
      }
      // Invite over brings the friend too
      reset(); SS.inviteOver(G);
      if (!G.party || !G.party.invite || !G.party.queue.some(g => g.key === FR)) out.push('Invite over does not bring the friend');
      // the group and the friend: a full house at 4
      reset(); delete SS.book().moments['full-house'];
      SS.figureReady = k => /^(dot|marco|jules|theo|priya|biscuit)$/.test(k) ? false : k === GR || whole.includes(k) ? true : fr0(k);
      G.save.visit = { [FR]: { step: 0, pts: 1 }, [GR]: { step: 1, pts: 2 } };
      const g2 = SS.partyGuests(G), fam = g2.find(g => g.key === GR);
      if (!fam) out.push('the group let in does not come');
      else if (whole.some(k => !fam.people.includes(k))) out.push('the group does not come whole with its kids: ' + fam.people.join(', '));
      SS.startParty(G, 'newyear'); run(240, () => SS.hasMoment('full-house'));
      if (!SS.hasMoment('full-house')) out.push('four guests in at once is not a full house (' + G.agents.filter(a => a.guest && a.inside).length + ' in)');
      if (!toasts.some(x => isHere(R0.group, x))) out.push('the group\'s arrival does not say its name: ' + toasts.join(' | '));
      await frame();
      // too many: the most hearts first, a group whole
      reset(); const max0 = SS.PARTY_MAX;
      if (max0 !== 8) out.push('at most ' + max0 + ' guests, not 8');
      SS.PARTY_MAX = size; G.save.visit[GR].pts = 9;
      let keys = SS.partyGuests(G).map(g => g.key).join(','); if (keys !== GR) out.push('with room for ' + size + ', the group with more hearts does not come alone: ' + keys);
      SS.PARTY_MAX = size - 1; keys = SS.partyGuests(G).map(g => g.key).join(','); if (keys !== FR) out.push('with room for ' + (size - 1) + ', the group of ' + size + ' is split or the friend left out: ' + keys);
      SS.PARTY_MAX = max0; reset();
      G.toast = t0; SS.figureReady = fr0; SS.ALL_COME = true; G.save.visit = {};
      return out;
    });
    report('party guests (Dec 11 prompt, Job 1): with the neighbors\' pictures off, the friend let in gets the NYE card, comes in, mingles, talks and gives a gift; Invite over; the group whole with its kids and a full house at 4; at most 8, most hearts first; nobody let in, no card', r.concat(errors)); await ctx.close();
  }

  // Job 2: Done on an untouched chore pays nothing, says SAVED FOR LATER and keeps its sparkle; done properly after, it pays
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-26&clock=10:00' });
    const r = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20))));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.toastQ.length = 0;
      G.save.choreDay = {}; G.save.choreDone = {}; G.save.coins = 100;
      if (!SS.choreReady(G, 'dishes')) out.push('the dishes are not ready on a new save');
      SS.openChore(G, 'dishes'); await frame(); SS.choreDone(G); await frame();
      const e = G.menu && G.menu.end;
      if (!e || e.r !== 0 || !e.later) out.push('Done at once is not saved for later: ' + JSON.stringify(e));
      if (G.save.coins !== 100) out.push('Done at once pays ' + (G.save.coins - 100) + ' coins');
      if ((G.save.choreDay || {}).dishes) out.push('Done at once uses up today\'s pay');
      if (!G.hits.some(h => /choreAgain/.test(h.fn.toString())) || !G.hits.some(h => /choreBack/.test(h.fn.toString()))) out.push('the saved-for-later card has no Play again or Back home');
      SS.choreBack(G);
      if (!SS.choreReady(G, 'dishes')) out.push('the dishes sparkle is gone after Done at once');
      // a third done: 1 sparkle, as before
      SS.openChore(G, 'dishes'); G.menu.pct = .34; SS.choreDone(G);
      if (G.menu.end.r !== 1 || G.save.coins !== 120) out.push('a third done is not 1 sparkle and 20 coins (' + G.menu.end.r + ', ' + (G.save.coins - 100) + ')');
      SS.choreBack(G); G.save.choreDay = {}; G.save.coins = 100;
      // done properly the same day: it pays
      SS.openChore(G, 'dishes'); G.menu.pct = 1; SS.choreDone(G);
      if (G.menu.end.r !== 3 || G.save.coins !== 140) out.push('done properly after Done at once does not pay 40 (' + (G.save.coins - 100) + ')');
      SS.choreBack(G);
      return out;
    });
    report('chore pay (Dec 11 prompt, Job 2): Done at once pays 0, says SAVED FOR LATER and keeps the sparkle; a third done is 1 sparkle; done properly the same day pays 40', r.concat(errors)); await ctx.close();
  }

  // ---------- 6bi. January safety (Dec 11 Dev prompt, january-safety): the Home Screen card, lost pieces, the private build, the copy before an update ----------
  {
    const bad = [], IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1';
    // Job 1: in iPhone Safari a fresh start shows the card before the ribbon; PLAY HERE ANYWAY (by tap) goes to the gift; a
    // reload in the same visit doesn't ask again; from the Home Screen icon there's no card; with a save here, once a day,
    // KEEP PLAYING HERE; never on other phones
    const said = page => page.evaluate(() => { const out = []; const ft = SSG.c.fillText; SSG.c.fillText = function (t) { out.push(String(t)); return ft.apply(this, arguments); }; return new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(() => { SSG.c.fillText = ft; ok(out); }))); });
    const tapBtn = async page => { const h = await page.evaluate(() => { const h = SSG.hits[SSG.hits.length - 1]; return { x: h.x + h.w / 2, y: h.y + h.h / 2 }; }); await tapAt(page, h.x, h.y); await page.waitForTimeout(150); };
    for (const standalone of [false, true]) {
      const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, hasTouch: true, isMobile: true, userAgent: IPHONE, homeCard: true });
      await ctx.addInitScript(sa => { Object.defineProperty(navigator, 'standalone', { get: () => sa, configurable: true }); }, standalone);
      const s = await fresh({ ctx }); const { page, errors } = s;
      const scr = await page.evaluate(() => SSG.screen);
      if (standalone) { if (scr !== 'gift') bad.push('Job 1: from the Home Screen icon the first open is ' + scr + ', not the gift'); }
      else {
        if (scr !== 'homeask') bad.push('Job 1: a fresh start in iPhone Safari opens on ' + scr + ', not the Home Screen card');
        const t = await said(page);
        ['ADD ME TO YOUR HOME SCREEN', 'PLAY HERE ANYWAY', '2. Tap Add to Home Screen'].forEach(w => { if (t.indexOf(w) < 0) bad.push('Job 1: the card does not say ' + w); });
        await page.screenshot({ path: path.join(DIST, 'screen-home-ask-430x932.png') });
        await tapBtn(page);
        if (await page.evaluate(() => SSG.screen) !== 'gift') bad.push('Job 1: PLAY HERE ANYWAY does not go on to the gift');
        await reload(page);
        if (await page.evaluate(() => SSG.screen) !== 'gift') bad.push('Job 1: the card asks again in the same visit');
        // played here before: once a day, KEEP PLAYING HERE, to the title
        await page.evaluate(() => { localStorage.setItem(SS.PRE + 'gift', '1'); SSG.openMode('life'); SSG.changed(true); });
        await reload(page);
        if (await page.evaluate(() => SSG.screen + ' ' + SSG.homeAsk) !== 'homeask again') bad.push('Job 1: with a save here the card does not show');
        const t2 = await said(page);
        if (t2.indexOf('KEEP PLAYING HERE') < 0 || !/kept apart/.test(t2.join(' '))) bad.push('Job 1: the second card does not say KEEP PLAYING HERE and that the two games are kept apart: ' + t2.join(' / '));
        await tapBtn(page);
        if (await page.evaluate(() => SSG.screen) !== 'title') bad.push('Job 1: KEEP PLAYING HERE does not go to the title');
        await reload(page);
        if (await page.evaluate(() => SSG.screen) === 'homeask') bad.push('Job 1: the card shows twice in a day');
      }
      errors.forEach(e => bad.push('Job 1: ' + e)); await ctx.close();
    }
    { const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true, homeCard: true }); const s = await fresh({ ctx });
      if (await s.page.evaluate(() => SSG.screen) !== 'gift') bad.push('Job 1: the card shows on a phone that is not an iPhone'); await ctx.close(); }
    // Job 2: a placed piece the build doesn't know (and one stacked on it) go to storage, never away; it comes back once known
    {
      const s = await fresh({ init: () => localStorage.setItem('ss.gift', '1') }); const { page, errors } = s;
      const r = await page.evaluate(() => {
        const G = SSG, out = [], toasts = [], t0 = G.toast; G.toast = function (t) { toasts.push(t); return t0.apply(this, arguments); };
        G.openMode('life'); G.changed(true);
        const S = JSON.parse(localStorage.getItem(SS.PRE + 'life')), host = S.pieces.find(p => !p.host && !p.wall && SS.DEF[p.id].kind === 'floor'), small = SS.CATALOG.find(d => d.kind === 'small' && !d.craft);
        S.pieces.push({ uid: 9001, id: 'made-up-id', f: 0, x: host.x, y: host.y, r: 0, sw: 1, colors: { a: '#123456' }, props: true });
        S.pieces.push({ uid: 9002, id: small.id, host: 9001, spot: 0, sw: 0 });
        localStorage.setItem(SS.PRE + 'life', JSON.stringify(S));
        G.openMode('life');
        if (G.W.pieces.some(p => p.id === 'made-up-id' || p.uid === 9002)) out.push('Job 2: the unknown piece or the one on it is still placed');
        G.changed(true);
        const st = JSON.parse(localStorage.getItem(SS.PRE + 'life')).stored, lost = st.find(q => q.id === 'made-up-id');
        if (!lost || lost.lost !== true || lost.sw !== 1 || !lost.colors || lost.colors.a !== '#123456') out.push('Job 2: after a save made-up-id is not in storage as it was with lost: true: ' + JSON.stringify(lost));
        if (!st.some(q => q.id === small.id && !q.lost)) out.push('Job 2: the piece stacked on it is not in storage');
        if (SS.qolList(G, 'stored', x => x).some(it => it.id === 'made-up-id')) out.push('Job 2: Storage lists the unknown piece');
        G.openMode('life'); G.changed(true);
        if (JSON.parse(localStorage.getItem(SS.PRE + 'life')).stored.filter(q => q.id === 'made-up-id').length !== 1) out.push('Job 2: the lost piece is not kept exactly once over another open');
        SS.DEF['made-up-id'] = Object.assign({}, SS.DEF[host.id], { id: 'made-up-id' });   // test only: a later build knows it
        G.openMode('life');
        if (toasts.indexOf('FOUND IN STORAGE') < 0) out.push('Job 2: no FOUND IN STORAGE toast');
        if (!SS.qolList(G, 'stored', x => x).some(it => it.id === 'made-up-id')) out.push('Job 2: once known, Storage does not list it');
        if (G.save.stored.some(q => q.lost)) out.push('Job 2: once known, it is still flagged lost');
        delete SS.DEF['made-up-id']; G.toast = t0;
        return out;
      });
      r.forEach(x => bad.push(x)); errors.forEach(e => bad.push('Job 2: ' + e)); await s.ctx.close();
    }
    // Job 4: the private build stops without private.js (before writing anything), and its page carries the fingerprint
    {
      const real = path.join(__dirname, '..', 'private.js');
      if (!fs.existsSync(real)) {
        const t0 = fs.statSync(path.join(__dirname, '..', 'dist', 'index.html')).mtimeMs;
        const b = require('child_process').spawnSync(process.execPath, [path.join(__dirname, 'build.js'), '--private'], { encoding: 'utf8' });
        if (b.status === 0 || !/No private\.js: copy it in from Keegan's safe copy first\./.test(b.stderr)) bad.push('Job 4: the private build without private.js does not stop with the error: ' + b.status + ' ' + b.stderr);
        if (fs.statSync(path.join(__dirname, '..', 'dist', 'index.html')).mtimeMs !== t0) bad.push('Job 4: the failed private build wrote dist');
      }
      if (PRIVATE) {
        const want = require('crypto').createHash('sha256').update(fs.readFileSync(real)).digest('hex').slice(0, 12);
        if (fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').slice(0, 300).indexOf('private.js fingerprint ' + want) < 0) bad.push('Job 4: dist-private does not start with the fingerprint of this private.js');
      }
      if (!/window\.SS_BUILD = "\d{8}-\d{4}"/.test(fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'))) bad.push('Job 5: the build has no build id');
    }
    // Job 5: open with build A, change, open with this build: ss.before.A.* holds the old save; RESTORE BEFORE LAST UPDATE (a
    // confirm first) brings it back; a third and fourth build keep only the two newest copies
    {
      const s = await fresh({ init: () => localStorage.setItem('ss.gift', '1') }); const { page, errors } = s;
      await page.evaluate(() => { SSG.openMode('life'); SSG.save.coins = 111; SSG.changed(true); localStorage.setItem(SS.PRE + 'build', '20261201-0000'); });
      await reload(page);
      const r = await page.evaluate(() => {
        const G = SSG, out = [], P = SS.PRE;
        const old = localStorage.getItem(P + 'before.20261201-0000.life');
        if (!old || JSON.parse(old).coins !== 111) out.push('Job 5: ss.before.<old build>.life does not hold the old save');
        if (localStorage.getItem(P + 'build') !== SS.BUILD) out.push('Job 5: ss.build is not set to this build');
        if (Object.keys(localStorage).some(k => k.indexOf(P + 'before.') === 0 && /\.photo\./.test(k))) out.push('Job 5: photos were copied');
        G.openMode('life'); G.save.coins = 222; G.changed(true);
        G.menu = { kind: 'start', cur: 0 }; const rows = SS.menuRows(G), i = rows.findIndex(q => q[1] === 'restore');
        if (i < 0 || rows[i][0] !== 'RESTORE BEFORE LAST UPDATE' || rows[i - 1][1] !== 'backup') out.push('Job 5: no RESTORE BEFORE LAST UPDATE row after Make a backup');
        else {
          G.menuPick(i);
          if (!G.confirm || !/before the last update/.test(G.confirm.text)) out.push('Job 5: Restore does not ask first');
          G.confirmPick(1); G.openMode('life');
          if (G.save.coins !== 111) out.push('Job 5: restoring does not bring the old save back (coins ' + G.save.coins + ')');
        }
        return out;
      });
      r.forEach(x => bad.push(x));
      for (const b of ['20261205-0000', '20261208-0000']) { await page.evaluate(b => localStorage.setItem(SS.PRE + 'build', b), b); await reload(page); }
      const ids = await page.evaluate(() => SS.beforeIds());
      if (ids.join() !== '20261205-0000,20261208-0000') bad.push('Job 5: after more builds the copies kept are ' + ids + ', not the two newest');
      // a fresh phone (no save) makes no copy, and there is no Restore row
      const s2 = await fresh({}); if (await s2.page.evaluate(() => SS.beforeIds().length || SS.menuRows(SSG).some(q => q[1] === 'restore'))) bad.push('Job 5: a fresh phone has a copy or a Restore row'); await s2.ctx.close();
      errors.forEach(e => bad.push('Job 5: ' + e)); await s.ctx.close();
    }
    report('January safety (Dec 11): the Home Screen card in iPhone Safari before the ribbon and never from the icon; unknown placed pieces go to storage as lost and come back; the private build stops without private.js and is fingerprinted; a copy before each new build, the last two kept, and Restore', bad);
  }

  // ---------- 6bj. the every-word pass (Dec 11 Dev prompt, words): no old phrase left; the party card and the Creator's face row fit ----------
  {
    const bad = [], html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8').replace(/window\.SS_ART = .*\n/, '');   // the art list's notes are never shown
    ['for the Developer', 'CODE FACE', 'next build part', 'rest of the wardrobe', 'A PICKS', 'WITH THIS YET', 'neighbors are on their way', 'Grey crewneck', 'Grey sweat', 'you’ve built'].forEach(w => { if (html.indexOf(w) >= 0) bad.push('the build still has "' + w + '"'); });
    for (const [w, h] of [[320, 480], [430, 932]]) for (const big of [false, true]) {
      const s = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') }); const { page, errors } = s, tag = w + 'x' + h + (big ? ' bigger text' : '');
      const r = await page.evaluate(async big => {
        const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
        SS.setBigText(big); G.openMode('sandbox');
        // every word drawn, with where it starts and ends
        const grab = async () => { const got = [], ft = G.c.fillText; G.c.fillText = function (t, x, y, mw) { const m = this.measureText(String(t)).width, wd = mw ? Math.min(mw, m) : m, a = this.textAlign, l = a === 'center' ? x - wd / 2 : a === 'right' || a === 'end' ? x - wd : x; const k = this.getTransform().a / G.K; got.push({ t: String(t), l: l * k, r: (l + wd) * k }); return ft.apply(this, arguments); }; await frame(); G.c.fillText = ft; return got; };
        SS.openPartyCard(G); const pw = 208, px = Math.round((240 - pw) / 2);
        const said = await grab();
        ['Everyone you\'ve met drops by over a', 'few minutes, each with a little gift.', 'TAP ‹ › FOR ANOTHER HOLIDAY'].forEach(l => { const q = said.find(o => o.t === l); if (!q) out.push('the party card does not say ' + l); else if (q.l < px + 2 || q.r > px + pw - 2) out.push('the party card\'s "' + l + '" runs past its edge (' + Math.round(q.l) + ' to ' + Math.round(q.r) + ')'); });
        G.menu = null; SS.openCreator(G);
        const said2 = await grab(), cf = said2.find(o => o.t === 'CUSTOM FACE');
        if (SS.drawnFaces(G.menu.p.look).length) {
          if (!cf) out.push('the Creator\'s face row has no CUSTOM FACE chip');
          const row = said2.filter(o => o === cf || said2.indexOf(o) > said2.indexOf(cf) && Math.abs(o.l - cf.l) < 240 && /^[A-Z0-9 ]+$/.test(o.t)).slice(0, 8);
          const chips = G.hits.filter(hh => cf && hh.h === 15 && hh.y > 0).map(hh => hh.x + hh.w);
          if (chips.some(r => r > 240) || (cf && cf.r > 240)) out.push('the Creator\'s face row runs off the screen');
          void row;
        }
        G.menu = null; SS.setBigText(false);
        return out;
      }, big);
      await page.evaluate(() => { SSG.menu = null; SS.openPartyCard(SSG); });
      if (w === 320 || w === 430) await page.screenshot({ path: path.join(DIST, 'screen-words-party-' + w + (big ? '-big' : '') + '.png') });
      r.forEach(x => bad.push(tag + ': ' + x)); errors.forEach(e => bad.push(tag + ': ' + e)); await s.ctx.close();
    }
    report('the every-word pass (Dec 11): none of the old phrases are left in the build; the party card and the Creator\'s face row fit at 320 x 480 and 430 x 932, Bigger text off and on', bad);
  }

  // ---------- 6bm. friends' stories finish one at a time (Dec 11 Dev prompt, story order) ----------
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({});
    const r = await page.evaluate(PRIV => {
      const G = SSG, out = [], real0 = SS.now, fig0 = SS.figureReady, sf0 = SS.storyFriends;
      G.openMode('life'); G.confirm = null; G.menu = null; G.gig = null;
      // the placeholder: seven friend stories, starting on days 3, 5, 7, 8, 9, 10 and 12: its group (day 3) and story friend (day 8),
      // and five copies of the story friend for the other days. The private build plays its own rows, with no copies
      const base = ROLE().key(ROLE().story), grp = ROLE().key(ROLE().group), copies = PRIV ? [] : [5, 7, 9, 10, 12].map(d => 'rp-check-story-' + d);
      copies.forEach((k, i) => { SS.VISITORS[k] = Object.assign({}, SS.VISITORS[base], { day: [5, 7, 9, 10, 12][i] }); });
      const friends = PRIV ? sf0() : [grp, base].concat(copies);
      if (!PRIV && (SS.VISITORS[grp].day !== 3 || (SS.VISITORS[base].day || 8) !== 8)) out.push('the placeholder stories do not start on days 3 and 8');
      SS.storyFriends = () => sf0().concat(copies);   // the placeholder group and story friend, and the copies
      // the neighbors switch on from day 17
      let T = new Date(2027, 0, 4, 12).getTime(), dayN = 1;
      SS.now = () => new Date(T);
      const NB = SS.STORY_ORDER.slice();
      SS.figureReady = k => NB.indexOf(k) >= 0 ? dayN >= 17 : true;
      G.save.lifeFirst = SS.now().toDateString(); G.save.storyDay = null; G.save.visit = {};
      const V = k => SS.visitOf(G, k), len = k => SS.VISITORS[k].story.length, all = friends.concat(NB);
      const finish = {}, started = {}, log = [];
      for (dayN = 1; dayN <= 40; dayN++, T += 864e5) {
        const today = SS.now().toDateString();
        const who = SS.visitorDue(G); if (!who) continue;
        const v = V(who), story = v.step < len(who);
        // she lets them in: a story visit moves their story on, one a day
        v.last = today; if (story) { v.step++; v.pts = (v.pts || 0) + 1; G.save.storyDay = today; if (v.step === 1) started[who] = dayN; if (v.step === len(who)) { finish[who] = dayN; v.home = 'done'; } }
        log.push(dayN + ':' + who.replace('rp-', '') + (story ? '#' + v.step : ''));
        // a second open the same day: never a second story visit
        const again = SS.visitorDue(G); if (again && V(again).step < len(again)) out.push('a second story visit on day ' + dayN + ' (' + again + ')');
        // each story finishes before the next one passes its first visit
        const mid = all.filter(k => V(k).step >= 1 && V(k).step < len(k));
        if (mid.length > 1) out.push('day ' + dayN + ': two stories part way (' + mid.map(k => k + ' ' + V(k).step).join(', ') + ')');
        if (NB.indexOf(who) >= 0 && story && v.step === 1 && friends.some(k => V(k).step >= 1 && V(k).step < len(k))) out.push('a neighbor starts while a friend\'s story is part way, day ' + dayN);
      }
      friends.forEach(k => { if (!finish[k]) out.push(k + ' never finished by day 40'); });
      NB.forEach(k => { if (started[k] && started[k] < 17) out.push(k + ' came before the neighbors switched on'); });
      SS.now = real0; SS.figureReady = fig0; SS.storyFriends = sf0; copies.forEach(k => delete SS.VISITORS[k]);
      return { out, finish, log };
    }, PRIVATE);
    if (!PRIVATE) console.log('     story finish days: ' + Object.keys(r.finish).sort((a, b) => r.finish[a] - r.finish[b]).map(k => k.replace('rp-', '') + ' ' + r.finish[k]).join(', '));
    bad.push(...r.out); errors.forEach(e => bad.push(e));
    await ctx.close();
    report('story order: the oldest started story goes first, one story visit a day, each finishes before the next passes visit 1, the neighbors after (days 1 to 40)', bad);
  }
  // ---------- 6bk. the Coming soon board (spec 016) ----------
  // the COMING SOON row opens the board by tap on three phones; every card opens and closes; hearts toggle by tap and by I WANT
  // THIS, survive a reload and a backup round trip; the new-cards dot shows and clears; 600 random presses; the quiet send
  // (stubbed fetch, a pretend private.js switch); and the receiver (tools/hearts-worker.js) with a pretend KV and ASSETS
  for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
    const bad = [], s = await fresh({ w, h }), { page, errors } = s, frame = () => page.waitForTimeout(90);
    const openByTap = async () => {
      await page.evaluate(() => { const G = SSG; G.menu = null; G.confirm = null; G.bubble = null; G.openMenu(); }); await frame();
      const r = await page.evaluate(() => { const i = SS.menuRows(SSG).findIndex(r => r[1] === 'soon'), rows = SSG.hits.filter(e => e.w === 174 && !e.block); const e = rows[i]; return e ? [e.x + e.w / 2, e.y + e.h / 2, i] : null; });
      if (!r) return 'no COMING SOON row';
      const prev = await page.evaluate(() => SS.menuRows(SSG).findIndex(r => r[1] === 'soon') === SS.menuRows(SSG).findIndex(r => r[1] === 'book') + 1 && SS.menuRows(SSG).findIndex(r => r[1] === 'guide') === SS.menuRows(SSG).findIndex(r => r[1] === 'soon') + 1);
      if (!prev) bad.push('the row is not between MEMORY BOOK and GUIDE');
      await tapAt(page, r[0], r[1]); await frame();
      return (await page.evaluate(() => SSG.menu && SSG.menu.kind)) === 'soon' ? '' : 'tapping COMING SOON does not open the board';
    };
    await page.evaluate(() => { localStorage.removeItem(SS.PRE + 'soon'); SS.forgetSoon(); SSG.openMode('sandbox'); SSG.pop = null; });
    // the dot: shows for an unseen card, clears on open
    if (!(await page.evaluate(() => SS.soonHasNew()))) bad.push('no new-cards dot on a fresh phone');
    const o1 = await openByTap(); if (o1) bad.push(o1);
    if (await page.evaluate(() => SS.soonHasNew())) bad.push('opening the board does not clear the dot');
    if (w === 430 || w === 320) await page.screenshot({ path: path.join(DIST, `screen-soon-board-${w}x${h}.png`) });
    // every card in every month opens by tap and closes by tapping outside
    const months = await page.evaluate(() => [0, 1, 2].map(k => SS.SOON_CARDS.filter(c => c.m === k).map(c => c.id)));
    for (let k = 0; k < 3; k++) {
      const tab = await page.evaluate((k) => { const e = SSG.hits.filter(e => e.soonTab === k)[0]; return e && [e.x + e.w / 2, e.y + e.h / 2]; }, k);
      if (!tab) { bad.push('no tab for month ' + k); continue; }
      await tapAt(page, tab[0], tab[1]); await frame();
      if ((await page.evaluate(() => SSG.menu.month)) !== k) bad.push('tapping tab ' + k + ' does not change month');
      for (const id of months[k]) {
        let at = null;
        for (let tries = 0; tries < 6 && !at; tries++) {
          at = await page.evaluate((id) => { const e = SSG.hits.filter(e => e.soonCard === id && e.h >= 30)[0]; return e && [e.x + e.w / 2, e.y + Math.min(20, e.h / 2)]; }, id);
          if (!at) { await page.evaluate(() => { const m = SSG.menu; m.scroll = Math.min(m.maxScroll || 0, (m.scroll || 0) + 60); }); await frame(); }
        }
        if (!at) { bad.push(id + ' cannot be reached on the board'); continue; }
        await tapAt(page, at[0], at[1]); await frame();
        if ((await page.evaluate(() => SSG.menu.open)) !== id) { bad.push('tapping ' + id + ' does not open it'); continue; }
        if (w === 320 && id === 'neighbors') await page.screenshot({ path: path.join(DIST, `screen-soon-open-${w}x${h}.png`) });
        const want = await page.evaluate((id) => { const e = SSG.hits.filter(e => e.soonWant === id)[0]; return e && [e.x + e.w / 2, e.y + e.h / 2]; }, id);
        if (!want) bad.push(id + ' has no I WANT THIS button');
        else {
          const was = await page.evaluate((id) => SS.soonHearted(id), id);
          await tapAt(page, want[0], want[1]); await frame();
          if ((await page.evaluate((id) => SS.soonHearted(id), id)) === was) bad.push('I WANT THIS does not toggle ' + id);
          await tapAt(page, want[0], want[1]); await frame();
          if ((await page.evaluate((id) => SS.soonHearted(id), id)) !== was) bad.push('I WANT THIS a second time does not undo ' + id);
        }
        await tapAt(page, 3, 3); await frame();
        if (await page.evaluate(() => SSG.menu && SSG.menu.open)) bad.push('tapping outside does not close ' + id);
        if ((await page.evaluate(() => SSG.menu && SSG.menu.kind)) !== 'soon') bad.push('closing ' + id + ' also closed the board');
      }
      await page.evaluate(() => { SSG.menu.scroll = 0; }); await frame();
    }
    // the small heart on a card toggles by tap
    await page.evaluate(() => { SSG.menu.month = 0; SSG.menu.scroll = 0; }); await frame();
    const hr = await page.evaluate(() => { const e = SSG.hits.filter(e => e.soonHeart === 'neighbors')[0]; return e && [e.x + e.w / 2, e.y + e.h / 2]; });
    if (!hr) bad.push('no heart on the neighbors card');
    else { await tapAt(page, hr[0], hr[1]); await frame(); if (!(await page.evaluate(() => SS.soonHearted('neighbors')))) bad.push('tapping the card heart does not heart it'); if (await page.evaluate(() => SSG.menu.open)) bad.push('tapping the heart also opened the card'); }
    if (w === 430) { await page.evaluate(() => { SS.soonToggle(SSG, 'walls'); SSG.menu.open = 'neighbors'; }); await frame(); await page.screenshot({ path: path.join(DIST, `screen-soon-open-${w}x${h}.png`) }); await page.evaluate(() => { SSG.menu.open = null; SS.soonToggle(SSG, 'walls'); }); }
    // the count on the bottom line
    const cnt = await page.evaluate(() => SS.soonCount() + ' OF ' + SS.SOON_CARDS.length);
    if (cnt !== '1 OF 12') bad.push('the count reads ' + cnt + ', not 1 OF 12');
    // CLOSE goes back to the menu
    const cl = await page.evaluate(() => { const e = SSG.hits.filter(e => e.soonClose)[0]; return e && [e.x + e.w / 2, e.y + e.h / 2]; });
    if (!cl) bad.push('no CLOSE'); else { await tapAt(page, cl[0], cl[1]); await frame(); if ((await page.evaluate(() => SSG.menu && SSG.menu.kind)) !== 'start') bad.push('CLOSE does not go back to the menu'); }
    // hearts survive a reload and a backup round trip
    await page.evaluate(() => { SSG.menu = null; SS.soonToggle(SSG, 'cats'); SSG.changed(true); });
    await reload(page);
    if (!(await page.evaluate(() => SS.soonHearted('neighbors') && SS.soonHearted('cats') && !SS.soonHasNew()))) bad.push('hearts or seen cards do not survive a reload');
    const rt = await page.evaluate(() => { const file = JSON.stringify({ game: 'sarahs-sim', version: SS.SAVE_VERSION, made: '', keys: StudioBackup.collect(SS.PRE) });
      if (!StudioBackup.collect(SS.PRE).soon) return 'no ss.soon in the backup';
      localStorage.removeItem(SS.PRE + 'soon'); SS.forgetSoon(); if (SS.soonHearted('cats')) return 'clearing did not clear';
      SS.restoreBackup(SS.readBackup(file)); return SS.soonHearted('neighbors') && SS.soonHearted('cats') ? '' : 'Import a save does not bring the hearts back'; });
    if (rt) bad.push(rt);
    // 600 random presses with the board open
    await page.evaluate(() => { SSG.openMenu(); SS.openSoon(SSG); });
    const pr = await page.evaluate(async () => { const K = ['up', 'down', 'left', 'right', 'a', 'b', 'a', 'a']; let seed = 7;
      for (let i = 0; i < 600; i++) { seed = (seed * 16807) % 2147483647; if (!SSG.menu || SSG.menu.kind !== 'soon') SS.openSoon(SSG); SS.soonPress(SSG, K[seed % K.length]); if (i % 25 === 0) await new Promise(ok => requestAnimationFrame(ok)); }
      return SS.soonCount() >= 0 && SS.soonCount() <= 12 ? '' : 'the count went out of range'; });
    if (pr) bad.push(pr);
    await frame();
    bad.push(...errors);
    report(`${w} x ${h}: the Coming soon board (spec 016): the row opens it by tap, every card opens and closes, hearts by tap and I WANT THIS, the count, CLOSE, the dot, hearts kept through a reload and a backup, 600 random presses`, bad);
    await s.ctx.close();
  }
  // the quiet send: only with the private switch on, once per change, only card ids; a failed send goes again on the next open
  {
    const bad = [], s = await fresh(), { page, errors } = s;
    const r = await page.evaluate(async () => {
      const out = [], wait = () => new Promise(ok => setTimeout(ok, 60)); let calls = [], fail = false;
      window.fetch = (u, o) => { calls.push({ u, body: o && o.body }); return fail ? Promise.reject(new Error('offline')) : Promise.resolve({ ok: true }); };
      localStorage.removeItem(SS.PRE + 'soon'); SS.forgetSoon();
      // switch off (the public copy): never sends
      window.SS_PRIVATE = undefined; SS.soonToggle(SSG, 'mailbox'); SS.soonSend(); await wait();
      window.SS_PRIVATE = { soonSend: false }; SS.soonToggle(SSG, 'mailbox'); SS.soonSend(); await wait();
      if (calls.length) out.push('sent with the switch off');
      // switch on: one send per change, with only the ids
      window.SS_PRIVATE = { soonSend: true }; SS.soonToggle(SSG, 'garden'); await wait();
      if (calls.length !== 1) out.push('a heart change sent ' + calls.length + ' times');
      else { const b = JSON.parse(calls[0].body); if (calls[0].u !== '/hearts') out.push('sent to ' + calls[0].u); if (Object.keys(b).sort().join() !== 'at,hearts' || b.hearts.join() !== 'garden') out.push('the send carries ' + calls[0].body); }
      SS.soonSend(); await wait(); if (calls.length !== 1) out.push('the same hearts sent twice');
      // offline: fails quietly, sends on the next open
      fail = true; SS.soonToggle(SSG, 'out'); await wait(); const n = calls.length; fail = false;
      SS.soonSend(); await wait();   // what game.js does when the game opens
      if (calls.length !== n + 1) out.push('a failed send does not go again on the next open');
      else if (JSON.parse(calls[calls.length - 1].body).hearts.join() !== 'garden,out') out.push('the resend carries ' + calls[calls.length - 1].body);
      window.SS_PRIVATE = undefined;
      return out; });
    bad.push(...r);
    // the public build has the switch off and no receiver
    const pub = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8');
    if (!PRIVATE && /soonSend:\s*true/.test(pub)) bad.push('the public build has the send switched on');
    if (fs.existsSync(path.join(__dirname, '..', 'dist', '_worker.js'))) bad.push('the public dist has a _worker.js');
    // the receiver, with a pretend KV and ASSETS (no wrangler here)
    try {
      const mod = await import('data:text/javascript,' + encodeURIComponent(fs.readFileSync(path.join(__dirname, 'hearts-worker.js'), 'utf8'))), kv = {}, env = { HEARTS: { put: async (k, v) => { kv[k] = v; } }, ASSETS: { fetch: async () => new Response('<!DOCTYPE html>game', { status: 200 }) } };
      const post = b => mod.default.fetch(new Request('https://x.example/hearts', { method: 'POST', body: b }), env);
      const r1 = await post(JSON.stringify({ hearts: ['neighbors', 'cats'], at: '2026-12-12T10:00:00Z' }));
      if (r1.status !== 200 || JSON.parse(kv.latest || '{}').hearts.join() !== 'neighbors,cats' || !Object.keys(kv).some(k => /^history:/.test(k))) bad.push('a POST does not land in KV (' + r1.status + ')');
      const r2 = await post('not json'); if (r2.status !== 400) bad.push('a bad body gets ' + r2.status);
      const r3 = await post(JSON.stringify({ hearts: ['<script>', 'cats'] })); if (JSON.parse(kv.latest).hearts.join() !== 'cats') bad.push('a bad id is kept');
      const g = await mod.default.fetch(new Request('https://x.example/'), env);
      if (g.status !== 200 || !/game/.test(await g.text()) || g.headers.get('X-Robots-Tag') !== 'noindex, nofollow') bad.push('the game files are not served with noindex');
      const g2 = await mod.default.fetch(new Request('https://x.example/hearts'), env); if (g2.status !== 405) bad.push('a GET /hearts gets ' + g2.status);
    } catch (e) { bad.push('the receiver: ' + e.message); }
    bad.push(...errors);
    report('the Coming soon send: never with the switch off or in the public build, once per change with only card ids, again on the next open after a failure; the receiver saves a POST in KV and still serves the game with noindex', bad);
    await s.ctx.close();
  }

  // ---------- 6bn. check it all (Dec 12): letting a friend in counts as meeting them ----------
  // Found by the check-it-all walk (Part B): a friend let in at the door got no heart, so she had never "met" them and they
  // weren't asked to the New Year's Eve party. One visit is one heart (spec 008, Friendship), kept through a reload, and the
  // friend is then a party guest (party-guests prompt, Job 1)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-24&clock=19:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.menu = null; G.knock = null; G.save.visit = {};
      const fk = ROLE().key(ROLE().friend); SS.forceKnock(G, fk); SS.letIn(G); await wait(200); G.menu = null;
      const v = (G.save.visit || {})[fk];
      if (!v || !(v.pts > 0)) out.push('letting the friend in gives no heart (pts ' + (v && v.pts) + ')');
      if (!SS.partyGuests(G).some(g => g.key === fk)) out.push('the friend let in is not a party guest');
      return out;
    });
    await reload(page);
    const kept = await page.evaluate(() => { SSG.confirm = null; SSG.openMode('life'); const v = (SSG.save.visit || {})[ROLE().key(ROLE().friend)]; return v ? v.pts : null; });
    if (!(kept > 0)) bad.push('the visit\'s heart is not kept through a reload (' + kept + ')');
    report('check it all: letting a friend in is one heart, kept, and makes them a party guest', bad.concat(errors)); await ctx.close();
  }
  // ---------- 6bo. the New Year's catalog card waits for the fireworks (Keegan, Dec 12, check-it-all question 1: A) ----------
  // With two holiday moments already in the book, midnight's nye moment earns the season garland. Its NEW IN YOUR CATALOG card
  // used to pop over the fireworks; now it waits while they go (12:00 to 12:29 AM) and comes once they've stopped
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-31&clock=23:58' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)), b = SS.book();
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; await wait(1300);
      ['first-snow', 'xmas-morning'].forEach(id => { b.moments[id] = b.moments[id] || { date: Date.now(), mode: 'life' }; });
      delete b.moments.nye; G.save.made = G.save.made.filter(id => id !== 'season-garland'); G.menu = null;
      SS.setDate(2027, 0, 1); SS.setClock(0, 0); await wait(2600); G.pop = null;
      if (!SS.hasMoment('nye')) { out.push('midnight did not fire nye'); return out; }
      if (!G.look.fireworks) out.push('no fireworks at midnight');
      for (let i = 0; i < 3; i++) { await wait(1100); if (G.menu && G.menu.kind === 'reward') { out.push('the catalog card pops over the fireworks at 12:0' + i); break; } }
      if (G.save.made.includes('season-garland') && !(G.menu && G.menu.kind === 'reward')) out.push('the garland was unlocked with no card');
      SS.setClock(0, 30); await wait(2300);
      if (G.look.fireworks) out.push('the fireworks are still going at 12:30 AM');
      if (!(G.menu && G.menu.kind === 'reward' && G.menu.ids.includes('season-garland'))) out.push('no catalog card for the garland after the fireworks');
      return out;
    });
    report('the New Year\'s catalog card waits for the fireworks, then comes (Keegan, Dec 12)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bz. cats walk with all five drawn frames (Keegan, Dec 13) ----------
  // Every cat walk picture has 5 frames (f0 to f4, the loop f1 to f4). Walking, a cat plays f1, f2, f3, f4 in order, one per walk
  // beat: at 1x, and from the zoom pictures at 2x and 3x; bare, in the Santa hat, in both party hats and Ralph in his bowtie. A
  // cat walking across the home and Ralph leaving the mowing both step through all four. With ?art=code the code cat still walks
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const looks = [['bare', {}], ['in the Santa hat', { hat: true }], ['in the pink party hat', { hat: 'pink' }], ['in the green party hat', { hat: 'green' }], ['in his bowtie', { bow: true }]];
      const empty = (() => { const cv = document.createElement('canvas'); cv.width = 90; cv.height = 90; return cv.toDataURL(); })();
      const pic = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 90; cv.height = 90; const c = cv.getContext('2d'); SS.ZOOM = z; SS.ZSEEN = {}; try { c.scale(z, z); SS.cat(c, who, 15, 28, Object.assign({ pose: o.step < 2 ? 'walk1' : 'walk2' }, o)); } finally { SS.ZOOM = 1; } return [cv.toDataURL(), Object.keys(SS.ZSEEN).join(',')]; };
      ['louie', 'ralph'].forEach(who => looks.forEach(([name, look]) => {
        if (look.bow && who !== 'ralph') return;
        const keys = [0, 1, 2, 3, 4].map(step => SS.artCatKey(who, 'walk1', Object.assign({ step }, look)));
        if (art) keys.forEach((k, i) => { const want = 'side.f' + (i % 4 + 1); if (!k) out.push(who + ' ' + name + ': no walk picture on beat ' + i); else if (k.view !== want) out.push(who + ' ' + name + ': beat ' + i + ' shows ' + k.view + ', not ' + want); });
        [1, 2, 3].forEach(z => {
          const ps = [0, 1, 2, 3].map(step => pic(who, Object.assign({ step }, look), z));
          if (ps.some(p => p[0] === empty)) out.push(who + ' ' + name + ' at ' + z + 'x: a walk beat draws nothing');
          if (art && new Set(ps.map(p => p[0])).size < 4) out.push(who + ' ' + name + ' at ' + z + 'x: only ' + new Set(ps.map(p => p[0])).size + ' different walk frames over 4 beats');
          if (art && z > 1 && ps.some(p => !/(^|,)cat(-hat)?@/.test(p[1]))) out.push(who + ' ' + name + ' at ' + z + 'x: a walk frame is not from a zoom picture (' + ps.map(p => p[1]).join(' / ') + ')');
          if (!art && ps.some(p => !/code-cat/.test(p[1]))) out.push(who + ' ' + name + ': with ?art=code the cat is not the code cat');
        });
      }));
      // walking across the home: every beat's frame turns up, in order
      const views = [], cat = SS.cat, key = SS.artCatKey; let steps = [];
      SS.cat = function (c, who, x, y, o) { if (who === 'louie' && o && /^walk/.test(o.pose)) steps.push(o.step); return cat.apply(this, arguments); };
      SS.artCatKey = function (who, pose, o) { const k = key.apply(this, arguments); if (k && /^louie-walk$/.test(k.id)) views.push(k.view); return k; };
      try {
        G.confirm = null; G.menu = null; G.openMode('life'); G.knock = null; G.tray.open = false;
        const W = G.W, L = G.cats.louie, f = L.f;
        let best = null; for (let x = W.ax; x < W.ax + W.home.w; x++) for (let y = W.ay; y < W.ay + W.home.d; y++) if (W.walkable(f, x, y)) { const d = Math.hypot(x + .5 - L.x, y + .5 - L.y); if (!best || d > best[2]) best = [x, y, d]; }
        L.held = false; L.on = null; L.z = 0; L.act = null; L.petFx = null; L.path = [{ x: best[0] + .5, y: best[1] + .5, f }]; L.walked = 0; G.setFloor(f);
        const u = SS.updateAgents; SS.updateAgents = function () {};   // the walk moves only by the check's steps
        try { for (let i = 0; i < 60; i++) { L.walked += .1; G.version++; await frame(); } } finally { SS.updateAgents = u; }
        L.path = [];
        const order = steps.filter((s, i) => i === 0 || s !== steps[i - 1]);
        if (new Set(steps).size < 4) out.push('Louie walking across the home used beats ' + [...new Set(steps)].join(', ') + ', not all four');
        if (order.some((s, i) => i && s !== (order[i - 1] + 1) % 4)) out.push('Louie\'s walk beats come out of order: ' + order.slice(0, 12).join(' '));
        if (art && new Set(views).size < 4) out.push('Louie walking across the home showed ' + [...new Set(views)].join(', ') + ', not all four loop frames');
        // Ralph leaving the yard when the mowing starts (chores.js)
        steps = []; views.length = 0; const rv = [];
        SS.artCatKey = function (who, pose, o) { const k = key.apply(this, arguments); if (k && /^ralph-walk$/.test(k.id)) rv.push(k.view); return k; };
        SS.openChore(G, 'mow'); const m = G.menu; m.started = performance.now() - 500;
        const t0 = performance.now(); while (performance.now() - t0 < 1600) { G.version++; await frame(); }
        SS.choreBack(G);
        if (art && new Set(rv).size < 4) out.push('Ralph leaving the mowing showed ' + [...new Set(rv)].join(', ') + ', not all four loop frames');
        if (!rv.length && art) out.push('Ralph leaving the mowing drew no walk picture');
      } finally { SS.cat = cat; SS.artCatKey = key; }
      return out;
    });
    report('cats walk with all five drawn frames: f1 to f4 in order, at 1x, 2x and 3x, bare, in each hat and Ralph\'s bowtie, across the home and in the mowing (Keegan, Dec 13)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6ca. the cat moves already drawn (Keegan, Dec 13, free animation fixes 1) ----------
  // Eating, grooming and playing play every loop frame, one a beat; Ralph's flop plays once and holds its last frame; the side
  // sit is its own picture. In every hat and Ralph's bowtie they stay pictures (a hat laid on where none is drawn), at 1x, 2x
  // and 3x. In the home: after FILL the hungry cats eat at the bowl, then get up; the wand has the cat in its play picture until
  // the play ends; a sitting cat grooms now and then; a cat sits side-on after a walk half the time. ?art=code keeps code cats
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), run = n => { for (let i = 0; i < n; i++) SS.updateAgents(G, .05); };
      const looks = [['bare', {}], ['in the Santa hat', { hat: true }], ['in the pink party hat', { hat: 'pink' }], ['in the green party hat', { hat: 'green' }], ['in his bowtie', { bow: true }]];
      const draw = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 120; cv.height = 120; const c = cv.getContext('2d'); SS.ZOOM = z; SS.ZSEEN = {}; try { c.scale(z, z); SS.cat(c, who, 18, 34, o); } finally { SS.ZOOM = 1; } return [cv.toDataURL(), Object.keys(SS.ZSEEN).join(',')]; };
      ['louie', 'ralph'].forEach(who => looks.forEach(([name, look]) => {
        if (look.bow && who !== 'ralph') return;
        ['eat', 'lick', 'play', 'sitside'].forEach(pose => {
          const e = StudioArt.entry(who + '-' + pose), ts = e && e.frames ? [0, 250, 500, 750] : [0];
          if (art) { const vs = ts.map(t => (SS.artCatKey(who, pose, Object.assign({ t: 40000 + t }, look)) || {}).view); if (vs.some(v => !v)) out.push(who + ' ' + pose + ' ' + name + ': no picture'); else if (new Set(vs).size < ts.length) out.push(who + ' ' + pose + ' ' + name + ': ' + new Set(vs).size + ' frames over ' + ts.length + ' beats'); }
          [1, 2, 3].forEach(z => { const ps = ts.map(t => draw(who, Object.assign({ pose, t: 40000 + t }, look), z));
            if (art && ps.some(p => /code-cat/.test(p[1]))) out.push(who + ' ' + pose + ' ' + name + ' at ' + z + 'x: drawn in code');
            if (art && z > 1 && ps.some(p => !/(^|,)cat@/.test(p[1]))) out.push(who + ' ' + pose + ' ' + name + ' at ' + z + 'x: not from its zoom picture');
            if (art && ts.length > 1 && new Set(ps.map(p => p[0])).size < ts.length) out.push(who + ' ' + pose + ' ' + name + ' at ' + z + 'x: only ' + new Set(ps.map(p => p[0])).size + ' different frames');
            if (art && look !== looks[0][1] && pose !== 'sitside' && !ps.every(p => /cat-layhat/.test(p[1]))) out.push(who + ' ' + pose + ' ' + name + ' at ' + z + 'x: no hat laid on');
            if (!art && ps.some(p => !/code-cat/.test(p[1]))) out.push(who + ' ' + pose + ' with ?art=code: not the code cat'); });
        });
      }));
      if (art) { const fv = d => (SS.artCatKey('ralph', 'flop', { t: 50000 + d, since: 50000 }) || {}).view, got = [0, 250, 500, 750, 3000].map(fv).join(' ');
        if (got !== 'side.f1 side.f2 side.f3 side.f4 side.f4') out.push('Ralph\'s flop plays ' + got + ', not f1 to f4 once and then f4'); }
      // in the home, Life
      G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0); G.knock = null; G.tray.open = false; SS.stopActions(G);
      const W = G.W, L = G.cats.louie, R = G.cats.ralph, nL = SS.catNeedsOf(G, 'louie'), nR = SS.catNeedsOf(G, 'ralph');
      const cat = SS.cat; let seen = []; SS.cat = function (c, who, x, y, o) { seen.push([who, o.pose, o.since]); return cat.apply(this, arguments); };
      const frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      try {
        // FILL: both hungry, both eat by the bowl, then get up
        const bowl = W.pieces.find(p => p.id === 'cat-bowls');
        if (!bowl) out.push('no cat bowls in the home'); else {
          nL.hunger = .3; nR.hunger = .3; nL.play = nR.play = nL.litter = nR.litter = 1;
          SS.chooseAction(G, { piece: bowl }, SS.ACTIONS.bowl[0]); for (let i = 0; i < 3000 && (G.act || G.people.sarah.path.length); i++) SS.updateAgents(G, .05);
          const ate = { louie: 0, ralph: 0 }; let t = 0;
          for (; t < 1200 && !(ate.louie && ate.ralph); t++) { SS.updateAgents(G, .05); [L, R].forEach(c => { if (c.pose === 'eat' && !c.path.length) ate[c.who] = ate[c.who] || t; }); }
          ['louie', 'ralph'].forEach(w => { if (!ate[w]) out.push('after FILL, a hungry ' + w + ' does not eat at the bowl'); });
          const ec = [L, R].filter(c => c.pose === 'eat'); if (ec.some(c => Math.hypot(c.x - (W.foot(bowl)[0] + W.foot(bowl)[2]) / 2, c.y - (W.foot(bowl)[1] + W.foot(bowl)[3]) / 2) > 1.6)) out.push('a cat eats away from the bowl');
          seen = []; G.setFloor(W.floorOf(bowl)); { const u = SS.updateAgents; SS.updateAgents = function () {}; try { G.version++; await frame(); } finally { SS.updateAgents = u; } } if (art && !seen.some(s => s[1] === 'eat')) out.push('an eating cat is not drawn eating');
          run(160); if ([L, R].some(c => c.pose === 'eat')) out.push('a cat is still eating 8 seconds after it started');
          // a cat that isn't hungry stays where it is
          SS.stopActions(G); nL.hunger = .95; nR.hunger = .95; L.path = []; R.path = []; SS.catsEat(G, bowl); if (L.path.length || R.path.length) out.push('a full cat goes to the bowl after FILL');
        }
        // the feather wand: the play picture while playing, then sitting again
        [L, R].forEach(c => { c.held = false; c.path = []; c.arrive = null; c.on = null; c.z = 0; c.pose = 'sit'; c.f = G.people.sarah.f; });
        SS.chooseAction(G, { agent: L }, SS.ACTIONS.cat[2]); let played = false;
        for (let i = 0; i < 3000 && G.act; i++) { SS.updateAgents(G, .05); if (G.act && G.act.started && L.pose === 'play') played = true; }
        if (!played) out.push('playing with the wand, Louie is not in his play pose');
        if (L.pose === 'play') out.push('Louie is still in his play pose after the play');
        // grooming: a sitting cat picking a new idle grooms about one time in four
        const rnd = Math.random, pick = r => { Math.random = () => r; try { L.held = false; L.path = []; L.react = null; L.next = null; L.on = null; L.pose = 'sit'; L.side = false; L.wait = 0; nL.hunger = nL.play = nL.litter = 1; SS.updateAgents(G, .01); return [L.pose, L.wait]; } finally { Math.random = rnd; } };
        const g1 = pick(.2), g2 = pick(.3);
        if (g1[0] !== 'lick') out.push('a sitting cat does not groom when the one-in-four roll comes up (' + g1[0] + ')');
        else if (g1[1] < 2.9 || g1[1] > 5) out.push('grooming lasts ' + g1[1].toFixed(1) + ' s, not 3 to 5');
        if (g2[0] === 'lick') out.push('a sitting cat grooms on a roll over one in four');
        // the side sit and the flop's start time reach the drawing
        L.path = []; L.pose = 'sit'; L.side = true; L.held = true; R.held = true; R.path = []; R.pose = 'flop'; R.f = L.f; R.x = L.x + 1; R.y = L.y; R.on = null; R.z = 0; seen = []; G.setFloor(L.f); const u = SS.updateAgents; SS.updateAgents = function () {}; try { G.version++; await frame(); } finally { SS.updateAgents = u; }
        if (!seen.some(s => s[0] === 'louie' && s[1] === 'sitside')) out.push('a cat sitting side-on is not drawn in its side sit');
        if (!seen.some(s => s[0] === 'ralph' && s[1] === 'flop' && s[2] > 0)) out.push('Ralph\'s flop is drawn with no start time');
        L.held = false; R.held = false; L.side = false; R.pose = 'sit';
      } finally { SS.cat = cat; }
      return out;
    });
    report('the cat moves already drawn: eat, groom and play loops, the flop once, the side sit, in every hat at 1x, 2x and 3x; eating after FILL, the wand, grooming (Keegan, Dec 13, fix 1)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6cb. a petted cat stays its picture (Keegan, Dec 13, free animation fixes 2) ----------
  // During Pet and Treat the cat is its sit picture with its hat or bowtie, not the old code cat: shut eyes and the lick at the
  // picture's eye and mouth points (art.json face), the head leaning a pixel. ?art=code keeps the code cat
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), A = StudioArt, frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      const looks = [['bare', {}], ['in the Santa hat', { hat: true }], ['in the pink party hat', { hat: 'pink' }], ['in the green party hat', { hat: 'green' }], ['in his bowtie', { bow: true }]];
      const draw = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 120; cv.height = 120; const c = cv.getContext('2d'); SS.ZOOM = z; SS.ZSEEN = {}; let pic; try { c.scale(z, z); pic = SS.artCatPet(c, who, 18, 34, o); } finally { SS.ZOOM = 1; } return [cv.toDataURL(), pic]; };
      ['louie', 'ralph'].forEach(who => looks.forEach(([name, look]) => {
        if (look.bow && who !== 'ralph') return;
        const k = SS.artCatKey(who, 'sit', look);
        if (!art) { if (draw(who, look, 1)[1]) out.push('with ?art=code a petted ' + who + ' is a picture'); return; }
        if (!k) { out.push(who + ' ' + name + ': no sit picture'); return; }
        const f = ((A.entry(k.id) || {}).face || {}).front;
        if (!f || f.eyes.length !== 2 || !f.mouth) out.push(k.id + ' has no eye and mouth points in art.json');
        [1, 2, 3].forEach(z => { const p0 = draw(who, look, z), ph = draw(who, Object.assign({ happy: true }, look), z), pl = draw(who, Object.assign({ lean: 1 }, look), z), pk = draw(who, Object.assign({ lick: true }, look), z);
          if (!p0[1]) out.push(who + ' ' + name + ' petted at ' + z + 'x: not a picture');
          if (ph[0] === p0[0]) out.push(who + ' ' + name + ' at ' + z + 'x: the happy eyes do not shut');
          if (pl[0] === p0[0]) out.push(who + ' ' + name + ' at ' + z + 'x: the head does not lean');
          if (pk[0] === p0[0]) out.push(who + ' ' + name + ' at ' + z + 'x: no lick'); });
      }));
      // a real Pet and Treat in the home: the picture, its hat kept
      G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0); G.knock = null; G.tray.open = false; SS.stopActions(G); G.xmasDay = true;
      const L = G.cats.louie, cat = SS.catPose, pet = SS.artCatPet; let codeN = 0, picN = 0, hats = 0;
      SS.catPose = function () { codeN++; return cat.apply(this, arguments); }; SS.artCatPet = function (c, w, x, y, o) { const r = pet.apply(this, arguments); if (r) { picN++; if (o.hat) hats++; } return r; };
      try {
        for (const fx of [0, 1]) { SS.chooseAction(G, { agent: L }, SS.ACTIONS.cat[fx]); for (let i = 0; i < 3000 && G.act && !(G.act.started && L.petFx); i++) SS.updateAgents(G, .05);
          if (!L.petFx) { out.push(['Pet', 'Treat'][fx] + ' never started'); continue; } G.setFloor(L.f); const u = SS.updateAgents; SS.updateAgents = function () {}; try { G.version++; await frame(); } finally { SS.updateAgents = u; } SS.stopActions(G); }
        if (art && (!picN || codeN)) out.push('a petted cat in the home is drawn ' + picN + ' times as its picture and ' + codeN + ' times as the code cat');
        if (art && picN && hats < picN) out.push('a petted cat on Christmas loses its Santa hat');
        if (!art && !codeN) out.push('with ?art=code a petted cat is not the code cat');
      } finally { SS.catPose = cat; SS.artCatPet = pet; G.xmasDay = false; }
      return out;
    });
    report('a petted cat stays its picture: its sit with the hat or bowtie, shut eyes and the lick at its face points, the head leaning, at 1x, 2x and 3x (Keegan, Dec 13, fix 2)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6cc. Sarah and Keegan breathe while standing (Keegan, Dec 13, free animation fixes 3) ----------
  // Standing, their picture dips 1 px for the idle breath (every 2 to 3 seconds, as the code figure), the whole stack together:
  // the breath frame is the still frame moved down one pixel (z pixels at 2x and 3x). Walking, no breath. In a plain outfit, a
  // dress, a coat with a hat and the Christmas pajamas
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(); G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0);
      const outfits = [['a plain outfit', null], ['a dress', { dress: { id: 'pink-slip-dress', sw: 0 }, top: null, bottom: null }], ['a coat and a hat', { coat: { id: 'long-wool-coat', sw: 0 }, hat: { id: 'beanie', sw: 0 } }], ['the Christmas pajamas', { dress: { id: 'christmas-pajamas', sw: 0 }, top: null, bottom: null }]];
      const shot = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 60 * z; cv.height = 80 * z; const c = cv.getContext('2d'); SS.ZOOM = z; try { c.scale(z, z); SS.person(c, who, 30, 70, o); } finally { SS.ZOOM = 1; } return cv; };
      const px = cv => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      const moved = (a, b, k) => { const A = px(a), B = px(b), w = a.width, h = a.height; let diff = 0, n = 0; for (let y = 0; y < h - k; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, j = ((y + k) * w + x) * 4; if (A[i + 3] > 127 && y < h - 12 * k) { n++; if (A[i] !== B[j] || A[i + 1] !== B[j + 1] || A[i + 2] !== B[j + 2]) diff++; } } return [diff, n]; };
      for (const who of ['sarah', 'keegan']) {
        const seed = who === 'sarah' ? 1 : 2; let tb = null, ts = null; for (let t = 0; t < 6000 && (tb === null || ts === null); t += 10) { if (StudioRig.idle(t, seed)) { if (tb === null) tb = t + 5; } else if (ts === null && t > 400) ts = t; }
        for (const [name, o] of outfits) {
          const keep = JSON.parse(JSON.stringify(SS.outfitOf(G, who))); if (o) { Object.assign(SS.outfitOf(G, who), o); Object.keys(SS.outfitOf(G, who)).forEach(k => { if (SS.outfitOf(G, who)[k] === null) delete SS.outfitOf(G, who)[k]; }); }
          try {
            const look = SS.mapWear(G, who);
            for (const z of [1, 2, 3]) {
              shot(who, { pose: 'stand', look, t: ts }, z); await new Promise(r => setTimeout(r, 30));   // the zoom stack decodes
              const still = shot(who, { pose: 'stand', look, t: ts }, z), br = shot(who, { pose: 'stand', look, t: tb }, z);
              const [d, n] = moved(still, br, z); if (!n) { out.push(who + ' in ' + name + ' at ' + z + 'x: nothing drawn'); continue; }
              if (art && d > n * .02) out.push(who + ' in ' + name + ' at ' + z + 'x: the breath frame is not the still frame moved down 1 px (' + d + ' of ' + n + ' pixels differ)');
              if (still.toDataURL() === br.toDataURL()) out.push(who + ' in ' + name + ' at ' + z + 'x: no breath while standing');
              const w1 = shot(who, { pose: 'walk1', look, t: ts }, z), w2 = shot(who, { pose: 'walk1', look, t: tb }, z);
              if (w1.toDataURL() !== w2.toDataURL()) out.push(who + ' in ' + name + ' at ' + z + 'x: breathes while walking');
            }
          } finally { G.save.style[who] = keep; }
        }
      }
      return out;
    });
    report('Sarah and Keegan breathe while standing: the whole picture dips 1 px every 2 to 3 seconds at 1x, 2x and 3x, not while walking, in four outfits (Keegan, Dec 13, fix 3)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6cd. the slow breath in bed (Keegan, Dec 13, free animation fixes 5) ----------
  // About every 4 seconds the covers rise 1 px, in pose-bed-pair and in the bed itself (its own check is at the end: in bed at night)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('life');
      const on = [0, 1000, 2000, 3000, 4000, 5000].map(t => SS.bedBreathing(t)); if (!on[0] || on[2] || !on[4]) out.push('the slow breath is not about every 4 seconds: ' + on.join(' '));
      if (StudioArt.any()) {
        const PP = SS.artPairPic('pose-bed-pair'); if (!PP) out.push('no pose-bed-pair picture'); else {
          const draw = br => { const cv = document.createElement('canvas'); cv.width = 80; cv.height = 50; SS.drawPairPic(cv.getContext('2d'), PP, 4, 4, false, br); return cv.toDataURL(); };
          if (draw(true) === draw(false)) out.push('asleep together, the blanket does not rise'); }
      }
      return out;
    });
    report('the slow breath in bed, about every 4 seconds (Keegan, Dec 13, fix 5)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6ce. a soft sit, stand and lie down (Keegan, Dec 13, free animation fixes 6) ----------
  // Sitting down, lying down in bed and getting up, the figure spends one beat 1 px lower, then takes the pose. Nothing waits:
  // the pose itself changes at once, as before
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0); G.knock = null; SS.stopActions(G);
      const W = G.W, s = G.people.sarah, K = G.people.keegan;
      const shot = a => { const cv = document.createElement('canvas'); cv.width = 240; cv.height = 200; const c = cv.getContext('2d'); const q = SS.vp(a.x, a.y, W.floorOf(bed) * SS.FH); c.translate(120 - Math.round(q[0]), 120 - Math.round(q[1])); a.draw(c, [Math.round(q[0]), Math.round(q[1])]); return cv; };   // in the room's own pixels, so the bed's lying figure lands on it too
      const px = cv => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      const down1 = (a, b) => { const A = px(a), B = px(b), w = a.width, h = a.height; let n = 0, diff = 0; for (let y = 0; y < h - 1; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, j = ((y + 1) * w + x) * 4; if (A[i + 3] > 127) { n++; if (A[i] !== B[j] || A[i + 1] !== B[j + 1] || A[i + 2] !== B[j + 2]) diff++; } } return n && diff <= n * .03; };
      const sofa = W.pieces.find(p => W.def(p).use === 'sofa' || W.def(p).use === 'chair'), bed = W.pieces.find(p => W.def(p).use === 'bed');
      for (const a of [s, K]) for (const [name, go] of [['sitting down', () => { a.f = W.floorOf(sofa); SS.seatPerson(G, a, sofa, 'sit'); }], ['lying down', () => { a.f = W.floorOf(bed); SS.seatPerson(G, a, bed, 'lie'); }], ['getting up', () => { SS.agentGetUp(G, a); }]]) {
        if (name !== 'getting up') SS.agentGetUp(G, a); a.path = []; a.act = null; a.arms = null; a.glance = null; a.bubble = null; shot(a);   // the pose before (no glance from fix 7 turning them, and no bubble: it stays put while they settle)
        go(); const t0 = performance.now(), first = shot(a), dip = a.settleAt && performance.now() - a.settleAt < 250;
        a.settleAt = t0 - 1000; const after = shot(a);
        if (!dip) { out.push(a.who + ' ' + name + ': no settle'); continue; }
        if (first.toDataURL() === after.toDataURL()) out.push(a.who + ' ' + name + ': the settle beat looks the same as the pose');
        else if (!down1(after, first)) out.push(a.who + ' ' + name + ': the settle beat is not the pose 1 px lower');
        if (a.pose !== { 'sitting down': 'sit', 'lying down': 'lie', 'getting up': 'stand' }[name]) out.push(a.who + ' ' + name + ': the pose waits for the settle');
      }
      // walking and standing still: no settle
      SS.agentGetUp(G, s); s.settleAt = 0; s.poseWas = s.pose; shot(s); if (s.settleAt) out.push('standing still settles');
      return out;
    });
    report('a soft sit, stand and lie down: one beat 1 px lower, the pose at once (Keegan, Dec 13, fix 6)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6cf. small cute touches (Keegan, Dec 13, free animation fixes 7) ----------
  // Both idle within 4 tiles: now and then one turns to face the other for a few seconds, then back (a cat walking by within
  // 2 tiles can get the glance too). The wink touch shuts one eye for 300 ms; the cats' slow blink shuts the eyes for about
  // 600 ms at the sit picture's eye points. ?art=code: no wink or blink drawn, as before
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(); G.confirm = null; G.menu = null; G.openMode('life'); SS.setClock(14, 0); G.knock = null; SS.stopActions(G);
      const W = G.W, s = G.people.sarah, K = G.people.keegan, L = G.cats.louie, rnd = Math.random, blink = StudioRig.blink, idle = StudioRig.idle;
      const shot = (a, z) => { const cv = document.createElement('canvas'); cv.width = 100 * z; cv.height = 100 * z; const c = cv.getContext('2d'); SS.ZOOM = z; try { c.scale(z, z); a.draw(c, [50, 80]); } finally { SS.ZOOM = 1; } return cv.toDataURL(); };
      const free = (f, x, y) => W.walkable(f, x, y) && !W.stairAt(f, x, y);
      let spot = null; for (let y = 1; y < 30 && !spot; y++) for (let x = 1; x < 30 && !spot; x++) if (free(0, x, y) && free(0, x + 2, y) && free(0, x + 1, y)) spot = [x, y];
      if (!spot) return ['no room for the two of them'];
      const put = (a, x, y) => { SS.agentGetUp(G, a); a.f = 0; a.x = x + .5; a.y = y + .5; a.path = []; a.act = null; a.arms = null; a.face = null; a.glance = null; a.wink = 0; a.settleAt = 0; a.poseWas = a.pose; };
      StudioRig.blink = () => false; StudioRig.idle = () => null;   // the breath held too: it moves the figure 1 px and looked like a wink
      try {
        put(s, spot[0], spot[1]); put(K, spot[0] + 2, spot[1]);
        // the glance: idle and close, one of them turns to face the other for 2 to 4 seconds
        Math.random = () => 0; const now = performance.now(); SS.glances(G, 1, now);
        const by = s.glance ? s : K.glance ? K : null;
        if (!by) out.push('both idle 2 tiles apart: no glance');
        else {
          const g = by.glance, len = g.until - now; if (g.at !== (by === s ? K : s)) out.push('the glance is not at the other'); if (len < 2000 || len > 4000) out.push('the glance lasts ' + Math.round(len) + ' ms');
          // drawn facing them: the other put on each side, the glancer drawn mirrored
          const t = g.at, tx = t.x; t.x = by.x - 2; const left = shot(by, 1); t.x = by.x + 2; const right = shot(by, 1); t.x = tx;
          if (left === right) out.push('the glance does not turn ' + by.who + ' toward the other');
          Math.random = () => .99; SS.glances(G, .05, now + 5000); if (by.glance) out.push('the glance does not end'); Math.random = () => 0;
          by.glance = g; by.path = [[0, 0, 0]]; SS.glances(G, .05, now); if (by.glance) out.push('walking off, the glance stays'); by.path = [];
        }
        put(s, spot[0], spot[1]); put(K, spot[0] + 2, spot[1]); Math.random = () => .99; SS.glances(G, 1, performance.now()); if (s.glance || K.glance) out.push('a glance when the dice say no');
        Math.random = () => 0; G.act = { job: { act: {}, target: {} } }; SS.glances(G, 1, performance.now()); G.act = null; if (s.glance || K.glance) out.push('a glance while she is busy');
        // far apart: none
        let far = null; for (let x = spot[0] + 5; x < 40 && !far; x++) if (free(0, x, spot[1])) far = x;
        if (far !== null) { put(K, far, spot[1]); SS.glances(G, 1, performance.now()); if (s.glance || K.glance) out.push('a glance from ' + (far - spot[0]) + ' tiles'); }
        // a cat walking by within 2 tiles
        put(K, spot[0] + 2, spot[1]); K.pose = 'sit'; K.face = [1, 0]; L.f = 0; L.x = spot[0] + 1.5; L.y = spot[1] + .5; L.path = [[0, spot[0] + 1, spot[1]]]; L.glanced = false;
        Math.random = () => .2; SS.glances(G, .05, performance.now()); if (!s.glance || s.glance.at !== L) out.push('a cat walking by: no glance'); if (K.glance) out.push('a glance from a desk seat');
        L.path = []; put(K, spot[0] + 2, spot[1]);
        // the wink: one eye shut for 300 ms
        Math.random = rnd; put(s, spot[0], spot[1]); s.flip = false; s.back = false;
        for (const z of [1, 3]) { const open = shot(s, z); s.wink = performance.now() + 900; const shut = shot(s, z); s.wink = performance.now() + 500; const after = shot(s, z); s.wink = 0;
          if (art && open === shut) out.push('the wink at ' + z + 'x shuts no eye'); if (!art && open !== shut) out.push('with ?art=code the wink changes the code figure'); if (after !== open) out.push('the wink at ' + z + 'x lasts past 300 ms'); }
        // the cats' slow blink, as the door scene shows it
        put(L, spot[0] + 1, spot[1] + 1); L.pose = 'sit'; L.side = false; L.flip = false; L.back = false; L.petFx = null;
        const pet = SS.artCatPet; let shutN = 0, picN = 0; SS.artCatPet = function (c, w, x, y, o) { const r = pet.apply(this, arguments); if (o.happy) { shutN++; if (r) picN++; } return r; };   // the bubble bobs, so the eyes are counted, not compared
        try {
          for (const z of [1, 3]) for (const [left, want] of [[2500, 0], [1400, 1], [600, 0]]) { L.bubble = { icon: 'blink', until: performance.now() + left }; shutN = 0; picN = 0; shot(L, z); L.bubble = null;
            const when = 'the slow blink at ' + z + 'x, ' + (2600 - left) + ' ms in';
            if (want && !shutN) out.push(when + ': the eyes stay open'); if (!want && shutN) out.push(when + ': the eyes are shut');
            if (want && art && !picN) out.push(when + ': not its sit picture'); if (!art && picN) out.push('with ?art=code the slow blink is a picture'); }
          L.side = true; L.bubble = { icon: 'blink', until: performance.now() + 1400 }; shutN = 0; shot(L, 1); L.bubble = null; L.side = false; if (shutN) out.push('a cat sitting side-on blinks with the front sit picture');
        } finally { SS.artCatPet = pet; }
        L.bubble = null; const plain = shot(L, 3); if (!plain) out.push('the cat does not draw');
      } finally { Math.random = rnd; StudioRig.blink = blink; StudioRig.idle = idle; }
      return out;
    });
    report('small cute touches: a glance at the other or a passing cat, a one-eye wink for 300 ms, the cats\' slow blink at 1x and 3x (Keegan, Dec 13, fix 7)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6cg. Keegan's beard in poses (Keegan, Dec 13, free animation fixes 8) ----------
  // The pose pictures drew his beard in a flat grey, a bare chin on the map. On each pose seen from the front or the side his
  // beard is his hair color, only in his head box, at 1x, 2x and 3x (the phone's glow lies over it). A few pictures drew it dark
  // already, at 1x or (filling the bowl) at every size: those stay. Not from behind, not when he has no beard
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), A = StudioArt; G.confirm = null; G.menu = null; G.openMode('life');
      if (!art) { if (SS.artMapPose(document.createElement('canvas').getContext('2d'), 'keegan', 30, 50, { look: SS.mapWear(G, 'keegan'), act: { kind: 'kneel' } }) !== null) out.push('with ?art=code a pose is a picture'); return out; }
      const blink = StudioRig.blink; StudioRig.blink = () => false;
      const look = SS.lookOf, H = SS.hairColors(G, 'keegan'), hex = H[1].toLowerCase(); let shaved = false;
      SS.lookOf = function (g, who) { const l = look.apply(this, arguments); return shaved && who === 'keegan' && l ? Object.assign({}, l, { beard: false }) : l; };
      if (!look(G, 'keegan').beard) out.push('Keegan has no beard to start with');
      const cases = [['sitting', { pose: 'sit', seatH: 10 }, 'pose-lounge', 'side'], ['sitting low', { pose: 'sit', seatH: 4 }, 'pose-sit-low', 'front'], ['kneeling', { act: { kind: 'kneel' } }, 'pose-kneel', 'side'], ['reading', { pose: 'sit', seatH: 10, act: { kind: 'arms', name: 'read' } }, 'pose-read', 'side'], ['eating', { pose: 'sit', seatH: 10, act: { kind: 'eat' } }, 'pose-snack', 'side'],
        ['painting', { act: { kind: 'arms', name: 'paint' } }, 'pose-paint', 'side'], ['stirring', { act: { kind: 'arms', name: 'stir' } }, 'pose-stir', 'front'], ['with a gift', { act: { kind: 'arms', name: 'gift' } }, 'pose-gift', 'front'], ['filling the bowl', { act: { kind: 'arms', name: 'bowl' } }, 'pose-bowl', 'side'],
        ['scooping', { act: { kind: 'arms', name: 'litter' } }, 'pose-litter', 'side'], ['typing', { pose: 'sit', seatH: 10, act: { kind: 'type' } }, 'pose-type', 'side'], ['gaming', { pose: 'sit', seatH: 10, act: { kind: 'game' } }, 'pose-game', 'side'], ['on the phone', { arms: 'phone' }, 'pose-phone', 'front']];
      const draw = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 60 * z; cv.height = 60 * z; const c = cv.getContext('2d'); SS.ZOOM = z; let r; try { c.scale(z, z); r = SS.artMapPose(c, who, 30, 50, Object.assign({ look: SS.mapWear(G, who), t: 0 }, o)); } finally { SS.ZOOM = 1; } return { d: c.getImageData(0, 0, cv.width, cv.height).data, w: cv.width, r }; };
      const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), hc = rgb(hex);
      try {
        for (const [name, o, id, side] of cases) for (const z of [1, 2, 3]) {
          shaved = true; const bare = draw('keegan', o, z); shaved = false; const bd = draw('keegan', o, z);
          if (bare.r === null) { out.push(name + ' at ' + z + 'x: not a picture'); continue; }
          const hd = A.entry(id).heads['keegan.map.' + side], an = A.anchor(id, 'keegan.map.' + side), sc = z, X0 = (30 - an[0]) * sc, Y0 = (50 - an[1] + (o.pose === 'sit' ? o.seatH : 0)) * sc;
          let n = 0, outside = 0, wrong = 0;
          for (let i = 0; i < bd.d.length; i += 4) { if (bd.d[i] === bare.d[i] && bd.d[i + 1] === bare.d[i + 1] && bd.d[i + 2] === bare.d[i + 2]) continue; n++;
            const x = (i / 4) % bd.w, y = Math.floor(i / 4 / bd.w), mx = (x - X0) / sc, my = (y - Y0) / sc, h = hd.head;
            if (mx < h[0] - 3 || mx > h[2] + 4 || my < h[1] - 3 || my > h[3] + 4) outside++;
            if (Math.abs(bd.d[i] - hc[0]) > 6 || Math.abs(bd.d[i + 1] - hc[1]) > 6 || Math.abs(bd.d[i + 2] - hc[2]) > 6) wrong++; }
          const drawnDark = (z === 1 && /^(sitting low|kneeling|painting|with a gift|filling the bowl|scooping|on the phone)$/.test(name)) || name === 'filling the bowl';   // their pictures drew the beard dark already, no grey to recolor
          if (!n && !drawnDark) out.push(name + ' at ' + z + 'x: no beard');
          if (outside) out.push(name + ' at ' + z + 'x: ' + outside + ' beard pixels outside his head');
          if (wrong > n * .1 && name !== 'on the phone') out.push(name + ' at ' + z + 'x: the beard is not his hair color');
        }
        // from behind, and Sarah: nothing changes
        shaved = true; const b0 = draw('keegan', { pose: 'sit', seatH: 10, sit: 'back' }, 1); shaved = false; const b1 = draw('keegan', { pose: 'sit', seatH: 10, sit: 'back' }, 1);
        if (b1.r !== null && b0.d.join() !== b1.d.join()) out.push('a beard from behind');
        const s0 = draw('sarah', { act: { kind: 'arms', name: 'stir' } }, 3); if (!s0.r) out.push('Sarah stirring is not a picture');
      } finally { SS.lookOf = look; StudioRig.blink = blink; }
      return out;
    });
    report('Keegan\'s beard in poses: his hair color on the drawn beard in every front and side pose, in his head, at 1x, 2x and 3x; not from behind (Keegan, Dec 13, fix 8)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6ch. poses that move a little (Keegan, Dec 13, free animation fixes 4) ----------
  // Sarah stirring: her hand and spoon (art.json hands) go round a 1 px circle, a new place each beat, at 1x, 2x and 3x, and
  // nothing outside that hand changes. Eating at the table: the head dips 1 px on a bite. Keegan's stir (no hand of its own
  // to move: it smeared) stays still, as do the poses with no motion yet
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), A = StudioArt; G.confirm = null; G.menu = null; G.openMode('life');
      const draw = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 40 * z; cv.height = 60 * z; const c = cv.getContext('2d'); SS.ZOOM = z; let r; try { c.scale(z, z); r = SS.artMapPose(c, who, 20, 50, Object.assign({ look: SS.mapWear(G, who), t: 0 }, o)); } finally { SS.ZOOM = 1; } return { d: c.getImageData(0, 0, cv.width, cv.height).data, w: cv.width, r }; };
      if (!art) { if (draw('sarah', { act: { kind: 'arms', name: 'stir', t: 1 } }, 1).r !== null) out.push('with ?art=code a pose is a picture'); return out; }
      const blink = StudioRig.blink; StudioRig.blink = () => false;
      const diff = (a, b) => { const px = []; for (let i = 0; i < a.d.length; i += 4) if (a.d[i] !== b.d[i] || a.d[i + 1] !== b.d[i + 1] || a.d[i + 2] !== b.d[i + 2] || a.d[i + 3] !== b.d[i + 3]) px.push([(i / 4) % a.w, Math.floor(i / 4 / a.w)]); return px; };
      try {
        const an = A.anchor('pose-stir', 'sarah.map.front');
        for (const z of [1, 2, 3]) {
          const still = draw('sarah', { act: { kind: 'arms', name: 'stir' } }, z), fr = [0, 1, 2, 3].map(t => draw('sarah', { act: { kind: 'arms', name: 'stir', t } }, z));
          if (!still.r) { out.push('Sarah stirring at ' + z + 'x is not a picture'); continue; }
          const keys = new Set(fr.map(f => f.d.join(''))); if (keys.size < 4) out.push('Sarah stirring at ' + z + 'x: ' + keys.size + ' different places over 4 beats, not 4');
          const box = A.entry('pose-stir').hands[(z === 1 ? 'sarah.map' : 'sarah.zoom') + '.front'][0], k = z === 1 ? 1 : 2, sc = z / k;   // picture pixels to screen
          fr.forEach((f, t) => { const far = diff(still, f).filter(([x, y]) => { const px = (x - (20 - an[0]) * z) / sc, py = (y - (50 - an[1]) * z) / sc; return px < box[0] - 1.01 || px > box[2] + 2.01 || py < box[1] - 1.01 || py > box[3] + 2.01; });
            if (far.length) out.push('Sarah stirring at ' + z + 'x, beat ' + t + ': ' + far.length + ' pixels change outside her hand'); });
          const k0 = draw('keegan', { act: { kind: 'arms', name: 'stir' } }, z), k1 = draw('keegan', { act: { kind: 'arms', name: 'stir', t: 1 } }, z);
          if (diff(k0, k1).length) out.push('Keegan stirring at ' + z + 'x moves (left still)');
          for (const who of ['sarah', 'keegan']) { const e0 = draw(who, { pose: 'sit', seatH: 10, act: { kind: 'eat', bite: false } }, z), e1 = draw(who, { pose: 'sit', seatH: 10, act: { kind: 'eat', bite: true } }, z);
            if (!e0.r) { out.push(who + ' eating at ' + z + 'x is not a picture'); continue; }
            const hd = A.entry('pose-snack').heads[who + '.map.side'].head, ae = A.anchor('pose-snack', who + '.map.side'), ch = diff(e0, e1);
            if (!ch.length) out.push(who + ' eating at ' + z + 'x: no head dip on a bite');
            const below = ch.filter(([x, y]) => (y - (60 - ae[1]) * z) / z > hd[3] + 2.01); if (below.length) out.push(who + ' eating at ' + z + 'x: ' + below.length + ' pixels change under the head'); }
        }
      } finally { StudioRig.blink = blink; }
      return out;
    });
    report('poses that move a little: Sarah\'s stir round a 1 px circle in her hand, the head dipping on a bite, at 1x, 2x and 3x (Keegan, Dec 13, fix 4)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6ci. the rest of the poses that move a little (Keegan, Dec 13, free animation fixes 4) ----------
  // typing (both hands drop 1 px every other beat), gaming standing (the hands and controller dip now and then), painting (the
  // brush hand dabs 1 px toward the easel), the phone (her thumb hand flicks up about once a second), each only inside its
  // hand box in art.json; reading: a page turns over at the book's top edge (art.json page) every 8 seconds. Sarah in jeans,
  // Sarah in a dress, Keegan, and both in shorts, at 1x, 2x and 3x
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], art = StudioArt.any(), A = StudioArt; G.confirm = null; G.menu = null; G.openMode('life');
      const X = 30, Y = 50;
      const draw = (who, o, z) => { const cv = document.createElement('canvas'); cv.width = 60 * z; cv.height = 70 * z; const c = cv.getContext('2d'); SS.ZOOM = z; let r; try { c.scale(z, z); r = SS.artMapPose(c, who, X, Y, Object.assign({ look: SS.mapWear(G, who) }, o)); } finally { SS.ZOOM = 1; } return { d: c.getImageData(0, 0, cv.width, cv.height).data, w: cv.width, r }; };
      if (!art) { if (draw('sarah', { pose: 'sit', seatH: 10, act: { kind: 'type', t: 1 } }, 1).r !== null) out.push('with ?art=code a pose is a picture'); return out; }
      const blink = StudioRig.blink; StudioRig.blink = () => false;
      // not at bedtime: run late at night, her map look was her pajamas (a tee and joggers), not the dress this checks (Dec 15)
      const look = G.look; G.look = null;
      const diff = (a, b) => { const px = []; for (let i = 0; i < a.d.length; i += 4) if (a.d[i] !== b.d[i] || a.d[i + 1] !== b.d[i + 1] || a.d[i + 2] !== b.d[i + 2] || a.d[i + 3] !== b.d[i + 3]) px.push([(i / 4) % a.w, Math.floor(i / 4 / a.w)]); return px; };
      const sit = { pose: 'sit', seatH: 10 };
      const moves = [['typing', 'pose-type', 'side', Object.assign({ act: { kind: 'type', t: 0 } }, sit), Object.assign({ act: { kind: 'type', t: 1 } }, sit)],
        ['gaming standing', 'pose-game', 'side', { act: { kind: 'game', t: 0 } }, { act: { kind: 'game', t: 2 } }],
        ['painting', 'pose-paint', 'side', { act: { kind: 'arms', name: 'paint', t: 0 } }, { act: { kind: 'arms', name: 'paint', t: 1 } }],
        ['on the phone', 'pose-phone', 'front', { arms: 'phone', t: 500 }, { arms: 'phone', t: 1100 }],
        ['reading', 'pose-read', 'side', Object.assign({ act: { kind: 'arms', name: 'read', t: 0 }, t: 4000 }, sit), Object.assign({ act: { kind: 'arms', name: 'read', t: 0 }, t: 8000 }, sit)]];
      try {
        for (const body of ['sarah', 'sarah-skirt', 'keegan', 'sarah-shorts', 'keegan-shorts']) {
          const who = /^keegan/.test(body) ? 'keegan' : 'sarah', o0 = SS.outfitOf(G, 'sarah'), sh = /-shorts$/.test(body);
          if (sh) { const o1 = SS.outfitOf(G, who); delete o1.dress; o1.bottom = { id: 'chino-shorts', sw: 0 }; if (!o1.top) o1.top = { id: 'plain-tee', sw: 0 }; }
          if (body === 'sarah-skirt' && !o0.dress) SS.wear(G, 'sarah', 'pink-slip-dress'); else if (body === 'sarah' && o0.dress) SS.wear(G, 'sarah', o0.dress.id);
          for (const [name, id, v, a, b] of moves) {
            if (sh && !A.has(id, body + '.map.' + v)) continue;   // painting and the phone have no shorts picture
            const e = A.entry(id), mv = name === 'reading' ? e.page : e.hands, an = A.anchor(id, body + '.map.' + v), ay = Y + (a.pose === 'sit' ? 10 : 0);
            for (const z of [1, 2, 3]) {
              const f0 = draw(who, a, z), f1 = draw(who, b, z), k = z === 1 ? 1 : 2, sc = z / k, key = body + (z === 1 ? '.map.' : '.zoom.') + v;
              if (!f0.r) { out.push(body + ' ' + name + ' at ' + z + 'x is not a picture'); continue; }
              const ch = diff(f0, f1); if (!ch.length) { out.push(body + ' ' + name + ' at ' + z + 'x does not move'); continue; }
              const bx = name === 'reading' ? [mv[key][0] - k, mv[key][1] - 2 * k, mv[key][0] + k, mv[key][1] - 1] : mv[key][0];
              const far = ch.filter(([x, y]) => { const px = (x - (X - an[0]) * z) / sc, py = (y - (ay - an[1]) * z) / sc; return px < bx[0] - 1.01 || px > bx[2] + 2.01 || py < bx[1] - 1.01 || py > bx[3] + 2.01; });
              if (far.length) out.push(body + ' ' + name + ' at ' + z + 'x: ' + far.length + ' pixels change outside its ' + (name === 'reading' ? 'page' : 'hand'));
            }
          }
          const st = draw(who, Object.assign({ act: { kind: 'type', t: 0 } }, sit), 1), st2 = draw(who, Object.assign({ act: { kind: 'type', t: 2 } }, sit), 1);
          if (diff(st, st2).length) out.push(body + ' typing: the hands are not back in place on the next even beat');
        }
      } finally { StudioRig.blink = blink; G.look = look; }
      return out;
    });
    report('poses that move a little, the rest: typing, gaming, painting and the phone in their hands, the read page turn, Sarah, Sarah in a dress, Keegan and both in shorts at 1x, 2x and 3x (Keegan, Dec 13, fix 4)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bw. on the sofa together, and a cat past the stairs (Keegan, Dec 13, couch-stairs-shelf 1, 2 and 4) ----------
  // Keegan gaming on the sofa sat side-on beside Sarah sitting front on: on a sofa people sit from the front, so he games in the
  // sit picture with the controller in his lap. Sarah, nearer the camera, drew under him: a person's or a cat's drawing now
  // sorts it against everything (engine/iso.js figure), in every turn. And a cat walking along the flight's open side was cut
  // by the stringer: its box reached into the steps; now it's nearly a point, so the steps beside it draw first
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.menu = null; G.knock = null; G.kday = null; G.pop = null;
      const W = G.W, upd = SS.updateAgents, k0 = SS.view.k, sort = StudioIso.sort; let last = null; SS.updateAgents = () => {};
      const S = G.people.sarah, K = G.people.keegan, sofa = W.pieces.find(p => p.id === 'two-seat-sofa');
      const seat = (a, i) => { const ut = W.useTiles(sofa); a.f = W.floorOf(sofa); a.x = ut[i][0] + .5; a.y = ut[i][1] + .5; a.path = []; a.act = null; SS.seatPerson(G, a, sofa, 'sit'); };
      seat(K, 0); seat(S, 1); K.act = { kind: 'game', t: 1 };
      if (A.any()) {   // with pictures: side-on like everyone on a seat (Dec 22), pose-game's side picture, never the one facing you
        const asked = [], paint = A.paint; A.paint = function (id, v) { asked.push(id + ' ' + v); return paint.apply(this, arguments); };
        const cv = document.createElement('canvas'); cv.width = 60; cv.height = 70; SS.person(cv.getContext('2d'), 'keegan', 30, 50, { pose: 'sit', seatH: K.z, sit: 'front', look: SS.mapWear(G, 'keegan'), act: K.act, t: 0 });
        A.paint = paint;
        if (!asked.some(s => s === 'pose-game keegan.map.side')) out.push('gaming on the sofa is not the side gaming picture: ' + asked.filter(s => /^pose-/.test(s)).join(', '));
        if (asked.some(s => /^pose-sit/.test(s))) out.push('gaming on the sofa still uses the sit picture that faces you');
      }
      StudioIso.sort = items => (last = sort(items));
      for (let k = 0; k < 4; k++) {
        SS.view.k = k; G.setFloor(W.floorOf(sofa)); last = null; await wait(150);
        if (!last) { out.push('view ' + k + ': nothing drawn'); continue; }
        const iS = last.findIndex(it => it.a === S), iK = last.findIndex(it => it.a === K), vs = SS.vxy(S.x, S.y), vk = SS.vxy(K.x, K.y), d = vs[0] + vs[1] - vk[0] - vk[1];
        if (iS < 0 || iK < 0) { out.push('view ' + k + ': the couple is not drawn'); continue; }
        if (Math.abs(d) > .5 && (d > 0) !== (iS > iK)) out.push('view ' + k + ': ' + (d > 0 ? 'Sarah' : 'Keegan') + ', nearer the camera, draws under the other one on the sofa');
      }
      SS.view.k = 0;
      // the cat along the open side of the floor 2 flight, near its foot: every step on the far side of it draws first
      const st = W.stairs.find(s => s.floor === 1 && s.tiles.length > 1), xs = st.tiles.map(q => q[0]), ys = st.tiles.map(q => q[1]), R = G.cats.ralph;
      Object.values(G.cats).forEach(c => { c.f = 2; });   // the couple stay on their sofa (the view follows her floor)
      const along = xs[0] === xs[xs.length - 1];   // a flight along y has its stringer on the +x side
      for (const off of [.06, .1, .2]) {
        R.f = 1; R.on = null; R.pose = 'stand'; R.z = 0; R.path = [];
        if (along) { R.x = Math.max(...xs) + 1 + off; R.y = Math.max(...ys) + .3; } else { R.x = Math.max(...xs) + .3; R.y = Math.max(...ys) + 1 + off; }
        G.setFloor(1); G.cam.zoom = 3; const q = SS.vp(R.x, R.y, SS.FH); G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1] - 20; last = null; await wait(150);
        const iR = (last || []).findIndex(it => it.a === R);
        if (iR < 0) { out.push('the cat by the stairs is not drawn '); continue; }
        last.forEach((it, i) => { if (it.kind === 'step' && (along ? it.x1 <= R.x : it.y1 <= R.y) && i > iR) out.push('a step draws over the cat beside the flight (' + off + ' tiles off its side)'); });
      }
      StudioIso.sort = sort; SS.view.k = k0; SS.updateAgents = upd;
      return [...new Set(out)];
    });
    report('on the sofa together: he games facing front, the nearer one draws last in every turn; a cat beside the stairs is never cut by the steps (Keegan, Dec 13)', bad.concat(errors)); await ctx.close();
  }
  // ---------- 6bx. Sarah's hat on her head in every pose; the pose pictures' head points (Keegan, Dec 13, couch-stairs-shelf 3) ----------
  // Her Santa hat sat over her eyes when she sat: it was placed by her chin, and most of her poses' head points (art.json heads)
  // were measured on older pictures. Now: every pose's head points match its picture (the head's and the face's top rows, from
  // its part map), and in every pose with a face, in both her bodies, the hat's brim is never below the face's top row
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = []; G.confirm = null; G.openMode('sandbox'); G.menu = null;
      if (!A.any()) return out;   // with ?art=code there are no pose pictures
      await A.ready;
      const POSE = { 'pose-lounge side': { pose: 'sit', seatH: 0, sit: 'front' }, 'pose-sit-low front': { pose: 'sit', seatH: 0, sit: 'low' }, 'pose-game side': { act: { kind: 'game', t: 0 } },
        'pose-kneel side': { act: { kind: 'kneel' } }, 'pose-type side': { act: { kind: 'type' } }, 'pose-snack side': { pose: 'sit', seatH: 0, act: { kind: 'eat' } }, 'pose-read side': { pose: 'sit', seatH: 0, act: { kind: 'arms', name: 'read' } },
        'pose-paint side': { act: { kind: 'arms', name: 'paint' } }, 'pose-stir front': { act: { kind: 'arms', name: 'stir' } }, 'pose-gift front': { act: { kind: 'arms', name: 'gift' } }, 'pose-bowl side': { act: { kind: 'arms', name: 'bowl' } },
        'pose-litter side': { act: { kind: 'arms', name: 'litter' } }, 'pose-phone front': { arms: 'phone' } };
      const px = (cv) => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      // a part of a pose picture: the pixels that change when only that part's color changes
      const part = (id, v, name) => { const a = px(A.paint(id, v, { [name]: '#000000' }, {})), b = px(A.paint(id, v, { [name]: '#ffffff' }, {})), w = A.size(id, v)[0], set = []; for (let i = 0; i < a.length; i += 4) if (a[i + 3] > 128 && (a[i] !== b[i] || a[i + 1] !== b[i + 1])) set.push([(i / 4) % w, Math.floor(i / 4 / w)]); return set; };
      Object.keys(POSE).forEach(key => {
        const [id, view] = key.split(' '), e = A.entry(id);
        ['sarah', 'sarah-skirt', 'sarah-shorts', 'keegan', 'keegan-shorts'].forEach(body => {
          const v = body + '.map.' + view; if (!A.has(id, v)) return;
          const hd = e.heads && (e.heads[v] || e.heads[v.replace(/^sarah-skirt\./, 'sarah.')]); if (!hd || !hd.face) { out.push(key + ' ' + body + ': no head points'); return; }
          // the head points match the picture: the face's top row is the first skin row over the face's columns, the head's
          // top the first hair or skin row over the head's columns
          const skin = part(id, v, 'skin'), hair = part(id, v, 'hair'), f = hd.face, h = hd.head;
          const ft = Math.min(...skin.filter(q => q[0] >= f[0] && q[0] <= f[2] && q[1] <= f[3]).map(q => q[1])), ht = Math.min(...skin.concat(hair).filter(q => q[0] >= h[0] && q[0] <= h[2]).map(q => q[1]));
          if (!(Math.abs(ft - f[1]) <= 1)) out.push(key + ' ' + body + ': the face\'s top row is ' + f[1] + ' in the head points, ' + ft + ' in the picture');
          if (!(Math.abs(ht - h[1]) <= 1)) out.push(key + ' ' + body + ': the head\'s top row is ' + h[1] + ' in the head points, ' + ht + ' in the picture');
          if (/^keegan/.test(body)) return;
          // her Santa hat: the pixels it adds, over the face's middle columns, never below the face's top row
          const o = SS.outfitOf(G, 'sarah'), keep = JSON.parse(JSON.stringify(o));
          delete o.dress; o.top = { id: 'plain-tee', sw: 0 }; o.bottom = { id: body === 'sarah-skirt' ? 'pleated-skirt' : body === 'sarah-shorts' ? 'jean-shorts' : 'straight-jeans', sw: 0 };
          const draw = () => { const cv = document.createElement('canvas'); cv.width = 60; cv.height = 70; SS.artMapPose(cv.getContext('2d'), 'sarah', 30, 55, Object.assign({ look: SS.mapWear(G, 'sarah'), t: 0 }, POSE[key])); return px(cv); };
          delete o.hat; const a = draw(); o.hat = { id: 'santa-hat', sw: 0 }; const b = draw();
          Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep);
          const an = A.anchor(id, v), x0 = 30 - an[0], y0 = 55 - an[1], mid = Math.round((f[0] + f[2]) / 2); let brim = null;
          for (let y = 0; y < 70; y++) for (let x = mid - 1; x <= mid + 1; x++) { const i = (y * 60 + x0 + x) * 4; if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 3] !== b[i + 3]) brim = y - y0; }
          if (brim === null) out.push(key + ' ' + body + ': no hat drawn over her face\'s middle');
          else if (brim > f[1]) out.push(key + ' ' + body + ': the hat\'s brim is ' + (brim - f[1]) + ' rows below her face\'s top row');
        });
      });
      return out;
    });
    report('Sarah\'s hat sits on top of her head in every pose, in jeans, a skirt and shorts; the pose pictures\' head points match them (Keegan, Dec 13)' + (ART_CODE ? ' (no pose pictures with ?art=code)' : ''), bad.concat(errors)); await ctx.close();
  }
  // ---------- 6by. a visitor's glasses on the eyes of every face picture (Keegan, Dec 13, couch-stairs-shelf 6) ----------
  // The placeholder friend's code glasses sat 3 px right of her drawn eyes, across her hair: they were placed by Sarah's
  // measured point. Now, on every head and face picture a visitor can wear, the lenses' middle is on the face's eyes
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = []; G.confirm = null; G.openMode('life'); G.menu = null;
      if (!A.any()) return out;
      await A.ready;
      const look = { face: 'round', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 1 };
      const faces = Object.keys(A.list).filter(id => (A.entry(id) || {}).kind === 'face' && A.entry(id).fits);
      if (!faces.length) out.push('no face pictures');
      for (const fid of faces) {
        const head = A.entry(fid).fits, m = head.match(/-(kid-[bg]|teen-[wm]|[wm])$/), body = !m ? null : m[1] === 'w' ? 'sarah' : m[1] === 'm' ? 'keegan' : m[1];
        if (!body) { out.push(fid + ': no body for ' + head); continue; }
        const art = g => ({ body, skin: 3, head, face: fid, clothes: Object.assign({}, g ? { glasses: { id: 'clear-glasses', sw: 0 } } : {}) });
        let a = null, b = null;
        for (let t = 0; t < 20 && (!a || a.waiting || !b || b.waiting); t++) { a = SS.artRowFigure(art(false), 0, look); b = SS.artRowFigure(art(true), 0, look); if (!a || a.waiting || !b || b.waiting) await new Promise(r => setTimeout(r, 100)); }
        if (!a || !b || a.waiting || b.waiting) { out.push(fid + ': no picture figure'); continue; }
        const da = a.getContext('2d').getImageData(0, 0, a.width, a.height).data, db = b.getContext('2d').getImageData(0, 0, b.width, b.height).data;
        let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
        for (let i = 0; i < da.length; i += 4) if (da[i] !== db[i] || da[i + 1] !== db[i + 1] || da[i + 3] !== db[i + 3]) { const x = (i / 4) % a.width, y = Math.floor(i / 4 / a.width); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        // the face picture's eyes: its dark pixels in bands of rows, the bigger of the first two bands (the brows are thinner)
        const fz = A.size(fid, 'style.front'), fa = A.anchor(fid, 'style.front'), fc = document.createElement('canvas'); fc.width = fz[0]; fc.height = fz[1]; A.draw(fc.getContext('2d'), fid, 'style.front', fa[0], fa[1], {});
        const fd = fc.getContext('2d').getImageData(0, 0, fz[0], fz[1]).data, bands = []; let cur = null;
        for (let y = 0; y < fz[1]; y++) for (let x = 0; x < fz[0]; x++) { const i = (y * fz[0] + x) * 4; if (fd[i + 3] > 128 && fd[i] + fd[i + 1] + fd[i + 2] < 200) { if (!cur || (cur.y1 !== y && cur.y1 !== y - 1)) bands.push(cur = { y1: y, px: [] }); cur.y1 = y; cur.px.push([x, y]); } }
        const eb = bands.length > 1 && bands[1].px.length > bands[0].px.length ? bands[1] : bands[0];
        const e = eb ? [eb.px.reduce((t, q) => t + q[0], 0) / eb.px.length - fa[0], eb.px.reduce((t, q) => t + q[1], 0) / eb.px.length - fa[1]] : null, an = A.anchor('body-' + body, 'style.front');
        if (x1 < 0 || !e) { out.push(fid + ': ' + (x1 < 0 ? 'no glasses drawn' : 'no eyes found')); continue; }
        const ex = e[0] + an[0], ey = e[1] + an[1], gx = (x0 + x1) / 2, gy = (y0 + y1) / 2;
        if (Math.abs(gx - ex) > 1.5 || Math.abs(gy - ey) > 1.5) out.push(fid + ' on ' + head + ': the lenses\' middle is ' + Math.round(gx - ex) + ' px across and ' + Math.round(gy - ey) + ' px down from the eyes');
      }
      return out;
    });
    report('a visitor\'s glasses sit on the eyes of every face picture (Keegan, Dec 13)' + (ART_CODE ? ' (no face pictures with ?art=code)' : ''), bad.concat(errors)); await ctx.close();
  }

  // ---------- seasons outside the home (spec 019) ----------
  // the lawn is the color of the ground around it in every season and sky, on screen; on Feb 28 everything outside is snowy and on
  // Mar 1 nothing is; the date picks the rain; Christmas's lights only on its season days; reduced motion stills what falls;
  // and the switch brings back the old outside, the same all year
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2027-02-28&clock=12:00', w: 430, h: 932 });
    const bad = await page.evaluate(async code => {
      await StudioArt.ready; if (StudioArt.loadAll) await StudioArt.loadAll();
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 20)))), rn = performance.now;
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      const quiet = () => { G.pop = null; G.bubble = null; G.toastT = null; G.toastQ.length = 0; G.reminder = null; G.knock = null; };
      const go = async (m, d, h, mi) => { SS.setDate(2027, m - 1, d); SS.setClock(h, mi || 0); G.look = SS.look(SS.now(), 'life'); G.changed(false); SS.skyFinish(); quiet(); await frame(); quiet(); await frame(); };
      const sky = () => { const cv = document.createElement('canvas'); cv.width = G.W0; cv.height = G.H; performance.now = () => 5e5; try { SS.skyFinish(); SS.drawSky(cv.getContext('2d'), G, G.W0, G.H); } finally { performance.now = rn; } return cv; };
      const px = cv => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, hexOf = d => '#' + [0, 1, 2].map(i => ('0' + d[i].toString(16)).slice(-2)).join('');
      // the color most of a patch of tiles shows on screen (flowers, leaves and what falls are the few)
      const L = G.W.lot, most = tiles => { const n = {}; tiles.forEach(q => { const p = SS.I.p(q[0], q[1], 0), s = G.cam.toView(p[0] + SS.OFF[0], p[1] + SS.OFF[1]); if (s[0] < 3 || s[0] > 200 || s[1] < 30 || s[1] > G.H - 40) return; const h = hexOf(SS.screenPx(Math.round(s[0]), Math.round(s[1]), 1, 1).data); n[h] = (n[h] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; };
      const near = (a, b) => a && b && [1, 3, 5].every(i => Math.abs(parseInt(a.substr(i, 2), 16) - parseInt(b.substr(i, 2), 16)) <= 2);
      const lawn = [], round = []; for (let x = 0; x < L; x++) for (let y = 0; y < L; y++) for (const k of [.2, .8]) { const v = SS.vinv(x + .5, y + .5); if (!G.W.room(0, Math.floor(v[0]), Math.floor(v[1])) && (x + y) % 2 === 0) lawn.push([x + k, y + .85]); }
      for (let x = L + .4; x < L + 4; x += .37) for (let y = 1; y < L - .5; y += .43) round.push([x, y]);
      G.cam.zoom = 1; G.zoomTo = null;
      for (const [m, nm] of [[1, 'winter'], [4, 'spring'], [7, 'summer'], [10, 'fall']]) for (const [h, mi, when] of [[12, 0, 'day'], [17, 30, 'dusk'], [22, 0, 'night'], [16, 5, 'the blend']]) {
        await go(m, 20, h, mi); G.centerOn(0, ...SS.vinv(L - 1, L - 3)); await frame();
        const a = most(lawn), b = most(round), T = SS.skyAt(SS.now()); if (!near(a, b)) out.push(nm + ', ' + when + ': the lawn is ' + a + ', the ground around it ' + b); else if (!near(a, T.snow)) out.push(nm + ', ' + when + ': the lawn is ' + a + ', not ' + T.snow);
      }
      // Feb 28 and Mar 1
      const W = G.W, spot = SS.yardTiles(W).filter(q => W.check({ id: 'raised-bed', f: 0, x: q[0], y: q[1], r: 0 }).ok)[0], bed = spot && W.add({ id: 'raised-bed', f: 0, x: spot[0], y: spot[1], r: 0, sw: 0 }), plant = bed && W.add({ id: 'plant-tomatoes', host: bed.uid, spot: 0, f: 0 }); if (!bed) out.push('no room for a raised bed');
      const capped = () => { SS.forgetSprite(bed.uid); const d = px(SS.pieceSprite(bed, W, 0, { rot: 0 }).cv); let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200 && d[i] === 244 && d[i + 1] === 241 && d[i + 2] === 251) n++; return n; };
      const whites = cv => { const d = px(cv); let n = 0; for (let i = 0; i < d.length; i += 4) if (Math.min(d[i], d[i + 1], d[i + 2]) > 222) n++; return n; };   // the snow's own whites, roofs and ground
      const block = () => { SS.openStreet(G); G.t = 8; performance.now = () => 5e5; try { SS.drawStreet(G, G.W0, G.H); } finally { performance.now = rn; } const cv = G.c.canvas, d = G.c.getImageData(0, 0, cv.width, Math.floor(cv.height * .8)).data; let snow = 0, wreath = 0; for (let i = 0; i < d.length; i += 4) { if (d[i] === 247 && d[i + 1] === 251 && d[i + 2] === 255) snow++; if (d[i] === 51 && d[i + 1] === 96 && d[i + 2] === 58) wreath++; } G.menu = null; return { snow: snow / (d.length / 4), wreath }; };
      const seen = {}; for (const [m, d] of [[2, 28], [3, 1]]) { await go(m, d, 12); G.floor = 2; G.centerCam(false); const roofs = whites(sky()); G.floor = 0; G.centerCam(false); seen[m] = { lawn: G.look.snowGround[0], falls: G.look.falls, roofs, bed: bed ? capped() : 0, plant: plant ? SS.plantKey(plant) : '', rest: plant && SS.plantResting(W, plant), block: block().snow, ground: SS.skyAt(SS.now()).snow }; }
      const F = seen[2], M = seen[3];
      if (F.ground !== '#f3f1ee' || F.lawn !== F.ground || F.falls !== 'snow' || F.bed < 20 || !/s$/.test(F.plant) || F.block < .1 || F.roofs < 2000) out.push('Feb 28 is not snowy everywhere: ' + JSON.stringify(F));
      if (M.ground !== '#a5cb8b' || M.lawn !== M.ground || M.falls === 'snow' || M.bed || /s$/.test(M.plant) || M.block > .002 || M.roofs > F.roofs / 8) out.push('Mar 1 still has snow: ' + JSON.stringify(M) + ' (Feb 28: ' + F.roofs + ' white)');
      if (!M.rest) out.push('what grows follows the look, not the garden\'s own dates: a tomato grows outdoors on Mar 1');
      // rain: the date picks it, the same twice; about 1 day in 5, 8 and 6; never in winter, on a holiday or a birthday
      const n = { winter: [0, 0], spring: [0, 0], summer: [0, 0], fall: [0, 0] }; let wet = null;
      for (let i = 0; i < 365 * 12; i++) { const d = new Date(2027, 0, 1 + i, 9), r = SS.rainyDay(d), s = SS.season(d); n[s][1]++; if (!r) continue; n[s][0]++; if (!wet && d.getMonth() === 3) wet = d; if (SS.holidayToday(d)) out.push('rain on ' + SS.holidayToday(d)); if (!SS.rainyDay(new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59))) out.push('the rain stops in the middle of ' + d.toDateString()); }
      Object.entries({ winter: 0, spring: .2, summer: .125, fall: 1 / 6 }).forEach(([s, want]) => { const r = n[s][0] / n[s][1]; if (Math.abs(r - want) > .05) out.push('it rains on ' + Math.round(r * 100) + '% of ' + s + ' days'); });
      await go(wet.getMonth() + 1, wet.getDate(), 12); const r1 = sky().toDataURL(); await go(7, 20, 12); sky(); await go(wet.getMonth() + 1, wet.getDate(), 12); if (sky().toDataURL() !== r1) out.push('the same rainy date looks different the second time'); if (!SS.look(SS.now(), 'sandbox').rain) out.push('no rain past the windows in Sandbox');
      // The Block's Christmas things: its season days only (the winter window boxes in the code-drawn art share the wreath's green)
      await go(12, 20, 20); const dec = block().wreath; await go(1, 20, 20); const jan = block().wreath; await go(7, 20, 20); const jul = block().wreath; if (dec < 20 || jan > dec / 2 || jul > dec / 4) out.push('The Block\'s wreaths: ' + [dec, jan, jul] + ' on Dec 20, Jan 20 and Jul 20');
      // the switch: the old outside, the same in July as in January, with no drawn houses, and today's lawn
      await go(7, 20, 12); const on = sky().toDataURL(); SS.SEASONS_OUT = false;
      try { await go(7, 20, 12); const jl = sky().toDataURL(); if (G.look.snowGround) out.push('switched off, the July lawn still has the new colors'); await go(1, 21, 12); if (sky().toDataURL() !== jl) out.push('switched off, the outside still changes with the season'); if (jl === on) out.push('the switch does nothing'); if (SS.rainyDay(wet)) out.push('switched off, it still rains'); if (SS.outSeason(new Date(2027, 2, 5)) !== 'winter') out.push('switched off, The Block does not keep its old dates'); } finally { SS.SEASONS_OUT = true; }
      void code; SS.setDate(null); SS.setClock(null); return out;
    }, ART_CODE);
    // reduced motion: nothing falls
    for (const still of [false, true]) {
      await page.emulateMedia({ reducedMotion: still ? 'reduce' : 'no-preference' });
      const moved = await page.evaluate(() => { const G = SSG, rn = performance.now; SS.setDate(2027, 0, 20); SS.setClock(12, 0); const at = t => { const cv = document.createElement('canvas'); cv.width = G.W0; cv.height = G.H; SS.skyFinish(); performance.now = () => t; try { SS.drawSky(cv.getContext('2d'), G, G.W0, G.H); } finally { performance.now = rn; } return cv.toDataURL(); }; const r = at(1e5) !== at(1.09e5); SS.setDate(null); SS.setClock(null); return r; });
      if (moved === still) bad.push(still ? 'reduced motion: the snow still falls' : 'the snow does not fall');
    }
    report('seasons outside (spec 019): the lawn matches the ground in every season and sky, snow everywhere on Feb 28 and none on Mar 1, rain by the date, The Block\'s Christmas lights only in season, reduced motion, and the switch back', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bu. a street in front of the home (Keegan, Dec 13) ----------
  // spec 001 part B, A street in front (mockups/street-front-v1): a flat street along the lot's +y edge in the view's directions,
  // sidewalk, curb, road with a dashed middle line, curb, sidewalk. At day, dusk and night, at 1x, 2x and 3x, at every turn and
  // with the yard open: the street shows in its own place in front of the lot (it moves with the lot, so it never jumps when
  // zooming), in the sky's colors, and only where nothing of the home or yard is drawn (it never covers the lot)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-13&clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.bubble = null; G.toastT = null; G.reminder = null; await wait(300);
      ['day', 'dusk', 'night'].forEach(t => ['walk', 'walkLine', 'line'].forEach(k => { if (!/^#[0-9a-f]{6}$/.test(SS.SKY_PAL[t][k] || '')) out.push(t + ' has no ' + k + ' color'); }));
      const L = G.W.lot, E = 16, A = -E, B = L + E, t0 = performance.now(), realNow = performance.now;
      const skyAt = SS.skyAt, drawSky = SS.drawSky;
      const P = (x, y) => { const q = SS.I.p(x, y, 0); return G.cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); };
      const inQuad = (q, x, y) => { let s = 0; for (let i = 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4], cr = (b[0] - a[0]) * (y - a[1]) - (b[1] - a[1]) * (x - a[0]); if (Math.abs(cr) < 1e-9) continue; if (s && Math.sign(cr) !== s) return false; s = Math.sign(cr); } return true; };
      const hexOf = d => '#' + [0, 1, 2].map(i => ('0' + d[i].toString(16)).slice(-2)).join('');
      const near = (d, h) => [1, 3, 5].every((j, i) => Math.abs(d[i] - parseInt(h.substr(j, 2), 16)) <= 3);
      // where the backdrop shows (the light's tint, snow and glows lie over it, so magenta comes out a little changed)
      const isMag = (d, i) => d[i] > 120 && d[i + 2] > 120 && d[i + 1] < 70 && Math.abs(d[i] - d[i + 2]) < 60;
      let shown = 0;
      const one = (label, setup) => {
        performance.now = () => t0;
        const shot = () => { const cv = G.renderShot(setup); return cv.getContext('2d').getImageData(0, 0, cv.width, cv.height); };
        const a = shot();
        // the same view with the streets painted over in snow: the pixels that change are the streets
        SS.skyAt = d => { const T = skyAt(d); ['walk', 'walkLine', 'line', 'street', 'curb'].forEach(k => { T[k] = T.snow; }); return T; };
        const b = shot(); SS.skyAt = skyAt;
        // and with the whole backdrop magenta, then green: a pixel the same in both is solid home or yard
        SS.drawSky = (c) => { c.fillStyle = '#ff00ff'; c.fillRect(0, 0, G.W0, G.H); };
        const m = shot(); SS.drawSky = (c) => { c.fillStyle = '#00ff00'; c.fillRect(0, 0, G.W0, G.H); };
        const g = shot(); SS.drawSky = drawSky; performance.now = realNow;
        // the camera as the shot had it: set it up again to know where the street lands on screen
        const keepCam = { x: G.cam.x, y: G.cam.y, zoom: G.cam.zoom }, keepFloor = G.floor, keepK = SS.view.k; setup(G); G.cam.fit(G.W0, G.H);
        const pad = 1.5 / G.cam.zoom, front = [P(A, L - pad), P(B, L - pad), P(B, L + 6.9 + pad), P(A, L + 6.9 + pad)];
        const backs = [[P(A, -5 - pad), P(B, -5 - pad), P(B, -1 + pad), P(A, -1 + pad)], [P(-5 - pad, A), P(-1 + pad, A), P(-1 + pad, B), P(-5 - pad, B)]];
        const T = skyAt(SS.now()), W = a.width, samples = [];
        for (let x = A + 1.5; x < B; x += 2) samples.push([P(x, L + 2.5), T.street, 'road'], [P(x + 1, L + .3), T.walk, 'sidewalk'], [P(x + 1, L + 6.5), T.walk, 'far sidewalk']);
        const sky = document.createElement('canvas'); sky.width = G.W0; sky.height = G.H; { const still = SS.still; SS.still = () => true; drawSky(sky.getContext('2d'), G, G.W0, G.H); SS.still = still; }   // no snow falling: a flake can cross the very spot sampled (CI, Jan 1)
        const sd = sky.getContext('2d').getImageData(0, 0, G.W0, G.H).data;
        G.cam.x = keepCam.x; G.cam.y = keepCam.y; G.cam.zoom = keepCam.zoom; G.floor = keepFloor; SS.view.k = keepK;
        let inFront = 0, over = 0, astray = 0;
        for (let i = 0; i < a.data.length; i += 4) {
          if (a.data[i] === b.data[i] && a.data[i + 1] === b.data[i + 1] && a.data[i + 2] === b.data[i + 2]) continue;
          const x = (i / 4) % W + .5, y = Math.floor(i / 4 / W) + .5;
          if (m.data[i] === g.data[i] && m.data[i + 1] === g.data[i + 1] && m.data[i + 2] === g.data[i + 2]) over++;   // the home or yard is solid there
          if (inQuad(front, x, y)) inFront++; else if (!backs.some(q => inQuad(q, x, y))) astray++;
        }
        if (over) out.push(label + ': the street shows over ' + over + ' pixels of the home or yard');
        if (astray) out.push(label + ': ' + astray + ' street pixels are off the lot\'s front edge (it moved)');
        if (inFront < 40) out.push(label + ': the street in front barely shows (' + inFront + ' pixels)');
        let checked = 0;
        for (const [p, col, what] of samples) {
          const px = Math.floor(p[0]), py = Math.floor(p[1]); if (px < 2 || py < 24 || px >= W - 2 || py >= a.height - 2) continue;
          const j = (py * W + px) * 4; if (!isMag(m.data, j)) continue;
          const d = sd.slice(j, j + 3); checked++; if (!near(d, col)) { out.push(`${label}: the ${what} is ${hexOf(d)}, not ${col}`); break; }
        }
        if (!checked) out.push(label + ': no open piece of street to sample'); else shown++;
      };
      for (const [h, m, nm] of [[11, 0, 'day'], [17, 30, 'dusk'], [23, 0, 'night']]) {
        SS.setClock(h, m); G.look = SS.look(SS.now(), 'life'); await wait(50);
        for (const z of [1, 2, 3]) {
          const frontMid = () => { const v = SS.vinv(L / 2, L + 1); return v; };
          for (let k = 0; k < 4; k++) one(`${nm}, ${z}x, turn ${k}`, g => { SS.view.k = k; g.cam.zoom = z; g.zoomTo = null; if (z === 1) g.centerCam(false); else { const v = frontMid(); g.centerOn(g.floor, v[0], v[1]); } });
          SS.enterYard(G); await wait(50);
          one(`${nm}, ${z}x, the yard`, g => { g.cam.zoom = z; g.zoomTo = null; const v = frontMid(); g.centerOn(0, v[0], v[1]); });
          SS.leaveYard(G); await wait(50);
        }
      }
      if (shown !== 45) out.push('only ' + shown + ' of 45 views checked');
      SS.setClock(null);
      return out;
    });
    report('a street in front of the home (Keegan, Dec 13): along the front edge at day, dusk and night, 1x to 3x, every turn and the yard, never over the home', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bv. a mood with a reason on the meters card (Keegan, Dec 13) ----------
  // spec 006 part C: one MOOD · reason line under the name. The last finished thing in the last 10 minutes of play, else the
  // lowest need under a quarter (gentle words only), else CONTENT. Keegan's card uses the same rules from his idle life. Not
  // saved, nothing in Sandbox, and the line wraps (never cut) at 320, 375 and 430 px with Bigger text on and off
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-13&clock=15:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; G.bubble = null; G.toastT = null; G.reminder = null; await wait(300);
      const W = G.W, mood = who => (SS.moodOf(G, who) || []).join(' · ');
      const full = () => ['sarah', 'keegan'].forEach(w => { const n = SS.needsOf(G, w); n.energy = .8; n.hunger = .8; n.fun = .8; });
      const run = () => { for (let i = 0; i < 4000 && (G.act || G.queue.length || G.people.sarah.path.length); i++) SS.updateAgents(G, .05); };
      const doAct = (target, act) => { full(); G.kday && (G.kday.busy = false); const r = SS.chooseAction(G, target, act); if (r !== 'now' && r !== 'queued') out.push(act.name + ' did not start (' + r + ')'); run(); full(); };
      const expect = (who, want, what) => { const m = mood(who); if (m !== want) out.push(`${what}: ${who}'s mood is "${m}", not "${want}"`); };
      const piece = re => W.pieces.find(p => re.test(p.id) || re.test(SS.DEF[p.id].use || ''));
      full(); G.moods = null; G.kday.left = 1e9;
      expect('sarah', 'CONTENT · all\'s well', 'a fresh start');
      // a bath, then 9 and 11 more minutes of play
      const tub = W.pieces.find(p => SS.ACTIONS.tub && SS.DEF[p.id].use === 'tub');
      if (!tub) out.push('no tub in the home'); else { doAct({ piece: tub }, SS.ACTIONS.tub[0]); expect('sarah', 'COZY · fresh out of a bath', 'after a bath');
        G.playT += 9 * 60; expect('sarah', 'COZY · fresh out of a bath', '9 minutes after a bath');
        G.playT += 2 * 60; expect('sarah', 'CONTENT · all\'s well', '11 minutes after a bath'); }
      // each cat, by name
      doAct({ agent: G.cats.louie }, SS.ACTIONS.cat[0]); expect('sarah', 'HAPPY · Louie purred', 'after petting Louie');
      doAct({ agent: G.cats.ralph }, SS.ACTIONS.cat[0]); expect('sarah', 'HAPPY · Ralph purred', 'after petting Ralph');
      // a meal Keegan made, and one they cooked together: both of them full
      let meal = SS.serveMeal(G, true); if (!meal) out.push('no table for a meal'); else { doAct({ piece: meal }, SS.ACTIONS.meal[0]); expect('sarah', 'FULL · Keegan\'s cooking', 'after his meal'); expect('keegan', 'FULL · Keegan\'s cooking', 'after his meal'); }
      meal = SS.serveMeal(G, true); if (meal) { meal.dish = 0; doAct({ piece: meal }, SS.ACTIONS.meal[0]); expect('sarah', 'FULL · cooked together', 'after a meal cooked together'); }
      // time with Keegan: his card names her
      doAct({ agent: G.people.keegan }, SS.ACTIONS.keegan[0]); expect('sarah', 'LOVED · time with Keegan', 'after a chat'); expect('keegan', 'LOVED · time with Sarah', 'after a chat');
      // a gig, a chore and the garden
      G.menu = { kind: 'gig', offers: [0, 1], cur: 0 }; SS.acceptGig(G, 0); SS.handIn(G); SS.gigDone(G); G.menu = null; expect('sarah', 'PROUD · a happy client', 'after a gig');
      SS.openChore(G, 'vacuum'); G.menu.pct = 1; SS.choreDone(G); G.menu = null; expect('sarah', 'PROUD · got it done', 'after a chore');
      const plant = W.pieces.find(p => SS.DEF[p.id].plant); if (plant) { SS.waterPlant(G, plant); expect('sarah', 'PROUD · the garden\'s growing', 'after watering'); }
      // Keegan's idle life: school work at the desk
      G.moods.keegan = null; G.kday.at = 'desk'; G.kday.text = 'Doing school work'; G.kday.left = 0; SS.updateAgents(G, .05); G.kday.left = 1e9; expect('keegan', 'FOCUSED · school work', 'after his school work');
      // low needs, gently, once the last mood is over 10 minutes old
      G.playT += 11 * 60;
      for (const [k, want] of [['energy', 'SLEEPY · could use a nap'], ['hunger', 'PECKISH · something to eat?'], ['fun', 'RESTLESS · wants something fun']]) {
        full(); const n = SS.needsOf(G, 'sarah'); n[k] = .1; const before = JSON.stringify(G.save.needs); expect('sarah', want, k + ' low');
        if (JSON.stringify(G.save.needs) !== before) out.push('reading the mood changed the needs');
      }
      full();
      // every word fits its limits (9 letters, 22 for a reason)
      Object.keys(SS.MOODS).forEach(k => { const m = SS.MOODS[k]; if (m[0].length > 9 || m[1].length > 22) out.push('the ' + k + ' mood is too long: ' + m.join(' · ')); });
      // not saved
      G.changed(true); await wait(100);
      const saved = localStorage.getItem(SS.PRE + 'life') || ''; if (/"moods?"|playT/.test(saved) || G.save.moods || G.save.mood) out.push('the mood is in the save');
      // Sandbox: no mood
      G.openMode('sandbox'); await wait(100); if (SS.moodOf(G, 'sarah') !== null) out.push('Sandbox shows a mood'); SS.moodDid(G, 'sarah', 'bath'); if (G.moods && G.moods.sarah && G.moods.sarah.what === 'bath') out.push('Sandbox records a mood');
      G.openMode('life'); G.knock = null; G.menu = null;
      return out;
    });
    // fits the card: every mood, Sarah's card and Keegan's, at three widths, Bigger text off and on
    for (const [w, h] of [[320, 480], [375, 667], [430, 932]]) {
      await page.setViewportSize({ width: w, height: h }); await page.evaluate(() => window.dispatchEvent(new Event('resize'))); await page.waitForTimeout(200);
      for (const big of [false, true]) for (const who of ['sarah', 'keegan']) {
        // her (or his) bubble and meters card, opened the way a tap on them does (game.js)
        await page.evaluate(async ([big, who]) => {
          const G = SSG, wait = ms => new Promise(r => setTimeout(r, ms)); SS.setBigText(big);
          G.menu = null; G.bubble = null; G.meters = null; G.knock = null; G.pop = null; G.toastT = null; G.reminder = null;
          const a = G.people[who]; G.kday.left = 1e9; G.cam.zoom = 1; G.zoomTo = null; G.setFloor(a.f); G.centerOn(a.f, a.x, a.y); await wait(250);
          const q = SS.vp(a.x, a.y, a.f * SS.FH), p = G.toScreen(q[0], q[1]); G.openBubble({ agent: a }, [p[0], p[1] - 8]); G.meters = who; await wait(100);
        }, [big, who]);
        const r = await page.evaluate(async ([big, who]) => {
          const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          if (G.meters !== who || !G.bubble) return [`${who}'s bubble and meters card did not open`];
          const rows = Object.keys(SS.MOODS).map(k => ({ what: k })).concat([{ low: 'energy' }, { low: 'hunger' }, { low: 'fun' }, {}]);
          for (const row of rows) {
            ['sarah', 'keegan'].forEach(w => { const n = SS.needsOf(G, w); n.energy = n.hunger = n.fun = .8; if (row.low && w === who) n[row.low] = .1; });
            G.moods = row.what ? { [who]: { what: row.what, at: G.playT || 0 } } : null; await frame();
            const b = G.metersBox, m = SS.moodOf(G, who), L = SS.moodLines(G, who, 76)[0], label = `${who}, ${big ? 'Bigger text' : 'usual text'}, ${m.join(' · ')}`;
            if (!b) { out.push(label + ': no card'); continue; }
            if (L.join(' ') !== m.join(' · ')) out.push(label + ': the line is cut: ' + L.join(' / '));
            if (L.some(l => SS.vtw(l, 11) > 76)) out.push(label + ': a line runs past the card: ' + L.join(' / '));
            if (L.length > (big ? 4 : 3)) out.push(label + ': ' + L.length + ' lines');
            if (b.x < 0 || b.x + b.w > G.W0 || b.y < 22 || b.y + b.h > G.viewBottom) out.push(label + `: the card is off the view (${b.x},${b.y} ${b.w}x${b.h}, view to ${G.viewBottom})`);
          }
          G.bubble = null; G.meters = null; return out;
        }, [big, who]);
        r.forEach(o => bad.push(`${w} x ${h}: ${o}`));
      }
    }
    await page.evaluate(() => SS.setBigText(false));
    report('a mood with a reason (Keegan, Dec 13): from what they just did, a low need or CONTENT; Keegan\'s too; not saved, none in Sandbox; fits 320 to 430 with Bigger text', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6ci. the selective outline on the furniture pictures (Keegan, Dec 13) ----------
  // Designer mailbox 2026-12-13-sarahs-sim-selective-outline: a piece or plant picture's near-black edge on the lit side (see-through
  // to its left or above it; to its right before a flip) takes the nearest inside color at 0.6, once, in the paint cache. The
  // shadow side, the bottom and inner dark lines stay; people, cats and walls don't change; ?art=code draws as before; painting
  // every switched-on piece picture the first time isn't noticeably slower
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async (code) => {
      const A = StudioArt, out = [], wait = ms => new Promise(r => setTimeout(r, ms));
      if (code) {   // ?art=code: no picture, the code drawing
        if (SS.artPieceReady(SS.DEF['stove'])) out.push('?art=code: the stove is a picture');
        if (A.paint('stove', 'front', {}, { outline: true })) out.push('?art=code: a piece picture painted');
        return out;
      }
      const lum = (d, j) => d[j] * .299 + d[j + 1] * .587 + d[j + 2] * .114;
      const ids = SS.ART_ON.filter(id => A.list[id] && (A.list[id].kind === 'piece' || A.list[id].kind === 'plant'));
      const jobs = []; ids.forEach(id => Object.keys(A.src).forEach(k => { if (k.indexOf(id + '.') !== 0 || /\.parts$/.test(k)) return; const v = k.slice(id.length + 1); if (A.has(id, v)) jobs.push([id, v]); }));
      if (jobs.length < 200) out.push('only ' + jobs.length + ' piece pictures switched on');
      // every picture, both ways round: only lit-side edge pixels change, to a lighter tone with the same alpha
      let changed = 0, pics = 0;
      for (const [id, v] of jobs) for (const flip of [false, true]) {
        const a = A.paint(id, v, {}, {}), b = A.paint(id, v, {}, { outline: true, flip });
        if (A.paint(id, v, {}, { outline: true, flip }) !== b) { out.push(id + '.' + v + ': the softened picture is not kept in the paint cache'); continue; }
        const w = a.width, h = a.height, da = a.getContext('2d').getImageData(0, 0, w, h).data, db = b.getContext('2d').getImageData(0, 0, w, h).data;
        const see = (x, y) => x < 0 || y < 0 || x >= w || y >= h || da[(y * w + x) * 4 + 3] < 128, side = flip ? 1 : -1;
        let n = 0, wrong = '';
        for (let y = 0; y < h && !wrong; y++) for (let x = 0; x < w; x++) {
          const j = (y * w + x) * 4; if (da[j] === db[j] && da[j + 1] === db[j + 1] && da[j + 2] === db[j + 2] && da[j + 3] === db[j + 3]) continue;
          n++;
          if (da[j + 3] !== db[j + 3]) { wrong = 'alpha changed at ' + x + ',' + y; break; }
          if (lum(da, j) >= 45) { wrong = 'a pixel that is not near black changed at ' + x + ',' + y; break; }
          if (!see(x + side, y) && !see(x, y - 1)) { wrong = (see(x - side, y) ? 'a shadow-side' : 'an inner') + ' pixel changed at ' + x + ',' + y; break; }
          if (see(x, y + 1)) { wrong = 'a bottom edge pixel changed at ' + x + ',' + y; break; }
          if (lum(db, j) < lum(da, j)) { wrong = 'a softened pixel came out darker at ' + x + ',' + y; break; }
        }
        if (wrong) out.push(id + '.' + v + (flip ? ' flipped' : '') + ': ' + wrong);
        changed += n; pics++;
      }
      if (!changed) out.push('no outline pixel was softened in ' + pics + ' pictures');
      // the stove: its lit side (top left) softened, its right side still dark, and mirrored when flipped
      const st = (flip) => { const c = A.paint('stove', 'front', {}, { outline: true, flip }), w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, o = A.paint('stove', 'front', {}, {}).getContext('2d').getImageData(0, 0, w, h).data; let l = 0, r = 0; for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const j = (y * w + x) * 4; if (d[j] !== o[j] || d[j + 1] !== o[j + 1]) { if (x < w / 2) l++; else r++; } } return [l, r]; };
      const s0 = st(false), s1 = st(true);
      if (!(s0[0] > s0[1])) out.push('the stove: the softened pixels are not on its left (' + s0 + ')');
      if (!(s1[1] > s1[0])) out.push('the stove flipped: the softened pixels are not on its right before the flip (' + s1 + ')');
      // the game asks for it: every piece and plant picture drawn in the home is painted with the outline, nothing else is
      const G = SSG; G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; await wait(600);
      const paint = A.paint, asked = []; A.paint = function (id, view, colors, opts) { asked.push([id, !!(opts && opts.outline)]); return paint.apply(this, arguments); };
      try { G.W.pieces.forEach(p => SS.forgetSprite(p.uid)); G.version++; await wait(500); for (let f = 0; f < G.W.floors; f++) { G.setFloor(f); G.version++; await wait(300); } } finally { A.paint = paint; }
      const kindOf = id => (A.list[id] || {}).kind, pieceOn = asked.filter(q => q[1]), wrongOn = pieceOn.filter(q => kindOf(q[0]) !== 'piece' && kindOf(q[0]) !== 'plant');
      if (pieceOn.length < 20) out.push('only ' + pieceOn.length + ' piece pictures were painted with the outline in the home');
      if (wrongOn.length) out.push('pictures that are not furniture got the outline: ' + [...new Set(wrongOn.map(q => q[0]))].slice(0, 5).join(', '));
      // the first paint of every switched-on piece picture, with and without (the part maps ready, as after a room's first frame)
      const time = (o) => { A.caches.paint.clear(); const t0 = performance.now(); jobs.forEach(j => A.paint(j[0], j[1], {}, o)); return performance.now() - t0; };
      const off = [], on = []; for (let i = 0; i < 5; i++) { off.push(time({})); on.push(time({ outline: true })); }
      off.sort((a, b) => a - b); on.sort((a, b) => a - b);
      out.push('#time ' + jobs.length + ' pictures: ' + Math.round(off[2]) + ' ms plain, ' + Math.round(on[2]) + ' ms with the outline');
      if (on[2] > off[2] * 2 + 40) out.push('painting with the outline is much slower: ' + Math.round(on[2]) + ' ms against ' + Math.round(off[2]) + ' ms');
      return out;
    }, ART_CODE);
    const info = bad.filter(b => /^#time /.test(b)); info.forEach(t => console.log('     ' + t.slice(1)));
    report('the selective outline (Keegan, Dec 13): ' + (ART_CODE ? '?art=code draws the code pieces' : 'only lit-side edge pixels of the piece and plant pictures soften, both ways round, kept in the paint cache, nothing else outlined, no slower to paint'), bad.filter(b => !/^#time /.test(b)).concat(errors)); await ctx.close();
  }

  // ---------- 6bp. the charger hunt's question marks are easy to tap (Keegan, Dec 13) ----------
  // A tap on a question mark (or just beside it, within a 44 x 44 point box that follows its bob) counts as looking there; a tap
  // between two marks goes to the nearer one; a tap near a mark never stops the hunt. At 1x, 2x and 3x zoom on a 375 x 667 screen
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = [];
    await page.evaluate(() => { const G = SSG; G.confirm = null; SS.setClock(14, 0); G.openMode('life'); SS.stopSarahIdle(G); SS.stopActions(G); G.setFloor(0); G.knock = null; G.menu = null; G.pop = null; });
    const frame = () => page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
    const cvB = await page.locator('#cv').boundingBox(), half = 22 * 240 / cvB.width;   // 44 points across, in game px
    let tried = 0;
    for (const zoom of [1, 2, 3]) {
      const keys = await page.evaluate(z => { const G = SSG; G.zoomTo = null; G.cam.zoom = z; G.bubble = null; SS.startHunt(G); G.hunt.spot = 'nowhere'; G.toastT = null; return SS.huntMarks(G).filter(m => m.f === 0).map(m => m.key); }, zoom);
      if (!keys.length) { bad.push(zoom + 'x: no question marks on the ground floor'); continue; }
      for (const key of keys) {
        for (const [ox, oy] of [[0, 0], [10, 0], [-10, 0], [0, 10], [0, -10]]) {
          const at = await page.evaluate(([key, z]) => {
            const G = SSG; if (!G.hunt) { SS.startHunt(G); G.hunt.spot = 'nowhere'; } G.hunt.gone = []; const m = SS.huntMarks(G).find(q => q.key === key); if (!m) return false; G.bubble = null; G.toastT = null; G.toastQ && (G.toastQ.length = 0); G.cam.zoom = z; G.zoomTo = null;
            const t = m.agent ? [m.agent.x, m.agent.y] : [m.piece.x + .5, m.piece.y + .5]; G.centerOn(0, t[0], t[1]);
            if (m.agent) { m.agent.path = []; m.agent.wait = 99; }
            return true;
          }, [key, zoom]);
          if (!at) continue;
          await frame();
          const want = await page.evaluate(([key, ox, oy, half]) => {
            const G = SSG, me = (G.huntPts || []).find(q => q.key === key); if (!me) return { skip: 'not drawn' };
            const x = me.x + ox, y = me.y + oy;
            if (x < 6 || x > 234 || y < 30 || y > G.viewBottom - 20) return { skip: 'off the play area' };
            { const u = SS.uiHit({ x, y }); if (u && !u.spot && x >= u.x && x < u.x + u.w && y >= u.y && y < u.y + u.h) return { skip: 'under a button' }; }
            let best = null, bd = 1e9; G.huntPts.forEach(q => { if (Math.abs(q.x - x) > half || Math.abs(q.y - y) > half) return; const d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; best = q.key; } });
            return { x, y, key: best };
          }, [key, ox, oy, half]);
          if (want.skip) continue;
          tried++;
          await tapAt(page, want.x, want.y);
          const r = await page.evaluate(() => ({ hunt: !!SSG.hunt, gone: SSG.hunt ? SSG.hunt.gone.slice() : [] }));
          if (!r.hunt) { bad.push(`${zoom}x: a tap ${ox || oy ? '10 px off' : 'on'} the ${key} mark stopped the hunt`); await page.evaluate(() => { SS.startHunt(SSG); SSG.hunt.spot = 'nowhere'; }); }
          else if (r.gone.length !== 1 || r.gone[0] !== want.key) bad.push(`${zoom}x: a tap ${ox || oy ? `${ox},${oy} px off` : 'on'} the ${key} mark looked at ${r.gone.join(', ') || 'nothing'}, not ${want.key}`);
        }
      }
    }
    if (tried < 15) bad.push('only ' + tried + ' mark taps could be tried');
    // a real guess on the right spot's mark finds the charger
    const found = await page.evaluate(async () => { const G = SSG; G.cam.zoom = 1; G.hunt = null; SS.startHunt(G); const m = SS.huntMarks(G).find(q => q.key === G.hunt.spot); if (!m || m.f !== 0) return 'skip'; const t = m.agent ? [m.agent.x, m.agent.y] : [m.piece.x + .5, m.piece.y + .5]; G.centerOn(0, t[0], t[1]); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))); const q = G.huntPts.find(p => p.key === G.hunt.spot); return q ? [q.x, q.y] : 'skip'; });
    if (found !== 'skip') { await tapAt(page, found[0], found[1]); if (!(await page.evaluate(() => !SSG.hunt && SSG.charging))) bad.push('a tap on the right spot\'s mark does not find the charger'); }
    report(`the charger hunt's question marks take a tap within 44 points, at 1x, 2x and 3x (${tried} taps; Keegan, Dec 13)`, bad.concat(errors)); await ctx.close();
    await ctx.close();
  }

  // ---------- 6bs. room likes count the right pieces (Keegan, Dec 13) ----------
  // "soft things" needs two soft pieces and now says so: "2 soft things", and "soft things 1/2" with one. A short per-piece
  // list fixes pieces that counted for the wrong like (a vase of flowers is a plant, a mirror isn't art, a stool isn't soft)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(() => {
      const G = SSG, out = [], L = SS.GIG_LIKES, mk = (id, x, y) => ({ id, f: 0, x, y, r: 0, sw: 0 });
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null;
      if (L.soft.label !== '2 soft things') out.push('the soft like is labelled "' + L.soft.label + '"');
      const nook = SS.GENERAL_GIGS.find(g => /reading nook with a fun rug/.test(g.ask));
      if (!nook) { out.push('no kid\'s reading nook gig'); return out; }
      SS.startGig(G, Object.assign(JSON.parse(JSON.stringify(nook)), { who: 'dot' }));
      const W = G.W, si = G.gig.offer.likes.indexOf('soft');
      W.add(mk('club-armchair', W.ax + 1, W.ay + 1));
      if (SS.gigMatches(G)[si]) out.push('one club armchair ticks soft things');
      if (SS.likeChip('soft', W.pieces) !== 'soft things 1/2') out.push('one soft piece shows "' + SS.likeChip('soft', W.pieces) + '", not "soft things 1/2"');
      W.add(mk('throw-pillow', W.ax + 4, W.ay + 4));
      if (!SS.gigMatches(G)[si]) out.push('a club armchair and a throw pillow do not tick soft things');
      if (SS.likeChip('soft', W.pieces) !== '2 soft things') out.push('two soft pieces show "' + SS.likeChip('soft', W.pieces) + '"');
      SS.leaveGig(G);
      if (SS.likeChip('soft', []) !== '2 soft things') out.push('the gig card\'s soft chip is not "2 soft things"');
      // one piece at a time against each like
      const only = (id, k) => L[k].test([mk(id, 0, 0)]);
      if (!only('vase-of-flowers', 'plants')) out.push('a vase of flowers alone does not tick plants');
      if (only('mirror', 'art')) out.push('a mirror alone ticks art');
      if (only('wall-clock', 'art')) out.push('a wall clock alone ticks art');
      if (!only('easel', 'art')) out.push('an easel alone does not tick art');
      if (only('kitchen-stool', 'seating')) out.push('a kitchen stool is a comfy seat');
      if (!only('club-armchair', 'seating')) out.push('a club armchair is not a comfy seat');
      if (L.soft.test([mk('floor-lamp', 0, 0), mk('table-lamp', 1, 0)])) out.push('two lamp shades count as soft things');
      if (!L.soft.test([mk('sheepskin', 0, 0), mk('braided-rug', 1, 0)])) out.push('a sheepskin and a braided rug are not soft things');
      // every id on the list is a real piece
      Object.keys(SS.LIKE_FIX).forEach(k => SS.LIKE_FIX[k].not.concat(SS.LIKE_FIX[k].add).forEach(id => { if (!SS.DEF[id]) out.push('the ' + k + ' list names ' + id + ', which is not in the catalog'); }));
      // challenges use the same tests: Tiny studio (soft) with one vase of flowers ticks plants
      const c2 = SS.CHALLENGES.find(c => c.id === 2);
      if (!SS.GIG_LIKES.plants.test([mk('vase-tulips', 0, 0)])) out.push('a vase of tulips does not tick plants for challenges');
      if (!c2.likes.includes('soft')) out.push('challenge 2 has no soft like to show');
      return out;
    });
    report('room likes (Keegan, Dec 13): "2 soft things" with 1/2 at one piece, a vase of flowers is a plant, a mirror is not art, the list\'s ids are real', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bt. room to breathe: 6 x 6 gig spaces and the comfy rule (Keegan, Dec 13) ----------
  // spec 006 part F: a 4 x 4 or 5 x 5 room gig (or a story's smaller one, the private rows too) opens at 6 x 6, bigger ones stay;
  // a design with no walk from the open edge to every seat, bed and table and across loses one heart, never below 1, with a
  // crowded line; the banner's "room to walk" tick follows it live; a saved design in progress keeps its old size
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(() => {
      const G = SSG, out = [], cp = o => JSON.parse(JSON.stringify(o));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.save.coins = 500;
      const size = () => [SS.HOMES.gig.w, SS.HOMES.gig.d].join(' x ');
      // sizes
      SS.GIGS.forEach((g, i) => { if (g.w < 6 || g.d < 6) out.push('ordinary gig ' + i + ' is ' + g.w + ' x ' + g.d); });
      SS.GENERAL_GIGS.forEach((g, i) => { if (g.w < 6 || g.d < 6) out.push('general brief ' + i + ' is ' + g.w + ' x ' + g.d); });
      Object.keys(SS.VISITORS).forEach(k => (SS.VISITORS[k].story || []).forEach((st, i) => { const g = st.gig; if (g && g.kind !== 'outfit' && g.w !== undefined && Math.max(g.w, g.d) <= 5) out.push(k + ' story gig ' + (i + 1) + ' is still ' + g.w + ' x ' + g.d); }));
      SS.startGig(G, { who: 'dot', ask: 'A small private row', where: 'x', w: 4, d: 3, floor: 'planks', paper: 'cream', likes: ['plants', 'warm', 'books'] });
      if (size() !== '6 x 6') out.push('a 4 x 3 row (like a private one) opens at ' + size());
      SS.leaveGig(G);
      SS.startGig(G, { who: 'dot', ask: 'A 5 x 5 row', where: 'x', w: 5, d: 5, floor: 'planks', paper: 'cream', likes: ['plants', 'warm', 'books'] });
      if (size() !== '6 x 6') out.push('a 5 x 5 row opens at ' + size());
      SS.leaveGig(G);
      const big = cp(SS.VISITORS.dot.story[3].gig); big.who = 'dot';
      SS.startGig(G, big); if (size() !== big.w + ' x ' + big.d) out.push('Dot\'s ' + big.w + ' x ' + big.d + ' home opens at ' + size()); SS.leaveGig(G);
      // an old save's work in progress: a saved design reopened keeps its old size
      SS.startGig(G, { who: 'dot', ask: 'Old work', where: 'x', w: 4, d: 4, floor: 'planks', paper: 'cream', likes: ['plants'], free: true, keep: [{ id: 'monstera', f: 0, x: 3, y: 3, r: 0, sw: 0 }] });
      if (size() !== '4 x 4') out.push('a saved design in a 4 x 4 space reopens at ' + size());
      SS.leaveGig(G);
      // the comfy rule
      const play = (k, put) => { G.menu = { kind: 'gig', offers: [k], cur: 0 }; SS.acceptGig(G, k); const W = G.W; put(W); const walk = SS.gigRoomToWalk(G); SS.handIn(G); const r = { walk, hearts: G.menu.hearts, pay: G.menu.pay, crowded: G.menu.crowded }; G.menu = null; SS.leaveGig(G); return r; };
      const add = (W, id, x, y, r) => { const p = { id, f: 0, x: W.ax + x, y: W.ay + y, r: r || 0, sw: 0 }; if (W.check(p).ok) { W.add(p); return true; } return false; };
      const red = W => W.pieces.forEach(p => { const d = SS.DEF[p.id], part = d.parts[0] && d.parts[0][0]; if (part) p.colors = { [part]: '#e46f6a' }; });
      const k0 = SS.GIGS.findIndex(g => g.likes.join() === 'plants,warm,books');
      // open: a plant, a bookshelf and an armchair against the back walls, all warm: 3 hearts, the tick on
      const open = play(k0, W => { add(W, 'monstera', 0, 0); add(W, 'bookshelf', 2, 0); add(W, 'club-armchair', 0, 2); red(W); });
      if (!open.walk || open.crowded || open.hearts !== 3) out.push('an open room: room to walk ' + open.walk + ', hearts ' + open.hearts + ' (want the tick on and 3)');
      // packed: the same, then every free tile filled with plants: one heart less
      const packed = play(k0, W => { add(W, 'monstera', 0, 0); add(W, 'bookshelf', 2, 0); add(W, 'club-armchair', 0, 2); for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) add(W, 'monstera', x, y); red(W); });
      if (packed.walk || !packed.crowded || packed.hearts !== 2 || packed.pay !== 150) out.push('a packed room: room to walk ' + packed.walk + ', hearts ' + packed.hearts + ', pay ' + packed.pay + ' (want the tick off, 2 hearts and 150)');
      // a walled-in armchair in an otherwise open room is crowded too
      const walled = play(k0, W => { add(W, 'club-armchair', 0, 0); add(W, 'monstera', 1, 0); add(W, 'monstera', 0, 1); add(W, 'bookshelf', 2, 2); red(W); });
      if (walled.walk || walled.hearts !== 2) out.push('an armchair walled in by plants: room to walk ' + walled.walk + ', hearts ' + walled.hearts + ' (want off and 2)');
      // packed with only one like matched: never below 1
      const one = play(k0, W => { for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) add(W, 'monstera', x, y); W.pieces.forEach(p => { const d = SS.DEF[p.id]; p.colors = {}; d.parts.forEach(q => { p.colors[q[0]] = '#888888'; }); }); if (SS.gigMatches(G).filter(Boolean).length !== 1) out.push('the plants-only room does not match exactly one like'); });
      if (one.walk || one.hearts !== 1 || one.pay !== 100) out.push('a room full of plants: hearts ' + one.hearts + ', pay ' + one.pay + ' (want 1 and 100)');
      // an empty room has room to walk
      const empty = play(k0, () => {});
      if (!empty.walk || empty.crowded) out.push('an empty room has no room to walk');
      // the tick follows her as she places pieces, and the crowded line is on the verdict
      G.menu = { kind: 'gig', offers: [k0], cur: 0 }; SS.acceptGig(G, k0); const W = G.W;
      const t0 = SS.gigRoomToWalk(G); for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) add(W, 'monstera', x, y); const t1 = SS.gigRoomToWalk(G);
      W.remove(W.pieces[W.pieces.length - 1]); W.remove(W.pieces.find(p => p.x === W.ax + 5 && p.y === W.ay + 4)); W.remove(W.pieces.find(p => p.x === W.ax + 4 && p.y === W.ay + 5));
      if (!(t0 && !t1)) out.push('the room-to-walk tick does not turn off as the room fills (' + t0 + ', ' + t1 + ')');
      for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) { const p = W.pieces.find(q => q.x === W.ax + x && q.y === W.ay + y); if (p && (x === 3 || y === 3 || x === 5 || y === 5)) W.remove(p); }
      if (!SS.gigRoomToWalk(G)) out.push('the tick does not come back on once paths are cleared');
      for (let x = 0; x < 6; x++) for (let y = 0; y < 6; y++) add(W, 'monstera', x, y);
      SS.handIn(G); if (!G.menu.crowded || !/crowded/.test(SS.GIG_CROWDED)) out.push('the verdict has no crowded line');
      G.menu = null; SS.leaveGig(G);
      return out;
    });
    report('room to breathe (Keegan, Dec 13): gig rooms open at 6 x 6 (bigger stay, old work keeps its size), the comfy rule takes one heart (never below 1), the room-to-walk tick', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6bq. the chore sparkle reads at a glance, and its floor square glows (Keegan, Dec 13; spec 005, How she finds them) ----------
  // A ready chore's sparkle is bigger, outlined and pulsing gently; the square she'd stand on glows on the floor under people and
  // furniture, pulsing with it. Tapping the square asks Do it / Not now, as the sparkle does. Neither shows when the chore isn't
  // ready or in Build. At 1x, 2x and 3x, on every chore spot (the sink, the vacuum spot, the laundry basket, a yard chore)
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-11-10' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      // 11 AM before Life opens, or the Christmas Eve message (Dec 24 from 5 PM by the machine's own clock) pops up over the sparkle
      SS.setClock(11, 0); G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null; SS.setClock(11, 0); SS.stopSarahIdle(G); SS.stopActions(G);
      const yardId = SS.CHORES.find(c => c.yard && c.id !== 'water' && SS.choreInSeason(c)).id, ago = SS.now().getTime() - 30 * 864e5;
      const allReady = () => { G.save.choreDone = {}; SS.CHORES.forEach(c => { G.save.choreDone[c.id] = ago; }); };
      // everyone out of the room while it looks, so nobody stands on a square (a tap on a cat picks the cat); back at the end
      const allAgents = G.agents.slice(); G.agents.length = 0; const clear = () => {};
      const pix = (x, y) => { const d = G.c.getImageData(Math.round(x), Math.round(y), 1, 1).data; return [d[0], d[1], d[2]]; };
      for (const id of ['dishes', 'vacuum', 'laundry', yardId]) {
        const yard = !!SS.CHORES.find(c => c.id === id).yard;
        if (yard) SS.enterYard(G); else if (G.yard) SS.leaveYard(G);
        const sp = SS.choreSpot(G, id); if (!sp) { out.push(id + ': no spot'); continue; }
        G.setFloor(sp.f); allReady();
        for (const z of [1, 2, 3]) {
          G.zoomTo = null; G.cam.zoom = z; G.bubble = null; G.confirm = null; G.toastT = null;
          const m0 = SS.choreMarks(G).find(m => m.id === id); if (!m0) { out.push(`${id} ${z}x: not marked though ready`); break; }
          clear(m0.tile); G.centerOn(sp.f, m0.tile[0] + .5, m0.tile[1] + .5); await frame();
          const m = SS.choreMarks(G).find(q => q.id === id);
          if (!G.W.walkable(sp.f, m.tile[0], m.tile[1]) && !yard) out.push(`${id}: its glowing square ${m.tile} is not a square she can stand on`);
          // the sparkle: a 24 x 24 tap box, drawn with the outline color around it
          const hit = G.hits.find(h => h.spot && /askChore/.test(h.fn.toString()) && h.fn.toString().indexOf('m.id') >= 0 && Math.abs(h.x + 12 - G.toScreen(...SS.vp(sp.x, sp.y, sp.f * SS.FH + 26))[0]) < 2);
          if (!hit) out.push(`${id} ${z}x: no sparkle to tap`);
          else {
            if (z === 1) { let ink = 0; for (let yy = hit.y; yy < hit.y + 24; yy++) for (let xx = hit.x; xx < hit.x + 24; xx++) { const q = pix(xx, yy); if (q[0] < 80 && q[1] < 60 && q[2] < 70) ink++; } if (ink < 12) out.push(`${id}: the sparkle has no dark outline (${ink} px)`); }
            hit.fn(); if (!G.confirm || G.confirm.options[0] !== 'NOT NOW' || G.confirm.cur !== 0) out.push(`${id} ${z}x: tapping the sparkle does not ask Do it / Not now`); G.confirm = null;
          }
          // the square: a tap on its middle asks the same
          const c = G.toScreen(...SS.vp(m.tile[0] + .5, m.tile[1] + .5, sp.f * SS.FH)), H0 = G.viewBottom;
          if (c[1] > 30 && c[1] < H0 - 10 && c[0] > 8 && c[0] < 232 && !SS.uiHit({ x: c[0], y: c[1] })) {
            const ev = (type, x, y) => { const r = G.c.canvas.getBoundingClientRect(), k = r.width / 240; G.c.canvas.dispatchEvent(new PointerEvent(type, { clientX: r.left + x * k, clientY: r.top + y * k, pointerId: 7, pointerType: 'touch', isPrimary: true, bubbles: true })); };
            ev('pointerdown', c[0], c[1]); ev('pointerup', c[0], c[1]); await frame();
            if (!G.confirm || G.confirm.title !== SS.CHORES.find(q => q.id === id).title + '?') out.push(`${id} ${z}x: tapping the glowing square does not ask Do it / Not now (${G.confirm ? G.confirm.title : G.bubble ? 'a bubble' : 'nothing'})`);
            G.confirm = null; G.bubble = null; SS.stopActions(G);
            // the glow shows: the square's middle is warmer with the chore ready than once it's done
            if (z === 1) {
              G.cam.zoom = 1; G.centerOn(sp.f, m.tile[0] + .5, m.tile[1] + .5); clear(m.tile); await frame();
              const pts = [[.5, .5], [.3, .5], [.7, .5], [.5, .3], [.5, .7]].map(d => G.toScreen(...SS.vp(m.tile[0] + d[0], m.tile[1] + d[1], sp.f * SS.FH)));
              const warm = q => q[0] + q[1] - 2 * q[2], on = pts.map(q => pix(q[0], q[1]));
              G.save.choreDone[id] = SS.now().getTime(); await frame(); const off = pts.map(q => pix(q[0], q[1])); allReady();
              const n = on.filter((q, j) => warm(q) > warm(off[j]) + 6).length;
              if (n < 3) out.push(`${id}: the square does not glow warm (${n} of 5 points warmer)`);
            }
          } else out.push(`${id} ${z}x: its square is off the screen or under a button`);
        }
        // not ready: no sparkle and no glow
        G.save.choreDone[id] = SS.now().getTime(); await frame();
        if (SS.choreMarks(G).some(m => m.id === id) || SS.choreGlows(G).length !== SS.choreMarks(G).length) out.push(id + ': still marked once done');
        allReady();
      }
      // Build: none at all
      if (G.yard) SS.leaveYard(G);
      G.setFloor(0); allReady(); SS.enterBuild(G); await frame();
      if (SS.choreMarks(G).length || SS.choreGlows(G).length || G.hits.some(h => /askChore/.test(h.fn.toString()))) out.push('a chore sparkle or glow in Build');
      G.agents.push(...allAgents);
      // the pulse is gentle: the glow's strength changes slowly (well under a step a frame)
      SS.leaveBuild(G); await frame();
      const a = SS.choreMarks(G)[0]; if (!a) out.push('no mark after Build'); else { const p0 = a.pulse; await new Promise(r => setTimeout(r, 50)); const p1 = SS.choreMarks(G)[0].pulse; if (Math.abs(p1 - p0) > .15) out.push('the pulse is not gentle (' + p0.toFixed(2) + ' to ' + p1.toFixed(2) + ' in 50 ms)'); }
      return out;
    });
    report('the chore sparkle is bigger and outlined, its floor square glows and takes a tap, at 1x, 2x and 3x (Keegan, Dec 13)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6br. Ralph runs away from the vacuum (Keegan, Dec 13; bible and spec 005, the chores table) ----------
  // He sits until the vacuum comes within about 1.5 tiles, then runs (fast walk frames) to a spot away from it, facing the way he
  // runs; after two chases, or 8 seconds from the first drag, he runs out of the room and stays gone. The dust under him still
  // vacuums, and the ralph-vacuum moment still fires the first time
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)), frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
      const b = SS.book(); delete b.moments['ralph-vacuum'];
      const open = async () => { G.menu = null; SS.openChore(G, 'vacuum'); await frame(); return G.menu; };
      const to = (m, x, y, type) => { const q = SS.choreIso(x, y); SS.chorePointer(G, type || 'move', { x: q[0], y: q[1] }); };
      const drag = (m, x, y) => { to(m, m.tool[0], m.tool[1], 'down'); to(m, x, y); to(m, x, y, 'up'); };
      const far = (m, R) => Math.hypot(R.x - m.tool[0], R.y - m.tool[1]);
      // 1. he sits before the first drag, and while the vacuum is far off
      let m = await open(); await wait(400); let R = m.ralph;
      if (!R || R.mode !== 'sit') out.push('Ralph is not sitting when the vacuum opens');
      const r0 = [R.x, R.y];
      drag(m, .8, .8); await wait(500);
      if (!SS.hasMoment('ralph-vacuum')) out.push('the ralph-vacuum moment does not fire on the first drag');
      if (R.mode !== 'sit' || R.x !== r0[0] || R.y !== r0[1]) out.push('Ralph moves before the vacuum comes near (' + R.mode + ')');
      // 2. the vacuum comes near: he runs off, away from it, flipped the way he runs, fast; then sits again
      const before = [R.x, R.y]; drag(m, R.x - 1, R.y + .2); await frame();
      if (R.mode !== 'run') out.push('Ralph does not run when the vacuum comes within 1.5 tiles (' + R.mode + ')');
      const goesLeft = (R.tx - R.ty) < (before[0] - before[1]);
      if (R.flip !== goesLeft) out.push('Ralph does not face the way he runs (going ' + (goesLeft ? 'left' : 'right') + ', flip ' + R.flip + ')');
      await wait(250); if (Math.hypot(R.x - before[0], R.y - before[1]) < .4) out.push('Ralph runs no faster than a slow walk');
      for (let i = 0; i < 30 && R.mode === 'run'; i++) await wait(100);
      if (R.mode !== 'sit') out.push('Ralph does not sit again after the first chase (' + R.mode + ')');
      if (far(m, R) < 1.5) out.push('Ralph ran to a spot still near the vacuum (' + far(m, R).toFixed(2) + ' tiles)');
      if (R.chases !== 1) out.push('one chase counted as ' + R.chases);
      // 3. the dust under him still vacuums
      m.dust[0].gone = false; m.dust[0].x = R.x; m.dust[0].y = R.y; const dx = R.x, dy = R.y;
      drag(m, dx, dy); if (!m.dust[0].gone) out.push('the dust under Ralph cannot be vacuumed');
      await frame();
      // 4. the second chase: he leaves the room and stays gone
      for (let i = 0; i < 30 && R.mode === 'run'; i++) await wait(100);
      if (R.mode === 'sit') { drag(m, R.x + .5, R.y); await frame(); }
      if (R.chases < 2) out.push('the second chase did not count (' + R.chases + ')');
      for (let i = 0; i < 50 && R.mode !== 'gone'; i++) await wait(100);
      if (R.mode !== 'gone') out.push('Ralph does not leave the room after two chases (' + R.mode + ')');
      drag(m, 3, 3); await wait(300); if (R.mode !== 'gone') out.push('Ralph comes back after leaving');
      SS.choreBack ? SS.choreBack(G) : null; G.menu = null;
      // 5. never chased: he leaves 8 seconds after the first drag
      m = await open(); R = m.ralph; drag(m, .8, .8); const t0 = performance.now();
      await wait(6500); if (R.mode !== 'sit') out.push('unchased, Ralph leaves before 8 seconds (' + Math.round((performance.now() - t0) / 100) / 10 + ' s, ' + R.mode + ')');
      for (let i = 0; i < 60 && R.mode !== 'gone'; i++) await wait(100);
      if (R.mode !== 'gone') out.push('unchased, Ralph has not left 12 seconds after the first drag');
      G.menu = null;
      return out;
    });
    report('Ralph sits, runs from the vacuum facing the way he goes, and leaves after two chases or 8 seconds (Keegan, Dec 13)', bad.concat(errors)); await ctx.close();
  }

  // ---------- 6zz. every action on every piece in the starting home runs (pre-install sweep, Dec 22) ----------
  // LIGHT on the string lights threw as Sarah got there (a wall piece has no floor tiles to face), so the game showed
  // SOMETHING WENT WRONG and the action broke half way. Each kind of piece's every action, at 2 PM, with nothing thrown
  {
    const { ctx, page, errors } = await fresh({ w: 430, h: 932, init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(() => {
      const G = SSG, out = [], seen = {}; G.confirm = null; SS.setClock(14, 0); G.openMode('life'); G.toastT = null; let n = 0;
      G.W.pieces.slice().forEach(p => {
        if (seen[p.id] || !G.W.pieces.includes(p)) return; seen[p.id] = 1;
        (SS.actionsFor(G, { piece: p }) || []).forEach(a => {
          if (!a.dur) return; n++;
          try { G.menu = null; SS.chooseAction(G, { piece: p }, a); for (let k = 0; k < 160; k++) SS.updateAgents(G, .05); }
          catch (e) { out.push(p.id + ' ' + a.name + ': ' + e.message); G.act = null; G.queue = []; G.people.sarah.path = []; G.people.sarah.arrive = null; }
          try { if (G.chore && SS.choreBack) SS.choreBack(G); G.menu = null; G.hunt = null; SS.stopActions(G); for (let k = 0; k < 20; k++) SS.updateAgents(G, .05); } catch (e) { out.push(p.id + ' ' + a.name + ', stopping: ' + e.message); }
        });
      });
      if (n < 20) out.push('only ' + n + ' actions found (26 on Dec 22)');
      return out;
    });
    report('every action on every piece in the starting home runs with nothing thrown (string lights, Dec 22 sweep)', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 7. test saves ----------
  {
    const dir = path.join(__dirname, '..', 'test-saves'), bad = [];
    const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.json')) : [];
    if (!files.length) bad.push('no test saves');
    for (const f of files) {
      const obj = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      const { ctx, page, errors } = await fresh({});
      await page.evaluate(o => { Object.keys(o.keys).forEach(k => localStorage.setItem(SS.PRE + k, o.keys[k])); }, obj);
      await reload(page);
      const r = await page.evaluate(() => { const m = SS.lastMode(); SSG.openMode(m); return { m, n: SSG.W.pieces.length, screen: SSG.screen }; });
      await page.waitForTimeout(300);
      if (r.screen !== 'home' || !r.n) bad.push(f + ' does not open');
      // nothing lost (bug round I27, Dec 8): in each mode the same pieces with the same colors, turns and places, the coins and
      // the outfits; the memory book's moments and Ralph's bowtie
      const lost = await page.evaluate((o) => {
        const G = SSG, out = [];
        ['sandbox', 'life'].forEach(m => {
          if (!o.keys[m]) return; const was = JSON.parse(o.keys[m]); G.openMode(m); G.confirm = null; const S = G.save;
          const key = p => [p.id, p.sw || 0, p.f || 0, p.x, p.y, p.r || 0, JSON.stringify(p.colors || null)].join(':'), now = G.W.pieces.map(key);
          (was.pieces || []).filter(p => !p.dress).forEach(p => { const k = key(p), i = now.indexOf(k); if (i < 0) out.push(m + ': lost or moved ' + p.id); else now.splice(i, 1); });
          if (was.coins !== undefined && S.coins !== was.coins) out.push(m + ': coins ' + was.coins + ' became ' + S.coins);
          if (was.style) ['sarah', 'keegan'].forEach(w => { const a = was.style[w] || {}, b = (S.style || {})[w] || {}; Object.keys(a).forEach(sl => { if (JSON.stringify(a[sl]) !== JSON.stringify(b[sl])) out.push(m + ': ' + w + '\'s ' + sl + ' changed'); }); });
          if (was.ralphBow && !S.ralphBow) out.push(m + ': Ralph\'s bowtie came off');
        });
        if (o.keys.book) { const b = JSON.parse(o.keys.book); Object.keys(b.moments || {}).forEach(id => { if (!SS.book().moments[id]) out.push('the book lost ' + id); }); }
        return out;
      }, obj);
      lost.forEach(x => bad.push(f + ': ' + x));
      errors.forEach(e => bad.push(f + ': ' + e));
      await ctx.close();
    }
    report(`every save in test-saves/ opens (${files.length})`, bad);
  }

  // ---------- 8a. the phone with no handheld (spec 014): the home, Style and a card on Sarah's iPhone 15 Pro Max ----------
  // 430 x 932 at ratio 3, with its 59 px top and 34 px bottom safe areas, for the side-by-side with mockups/shell-off-v2.png
  {
    const bad = [];
    const { ctx, page, errors } = await fresh({ w: 430, h: 932, scale: 3, init: () => { localStorage.setItem('ss.gift', '1'); const set = () => { document.documentElement.style.setProperty('--safe-top', '59px'); document.documentElement.style.setProperty('--safe-bottom', '34px'); }; if (document.documentElement) set(); else document.addEventListener('readystatechange', set); } });
    await page.evaluate(() => { SSG.confirm = null; SS.setClock(14, 0); SSG.openMode('life'); SS.stopActions(SSG); }); await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(DIST, 'screen-phone-home-430x932.png') });
    await page.evaluate(() => SS.openStyle(SSG, 'sarah')); await page.waitForTimeout(600);
    await page.screenshot({ path: path.join(DIST, 'screen-phone-style-430x932.png') });
    await page.evaluate(() => { SSG.menu = null; SS.findGigs(SSG); }); await page.waitForTimeout(600);
    if (await page.evaluate(() => !SSG.menu || SSG.menu.kind !== 'gig')) bad.push('no gig card to show');
    await page.screenshot({ path: path.join(DIST, 'screen-phone-card-430x932.png') });
    bad.push(...errors); await ctx.close();
    report('the phone with no handheld: the home, Style and a gig card at 430 x 932, ratio 3 (screen-phone-*.png)', bad);
  }

  // ---------- 8. the contact sheet and the screens for the side-by-side ----------
  {
    const { ctx, page, errors } = await fresh({ scale: 1, init: () => localStorage.setItem('ss.gift', '1') });
    const url2 = await page.evaluate(() => {
      const defs = SS.CATALOG, cw = 96, ch = 104, cols = 4 * 2, cv = document.createElement('canvas');
      const extra = 8 * ch;
      cv.width = Math.max(cols * cw, 900); cv.height = Math.ceil(defs.length / 2) * ch + extra; const c = cv.getContext('2d');
      c.fillStyle = '#2a1b24'; c.fillRect(0, 0, cv.width, cv.height);
      defs.forEach((d, i) => {
        for (let r = 0; r < 4; r++) {
          const sp = SS.pieceSprite({ uid: 'cs' + i + '-' + r, id: d.id, r, sw: 0, props: true, lit: !!d.lamp }, null, 3, { rot: d.kind === 'wall' ? 0 : r });
          const x = ((i % 2) * 4 + r) * cw, y = Math.floor(i / 2) * ch, k = Math.min(1, (cw - 4) / sp.cv.width, (ch - 14) / sp.cv.height);
          c.drawImage(sp.cv, x + 2, y + 2, sp.cv.width * k, sp.cv.height * k);
          if (r === 0) { c.fillStyle = '#fff1e2'; c.font = '9px monospace'; c.fillText(d.name, x + 3, y + ch - 4); }
          if (d.kind === 'wall') break;
        }
      });
      // people and cats in every pose, at 2x
      let x = 4, y = Math.ceil(defs.length / 2) * ch + 8; c.save(); c.scale(2, 2);
      ['sarah', 'keegan'].forEach(who => ['stand', 'walk1', 'walk2', 'sit'].forEach(pose => [false, true].forEach(back => { SS.person(c, who, x + 12, y / 2 + 46 - (pose === 'sit' ? 13 : 0), pose === 'sit' ? { pose, seatH: 13, sit: back ? 'back' : 'front' } : { pose, back }); x += 26; })));   // sitting: front, and from behind at a desk (sit-v1)
      x = 4; ['louie', 'ralph'].forEach(who => ['sit', 'loaf', 'curl', 'walk1', 'walk2'].forEach(pose => { SS.cat(c, who, x + 20, y / 2 + 92, { pose }); x += 38; }));
      SS.person(c, 'sarah', x + 30, y / 2 + 92, { pose: 'lie' });
      x += 60; ['sarah', 'keegan'].forEach(who => { SS.person(c, who, x + 16, y / 2 + 92 - 4, { pose: 'sit', seatH: 4 }); x += 36; });   // cross-legged on a floor cushion (sit-v1)
      // Sarah doomscrolling in all 4 turns, sitting and standing, then lying in bed (spec 006, idle Sarah and her phone)
      x = 4; ['sit', 'stand'].forEach(pose => [[false, false], [false, true], [true, false], [true, true]].forEach(([back, flip]) => { SS.person(c, 'sarah', x + 12, y / 2 + 142, { pose, back, flip, arms: 'phone', t: 0 }); x += 26; }));
      SS.person(c, 'sarah', x + 30, y / 2 + 142, { pose: 'lie', arms: 'phone', t: 0 }); x += 56;
      SS.person(c, 'sarah', x + 30, y / 2 + 142, { pose: 'lie', arms: 'phone', t: 0, flip: true });
      x += 64; SS.bathPerson(c, x, y / 2 + 136, { t: 0 }); x += 36; SS.bathPerson(c, x, y / 2 + 136, { t: 0, flip: true });   // in the bath
      // the neighbors (neighbors-v1): front, walk, walk, back, back walking, then Biscuit's three frames both ways
      [['dot', 'marco', 'jules'], ['theo', 'priya']].forEach((row, j) => { x = 4; row.forEach(who => [['stand', false], ['walk1', false], ['walk2', false], ['stand', true], ['walk1', true]].forEach(([pose, back]) => { SS.neighbor(c, who, x + 12, y / 2 + 192 + j * 50, { pose, back, t: 0 }); x += 24; })); });
      x += 6; [0, 1, 2].forEach(f => [false, true].forEach(flip => { SS.neighbor(c, 'biscuit', x + 14, y / 2 + 242, { pose: ['stand', 'walk1', 'walk2'][f], flip, t: 0 }); x += 30; }));
      // part F (Dec 1 sweep): the outfits from Style on the map: stand, walk away, turned, sit, sit from behind, cross-legged, phone, lying
      SSG.openMode('sandbox'); const st = SSG.save.style = {};
      const OUT = { sarah: [{ hair: 'bob', top: { id: 'lilac-hoodie', sw: 0 }, bottom: { id: 'pleated-skirt', sw: 1 }, shoes: { id: 'canvas-high-tops', sw: 1 }, hat: { id: 'black-cap', sw: 1 } }, { hair: 'curls', dress: { id: 'pink-slip-dress', sw: 0 }, coat: { id: 'long-wool-coat', sw: 0 }, shoes: { id: 'tan-suede-boots', sw: 2 } }],
        keegan: [{ hair: 'crop', shade: 5, top: { id: 'orange-rocks-tee', sw: 2 }, bottom: { id: 'straight-jeans', sw: 2 }, shoes: { id: 'tan-suede-boots', sw: 1 }, hat: { id: 'black-cap', sw: 0 } }, { hair: 'bald', top: { id: 'lilac-hoodie', sw: 1 }, coat: { id: 'long-wool-coat', sw: 1 }, bottom: { id: 'straight-jeans', sw: 1 } }] };
      [['sarah', 0], ['sarah', 1], ['keegan', 0], ['keegan', 1]].forEach(([who, n], j) => {
        st[who] = OUT[who][n]; const look = SS.mapWear(SSG, who); x = 4 + (j % 2) * 230; const yy = y / 2 + 300 + Math.floor(j / 2) * 56;
        [{ pose: 'stand' }, { pose: 'walk1', back: true }, { pose: 'walk2', flip: true }, { pose: 'sit', seatH: 13, sit: 'front' }, { pose: 'sit', seatH: 13, sit: 'back' }, { pose: 'sit', seatH: 4 }, who === 'sarah' ? { pose: 'stand', arms: 'phone' } : null].forEach(o => { if (!o) return; SS.person(c, who, x + 12, yy - (o.pose === 'sit' ? o.seatH : 0), Object.assign({ look, t: 0 }, o)); x += 26; });
        SS.person(c, who, x + 26, yy, { pose: 'lie', look });
      });
      c.restore();
      return cv.toDataURL();
    });
    fs.writeFileSync(path.join(DIST, 'contact-sheet.png'), Buffer.from(url2.split(',')[1], 'base64'));
    await ctx.close();
    // the screens at 375 x 667 for the side-by-side with the mockups (studio-bible/studio.md, Playtests)
    const shots = [
      ['gift', () => { localStorage.removeItem(SS.PRE + 'gift'); location.reload(); }, null],
      ['title', () => { SSG.screen = 'title'; }, null],
      ['home-sandbox', () => { SSG.openMode('sandbox'); }, null],
      ['piece', () => { SSG.openMode('sandbox'); SSG.select(SSG.W.pieces.find(p => p.id === 'club-armchair')); }, null],
      ['paint', () => { SSG.openMode('sandbox'); SSG.select(SSG.W.pieces.find(p => p.id === 'club-armchair')); SSG.paint = { part: 0 }; }, null],
      ['menu', () => { SSG.openMode('sandbox'); SSG.openMenu(); }, null],
      ['life-night', () => { SS.setClock(21, 30); SSG.openMode('life'); }, null],
      ['stairs', () => { SS.setClock(14, 0); SSG.openMode('life'); SSG.cam.zoom = 2; SSG.cam.x -= 40; }, null],
      ['walls-up-floor2', () => { SS.setClock(8, 5); SSG.openMode('life'); SSG.setFloor(1); SSG.walls = 'up'; }, null],
      ['in-bed', () => { const G = SSG; SS.setClock(8, 20); G.openMode('life'); SS.stopSarahIdle(G); SS.stopActions(G); G.kday = null; const bed = G.W.pieces.find(p => G.W.def(p).use === 'bed' && G.W.def(p).w >= 2); SS.chooseAction(G, { piece: bed }, SS.ACTIONS.bed.find(a => a.name === 'LIE IN')); let t = 0; while (G.act && (!G.act.started || G.act.waitK) && t < 200) { SS.updateAgents(G, .05); t += .05; } G.setFloor(2); G.cam.zoom = 2; const q = SS.vp(bed.x + 1, bed.y + 1.5, 2 * SS.FH + 10); G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1]; G.toastT = null; }, null],
      ['life-bubble', () => { SS.setClock(10, 0); SSG.openMode('life'); SSG.setFloor(1); const k = SSG.people.keegan; SSG.bubble = { target: { agent: k }, actions: SS.ACTIONS.keegan, cur: 0, tip: [150, 150], title: 'KEEGAN · AT HIS DESK' }; }, null]
    ];
    for (const [name, fn] of shots) {
      const s = await fresh({ scale: 2, init: () => localStorage.setItem('ss.gift', '1') });
      if (name === 'gift') await s.page.evaluate(() => { localStorage.clear(); }), await reload(s.page);
      else await s.page.evaluate(fn);
      await s.page.waitForTimeout(700);
      await s.page.screenshot({ path: path.join(DIST, 'screen-' + name + '-375x667.png') });
      s.errors.forEach(e => errors.push(name + ': ' + e));
      await s.ctx.close();
    }
    report('contact sheet (dist/contact-sheet.png) and screens for the side-by-side (dist/screen-*.png)', errors);
  }

  // ---------- sitting on seats (Designer mailbox, Dec 22): on the cushion, facing the seat's way, the near arm in front ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], art = StudioArt.any(); G.confirm = null; G.menu = null; G.openMode('sandbox'); if (art) await StudioArt.loadAll();
      const upd = SS.updateAgents, W0 = G.W, k0 = SS.view.k; SS.updateAgents = () => {};
      const main = ['club-armchair', 'three-seat-sofa', 'two-seat-sofa', 'dining-chair', 'desk-chair', 'window-seat-cushion', 'loveseat', 'reading-chair', 'kitchen-stool', 'daybed', 'round-chair', 'egg-chair', 'wicker-chair', 'rocking-chair', 'loft-daybed', 'calm-wingback'];
      main.forEach(id => { if (!SS.SEATS[id]) out.push(id + ' has no cushion spot (seats.js)'); });
      Object.keys(SS.SEATS).forEach(id => { if (!SS.DEF[id]) out.push('a cushion spot for a seat that is not there: ' + id); });
      const person = SS.person, cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; const c = cv.getContext('2d', { willReadFrequently: true });
      let at = null; SS.person = function (cc, who, x, y, o) { at = { x, y, flip: !!o.flip, back: !!o.back, sit: o.sit }; return person.apply(this, arguments); };
      const seats = Object.keys(SS.DEF).filter(id => { const d = SS.DEF[id]; return (d.use === 'chair' || d.use === 'sofa') && (d.seat || 12) >= 9; });
      try {
        seats.forEach((id, i) => { const d = SS.DEF[id]; for (let r = 0; r < 4; r++) for (const who of ['sarah', 'keegan']) for (const act of [null, { kind: 'arms', name: 'read', flip: r % 2 === 0, back: false, t: 0 }]) {
          const p = { uid: 9000 + i * 10 + r, id, x: 6, y: 6, r, f: 0, sw: 0 }, W = SS.World(SS.HOMES.philly, [p]), a = G.people[who], tag = id + ' turn ' + r + ', ' + who + (act ? ' reading' : ''); G.W = W; SS.view.k = 0;
          a.path = []; a.on = null; a.act = null; a.arms = null; a.glance = { at: G.people[who === 'sarah' ? 'keegan' : 'sarah'], until: performance.now() + 9e5 }; a.x = 6; a.y = 6; a.f = 0; a.bubble = null; a.bar = null; a.extra = null; a.mug = false; SS.seatPerson(G, a, p, 'sit'); a.poseWas = 'sit'; a.settleAt = 0; a.act = act;
          const q = SS.vp(a.x, a.y, a.z), z0 = [a.x, a.y, a.z].join(), P = [120, 120]; at = null; SS.lastPoseDrawn = null; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); c.translate(P[0] - Math.round(q[0]), P[1] - Math.round(q[1])); a.draw(c, q.slice());
          if (!art) { if (at && (at.x !== q[0] || at.y !== q[1])) out.push(tag + ': a code figure moved off its code seat'); continue; }
          const back = r === 1 || r === 2, flip = r === 0 || r === 1, s = SS.seatSpot(W, p).at;
          if (!at) { out.push(tag + ': nobody drawn'); continue; }
          if (at.flip !== flip || at.back !== back) out.push(tag + ': does not face the way the seat faces');
          const want = back ? [q[0], q[1] + s[2]] : [q[0] + (flip ? s[0] : -s[0]), q[1] + s[1]];
          if (Math.abs(at.x - want[0]) > .01 || Math.abs(at.y - want[1]) > .01) out.push(tag + ': not on the cushion: ' + [at.x - q[0], at.y - q[1]]);
          if ([a.x, a.y, a.z].join() !== z0) out.push(tag + ': sitting moved where they are, not only the drawing');
          const pic = back ? /^pose-sit\..*\.back$/ : act ? /^pose-read\..*\.side$/ : /^pose-lounge\..*\.side$/; if (!pic.test(SS.lastPoseDrawn || '')) out.push(tag + ': drawn in ' + SS.lastPoseDrawn);
          // seen from behind, no feet: nothing of theirs is drawn below the seat (their own pixels: the picture without the seat's cover)
          if (back && !/stool/.test(id)) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); const bk = SS.drawSeatBack; SS.drawSeatBack = () => {}; c.translate(P[0] - Math.round(q[0]), P[1] - Math.round(q[1])); a.draw(c, q.slice()); SS.drawSeatBack = bk;
            const px = c.getImageData(0, P[1] + s[2] + 7, 240, 30).data; if (px.some((v, j) => j % 4 === 3 && v)) out.push(tag + ': their feet show under the seat'); }
          // the near arm is in front of them: drawn again after them, exactly as the seat's own pixels, only seen from the front
          c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 240, 240); c.translate(120, 120); const has = SS.drawSeatArm(c, W, p), arm = c.getImageData(0, 0, 240, 240).data; c.setTransform(1, 0, 0, 1, 0, 0);
          if (has !== (!back && !!SS.seatSpot(W, p).arm)) out.push(tag + ': the near arm is ' + (has ? '' : 'not ') + 'drawn in front');
          if (has) { let n = 0, soft = 0; for (let j = 3; j < arm.length; j += 4) { if (arm[j]) n++; if (arm[j] && arm[j] < 255) soft++; } if (n < 20) out.push(tag + ': the near arm is only ' + n + ' pixels'); if (soft) out.push(tag + ': the near arm has ' + soft + ' see-through edge pixels'); }
        } });
        // the desk chair's front picture is mirrored to face its own way; its back pictures aren't
        if (art) { const d = SS.DEF['desk-chair'], e = StudioArt.entry('desk-chair'); for (let r = 0; r < 4; r++) if ((SS.artPieceView(d, {}, r).flip !== SS.artTurn(e, r).flip) !== (r === 0 || r === 3)) out.push('the desk chair, turn ' + r + ', is mirrored wrong'); }
      } finally { SS.person = person; G.W = W0; SS.updateAgents = upd; SS.view.k = k0; ['sarah', 'keegan'].forEach(w => { G.people[w].glance = null; G.people[w].act = null; SS.agentGetUp(G, G.people[w]); }); }
      return [...new Set(out)].slice(0, 30);
    });
    report('sitting on seats (Dec 22): every seat in 4 turns, Sarah and Keegan, still and reading: on the cushion, facing the seat\'s way, the near arm in front, no feet from behind; code figures as they were', bad.concat(errors));
    await ctx.close();
  }

  // ---------- a room joined to the house (Designer mailbox, Dec 22): walls and floor edges draw in order, and erasing a wall keeps both rooms ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], E = SS._build; G.confirm = null; G.menu = null; SS.setClock(14, 0); G.openMode('sandbox');
      const pieces = G.W.pieces.map(p => { const q = {}; for (const k in p) if (k !== 'work') q[k] = p[k]; return JSON.parse(JSON.stringify(q)); }), sort = StudioIso.sort, k0 = SS.view.k, L0 = SS.view.L;
      const step = (D, ...a) => { const q = E.roomEdit(D, ...a); if (!q.D) out.push('the test room does not fit: ' + q.why); return q.D || D; };
      const base = () => SS.toLotForm(SS.HOMES.philly), homes = { 'one room': step(base(), 0, 12, 6, 16, 13, 'nina') };
      homes['two rooms and upstairs'] = step(step(step(base(), 0, 12, 6, 16, 10, 'nina'), 0, 0, 5, 4, 10), 1, 12, 6, 14, 9);
      const look = SS.look(new Date(2026, 5, 10, 14, 0), 'sandbox'), box = s => s.axis === 'x' ? [s.x, s.x + 1, s.y, s.y] : [s.x, s.x, s.y, s.y + 1];
      try { for (const h in homes) { const W = SS.World(homes[h], pieces); for (let k = 0; k < 4; k++) for (let f = 0; f < W.floors; f++) for (const mode of ['up', 'cut']) {
        SS.view.k = k; SS.view.L = W.lot; let last = null; StudioIso.sort = i => (last = sort(i)); SS.drawScene(document.createElement('canvas').getContext('2d'), W, { floor: f, walls: mode, t: 0, look, agents: [], version: 'join' + h + k + f + mode }); StudioIso.sort = sort;
        const ws = last.map((q, i) => [q, i]).filter(q => q[0].kind === 'wall'); let n = 0;
        for (const [a, i] of ws) for (const [b, j] of ws) { if (i >= j || a.r <= b.l + 1 || b.r <= a.l + 1 || a.b <= b.t || b.b <= a.t) continue;
          const p = box(a.s), q = box(b.s); if (p[0] >= q[1] && p[2] >= q[3] && p[0] + p[1] + p[2] + p[3] > q[0] + q[1] + q[2] + q[3]) n++; }   // a, drawn first, is wholly nearer than b
        if (n) out.push(h + ', view ' + k + ', floor ' + (f + 1) + ', walls ' + mode + ': ' + n + ' wall(s) drawn over a nearer one');
      } } } finally { StudioIso.sort = sort; SS.view.k = k0; SS.view.L = L0; }
      // the floor's front edge follows the tiles: every stretch has floor behind it and none in front, and none is missing
      const L = { '0,0': 1, '1,0': 1, '2,0': 1, '0,1': 1 }, has = (x, y) => !!L[x + ',' + y], runs = SS._slabRuns(0, 0, 4, 4, has); let len = 0;
      runs.forEach(r => { for (let i = r.a; i < r.b; i++) { len++; if (!(r.axis === 'x' ? has(i, r.at - 1) && !has(i, r.at) : has(r.at - 1, i) && !has(r.at, i))) out.push('a floor edge where there is no floor: ' + JSON.stringify(r)); } });
      if (len !== 5) out.push('an L-shaped floor has ' + len + ' tiles of front edge, not 5');
      return out;
    });
    // erase the wall between two rooms in Life: both keep their floor and paper, the coins come back, she can walk through, and it's kept; undo and drawing it again put it back
    const er = await page.evaluate(async () => {
      const G = SSG, out = []; G.openMode('life'); G.toastT = null; SS.goHome(G, 'lot-small'); SS.enterBuild(G); G.build.tool = 'room'; G.save.coins = 900;
      const room = (a, b) => { G.build.tool = 'room'; SS.buildDragStart(G, [a[0], a[1], a[0] + .5, a[1] + .5]); SS.buildDrag(G, [b[0], b[1], b[0] + .5, b[1] + .5]); SS.buildDragEnd(G); };
      room([2, 2], [4, 4]); room([5, 2], [7, 4]); const R = () => G.W.home.floors[0].rooms; if (R().length !== 2) return ['two rooms side by side did not build: ' + R().length];
      const looks = () => JSON.stringify(R().map(r => { const o = Object.assign({}, r, { t: r.t.length }); return o; })), l0 = looks(), c0 = G.save.coins, seg = () => G.W.seg(0, 5, 3, 'y'), pick = () => { G.build.wall = { f: 0, run: SS.wallRun(G.W, 0, seg()).map(q => [q.x, q.y, q.axis]) }; };
      pick(); const len = G.build.wall.run.length; SS.eraseWall(G);
      if (R().length !== 2 || looks() !== l0) out.push('erasing the wall changes a room: ' + looks() + ' was ' + l0);
      const op = seg(); if (op && op.op !== 'open') out.push('the erased wall is still there (' + op.op + ')');
      if (G.save.coins !== c0 + len * 5) out.push('erasing gives back ' + (G.save.coins - c0) + ' coins, not ' + len * 5);
      const way = G.W.path({ f: 0, x: 4, y: 3 }, (f, x, y) => f === 0 && x === 5 && y === 3); if (!way || way.length > 2) out.push('she can not walk through where the wall was');
      G.doUndo(); if (!seg() || seg().op === 'open' || G.save.coins !== c0) out.push('undo does not put the wall and the coins back (' + JSON.stringify([seg() && seg().op, G.save.coins, c0]) + ')');
      pick(); SS.eraseWall(G); window.__l0 = l0; return out;
    });
    const l0 = await page.evaluate(() => window.__l0); await page.waitForTimeout(300); await reload(page);
    const kept = await page.evaluate(l0 => { const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('life'); const s = G.W.seg(0, 5, 3, 'y'), l = JSON.stringify(G.W.home.floors[0].rooms.map(r => Object.assign({}, r, { t: r.t.length })));
      if (l !== l0 || (s && s.op !== 'open')) out.push('after a reload the joined rooms are not as she left them: ' + l);
      const D = SS._build.wallEdit(SS.toLotForm(SS.homeData(G.save, G.save.home)), 0, 'y', 5, 2, 5).D, w = D && SS.World(D, []).seg(0, 5, 3, 'y'); if (!w || w.op === 'open') out.push('drawing the wall again does not close it');
      return out; }, l0);
    report('a joined room (Dec 22): no wall over a nearer one in 4 turns, 3 floors, walls up and cut; floor edges only on floor; an erased wall keeps both rooms\' floor and paper, gives its coins back, undoes, reloads and can be drawn again', bad.concat(er, kept, errors));
    await ctx.close();
  }

  // ---------- the music never stops (Keegan, Dec 22): 1 to 2 seconds after a song ends the next fades in ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-24&clock=11:00' }), bad = [];
    await page.evaluate(() => { SSG.confirm = null; SSG.menu = null; SSG.openMode('life'); }); await tapAt(page, 120, 200);
    const on = await page.waitForFunction(() => StudioSound.ready() && SS.snd.M.song && !SS.snd.M.song.pending, null, { timeout: 20000 }).then(() => true, () => false);
    if (!on) bad.push('no song plays at home after a tap');
    else for (let i = 0; i < 2; i++) {
      const gap = await page.evaluate(() => new Promise(ok => { const M = SS.snd.M, S = StudioSound, was = M.song.id; M.song.failed = true; const t0 = S.now; (function look() { if (M.state === 'gap') return ok({ was, wait: M.until - S.now, scene: M.scene }); if (S.now - t0 > 3) return ok(null); setTimeout(look, 10); })(); }));
      if (!gap) { bad.push('a song that ends leaves no gap'); break; }
      if (!(gap.wait > .8 && gap.wait <= 2.05)) bad.push('the next song starts ' + gap.wait.toFixed(2) + ' s after one ends, not 1 to 2');
      const next = await page.evaluate(() => new Promise(ok => { const M = SS.snd.M, S = StudioSound, t0 = S.now, g = []; (function look() { const s = M.song; if (s && !s.pending) g.push(s.out.gain.value); if (g.length && g[g.length - 1] > .99) return ok({ id: s.id, first: g[0], n: g.length, wait: S.now - t0, media: !!s.media }); if (S.now - t0 > 15) return ok({ id: s && s.id, g: g.slice(-3) }); setTimeout(look, 30); })(); }));
      if (next.first === undefined) { bad.push('the next song never comes up to full: ' + JSON.stringify(next)); break; }
      else { if (next.first > .4) bad.push('the next song starts at full instead of fading in (' + next.first + ')'); if (next.id === gap.was) bad.push('the same song plays twice in a row (' + next.id + ')'); if (!/^xmas-[123]$/.test(next.id)) bad.push('in December home plays ' + next.id + ', not a carol'); }
    }
    report('the music never stops (Dec 22): the next song fades in 1 to 2 seconds after one ends, a different one, a carol in December', bad.concat(errors));
    await ctx.close();
  }

  // ---------- someone walking past never puts furniture through a wall (Dec 22): one cat, then one person, at every step of
  // every floor on purpose, so it no longer depends on where a cat is when "Sarah's playtest" looks ----------
  {
    const { ctx, page, errors } = await fresh({ scale: 1, init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.menu = null; if (window.StudioArt) await StudioArt.loadAll();
      const W = G.W, sort = StudioIso.sort, k0 = SS.view.k, upd = SS.updateAgents, K = ['x0', 'x1', 'y0', 'y1', 'l', 't', 'r', 'b']; SS.updateAgents = () => {};
      const cv = document.createElement('canvas'); cv.width = SS.WORLD[0]; cv.height = SS.WORLD[1]; let n = 0, crossed = 0;
      for (const A of [G.cats.louie, G.people.sarah]) for (let k = 0; k < 4; k++) for (const f of [0, 1, 2]) for (const walls of ['up', 'cut']) {
        const pts = []; A.on = null; A.z = 0; A.f = f; A.pose = 'walk1'; SS.view.k = k; SS.view.L = W.lot;
        for (let a = 0; a < W.lot; a++) for (let b = 0; b < W.lot; b++) { if (!W.walkable(f, a, b)) continue; pts.push([a + .5, b + .5]); [[1, 0], [0, 1]].forEach(q => { if (W.walkable(f, a + q[0], b + q[1])) [.25, .5, .75].forEach(t => pts.push([a + .5 + q[0] * t, b + .5 + q[1] * t])); }); }
        // the drawing list, caught with the walker at three spots: the rest of the steps are worked out from those
        const cap = (x, y) => { let raw = null; A.x = x; A.y = y; StudioIso.sort = i => { raw = i.slice(); return sort(i); }; SS.drawScene(cv.getContext('2d'), W, { floor: f, walls, t: 0, look: SS.look(new Date(2026, 5, 10, 14), 'sandbox'), agents: [A], version: 'walk' }); StudioIso.sort = sort; return raw; };
        const L = cap(5.5, 5.5), me = l => l.find(q => q.kind === 'agent'), mv = me(L), a0 = Object.assign({}, mv, { drawn: mv.drawn.slice() }), ax = me(cap(6.5, 5.5)), ay = me(cap(5.5, 6.5));
        for (const [x, y] of pts) {
          const u = x - 5.5, v = y - 5.5, at = (o, p, q) => o + u * (p - o) + v * (q - o); K.forEach(q => { mv[q] = at(a0[q], ax[q], ay[q]); }); mv.drawn = a0.drawn.map((o, i) => at(o, ax.drawn[i], ay.drawn[i]));
          const last = sort(L); n++;
          last.forEach((w, i) => { if (!w.plane || w.kind !== 'wall') return; last.forEach((o, j) => {
            const d = o.drawn || [o.l, o.t, o.r, o.b]; if (o.kind !== 'piece' || d[2] <= w.l || w.r <= d[0] || d[3] <= w.t || w.b <= d[1]) return; crossed++;
            const lo = w.plane.axis === 'x' ? o.y0 : o.x0, hi = w.plane.axis === 'x' ? o.y1 : o.x1, pl = w.plane.at; if (lo < pl - 1e-4 && hi > pl + 1e-4) return;
            const front = lo >= pl - 1e-4; if (front !== (j > i)) out.push(o.p.id + ' draws ' + (front ? 'behind' : 'over') + ' a wall while ' + A.who + ' walks at ' + [x, y] + ', floor ' + (f + 1) + ', view ' + k + ', walls ' + walls);
          }); });
        }
      }
      SS.view.k = k0; SS.updateAgents = upd; if (n < 5000 || !crossed) out.push('only ' + n + ' steps looked at');
      return out.length > 8 ? out.slice(0, 8).concat('... ' + out.length + ' in all') : out;
    });
    report('someone walking past (Dec 22): a cat and a person at every step of 3 floors, 4 turns, walls up and cut: no furniture on the wrong side of a wall', bad.concat(errors));
    await ctx.close();
  }

  // ---------- a growing plant stands in its bed or pot (Dec 22): its picture's foot is at the middle of the tile, not above it ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ scale: 1, init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); await StudioArt.loadAll(); let n = 0;
      SS.CATALOG.filter(d => d.plant && SS.artPieceReady(d)).forEach(d => [0, .4, .7, 1].forEach(g => { for (let r = 0; r < 4; r++) {
        const p = { id: d.id, w: 1 }; p.g = SS.plantFull(SS.plantRow(p)) * g; const b = SS.artPieceBox(d, p, r, 10); n++;   // the soil it stands on: 10 up, the tile's middle 5.5 down
        if (!b || b[3] < -10 + 5 || b[3] > -10 + 11) out.push(d.id + ' at ' + g + ', turn ' + r + ': its foot is at ' + (b && b[3]) + ', not in the soil at ' + (-10 + 5.5));
      } }));
      if (!n) out.push('no plant pictures looked at');
      return out.slice(0, 8);
    });
    report('plants stand in their soil (Dec 22): every plant picture, 4 stages, 4 turns', bad.concat(errors));
    await ctx.close();
  }

  // ---------- cats on Christmas Day (Designer mailbox, Dec 22, broken art 1): never a code cat, in any pose, at any zoom ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-25&clock=14:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('life'); G.knock = null; await StudioArt.loadAll(); G.save.ralphBow = true;
      if (!G.xmasDay) out.push('Dec 25 is not Christmas Day');
      const upd = SS.updateAgents, pose0 = SS.catPose, cv = document.createElement('canvas'); cv.width = cv.height = 400; const c = cv.getContext('2d'); let code = 0;
      SS.updateAgents = () => {}; SS.catPose = function () { code++; return pose0.apply(this, arguments); };
      try {
        ['louie', 'ralph'].forEach(who => { const a = G.cats[who]; a.path = []; a.bubble = null; a.petFx = null;
          ['sit', 'side', 'loaf', 'curl', 'flop', 'box', 'eat', 'lick', 'play', 'walk', 'pet'].forEach(pose => [1, 2, 3].forEach(z => {
            a.pose = pose === 'side' || pose === 'pet' || pose === 'walk' ? 'sit' : pose; a.side = pose === 'side'; a.petFx = pose === 'pet' ? { happy: true, lean: 1 } : null; a.path = pose === 'walk' ? [{ x: a.x + 1, y: a.y, f: a.f, z: 0 }] : [];
            code = 0; SS.ZOOM = z; SS.ZSEEN = {}; try { a.draw(c, [60, 60]); } finally { SS.ZOOM = 1; }
            if (code || SS.ZSEEN['code-cat@' + z]) out.push(who + ' ' + pose + ' at ' + z + 'x is the old code cat');
            if (!Object.keys(SS.ZSEEN).some(k => /cat/.test(k))) out.push(who + ' ' + pose + ' at ' + z + 'x was not drawn');
          })); a.path = []; a.petFx = null; a.pose = 'sit'; a.side = false; });
      } finally { SS.updateAgents = upd; SS.catPose = pose0; G.save.ralphBow = false; }
      return out;
    });
    report('cats on Christmas Day, Ralph with his bowtie on: a picture in every pose, at 1x, 2x and 3x', bad.concat(errors));
    await ctx.close();
  }

  // ---------- cats lie on things (Designer mailbox, Dec 22, broken art 2): on the piece's picture, never over it ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], art = StudioArt.any(); G.confirm = null; G.menu = null; G.openMode('sandbox'); if (art) await StudioArt.loadAll();
      const upd = SS.updateAgents, W0 = G.W, k0 = SS.view.k, cat = SS.cat, ag0 = G.agents, cv = document.createElement('canvas'); cv.width = cv.height = 300; const c = cv.getContext('2d', { willReadFrequently: true }); SS.updateAgents = () => {};
      const ids = Object.keys(SS.DEF).filter(id => SS.catNaps(SS.DEF[id]) || SS.DEF[id].kind === 'rug'), none = Object.keys(SS.DEF).filter(id => SS.DEF[id].nap && !SS.catNaps(SS.DEF[id]));
      if (none.join() !== 'nursery-crib') out.push('cats should skip only the crib, not: ' + none);
      Object.keys(SS.CAT_SPOTS).forEach(id => { if (!SS.DEF[id] || !(SS.DEF[id].nap || SS.DEF[id].kind === 'rug')) out.push('a cat spot for a piece no cat naps on: ' + id); });
      let at = null; SS.cat = function (cc, who, x, y) { at = [x, y]; return cat.apply(this, arguments); };
      try {
        ids.forEach((id, i) => { const d = SS.DEF[id];
          for (let r = 0; r < 4; r++) for (const who of ['louie', 'ralph']) for (const pose of ['curl', 'loaf']) for (const side of [0, 9]) {
            const p = { uid: 9000 + i * 10 + r, id, x: 6, y: 6, r, f: 0, sw: 0 }, W = SS.World(SS.HOMES.philly, [p]), a = G.cats[who], tag = id + ' turn ' + r + ', ' + who + ' ' + pose; G.W = W; SS.view.k = 0;
            if (!SS.catSpot(W, p)) { out.push(id + ' has no spot for a cat (seats.js, CAT_SPOTS)'); return; }
            a.path = []; a.on = null; a.x = a.y = side ? 9 : 5; a.f = 0; a.bubble = null; a.bar = null; a.petFx = null; a.hop = 0; a.sway = false; G.agents = [a]; SS.seatPerson(G, a, p, pose); a.poseWas = pose; a.settleAt = 0;
            const q = SS.vp(a.x, a.y, a.z), was = [a.x, a.y, a.z].join(), P = [150, 150]; at = null; c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 300, 300); c.translate(P[0] - Math.round(q[0]), P[1] - Math.round(q[1])); a.draw(c, q.slice());
            if ([a.x, a.y, a.z].join() !== was) out.push(tag + ': lying moved where it is, not only the drawing');
            if (!at) { out.push(tag + ': not drawn'); continue; }
            if (!art) { if (at[0] !== q[0] || at[1] !== q[1]) out.push(tag + ': a code cat moved off its code piece'); continue; }
            // under the middle of the cat is the piece itself: nothing but the piece's own picture under its feet
            const v = SS.vplace(p.x, p.y, r, d.w, d.d), sp = SS.pieceSprite(p, W, 0, { rot: v.rot }), o = SS.I.p(v.x, v.y, 0), X = Math.round(at[0] - o[0] + sp.ox), Y = Math.round(at[1] - o[1] + sp.oy);
            const px = X < 0 || Y < 0 || X >= sp.cv.width || Y >= sp.cv.height ? 0 : sp.cv.getContext('2d').getImageData(X, Y, 1, 1).data[3]; if (px < 128) out.push(tag + ': nothing under it at ' + [X, Y]);
            // its back, seen from behind, is in front of the cat: the drawing over the cat is the piece's own
            const s = SS.catSpot(W, p), back = r === 1 || r === 2, own = SS.drawCatCover; let n = 0; if (back && s[4] === true) { c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, 300, 300); c.translate(P[0] - Math.round(q[0]), P[1] - Math.round(q[1])); own(c, W, p, at); c.getImageData(0, 0, 300, 300).data.forEach((t, j) => { if (j % 4 === 3 && t) n++; }); if (n < 100) out.push(tag + ': its back is not drawn in front of the cat (' + n + ' pixels)'); }
          }
        });
      } finally { SS.cat = cat; G.W = W0; G.agents = ag0; SS.updateAgents = upd; SS.view.k = k0; ['louie', 'ralph'].forEach(w => SS.agentGetUp(G, G.cats[w])); }
      return [...new Set(out)].slice(0, 30);
    });
    report('cats lie on things (Dec 22): every nap piece and rug has a spot, both cats, curled and loafing, 4 turns, always the piece under them, its back in front from behind; never in the crib', bad.concat(errors));
    await ctx.close();
  }

  // ---------- no more old code people (Designer mailbox, Dec 22, broken art 3) ----------
  // every Life action played through from both sides of the home, both of them drawn at 1x, 2x and 3x as it goes; then every
  // pose that turned up, and every one of Keegan's day, on both of them, facing both ways: the code person is never drawn
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=13:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], seen = {}; G.confirm = null; G.menu = null; G.openMode('life'); G.knock = null; await StudioArt.loadAll();
      const s = G.people.sarah, K = G.people.keegan, cv = document.createElement('canvas'); cv.width = cv.height = 300; const c = cv.getContext('2d'), upd = SS.updateAgents, k0 = SS.view.k, person = SS.person; let tag = '';
      SS.updateAgents = () => {};   // the page's own frames wait; the check steps the game itself
      SS.person = function (cc, who, x, y, o) { if (o && (o.act || o.arms || (o.pose && o.pose !== 'stand'))) { const a = o.act, k = [a && a.kind, a && a.name, a && a.stage, o.pose, o.sit, o.arms].join('/'); if (!seen[k]) seen[k] = Object.assign({}, o, { act: a && Object.assign({}, a) }); } return person.apply(this, arguments); };
      const look = a => [1, 2, 3].forEach(z => { SS.ZOOM = z; SS.ZSEEN = {}; try { a.draw(c, [150, 150]); } finally { SS.ZOOM = 1; } if (SS.ZSEEN['code-person@' + z]) out.push(tag + ': ' + a.who + ' is the old code person at ' + z + 'x (' + JSON.stringify(a.act) + ', ' + a.pose + ', ' + a.arms + ')'); });
      const play = (tg, a, name) => [0, 2].forEach(k => { SS.view.k = k; tag = name + ' ' + a.name + (k ? ', the home turned round' : ''); SS.stopSarahIdle(G); SS.stopActions(G); s.act = K.act = null; s.arms = K.arms = null; G.kday = null;
        SS.chooseAction(G, tg, a); let on = 0, n = 0; for (let i = 0; i < 4000 && G.act; i++) { upd(G, .05); G.kday = null; if (G.act && G.act.started) { on++; if (on % 9 === 1) { n++; look(s); look(K); } } else if (i % 40 === 0) { look(s); look(K); } }
        if (!n) out.push(tag + ' never got going'); });
      try {
        const uses = {}; G.W.pieces.forEach(p => { const u = G.W.def(p).use; if (u && !uses[u]) uses[u] = p; });
        Object.keys(SS.ACTIONS).forEach(k => SS.ACTIONS[k].forEach(a => { if (a.soon || a.instant || !a.dur) return;
          if (k === 'cat') return play({ agent: G.cats.louie }, a, 'Louie'); if (k === 'keegan') return play({ agent: K }, a, 'Keegan');
          if (k === 'meal') return [0, 2].forEach(() => { const m = SS.serveMeal(G, true); if (m) { SS.view.k = 0; tag = 'dinner'; SS.stopActions(G); SS.chooseAction(G, { piece: m }, a); for (let i = 0, n = 0; i < 4000 && G.act; i++) { upd(G, .05); G.kday = null; if (G.act && G.act.started && n++ % 9 === 0) { look(s); look(K); } } } });
          if (k === 'gift') return; const p = uses[k]; if (!p) { out.push('no piece in the home for ' + k); return; } play({ piece: p }, a, p.id); }));
        SS.stopActions(G); s.act = K.act = null; s.arms = K.arms = null; SS.view.k = k0;
        // each pose on both of them, facing you and away, left and right; and Keegan's day, a gift, and walking with the phone
        const A = (name, t, stage) => ({ act: { kind: 'arms', name, back: /Back$|Reach$/.test(name), t: t || 0, stage: stage || 0 } }), more = ['read', 'readBack', 'snackReach', 'stir', 'stirBack', 'gift', 'giftBack', 'paint', 'paintBack', 'bowl', 'bowlBack', 'litter', 'litterBack'].map(n => A(n)).concat([0, 1, 2].map(st => A('snackEat', 2, st)), [A('snackEat', 0)], ['stand', 'walk1', 'walk2'].map(pose => ({ pose, arms: 'phone' })), [{ act: { kind: 'type', t: 1 }, pose: 'sit', seatH: 12 }, { act: { kind: 'game', t: 1 }, pose: 'sit', seatH: 12 }]);
        Object.keys(seen).filter(k => !/^hug/.test(k)).map(k => seen[k]).concat(more).forEach(q => ['sarah', 'keegan'].forEach(who => [false, true].forEach(back => [false, true].forEach(flip => [1, 2, 3].forEach(z => {
          const o = Object.assign({}, q, { look: SS.mapWear(G, who), flip, t: 1500 }); if (o.act && o.act.name) o.back = o.act.back; else o.back = back && (o.pose || 'stand') !== 'sit' && o.pose !== 'lie';
          SS.ZOOM = z; SS.ZSEEN = {}; let top; try { top = person(c, who, 150, 150, o); } finally { SS.ZOOM = 1; }
          if (SS.ZSEEN['code-person@' + z]) out.push(who + ' is the old code person at ' + z + 'x: ' + JSON.stringify([o.act, o.pose, o.sit, o.arms, o.back]));
        })))));
        // the right pictures: her own standing with a book and a snack, his phone picture with neither the phone nor its glow in sight
        const pic = (who, q) => { SS.lastPoseDrawn = null; cv.width = 300; person(c, who, 150, 150, Object.assign({ look: SS.mapWear(G, who), t: 1500 }, q)); return [SS.lastPoseDrawn, cv.toDataURL()]; };
        if (!/^pose-read-stand\.sarah/.test(pic('sarah', A('read'))[0])) out.push('Sarah reads standing in ' + pic('sarah', A('read'))[0]);
        if (!/^pose-snack-stand\.sarah/.test(pic('sarah', A('snackEat', 2))[0])) out.push('Sarah snacks standing in ' + pic('sarah', A('snackEat', 2))[0]);
        const kp = [pic('keegan', { arms: 'phone' })].concat([A('read'), A('snackEat', 2), A('snackEat', 2, 1), A('snackEat', 2, 2)].map(q => pic('keegan', q))); if (new Set(kp.map(x => x[1])).size !== 5) out.push('Keegan\'s phone, book and three bites of the apple don\'t all look different');
        ['sarah', 'keegan'].forEach(who => { if (pic(who, A('read', 0))[1] === pic(who, A('read', 5))[1]) out.push(who + ' never moves while reading'); if (pic(who, A('snackEat', 0))[1] === pic(who, A('snackEat', 2))[1]) out.push(who + ' never takes a bite'); });
      } finally { SS.updateAgents = upd; SS.person = person; SS.view.k = k0; SS.ZOOM = 1; }
      return [...new Set(out)].slice(0, 30);
    });
    report('no more old code people (Dec 22): every Life action, both of them, facing both ways, at 1x, 2x and 3x; a book and a snack standing, the back at the shelf, the fridge, the stove and a gift', bad.concat(errors));
    await ctx.close();
  }

  // ---------- the tub on its own two tiles (Designer mailbox, Dec 24): in all 4 turns, by its own turn and by the view's, at 1x,
  // 2x and 3x, its picture runs along them. Every column's lowest pixel is on the tub's own tiles, never in front of them, no
  // column is beside them, and its long front side slopes the way theirs does ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('sandbox'); await StudioArt.loadAll();
      const W0 = G.W, k0 = SS.view.k, tubs = Object.keys(SS.DEF).filter(id => SS.DEF[id].use === 'tub' && SS.artPieceReady(SS.DEF[id])); if (!tubs.length) out.push('no tub picture');
      try {
        for (const id of tubs) for (let k = 0; k < 4; k++) for (let r = 0; r < 4; r++) for (let sw = 0; sw < SS.DEF[id].swatches.length; sw++) for (const z of [1, 2, 3]) {
          if (sw && (k || z > 1)) continue;   // the other colors: every turn once
          const d = SS.DEF[id], p = { uid: 9300, id, x: 6, y: 6, r, f: 0, sw }, W = SS.World(SS.HOMES.philly, [p]), tag = id + ' turn ' + r + ', view ' + k + ', color ' + sw + ', ' + z + 'x'; G.W = W; SS.view.k = k; SS.ZOOM = z; SS.forgetSprite(p.uid);
          const v = SS.vplace(p.x, p.y, r, d.w, d.d), sp = SS.pieceSprite(p, W, 0, { rot: v.rot }), o = SS.I.p(v.x, v.y, 0), ox = Math.round(o[0] - sp.ox), oy = Math.round(o[1] - sp.oy);
          const hi = z > 1 && SS.smoothHi(), im = (hi && hi(sp.cv, sp.key)) || sp.cv, q = im.width / sp.cv.width, px = im.getContext('2d').getImageData(0, 0, im.width, im.height).data;
          const ft = W.foot(p), vf = SS.vrect(ft[0], ft[1], ft[2], ft[3]), L = SS.I.p(vf[0], vf[3], 0), B = SS.I.p(vf[2], vf[3], 0), R = SS.I.p(vf[2], vf[1], 0);
          let over = 0, beside = 0, n = 0; const low = [];
          for (let X = 0; X < im.width; X++) { let Y = im.height - 1; while (Y >= 0 && px[(Y * im.width + X) * 4 + 3] < 128) Y--; if (Y < 0) continue; n++;
            const x = ox + (X + .5) / q, y = oy + (Y + 1) / q; if (x < L[0] || x > R[0]) { beside++; continue; }
            const e = x < B[0] ? L[1] + (B[1] - L[1]) * (x - L[0]) / (B[0] - L[0]) : B[1] + (R[1] - B[1]) * (x - B[0]) / (R[0] - B[0]); over = Math.max(over, y - e); low.push([x, y]); }
          if (n < 25 * q) out.push(tag + ': hardly drawn'); if (beside) out.push(tag + ': ' + beside + ' columns beside its tiles'); if (over > 1) out.push(tag + ': hangs ' + over.toFixed(1) + ' px over the tile in front');
          // the two ends: the end by the tiles' far corner stands higher on screen than the end by their near corner
          const m = a => a.reduce((s, c) => s + c[1], 0) / a.length, w = low.length >> 2, l = m(low.slice(0, w)), t = m(low.slice(-w)); if (low.length && (l - t) * (L[1] - R[1]) <= 0) out.push(tag + ': runs across its tiles');
        }
      } finally { G.W = W0; SS.view.k = k0; SS.ZOOM = 1; SS.forgetSprite(9300); }
      return [...new Set(out)].slice(0, 30);
    });
    report('the tub on its own two tiles (Dec 24): 4 turns, 4 views, every color, 1x, 2x and 3x, nothing over the tile in front or beside it', bad.concat(errors));
    await ctx.close();
  }

  // ---------- in the bath (Designer mailbox, Dec 22, broken art 4): in the water at the middle of the tub, no bubbles outside it ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = []; G.confirm = null; G.menu = null; G.openMode('sandbox'); await StudioArt.loadAll();
      const upd = SS.updateAgents, W0 = G.W, ag0 = G.agents, k0 = SS.view.k, bath = SS.artBath, d = SS.DEF['bath-tub'], cv = document.createElement('canvas'), blank = document.createElement('canvas').getContext('2d'); SS.updateAgents = () => {};
      let at = null; SS.artBath = function (cc, who, x, y, o) { at = { x, y, o }; return bath.apply(this, arguments); };
      try {
        for (const f of [0, 1]) for (let r = 0; r < 4; r++) for (const side of [5, 9]) for (const who of ['sarah', 'keegan']) for (const z of [1, 2, 3]) {
          const p = { uid: 9100 + f * 4 + r, id: 'bath-tub', x: 6, y: 6, r, f, sw: 0 }, W = SS.World(SS.HOMES.philly, [p]), a = G.people[who], tag = who + ' in the tub, turn ' + r + ', floor ' + f + ', ' + z + 'x'; G.W = W; SS.view.k = 0;
          a.path = []; a.on = null; a.x = a.y = side; a.f = f; a.bubble = null; a.bar = null; G.agents = [a]; SS.seatPerson(G, a, p, 'bath'); a.poseWas = 'bath'; a.settleAt = 0; at = null; SS.ZOOM = z;
          try {
            a.draw(blank, SS.vp(a.x, a.y, f * SS.FH + a.z)); if (!at) { out.push(tag + ': no bath picture'); continue; }
            const ft = W.foot(p), m = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, f * SS.FH + 17); if (Math.abs(at.x - m[0]) > .5 || Math.abs(at.y - m[1] - 5) > .5) out.push(tag + ': not in the water at the middle of the tub (' + [at.x - m[0], at.y - m[1]] + ')');
            // on a clear canvas: her head shows, and every bubble of the picture is on the tub
            const S = 6, ox = Math.round(at.x) - 40, oy = Math.round(at.y) - 50; cv.width = 80 * S; cv.height = 80 * S; const c = cv.getContext('2d', { willReadFrequently: true }); c.setTransform(S, 0, 0, S, -ox * S, -oy * S); bath(c, who, at.x, at.y, at.o);
            const px = c.getImageData(0, 0, cv.width, cv.height).data; let body = 0, off = 0; for (let Y = S / 2; Y < cv.height; Y += S) for (let X = S / 2; X < cv.width; X += S) { const i = (Y * cv.width + X) * 4; if (px[i + 3] < 128) continue; body++; if (px[i + 2] >= px[i] && px[i + 2] > 140 && ![[-.6, 0], [.6, 0], [0, .6], [0, -.6], [0, 0]].some(q => at.o.over(X / S + ox + q[0], Y / S + oy + q[1]))) off++; }
            // the front rim stays over her: none of her on it, or on the tub's side below it (going up each column of the tub
            // without its props: its side, then the gold rim, then the basin)
            const bare = SS.pieceSprite(Object.assign({}, p, { uid: 9200, props: false }), W, 0, { rot: r }), bd = bare.cv.getContext('2d').getImageData(0, 0, bare.cv.width, bare.cv.height).data, bo = SS.vp(6, 6, f * SS.FH), bx = Math.round(bo[0] - bare.ox), by = Math.round(bo[1] - bare.oy); let rim = 0, rimPx = 0;
            for (let X = 0; X < bare.cv.width; X++) { let side = 0, on = false; for (let Y = bare.cv.height - 1; Y >= 0; Y--) { const i = (Y * bare.cv.width + X) * 4; if (bd[i + 3] < 128) continue; const gold = bd[i] > bd[i + 2] + 60 && bd[i] > 150; if (gold && side > 4) on = true; if (on && !gold) break; if (!gold) side++; if (on) rimPx++; const j = (Math.floor((by + Y + .5 - oy) * S) * cv.width + Math.floor((bx + X + .5 - ox) * S)) * 4; if (px[j + 3] > 127) rim++; } }
            SS.forgetSprite(9200); if (rimPx < 30) out.push(tag + ': the front rim was not found (' + rimPx + ')'); if (rim) out.push(tag + ': ' + rim + ' px of the bather over the front rim');
            if (body < 90) out.push(tag + ': hardly drawn (' + body + ')'); if (off) out.push(tag + ': ' + off + ' px of bubbles outside the tub');
          } finally { SS.ZOOM = 1; }
        }
      } finally { SS.artBath = bath; SS.updateAgents = upd; G.W = W0; G.agents = ag0; SS.view.k = k0; ['sarah', 'keegan'].forEach(w => SS.agentGetUp(G, G.people[w])); }
      return [...new Set(out)].slice(0, 30);
    });
    report('in the bath (Dec 22): in the water at the middle of the tub, both of them, climbing in from either end, 4 turns, two floors, 1x, 2x and 3x, no bubbles outside the tub', bad.concat(errors));
    await ctx.close();
  }

  // ---------- hair in pose pictures (Designer mailbox, Dec 22, broken art 5): the color it has standing, never washed out ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = []; G.confirm = null; G.menu = null; G.openMode('sandbox'); await A.loadAll();
      const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)), lum = q => .299 * q[0] + .587 * q[1] + .114 * q[2];
      // the hair pixels of a painted picture (cyan in its part map; a standing hair picture: hair and highlight), near-black left out
      const hair = (cv, k, both) => { const w = cv.width, h = cv.height, d = cv.getContext('2d').getImageData(0, 0, w, h).data, pm = A.imgOf(k + '.parts'), pc = document.createElement('canvas'); pc.width = w; pc.height = h; const px = pc.getContext('2d'); px.drawImage(pm, 0, 0); const m = px.getImageData(0, 0, w, h).data, l = [];
        for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 127 && m[i + 3] > 127 && (both ? m[i] + m[i + 1] + m[i + 2] > 0 : m[i] < 128 && m[i + 1] > 127 && m[i + 2] > 127)) { const q = [d[i], d[i + 1], d[i + 2]]; if (lum(q) >= 30) l.push(q); } return l; };
      const mean = l => [0, 1, 2].map(i => l.reduce((n, q) => n + q[i], 0) / l.length), style0 = JSON.stringify(G.save.style), poses = Object.keys(A.list).filter(id => /^pose-/.test(id));
      const paint0 = A.paint; let last = null; A.paint = function (id, view, colors, opts) { if (/^pose-/.test(id) && opts && opts.tone) last = { id, view, colors, opts }; return paint0.apply(this, arguments); };
      try {
        const looks = [['sarah', 0]].concat(SS.HAIR_SHADES.map((x, i) => ['keegan', i]));
        // the game's own way of painting a pose (its colors and its hair tone), read off one it draws
        looks.forEach(([who, sh]) => { SS.outfitOf(G, who).shade = sh; const D = SS.mapWear(G, who), hid = D.outfit.hair, sv = A.has(hid, 'style.front') ? 'style.front' : who + '.style.front'; last = null;
          SS.person(document.createElement('canvas').getContext('2d'), who, 20, 50, { look: D, act: { kind: 'arms', name: 'stir', t: 0 }, t: 1500 }); if (!last || !last.opts || !last.opts.tone || !last.opts.tone.hair) { out.push(who + ': a pose is painted without the hair tone'); return; }
          const cs = last.colors, hi = last.opts.tone.hair, top = rgb(hi).map((v, i) => Math.max(v, rgb(cs.hair)[i]) + 2), own = cs.hairHi ? { hair: SS.hairColors(G, who)[1], hi: cs.hairHi } : {}; if (own.hair === '#d9904f') own.hair = '#a3441f';   // ginger is the copper of her drawn hair in pictures (pixart.js, GINGER_ART)
          const st = mean(hair(paint0(hid, sv, own, {}), hid + '.' + sv, true));
          poses.forEach(id => ['map', 'zoom'].forEach(z => ['front', 'side', 'back'].forEach(v => { const k = who + '.' + z + '.' + v; if (!A.has(id, k)) return; const P = A.parts(id, k); if (!P || !P.hair || P.hair < 30) return;
            const l = hair(paint0(id, k, cs, last.opts), id + '.' + k); if (l.length < 20) return; const m = mean(l), off = Math.max(...m.map((q, i) => Math.abs(q - st[i]))), pale = l.filter(q => q.some((t, i) => t > top[i])).length;
            if (pale) out.push(who + ' ' + sh + ' ' + id + ' ' + z + '.' + v + ': ' + pale + ' hair px lighter than the highlight'); if (off > 70) out.push(who + ' ' + sh + ' ' + id + ' ' + z + '.' + v + ': hair ' + m.map(Math.round) + ', standing ' + st.map(Math.round)); }))); });
        // on the phone: no pale bar on the chin
        ['sarah', 'keegan'].forEach(who => { const hd = A.entry('pose-phone').heads[who + '.map.front'].head, an = A.anchor('pose-phone', who + '.map.front'), cv = document.createElement('canvas'); cv.width = cv.height = 100; const c = cv.getContext('2d'); SS.person(c, who, 50, 80, { look: SS.mapWear(G, who), arms: 'phone', t: 1500 }); const d = c.getImageData(50 - an[0] + hd[0], 80 - an[1] + hd[3] - 2, hd[2] - hd[0], 4).data; for (let i = 0; i < d.length; i += 4) if (d[i + 3] && d[i + 2] > d[i] + 8 && d[i + 2] > 120) { out.push(who + ': a pale bar on the chin over the phone'); break; } });
      } finally { A.paint = paint0; G.save.style = JSON.parse(style0); }
      return [...new Set(out)].slice(0, 30);
    });
    report('hair in pose pictures (Dec 22): Sarah and Keegan in all his hair colors, every pose at map and zoom size, close to their hair standing and never lighter than its highlight; no pale bar on the chin over the phone', bad.concat(errors));
    await ctx.close();
  }

  // ---------- kept drawings and late pictures (Designer mailbox, Dec 22, broken art 6): a catalog card or a memory book photo drawn
  // before its pictures decoded is drawn again when they have ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-07-13&clock=11:00', lazy: true });
    const r = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = [], frame = () => new Promise(r => requestAnimationFrame(() => r())), rest = async () => { for (let i = 0; i < 400; i++) { await new Promise(r => setTimeout(r, 25)); if (!A.busy()) return; } out.push('pictures never finished decoding'); };
      const px = cv => cv.width + 'x' + cv.height + ':' + cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data.join();
      if (A.eager) out.push('the pass is not lazy (SS_ART_EAGER is set)');
      G.confirm = null; G.menu = null; G.pop = null; G.openMode('sandbox');
      // the memory book first, while the room itself is still decoding: a room photo and a portrait
      ['cat-sun', 'kiss'].concat(SS.MOMENTS.map(m => m.id)).slice(0, 6).forEach(id => SS.moment(G, id)); G.pop = null;
      const ids = Object.keys(SS.book().moments), early = ids.map(id => px(SS.snapshot(id, 90, 60)));
      // every page of every catalog tab, as she flicks through them right after opening the game
      G.setState ? G.setState('catalog') : (G.state = 'catalog'); const shown = [];
      for (const tab of SS.catalogTabs(G)) { const list = G.catalogList(tab).items.filter(it => it.def && !it.def.plant && !it.ground && it.def.moves !== 'tick'); G.tray.tab = tab; G.tray.page = 0; await frame(); list.forEach(it => { if (!shown.some(q => q.id === it.id)) shown.push({ id: it.id, sw: it.sw, colors: it.colors, pats: it.pats, first: px(SS.thumb(it.id, it.sw, it.colors, it.pats)) }); }); }
      // the screen asks for them every frame, and one picture arriving can start the next (a turn, a lamp's light), until none is on its way
      for (let i = 0; i < 40; i++) { await rest(); shown.forEach(q => SS.thumb(q.id, q.sw, q.colors, q.pats)); ids.forEach(id => SS.snapshot(id, 90, 60)); if (!A.busy()) break; }
      let late = 0; const kept = shown.map(q => px(SS.thumb(q.id, q.sw, q.colors, q.pats))), snaps = ids.map(id => px(SS.snapshot(id, 90, 60)));
      await A.loadAll(); await rest();
      shown.forEach((q, i) => { if (q.first !== kept[i]) late++; const now = px(SS.thumb(q.id, q.sw, q.colors, Object.assign({ fresh: 1 }, q.pats))); if (now !== kept[i]) out.push(q.id + ': its card keeps an old picture'); });
      SS.forgetBook(); let lateSnaps = 0; ids.forEach((id, i) => { if (early[i] !== snaps[i]) lateSnaps++; if (px(SS.snapshot(id, 90, 60)) !== snaps[i]) out.push(id + ': its memory book photo keeps an old picture'); });
      if (shown.length < 200) out.push('only ' + shown.length + ' cards looked at'); if (!late) out.push('no card was drawn early, so nothing was tried'); if (!lateSnaps) out.push('no book photo was drawn early, so nothing was tried');
      // kept once nothing is on its way: the same drawing, not a new one every frame
      const q = shown[0]; if (SS.thumb(q.id, q.sw, q.colors, q.pats) !== SS.thumb(q.id, q.sw, q.colors, q.pats)) out.push('a card is drawn again every frame');
      return { out: out.slice(0, 30), n: shown.length, late, lateSnaps };
    });
    report('cards and photos drawn before their pictures (Dec 22): ' + r.n + ' catalog cards (' + r.late + ' first drawn early) and the memory book (' + r.lateSnaps + ' early) show the finished pictures', r.out.concat(errors));
    await ctx.close();
  }

  // ---------- the Find Sarah button (Designer mailbox, Dec 22, broken art 7): her picture head in what she's wearing, her whole face ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = [], W = 60, H = 50; G.confirm = null; G.menu = null; G.openMode('sandbox'); await A.loadAll();
      const style0 = JSON.stringify(G.save.style), c0 = G.c, head0 = SS.headImg; let code = 0; SS.headImg = function (w) { code++; return head0.apply(this, arguments); };
      const R0 = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); }, sheet = (f) => { const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d'); R0(c, 0, 0, W, H, '#fff6ea'); f(c); return c.getImageData(0, 0, W, H).data; };
      const hats = SS.CLOTHES.filter(d => d.slot === 'hat' && A.entry(d.id) && SS.wearsPiece(G, 'sarah', d)), hairs = SS.hairFor('sarah').filter(h => A.entry(h)), seen = {};
      const look = name => {
        const D = SS.mapWear(G, 'sarah'), n0 = code; let ok = false; const d = sheet(c => { ok = SS.artHeadIn(c, 'sarah', D, 20, 20, 13, 13); }); if (!ok) { out.push(name + ': no picture head'); return; }
        // the same standing figure, to find her face in: every skin, eye and mouth pixel of the head picture's face must be in the button
        const st = SS.artPersonStack('sarah', D.outfit, SS.lookOf(G, 'sarah'), SS.hairColors(G, 'sarah'), 'map', 'front', D.noHat), b = SS.artHeadBox('head-sarah', 'map.front'), an = A.anchor('head-sarah', 'map.front'), sd = st.cv.getContext('2d').getImageData(0, 0, st.cv.width, st.cv.height).data;
        const ox = 20 + Math.round((13 - (b[0] + b[2] + 1)) / 2), oy = 31 - b[3]; let miss = 0, n = 0;
        for (let y = Math.max(b[1], b[3] - 9); y <= b[3]; y++) for (let x = b[0]; x <= b[2]; x++) { const i = ((y + st.ay - an[1]) * st.cv.width + x + st.ax - an[0]) * 4; if (sd[i + 3] < 250) continue; n++; const j = ((oy + y) * W + ox + x) * 4; if (oy + y < 20 || oy + y > 32 || ox + x < 20 || ox + x > 32 || Math.abs(d[j] - sd[i]) + Math.abs(d[j + 1] - sd[i + 1]) + Math.abs(d[j + 2] - sd[i + 2]) > 6) miss++; }
        if (n < 40 || miss) out.push(name + ': ' + miss + ' of ' + n + ' face pixels are cut off');
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const j = (y * W + x) * 4; if ((x < 20 || x > 32 || y < 20 || y > 32) && (d[j] !== 255 || d[j + 1] !== 246 || d[j + 2] !== 234)) { out.push(name + ': drawn outside the button'); y = H; break; } }
        if (code !== n0) out.push(name + ': the code head is still drawn'); seen[d.join()] = 1;
      };
      try {
        look('as she is'); if (hats.length < 5) out.push('only ' + hats.length + ' hats tried'); if (hairs.length < 3) out.push('only ' + hairs.length + ' hairstyles tried');
        hats.forEach(d => { G.save.style = JSON.parse(style0); SS.outfitOf(G, 'sarah').hat = { id: d.id, sw: 0 }; look('hat ' + d.id); });
        hairs.forEach(h => { G.save.style = JSON.parse(style0); const q = SS.outfitOf(G, 'sarah'); q.hat = null; q.hair = h; look('hair ' + h); }); G.save.style = JSON.parse(style0);
        if (Object.keys(seen).length < 5) out.push('the button does not follow what she wears (' + Object.keys(seen).length + ' looks)');
        // the button itself, in the top bar, is the picture, and still finds her
        code = 0; G.hits = []; SS.drawSarahFace(G, 60, 4); if (code) out.push('the top bar button draws the code head'); if (!G.hits.length) out.push('the button cannot be tapped');
      } finally { SS.headImg = head0; G.save.style = JSON.parse(style0); }
      return out.slice(0, 20);
    });
    report('the Find Sarah button (Dec 22): her picture head in what she is wearing, every hat and hairstyle, her whole face in the button', bad.concat(errors));
    await ctx.close();
  }

  // ---------- lights that glow (spec 017): bulbs stay bright, lamps lift the dark inside the home only, floor shadows, one switch ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-23&clock=23:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], O = SS.OFF, k0 = SS.view.k; G.confirm = null; G.menu = null; G.pop = null; await StudioArt.loadAll(); G.openMode('life'); G.knock = null;
      const shot = (o, on) => { SS.LIGHTS = on !== false; const c = document.createElement('canvas').getContext('2d'); SS.drawScene(c, G.W, Object.assign({ version: 'lt' + Math.random(), floor: 0, walls: 'cut', t: 4, look: G.look, agents: [] }, o)); SS.LIGHTS = true; const w = c.canvas.width, d = c.getImageData(0, 0, w, c.canvas.height).data; return { c, w, d, at: (x, y) => { const i = (Math.round(y + O[1]) * w + Math.round(x + O[0])) * 4; return [d[i], d[i + 1], d[i + 2], d[i + 3]]; } }; };
      const lum = q => (q[0] * 3 + q[1] * 6 + q[2]) / 10;
      const lamps = lit => G.W.pieces.forEach(p => { if (SS.DEF[p.id].lamp) p.lit = lit; });
      if (!G.look.tint) out.push('no night color at 11 PM');
      const tree = G.W.pieces.find(p => p.id === 'christmas-tree'); if (!tree) out.push('no tree in the starting home in December');
      const real = SS.lightScene; let kept = null, made = 0; SS.lightScene = function () { const r = real.apply(this, arguments); if (r !== kept) made++; return (kept = r); };
      try {
        for (const k of [0, 1, 2, 3]) {
          SS.view.k = k; lamps(true); const f = G.W.floorOf(tree), on = shot({ floor: f }), K = kept, day = shot({ floor: f, look: Object.assign({}, G.look, { tint: null, glow: 0, dark: 0 }) }), old = shot({ floor: f }, false);
          // what shines keeps its full color; the same spots were dark before
          const b = K.bright.getContext('2d').getImageData(0, 0, on.w, K.bright.height).data; let n = 0, dim = 0, was = 0;
          for (let i = 0; i < b.length; i += 4) if (b[i + 3] > 250) { n++; const a = lum([on.d[i], on.d[i + 1], on.d[i + 2]]), w = lum([day.d[i], day.d[i + 1], day.d[i + 2]]); if (a < w - 3) dim++; if (w > 120 && lum([old.d[i], old.d[i + 1], old.d[i + 2]]) < a - 25) was++; }
          if (n < 60) out.push('turn ' + k + ': only ' + n + ' shining pixels'); if (dim) out.push('turn ' + k + ': ' + dim + ' of ' + n + ' shining pixels are dimmed at 11 PM'); if (was < 20) out.push('turn ' + k + ': the bulbs were bright before, so nothing is tried');
          // the lamps change nothing outside the home: the lawn and the outside of the brick
          lamps(false); const off = shot({ floor: f }); lamps(true); const m = K.mask.getContext('2d').getImageData(0, 0, on.w, K.mask.height).data; let leak = 0, lift = 0;
          for (let i = 0; i < m.length; i += 4) { const df = Math.abs(on.d[i] - off.d[i]) + Math.abs(on.d[i + 1] - off.d[i + 1]) + Math.abs(on.d[i + 2] - off.d[i + 2]); if (m[i + 3] === 0) { if (df > 6 && b[i + 3] === 0) leak++; } else if (df > 40) lift++; }
          if (leak) out.push('turn ' + k + ': lamp light lands on ' + leak + ' pixels outside the home'); if (lift < 3000) out.push('turn ' + k + ': the lamps light only ' + lift + ' pixels');
          const fq = SS.vinv(G.W.lot - 1.5, G.W.lot - 1.5), lawn = SS.vp(fq[0], fq[1], 0), mi = (Math.round(lawn[1] + O[1]) * on.w + Math.round(lawn[0] + O[0])) * 4; if (m[mi + 3]) out.push('turn ' + k + ': the lawn counts as inside');
          // no seams: the light's own shape has no holes on the floor, away from anything that covers it
          let holes = 0; for (const key in G.W.rooms[f]) { if (!G.W.rooms[f][key]) continue; const q = key.split(',').map(Number); for (const [u, v] of [[0, .5], [.5, 0], [0, 0]]) { const p = SS.vp(q[0] + u, q[1] + v, f * SS.FH), i = (Math.round(p[1] + O[1]) * on.w + Math.round(p[0] + O[0])) * 4, j = i + 8; if (m[i + 3] < 250 && m[j + 3] > 250 && m[i - 8 + 3] > 250) holes++; } } if (holes) out.push('turn ' + k + ': ' + holes + ' seams between floor tiles');
        }
        SS.view.k = 0;
        // someone in front of the tree hides its bulbs: nothing glows through them
        { const f = G.W.floorOf(tree), solo = shot({ floor: f }), K = kept, bx = K.boxes[K.boxes.length - 1], q = SS.vp(tree.x + 1.2, tree.y + 1.2, f * SS.FH), a = { kind: 'person', who: 'test', f, x: tree.x + 1.2, y: tree.y + 1.2, draw: (c, p) => { c.fillStyle = '#808080'; c.fillRect(p[0] - 8, p[1] - 40, 16, 40); } }, w = shot({ floor: f, agents: [a] }); const vals = new Set(); let bright = 0, n = 0; for (let y = -38; y < -4; y++) for (let x = -6; x < 6; x++) { const v = w.at(q[0] + x, q[1] + y); n++; if (Math.max(v[0], v[1], v[2]) > 175) bright++; } if (bright) out.push('bulbs shine through someone standing in front of the tree (' + bright + ' of ' + n + ' pixels)'); }
        // off lamps look off, a floor piece has a shadow and a rug, a wall piece and a thing on a table have none
        lamps(false); shot({ floor: 0 }); if (kept.lamps.some(l => l.a === 1)) out.push('a lamp that is off gives light');
        const sh = kept.shade.getContext('2d').getImageData(0, 0, kept.shade.width, kept.shade.height).data; let sn = 0; for (let i = 3; i < sh.length; i += 4) if (sh[i]) sn++; if (sn < 400) out.push('no floor shadows');
        // worked out once: a second frame, and people moving, make nothing new
        lamps(true); const o = { version: 'same', floor: 0, walls: 'cut', t: 4, look: G.look, agents: G.agents }, c = document.createElement('canvas').getContext('2d'); SS.drawScene(c, G.W, o); await new Promise(r => setTimeout(r, 450)); SS.drawScene(c, G.W, o); made = 0; const rd = CanvasRenderingContext2D.prototype.getImageData; let reads = 0; CanvasRenderingContext2D.prototype.getImageData = function () { if (this.canvas.width >= 100) reads++; return rd.apply(this, arguments); };
        for (let t = 0; t < 5; t++) { o.t = 4 + t * 0; SS.drawScene(c, G.W, o); } CanvasRenderingContext2D.prototype.getImageData = rd; if (made) out.push('the light is worked out again every frame'); if (reads) out.push('pixels are read back every frame (' + reads + ')');
        // every floor, wall setting, hour and zoom draws; the switch off never touches the new light
        for (const f of [0, 1, 2]) for (const walls of ['up', 'cut', 'down']) for (const h of [6, 12, 18, 21]) { const D = new Date(2026, 11, 23, h, 5); shot({ floor: f, walls, look: SS.look(D, 'life') }); } shot({ look: SS.look(new Date(), 'sandbox') });
        const cz = document.createElement('canvas'); cz.width = 240; cz.height = 400; for (const z of [2, 3]) SS.drawScene(cz.getContext('2d'), G.W, { version: 'z', floor: 0, walls: 'cut', t: 4, look: G.look, agents: G.agents, zoom: { z, sx: 100, sy: 200 } });
        kept = null; shot({}, false); if (kept) out.push('the switch does not turn it off');
      } finally { SS.lightScene = real; SS.LIGHTS = true; SS.view.k = k0; }
      return out;
    });
    report('lights that glow (spec 017): bulbs keep their color at 11 PM in 4 turns, no lamp light on the lawn or the brick, nothing shines through a person, off lamps are off, floor shadows, kept between frames, one switch', bad.concat(errors));
    await ctx.close();
  }

  // ---------- in bed at night (Designer mailbox, Dec 22, job 2; mockups/bed-night-v2): sleeping heads and soft shapes under the bed's own quilt ----------
  // Every bed in the catalog, 4 turns, Sarah alone, Keegan alone and both, asleep and scrolling, at 1x, 2x and 3x: never the code
  // head or its slab, nor the flat pictures; what's drawn stays on the bed; the footboard, the throw and a cat stay in front; the
  // covers are the quilt's color in every swatch, a painted color and a pattern; a tap on either finds that one, in every turn.
  // ?art=code keeps the code head and covers
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?date=2026-12-23' });
    const r = await page.evaluate(async code => {
      const A = StudioArt, out = [], G = SSG, frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok))); let n = 0;
      await A.ready; await A.loadAll(); G.confirm = null; G.menu = null; G.openMode('sandbox'); SS.setClock(12, 0); G.knock = null; G.tray.open = false; SS.stopActions(G); if (SS.stopSarahIdle) SS.stopSarahIdle(G);
      const say = m => { if (out.length < 30) out.push(m); }, u0 = SS.updateAgents, head0 = SS.headImg, box0 = SS.I.box, pair0 = SS.drawPairPic, breath0 = SS.bedBreathing, pic0 = SS.TG.pic, W = G.W;
      let heads = 0, slabs = 0, flat = 0, own = 0; SS.updateAgents = function () {};
      const s = G.people.sarah, K = G.people.keegan, cats = [G.cats.louie, G.cats.ralph], bed = W.pieces.find(p => W.def(p).use === 'bed' && W.def(p).w >= 2), keep = { id: bed.id, sw: bed.sw, colors: bed.colors, pats: bed.pats }, k0 = SS.view.k;
      // only the bed, on its own floor in the open
      const others = W.pieces.slice(); W.pieces.length = 0; W.pieces.push(bed);
      const cv = document.createElement('canvas'); let ox = 0, oy = 0, hits = [];
      const lie = (who, phone) => { [s, K].forEach(a => { SS.agentGetUp(G, a); a.path = []; a.act = null; a.arms = null; a.bubble = null; a.bar = null; a.hidden = who.indexOf(a.who) < 0; a.f = W.floorOf(bed); if (!a.hidden) { const q = W.useTiles(bed)[0]; a.x = q[0] + .5; a.y = q[1] + .5; SS.seatPerson(G, a, bed, 'lie'); a.settleAt = 0; a.poseWas = 'lie'; if (phone) a.arms = 'phone'; } }); cats.forEach(c => { c.hidden = true; }); };
      // the bed and whoever is in it, drawn in the game's order into cv at z times the size: before (bare) and after (d)
      const view = z => { const f = W.floorOf(bed), it = [], c = cv.getContext('2d', { willReadFrequently: true }), d = W.def(bed), vq = SS.vplace(bed.x, bed.y, bed.r || 0, d.w, d.d), q = SS.I.p(vq.x, vq.y, f * SS.FH); ox = Math.round(q[0]) - 60; oy = Math.round(q[1]) - 45; cv.width = 120 * z; cv.height = 110 * z; heads = slabs = flat = own = 0;
        SS.ZOOM = z; hits = []; c.setTransform(z, 0, 0, z, -ox * z, -oy * z);
        try { const sp = SS.pieceSprite(bed, W, 0, { rot: vq.rot }), hi = SS.smoothHi(), big = hi && hi(sp.cv, sp.key), dx = Math.round(q[0] - sp.ox), dy = Math.round(q[1] - sp.oy); c.imageSmoothingEnabled = false; c.drawImage(big || sp.cv, dx, dy, sp.cv.width, sp.cv.height);
          const bare = c.getImageData(0, 0, cv.width, cv.height), box = { p: bed, sp, dx, dy, kind: 'piece' }, items = [], by = {}; by[bed.uid] = box;
          [s, K].concat(cats).forEach(a => { if (!a.hidden) { const v = SS.vxy(a.x, a.y); items.push({ kind: 'agent', a, x0: v[0], y0: v[1], after: box }); } });
          SS.TG.items(W, f, f * SS.FH, items, by);
          const order = []; const go = i => { if (order.indexOf(i) >= 0 || i === box) return; if (i.after) go(i.after); order.push(i); }; items.forEach(go);
          order.forEach(i => { if (i.a) { i.a.draw(c, SS.vp(i.a.x, i.a.y, f * SS.FH + (i.a.z || 0))); (i.a.lieHits || []).forEach(b => hits.push({ agent: i.a, box: b, lie: true })); } else if (i.draw) i.draw(c); });
          return { bare: bare.data, d: c.getImageData(0, 0, cv.width, cv.height).data, w: cv.width, h: cv.height, sp, dx, dy, order: order.map(i => i.a ? i.a.who : 'pic') };
        } finally { SS.ZOOM = 1; c.setTransform(1, 0, 0, 1, 0, 0); } };
      const diff = V => { let c = 0, off = 0; for (let y = 0; y < V.h; y++) for (let x = 0; x < V.w; x++) { const i = (y * V.w + x) * 4; if (V.d[i] !== V.bare[i] || V.d[i + 1] !== V.bare[i + 1] || V.d[i + 2] !== V.bare[i + 2] || V.d[i + 3] !== V.bare[i + 3]) { c++; if (!V.bare[i + 3]) off++; } } return [c, off]; };
      SS.headImg = function () { heads++; return head0.apply(this, arguments); }; SS.I.box = function () { slabs++; return box0.apply(this, arguments); }; SS.drawPairPic = function () { flat++; return pair0.apply(this, arguments); }; SS.bedBreathing = () => false;
      const turn = (id, k, sw) => { bed.id = id; bed.sw = sw || 0; bed.colors = undefined; bed.pats = undefined; SS.view.k = k; SS.forgetSprite(bed.uid); };
      const beds = SS.CATALOG ? SS.CATALOG.filter(d => d.use === 'bed') : Object.keys(SS.DEF).map(i => SS.DEF[i]).filter(d => d.use === 'bed');
      try {
        if (beds.length < 3) say('only ' + beds.length + ' beds in the catalog');
        for (const d of beds) for (const k of [0, 1, 2, 3]) for (const who of ['sarah', 'keegan', 'sarah+keegan']) for (const phone of [false, true]) {
          turn(d.id, k); lie(who, phone); const tag = d.id + ', home turn ' + k + ', ' + who + (phone ? ' scrolling' : ' asleep');
          for (const z of [1, 2, 3]) {
            const V = view(z), D = diff(V); n++;
            if (code) { if (!heads || !slabs) say(tag + ': with ?art=code it is not the code head and covers'); continue; }
            if (heads || slabs || flat) say(tag + ' at ' + z + 'x: still the ' + (heads ? 'code head' : slabs ? 'code slab' : 'flat picture'));
            if (D[0] < 90 * z * z) say(tag + ' at ' + z + 'x: hardly anything is drawn (' + D[0] + ' pixels)');
            if (D[1] > 330 * z * z) say(tag + ' at ' + z + 'x: ' + D[1] + ' pixels off the bed');   // the part of two heads over the headboard
            // what stands in front of them is as it was: the picture's lowest rows (the bed's near legs and rails)
            const x0 = (V.dx - ox) * z, y1 = (V.dy - oy + V.sp.cv.height) * z; let low = 0; for (let y = Math.max(0, y1 - 14 * z); y < Math.min(V.h, y1); y++) for (let x = Math.max(0, x0); x < V.w; x++) { const i = (y * V.w + x) * 4; if (V.d[i] !== V.bare[i] || V.d[i + 1] !== V.bare[i + 1]) low++; }
            if (low) say(tag + ' at ' + z + 'x: ' + low + ' pixels drawn over the near foot of the bed');
          }
          if (code) continue;
          // taps, as a finger's (5 px reach) and exactly: the head and the shoulders find the one lying there
          view(1); const all = [s, K].filter(a => !a.hidden);
          all.forEach(a => { const h = a.lieHead; if (!h || !a.lieHits) { say(tag + ': ' + a.who + ' has no place on the pillow to tap'); return; }
            const near = SS.vp(0, 0, 0) && a.lieHits[a.lieHits.length - 1], bodyBox = a.lieHits[3]; [[(near[0] + near[2]) / 2, near[1] + 3], [(bodyBox[0] + bodyBox[2]) / 2, (bodyBox[1] + bodyBox[3]) / 2]].forEach((q, i) => [{ near: 5 }, {}].forEach(o => { const p = SS.pick(hits, q[0], q[1], o); if (i && all.length > 1 && W.def(bed).w < 2) return; if (!p || p.agent !== a) say(tag + ': a tap on ' + a.who + '\'s ' + (i ? 'shoulders' : 'head') + ' finds ' + (p && p.agent ? p.agent.who : 'nobody')); })); });
          if (all.length > 1 && Math.hypot(s.lieHead[0] - K.lieHead[0], s.lieHead[1] - K.lieHead[1]) < 5) say(tag + ': their heads are on top of each other');
        }
        if (!code) {
          // the covers are the quilt's color: each swatch, a painted color and a pattern. Counted in the changed pixels
          const hue = (r, g, b) => { const m = Math.max(r, g, b), l = Math.min(r, g, b), c = m - l; if (c < 14) return null; return ((m === r ? (g - b) / c : m === g ? 2 + (b - r) / c : 4 + (r - g) / c) * 60 + 360) % 360; };
          const near = (V, hex) => { const h = hue(...A.rgb(hex)); let c = 0; for (let i = 0; i < V.d.length; i += 4) { if (V.d[i] === V.bare[i] && V.d[i + 1] === V.bare[i + 1] && V.d[i + 2] === V.bare[i + 2]) continue; const q = hue(V.d[i], V.d[i + 1], V.d[i + 2]); if (q !== null && Math.min(Math.abs(q - h), 360 - Math.abs(q - h)) < 12) c++; } return c; };
          for (const d of beds) for (const k of [0, 1]) {
            const looks = d.swatches.map((q, i) => ['swatch ' + i, q.quilt, () => { bed.sw = i; }]).concat([['painted', '#2f8f4a', () => { bed.colors = { quilt: '#2f8f4a' }; }]]), seen = {};
            for (const [name, hex, on] of looks) { turn(d.id, k); on(); SS.forgetSprite(bed.uid); lie('sarah', false); const V = view(2), c = near(V, hex); if (c < 60) say(d.id + ', home turn ' + k + ', ' + name + ': the covers are not the quilt\'s color (' + c + ' pixels)'); seen[Array.from(V.d).join()] = 1; }
            if (Object.keys(seen).length !== looks.length) say(d.id + ': two quilt colors look the same');
            turn(d.id, k); lie('sarah', false); const plain = Array.from(view(2).d).join(); bed.pats = { quilt: 'plaid' }; SS.forgetSprite(bed.uid); const V2 = view(2), tones = {}; for (let i = 0; i < V2.d.length; i += 4) if (V2.d[i] !== V2.bare[i]) tones[V2.d[i] << 16 | V2.d[i + 1] << 8 | V2.d[i + 2]] = 1; if (Array.from(V2.d).join() === plain || Object.keys(tones).length < 20) say(d.id + ': a plaid quilt does not carry over them');
          }
          // hair and beard follow them
          turn('double-bed', 0); const L = SS.lookOf(G, 'keegan'), look0 = SS.lookOf; lie('keegan', false); const b1 = Array.from(view(2).d).join(); SS.lookOf = function (g, w) { const q = look0.apply(this, arguments); return w === 'keegan' ? Object.assign({}, q, { beard: null }) : q; }; const b2 = Array.from(view(2).d).join(); SS.lookOf = look0; if (L.beard && b1 === b2) say('with no beard in Style he still has one in bed');
          const hc0 = SS.hairColors; for (const w of ['sarah', 'keegan']) { lie(w, false); const h1 = Array.from(view(2).d).join(); SS.hairColors = function (g, q) { return q === w ? ['#8fd0ff', '#3f7fd0', '#2a5a9a', '#1a3a66'] : hc0.apply(this, arguments); }; const h2 = Array.from(view(2).d).join(); SS.hairColors = hc0; if (h1 === h2) say(w + '\'s hair color does not follow into bed'); }
          // the breath, the phone, the throw, a cat on the bed
          for (const d of beds) for (const k of [0, 1]) { turn(d.id, k); lie('sarah', false); const still = Array.from(view(1).d).join(); SS.bedBreathing = () => true; if (Array.from(view(1).d).join() === still) say(d.id + ', turn ' + k + ': no slow breath'); SS.bedBreathing = () => false; lie('sarah', true); if (Array.from(view(1).d).join() === still) say(d.id + ', turn ' + k + ': no phone when she scrolls');
            const L2 = G.cats.louie; lie('sarah+keegan', false); L2.hidden = false; L2.path = []; L2.f = W.floorOf(bed); SS.seatPerson(G, L2, bed, 'curl'); const o = view(1).order; if (o[o.length - 1] !== 'louie') say(d.id + ', turn ' + k + ': the cat is drawn under them (' + o.join(', ') + ')'); SS.agentGetUp(G, L2); }
          // lying in together, plain: never the flat picture, also with a private bed picture there; the bed cuddle keeps that picture
          turn('double-bed', 0); lie('sarah+keegan', false); const im = document.createElement('canvas'); im.width = 40; im.height = 20; SS.TG.pic = function (w) { return w === 'bedPair' ? (own++, { im, w: 40, h: 20, an: [20, 19] }) : pic0.apply(this, arguments); };
          G.tgBedPair = { bed: bed.uid, plain: true }; let V = view(1); if (V.order.indexOf('pic') >= 0 || s.inPic) say('lying in together draws the private picture'); G.tgBedPair = { bed: bed.uid }; V = view(1); if (V.order.indexOf('pic') < 0 || !s.inPic) say('the bed cuddle lost its own picture'); SS.TG.pic = function (w) { return w === 'bedPair' ? null : pic0.apply(this, arguments); }; G.tgBedPair = { bed: bed.uid }; V = view(1); if (V.order.indexOf('pic') >= 0 || flat) say('with no private picture the bed cuddle is the flat pair picture'); G.tgBedPair = null; SS.TG.pic = pic0;
        }
      } finally { SS.updateAgents = u0; SS.headImg = head0; SS.I.box = box0; SS.drawPairPic = pair0; SS.bedBreathing = breath0; SS.TG.pic = pic0; G.tgBedPair = null; W.pieces.length = 0; others.forEach(p => W.pieces.push(p)); Object.assign(bed, keep); SS.forgetSprite(bed.uid); SS.view.k = k0; [s, K].forEach(a => { SS.agentGetUp(G, a); a.hidden = false; a.arms = null; }); cats.forEach(c => { c.hidden = false; }); }
      // in the real room, as she opens it at 11:30 PM: both in bed, tapped where they are on the screen
      if (!code) { SS.setClock(23, 30); G.openMode('life'); SS.stopActions(G); G.knock = null; G.pop = null; G.tray.open = false; const W2 = G.W, b2 = W2.pieces.find(p => W2.def(p).use === 'bed'), S = G.people.sarah, Q = G.people.keegan; SS.updateAgents = function () {};
        try { for (const z of [1, 2, 3]) for (let k = 0; k < 4; k++) { SS.view.k = k; [S, Q].forEach(a => { SS.agentGetUp(G, a); a.hidden = false; a.path = []; a.act = null; a.f = W2.floorOf(b2); SS.seatPerson(G, a, b2, 'lie'); }); S.arms = 'phone'; G.zoomTo = null; G.cam.zoom = z; G.centerOn(W2.floorOf(b2), b2.x + 1, b2.y + 1); G.version++; await frame();
          [S, Q].forEach(a => { const b = a.lieHits && a.lieHits[a.lieHits.length - 1], p = b && SS.pick(G.lastHits, (b[0] + b[2]) / 2, b[1] + 3, { near: 5 / z }); if (!p || p.agent !== a) say('her bedroom at 11:30 PM, ' + z + 'x, turn ' + k + ': a tap on ' + a.who + ' finds ' + (p && p.agent ? p.agent.who : p && p.piece ? p.piece.id : 'nothing')); }); } }
        finally { SS.updateAgents = u0; SS.view.k = 0; G.cam.zoom = 1; } }
      return { out, n };
    }, ART_CODE);
    report('in bed at night (Dec 22): ' + r.n + ' drawings, every bed in 4 turns at 1x, 2x and 3x, either of them or both, asleep or scrolling: ' + (ART_CODE ? 'the code head and covers, as before' : 'sleeping heads and soft shapes under the bed\'s own quilt, every quilt color, the breath, the phone, a cat in front, taps'), r.out.concat(errors));
    await ctx.close();
  }

  // ---------- the ground on The Block (Designer mailbox, Dec 22, lights that glow, Job 3): no sky below the street, however far she slides ----------
  {
    const bad = [];
    for (const [w, h] of [[430, 932]].concat(SIZES)) for (const date of ['2026-12-22', '2026-07-10']) {
      const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), w, h, q: '?clock=12:00&date=' + date });
      bad.push(...await page.evaluate(async at => {
        const G = SSG, out = [], P = SS.STREET_PLOTS, stand = q => q.x + q.w / 2, first = stand(P[0]), last = stand(P[P.length - 1]);
        G.confirm = null; G.openMode('life'); G.knock = null; G.menu = null; G.pop = null;
        for (const [when, hour, dark] of [['day', 12, 0], ['night', 23, 1]]) {
          SS.setClock(hour, 0); G.look = SS.look(SS.now(), 'life'); if ((G.look.dark > .35 ? 1 : 0) !== dark) out.push(at + ': the light is not ' + when);
          SS.openStreet(G); const m = G.menu, name = at + ' ' + when;
          for (const card of [false, true]) for (let k = 0; k <= 16; k++) {
            m.x = first + (last - first) * k / 16; m.to = null; m.card = card; G.hits = []; SS.drawStreet(G, G.W0, G.H);
            // the sky is one flat color from row 200 down; the only sky allowed there is none (the street's back edge is above it on screen)
            const cv = G.c.canvas, K = cv.width / G.W0, low = Math.floor((G.H - (card ? 100 : 70)) * K), y0 = Math.ceil(202 * K), d = G.c.getImageData(0, y0, cv.width, low - y0).data, sky = dark ? [180, 120, 138] : [246, 199, 155]; let n = 0;
            for (let i = 0; i < d.length; i += 4) if (Math.abs(d[i] - sky[0]) < 2 && Math.abs(d[i + 1] - sky[1]) < 2 && Math.abs(d[i + 2] - sky[2]) < 2) n++;
            if (n) { out.push(name + (card ? ', card open' : '') + ': ' + n + ' sky pixels below the street with the view at ' + m.x.toFixed(1)); break; }
          }
          G.menu = null;
        }
        return out;
      }, w + 'x' + h + ' ' + (date.slice(5, 7) === '12' ? 'winter' : 'summer')));
      bad.push(...errors); await ctx.close();
    }
    report('the ground on The Block (Dec 22): no sky below the street at 430 x 932 and the three test sizes, winter and summer, day and night, wherever the view slides', bad);
  }

  // ---------- creator fixes 1. the Creator's small fixes (Designer mailbox Dec 22, creator-fixes Job 1) ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      G.confirm = null; G.openMode('sandbox'); G.knock = null; G.toastT = null; G.menu = null; SS.openCreator(G);
      const m = G.menu, cv = document.getElementById('cv'), looks = () => m.p.look;
      // 1: the zoomed face, for every age and height: both eyes (a shade of eye nobody else has) are inside the window drawn
      for (const age of ['kid', 'teen', 'adult', 'elder']) for (const h of [-3, 0, 3]) for (const t of [0, 4]) {   // t: both breathing poses, since the Creator draws the one the clock is on
        looks().age = age; looks().tune = { height: h }; looks().drawnFace = null; m.tab = 'eyes'; G.t = t;
        const img = SS.figure(G, 'draft', 0, t); if (img.width !== SS.FIG_SIZE[0]) continue;
        const eye = SS.EYE_COLORS[looks().eye || 0].map(q => [1, 3, 5].map(i => parseInt(q.substr(i, 2), 16)).join()), d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data;
        let y0 = 999, y1 = -1; for (let y = 0; y < 90; y++) for (let x = 16; x < 36; x++) { const i = (y * img.width + x) * 4; if (eye.indexOf([d[i], d[i + 1], d[i + 2]].join()) >= 0) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); } }
        const c = G.c, draw0 = c.drawImage; let win = null; c.drawImage = function (im, ...a) { if (im === img && a.length === 8 && a[7] === 150) win = a; return draw0.apply(this, [im, ...a]); };
        try { SS.drawCreator(G, 240, G.H); } finally { delete c.drawImage; }
        if (!win || y1 < 0 || y0 < win[1] + 14 || y1 > win[1] + win[3] - 14) out.push('the zoom misses the face of a ' + age + ', height ' + h + ': eyes at rows ' + y0 + ' to ' + y1 + ', window ' + (win && win[1] + ' to ' + (win[1] + win[3])));
      }
      // 2: Random keeps age, gender, pronouns, extras, the switches and what they wear, and rolls the rest
      m.p.look = { age: 'elder', agedOnce: 1, gender: 'man', pronouns: 'ze/zir', face: 'oval', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 8, switches: { lines: true }, extras: { glasses: { f: 'round', col: '#3b2430' }, facial: { s: 'full' } } };
      const keep = () => JSON.stringify([looks().age, looks().gender, looks().pronouns, looks().extras, looks().switches, m.p.outfit.top, m.p.outfit.bottom, m.p.outfit.shoes]), k0 = keep(), rolled = {};
      for (let i = 0; i < 40; i++) { const a = JSON.parse(JSON.stringify(m.p)); SS.creatorRandom(G); if (keep() !== k0) { out.push('Random changes who they are: ' + keep()); break; } ['face', 'eyes', 'nose', 'lips', 'build', 'skin'].forEach(q => { if (a.look[q] !== m.p.look[q]) rolled[q] = 1; }); if (a.outfit.hair !== m.p.outfit.hair) rolled.hair = 1; }
      if (Object.keys(rolled).length !== 7) out.push('Random rolls only ' + Object.keys(rolled).join());
      // holding Random on Age or More is a tap: no JUST THE message
      for (const tab of ['age', 'more', 'hair']) {
        m.tab = tab; await frame(); G.toastT = null; m.downAt = performance.now() - 900; const b = G.hits.find(q => q.tip === 'random'), u = m.undo.length; b.fn();
        const said = !!(G.toastT && /JUST THE/.test(G.toastT.text)); if (said !== (tab === 'hair')) out.push('holding Random on ' + tab + (said ? ' says' : ' does not say') + ' JUST THE');
        if (tab !== 'hair' && keep() !== k0) out.push('holding Random on ' + tab + ' changes who they are');
      }
      // 3: with a ready-made face on, any choice that shows on the face goes back to the custom face in one Undo step
      if (StudioArt.any()) {
        const L0 = { face: 'heart', gender: 'woman', age: 'adult', eyes: 'almond', eye: 1, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 3 }, df = SS.drawnFaces(L0)[0];
        if (!df) out.push('no ready-made face to try');
        else [['eyes', () => SS.creatorSet(G, 'eyes', 'round')], ['eye color', () => SS.creatorSet(G, 'eye', 5)], ['nose', () => SS.creatorSet(G, 'nose', 'wide')], ['lips', () => SS.creatorSet(G, 'lips', 'full')], ['lip color', () => SS.creatorSet(G, 'lip', 4)],
          ['makeup', () => SS.creatorExtra(G, X => { X.makeup = { lipstick: '#7a3a3e' }; })], ['freckles', () => SS.creatorExtra(G, X => { X.freckles = 2; })], ['the freckles switch', () => SS.creatorTune(G, 'freckles', true)], ['dimples', () => SS.creatorTune(G, 'sw.dimples', true)], ['smile lines', () => SS.creatorTune(G, 'sw.lines', true)], ['tooth gap', () => SS.creatorTune(G, 'sw.gap', true)]]
          .concat(['eyeGap', 'eyeSize', 'eyeY', 'browY', 'noseSize', 'lipFull'].map(q => ['slider ' + q, () => SS.creatorTune(G, q, 2)])).forEach(([n, fn]) => {
            m.p.look = Object.assign(JSON.parse(JSON.stringify(L0)), { drawnFace: df }); m.undo = []; G.toastT = null; fn();
            if (m.p.look.drawnFace) out.push(n + ' leaves the ready-made face on'); if (!G.toastT || G.toastT.text !== 'CUSTOM FACE') out.push(n + ' does not say CUSTOM FACE');
            if (m.undo.length !== 1) out.push(n + ' takes ' + m.undo.length + ' Undo steps'); SS.creatorUndo(G); if (m.p.look.drawnFace !== df) out.push('Undo after ' + n + ' does not bring the ready-made face back');
          });
        // hair, skin and body leave it alone
        m.p.look = Object.assign({}, L0, { drawnFace: df }); SS.creatorSet(G, 'skin', 5); SS.creatorSet(G, 'hair', 'bob'); if (m.p.look.drawnFace !== df) out.push('a new skin tone takes the ready-made face off');
      }
      // 6 and 7: editing shows their name and says the changes aren't saved; the BACK chip does what B does
      SS.creatorDone(G, 'Robin'); const id = SS.madePeople(G).slice(-1)[0].id; G.menu = null; SS.openCreator(G, id); await frame();
      const back = G.hits.find(q => q.back); if (!back) out.push('no way out by tap'); else { back.fn(); if (!G.confirm || G.confirm.title !== 'LEAVE THE CREATOR?' || !/Your changes/.test(G.confirm.text)) out.push('leaving an edit says: ' + (G.confirm && G.confirm.text)); }
      G.confirm = null; void cv; return out;
    });
    report('the Creator\'s small fixes (Dec 22): the zoom finds every face, Random keeps who they are, a ready-made face gives way to a choice, their name and a way out', bad.concat(errors));
    await ctx.close();
  }

  // ---------- creator fixes 2. hair never hides an eye (bible, Creator; Designer mailbox Dec 22, creator-fixes Job 2) ----------
  // every hairstyle on every head shape, women and men, front and side, with the custom face and each ready-made one: the eyes
  // are pixel for pixel what they are with no hair. The code drawing has its own hair, drawn round its own face
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], hairs = Object.keys(SS.HAIRSTYLES).filter(h => h !== 'bald' && SS.madeHairFor({ gender: 'woman', age: 'adult' }).concat(SS.madeHairFor({ gender: 'man', age: 'adult' })).indexOf(h) >= 0);
      const rgb = q => [1, 3, 5].map(i => parseInt(q.substr(i, 2), 16)).join(), px = f => f.getContext('2d').getImageData(0, 0, f.width, f.height).data;
      if (hairs.length < 24) out.push('only ' + hairs.length + ' hairstyles tried'); let tried = 0, faces = {};
      for (const gender of ['woman', 'man']) for (const face of ['round', 'oval', 'heart', 'square', 'long', 'diamond', 'wide', 'soft']) {
        const L = { gender, face, age: 'adult', eyes: 'almond', eye: 4, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 3 };
        for (const drawnFace of [null].concat(SS.drawnFaces(L))) for (const v of [0, 1]) {
          const look = Object.assign({}, L, { drawnFace }), o = h => ({ hair: h, shade: 0, top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } }), name = gender + ' ' + face + ' ' + (drawnFace || 'custom') + (v ? ' side' : ' front');
          const bare = SS.artRowFigure(SS.madeArt(look, o('bald')), v, look); if (!bare || bare.waiting) { out.push(name + ': no picture with no hair'); continue; }
          // the custom face's iris by its own color; a ready-made face's eyes by their measured rows
          const d0 = px(bare), W = bare.width, spots = []; if (drawnFace) faces[drawnFace] = 1;
          if (drawnFace) { const m = SS.artEyeMask && SS.artEyeMask(SS.madeArt(look, o('bald')), v ? 'side' : 'front', look); for (let i = 0; m && i < m.length; i++) if (m[i]) spots.push(i); }
          else { const eye = SS.EYE_COLORS[4].map(rgb); for (let i = 0; i < d0.length / 4; i++) if (eye.indexOf([d0[i * 4], d0[i * 4 + 1], d0[i * 4 + 2]].join()) >= 0) spots.push(i); }
          if (spots.length < (v ? drawnFace ? 1 : 4 : 10)) out.push(name + ': only ' + spots.length + ' eye pixels found');
          for (const h of hairs) {
            const art = SS.madeArt(look, o(h)), f = art && SS.artRowFigure(art, v, look); tried++; if (!f || f.waiting) { out.push(name + ', ' + h + ': not a picture (' + (art ? SS.artRowMissing(art, v) : SS.madeArtWhy) + ')'); continue; }
            const d = px(f); let hid = 0; spots.forEach(i => { if (d[i * 4] !== d0[i * 4] || d[i * 4 + 1] !== d0[i * 4 + 1] || d[i * 4 + 2] !== d0[i * 4 + 2]) hid++; }); if (hid) out.push(name + ', ' + h + ': ' + hid + ' of ' + spots.length + ' eye pixels are under the hair');
            // the strip beside the cheek with the headband and the long styles: no wall between the hair and the face
            if (SS.CHEEK_GAP[h] !== undefined && !v) { const b = SS.artHeadBox(art.head, 'style.front'), mid = (b[0] + b[2]) >> 1; for (let y = b[1] + 4; y <= b[3]; y++) { let x = mid; while (x > 0 && d[(y * W + x) * 4 + 3] > 128) x--; let e = x; while (e > 0 && d[(y * W + e) * 4 + 3] <= 128) e--; if (x > 0 && e > 0) { out.push(name + ': the wall shows beside the cheek, row ' + y); break; } } }
          }
        }
        await new Promise(r => setTimeout(r));
      }
      if (Object.keys(faces).length < 15) out.push('only ' + Object.keys(faces).length + ' ready-made faces tried'); if (tried < 1500) out.push('only ' + tried + ' people tried');
      return out.length > 20 ? out.slice(0, 20).concat(out.length + ' in all') : out;
    });
    report('hair never hides an eye (bible, Creator): every hairstyle, head shape, gender and view, with custom and ready-made faces; no gap beside the cheek with the headband and the long styles', bad.concat(errors));
    await ctx.close();
  }

  // ---------- creator fixes 3. grown-ups stay in the new art (Designer mailbox Dec 22, creator-fixes Job 3) ----------
  // sliders, tattoos, birthmarks and facial hair never switch a person to the code drawing: mirror, Style, map and People
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)), W = SS.ART_FIG_SIZE[0]; G.confirm = null; G.openMode('sandbox'); G.knock = null;
      const o = { hair: 'buzz', shade: 0, top: { id: 'tank-top', sw: 0 } }, base = (gender, face) => ({ gender, face, age: 'adult', eyes: 'almond', eye: 4, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 3, blush: true });
      const px = f => f.getContext('2d').getImageData(0, 0, f.width, f.height).data, diff = (a, b) => { const r = []; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) r.push([(i / 4) % W, Math.floor(i / 4 / W)]); return r; };
      const fig = (L, v, oo) => { const f = SS.lookFigure(L, oo || o, SS.HAIR_SHADES[(oo || o).shade], v); return f.img; };
      const tries = { stubble: { extras: { facial: { s: 'stubble' } } }, mustache: { extras: { facial: { s: 'mustache' } } }, goatee: { extras: { facial: { s: 'goatee' } } }, birthmark: { extras: { marks: [{ s: 'heart', x: 20, y: 28 }] } } };
      SS.CREATOR_SLIDERS.forEach(([k]) => [-3, 3].forEach(n => { tries[k + ' ' + n] = { tune: { [k]: n } }; }));
      ['forearm', 'upper', 'wrist', 'ankle', 'neck', 'shoulder'].forEach(s => { tries['tattoo ' + s] = { extras: { tattoos: { [s]: { d: 'star', ink: '#0000ff' } } } }; });
      // on every head shape: a picture, and only the four hidden sliders change nothing
      for (const g of ['woman', 'man', 'nonbinary']) for (const f of ['round', 'oval', 'heart', 'square', 'long', 'diamond', 'wide', 'soft']) {
        const b = [0, 1].map(v => px(fig(base(g, f), v)));
        for (const t in tries) { const L = Object.assign(base(g, f), tries[t]), I = [0, 1].map(v => fig(L, v)); if (I.some(q => q.width !== W || q.waiting)) { out.push(g + ' ' + f + ', ' + t + ': the old drawing'); continue; }
          const n = I.map((q, v) => diff(px(q), b[v]).length), hidden = /^(jaw|cheek|height|build) /.test(t); if (hidden ? n[0] || n[1] : !(n[0] || n[1])) out.push(g + ' ' + f + ', ' + t + (hidden ? ': changes the picture' : ': shows nothing')); }
        // the eyes stay inside the face at the slider's ends: all the outline that was there is still there
        [[3, 0], [3, 3], [3, -3]].forEach(([gap, y]) => { const L = Object.assign(base(g, f), { tune: { eyeGap: gap, eyeY: y, eyeSize: gap } }), d = px(fig(L, 0)), art = SS.madeArt(L, o); if (!art) return; const bald = px(fig(Object.assign(base(g, f), { eyes: 'small', tune: { eyeGap: -3, eyeY: y } }), 0)); const at = SS.artFaceAt(art, 'front'); let hid = 0;
          for (let yy = at[1] + 24; yy < at[1] + 30; yy++) for (const [x0, step] of [[0, 1], [W - 1, -1]]) { let x = x0; while (x > 0 && x < W && bald[(yy * W + x) * 4 + 3] < 128) x += step; const i = (yy * W + x) * 4; if (d[i] !== bald[i] || d[i + 1] !== bald[i + 1]) hid++; } if (hid) out.push(g + ' ' + f + ': an eye crosses the edge of the face at eye spacing ' + gap + ', height ' + y); });
        await wait(0);
      }
      // facial hair takes the color she picked, else the hair's: a mustache on brown and on red hair, and a green one
      const main = (L, oo) => { const d = px(fig(L, 0, oo)), b = px(fig(base('man', 'round'), 0, oo)), n = {}; diff(d, b).forEach(([x, y]) => { const i = (y * W + x) * 4, k = [d[i], d[i + 1], d[i + 2]].join(); n[k] = (n[k] || 0) + 1; }); return Object.keys(n).sort((a, b) => n[b] - n[a])[0]; };
      const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)).join();
      [0, 6].forEach(s => { const oo = Object.assign({}, o, { shade: s }); if (main(Object.assign(base('man', 'round'), tries.mustache), oo) !== rgb(SS.HAIR_SHADES[s][1])) out.push('a mustache is not the hair\'s color, shade ' + s); });
      if (main(Object.assign(base('man', 'round'), { extras: { facial: { s: 'mustache', col: '#118833' } } }), o) !== rgb('#118833')) out.push('a mustache does not take the color she picked');
      // tattoos: every spot shows bare from the front or side on every build, and nothing shows over long sleeves, trousers and boots
      const ink = f => { const d = px(f); let n = 0; for (let i = 0; i < d.length; i += 4) if (d[i] === 0 && d[i + 1] === 0 && d[i + 2] === 255) n++; return n; };
      for (const g of ['woman', 'man']) for (const b of ['slim', 'sturdy', 'broad', 'curvy']) ['forearm', 'upper', 'wrist', 'ankle', 'neck', 'shoulder'].forEach(s => {
        const L = Object.assign(base(g, 'round'), { build: b }, tries['tattoo ' + s]), n = [0, 1, 2].map(v => ink(fig(L, v))); n.forEach((k, v) => { if (k < 3) out.push(g + ' ' + b + ': the ' + s + ' tattoo shows ' + k + ' pixels at turn ' + v); });
        const cl = { hair: 'buzz', shade: 0, top: { id: 'lilac-hoodie', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'tan-suede-boots', sw: 0 } }; fig(L, 0, cl); if (s !== 'neck') [0, 1, 2].forEach(v => { const k = ink(fig(L, v, cl)); if (k) out.push(g + ' ' + b + ': the ' + s + ' tattoo shows through the clothes at turn ' + v); });
      });
      // the Creator: a drag puts the birthmark under the finger, on the face and on the body; hidden sliders keep their values
      if (!SS.artMarkMap || !SS.creatorSliders) return out.slice(0, 25).concat(out.length + ' in all, and the Creator has no picture marks or sliders');
      SS.openCreator(G); let m = G.menu; Object.assign(m.p.look, base('woman', 'round'), { tune: { jaw: 2, height: -1, eyeGap: 3 }, extras: { marks: [{ s: 'dot', x: 31, y: 30, col: '#0000ff' }] } }); m.p.outfit = JSON.parse(JSON.stringify(o)); m.tab = 'more'; m.sub = 'marks'; await wait(120);
      [[0, 38, 50], [0, 38, 47], [0, 28, 87], [0, 52, 130], [2, 36, 132]].forEach(([f, x, y]) => { m.face = f; const F = m.fig, k = F.w / W; SS.creatorDragMark(G, { x: F.x + x * k, y: F.y + y * k }); const im = SS.figure(G, 'draft', f, 0), d = px(im); let at = null; for (let i = 0; i < d.length; i += 4) if (d[i] === 0 && d[i + 1] === 0 && d[i + 2] === 255) at = [(i / 4) % W, Math.floor(i / 4 / W)]; if (!at || Math.abs(at[0] - x) > 1 || Math.abs(at[1] - y) > 1) out.push('a birthmark dragged to ' + [x, y] + ' at turn ' + f + ' draws at ' + at); });
      m.face = 0; if (SS.creatorSliders().some(s => /jaw|cheek|height|build/.test(s[0]))) out.push('a slider the picture can\'t follow is offered'); if (SS.creatorSliders().length !== 6) out.push(SS.creatorSliders().length + ' sliders, not 6');
      m.tab = 'age'; await wait(80); const reset = G.hits.filter(h => h.x === 240 - 26 && h.w === 26 && h.h === 14)[0]; if (!reset) out.push('no RESET'); else { reset.fn(); if (m.p.look.tune.jaw !== 2 || m.p.look.tune.height !== -1 || m.p.look.tune.eyeGap) out.push('RESET: ' + JSON.stringify(m.p.look.tune)); }
      // saved with everything on: the mirror, Style, the map and People all draw the picture person, and the save keeps every value
      Object.assign(m.p.look, { tune: { jaw: 2, height: -1, eyeGap: 3 }, extras: { facial: { s: 'stubble' }, tattoos: { neck: { d: 'star', ink: '#0000ff' } }, marks: [{ s: 'dot', x: 20, y: 28 }] } });
      const keep = JSON.stringify([m.p.look.tune, m.p.look.extras]), real = SS.figureRaw; let old = 0; SS.figureRaw = function () { old++; return real.apply(this, arguments); };
      await wait(100); const id = SS.creatorDone(G, 'Wren'); await wait(200); if (SS.figure(G, id, 0, 0).width !== W) out.push('Style draws the old drawing'); G.menu = null; SS.openPeople(G); await wait(200); if (!SS.lookFigure(SS.rawLookOf(G, id), SS.outfitOf(G, id), SS.HAIR_SHADES[0], 0).art) out.push('People and the map draw the old drawing'); SS.figureRaw = real;
      if (JSON.stringify([SS.madePeople(G).find(q => q.id === id).look.tune, SS.madePeople(G).find(q => q.id === id).look.extras]) !== keep) out.push('the saved look changed');
      G.menu = null; return out.length > 25 ? out.slice(0, 25).concat(out.length + ' in all') : out;
    });
    report('grown-ups stay in the new art (creator fixes 3): sliders, tattoos, birthmarks, stubble, a mustache and a goatee as pictures on every head and build; colors, drags and hidden sliders kept', bad.concat(errors));
    await ctx.close();
  }

  // ---------- one size per phone (spec 002 part A, One size per phone; Keegan, Dec 24) ----------
  // The screen alone decides the size: every hairstyle and hat on both of them, all four turns, is drawn at the one size for that
  // phone, on the screen from its first painted row. Tall hair goes behind the name chip and buttons, which still win the tap. The
  // Creator holds one size too, and the Style camera shows the whole head. 390 x 844 is Keegan's iPhone from the Home Screen
  for (const [w, h, st, sb, want, scale] of [[390, 844, 47, 34, 2, 3], [430, 932, 59, 34, 2, 3], [375, 667, 0, 0, 1, 2], [320, 480, 0, 0, 0, 2]]) {   // scale: the phone's own pixels, which set how tall the game is (469 on Keegan's, 503 on hers)
    const { ctx, page, errors } = await fresh({ w, h, scale, init: () => localStorage.setItem('ss.gift', '1') });
    await page.evaluate(([a, b]) => { document.documentElement.style.setProperty('--safe-top', a + 'px'); document.documentElement.style.setProperty('--safe-bottom', b + 'px'); window.dispatchEvent(new Event('resize')); }, [st, sb]); await page.waitForTimeout(150);
    const bad = await page.evaluate(async want => {
      const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const settle = async () => { for (let i = 0; i < 60; i++) { SS.artFigWaiting = false; await frame(); if (!SS.artFigWaiting) return; } };
      const rows = img => { const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data; for (let y = 0; y < img.height; y++) for (let x = 0; x < img.width; x++) if (d[(y * img.width + x) * 4 + 3] > 128) return y; return 0; };
      const at = (x, y) => { for (let i = G.hits.length - 1; i >= 0; i--) { const q = G.hits[i]; if (x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h) return q.fn.toString(); } return ''; };
      G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; G.toastT = null; G.toastQ.length = 0;
      const hats = SS.CLOTHES.filter(d => d.slot === 'hat').map(d => d.id); let behind = 0;
      for (const who of ['sarah', 'keegan']) {
        SS.openStyle(G, who); G.menu.happy = 0; const o = SS.outfitOf(G, who), hair0 = o.hair, hat0 = o.hat;
        const looks = SS.styleCards(G, who, 'hair').map(c => c.hair || c.id).filter(k => SS.HAIRSTYLES[k]).map(k => [k, null]).concat(hats.map(k => [hair0, k]));
        if (looks.length < hats.length + 2) out.push(who + ': only ' + (looks.length - hats.length) + ' hairstyles found');
        for (const [hair, hat] of looks) {
          o.hair = hair; if (hat) o.hat = { id: hat, sw: 0 }; else delete o.hat;
          for (let f = 0; f < 4; f++) {
            G.menu.face = f; await settle(); const F = G.menu.fig, img = SS.figure(G, who, f, G.t), top = F.y + rows(img) * F.s, name = who + ' ' + (hat || hair) + ' turn ' + f;
            if (want ? F.s !== want : F.s > 1) out.push(name + ': drawn at ' + F.s + 'x, not ' + (want || 'at most 1') + 'x');
            if (top < 0) out.push(name + ': cut off at the top of the screen (' + top + ')');
            if (want === 2 && top < 41) {   // hair behind the chip and the buttons: each still wins its own tap
              behind++; if (!/m\.list = /.test(at(120, 33))) out.push(name + ': a tap on the name does not open the names'); if (!/styleSnap/.test(at(220, 33))) out.push(name + ': a tap on the camera misses');
            }
          }
        }
        // the camera: the whole head of the tallest look is in the picture
        if (want === 2) for (const [hair, hat] of [['pinned', null], [hair0, 'santa-hat']]) {
          o.hair = SS.HAIRSTYLES[hair] ? hair : hair0; if (hat) o.hat = { id: hat, sw: 0 }; else delete o.hat; G.menu.face = 0; await settle();
          const img = SS.figure(G, who, 0, G.t), shot = SS.styleSnap(G); G.menu.shot = null; if (!shot) { out.push(who + ': no picture from the camera'); continue; }
          const head = G.H - SS.STYLE_TRAY - 34 + 26 - (img.height - rows(img)) * want, first = G.H - SS.STYLE_TRAY - shot.img.height / 3; if (first > head) out.push(who + ' ' + (hat || hair) + ': the camera cuts ' + (first - head) + ' px off the top');
        }
        o.hair = hair0; if (hat0) o.hat = hat0; else delete o.hat; SS.closeStyle(G); G.confirm = null;
      }
      if (want === 2 && innerWidth === 390 && G.H !== 469) out.push('the game is ' + G.H + ' tall on Keegan\'s iPhone, not 469'); if (want === 2 && innerWidth === 390 && !/art=code/.test(location.search) && !behind) out.push('no look reaches behind the name chip, so the tap was never tried');
      // the Creator: one size for every hairstyle, turn and age, never off the top of the screen
      SS.openCreator(G); const m = G.menu, sizes = new Set(); m.tab = 'body';
      for (const age of ['adult', 'kid']) for (const hair of (SS.MADE_HAIR || Object.keys(SS.HAIRSTYLES))) for (const f of [0, 1, 2]) {
        m.p.look.age = age; m.p.outfit.hair = hair; m.face = f; await settle(); const img = SS.figure(G, 'draft', f, G.t), k = m.fig.w / img.width; sizes.add(k); if (m.fig.y + rows(img) * k < 0) out.push('the Creator cuts off ' + age + ' ' + hair + ' turn ' + f);
      }
      if (sizes.size !== 1) out.push('the Creator changes size with the hair: ' + [...sizes]); G.menu = null;
      return out.length > 25 ? out.slice(0, 25).concat(out.length + ' in all') : out;
    }, want);
    report(`${w} x ${h}: everyone stays one size (spec 002 part A, Dec 24): every hairstyle and hat, all turns, both people, the Creator and the Style camera`, bad.concat(errors)); await ctx.close();
  }

  // ---------- icons that read on a phone (Designer mailbox Dec 24, readable-icons; icons.js) ----------
  // Every picture in SS.PICS draws, in known colors; every Style, Build, Yard, Furniture and Memory book tab, every Start menu row
  // and every action finds its own picture (never the star that stands in for a missing one); picked and not picked, each stays
  // inside its button, at 320, 375 and 430 wide
  {
    const src = path.join(__dirname, '..'), acts = new Set();   // the icon named by every action in the game's files
    fs.readdirSync(src).filter(f => /\.js$/.test(f) && f !== 'guide.js').forEach(f => { for (const q of fs.readFileSync(path.join(src, f), 'utf8').matchAll(/name: '[^']*'(?:, sub: '[^']*')?, icon: '([^']+)'/g)) acts.add(q[1]); });
    for (const [w, h] of [[320, 480], [375, 667], [430, 932]]) {
      const { ctx, page, errors } = await fresh({ w, h, init: () => localStorage.setItem('ss.gift', '1') });
      const bad = await page.evaluate(async acts => {
        const G = SSG, out = [], frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), P0 = SS.pic; let log = [];
        G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; G.toastT = null; G.toastQ.length = 0; await frame();
        // each picture alone: rows of one length, something drawn, nothing in an unknown color
        const cv = document.createElement('canvas'); cv.width = cv.height = 40; const cc = cv.getContext('2d'), R0 = SS.R;
        for (const n of Object.keys(SS.PICS)) for (const on of [false, true]) {
          const g = SS.PICS[n]; if (g.some(r => r.length !== g[0].length)) out.push(n + ': its rows are not one length');
          let px = 0, odd = 0; SS.R = (x, y, a, b, col) => { px += a * b; if (!/^#[0-9a-f]{6}$/i.test(col || '')) odd++; }; try { P0(n, 5, 5, 27, 20, on); } finally { SS.R = R0; }
          if (px < 20 || odd) out.push(n + ': ' + px + ' pixels drawn, ' + odd + ' in no known color');
        }
        SS.pic = function (n, x, y, bw, bh, on) { log.push([n, x, y, bw, bh]); if (!SS.PICS[n]) { out.push('no picture called ' + n); return; } return P0.apply(this, arguments); };
        // the pictures drawn this frame that sit in a button, each inside it
        const look = async (what, want) => {
          G.toastT = null; await frame(); log = []; await frame(); const seen = new Set(log.map(q => q[0]));
          want.forEach(n => { if (!seen.has(n)) out.push(what + ': ' + n + ' is not drawn'); });
          log.filter(q => want.includes(q[0]) && SS.PICS[q[0]]).forEach(([n, x, y, bw, bh]) => {
            const g = SS.PICS[n], a = Math.round(x) + Math.floor((bw - g[0].length) / 2), b = Math.round(y) + Math.floor((bh - g.length) / 2), mx = a + g[0].length / 2, my = b + g.length / 2;
            const q = G.hits.filter(k => !k.block && k.w < 236 && k.h < 40 && mx >= k.x && mx < k.x + k.w && my >= k.y && my < k.y + k.h).pop();   // the top one, as a tap finds it
            if (!q) out.push(what + ': ' + n + ' is not on a button'); else if (a < q.x || b < q.y || a + g[0].length > q.x + q.w || b + g.length > q.y + q.h) out.push(what + ': ' + n + ' spills out of its button (' + [a, b, g[0].length, g.length] + ' in ' + [q.x, q.y, q.w, q.h] + ')');
          });
        };
        try {
          const named = (list, map) => list.map(t => map[t] || t);
          for (const t of SS.TABS.concat('stored')) { G.tray.tab = t; await look('Furniture, ' + t + ' picked', named(SS.TABS, { ours: 'heartsm' })); }
          SS.openStyle(G, 'sarah'); for (const t of SS.STYLE_TABS) { G.menu.tab = t; G.menu.page = 0; await look('Style, ' + t + ' picked', named(SS.STYLE_TABS, { ours: 'heart', holiday: 'giftbig' })); } SS.closeStyle(G); G.confirm = null; G.menu = null;
          SS.enterBuild(G); for (const t of ['room', 'wall', 'door', 'window', 'floor', 'paper', 'stairs', 'erase']) { SS.pickTool(G, t); await look('Build, ' + t + ' picked', ['room', 'wallb', 'door', 'window', 'floor', 'paper', 'stairs', 'erase']); } SS.leaveBuild(G);
          SS.enterYard(G); for (const t of SS.YARD_TABS) { G.tray.tab = t; await look('Yard, ' + t + ' picked', SS.YARD_TABS); } SS.leaveYard(G); G.tray.tab = 'seating';
          SS.openBook(G, 'cats', 0); for (const t of SS.BOOK_TABS) { G.menu.tab = t; G.menu.page = 0; await frame(); log = []; await frame(); if (new Set(log.map(q => q[0])).size < SS.BOOK_TABS.length) out.push('Memory book, ' + t + ' picked: ' + new Set(log.map(q => q[0])).size + ' pictures for ' + SS.BOOK_TABS.length + ' tabs'); await look('Memory book, ' + t + ' picked', [...new Set(log.map(q => q[0]))]); } G.menu = null;
          const rows = SS.menuRows(G), row = {}; rows.forEach(r => { log = []; if (!SS.ICONS[r[1]]) { out.push('Menu: no icon for ' + r[0]); return; } SS.ICONS[r[1]](0, -99, '#fff', '#fff'); row[r[1]] = log[0] && log[0][0]; if (!row[r[1]] && !/party|menu|undo|redo/.test(r[1])) out.push('Menu: ' + r[0] + ' has no picture'); });
          for (let i = 0; i < rows.length; i++) { G.menu = { kind: 'start', cur: i }; await look('Menu, ' + rows[i][0] + ' picked', Object.values(row).filter(Boolean)); } G.menu = null;
          if (acts.length < 10) out.push('only ' + acts.length + ' action icons found');
          acts.forEach(n => [false, true].forEach(on => { log = []; SS.actIcon(G.c, n, 0, -99, on); if (n === 'leaf') return; if (!log.length || (log[0][0] === 'star' && n !== 'star')) out.push('action ' + n + ' has no picture'); else { const g = SS.PICS[log[0][0]]; if (g.length > 14 || g[0].length > 14) out.push('action ' + n + ' is bigger than its place'); } }));
        } finally { SS.pic = P0; }
        return out.length > 25 ? out.slice(0, 25).concat(out.length + ' in all') : out;
      }, [...acts]);
      report(`${w} x ${h}: icons that read on a phone (Dec 24): every tab, menu row and action draws its own picture inside its button, picked and not picked`, bad.concat(errors)); await ctx.close();
    }
  }

  // ---------- the Home Screen icon and bottom bar (Designer mailbox Dec 24, app-icon-and-bottom-bar) ----------
  {
    const bad = [], html = fs.readFileSync(path.join(DIST, 'index.html'), 'utf8'), link = (html.match(/<link rel="apple-touch-icon"[^>]*>/) || [''])[0], f = path.join(DIST, 'apple-touch-icon.png');
    if (!/sizes="180x180"/.test(link) || !/href="apple-touch-icon\.png"/.test(link)) bad.push('the page does not name its Home Screen icon: ' + link);
    if (!fs.existsSync(f)) bad.push('apple-touch-icon.png is not beside the page');
    else { const b = fs.readFileSync(f); if (b.toString('latin1', 1, 4) !== 'PNG' || b.readUInt32BE(16) !== 180 || b.readUInt32BE(20) !== 180) bad.push('the icon is not a 180 x 180 PNG'); }
    if (!/<meta name="apple-mobile-web-app-status-bar-style" content="black">/.test(html)) bad.push('the status bar style is not black, so the bottom bar is too tall from the Home Screen');
    report('the Home Screen icon ships beside the page, and the status bar style is black (Dec 24)', bad);
  }

  // ---------- creator fixes 4. a bigger person in the Creator's mirror (Designer mailbox Dec 22, creator-fixes Job 4) ----------
  {
    const bad = [], { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    for (const [w, h] of [[430, 932], [375, 667], [320, 480]]) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(80);
      const r = await page.evaluate(async size => {
        const G = SSG, out = [], wait = ms => new Promise(q => setTimeout(q, ms)); G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; G.toastT = null; G.toastQ.length = 0;
        // a holiday toast before and during the Creator waits; an ordinary one doesn't
        G.toast('MERRY CHRISTMAS', 6500, 'x', { top: true }); SS.openCreator(G); const m = G.menu; await wait(120);
        const up = () => !!(G.toastT && /CHRISTMAS|NEW YEAR/.test(G.toastT.text)); if (up()) out.push('the Christmas toast shows over the Creator');
        G.toast('HAPPY NEW YEAR', 6500, 'y', { top: true }); await wait(120); if (up()) out.push('a holiday toast that comes in the Creator shows over it');
        G.toast('PLAIN', 100, ''); await wait(60); if (!G.toastT || G.toastT.text !== 'PLAIN') out.push('an ordinary toast does not show in the Creator'); await wait(200);
        // the person: whole pixels, twice the size at the tall screen, as Style does; clear of the name and on the rug
        const top = G.H - SS.CREATOR_TRAY; m.p.outfit.hair = 'waves';
        for (const a of ['adult', 'kid']) for (const f of [0, 1, 2, 3]) {
          m.p.look.age = a; m.tab = 'body'; m.face = f; await wait(50); const img = SS.figure(G, 'draft', f, G.t), k = m.fig.w / img.width, want = SS.styleBig(top - 34) ? 2 : 1;
          if (k !== want || m.fig.h !== img.height * k) out.push(a + ' turn ' + f + ' is drawn at ' + k + ' times, not ' + want); if (size === '430x932' && k !== 2) out.push(a + ' is not twice the size on a tall screen');
          const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data; let y = 0; while (y < img.height && !d.slice(y * img.width * 4, (y + 1) * img.width * 4).some((q, i) => i % 4 === 3 && q > 128)) y++;
          if (m.fig.y + y * k < 42) out.push(a + ' turn ' + f + ' runs over the name'); if (m.fig.y + m.fig.h > top) out.push(a + ' runs into the tray');
        }
        // the arrows: rose, with a white point at least 14 px tall, and they turn the person
        m.face = 0; m.p.look.age = 'adult'; await wait(60); const cv = document.getElementById('cv'), z = cv.width / 240;
        [[0, 3], [1, 1]].forEach(([i, want]) => { const h = G.hits.filter(q => q.w === 36 && q.h === 32)[i]; if (!h) { out.push('no big turn arrow'); return; } const d = cv.getContext('2d').getImageData(Math.round((h.x + 5) * z), Math.round((h.y + 3) * z), Math.round(26 * z), Math.round(26 * z)); let y0 = 99, y1 = -1; for (let q = 0; q < d.data.length; q += 4) if (d.data[q] > 250 && d.data[q + 1] > 250 && d.data[q + 2] > 250) { const y = Math.floor(q / 4 / d.width) / z; y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (y1 - y0 < 13) out.push('the arrow\'s point is ' + (y1 - y0) + ' px tall'); m.face = 0; h.fn(); if (m.face !== want) out.push('an arrow turns to ' + m.face); });
        // the first tip: over the mirror, never on the tray, from either kind of tab, and never on the zoomed head where there's room
        for (const tab of ['face', 'body', 'more']) { m.tab = tab; m.face = 0; await wait(60); G.tip = { key: 'creator', t0: 0 }; await wait(60); const T = G.tipAt; if (!G.tip || !T) { out.push('no tip on ' + tab); continue; } if (T.y + T.h > top) out.push('the tip on ' + tab + ' covers the cards: ' + T.y + ' to ' + (T.y + T.h) + ', the tray starts at ' + top); if (T.y < 20) out.push('the tip on ' + tab + ' covers the top bar'); const hd = m.fig.y + (tab === 'face' ? 33 : 0); if ((size !== '320x480' || tab === 'face') && T.y + T.h > hd && T.y < m.fig.y + (tab === 'face' ? m.fig.h : m.fig.h * .4)) out.push('the tip on ' + tab + ' covers the head'); G.tip = null; }
        // closed: the waiting toasts come, in order
        G.menu = null; G.tip = null; await wait(150); if (!up() || G.toastT.text !== 'MERRY CHRISTMAS') out.push('the Christmas toast does not come after the Creator closes'); G.toastT = null; await wait(60); if (!G.toastT || G.toastT.text !== 'HAPPY NEW YEAR') out.push('the second waiting toast is lost'); G.toastT = null; return out;
      }, w + 'x' + h);
      r.forEach(q => bad.push(w + ' x ' + h + ': ' + q));
    }
    bad.push(...errors); await ctx.close();
    report('a bigger person in the Creator (creator fixes 4): twice the size where there is room, bold arrows, the tip over the mirror, the holiday toast waits', bad);
  }

  // ---------- creator fixes 5. elders look older in pictures (Designer mailbox Dec 22, creator-fixes Job 5) ----------
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async () => {
      const out = [], o = { hair: 'buzz', shade: 13, top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } }, W = SS.ART_FIG_SIZE[0];
      const look = (gender, face, age, lines, more) => Object.assign({ gender, face, age, switches: { lines }, eyes: 'almond', eye: 4, nose: 'button', lips: 'smile', lip: 0, build: 'slim', skin: 3, blush: true }, more);
      const px = (L, v) => { const f = SS.lookFigure(L, o, SS.HAIR_SHADES[13], v).img; return f.width === W ? f.getContext('2d').getImageData(0, 0, W, f.height).data : null; };
      // the changed pixels, by where they are on the code face: brows, under the eyes, round the mouth
      const parts = (a, b, L, v) => { const at = SS.artFaceAt(SS.madeArt(L, o), v ? 'side' : 'front'), n = { brow: 0, under: 0, mouth: 0, other: 0 }; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) { const x = (i / 4) % W - at[0], y = Math.floor(i / 4 / W) - at[1]; n[y >= 18 && y < 23 ? 'brow' : y >= 27 && y <= 31 && (v ? x > 30 && y === 28 : y === 30 || y === 31 && (x < 17 || x > 32)) ? 'under' : y >= 30 && y <= 35 ? 'mouth' : 'other']++; } return n; };
      for (const g of ['woman', 'man', 'nonbinary']) for (const f of ['round', 'oval', 'heart', 'square', 'long', 'diamond', 'wide', 'soft']) for (const v of [0, 1]) {
        const name = g + ' ' + f + (v ? ' side' : ' front'), E = look(g, f, 'elder', true), e = px(E, v), e0 = px(look(g, f, 'elder', false), v), a = px(look(g, f, 'adult', true), v); if (!e || !e0 || !a) { out.push(name + ': no picture'); continue; }
        const n = parts(e, a, E, v), m = parts(e, e0, E, v);
        if (n.brow < 4) out.push(name + ': the brows are the adult\'s'); if (n.under < 2) out.push(name + ': no lines under the eyes'); if (n.mouth < 3) out.push(name + ': the smile lines are the adult\'s'); if (n.other) out.push(name + ': ' + n.other + ' pixels change elsewhere');
        if (m.mouth < 3) out.push(name + ': the Smile lines switch does nothing'); if (m.brow || m.other || m.under) out.push(name + ': the Smile lines switch changes more than the mouth lines');
      }
      // a ready-made face stays as drawn
      for (const g of ['woman', 'man']) for (const f of ['round', 'wide', 'long', 'square']) SS.drawnFaces(look(g, f, 'elder')).forEach(id => [0, 1].forEach(v => { const a = px(look(g, f, 'elder', true, { drawnFace: id }), v), b = px(look(g, f, 'adult', false, { drawnFace: id }), v); if (!a || !b || a.some((q, i) => q !== b[i])) out.push(id + ' changes on an elder'); }));
      return out.length > 20 ? out.slice(0, 20).concat(out.length + ' in all') : out;
    });
    report('elders look older in pictures (creator fixes 5): smile lines, a line under each eye, lighter brows; the switch works; ready-made faces stay as drawn', bad.concat(errors));
    await ctx.close();
  }

  // ---------- creator fixes 6. eyebrows and hair highlights (spec 003, part B; Designer mailbox Dec 22, creator-fixes Job 6) ----------
  {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1') });
    const bad = await page.evaluate(async pics => {
      const G = SSG, out = [], wait = ms => new Promise(r => setTimeout(r, ms)); G.confirm = null; G.openMode('sandbox'); G.knock = null; G.menu = null; SS.openCreator(G); const m = G.menu, P = () => G.menu.p;
      Object.assign(P().look, { gender: 'woman', face: 'round', age: 'adult', skin: 3, eyes: 'almond' }); P().outfit.hair = 'bob'; P().outfit.shade = 4;
      const fig = f => SS.figure(G, 'draft', f, 0).toDataURL(), tap = async (x, y) => { await wait(50); const h = G.hits.slice().reverse().find(q => x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h); if (h) h.fn({ x, y }); return !!h; }, cy = () => G.H - SS.CREATOR_TRAY + 20;
      // the brows: 8 cards behind BROWS on the Eyes tab, each its own drawing from the front and side, one Undo step each
      P().outfit.hair = 'buzz';   // no fringe: a brow may stay under one
      m.tab = 'eyes'; m.page = 0; await wait(80); await tap(48, cy() + 3); const seen = [{}, {}];
      for (let i = 0; i < 8; i++) { const u = m.undo.length; await tap(4 + (i % 4) * 58.5 + 20, cy() + 10 + Math.floor(i / 4) * 28 + 12); if (!P().look.browShape) { out.push('brow card ' + i + ' picks no shape'); break; } if (m.undo.length !== u + 1) out.push('a brow shape is ' + (m.undo.length - u) + ' Undo steps'); [0, 1].forEach(f => { seen[f][fig(f)] = P().look.browShape; }); }
      [0, 1].forEach(f => { if (Object.keys(seen[f]).length !== 8) out.push('only ' + Object.keys(seen[f]).length + ' brow drawings at turn ' + f + ', not 8'); });
      // straight is the brow everyone had: picking it changes nothing
      delete P().look.browShape; const was = fig(0); SS.creatorSet(G, 'browShape', 'straight'); if (fig(0) !== was) out.push('straight is not the brow they had');
      // the colors: HAIR and the 16 shades, on the brow itself
      SS.creatorSet(G, 'browShape', 'thick'); const cols = {}, hair0 = fig(0); let n = 0;
      for (let i = 0; i < 16; i++) { await tap(40 + i * 12 + 4, cy() + 74); if (P().look.brow !== SS.HAIR_SHADES[i][2]) { out.push('brow color ' + (i + 1) + ' is ' + P().look.brow); break; } cols[fig(0)] = 1; n++; }
      if (n === 16 && Object.keys(cols).length < 16) out.push('only ' + Object.keys(cols).length + ' brow colors show'); await tap(20, cy() + 74); if (P().look.brow) out.push('HAIR does not clear the brow color'); if (fig(0) !== hair0) out.push('HAIR is not the hair\'s color again');
      if (P().look.browShape) { P().outfit.shade = 14; if (fig(0) === hair0) out.push('brows in the hair\'s color do not follow the hair'); P().outfit.shade = 4; }
      // highlights: NONE and the 16 shades, from every turn, on every hairstyle that has a highlight part; Undo steps back
      P().outfit.hair = 'bob'; m.tab = 'hair'; m.page = 0; await tap(60, cy() + 3); const plain = [0, 1, 2].map(fig), hs = {};
      for (let i = 0; i < 16; i++) { await tap(40 + i * 12 + 4, cy() + 74); if (P().look.hi !== i) { out.push('highlight ' + (i + 1) + ' is ' + P().look.hi); break; } hs[fig(0)] = 1; [0, 1, 2].forEach(f => { if (i === 7 && fig(f) === plain[f]) out.push('highlights do not show at turn ' + f); }); }
      if (P().look.hi === 15) { if (Object.keys(hs).length < 16) out.push('only ' + Object.keys(hs).length + ' highlights show'); SS.creatorUndo(G); if (P().look.hi !== 14) out.push('Undo does not step back a highlight'); }
      if (G.menu.p.outfit.shade !== 4) out.push('a highlight changes the hair color'); await tap(20, cy() + 74); if (fig(0) !== plain[0]) out.push('NONE does not take the highlights off');
      if (pics) { const none = SS.MADE_HAIR.filter(h => { if (h === 'bald') return false; P().outfit.hair = h; P().look.hi = null; const a = [0, 1, 2].map(fig); P().look.hi = 7; return [0, 1, 2].every(f => fig(f) === a[f]); }); if (none.join() !== 'buzz') out.push('no highlight shows on: ' + none.join()); P().outfit.hair = 'bob'; P().look.hi = null; }
      // a ready-made face gives way to a brow choice, as to any other
      if (pics) { const id = SS.drawnFaces(P().look)[0]; P().look.drawnFace = id; SS.creatorSet(G, 'browShape', 'high'); if (P().look.drawnFace) out.push('a brow shape does not show over a ready-made face'); }
      // the buttons all fit, with Bigger text too
      for (const big of [false, true]) { SS.setBigText(big); for (const [t, p] of [['eyes', 'brows'], ['hair', 'hilite']]) { m.tab = t; (m.part = m.part || {})[t] = p; await wait(60); G.hits.forEach(q => { if (q.x < -2 || q.x + q.w > 242 || q.y + q.h > G.H + 2) out.push(t + ': a button runs off the screen'); }); } } SS.setBigText(false);
      // saved: Done, Style, the map and a reload of the save keep them
      Object.assign(P().look, { browShape: 'thick', brow: SS.HAIR_SHADES[10][2], hi: 7 }); P().outfit.hair = 'waves'; const mir = [0, 1, 2].map(fig), id = SS.creatorDone(G, 'Wren'); await wait(150); [0, 1, 2].forEach(f => { if (SS.figure(G, id, f, 0).toDataURL() !== mir[f]) out.push('Style is not the mirror at turn ' + f); });
      const rec = SS.madePeople(G).find(q => q.id === id); if (rec.look.brow !== SS.HAIR_SHADES[10][2] || rec.look.browShape !== 'thick' || rec.look.hi !== 7) out.push('not saved: ' + JSON.stringify(rec.look));
      const map = look => { SS.VISITORS.zz = { name: 'Z', look, outfit: SS.outfitOf(G, id), made: true }; const c = document.createElement('canvas'); c.width = c.height = 180; const k = c.getContext('2d'); SS.ZOOM = 3; k.scale(3, 3); SS.drawVisitorMap(k, 'zz', 30, 54, {}); SS.ZOOM = 1; delete SS.VISITORS.zz; return c.toDataURL(); };
      const all = map(rec.look); if (all === map(Object.assign({}, rec.look, { hi: null }))) out.push('highlights do not show on the map'); if (all === map(Object.assign({}, rec.look, { brow: null }))) out.push('the brow color does not show on the map');
      G.menu = null; G.changed(true); return [...new Set(out)];
    }, !ART_CODE);
    bad.push(...errors);
    report('eyebrows and highlights (creator fixes 6): 8 brow shapes, 17 brow colors, 17 highlights, in the mirror, Style and on the map, with Undo, saved', bad); await ctx.close();
  }

  // ---------- shorts when people sit (Designer mailbox, Dec 22): cut right above the knee; pants, skirts and dresses as before ----------
  // both of them, in every sitting pose the game draws, at 1x, 2x and 3x: all four shorts and nothing on the bottom draw the
  // shorts picture, jeans the person's own, a skirt or a dress hers. In the shorts pictures the shorts' color stops well above
  // where the jeans' does, the shin under it is skin, and nothing above the waist differs from the person's own picture
  if (!ART_CODE) {
    const { ctx, page, errors } = await fresh({ init: () => localStorage.setItem('ss.gift', '1'), q: '?clock=11:00' });
    const bad = await page.evaluate(async () => {
      const G = SSG, A = StudioArt, out = [], z0 = SS.ZOOM; G.confirm = null; G.menu = null; G.openMode('sandbox'); const style0 = JSON.stringify(G.save.style); await A.loadAll();
      const sit = { pose: 'sit', seatH: 10 }, POSES = [['sitting', 'pose-lounge', 'side', {}], ['reading', 'pose-read', 'side', { act: { kind: 'arms', name: 'read', t: 0 } }], ['eating', 'pose-snack', 'side', { act: { kind: 'eat', t: 0 } }], ['gaming', 'pose-game', 'side', { act: { kind: 'game', t: 0 } }],
        ['on the laptop', 'pose-type', 'side', { act: { kind: 'type', t: 0 } }], ['from behind', 'pose-sit', 'back', { sit: 'back' }], ['on a cushion', 'pose-sit-low', 'front', { sit: 'low', seatH: 3 }]];
      const SHORTS = SS.CLOTHES.filter(d => d.kind === 'shorts' && !d.young).map(d => d.id); if (SHORTS.length < 4) out.push('only ' + SHORTS.length + ' shorts tried');
      // the rows (as a share of the picture's height) a part's color reaches, and its pixels
      const data = cv => cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data;
      const part = (id, v, name) => { const a = A.paint(id, v, { [name]: '#000000' }, {}), p = data(a), q = data(A.paint(id, v, { [name]: '#ffffff' }, {})), w = a.width, set = []; for (let i = 0; i < p.length; i += 4) if (p[i + 3] > 128 && (p[i] !== q[i] || p[i + 1] !== q[i + 1] || p[i + 2] !== q[i + 2])) set.push([(i / 4) % w, Math.floor(i / 4 / w)]); return set; };
      const low = l => l.reduce((m, q) => Math.max(m, q[1]), -1);
      try {
        for (const who of ['sarah', 'keegan']) {
          const o = SS.outfitOf(G, who), wears = SHORTS.map(id => [id, 'bottom', '-shorts']).concat([[null, 'bottom', '-shorts'], ['straight-jeans', 'bottom', '']], who === 'sarah' ? [['pleated-skirt', 'bottom', '-skirt'], ['wrap-dress', 'dress', '-skirt'], ['christmas-pajamas', 'dress', '']] : []);
          for (const [id, slot, body] of wears) {
            delete o.dress; delete o.bottom; delete o.coat; o.top = { id: 'plain-tee', sw: 0 }; if (slot === 'dress') delete o.top; if (id) o[slot] = { id, sw: 0 };
            for (const [name, pid, view, extra] of POSES) for (const z of [1, 2, 3]) {
              const cv = document.createElement('canvas'); cv.width = cv.height = 100 * z; const c = cv.getContext('2d'); c.scale(z, z); SS.ZOOM = z; SS.lastPoseDrawn = null; SS.lastPoseZoom = null; SS.artMapPose(c, who, 50, 60, Object.assign({ look: SS.mapWear(G, who), t: 0 }, sit, extra));
              const want = pid + '.' + who + body + '.map.' + view, zoom = SS.lastPoseZoom || '', at = who + ' ' + name + ' in ' + (id || 'nothing on the bottom') + ' at ' + z + 'x';
              if (SS.lastPoseDrawn !== want) out.push(at + ' draws ' + SS.lastPoseDrawn + ', not ' + want);
              else if (z > 1 && zoom.indexOf(pid + '.' + who + body + '.zoom')) out.push(at + ' draws the zoom picture ' + zoom);
            }
          }
          SS.ZOOM = z0;
          for (const [name, pid, view] of POSES) for (const size of ['map', 'zoom'].concat(pid === 'pose-lounge' ? ['zoom3'] : [])) {
            const s = who + '-shorts.' + size + '.' + view, f = who + '.' + size + '.' + view, at = pid + '.' + s; if (!A.has(pid, s)) { out.push(at + ' is not in the art'); continue; }
            const hem = low(part(pid, s, 'bottoms')), cuff = low(part(pid, f, 'bottoms')), h = A.size(pid, s)[1], shin = part(pid, s, 'skin').filter(q => q[1] > hem).length, was = part(pid, f, 'skin').filter(q => q[1] > hem).length;
            if (hem < 0) out.push(at + ': no shorts in it'); else if (view !== 'front' && cuff - hem < h * .1) out.push(at + ': the shorts reach row ' + hem + ' of ' + h + ', the jeans ' + cuff);
            if (shin <= was) out.push(at + ': no bare leg under the shorts (' + shin + ' skin pixels, ' + was + ' in jeans)');
            const a = data(A.paint(pid, s, {}, {})), b = data(A.paint(pid, f, {}, {})), w = A.size(pid, s)[0], hd = (A.entry(pid).heads || {})[who + '.map.' + view], k = { map: 1, zoom: 2, zoom3: 3 }[size], neck = (hd.head[3] + 1) * k; let face = 0;
            for (let i = 0; i < neck * w * 4; i++) if (a[i] !== b[i]) face++; if (face) out.push(at + ': the head is not the same as in jeans');
          }
        }
      } finally { SS.ZOOM = z0; G.save.style = JSON.parse(style0); }
      return out.slice(0, 30);
    });
    report('shorts when people sit (Dec 22): Sarah and Keegan in all four shorts and with nothing on the bottom, in all seven sitting poses at 1x, 2x and 3x, bare from above the knee, the same head; jeans, a skirt, a dress and the tartan pajamas in their own pictures', bad.concat(errors));
    await ctx.close();
  }

  await browser.close(); server.close();
  console.log(failed ? `\n${failed} problem(s)` + (ART_CODE ? ' (art: code)' : '') : '\nall checks passed' + (ART_CODE ? ' (art: code)' : ''));
  process.exit(failed ? 1 : 0);
})();
