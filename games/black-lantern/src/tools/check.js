// Automatic playtest checks (the Bible's Process, Playtest checklist, the parts a script can do).
// Runs the bundled build (dist/index.html) at each target screen size and checks:
//   0. game text has no bare he or she next to an agent or Bond token (tools/pronoun-lint.js, spec 022)
//   1. it loads with no errors and no blank screen
//   2. every button (D-pad, A, B, L, R, Select, Start) is fully on screen and takes taps
//   3. 600 random button presses throw no errors
//   4. after a reload, whatever the game saved still loads with no errors
//   5. every test save in tools/test-saves/ (real saves from older builds) upgrades to the current
//      save version, keeps a backup when it was older, shows its roster, and its checkpoint continues into the case
//      with its saved lead (seat 1 for older saves), Select cycles the lead and Start → Party opens and closes;
//      damaged saves open to the title with no errors
//   6. the case board (spec 004): every test save has a season with Still Harvest (open for saves from before
//      version 4); a checkpoint, once finished, shows the board with Still Harvest stamped CLOSED and CLOSED n+1
//      (a checkpoint paused mid-debrief, spec 007, first reopens at its debrief step);
//      then New game (asking first when a case is closed) → Pick a team → Your team → START shows the board with
//      Still Harvest open, B goes back to Your team, and the roster is kept; every closed case has its board spot
//      (spec 024), and at every size no season piece covers a card's text or pin, the pile, the plaque or the note;
//      every season has its marks list, holding only marks from closed cases (spec 025)
//   7. the battle backs' contact sheet (spec 023; tools/battle-backs-sheet.js) is written to dist/contact-sheet-battle-backs.png:
//      every profession on both builds, every hair style, the lead with the lantern and Downed. Each drawing must be the
//      same size, not blank, a slim build exactly 8 px narrower at the waist, and the lantern must show only when not Downed
//   8. case marks (spec 025): no case reads a mark nobody in its season sets, and each regular case reads at least 2;
//      reality shifts (spec 026): every case's every mix of map states has a way to the next goal and back to its hub
//   9. save on close (bug sweep, Dec 2, 2026): hiding the page while walking saves where the lead stands; hiding it
//      mid-dialog or inside Party keeps the last checkpoint; an unreadable checkpoint is set aside in bl.broken; a save
//      that doesn't fit (storage full) says so and keeps the old checkpoint; an agent code pastes back into the roster
//      (spec 022 Part 1) and a bad one changes nothing
//  10. battle backdrops (bug sweep, Dec 3, 2026): a fight on any map of any case has a backdrop, the case's own or the
//      Shared Shelf's plain room
// Still needs a person: the changed part playing start to finish, text and typos, the fun check.
// Usage: node tools/build.js && node tools/check.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const SAVES = path.join(__dirname, 'test-saves');
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const SIZES = [[320, 480], [375, 550], [375, 667]];
const BUTTONS = ['[data-pad=up]', '[data-pad=down]', '[data-pad=left]', '[data-pad=right]', '#bA', '#bB', '#bL', '#bR', '#bSel', '#bStart'];
const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'z', 'x', 'q', 'w', 'Enter', 'Backspace'];

