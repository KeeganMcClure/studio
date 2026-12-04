// Part D's tuning check (spec 004, Done when): 20 bot runs per preset on 3 seeds with a simple careful plan: loot by
// day, claim a home on day 1, board it, sleep 8 hours, keep the noise down near home. Brings back days lasted, the week
// mark, attacks per week, settled / played / away, the night's odds, how long attacks run (turns), and how often a full
// night's sleep ended in an attack (the spec's open question).
// Usage: called from tools/check.js, or on its own: node tools/check-d-bots.js (after node tools/build.js).
// BOT_RUNS=n changes the runs per preset and seed (20).
const path = require('path');
const { HELP } = require('./check-c.js');

// the part D layer, put on the page as window.CKD (window.CK must be there first)
const HELP_D = () => {
  const CK = window.CK, t = LAG._t, A = t.act, run = () => t.S().run, Z = () => t.Z(), H = () => t.H();
  const DUSK = { Summer: 21, Winter: 17 };
  const duskMin = () => (DUSK[run().season] || 19) * 60;
  const FOOD = it => { const d = LAI.ITEMS[it.id]; return d.food && it.id !== 'spoiled' && (!d.can || t.C.has('canopener') || t.C.has('knife')); };
  function eat() {
    const items = t.C.bag().items.filter(FOOD).sort((a, b) => LAI.ITEMS[b.id].food - LAI.ITEMS[a.id].food);
    if (!items.length) return false; return t.bag().rules.eat(items[0]) !== false;
  }
  // the same treatment as part C's bot, done at home before sleeping
  function treat() {
    const s = run().surv, items = t.C.bag().items, V = t.V();
    const tryUse = ids => { for (const id of ids) { const it = items.find(o => o.id === id); if (it && V.useText(it) && t.C.useItem(it)) return true; } return false; };
    if (s.wounds.some(w => w.k === 'cut' && !w.clean) && tryUse(['water'])) return true;
    if (s.wounds.some(w => w.k === 'cut' && !w.band) && tryUse(['bandage', 'ragbandage', 'firstaid', 'rags'])) return true;
    if ((s.inf && s.inf.known || s.wounds.some(w => w.k === 'infected')) && tryUse(['antibiotics'])) return true;
    if (s.wounds.some(w => w.k === 'arm' && !w.splint) && tryUse(['splint'])) return true;
    if (s.needs.health < 60 && !(s.fx.pain > 0) && tryUse(['firstaid', 'painkillers', 'willowTea'])) return true;
    return false;
  }
  function inHide() { return H().inHide(); }
  function hidePlace() { const h = run().hide; return h ? t.town()[h.sec].places[h.pi] : null; }
  // claim the home you wake in (any zombie in it is killed for the bot first: a careful player would clear it)
  function tryClaim(st) {
    const tw = run().town; if (run().hide || tw.inside < 0) return;
    const c = H().canClaim(); if (!c) return;
    if (!c.ok) { if (st.claimTries++ > 3) { run().zeds.list = run().zeds.list.filter(z => !(z.sec === tw.sec && z.in === tw.inside)); } return; }
    H().claim(); st.claimed = run().clock.day;
  }
  // build what it can at home: the workbench, a board on every way in, a can alarm on the door, a bed with a mattress
  function buildAll(st) {
    const tw = run().town, sec = tw.sec, pi = tw.inside, ins = t.here().inside, B = LAHO.BY, h = H();
    // how many floor tiles you can walk to from the way in
    const reach = () => {
      const W = ins.W, seen = new Uint8Array(W * ins.H), q = [[ins.exit.x, ins.exit.y - 1]]; let n = 0;
      seen[(ins.exit.y - 1) * W + ins.exit.x] = 1;
      while (q.length) { const [x, y] = q.pop(); n++; [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= ins.H || seen[Y * W + X]) return; if (!LAT.passIn(ins, X, Y) || ins.spotAt[Y * W + X] || h.floorBuild(sec, pi, X, Y)) return; seen[Y * W + X] = 1; q.push([X, Y]); }); }
      return n;
    };
    const tryFloor = (d) => {
      for (let y = 2; y < ins.H - 1; y++) for (let x = 1; x < ins.W - 1; x++) {
        if (!run()) return false;
        if (!LAT.passIn(ins, x, y + 1) || ins.spotAt[(y + 1) * ins.W + x] || Z().at(x, y + 1)) continue;
        if (h.floorBuild(sec, pi, x, y + 1)) continue;
        A.at(pi, x, y + 1, 0); A.face('up'); const sp = h.spot(); if (!sp || sp.x == null) continue;
        if (!h.status(d, sp).can) continue;
        // a careful builder doesn't cut the house in two: try the build's footprint first (facing up, it runs up from
        // the tile faced), and skip spots that would leave part of the floor out of reach of the way in
        const c0 = reach(), bl = h.rec(sec, pi, true).builds; bl.push({ k: d.k, x: sp.x, y: sp.y - ((d.h || 1) - 1) }); const c1 = reach(); bl.pop();
        if (c1 < c0 - (d.w || 1) * (d.h || 1)) { st.undone = (st.undone || 0) + 1; continue; }
        return h.make(d, sp);
      }
      return false;
    };
    if (!h.hasBuild(sec, pi, 'workbench') && h.have('wood') >= 4 && h.have('nails') >= 4 && h.have('hammer')) { if (tryFloor(B.workbench)) st.builds.workbench = (st.builds.workbench || 0) + 1; }
    if (!run()) return;
    h.opens(sec, pi).forEach(o => {
      if (!run() || run().hide.attack) return;
      const bs = h.buildsAt(sec, pi, o.id), b = bs.find(q => q.k === 'board' || q.k === 'block');
      A.at(pi, o.x, o.y, 0); A.face(o.kind === 'win' ? 'up' : 'down'); const sp = h.spot(); if (!sp || !sp.op) return;
      if (b && b.hp < 40 && h.fixable(b) && h.have('nails') && h.have('hammer') && b.hp < 30) { h.fix(b); return; }
      if (!b) { const d = o.glass ? B.block : B.board; if (h.status(d, sp).can && h.make(d, sp)) st.builds.board = (st.builds.board || 0) + 1; }
      if (!run()) return;
      if (o.kind === 'door' && !bs.some(q => q.k === 'alarm')) { if (h.status(B.alarm, sp).can && h.make(B.alarm, sp)) st.builds.alarm = (st.builds.alarm || 0) + 1; }
      if (!run()) return;
      if (b && b.k === 'board' && o.kind === 'win' && !bs.some(q => q.k === 'covers') && h.status(B.covers, sp).can && h.make(B.covers, sp)) st.builds.covers = (st.builds.covers || 0) + 1;
    });
    if (!run() || run().hide.attack) return;
    // a bed: take the mattress off the home's own bed, then build
    if (!h.hasBuild(sec, pi, 'bed') && h.have('wood') >= 2) {
      if (!h.have('mattress')) {
        const p = t.here(), fi = ins.furn.findIndex((f, i) => f.k === 'bed' && !(run().town.mattress || {})[sec + ':' + p.id + ':' + i]);
        if (fi >= 0) {
          const f = ins.furn[fi];
          // stand below the bed, facing it
          const sx = f.x, sy = f.y + (f.h || 1);
          if (LAT.passIn(ins, sx, sy) && !Z().at(sx, sy)) {
            A.at(pi, sx, sy, 0); A.face('up'); t.hideAct(p, ins, sx, sy - 1);
            const q = t.ask(); if (q) { const c = q.choices.find(c => /^Take/.test(c.label)); if (c) c.run(); t.S().ask = null; }
          }
        }
      }
      if (h.have('mattress') && tryFloor(B.bed)) st.builds.bed = (st.builds.bed || 0) + 1;
    }
    if (run() && run().surv.fx.drag) { run().surv.fx.drag = 0; }
  }
  // one turn of an attack
  function attackTurn(st, Aa) {
    const h = H();
    if (Aa.phase === 'woken') { h.doSetup(h.setup()[0]); return; }
    st.atkTurns++;
    if (st.atkTurns > 300) {
      st.capped++;
      const hs = run().hide, me = t.me();
      st.capInfo = st.capInfo || JSON.stringify({ out: Aa.out.map(a => [a.op, a.hp]), tw: Aa.twists, fire: Aa.fire, inside: h.alive(Aa).map(z => [z.x, z.y, z.still, z.k, z.down, z.tx && [z.tx.x, z.tx.y], h.path(me.x, me.y, z.x, z.y) ? 1 : 0]), me: [me.x, me.y], ops: h.opens(hs.sec, hs.pi).map(o => [o.id, o.x, o.y, Z().at(o.x, o.y) ? 'Z' : '']), ch: h.choices().map(c => c.k + (c.ok ? '+' : '-') + c.b) });
      h.end('held'); return;
    }
    const ch = h.choices(), n = run().surv.needs, me0 = t.me(), hs0 = run().hide;
    // standing in an open way in that they're at: they wait outside for ever (see the report), so step back in
    const onOp = h.opens(hs0.sec, hs0.pi).find(o => o.x === me0.x && o.y === me0.y && Aa.out.some(a => a.op === o.id) && !(h.board(hs0.sec, hs0.pi, o.id) && h.board(hs0.sec, hs0.pi, o.id).hp > 0));
    if (onOp) { st.doorway++; const f = ch.find(c => c.k === 'fall' && c.ok); if (f) { h.choose(f); return; } const in1 = onOp.kind === 'win' ? 'down' : 'up'; if (!A.step(in1)) t.spend(1, 0); return; }
    const pick = ch.find(c => c.k === 'hit' && c.ok) || ch.find(c => c.k === 'through' && c.ok) || ch.find(c => c.k === 'fix' && c.ok)
      || (n.health < 40 && ch.find(c => c.k === 'slip' && c.ok)) || ch.find(c => c.k === 'putout' && c.ok)
      // fall back only when hurt: a lone one inside is better met (falling back every turn just walks in circles)
      || (n.health < 50 && ch.find(c => c.k === 'fall' && c.ok));
    if (pick) { const before = run().clock.min; h.choose(pick); if (run() && run().clock.min === before && run().hide && run().hide.attack) t.spend(1, 0); return; }
    const me = t.me(), z = h.alive(Aa)[0];
    if (z) {
      const p = h.path(me.x, me.y, z.x, z.y);
      if (p && p.length > 1) { h.walkTo(p[0][0], p[0][1]); return; }
      if (p && p.length === 1) { const dx = z.x - me.x, dy = z.y - me.y; A.face(dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up'); if (t.fightA()) return; }
    }
    t.spend(1, 0);
  }
  // go home: out of where you are, back to the hideout's section, to the tile below its door, and in
  function goHome(st) {
    const h = run().hide, tw = run().town, pl = hidePlace();
    if (tw.inside >= 0 && !inHide()) { A.leave(); return; }
    if (tw.sec !== h.sec) { A.travel(h.sec, t.C.has('bike')); st.travels++; return; }
    const me = t.me(), gx = pl.door.x, gy = pl.door.y + 1;
    if (me.x === gx && me.y === gy) { if (!A.step('up')) { st.stuck++; A.enter(h.pi); } return; }
    const go = CK.route((x, y) => x === gx && y === gy);
    if (go && go.dir) { if (!A.step(go.dir, Z().near(9).length ? 'sneak' : false)) st.stuck++; return; }
    // no way through the dead: wait a little
    st.stuck++; if (st.stuck % 20 === 0) A.at(-1, gx, gy, 6); else t.spend(2, 0);
  }
  function put(id, n) { const b = run().surv.bag.items, it = b.find(q => q.id === id && LAI.ITEMS[id].stack > 1); if (it) it.n += n; else b.push({ id, n }); }
  // the boarding kit (kit mode): enough for a workbench, a board on every way in, a can alarm and a bed
  function giveKit() { put('hammer', 1); put('nails', 24); put('wood', 16); put('cans', 3); put('rope', 1); put('mattress', 1); if (!t.C.has('canopener') && !t.C.has('knife')) put('canopener', 1); }
  function botD(o) {
    t.make({ template: o.template, seed: o.seed, preset: o.preset });
    t.S().dice = StudioSeed.stream(StudioSeed.hash(o.seed + ':bot:' + o.i));
    A.closeNote();
    const st = { stuck: 0, fled: 0, swings: 0, sure: 0, skip: {}, done: {}, bad: {}, tried: {}, picks: {}, iter: 0,
      claimTries: 0, doorway: 0, claimed: 0, builds: {}, sleeps: 0, sleepsHit: 0, sleepsSettled: 0, atkTurns: 0, turns: [], capped: 0, travels: 0, week: 0, errs: [] };
    let stats = null, lastKey = '', same = 0, lastA = null;
    while (run() && run().clock.day <= o.maxDay && st.iter++ < 60000) {
      const r = run();
      if (r.stats) stats = r.stats; t.S().deadMin = r.clock.min;
      if (r.seen.week) st.week = 1;
      if (t.note()) A.closeNote();
      if (t.scr() !== 'map') t.go('map');
      const hd = r.hide, Aa = hd && hd.attack;
      // an attack ended: keep its length
      if (lastA && !Aa) { st.turns.push(lastA.turn); lastA = null; }
      if (Aa && inHide()) { lastA = Aa; attackTurn(st, Aa); continue; }
      if (Aa && !inHide()) { lastA = null; H().end('slipped'); continue; }
      if (hd && hd.report) hd.report = null;
      if (!hd) { tryClaim(st); if (o.kit && run().hide) giveKit(); }
      // kit mode: a can of beans and a water each day, straight into the bag
      if (o.kit && r.hide && st.fedDay !== r.clock.day) { st.fedDay = r.clock.day; put('beans', 1); put('water', 1); }
      const c = r.clock, dark = t.darkness() > 0.5, evening = c.min >= duskMin() - 60 || c.min < 6 * 60;
      if (hd && (dark || evening)) {
        if (!inHide()) { // the dead close by: let part C's bot deal with them first
          const aw = Z().near(4).filter(z => !Z().unaware(z) && z.k !== 'frozen');
          if (aw.length) CK.tick(st); else goHome(st);
        } else {
          const aw = Z().near(6).filter(z => !Z().unaware(z) && z.k !== 'frozen');
          if (aw.length || Z().target()) { CK.tick(st); }
          else {
            if (!st.builtDay || st.builtDay !== c.day) { st.builtDay = c.day; buildAll(st); if (!run() || run().hide.attack) continue; }
            const n = r.surv.needs;
            if (n.hunger < 70) eat();
            for (let k = 0; k < 5 && run() && treat(); k++);
            if (!run()) break;
            if (n.sleep < 90) {
              // stand somewhere quiet, away from the ways in
              st.sleeps++; t.sleep(8);
              if (run() && run().hide && run().hide.attack) st.sleepsHit++;
              else if (run() && run().hide && run().hide.report && run().hide.report.settled) st.sleepsSettled++;
            } else t.waitHours(1);
          }
        }
      } else if (o.kit) {
        // kit mode: the hideout alone. Home all day, quiet; only the dead that come close are dealt with
        const aw = Z().near(6).filter(z => !Z().unaware(z) && z.k !== 'frozen');
        if (aw.length || Z().target()) CK.tick(st);
        else if (!inHide()) goHome(st);
        else { if (r.surv.needs.hunger < 60) eat(); for (let k = 0; k < 5 && run() && treat(); k++); if (run()) t.waitHours(1); }
      } else CK.tick(st);
      if (!run()) break;
      const key = t.me().x + ',' + t.me().y + ',' + run().town.inside + ',' + run().clock.min;
      if (key === lastKey) { if (++same > 6) { t.spend(5, 0); same = 0; } } else same = 0;
      lastKey = key;
    }
    if (!run() && lastA) st.atkDeath = 1;
    if (lastA) st.turns.push(lastA.turn);
    const D = t.S().dead, alive = !!run();
    const out = { day: alive ? run().clock.day : D.day, alive: alive ? 1 : 0, cause: alive ? '' : D.cause, where: alive ? '' : (D.how && D.how[1] || ''), dmin: alive ? 0 : t.S().deadMin, week: st.week, stats: stats || { rolls: 0, pctSum: 0, attacks: 0, settled: 0, played: 0, away: 0 },
      turns: st.turns, capped: st.capped, sleeps: st.sleeps, sleepsHit: st.sleepsHit, sleepsSettled: st.sleepsSettled, builds: st.builds, claimed: st.claimed, doorway: st.doorway, undone: st.undone || 0, atkDeath: st.atkDeath ? 1 : 0, iter: st.iter, capInfo: st.capInfo,
      mins: alive ? (run().clock.day - 1) * 1440 + run().clock.min - 420 : (D.lasted ? D.lasted.mins : 0) };
    return out;
  }
  return { botD };
};

module.exports = async function partDBots({ browser, fresh, report, TEMPLATES, dist }) {
  const N = +(process.env.BOT_RUNS || 20), PRESETS = ['gentle', 'standard', 'harsh'], SEEDS = [1, 4242, 90210], MAXDAY = +(process.env.BOT_DAYS || 14);
  const jobs = []; PRESETS.forEach(preset => SEEDS.forEach(seed => { for (let i = 0; i < N; i++) ['plain', 'kit'].forEach(mode => jobs.push({ mode, kit: mode === 'kit', preset, seed, i, template: TEMPLATES[i % TEMPLATES.length], maxDay: MAXDAY })); }));
  const results = [], errs = [], W = 6, t0 = Date.now();
  await Promise.all(Array.from({ length: W }, async (_, w) => {
    const { ctx, page, errors } = await fresh({ zeds: true });
    await page.evaluate(`window.CK = (${HELP})(); window.CKD = (${HELP_D})()`);
    for (let j = w; j < jobs.length; j += W) {
      const o = jobs[j];
      try { results.push(Object.assign({}, o, await page.evaluate(o => CKD.botD(o), o))); }
      catch (e) { errs.push(`bot ${o.preset} seed ${o.seed} run ${o.i}: ${e.message.split('\n').slice(0, 3).join(' | ')}`); }
    }
    errs.push(...errors.slice(0, 3));
    await ctx.close();
  }));
  const secs = Math.round((Date.now() - t0) / 1000), lines = [`${N} runs per preset on seeds ${SEEDS.join(', ')}, up to day ${MAXDAY}; ${results.length} runs in ${secs} s`];
  const pct = (a, b) => b ? Math.round(100 * a / b) + '%' : '-';
  [['plain', 'PLAIN: part C\'s looting bot, plus claim a home on day 1, home before dusk, build what it carries, sleep 8 hours'],
   ['kit', 'KIT: claim on day 1, then a boarding kit (hammer, 24 nails, 16 scrap wood, 3 cans, rope, a mattress; a can opener if none); workbench, boards, can alarm and bed the first evening; home all day, a can of beans and a water a day, 8 hours sleep a night']].forEach(([mode, title]) => {
  lines.push('', title);
  PRESETS.forEach(preset => {
    const rs = results.filter(r => r.preset === preset && r.mode === mode); if (!rs.length) return;
    const days = rs.map(r => r.alive ? MAXDAY + 1 : r.day).sort((a, b) => a - b), med = days[Math.floor(days.length / 2)], causes = {};
    rs.filter(r => !r.alive).forEach(r => causes[r.cause] = (causes[r.cause] || 0) + 1);
    const sum = k => rs.reduce((n, r) => n + (r.stats[k] || 0), 0);
    const weeks = rs.reduce((n, r) => n + Math.max(1, r.mins) / (7 * 1440), 0);
    const turns = [].concat(...rs.map(r => r.turns)), avgT = turns.length ? (turns.reduce((a, b) => a + b, 0) / turns.length).toFixed(1) : '-';
    const sl = rs.reduce((n, r) => n + r.sleeps, 0), slH = rs.reduce((n, r) => n + r.sleepsHit, 0), slS = rs.reduce((n, r) => n + r.sleepsSettled, 0);
    const wk = rs.filter(r => r.week).length;
    lines.push(`${preset}: median day ${med}; passed the week mark ${wk} of ${rs.length} (${pct(wk, rs.length)}); alive at day ${MAXDAY} ${rs.filter(r => r.alive).length}; died of ${Object.keys(causes).map(k => k + ' ' + causes[k]).join(', ') || 'nothing'}`);
    lines.push(`   attacks ${sum('attacks')} in ${weeks.toFixed(1)} survivor-weeks = ${(sum('attacks') / weeks).toFixed(2)} a week; played ${sum('played')}, settled in one line ${sum('settled')}, while away ${sum('away')}; average night odds ${(sum('pctSum') / Math.max(1, sum('rolls'))).toFixed(1)}% over ${sum('rolls')} rolls (${(sum('pctSum') / 100).toFixed(1)} attacks expected)`);
    lines.push(`   turns per played attack: average ${avgT}, max ${turns.length ? Math.max(...turns) : '-'}${rs.some(r => r.capped) ? ' (' + rs.reduce((n, r) => n + r.capped, 0) + ' hit the 300-turn cap)' : ''}`);
    lines.push(`   deaths in an attack: ${rs.reduce((n, r) => n + r.atkDeath, 0)}`);
    lines.push(`   full-night sleeps ${sl}: ended in an attack ${slH} (${pct(slH, sl)}), settled while asleep ${slS} (${pct(slS, sl)})`);
    const b = {}; rs.forEach(r => Object.keys(r.builds).forEach(k => b[k] = (b[k] || 0) + r.builds[k]));
    const wh = {}; rs.filter(r => !r.alive).forEach(r => { const k = /^at home/.test(r.where) ? 'at home' : /^in /.test(r.where) ? 'in a building' : 'outside'; const tod = r.dmin >= 18 * 60 || r.dmin < 6 * 60 ? 'night' : 'day'; wh[k + ' by ' + tod] = (wh[k + ' by ' + tod] || 0) + 1; if (k === 'at home') { const kk = 'home:' + r.cause; wh[kk] = (wh[kk] || 0) + 1; } });
    lines.push('   where they died: ' + Object.keys(wh).map(k => k + ' ' + wh[k]).join(', '));
    const und = rs.reduce((n, r) => n + r.undone, 0);
    lines.push(`   claimed ${rs.filter(r => r.claimed).length} of ${rs.length}; builds made: ${Object.keys(b).map(k => k + ' ' + b[k]).join(', ') || 'none'}${und ? '; ' + und + ' floor spots skipped because the build would cut the house in two' : ''}`);
    SEEDS.forEach(seed => lines.push(`   seed ${seed}: ` + rs.filter(r => r.seed === seed).map(r => r.alive ? (MAXDAY + 1) + '+' : r.day).join(' ')));
  });
  });
  results.filter(r => r.capInfo).slice(0, 4).forEach(r => lines.push('   capped attack: ' + r.preset + ' ' + r.seed + ' ' + r.i + ' ' + r.capInfo));
  lines.forEach(l => console.log('     ' + l));
  require('fs').writeFileSync(path.join(dist, 'bot-runs-d.txt'), lines.join('\n') + '\n\n' + JSON.stringify(results.map(r => [r.mode, r.preset, r.seed, r.i, r.template, r.alive ? 'alive' : r.day, r.cause || '', r.week, r.stats.attacks, r.stats.played, r.stats.settled, r.stats.away, r.turns])) + '\n');
  report(`the part D tuning check: ${N} bot runs per preset on 3 seeds in two plans, plain and with a boarding kit (dist/bot-runs-d.txt)`, errs);
};
module.exports.HELP_D = HELP_D;

if (require.main === module) (async () => {
  const { chromium } = require('playwright');
  const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
  const browser = await chromium.launch(); let failed = 0;
  const report = (name, bad) => { console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}`); bad.forEach(p => console.log('     - ' + p)); failed += bad.length; };
  async function fresh(o = {}) {
    const ctx = await browser.newContext({ viewport: { width: o.w || 375, height: o.h || 667 }, hasTouch: true });
    if (!o.zeds) await ctx.addInitScript(() => { window.LA_PEACE = 1; });
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    page.on('dialog', d => d.dismiss());
    await page.goto(url); await page.waitForFunction(() => window.LAG && document.getElementById('cv').width > 0, null, { timeout: 5000 }).catch(() => {}); await page.waitForTimeout(300);
    return { ctx, page, errors };
  }
  await module.exports({ browser, fresh, report, TEMPLATES: ['Rita', 'Dale', 'June', 'Ray', 'Denise', 'Hank', 'Tommy', 'Kayla', 'Earl', 'Luis', 'Marcy', 'Kevin'], dist: path.join(__dirname, '..', 'dist') });
  await browser.close(); process.exit(failed ? 1 : 0);
})();
