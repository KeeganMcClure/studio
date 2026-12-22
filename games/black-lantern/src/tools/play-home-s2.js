// Plays Season 2's home touches in a real break (Season 2 additions to the home scenes, Dec 22, 2026), from a Season 2
// save at Golden Years' debrief (2026-12-03-s2-debrief), through the home phase:
//   agent 1 (below 40 SAN) picks Fulfill Responsibilities with a Close Bond, agent 2 (an account) picks Back to Nature,
//   agent 3 (the one who walked out on the water in LANTERN 05) picks Improve Skill. The page reloads during the second
//   agent's scene. It checks: the season's touch plays once, before the first result card, from the right tier; the
//   Bond's first line garbles once (and its Log line keeps the agent's name); the account's box and the walker's box
//   play once each, after their scene's first box; Close pools have 9 scenes and Back to Nature 12; no errors.
//   A second run sets the break to the finale's: every agent's first scene gets the finale's line.
// Usage: node tools/build.js && node tools/play-home-s2.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const SAVE = JSON.parse(fs.readFileSync(path.join(__dirname, 'test-saves', '2026-12-03-s2-debrief.json'), 'utf8')).keys;

async function run(browser, finale) {
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  const wait = async (f, a, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f, a)) return true; await page.waitForTimeout(100); } throw new Error('timed out: ' + f + '\n' + errors.join('\n')); };
  const keys = JSON.parse(JSON.stringify(SAVE)); let g = JSON.parse(keys['bl.game']); const twice = typeof g === 'string'; if (twice) g = JSON.parse(g);
  const s = JSON.parse(keys['bl.season']), R = JSON.parse(keys['bl.roster']);
  const [P1, P2, P3] = g.party; const ids = g.party.map(m => m.a.id);
  // everyone's arc is over, so only the touches play; agent 1 low on SAN, agent 2 an account, agent 3 the walker
  const fix = a => { a.arc = { m: a.motives[a.main | 0], beat: 3, ch: [], base: 0, season: 2, end: 'good', over: 1 }; if (a.id === ids[1]) a.account = true;
    (a.bonds || []).forEach(b => { b.score = a.stats.CHA; }); };
  g.party.forEach(m => fix(m.a)); R.forEach(fix); P1.san = 30;
  s.cases['lantern-05'] = Object.assign({}, s.cases['lantern-05'] || {}, { state: 'closed', ending: 'costly', facts: { arc: { lake: 'walked', walker: ids[2] } } });
  if (finale) { g.case = 'lantern-06'; g.db.label = 'costly'; }
  keys['bl.game'] = JSON.stringify(twice ? JSON.stringify(g) : g); keys['bl.season'] = JSON.stringify(s); keys['bl.roster'] = JSON.stringify(R);
  await page.goto(url); await page.evaluate(k => { localStorage.clear(); Object.entries(k).forEach(([a, b]) => localStorage.setItem(a, b)); }, keys);
  await page.reload(); await page.waitForTimeout(700);
  const go = async () => {
    await page.locator('#list .row', { hasText: 'Continue' }).first().click(); await page.waitForTimeout(400);
    await page.evaluate(() => {
      window.__said = JSON.parse(localStorage.getItem('test.said') || '[]'); window.__pools = JSON.parse(localStorage.getItem('test.pools') || '[]');
      const keep = () => { localStorage.setItem('test.said', JSON.stringify(window.__said)); localStorage.setItem('test.pools', JSON.stringify(window.__pools)); };
      const f = say; window.say = (n, t, o) => { window.__said.push([n, t, o && o.from ? 'from:' + o.from : '', HS.card ? 'card' : '']); keep(); return f(n, t, o); };
      const pp = poolPick; window.poolPick = (p, o, l) => { const r = pp(p, o, l); window.__pools.push([p, [].concat(l).length]); keep(); return r; };
      const K = ['fr', 'nature', 'skill'];
      clearInterval(window.__auto); window.__auto = setInterval(() => {
        if (window.__hold) return;
        if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
        else if (menu) closeMenu(menu.items.findIndex(x => !(x && x.dis)));
        else if (SCR && SCR.kind === 'db' && !SCR.lock) { if (SCR.v === 'items') { SCR.sel = dbItemRows().length; dbPress('a'); } else { dbPress('a'); if (SCR && SCR.focus === 'who') dbPress('a'); } }
        else if (SCR && SCR.kind === 'home' && SCR.v === 'list') { SCR.sel = homeRows(party[SCR.i]).findIndex(r => r.k === K[SCR.i]); homePress('a'); }
        else if (SCR && SCR.kind === 'home' && SCR.v === 'bond') homePress('a');
      }, 25);
    });
  };
  await go();
  // reload during the second agent's scene (after its first box)
  await wait(() => G.db && G.db.home && G.db.home.i === 1 && window.__said.filter(l => !l[3]).length > 0 && G.mode === 'scene' && !!dlg && G.db.home.tch && G.db.home.tch['x' + agentKey(party[1].a)]);
  await page.reload(); await page.waitForTimeout(700); await go();
  await wait(() => !!BLG._t.board() || (SCR && SCR.kind === 'brief'));
  const said = await page.evaluate(() => window.__said), pools = await page.evaluate(() => window.__pools);
  const names = await page.evaluate(() => party.map(m => m.name));
  const T = await page.evaluate(() => Object.assign({ names: HT.s2names, acct: HT.s2acct, walked: HT.s2walked }, HT.s2touch));  // the lines, from the game itself
  await page.close();
  return { said, pools, names, errors, T };
}

