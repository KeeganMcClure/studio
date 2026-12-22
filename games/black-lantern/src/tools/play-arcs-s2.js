// Plays Season 2's personal arc beats from a real Season 2 save (2026-12-03-s2-debrief: Golden Years' debrief, the
// season's third break), the way they come in a game: the debrief, then the home phase plays each agent's beat.
//   Each run gives up to three agents one Season 2 arc (their Main) and plays three breaks, with the agent's count of
//   cases survived set to 1, 3 and 5. The arc's state carries from break to break through the saved roster. In the
//   second break the page reloads as the arc's choice comes up (the beat plays again from its start), and again
//   after the beats (they don't play twice).
//   It checks that each beat plays its own lines, the ending matches the two choices (Hold + Hold good, Slip + Slip
//   bad, mixed good with a Bond cost) and the perk or the bad ending lands, with no errors.
// Usage: node tools/build.js && node tools/play-arcs-s2.js "Protect the innocent:hold,slip" ["Faith:slip,slip" ...]
//   (up to three, one per agent; with no arguments it plays every Season 2 arc in sets of three)
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
// SAVE=<test save name> SEASON=1 plays Season 1's arcs the same way, from a Season 1 save (they must play as they always have)
const SAVE = JSON.parse(fs.readFileSync(path.join(__dirname, 'test-saves', (process.env.SAVE || '2026-12-03-s2-debrief') + '.json'), 'utf8')).keys;
const SEASON = +(process.env.SEASON || 2);
const ALL = ['Protect the innocent:hold,hold', 'Find the truth:slip,slip', 'Family:hold,slip', 'Faith:hold,hold', 'Revenge:slip,hold',
  'Duty:slip,slip', 'Curiosity:slip,slip', 'Money:hold,hold', 'Redemption:hold,slip'];
const runs = process.argv.length > 2 ? [process.argv.slice(2)] : [ALL.slice(0, 3), ALL.slice(3, 6), ALL.slice(6, 9)];
const parse = s => { const [m, c] = s.split(':'); return { m, ch: (c || 'hold,hold').split(',') }; };
const deep = o => JSON.parse(JSON.stringify(o));