(async () => {
  const browser = await chromium.launch();
  let failed = 0;
  // 0. text: no bare he or she next to an agent or Bond token (spec 022, Text; tools/pronoun-lint.js)
  const lint = require('./pronoun-lint.js')();
  console.log(`${lint.length ? 'FAIL' : 'ok  '} pronoun lint`);
  lint.forEach(p => console.log('     - ' + p));
  failed += lint.length;
  for (const [w, h] of SIZES) {
    const errors = [];
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    // Google Fonts may be unreachable where the check runs; any other failed file is a problem
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) errors.push('failed to load: ' + r.url()); });
    page.on('dialog', d => d.dismiss());
    await page.goto(url);
    await page.waitForTimeout(800);
    const problems = [];
    const blank = await page.evaluate(() => (document.getElementById('screen')?.innerText || '').trim().length === 0 && !document.querySelector('.screen.gaming'));
    if (blank) problems.push('screen is blank after loading');
    for (const sel of BUTTONS) {
      const box = await page.locator(sel).boundingBox();
      if (!box) { problems.push(`${sel} is missing`); continue; }
      if (box.x < 0 || box.y < 0 || box.x + box.width > w + 0.5 || box.y + box.height > h + 0.5) problems.push(`${sel} is cut off`);
      else await page.locator(sel).tap();
    }
    let seed = w * 7919 + h;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 600; i++) { await page.keyboard.press(KEYS[Math.floor(rnd() * KEYS.length)]); if (i % 50 === 0) await page.waitForTimeout(30); }
    const saved = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('bl.')));
    await page.reload();
    await page.waitForTimeout(800);
    for (let i = 0; i < 40; i++) await page.keyboard.press(KEYS[i % KEYS.length]);
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-${w}x${h}.png`) });
    // the case board at this size (spec 004): New game → Pick a team → Your team → START, nothing cut off
    await page.evaluate(() => localStorage.clear()); await page.reload(); await page.waitForTimeout(600);
    await page.locator('#list .row', { hasText: 'New game' }).click(); await page.waitForTimeout(150);
    await page.locator('#list .row.two').first().click(); await page.waitForTimeout(150);
    await page.keyboard.press('Enter'); await page.waitForTimeout(400);
    if (!await page.evaluate(() => !!BLG._t.board())) problems.push('Your team → START did not open the case board');
    const fit = await page.evaluate(() => { const c = document.getElementById('gcv').getBoundingClientRect(), s = document.getElementById('screen').getBoundingClientRect();
      return { inside: c.top >= s.top - 0.5 && c.left >= s.left - 0.5 && c.bottom <= s.bottom + 0.5 && c.right <= s.right + 0.5, h: document.getElementById('gcv').height }; });
    if (!fit.inside) problems.push('the case board canvas is cut off');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-board-${w}x${h}.png`) });
    await page.keyboard.press('x'); await page.waitForTimeout(200);
    const all = [...problems, ...errors];
    console.log(`${all.length ? 'FAIL' : 'ok  '} ${w} x ${h}  (saves after mashing: ${saved.join(', ') || 'none'})`);
    all.forEach(p => console.log('     - ' + p));
    failed += all.length;
    await ctx.close();
  }
  failed += await checkMarks(browser);
  failed += await checkCloseSave(browser);
  failed += await checkBackdrops(browser);
  failed += await checkBoardSets(browser);
  failed += await checkSaves(browser);
  await browser.close();
  failed += await checkBattleBacks();
  console.log(failed ? `\n${failed} problem(s) found.` : '\nAll automatic checks passed.');
  process.exit(failed ? 1 : 0);
})();

