// Checks Season 2's nine arc perks and the arc rules around them in the real build (Season 2 personal arcs, Dec 22,
// 2026). It opens a Season 2 save mid-case, then calls the game's own code with time sped up and the menus answered:
//   Walk you home (a roamer fight's Flee with no roll), Read the room (a talk that sets off trigger('liar')), Plus-one (leaning on
//   a Bond at a Breaking Point), Sanctuary (a rest), Settle up (the next hit after being hurt), Chain of command (Hand
//   off under Guard), Footnotes (a reading horror), Petty cash (a failed Persuade at a hotspot), Make it right (taking
//   an ally's SAN loss), the Exhausted start after an arc choice, the finale's reading of one arc's ending, and a
//   finished arc from an earlier season handing over to this season's, its perk kept.
// Usage: node tools/build.js && node tools/play-arc-perks.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const SAVE = JSON.parse(fs.readFileSync(path.join(__dirname, 'test-saves', '2026-12-03-golden-years-mid-chapter.json'), 'utf8')).keys;

(async () => {
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 375, height: 667 } })).newPage();
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(url); await page.evaluate(k => { localStorage.clear(); Object.entries(k).forEach(([a, b]) => localStorage.setItem(a, b)); }, SAVE);
  await page.reload(); await page.waitForTimeout(700);
  await page.locator('#list .row', { hasText: 'Continue' }).first().click();
  const t0 = Date.now(); while (!(await page.evaluate(() => G.mode === 'world' && !G.busy && !dlg && !menu))) { if (Date.now() - t0 > 30000) throw new Error('no map'); await page.evaluate(() => { if (dlg) { if (!dlg.done) finishType(); else closeDlg(); } else if (menu) closeMenu(0); }); await page.waitForTimeout(100); }
  const out = await page.evaluate(async () => {
    // time sped up and every box closed at once (as tools/boss-sim.js does); menus answered by window.__pick
    const ch = new MessageChannel(), q = new Map(); let id = 1e6;
    ch.port1.onmessage = e => { const f = q.get(e.data); if (f) { q.delete(e.data); f(); } };
    window.setTimeout = (f, ms, ...a) => { const i = ++id; q.set(i, () => f(...a)); ch.port2.postMessage(i); return i; };
    window.clearTimeout = i => q.delete(i);
    const log = []; say = (n, t) => { log.push((n ? n + ': ' : '') + t); return Promise.resolve(); };
    window.__battleAuto = 1; const bs = bsay; bsay = (t, ms) => { log.push('  ' + t); return bs(t, ms); };
    let picks = []; choose = async () => (picks.length ? picks.shift() : 0); ask = async () => 0;
    checkpoint = () => {}; fade = async () => {};
    const res = {}, saw = re => log.some(l => re.test(l)), clear = () => { log.length = 0; };
    const [A, B, C] = party, give = (m, perk) => { m.a.arc = { m: 'Duty', beat: 3, ch: ['hold', 'hold'], season: 2, end: 'good', perk }; };
    const none = () => party.forEach(m => { m.a.arc = null; m.a.arcsDone = []; });
    const foe = Object.keys(caseById(G.case).enemies || {})[0];
    // a fight with the battle's menus answered by plan(ui)
    const fight = async (plan, o = {}) => { uiWait = ui => Promise.resolve(plan(ui)); const r = await battle([foe], Object.assign({ roamer: true }, o)); Bt = null; G.mode = 'world'; return r; };

    // Walk you home: Guard → Flee walks out with no Athletics roll
    none(); give(A, 'walk'); G.fs.perk = {}; clear();
    let endRes = null; const eb = endBattle; endBattle = async r => { endRes = r; return eb(r); };
    await fight(ui => ui.kind === 'cmd' ? 3 : ui.kind === 'list' ? ui.rows.findIndex(r => /Flee/.test(r.label)) : ui.kind === 'target' ? ui.opts[0] : undefined);
    res.walk = endRes === 'flee' && saw(/Walk you home/) && !saw(/ATHLETICS/);

    // Chain of command: Guard → Hand off → the second agent acts (a Fight) in the first one's turn
    // (the fight can end before the agent's turn comes: it's fought again, up to six times)
    none(); give(A, 'chain'); let handed = 0; endRes = null;
    for (let i = 0; i < 6 && handed < 2; i++) { clear(); handed = 0; await fight(ui => {
      if (ui.kind === 'cmd') { if (ui.m === A && !handed) return 3; if (ui.m === A) return 3; return 0; }
      if (ui.kind === 'list' && ui.m === A && !handed) { handed = 1; return ui.rows.findIndex(r => /Hand off/.test(r.label)); }
      if (ui.kind === 'list' && ui.m === A && handed === 1) { handed = 2; return 0; }  // the ally picker: the first ally
      if (ui.kind === 'list' && ui.m === A) return ui.rows.findIndex(r => /Flee/.test(r.label));
      if (ui.kind === 'list') return 0;
      if (ui.kind === 'target') return ui.opts[0];
    }); }
    res.chain = saw(/Chain of command: .*go\./) && log.findIndex(l => /go\./.test(l)) < log.length - 1; res.chainLog = log.slice(0, 14).join(' / ');

    // Settle up: hurt, then the next hit deals +1d4
    none(); give(A, 'settle'); clear();
    Bt = { used: {}, en: [] }; A.settle = 0; await hurtAgent(A, 1, null); const armed = A.settle === 1; Bt = null;
    let settled = false;
    for (let i = 0; i < 8 && !settled; i++) { clear(); A.hp = A.mhp; await fight(ui => ui.kind === 'cmd' ? (ui.m === A ? 0 : 3) : ui.kind === 'list' ? ui.rows.findIndex(r => /Flee|Defend/.test(r.label)) : ui.kind === 'target' ? ui.opts[0] : undefined); settled = saw(/Settle up/); }
    res.settle = armed && settled;

    // Footnotes: the first reading horror each case costs no SAN; the next one does
    none(); give(B, 'footnote'); G.fs.perk = {}; clear(); B.san = 60; B.seen = [];
    await horror({ id: 't1', tier: 'severe', kind: 'unnatural', label: 'A page', text: 1 }, { who: [B] }); const s1 = B.san;
    await horror({ id: 't2', spec: ['3', '3'], kind: 'unnatural', label: 'Another page', text: 1 }, { who: [B] });
    res.footnote = s1 === 60 && B.san === 57 && saw(/Footnotes/);

    // Make it right: the ally fails, this agent takes the loss instead
    none(); give(C, 'makeright'); G.fs.perk = {}; clear(); B.san = 40; C.san = 50; B.seen = []; C.seen = [];
    const pct = SR.pct; SR.pct = () => ({ ok: false, crit: false, fumble: false, r: 99 });
    await horror({ id: 't3', spec: ['2', '2'], kind: 'unnatural', label: 'A thing' }, { who: [B] }); SR.pct = pct;
    res.makeright = B.san === 40 && C.san === 48 && saw(/Make it right/);

    // Petty cash: a failed Persuade at a hotspot succeeds
    none(); give(A, 'petty'); G.fs.perk = {}; clear(); let ok = 0;
    SR.pct = () => ({ ok: false, crit: false, fumble: false, r: 99 });
    const o = { use: 'talk', ok: () => { ok = 1; }, fail: () => { ok = -1; } }; const r = optOf(o, A); r.m = A; await runOpt(o, r, 'test'); SR.pct = pct;
    res.petty = ok === 1 && saw(/Petty cash/);

    // Sanctuary: a rest restores 1d4 SAN to its agent, once per case
    none(); give(B, 'sanct'); G.fs.perk = {}; clear(); B.san = B.msan - 6; const sb = B.san; await rest(1); const sa = B.san; await rest(1);
    res.sanct = sa > sb && sa <= sb + 4 && B.san === sa && saw(/Sanctuary/);

    // Plus-one: leaning on a Bond at a Breaking Point costs it 1
    none(); give(A, 'plusone'); G.fs.perk = {}; clear(); A.a.bondDmg = []; picks = [2, 0];
    await breakingPoint(A, 'unnatural'); res.plusone = (A.a.bondDmg[0] | 0) === 1 && saw(/Plus-one/);
    picks = [2, 0]; A.a.bondDmg = []; await breakingPoint(A, 'unnatural'); res.plusoneOnce = (A.a.bondDmg[0] | 0) >= 1 && log.filter(l => /Plus-one/.test(l)).length === 1;

    // Read the room: a talk that sets off trigger('liar'), once a case
    none(); give(C, 'readroom'); G.fs.perk = {}; clear(); const dz = live().map(m => m.dis); live().forEach(m => { m.dis = []; });
    await readRoom(); const quiet = log.filter(l => /doesn't buy it/.test(l)).length; await trigger('liar'); await readRoom(); await trigger('liar'); await readRoom(); live().forEach((m, i) => { m.dis = dz[i]; });
    res.readroom = quiet === 0 && log.filter(l => /doesn't buy it/.test(l)).length === 1;

    // the next case starts Exhausted after an arc choice
    none(); A.a.tiredNext = 1; fieldStart(); res.tired = hasSt(A, 'tired') && !A.a.tiredNext;

    // the finale reads one arc's ending off the roster agent
    none(); B.a.arc = { m: 'Curiosity', beat: 3, ch: ['slip', 'slip'], season: 2, end: 'bad' }; res.readPast = readPast(B.a) && !readPast(C.a);

    // a finished arc from Season 1 hands over to this season's, counting from the case after its finale; its perk stays
    none(); A.a.motives = ['Duty', 'Faith']; A.a.main = 0; A.a.sc = 7; A.a.arc = { m: 'Duty', beat: 3, ch: ['hold', 'hold'], base: 1, at: 5, end: 'good', perk: 'duty' };
    const arc = arcOf(A); res.handover = arc.season === 2 && arc.beat === 0 && arc.base === 6 && perkHas(A.a, 'duty') && (A.a.arcsDone || []).length === 1;
    // Read the room on the map (last here, since talks can change the party): every case has someone to catch. Each person
    // on each map in each phase is talked to the way a player does (interact), with the perk free each time
    const hs = hotspot; hotspot = async () => {}; horror = async () => {}; cut = async () => {};
    const quietCases = [], caught = {}, errs = {};
    for (const c of CASES.filter(c => !/^test-/.test(c.id))) { let n = 0; const maps = c.maps || MAPS;
      for (let ph = 0; ph < 5; ph++) for (const name of Object.keys(maps)) {
        G.case = c.id; G.flags = { ph }; G.map = name; let M; try { M = maps[name](); } catch (e) { errs[c.id + ' map ' + name + ': ' + e.message] = 1; continue; } if (!M || !M.npcs) continue;
        for (const p of M.npcs.filter(p => p.talk && (!p.on || p.on()))) { G.M = M; G.map = name; G.mode = 'world'; G.flags = { ph }; G.dir = 'up'; G.x = p.x; G.y = p.y + 1; none(); live().forEach(m => { m.dis = []; }); give(live()[0], 'readroom'); G.fs.perk = {}; clear();
          try { await interact(); } catch (e) { errs[c.id + ' ' + p.id + ': ' + e.message] = 1; continue; } if (saw(/doesn't buy it/)) n++; } }
      caught[c.id] = n; if (!n) quietCases.push(c.id); }
    hotspot = hs; res.readroomMap = !quietCases.length; clear(); if (quietCases.length) log.push('nobody to catch in: ' + quietCases.join(', ')); res.caught = [JSON.stringify(caught)].concat(Object.keys(errs)).join('\n');
    return { res, log: log.slice(-5) };
  });
  await browser.close();
  let bad = 0;
  if (process.env.DEBUG) console.log(out.res.chainLog); delete out.res.chainLog; const caught = out.res.caught; delete out.res.caught; if (process.env.DEBUG) console.log(caught); Object.entries(out.res).forEach(([k, v]) => { if (!v) bad++; console.log((v ? 'ok   ' : 'BAD  ') + k); });
  if (errors.length) { bad++; console.log(errors.join('\n')); }
  if (bad) { console.log(out.log.join('\n')); process.exit(1); }
  console.log('Season 2 arc perks: all work.');
})().catch(e => { console.error(e); process.exit(1); });
