// Part D's checks (spec 004, Done when), run by tools/check.js:
//   - a survivor claims a home, boards it, builds a bed and sleeps through a night
//   - the night's odds rise and fall with noise, gunshots, light, smoke and nights in a row; presets scale them
//   - an attack plays out in the building with its twist; a small one against full defenses settles in one line;
//     one that comes while you're away leaves a report
//   - storage crates, cooking, the week mark
//   - death clears the run, shows the life story, and the best runs for that preset update
//   - a save made mid-attack resumes the fight on the same turn
//   - the hideout, attack and death screens at every size (screenshots for the look check against mockups 11 to 13)
// The tuning bot is in tools/check-d-bots.js.
const path = require('path');

// helpers put on the page as window.D4
const HELP = () => {
  const t = LAG._t, A = t.act, run = () => t.S().run, H = () => t.H(), Z = () => t.Z();
  // a world with the survivor in their starting home, nothing of the dead inside it, and a bag of parts
  function home(o = {}) {
    t.make({ template: o.template || 'Ray', seed: o.seed || 7, preset: o.preset || 'standard' }); A.closeNote();
    const r = run(); r.zeds.list = r.zeds.list.filter(z => !(z.sec === r.town.sec && z.in === r.town.inside));
    r.clock.min = o.min || 9 * 60;
    if (o.claim !== false) H().claim();
    return r;
  }
  // put things in the bag straight (the checks don't care about bag room)
  function give(id, n) { const b = run().surv.bag.items, it = b.find(i => i.id === id && LAI.ITEMS[id].stack > 1); if (it) it.n += n; else b.push({ id, n }); }
  function parts() { give('wood', 20); give('nails', 30); give('hammer', 1); give('mattress', 1); give('metal', 4); give('pipe', 1); give('cans', 3); give('rope', 2); give('rags', 4); give('firebomb', 4); }
  // build d at the first free floor spot, or at an opening
  function onFloor(k) {
    const p = t.here(), ins = p.inside, pi = run().town.inside, d = LAHO.BY[k];
    for (let y = 3; y < ins.H - 1; y++) for (let x = 1; x < ins.W - 1; x++) {
      A.at(pi, x, y + 1, 0); A.face('up'); const sp = H().spot(); if (!sp || sp.x == null) continue;
      if (!H().status(d, sp).can) continue; if (H().make(d, sp)) return true;
    }
    return false;
  }
  function atOp(o) { A.at(run().town.inside, o.x, o.y, 0); A.face(o.kind === 'win' ? 'up' : 'down'); return H().spot(); }
  function onOps(k) { const r = run(); return H().opens(r.town.sec, r.town.inside).map(o => { const sp = atOp(o); const d = o.glass && k === 'board' ? LAHO.BY.block : LAHO.BY[k]; return H().status(d, sp).can ? H().make(d, sp) : false; }); }
  function abs() { const c = run().clock; return (c.day - 1) * 1440 + c.min; }
  // an attack of n coming now, with no twist roll left to chance when twist is given
  function attack(n) {
    run().hide.pend = { at: abs(), n, pct: 30 };
    return t.spend(1, 0);
  }
  // your turn in the attack: the first choice that can be made, else go for one inside, else wait
  function play(max = 300) {
    const log = [];
    for (let n = 0; n < max && run() && run().hide.attack; n++) {
      const a = run().hide.attack;
      if (a.phase === 'woken') { H().doSetup(H().setup()[0]); log.push('setup'); continue; }
      const ch = H().choices(), pick = ch.find(c => c.ok && c.k === 'hit') || ch.find(c => c.ok && c.k === 'through') || ch.find(c => c.ok && c.k === 'fix') || ch.find(c => c.ok && c.k === 'putout');
      if (pick) { H().choose(pick); log.push(pick.k); continue; }
      const z = H().alive(a)[0], me = t.me();
      if (z) {
        const p = H().path(me.x, me.y, z.x, z.y); if (p && p.length > 1) { H().walkTo(p[0][0], p[0][1]); log.push('seek'); continue; }
        // next to it: turn to face it, as the D-pad does, and hit
        if (Math.abs(z.x - me.x) + Math.abs(z.y - me.y) === 1) { D4.A.face(z.x > me.x ? 'right' : z.x < me.x ? 'left' : z.y > me.y ? 'down' : 'up'); Z().pick = z.id; const c0 = abs(); t.fightA(); if (run() && abs() === c0) t.spend(1, 0); log.push('face'); continue; }
      }
      t.spend(1, 0); log.push('wait');
    }
    return log;
  }
  return { t, A, run, H, Z, home, give, parts, onFloor, onOps, atOp, abs, attack, play };
};