// 8. case marks (spec 025): every season's cases read only marks some case in that season sets, each regular case reads
//    at least 2 from at least 2 others, and every mark is on the season's list (the Dev test season included); an
//    early scene's Log line stays until it settles; TIED TO fits with + n MORE; nobody stands in a doorway
async function checkMarks(browser) {
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  await page.goto(url); await page.waitForTimeout(400);
  const bad = await page.evaluate(() => seasonMarkProblems().concat(shiftProblems().map(p => 'never stranded: ' + p)));
  // Season 2 bug sweep (Dec 3, 2026): a line played early stays in the Log until it settles, however long the night
  // runs; and TIED TO lists at most three titles, then + n MORE, inside the width it's given (spec 027)
  bad.push(...await page.evaluate(() => { const out = [], fs0 = G.fs;
    G.fs = { log: [], shift: StudioShift.early(StudioShift.fresh(), 'sweep') };
    SHIFT_STAMP = { s: BLS.SHIFT.early, e: 'sweep' }; logLine('', 'early line'); SHIFT_STAMP = null;
    for (let i = 0; i < 45; i++) logLine('', 'line ' + i);
    const e = G.fs.log.find(l => l.e === 'sweep');
    if (!e) out.push('an early scene\'s Log line was trimmed before it settled');
    else { const fc = G.case; G.case = null; settleScene('sweep', 'NIGHT 2'); G.case = fc; for (let i = 0; i < 5; i++) logLine('', 'more ' + i);
      const l = G.fs.log.find(l => l.e === 'sweep'); if (!l || l.s !== 'NIGHT 2') out.push('a settled early line is gone from the Log, or still reads ??:??, just after it settles');
      for (let i = 0; i < 45; i++) logLine('', 'later ' + i); }
    if (G.fs.log.length > 31) out.push('the Log holds ' + G.fs.log.length + ' lines, more than 30 plus an unsettled early one');
    G.fs = fs0;
    const ids = CASES.filter(c => c.card && !/^test/.test(c.id)).slice(0, 6).map(c => c.id);
    for (const w of [60, 100, 160]) for (let n = 1; n <= ids.length; n++) { const t = tiedLine(ids.slice(0, n), w), shown = (t.match(/ · /g) || []).length + 1;
      if (pW(t, 12) > w) out.push(`TIED TO with ${n} cases is wider than ${w} px: ${t}`);
      if (n > 1 && !/MORE/.test(t) && shown < n) out.push(`TIED TO with ${n} cases leaves some out with no + n MORE: ${t}`);
      if (shown > 3 && !/MORE/.test(t)) out.push(`TIED TO lists more than three titles: ${t}`); }
    return out; }));
  // people in doorways (Season 2 bug sweep, Dec 3, 2026): nobody stands on a door or a landing tile, or fills every tile
  // beside one, on any map at phases 0 to 4, day or night. Landings: shift exits, plus each goMap(map, x, y) in a case file
  const landings = {}, cdir = path.join(__dirname, '..', 'cases');
  fs.readdirSync(cdir).filter(f => /\.js$/.test(f) && !/-art\.js$/.test(f)).forEach(f => {
    const id = f.replace(/\.js$/, ''); for (const m of fs.readFileSync(path.join(cdir, f), 'utf8').matchAll(/goMap\(\s*'([\w-]+)'\s*,\s*(\d+)\s*,\s*(\d+)/g)) (landings[id] = landings[id] || []).push([m[1], +m[2], +m[3]]); });
  bad.push(...(await page.evaluate(l => doorProblems(l), landings)).map(p => 'person in a doorway: ' + p));
  const shifting = await page.evaluate(() => CASES.filter(c => c.shifts).length);
  const seasons = await page.evaluate(() => Object.keys(SEASONS).filter(k => SEASONS[k].marks).length);
  console.log(`${bad.length ? 'FAIL' : 'ok  '} case marks (${seasons} season${seasons === 1 ? '' : 's'} with marks) and reality shifts (${shifting} case${shifting === 1 ? '' : 's'} walked in every map state)`);
  bad.forEach(p => console.log('     - ' + p));
  await page.close();
  return bad.length;
}

// 9. save on close (bible, Systems → Saving): the game saves when the page is hidden, but only at rest
async function checkCloseSave(browser) {
  const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true });
  const page = await ctx.newPage(), problems = [];
  page.on('pageerror', e => problems.push('page error: ' + e.message));
  const save = JSON.parse(fs.readFileSync(path.join(SAVES, '2026-11-23-manners-mid-chapter.json'), 'utf8'));
  await page.goto(url);
  await page.evaluate(keys => { localStorage.clear(); for (const [k, v] of Object.entries(keys)) localStorage.setItem(k, v); }, save.keys);
  await page.reload(); await page.waitForTimeout(500);
  await page.locator('#list .row', { hasText: 'Continue' }).first().click(); await page.waitForTimeout(500);
  await page.evaluate(() => BLG._t.skipBox()); await page.waitForTimeout(150);
  const hide = () => page.evaluate(() => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); });
  const spot = () => page.evaluate(() => { const g = JSON.parse(JSON.parse(localStorage.getItem('bl.game'))); return g.map + ' ' + g.x + ',' + g.y; });
  const before = await spot();
  for (const k of ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowRight']) { await page.keyboard.down(k); await page.waitForTimeout(350); await page.keyboard.up(k); await page.waitForTimeout(250); }
  const here = await page.evaluate(() => { const G = BLG._t.G(); return G.map + ' ' + G.x + ',' + G.y; });
  await hide();
  if (await spot() !== here) problems.push(`hiding the page while walking should save at ${here} (saved: ${await spot()}, before: ${before})`);
  // mid-dialog: the last checkpoint stands
  await page.evaluate(() => { BLG._t.run(async ({ say }) => { await say('', 'A line long enough to still be typing.'); }); }); await page.waitForTimeout(100);
  if (await page.evaluate(() => BLG._t.atRest())) problems.push('mid-dialog counts as at rest, so closing could save half-way');
  await page.evaluate(() => BLG._t.skipBox()); await page.waitForTimeout(200);
  await page.keyboard.press('Enter'); await page.waitForTimeout(200);
  if (!await page.evaluate(() => BLG._t.atRest())) problems.push('the map menu should count as at rest (like its Save row)');
  await page.keyboard.press('z'); await page.waitForTimeout(200);
  if (await page.evaluate(() => BLG._t.atRest())) problems.push('inside Party counts as at rest');
  // a full phone: the save fails, the old checkpoint stays, and a toast says so
  const full = await page.evaluate(() => { const was = localStorage.getItem('bl.game'); const set = Storage.prototype.setItem;
    Storage.prototype.setItem = function () { throw new DOMException('full', 'QuotaExceededError'); };
    let ok; try { ok = store.set('bl.game', 'x'); } finally { Storage.prototype.setItem = set; }
    return { ok, kept: localStorage.getItem('bl.game') === was, toast: document.getElementById('toast').textContent }; });
  if (full.ok !== false || !full.kept || !/STORAGE FULL/.test(full.toast)) problems.push('a save on a full phone should fail kindly with a STORAGE FULL toast: ' + JSON.stringify(full));
  // an unreadable checkpoint is set aside in bl.broken, and the game still opens to the title
  await page.evaluate(() => localStorage.setItem('bl.game', '{"half a save')); await page.reload(); await page.waitForTimeout(400);
  const br = await page.evaluate(() => ({ broken: localStorage.getItem('bl.broken'), game: localStorage.getItem('bl.game'), title: BL.S.step }));
  if (br.broken !== '{"half a save' || br.game !== null || br.title !== 'title') problems.push('an unreadable checkpoint should move to bl.broken: ' + JSON.stringify(br));
  // agent codes: Copy agent code's BL1: code pastes back as a new roster file; a bad code changes nothing
  const code = await page.evaluate(() => { const a = JSON.parse(localStorage.getItem('bl.roster'))[0]; localStorage.setItem('bl.roster', '[]'); return 'BL1:' + btoa(unescape(encodeURIComponent(JSON.stringify(a)))); });
  await page.reload(); await page.waitForTimeout(400);
  let answer = code; page.on('dialog', d => d.accept(answer));
  await page.locator('#list .row', { hasText: 'Roster' }).first().click(); await page.waitForTimeout(200);
  await page.locator('#list .row', { hasText: 'Paste agent code' }).click(); await page.waitForTimeout(200);
  const n1 = await page.evaluate(() => JSON.parse(localStorage.getItem('bl.roster')).length);
  answer = 'BL1:not a code'; await page.locator('#list .row', { hasText: 'Paste agent code' }).click(); await page.waitForTimeout(200);
  const n2 = await page.evaluate(() => JSON.parse(localStorage.getItem('bl.roster')).length);
  if (n1 !== 1 || n2 !== 1) problems.push(`pasting agent codes: a good code should file 1 agent and a bad one none (got ${n1}, then ${n2})`);
  console.log(`${problems.length ? 'FAIL' : 'ok  '} save on close, storage full, broken checkpoint, agent codes`);
  problems.forEach(p => console.log('     - ' + p));
  await ctx.close();
  return problems.length;
}