(async () => {
  const browser = await chromium.launch();
  let bad = 0; const check = (ok, what) => { if (!ok) bad++; console.log((ok ? 'ok   ' : 'BAD  ') + what); };
  const A = await run(browser, false);
  const T = A.T;
  const has = (list, l) => list.some(x => [].concat(x).includes(l)), entry = (list, l) => list.findIndex(x => [].concat(x).includes(l));
  const entries = (list, said) => new Set(said.filter(l => has(list, l[1])).map(l => entry(list, l[1]))).size;
  const touches = A.said.filter(l => has(T.middle, l[1])), wrong = A.said.filter(l => has(T.early, l[1]) || has(T.late, l[1]));
  check(touches.length >= 1 && !wrong.length && entries(T.middle, A.said) === 1, 'the season\'s touch plays once, from the middle tier (' + touches.length + ' box)');
  const firstCard = A.said.findIndex(l => l[3] === 'card'), firstTouch = A.said.findIndex(l => has(T.middle, l[1]));
  check(firstTouch >= 0 && firstTouch < firstCard, 'the touch comes before the first result card');
  const garb = A.said.filter(l => l[2].startsWith('from:'));
  check(garb.length === 1 && garb[0][1].startsWith(A.names[0] + '. ') && !T.names.some(n => garb[0][1].includes(n)), 'one Bond line garbles; its Log line keeps ' + A.names[0] + '\'s name');
  const acct = A.said.filter(l => has(T.acct, l[1])), walk = A.said.filter(l => has(T.walked, l[1]));
  check(acct.length >= 1 && entries(T.acct, A.said) === 1, 'the account\'s box plays once, after the first box, through a reload (' + acct.length + ' lines)');
  check(walk.length >= 1 && entries(T.walked, A.said) === 1, 'the walker\'s box plays, in place of the account\'s (' + walk.length + ' box)');
  const close = A.pools.filter(p => /^fr\.\w+\.close$/.test(p[0])), nat = A.pools.filter(p => p[0] === 'nature');
  check(close.length && close.every(p => p[1] === 9), 'Close pools hold 9 scenes in Season 2');
  check(nat.length && nat.every(p => p[1] === 12), 'Back to Nature holds 12 scenes in Season 2');
  if (A.errors.length) { bad++; console.log(A.errors.join('\n')); }
  const B = await run(browser, true);
  const fin = B.said.filter(l => l[1] === T.finale.costly);
  check(fin.length >= 3 && !B.said.some(l => has(T.middle, l[1]) || has(T.late, l[1]) || has(T.early, l[1])), 'at the finale\'s break every agent\'s first scene gets the finale\'s line (' + fin.length + ')');
  if (B.errors.length) { bad++; console.log(B.errors.join('\n')); }
  if (process.env.DEBUG) A.said.forEach(l => console.log('   ', l[0] || '·', '|', l[1], l[2], l[3]));
  await browser.close();
  if (bad) { console.log(bad + ' problem(s).'); process.exit(1); }
  console.log('Season 2 home touches: all play as they should.');
})().catch(e => { console.error(e); process.exit(1); });