module.exports = async function partD({ browser, fresh, report, SIZES, dist }) {
  const { ctx, page, errors } = await fresh({ zeds: true });
  await page.evaluate(`window.D4 = (${HELP})()`);

  // ---- claim, board, a bed, a night's sleep ----
  {
    const r = await page.evaluate(() => {
      const { t, run, H, home, parts, onFloor, onOps } = D4, out = { bad: [] };
      home({ claim: false });
      const cl = H().canClaim(); if (!cl || !cl.ok) out.bad.push('the starting home can\'t be claimed: ' + JSON.stringify(cl));
      const rows = t.C && LAG._t.S().run ? null : null;
      H().claim(); if (!run().hide) out.bad.push('claiming made no hideout');
      if (!run().moments.some(m => /^Claimed/.test(m.text))) out.bad.push('claiming is not a big moment');
      if (!run().surv.notes.some(n => n.id === 'claim')) out.bad.push('no note for the first claim');
      parts();
      // a board needs a workbench first
      const o0 = H().opens(run().town.sec, run().town.inside)[0], sp0 = D4.atOp(o0), st0 = H().status(LAHO.BY.board, sp0);
      if (st0.can || st0.miss.indexOf('a workbench') < 0) out.bad.push('a board-up could be made without a workbench');
      if (!onFloor('workbench')) out.bad.push('no workbench built');
      const boards = onOps('board'); if (!boards.every(Boolean)) out.bad.push('not every opening was boarded: ' + JSON.stringify(boards));
      if (!onFloor('bed')) out.bad.push('no bed built');
      if (!run().surv.notes.some(n => n.id === 'build')) out.bad.push('no note for the first build');
      // the sleep: 8 hours from 10 PM in a real bed, nothing coming
      const keepOdds = H().odds; H().odds = () => ({ pct: 0, raw: 0, parts: [] });
      const n = run().surv.needs; n.health = 60; n.sleep = 10; n.san = 50; n.hunger = 90; run().clock.min = 22 * 60;
      const bed = H().rec(run().town.sec, run().town.inside).builds.find(b => b.k === 'bed');
      if (!bed) { H().odds = keepOdds; out.bad.push('no bed: ' + JSON.stringify(H().status(LAHO.BY.bed, { x: 1, y: 3 }).miss)); return out; }
      LAG._t.act.at(run().town.inside, 3, 5, 0);
      const day0 = run().clock.day; t.sleep(8);
      H().odds = keepOdds;
      out.after = { day: run().clock.day, min: run().clock.min, health: Math.round(n.health), sleep: Math.round(n.sleep), san: Math.round(n.san) };
      if (run().clock.day !== day0 + 1 || run().clock.min !== 6 * 60) out.bad.push('8 hours from 10 PM didn\'t end at 6 AM: day ' + run().clock.day + ' ' + run().clock.min);
      if (n.sleep < 95) out.bad.push('a full night didn\'t refill sleep: ' + n.sleep);
      if (!(n.health >= 60 + 14 && n.health <= 60 + 16)) out.bad.push('a real bed should heal about 15 a night on Standard: ' + (n.health - 60).toFixed(1));
      if (!run().surv.notes.some(n => n.id === 'night')) out.bad.push('no note for the first night in the hideout');
      return out;
    });
    report(`a home claimed, a workbench, boards on every way in, a real bed, a night's sleep (${JSON.stringify(r.after)})`, r.bad);
  }

  // ---- the odds (spec 004, 5) ----
  {
    const r = await page.evaluate(() => {
      const { t, run, H, home, give, onOps, onFloor, parts } = D4, out = { bad: [], rows: [] };
      home(); const h = run().hide;
      const pct = () => H().odds().pct;
      const want = (what, got, exp) => { out.rows.push(what + ' ' + got); if (Math.abs(got - exp) > 0.01) out.bad.push(what + ': ' + got + '%, expected ' + exp + '%'); };
      want('base', pct(), 5);
      // a ring of 6 at home counts; a walk's ring of 2 doesn't; a gunshot (15) is a shot
      t.spend(1, 6); t.spend(1, 2); want('one loud noise', pct(), 10);
      t.spend(1, 15); want('and a gunshot', pct(), 20);
      // light at an uncovered window at night
      run().clock.min = 23 * 60; run().town.flash = true; H().lightCheck(); want('and a light showing', pct(), 30);
      // a stove by day: +3
      h.day = { noise: 0, shots: 0, light: 0, smoke: 0 }; run().town.flash = false; run().clock.min = 12 * 60;
      parts(); onFloor('workbench'); onFloor('stove'); give('beans', 1); give('canopener', 1);
      const st = H().rec(run().town.sec, run().town.inside).builds.find(b => b.k === 'stove');
      LAG._t.act.at(run().town.inside, st.x, st.y + 1, 0);
      const hu = run().surv.needs.hunger = 40, sa = run().surv.needs.san = 50;
      const beans = run().surv.bag.items.find(i => i.id === 'beans'); H().cook(beans);
      want('a stove meal by day', pct(), 8);
      if (!(run().surv.needs.hunger > 40 + 44)) out.bad.push('a hot can should give food + 5: hunger ' + run().surv.needs.hunger);
      if (Math.round(run().surv.needs.san) !== 53) out.bad.push('a hot meal should lift SAN 3: ' + run().surv.needs.san);
      // nights in a row: +2 each, broken by a night away
      h.day = { noise: 0, shots: 0, light: 0, smoke: 0 }; h.nights = 3; want('three nights in a row', pct(), 11);
      // covers stop the light: board or cover every window, then a light shows nothing
      h.nights = 0; onOps('covers'); run().clock.min = 23 * 60; run().town.flash = true; H().lightCheck(); want('a light behind blackout covers', pct(), 5);
      run().town.flash = false;
      // the cap and the presets
      h.day = { noise: 20, shots: 0, light: 0, smoke: 0 }; want('capped', pct(), 60);
      run().preset = 'gentle'; want('Gentle halves it', pct(), 30);
      h.day = { noise: 1, shots: 0, light: 0, smoke: 0 }; run().preset = 'harsh'; want('Harsh times 1.5', pct(), 15);
      run().preset = 'standard';
      // midnight: the roll is made and nights in a row goes up while you're home
      h.day = { noise: 0, shots: 0, light: 0, smoke: 0 }; h.nights = 0; h.pend = null; run().clock.min = 23 * 60 + 50; t.pass(20);
      if (h.nights !== 1) out.bad.push('a night at home didn\'t count toward nights in a row: ' + h.nights);
      if (!(run().stats && run().stats.rolls >= 1)) out.bad.push('no roll at midnight');
      return out;
    });
    report(`the night's odds: ${r.rows.join(', ')}`, r.bad);
  }

  // ---- an attack, played out, with its twist; and one settled in a line; and one while you're away ----
  {
    const r = await page.evaluate(() => {
      const { t, run, H, home, parts, onOps, onFloor, attack, play, abs } = D4, out = { bad: [], twists: {} };
      // every twist comes up across a few attacks, and every attack ends
      for (let i = 0; i < 12; i++) {
        home({ seed: 7 + i, min: 60 }); parts(); onFloor('workbench'); onOps('board'); onOps('fire');
        LAG._t.S().dice = StudioSeed.stream(StudioSeed.hash('twist:' + i));
        run().surv.needs.health = 100; run().surv.bag.items = run().surv.bag.items.filter(i => !LAI.ITEMS[i.id].gun); run().surv.bag.items.forEach(i => delete i.hand); run().surv.bag.items.push({ id: 'fireaxe', n: 1, hand: 1 });
        const rr = attack(6);
        const a = run().hide.attack;
        if (!a) { out.bad.push('attack ' + i + ' of 6 didn\'t start'); continue; }
        if (a.phase !== 'woken') out.bad.push('an attack starts with the woken card');
        a.twists.forEach(tw => out.twists[tw] = (out.twists[tw] || 0) + 1);
        const w = H().woken(); if (!w.what || !w.at) out.bad.push('the woken card says nothing');
        H().doSetup(H().setup()[0]);
        const box = H().choices(); if (box.length !== 4) out.bad.push('the choice box has ' + box.length + ' choices');
        if (box.some(c => !c.ok && !c.b)) out.bad.push('a grey choice has no reason');
        t.spend(1, 0);
        if (run() && run().hide.attack && !run().hide.attack.alert) out.bad.push('no ALERT after the first turn (' + a.twists + ')');
        const log = play(400);
        if (!run()) { out.died = (out.died || 0) + 1; continue; }
        if (run().hide.attack) { const a2 = run().hide.attack; out.bad.push('attack ' + i + ' never ended: ' + log.slice(-3).join(',') + ' ' + JSON.stringify({ out: a2.out.map(q => q.op + ':' + q.hp), fire: a2.fire, ins: H().alive(a2).map(z => [z.x, z.y, z.still]), me: [t.me().x, t.me().y], b: H().rec(run().town.sec, run().town.inside).builds.filter(b => b.op).map(b => b.k + b.op + ':' + b.hp + (b.used ? 'u' : '')) })); continue; }
        const rep = run().hide.report; if (!rep || !rep.lines.length) out.bad.push('no report after attack ' + i);
        out.turns = (out.turns || []).concat(log.length);
      }
      ['weak', 'inside', 'power', 'someone', 'spread'].forEach(k => { if (k !== 'someone' && !out.twists[k]) out.bad.push('the ' + k + ' twist never came up'); });
      // a small one against full defenses: settled in a line, and you keep sleeping
      home({ seed: 9, min: 23 * 60 }); parts(); onFloor('workbench'); onOps('board');
      run().clock.min = 23 * 60 + 30; run().hide.pend = { at: abs() + 60, n: 2, pct: 10 };
      const k0 = H().odds; H().odds = () => ({ pct: 0, raw: 0, parts: [] });
      LAG._t.act.at(run().town.inside, 3, 5, 0); t.sleep(8); H().odds = k0;
      const rep = run().hide.report;
      if (!rep || !rep.settled) out.bad.push('two dead at full defenses didn\'t settle in one line: ' + JSON.stringify(rep));
      else out.settled = rep.lines[0];
      if (run().clock.min !== 7 * 60 + 30) out.bad.push('a settled attack woke you: ' + run().clock.min);
      if (!run().surv.notes.some(n => n.id === 'settled')) out.bad.push('no note for the first settled attack');
      if (!H().rec(run().town.sec, run().town.inside).builds.some(b => b.hp < 40)) out.bad.push('the boards took no damage');
      // away: you're in the other section when it comes
      home({ seed: 11, min: 12 * 60 }); parts(); onFloor('workbench'); onOps('board');
      const sec0 = run().town.sec; LAG._t.act.leave(); LAG._t.act.travel('strip', false);
      run().hide.pend = { at: abs(), n: 6, pct: 40 }; t.spend(1, 0);
      const ar = run().hide.report;
      if (!ar || !ar.away) out.bad.push('no report for an attack while away');
      else out.away = ar.lines.join(' ');
      return out;
    });
    report(`attacks: twists seen ${JSON.stringify(r.twists)}, turns ${JSON.stringify(r.turns)}${r.died ? ', died ' + r.died : ''}; settled: "${r.settled}"; away: "${r.away}"`, r.bad);
  }

  // ---- storage, the week mark ----
  {
    const r = await page.evaluate(() => {
      const { t, run, H, home, parts, onFloor, give } = D4, out = { bad: [] };
      home(); parts(); onFloor('workbench'); onFloor('crate');
      const cr = H().rec(run().town.sec, run().town.inside).builds.find(b => b.k === 'crate');
      if (H().crateRoom(cr) !== 12) out.bad.push('a new crate has ' + H().crateRoom(cr) + ' slots free');
      run().surv.bag.items = []; give('beans', 3); const it = run().surv.bag.items.find(i => i.id === 'beans');
      H().toCrate(cr, it, true);
      if (!cr.items.some(i => i.id === 'beans' && i.n === 3)) out.bad.push('the beans didn\'t go in the crate');
      H().toBag(cr, cr.items[0]); if (!run().surv.bag.items.some(i => i.id === 'beans')) out.bad.push('the beans didn\'t come back');
      // parts in the crate count for a build
      run().surv.bag.items = run().surv.bag.items.filter(i => i.id !== 'wood'); cr.items.push({ id: 'wood', n: 4 });
      if (H().have('wood') !== 4) out.bad.push('wood in the crate doesn\'t count for builds');
      // an open fire cooks from the Bag: rags and scrap wood used, big smoke by day
      run().surv.bag.items = []; give('beans', 1); give('canopener', 1); give('rags', 1); give('wood', 1); give('lighter', 1);
      const bn = run().surv.bag.items.find(i => i.id === 'beans'), acts = t.bag().rules.actions(bn).map(x => x[0]);
      if (acts.indexOf('COOK') < 0) out.bad.push('no COOK in the Bag with rags, wood and a lighter: ' + acts);
      else { run().hide.day.smoke = 0; run().clock.min = 12 * 60; t.bag().rules.actions(bn).find(x => x[0] === 'COOK')[1](bn); if (run().hide.day.smoke !== 8) out.bad.push('an open fire by day should add 8 smoke: ' + run().hide.day.smoke); if (run().surv.bag.items.some(i => i.id === 'rags')) out.bad.push('the fire didn\'t use the rags'); }
      // the week mark: 6 AM on day 8
      const c = run().clock; c.day = 8; c.min = 5 * 60 + 50; LAG._t.pass(15);
      if (!run().surv.notes.some(n => n.id === 'week')) out.bad.push('no week mark note at 6 AM on day 8');
      if (!run().moments.some(m => /A week/.test(m.text))) out.bad.push('the week mark is not a big moment');
      return out;
    });
    report('a storage crate, parts from it, and the week mark', r.bad);
  }

  // ---- death: the story, the run cleared, the best runs ----
  {
    const r = await page.evaluate(() => {
      const { t, run, home } = D4, out = { bad: [] };
      LAG.store.set('record', null); LAG._t.S && 0;
      home(); run().clock.day = 3; run().clock.min = 15 * 60;
      t.die('bite');
      const S = t.S();
      if (S.run) out.bad.push('the run is still there'); if (LAG.store.get('run', null)) out.bad.push('la.run is still saved');
      if (t.scr() !== 'dead') out.bad.push('not on the death screen: ' + t.scr());
      const d = S.dead; out.story = d && [d.name, d.lasted.text, d.how.join(' ')].join(' / ');
      if (!d || d.lasted.text !== 'Lasted 2 days, 8 hours.') out.bad.push('lasted: ' + (d && d.lasted.text));
      if (!/at home/.test(d.how.join(' '))) out.bad.push('died at the hideout should say at home: ' + d.how.join(' '));
      const rec = LAG.store.get('record', null), list = rec && rec.standard;
      if (!list || !list.length) out.bad.push('no best runs for Standard: ' + JSON.stringify(rec));
      // more than 5: only the best 5 stay
      for (let i = 0; i < 6; i++) { home({ seed: 30 + i }); run().clock.day = 2 + i; t.die('starved'); }
      const l2 = LAG.store.get('record', null).standard;
      if (l2.length !== 5) out.bad.push('Standard keeps ' + l2.length + ' best runs');
      if (l2[0].days !== 6) out.bad.push('the best run isn\'t first: ' + JSON.stringify(l2.map(x => x.days)));
      return out;
    });
    report(`death: "${r.story}", the run cleared, the best 5 kept`, r.bad);
  }

  // ---- a save made mid-attack resumes on the same turn ----
  {
    const snap = await page.evaluate(() => {
      const { t, run, H, home, parts, onFloor, onOps, attack } = D4;
      home({ seed: 7, min: 60 }); parts(); onFloor('workbench'); onOps('board');
      LAG._t.S().dice = StudioSeed.stream(StudioSeed.hash('midsave'));
      attack(5); H().doSetup(H().setup()[0]); t.spend(1, 0); t.spend(1, 0);
      const a = run().hide.attack; LAG._t.S().run && LAG._t.go('map');
      const keys = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); keys[k] = localStorage.getItem(k); }
      return { keys, turn: a && a.turn, out: a && a.out.length, phase: a && a.phase, hp: run().surv.needs.health };
    });
    const bad = [];
    if (!snap.turn) bad.push('no attack to save');
    const c2 = await fresh({ zeds: true, init: `(()=>{if(sessionStorage.getItem('l'))return;sessionStorage.setItem('l',1);localStorage.clear();const k=${JSON.stringify(snap.keys)};for(const n in k)localStorage.setItem(n,k[n])})()` });
    await c2.page.reload(); await c2.page.waitForTimeout(500);
    const got = await c2.page.evaluate(() => { LAG._t.go('map'); const r = LAG._t.S().run, a = r && r.hide && r.hide.attack; return { turn: a && a.turn, out: a && a.out.length, phase: a && a.phase, hp: r && r.surv.needs.health, box: a ? LAG._t.H().choices().length : 0 }; });
    ['turn', 'out', 'phase', 'hp'].forEach(k => { if (got[k] !== snap[k]) bad.push(`${k} after loading is ${got[k]}, was ${snap[k]}`); });
    if (got.box !== 4) bad.push('no choice box after loading');
    report(`a save made mid-attack (turn ${snap.turn}, ${snap.out} at the boards) resumes on the same turn`, [...bad, ...c2.errors]);
    await c2.ctx.close();
  }
  report('part D rules: no page errors', errors.slice());
  await ctx.close();

  // ---- the screens at every size, for the look check against mockups 11, 12 and 13 ----
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h, zeds: true });
    await page.evaluate(`window.D4 = (${HELP})()`);
    const shots = [], bad = [];
    const shot = async (name, fn, arg) => {
      const r = await page.evaluate(fn, arg); if (r) bad.push(name + ': ' + r);
      await page.evaluate(() => LAU.toast('', 1));
      await page.waitForTimeout(250);
      const file = `${name}-${w}x${h}.png`; shots.push(file);
      await page.locator('#cv').screenshot({ path: path.join(dist, file) });
    };
    // mockup 11: build at dusk at the bedroom window, sleep at night, a crate
    const setup = () => {
      const { run, H, home, parts, onFloor, onOps, give } = D4;
      home({ seed: 7, min: 9 * 60 }); parts(); onFloor('workbench'); onFloor('crate'); onFloor('stove');
      const ops = H().opens(run().town.sec, run().town.inside); D4.atOp(ops[0]); H().make(LAHO.BY.board, H().spot());
      D4.atOp(ops[ops.length - 1]); H().make(LAHO.BY.alarm, H().spot());
      give('wood', 2); give('nails', 4);
      const cr = H().rec(run().town.sec, run().town.inside).builds.find(b => b.k === 'crate');
      cr.items.push({ id: 'beans', n: 4 }, { id: 'water', n: 3 }, { id: 'wood', n: 3 }, { id: 'nails', n: 9 }, { id: 'bandage', n: 2 });
      run().surv.bag.items = run().surv.bag.items.filter(i => ['hammer', 'wood', 'nails'].includes(i.id));
      LAG._t.S().ask = null;
    };
    await page.evaluate(setup);
    await shot('hideout-build', () => {
      const { run, H } = D4, ops = H().opens(run().town.sec, run().town.inside);
      run().clock.min = 18 * 60 + 40; D4.atOp(ops[ops.length > 2 ? 1 : 0]);
      if (!LAG._t.HD().openBuild(H().spot())) return 'the build list didn\'t open';
    });
    await shot('hideout-sleep', () => { const { run } = D4; LAG._t.HD().ui = null; run().clock.min = 22 * 60 + 30; LAG._t.act.at(run().town.inside, 3, 5, 0); LAG._t.HD().openSleep(); });
    await shot('hideout-crate', () => {
      const { run, H } = D4; LAG._t.HD().ui = null; run().clock.min = 19 * 60 + 5;
      const cr = H().rec(run().town.sec, run().town.inside).builds.find(b => b.k === 'crate'); LAG._t.HD().openCrate(cr);
      if (LAG._t.scr() !== 'crate') return 'the crate screen didn\'t open';
    });
    // mockup 12: woken, the fight with its ALERT, the morning report
    await shot('attack-woken', () => {
      const { run, attack } = D4; LAG._t.go('map'); LAG._t.S().dice = StudioSeed.stream(StudioSeed.hash('shot:woken'));
      run().clock.min = 2 * 60 + 14; LAG._t.act.at(run().town.inside, 3, 5, 0); attack(3);
      const a = run().hide.attack; if (!a) return 'no attack'; if (!a.alert) LAG._t.H().twist(a, 'weak');
    });
    await shot('attack-fight', () => {
      const { run, H, t } = D4, a = run().hide.attack; if (!a) return 'no attack';
      H().doSetup(H().setup()[0]); t.spend(1, 0); t.spend(1, 0);
      if (!run().hide.attack) return 'the attack ended before the screenshot';
      if (!run().hide.attack.alert) return 'no ALERT strip';
    });
    await shot('attack-morning', () => {
      const { run, play, H } = D4; const a = run().hide.attack; if (a) { a.killed += a.out.length; a.out = []; H().alive(a).forEach(z => LAG._t.Z().killZ(z)); run().surv.needs.health = a.hp0 - 12; H().check(); } if (!run()) return 'died in the attack: ' + JSON.stringify(LAG._t.S().dead.cause);
      if (!run().hide.report) return 'no morning report';
      run().clock.min = 6 * 60 + 30;
    });
    // mockup 13: a long life and a short one, and the best runs
    await shot('death-long', () => {
      const { run, home, t } = D4; home({ template: 'Luis', seed: 7 }); const r = run(); r.clock.day = 7; r.clock.min = 21 * 60;
      r.moments = [{ day: 1, text: 'First kill.' }, { day: 1, text: 'Claimed 18 Birch St.' }, { day: 3, text: 'First attack held.' }, { day: 5, text: 'Found a keepsake.' }, { day: 6, text: 'Medicine reached 3.' }];
      LAG._t.act.leave(); t.die('bite');
    });
    await shot('death-short', () => { const { run, home, t } = D4; home({ template: 'Kevin', seed: 41, preset: 'harsh', claim: false }); run().clock.min = 26 * 60 % 1440; run().clock.day = 2; run().clock.min = 2 * 60; run().moments = []; t.die('turned'); });
    await shot('best-runs', () => { LAG._t.go('best'); });
    await shot('map-home', () => { const { run, home } = D4; home({ seed: 7 }); LAG._t.act.leave(); LAG._t.go('mapscr', 'section'); });
    report(`${w} x ${h}: the hideout, the attack and the death screens (dist/${shots.join(', ')})`, [...bad, ...errors]);
    await ctx.close();
  }
};
module.exports.HELP = HELP;

// run on its own: node tools/check-d.js (after node tools/build.js)
if (require.main === module) (async () => {
  const { chromium } = require('playwright');
  const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
  const browser = await chromium.launch(); let failed = 0;
  const report = (name, bad) => { console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}`); bad.forEach(p => console.log('     - ' + p)); failed += bad.length; };
  async function fresh(o = {}) {
    const ctx = await browser.newContext({ viewport: { width: o.w || 375, height: o.h || 667 }, hasTouch: true });
    if (!o.zeds) await ctx.addInitScript(() => { window.LA_PEACE = 1; });
    if (o.init) await ctx.addInitScript(o.init);
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message + (process.env.STACK ? '\n' + e.stack : '')));
    page.on('dialog', d => d.dismiss());
    await page.goto(url); await page.waitForFunction(() => window.LAG && document.getElementById('cv').width > 0, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(300);
    return { ctx, page, errors };
  }
  await module.exports({ browser, fresh, report, SIZES: process.env.SIZES ? JSON.parse(process.env.SIZES) : [[320, 480], [375, 550], [375, 667]], dist: path.join(__dirname, '..', 'dist') });
  await browser.close(); process.exit(failed ? 1 : 0);
})();