// Each season's board set (spec 024): its season pieces and keepsakes never cover what they mustn't, at every size, with
// every case on the board closed. Seasons with few built cases borrow the Dev test season's stand-ins for the check.
async function checkBoardSets(browser) {
  const bad = [];
  let sets = 0;
  for (const [w, h] of SIZES) {
    const page = await (await browser.newContext({ viewport: { width: w, height: h } })).newPage();
    const errors = []; page.on('pageerror', e => errors.push(e.message));
    await page.goto(url); await page.waitForTimeout(400);
    await page.evaluate(() => { Studio.channel = 'dev'; localStorage.setItem('bl.settings', JSON.stringify({ fast: false, testSeason: true })); BLG.newSeason(); });
    const ns = await page.evaluate(() => Object.keys(SEASONS).filter(k => k !== 'test' && SEASONS[k].board));
    sets = ns.length;
    for (const n of ns) for (const closed of [1, 3, 6]) {
      const r = await page.evaluate(([n, closed]) => {
        SEASONS.test.board = SEASONS[n].board; const s = freshSeason(1); store.set(seasonKey(), s);
        const L = loadSeason(), ids = L.slots.filter(Boolean).slice(0, closed);
        ids.forEach((id, i) => { L.cases[id] = Object.assign(L.cases[id] || {}, { state: 'closed', ending: 'clean', at: i + 1, spot: L.slots.indexOf(id) }); });
        L.closed = ids.length; store.set(seasonKey(), L); board({ from: 'title' }); CB.busy = 0;
        return keepClashes().bad;
      }, [n, closed]);
      await page.waitForTimeout(60);
      if (r.length) bad.push(`Season ${n} at ${w} x ${h} with ${closed} closed: a season piece covers ${r.join(', ')}`);
    }
    if (errors.length) bad.push(`at ${w} x ${h}: ${errors.join('; ')}`);
    await page.close();
  }
  console.log(`${bad.length ? 'FAIL' : 'ok  '} board sets (${sets} season${sets === 1 ? '' : 's'}, at every size, with 1, 3 and every case closed)`);
  bad.forEach(p => console.log('     - ' + p));
  return bad.length;
}