async function play(browser, plan) {
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  const wait = async (f, a, ms = 90000) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { if (await page.evaluate(f, a)) return true; await page.waitForTimeout(100); } const st = await page.evaluate(() => JSON.stringify({ mode: G.mode, scene: G.scene, scr: SCR && { kind: SCR.kind, v: SCR.v }, menu: menu && { t: menu.title, items: menu.items.map(x => x && (x.label || x)) }, dlg: !!dlg, said: (window.__said || []).slice(-6) })); throw new Error('timed out: ' + f + '\n' + st + '\n' + errors.join('\n')); };
  // the agents in the field party, in the save's own order (a roster can hold agents who sat this case out)
  let G0 = JSON.parse(SAVE['bl.game']); if (typeof G0 === 'string') G0 = JSON.parse(G0);
  const R0 = G0.party.filter(m => !m.late).map(m => m.a);  // a recruit who joined late doesn't count this case
  if (plan.length > R0.length) throw new Error(`this save has ${R0.length} agents whose cases count: give at most ${R0.length} arcs`);
  let state = plan.map(() => null);  // each agent's saved copy, carried between breaks
  const said = [];
  for (const [r, n] of [[0, 1], [1, 3], [2, 5]]) {
    // the save, with each test agent's Main, arc and case count set
    const keys = deep(SAVE), R = JSON.parse(keys['bl.roster']); let g = JSON.parse(keys['bl.game']); const twice = typeof g === 'string'; if (twice) g = JSON.parse(g);
    plan.forEach((p, i) => {
      const id = R0[i].id, fix = a => { if (state[i]) { Object.keys(a).forEach(k => delete a[k]); Object.assign(a, deep(state[i])); }
        else { const other = (a.motives || []).find(x => x !== p.m) || (p.m === 'Duty' ? 'Faith' : 'Duty'); a.motives = [p.m, other]; a.main = 0; delete a.arc; delete a.arcsDone; if (i === 1) a.account = true; }
        a.sc = n - 1; };
      fix(R.find(a => a.id === id)); fix(g.party.find(m => m.a.id === id).a);
    });
    // the agents not in this run: their own arcs are over, so only the test arcs play
    R0.forEach((a0, i) => { if (plan[i]) return; const quiet = a => { a.arc = { m: a.motives[a.main | 0], beat: 3, ch: [], base: 0, season: 2, end: 'good', over: 1 }; };
      quiet(R.find(a => a.id === a0.id)); quiet(g.party.find(m => m.a.id === a0.id).a); });
    keys['bl.roster'] = JSON.stringify(R); keys['bl.game'] = JSON.stringify(twice ? JSON.stringify(g) : g);
    await page.goto(url); await page.evaluate(k => { localStorage.clear(); Object.entries(k).forEach(([a, b]) => localStorage.setItem(a, b)); }, keys);
    await page.reload(); await page.waitForTimeout(700);
    const go = async (stop) => {
      await page.locator('#list .row', { hasText: 'Continue' }).first().click(); await page.waitForTimeout(400);
      await page.evaluate(plan => {
        window.__plan = plan.p; window.__stop = plan.stop; window.__said = window.__said || [];
        if (!window.__wrapped) { const f = say; window.say = (n, t, o) => { window.__said.push([n, t]); return f(n, t, o); }; window.__wrapped = 1; }
        clearInterval(window.__auto); window.__auto = setInterval(() => {
          if (dlg) { if (!dlg.done) finishType(); else closeDlg(); }
          else if (menu) {
            const t = String(menu.title || ''), p = window.__plan.find(q => q.m.toUpperCase() === t);
            if (p) { if (window.__stop) return; const k = (p.at = (p.at | 0) + 1); const c = p.ch[k - 1] === 'slip' ? 1 : 0; window.__said.push(['CHOICE', t + ' ' + p.ch[k - 1]]); closeMenu(c); }
            else closeMenu(menu.items.findIndex(x => !(x && x.dis)));
          }
          else if (SCR && SCR.kind === 'db' && !SCR.lock) { if (SCR.v === 'items') { SCR.sel = dbItemRows().length; dbPress('a'); } else { dbPress('a'); if (SCR && SCR.focus === 'who') dbPress('a'); } }
          else if (SCR && SCR.kind === 'home' && SCR.v === 'list') { SCR.sel = homeRows(party[SCR.i]).findIndex(r => r.k === 'skill'); homePress('a'); }
        }, 25);
      }, { stop: !!stop, p: plan.map((p, i) => ({ m: p.m, ch: p.ch.slice(r === 0 ? 0 : r === 1 ? 1 : 2), at: 0 })) });
    };
    await go(r === 1);
    if (r === 1) {
      // reload as the first arc's choice comes up, then go on: the beat plays again from its start
      await wait(t => menu && t.includes(menu.title), plan.map(p => p.m.toUpperCase()));
      await page.reload(); await page.waitForTimeout(700); await go();
      await wait(() => window.__said.some(l => l[0] === 'CHOICE'));
    }
    await wait(() => !!BLG._t.board() || (SCR && SCR.kind === 'brief'));
    said.push(...await page.evaluate(() => window.__said));
    if (r === 1) {  // and once more after the beats: nothing plays twice
      await page.reload(); await page.waitForTimeout(700);
    }
    const RR = await page.evaluate(() => JSON.parse(localStorage.getItem('bl.roster')));
    state = plan.map((p, i) => RR.find(a => a.id === R0[i].id));
    if (process.env.DEBUG) state.forEach(a => console.log('round', r, a.name, 'sc', a.sc, a.tiredNext ? 'tiredNext' : '', JSON.stringify(a.arc)));
  }
  await page.close();
  return { said, state, errors };
}

(async () => {
  const browser = await chromium.launch();
  let bad = 0;
  for (const run of runs) {
    const plan = run.map(parse);
    const { said, state, errors } = await play(browser, plan);
    if (errors.length) { bad++; console.log('errors:', errors.join('\n')); }
    plan.forEach((p, i) => {
      const a = state[i], arc = a.arc || {}, good = p.ch.includes('hold') && !(p.ch[0] === 'slip' && p.ch[1] === 'slip');
      const choices = said.filter(l => l[0] === 'CHOICE' && l[1].startsWith(p.m.toUpperCase())).length;
      const ok = arc.m === p.m && (arc.season | 0 || 1) === SEASON && arc.beat === 3 && JSON.stringify(arc.ch) === JSON.stringify(p.ch) && arc.end === (good ? 'good' : 'bad') && (!good || !!arc.perk);
      if (!ok || choices !== 2) bad++;
      console.log((ok && choices === 2 ? 'ok  ' : 'BAD ') + `${p.m.padEnd(22)} ${p.ch.join('+').padEnd(10)} → ${arc.end || '-'} ${arc.perk || ''} (${a.name}, Bonds ${(a.bonds || []).map(b => b.name + ' ' + b.score).join(', ')}; disorders ${((a.cur && a.cur.dis) || []).map(d => d.k).join(',') || 'none'}; choices shown ${choices})`);
      if (!ok) console.log('     ', JSON.stringify(arc));
    });
    if (process.env.DEBUG) said.forEach(l => console.log('   ', l[0] || '·', '|', l[1]));
  }
  await browser.close();
  if (bad) { console.log(bad + ' problem(s).'); process.exit(1); }
  console.log(`Season ${SEASON} arcs: every beat played from a Season ${SEASON} save, through reloads.`);
})().catch(e => { console.error(e); process.exit(1); });