// Loads each test save into a fresh phone, then plays a little from it
// 10. battle backdrops (Combat, Basics, Backgrounds): every map of every case paints one, the case's or the Shelf's plain room
async function checkBackdrops(browser) {
  const ctx = await browser.newContext({ viewport: { width: 320, height: 440 } }), page = await ctx.newPage(), problems = [];
  page.on('pageerror', e => problems.push('page error: ' + e.message));
  await page.goto(url); await page.waitForTimeout(300);
  const r = await page.evaluate(() => { const out = [], keep = Bt; let n = 0;
    for (const c of CASES) { if (!c.maps) continue; G.case = c.id;
      for (const [id, m] of Object.entries(c.maps)) for (const light of ['day', 'night']) {
        Bt = { en: [], tall: 64, place: (m && m.bg) || id, light, sourF: {}, bd: null }; n++;
        try { if (!battleBackdrop(bLayout())) out.push(`${c.id}/${id} (${light}) has no battle backdrop`); } catch (e) { out.push(`${c.id}/${id}: ${e.message}`); } } }
    Bt = keep; return { out, n }; });
  problems.push(...r.out);
  console.log(`${problems.length ? 'FAIL' : 'ok  '} battle backdrops: ${r.n} map and light pairs`);
  problems.forEach(p => console.log('     - ' + p));
  await ctx.close();
  return problems.length;
}

async function checkSaves(browser) {
  const files = fs.readdirSync(SAVES).filter(f => f.endsWith('.json')).sort();
  const broken = { note: 'damaged saves', keys: { 'bl.roster': '{not json', 'bl.draft': '[1,2', 'bl.game': '"{\\"map\\":\\"nowhere\\"}"', 'bl.sound': 'true' } };
  const cases = files.map(f => [f, JSON.parse(fs.readFileSync(path.join(SAVES, f), 'utf8'))]).concat([['damaged saves', broken]]);
  const want = +fs.readFileSync(path.join(__dirname, '..', 'creator.js'), 'utf8').match(/const SAVE_V=(\d+)/)[1];
  let failed = 0;
  for (const [name, save] of cases) {
    const errors = [], problems = [];
    const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    page.on('dialog', d => d.dismiss());
    await page.goto(url);
    await page.evaluate(keys => { localStorage.clear(); for (const [k, v] of Object.entries(keys)) localStorage.setItem(k, v); }, save.keys);
    await page.reload();
    await page.waitForTimeout(600);
    const st = await page.evaluate(() => ({ v: localStorage.getItem('bl.version'), backup: !!localStorage.getItem('bl.backup'), roster: JSON.parse(localStorage.getItem('bl.roster') || '[]').length, rows: [...document.querySelectorAll('#list .row')].map(r => r.innerText.replace(/\s+/g, ' ')) }));
    if (+st.v !== want) problems.push(`save version is ${st.v}, should be ${want}`);
    // the seasonal board (spec 024, step 6): every closed case knows its board spot, and at every size no season piece
    // covers a card's text or pin, the pile, the plaque or the note (keepsakes sit behind the cards)
    const spotless = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('bl.season') || 'null'); return s && s.cases ? Object.entries(s.cases).filter(([, e]) => e && e.state === 'closed' && e.spot === undefined).map(([id]) => id) : []; });
    if (spotless.length) problems.push('closed cases with no board spot after upgrading: ' + spotless.join(', '));
    // case marks (spec 025): every upgraded season has its marks list, and only closed cases have left marks in it
    const mk = await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('bl.season') || 'null'); if (!s) return null; return { list: Array.isArray(s.marks), open: (s.marks || []).filter(m => !(s.cases[m.by] && s.cases[m.by].state === 'closed')).map(m => m.id) }; });
    if (mk && !mk.list) problems.push('the season has no marks list after upgrading');
    if (mk && mk.open.length) problems.push('marks left by cases that are not closed: ' + mk.open.join(', '));
    // reality shifts (spec 026): a checkpoint with field state keeps its shifts
    const sh = await page.evaluate(() => { try { const g = JSON.parse(JSON.parse(localStorage.getItem('bl.game') || 'null')); return g && g.fs ? !!(g.fs.shift && typeof g.fs.shift === 'object') : null; } catch (e) { return null; } });
    if (sh === false) problems.push('the checkpoint has no shift record after upgrading');
    if (name !== 'damaged saves') for (const [w, h] of SIZES) {
      await page.setViewportSize({ width: w, height: h }); await page.waitForTimeout(150);
      const k = await page.evaluate(() => keepClashes());
      if (k.bad.length) problems.push(`at ${w} x ${h} a season piece covers something on the board: ${k.bad.join(', ')}`);
    }
    await page.setViewportSize({ width: 375, height: 667 }); await page.waitForTimeout(150);
    const from = +(save.keys['bl.version'] || 0);  // a save already at the current version has nothing to back up
    if (from < want && !st.backup) problems.push('no bl.backup of the old saves');
    let n = 0; try { n = JSON.parse(save.keys['bl.roster'] || '[]').length; } catch (e) {}
    if (st.roster !== n) problems.push(`roster has ${st.roster} agents, the save had ${n}`);
    if (!st.rows.some(r => r.includes(`Roster ${n} on file`))) problems.push(`title doesn't show "${n} on file"`);
    let hasGame = false; try { hasGame = name !== 'damaged saves' && !!JSON.parse(save.keys['bl.game'] || 'null'); } catch (e) {}
    const cont = st.rows.some(r => r.includes('Continue Chapter One'));
    if (hasGame !== cont) problems.push(hasGame ? 'no Continue Chapter One for its checkpoint' : 'Continue Chapter One shows with no good checkpoint');
    if (hasGame && cont) {
      await page.locator('#list .row', { hasText: 'Continue Chapter One' }).click();
      await page.waitForTimeout(500);
      const inCase = await page.evaluate(() => !!(window.BLG && BLG.active && document.querySelector('.screen.gaming')));
      if (!inCase) problems.push('Continue Chapter One did not open the case');
      if (await page.evaluate(() => !!BLG._t.board())) problems.push('Continue went to the case board instead of straight into the case');
      // who leads (spec 002): a saved lead comes back; saves from before version 3 lead with seat 1
      let want = 0; try { const g = JSON.parse(JSON.parse(save.keys['bl.game'])); if (Number.isInteger(g.lead)) want = g.lead; } catch (e) {}
      const lead = await page.evaluate(() => BLG._t.lead());
      if (lead !== want) problems.push(`seat ${lead + 1} leads, the save had seat ${want + 1}`);
      // the Last time box (spec 006 A5) opens first: it must name the map and the Case file's Next goal, then close.
      // A Still Harvest checkpoint from before save version 7 (spec 006 part C rewrote the case) restarts the case from
      // its briefing with the same team instead, and says so in its first box; the in-case checks below then don't apply.
      const last = await page.evaluate(() => BLG._t.box());
      const rewrote = from < 7;
      // a checkpoint paused mid-debrief (spec 007) opens back in Big Hat's back room at the step it reached
      let paused = null; try { paused = JSON.parse(JSON.parse(save.keys['bl.game'])).db; } catch (e) {}
      if (paused) {
        const at = await page.evaluate(() => ({ step: BLG._t.G().db && BLG._t.G().db.step, mode: BLG._t.G().mode }));
        if (at.step !== paused.step || at.mode !== 'scene') problems.push(`a mid-debrief checkpoint should reopen at debrief step ${paused.step}, got ${JSON.stringify(at)}`);
      }
      if (rewrote && !/rewritten/.test(last)) problems.push('an old Still Harvest checkpoint should restart from the briefing with the rewritten line');
      if (!rewrote && !paused && (!/LAST TIME/.test(last) || !/NEXT/.test(last))) problems.push('no Last time box with the Next goal after Continue');
      await page.evaluate(() => BLG._t.skipBox()); await page.waitForTimeout(150);
      if (!rewrote && !paused) {
      // Select on the map moves the lead to the next seat, and Start → Party opens and closes
      await page.keyboard.press('Backspace'); await page.waitForTimeout(100);
      const n = await page.evaluate(() => BLG._t.party().length), after = await page.evaluate(() => BLG._t.lead());
      if (n > 1 && after !== (want + 1) % n) problems.push(`Select on the map: seat ${after + 1} leads, should be seat ${(want + 1) % n + 1}`);
      await page.keyboard.press('Enter'); await page.waitForTimeout(150); await page.keyboard.press('z'); await page.waitForTimeout(150);
      if (!await page.evaluate(() => typeof PM !== 'undefined' && !!PM)) problems.push('Start → Party did not open the party screen');
      for (const k of ['ArrowDown', 'z', 'ArrowDown', 'z', 'w', 'w', 'ArrowDown', 'Backspace', 'x', 'x', 'x']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
      if (await page.evaluate(() => typeof PM !== 'undefined' && !!PM)) problems.push('B did not close the party screen');
      for (const k of ['x', 'x']) { await page.keyboard.press(k); await page.waitForTimeout(80); }
      for (const k of ['ArrowUp', 'ArrowLeft', 'z', 'x', 'ArrowDown', 'z', 'x']) { await page.keyboard.down(k); await page.waitForTimeout(150); await page.keyboard.up(k); }
      }
      await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-save-${name.replace(/\.json$/, '')}.png`) });
    }
    problems.push(...await checkBoard(page, name, save, hasGame && cont, from));
    const all = [...problems, ...errors];
    console.log(`${all.length ? 'FAIL' : 'ok  '} test save: ${name}`);
    all.forEach(p => console.log('     - ' + p));
    failed += all.length;
    await ctx.close();
  }
  return failed;
}

// The case board and the season save (spec 004), from wherever the test save left the game
async function checkBoard(page, name, save, inCase, from) {
  const problems = [], tag = name.replace(/\.json$/, '');
  const season = () => page.evaluate(() => JSON.parse(localStorage.getItem('bl.season') || 'null'));
  const board = () => page.evaluate(() => !!BLG._t.board());
  const pause = ms => page.waitForTimeout(ms);
  let s = await season(), before = 0;
  if (name !== 'damaged saves' || s) {
    // saves from the Dev build's test season (spec 009) hold only its stand-in cases, and a Season 2 save (Still Life's,
    // Dec 2, 2026) holds Season 2's cases; every other save has Still Harvest
    const test = !!(s && s.cases && Object.keys(s.cases).some(k => /^test-/.test(k))), later = !!(s && (s.season | 0) > 1);
    if (!s || !s.cases || (!s.cases['still-harvest'] && !test && !later)) return ['no season save with Still Harvest after upgrading'];
    if (test && (!Array.isArray(s.agency) || !Array.isArray(s.past) || !Array.isArray(s.carried) || typeof s.ended !== 'boolean')) problems.push('a season save is missing agency, past, carried or ended');
    if (from < 4 && (s.cases['still-harvest'].state !== 'open' || s.closed !== 0)) problems.push('an upgraded old save should have Still Harvest open and CLOSED 0');
    before = s.closed;
  }
  const roster = await page.evaluate(() => JSON.parse(localStorage.getItem('bl.roster') || '[]').length);
  if (inCase) {
    // finish the case (the debrief's last step, spec 007): straight to the board with the card stamped CLOSED, then B to the title
    await page.evaluate(() => BLG._t.finish()); await pause(700);
    s = await season();
    if (!await board()) problems.push('finishing a case did not open the case board');
    // the case the checkpoint is in (Still Harvest, or a later case's test save such as Good Manners')
    let cid = 'still-harvest'; try { cid = JSON.parse(JSON.parse(save.keys['bl.game'])).case || cid; } catch (e) {}
    // an agency case (spec 009, step 3) closes without raising CLOSED
    const want = s && (s.agency || []).some(a => a.id === cid) ? before : before + 1;
    if (!s || !s.cases[cid] || s.cases[cid].state !== 'closed' || s.closed !== want) problems.push(`after a finish ${cid} should be closed with CLOSED ${want}`);
    if (s && s.cases[cid] && s.cases[cid].spot === undefined) problems.push(`after a finish ${cid} has no board spot for its keepsake`);
    const k = await page.evaluate(() => keepClashes());
    if (k.bad.length) problems.push('after a finish a season piece covers something on the board: ' + k.bad.join(', '));
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-board-closed-${tag}.png`) });
    await page.keyboard.press('x'); await pause(300);
    if (await board() || await page.evaluate(() => BL.S.step) !== 'title') problems.push('B on the board after a finish did not go to the title');
  } else {
    await page.evaluate(() => { if (window.BLG && BLG.active) BLG.input('b'); }); await pause(200);
  }
  // New game: asks first when the season has a closed case, then starts Season 1 over and keeps the roster
  const sv = (await season()) || {}, closed = Math.max(sv.closed || 0, Object.values(sv.cases || {}).filter(e => e && e.state === 'closed').length);  // a closed agency case counts as progress too
  await page.locator('#list .row', { hasText: 'New game' }).click(); await pause(200);
  const step = await page.evaluate(() => BL.S.step);
  if ((closed > 0 || (((await season()) || {}).season | 0) > 1) && step !== 'confirm') problems.push('New game with a closed case (or past Season 1) did not ask first');
  if (closed === 0 && (((await season()) || {}).season | 0) <= 1 && step !== 'pick') problems.push('New game with nothing closed should go straight to Pick a team');
  if (step === 'confirm') { await page.locator('#list .row', { hasText: 'Yes' }).click(); await pause(200); }
  await page.locator('#list .row.two').first().click(); await pause(200);
  await page.keyboard.press('Enter'); await pause(400);
  s = await season();
  if (!await board()) problems.push('Your team → START did not open the case board');
  if (!s || !s.cases['still-harvest'] || s.cases['still-harvest'].state !== 'open' || s.closed !== 0) problems.push('after New game the board should show Still Harvest open and CLOSED 0: ' + JSON.stringify(s).slice(0, 200));
  await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-board-open-${tag}.png`) });
  await page.keyboard.press('x'); await pause(300);
  const back = await page.evaluate(() => ({ step: BL.S.step, team: !!BL.S.team, active: BLG.active }));
  if (back.active || back.step !== 'team' || !back.team) problems.push('B on the board did not go back to Your team with the team kept');
  const after = await page.evaluate(() => JSON.parse(localStorage.getItem('bl.roster') || '[]').length);
  if (after < roster) problems.push(`the roster lost agents (${roster} → ${after})`);
  return problems;
}

// 7. the battle backs' contact sheet (spec 023, Part 7; studio-bible/art-style.md, Contact sheet every build)
async function checkBattleBacks() {
  const sheet = require('../../../../engine/tools/contact-sheet.js'), draw = require('./battle-backs-sheet.js');
  const out = path.join(__dirname, '..', 'dist', 'contact-sheet-battle-backs.png'), problems = [];
  const res = await sheet({ page: path.join(__dirname, '..', 'dist', 'index.html'), draw, out }).catch(e => ({ errors: [e.message] }));
  problems.push(...(res.errors || []));
  const info = res.info || [];
  if (info.length < 18 * 2 + 7 * 2 + 6) problems.push(`the sheet drew ${info.length} battle backs, expected ${18 * 2 + 7 * 2 + 6}`);
  const size = info[0] ? info[0].w + ' x ' + info[0].h : '';
  info.forEach(b => {
    if (b.w + ' x ' + b.h !== size) problems.push(`${b.label} is ${b.w} x ${b.h}, the others ${size}`);
    if (b.pixels < 800) problems.push(`${b.label} is blank or nearly (${b.pixels} pixels)`);
  });
  const broad = info.filter(b => !b.slim && !b.lantern && !b.downed), slim = info.filter(b => b.slim && !b.lantern && !b.downed);
  broad.slice(0, 18).forEach((b, i) => { const s = slim[i]; if (!s || b.waist - s.waist !== 8) problems.push(`${b.label}: slim should be 8 px narrower at the waist (${b.waist} vs ${s && s.waist})`); });
  const lead = info.find(b => b.label === 'lead'), dlead = info.find(b => b.label === 'downed lead');
  if (lead && dlead && dlead.pixels >= lead.pixels) problems.push('a Downed lead should drop the lantern');
  console.log(`${problems.length ? 'FAIL' : 'ok  '} battle backs contact sheet: ${info.length} drawings at ${size} (dist/contact-sheet-battle-backs.png)`);
  problems.forEach(p => console.log('     - ' + p));
  return problems.length;
}
