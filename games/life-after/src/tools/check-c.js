// Part C's checks (spec 003, Done when), run by tools/check.js:
//   - one shambler is easy, two is a fight, four means you run (a bat, Melee 2, Standard)
//   - a careful player sneaks past a street of shamblers by day; the same street at night with a flashlight draws them
//   - a gunshot pulls zombies from across a third of the section
//   - an untreated bite that turns kills you in about 2 days
//   - the fight screen at every SAN level and every size (screenshots for the look check against mockup 10)
//   - the tuning check: 20 bot runs per preset on 3 seeds, playing a simple careful plan; how many days each lasted
// Usage: called from tools/check.js with its helpers. BOT_RUNS=n changes the runs per preset and seed (20).
const path = require('path');

// helpers put on the page as window.CK
const HELP = () => {
  const t = LAG._t, A = t.act, run = () => t.S().run, Z = () => t.Z(), V = () => t.V();
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const okOut = (S, x, y) => LAT.passOut(S, x, y) && !S.doorAt[y * 60 + x] && !S.spotAt[y * 60 + x];
  // an open patch of ground outside, r tiles every way
  function patch(r, from) {
    const S = t.sec(); let best = null, bd = 1e9;
    for (let y = r + 1; y < 59 - r; y++) for (let x = r + 1; x < 59 - r; x++) {
      let good = true; for (let dy = -r; dy <= r && good; dy++) for (let dx = -r; dx <= r; dx++) if (!okOut(S, x + dx, y + dy)) { good = false; break; }
      if (!good) continue; const d = from ? Math.abs(x - from[0]) + Math.abs(y - from[1]) : 0; if (d < bd) { bd = d; best = [x, y]; }
    }
    return best;
  }
  // a straight open stretch outside, n tiles long, with open ground 5 tiles either side of it
  function street(n) {
    const S = t.sec();
    for (let y = 6; y < 54; y++) for (let x = 1; x + n < 59; x++) {
      let good = true; for (let k = 0; k < n && good; k++) if (!okOut(S, x + k, y)) good = false;
      if (!good) continue;
      let side = 0; for (let k = 0; k < n; k++) for (const dy of [-4, -3, 3, 4]) if (okOut(S, x + k, y + dy)) side++;
      if (side >= n * 2) return [x, y];
    }
    return null;
  }
  function clear() { const zd = run().zeds; zd.list = zd.list.filter(z => z.sec !== run().town.sec); zd.bodies = []; }
  function standOut(x, y, dir) { A.at(-1, x, y, 0); A.face(dir || 'down'); }
  function spawn(x, y, o) { return Z().spawn(Object.assign({ sec: run().town.sec, in: -1, x, y, k: 'sham', home: null, night: 0 }, o)); }
  function faceTo(z, x, y) { const dx = x - z.x, dy = y - z.y; z.d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
  function snap() { return JSON.stringify(run()); }
  function restore(s) { t.S().run = JSON.parse(s); t.S().dead = null; t.S().ask = null; t.go('map'); A.closeNote(); }
  function fed() { const n = run().surv.needs; n.hunger = Math.max(n.hunger, 80); n.sleep = Math.max(n.sleep, 80); }

  // ---- the tuning bot (spec 003, Done when): loot by day, wait out the night indoors, fight one at a time, run from 3+ ----
  // BFS over the tiles you can walk, around the dead; returns the first step toward the nearest goal tile
  function route(goal, avoid) {
    const r = run(), tw = r.town, me = t.me(), p = t.here(), S = t.sec();
    const W = p ? p.inside.W : 60, H = p ? p.inside.H : 60;
    const pass = (x, y) => {
      if (x < 0 || y < 0 || x >= W || y >= H) return false;
      if (Z().at(x, y)) return false;
      if (p) { const ins = p.inside; if (!LAT.passIn(ins, x, y)) return false; const di = ins.doorAt[y * W + x]; if (di) { const L = ins.doors[di - 1].lock; if (L >= 0 && !tw.locks[S.locks[L].id]) return false; } return !(avoid && avoid(x, y) && !goal(x, y)); }
      return LAT.passOut(S, x, y) && !S.doorAt[y * 60 + x] && !(avoid && avoid(x, y) && !goal(x, y));
    };
    const seen = new Int32Array(W * H).fill(-1), from = new Int8Array(W * H).fill(-1), q = [me.x, me.y], keys = ['up', 'down', 'left', 'right'];
    seen[me.y * W + me.x] = 0;
    for (let h = 0; h < q.length; h += 2) {
      const x = q[h], y = q[h + 1];
      if (goal(x, y) && !(x === me.x && y === me.y)) {
        let cx = x, cy = y, k = from[cy * W + cx], steps = 0;
        while (true) { const d = DIRS[keys[k]], px = cx - d[0], py = cy - d[1]; steps++; if (px === me.x && py === me.y) return { dir: keys[k], x, y, d: seen[y * W + x] }; cx = px; cy = py; k = from[cy * W + cx]; if (steps > 5000) return null; }
      }
      if (goal(x, y)) return { dir: null, x, y, d: 0 };
      for (let i = 0; i < 4; i++) { const d = DIRS[keys[i]], nx = x + d[0], ny = y + d[1]; if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[ny * W + nx] >= 0 || !pass(nx, ny)) continue; seen[ny * W + nx] = seen[y * W + x] + 1; from[ny * W + nx] = i; q.push(nx, ny); }
    }
    return null;
  }
  const FOOD = it => { const d = LAI.ITEMS[it.id]; return d.food && (!d.can || t.C.has('canopener') || t.C.has('knife')); };
  function answer() {
    const q = t.ask(); if (!q) return;
    const c = q.choices.find(c => /^Use/.test(c.label)) || q.choices.find(c => /^Pick/.test(c.label)) || q.choices.find(c => /^Force/.test(c.label)) || q.choices.find(c => /^Kick/.test(c.label)) || q.choices[q.choices.length - 1];
    c.run(); if (t.ask()) t.S().ask = null;
  }
  function eat() {
    const items = t.C.bag().items.filter(FOOD).sort((a, b) => (LAI.ITEMS[a.id].id === 'spoiled') - (LAI.ITEMS[b.id].id === 'spoiled') || LAI.ITEMS[b.id].food - LAI.ITEMS[a.id].food);
    if (!items.length) return false; return t.bag().rules.eat(items[0]) !== false;
  }
  function treat() {
    const s = run().surv, items = t.C.bag().items;
    const tryUse = ids => { for (const id of ids) { const it = items.find(o => o.id === id); if (it && V().useText(it) && t.C.useItem(it)) return true; } return false; };
    if (s.wounds.some(w => w.k === 'cut' && !w.clean) && tryUse(['water'])) return true;
    if (s.wounds.some(w => w.k === 'cut' && !w.band) && tryUse(['bandage', 'ragbandage', 'firstaid', 'rags'])) return true;
    if ((s.inf && s.inf.known || s.wounds.some(w => w.k === 'infected')) && tryUse(['antibiotics'])) return true;
    if (s.wounds.some(w => w.k === 'arm' && !w.splint) && tryUse(['splint'])) return true;
    if (s.needs.health < 60 && !(s.fx.pain > 0) && tryUse(['firstaid', 'painkillers', 'willowTea'])) return true;
    if (s.needs.san < 35 && tryUse(['whiskey', 'cigarettes', 'pocketpixel', 'cassette'])) return true;
    return false;
  }
  function flee(aware) {
    const me = t.me(); let best = null, bd = -1;
    for (const k of ['up', 'down', 'left', 'right']) {
      const d = DIRS[k], x = me.x + d[0], y = me.y + d[1]; if (Z().at(x, y)) continue;
      const m = Math.min(...aware.map(z => Z().dist(z.x, z.y, x, y))); if (m > bd) { bd = m; best = k; }
    }
    // run while you can (B + direction), then walk: sneaking away would take twice as long
    const fx = run().surv.fx, canRun = !(fx.runCool > 0) && (fx.runLeft == null || fx.runLeft > 0);
    return best && A.step(best, canRun);
  }
  // the careful part: keep out of the cones and away from the dead you know about; the best melee weapon in hand
  function danger() {
    const bad = new Set(); Z().inSpace().filter(z => Z().visible(z) && z.k !== 'frozen').forEach(z => {
      Z().cone(z).forEach(c => bad.add(c[0] + ',' + c[1]));
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) bad.add((z.x + dx) + ',' + (z.y + dy));
    });
    return (x, y) => bad.has(x + ',' + y);
  }
  const DMG = id => { const m = LAF.MELEE[id]; return m ? (m[0] + m[1]) / 2 : 0; };
  function arm() {
    const items = t.C.bag().items, hand = items.find(o => o.hand), best = items.filter(o => LAF.MELEE[o.id] && (o.w == null || o.w > 0)).sort((a, b) => DMG(b.id) - DMG(a.id))[0];
    if (best && (!hand || !LAF.MELEE[hand.id] || DMG(best.id) > DMG(hand.id) || hand.w === 0)) { t.bag().rules.equip(best); return true; }
    return false;
  }
  // an unaware one nearby: get behind or beside it, sneaking, for a sure kill
  function hunt(st) {
    const me = t.me(), un = Z().inSpace().filter(z => Z().visible(z) && Z().unaware(z) && z.k !== 'frozen' && Z().dist(z.x, z.y, me.x, me.y) <= 8);
    if (st.log) st.log.push('hunt ' + un.map(z => z.x + ',' + z.y + z.d).join(' '));
    if (!un.length || run().surv.needs.health < 30) return false;
    const spots = new Map(); un.forEach(z => { const d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[z.d]; [[-d[0], -d[1]], [d[1], d[0]], [-d[1], -d[0]]].forEach(o => spots.set((z.x + o[0]) + ',' + (z.y + o[1]), z)); });
    const here = spots.get(me.x + ',' + me.y);
    if (here) { const dx = here.x - me.x, dy = here.y - me.y; A.face(dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up'); Z().pick = here.id; const tg = Z().target(); if (st.log) st.log.push('here ' + JSON.stringify(tg && { sure: tg.sure, id: tg.z.id, aw: tg.aware })); if (tg && tg.sure) { st.sure++; t.fightA(); return true; } return false; }
    const dg = danger(), go = route((x, y) => spots.has(x + ',' + y), (x, y) => dg(x, y) && !spots.has(x + ',' + y));
    if (st.log) st.log.push('go ' + JSON.stringify(go));
    if (go && go.dir && go.d <= 10) { if (A.step(go.dir, 'sneak')) return true; }
    return false;
  }
  // a full bag: drop what a careful looter wouldn't carry (keepsakes, finds, parts, spare tools, spoiled food)
  const KEEP = ['canopener', 'knife', 'lighter', 'flashlight', 'batteriesD', 'key', 'carkeys', 'water', 'rags', 'bike'];
  function lighten() {
    if (t.used() < t.cap()) return false;
    const it = t.C.bag().items.find(o => { const d = LAI.ITEMS[o.id]; if (o.hand || KEEP.includes(o.id)) return false; if (o.id === 'spoiled') return true; return !d.food && d.kind !== 'med' && d.kind !== 'weapon' && d.kind !== 'ammo' && !['bandage', 'ragbandage', 'firstaid', 'painkillers', 'antibiotics', 'splint', 'alcohol'].includes(o.id); });
    if (!it) return false; t.bag().rules.drop(it); return true;
  }
  function tick(st) {
    const r = run(), me = t.me(), s = r.surv, n = s.needs, tw = r.town, S = t.sec(), p = t.here();
    if (t.note()) A.closeNote();
    if (t.ask()) { answer(); return; }
    if (t.loot()) { A.takeAll(); t.S() && (t.loot() && LAG._t.act.takeAll()); return; }
    if (t.scr() !== 'map') t.go('map');
    // the dead first: run from three or more, fight one at a time, let it come to you
    const aware = Z().near(6).filter(z => !Z().unaware(z) && z.k !== 'frozen');
    const close = aware.filter(z => Z().dist(z.x, z.y, me.x, me.y) <= 3.2);
    // grabbed: hit it until it lets go. Unarmed: only sure kills, so walk away from any that has seen you
    if (Z().grabber()) { t.fightA(); return; }
    const hand = t.C.bag().items.find(o => o.hand), armed = hand && (LAF.MELEE[hand.id] || LAF.GUNS[hand.id]);
    const near5 = aware.filter(z => Z().dist(z.x, z.y, me.x, me.y) <= 5.2);
    if (close.length >= 3 || close.length >= 2 && n.health < 50 || near5.length && (n.health < 35 || !armed)) { st.fled++; if (flee(aware)) return; }
    const tg = Z().target();
    // swing at one that's after you, or a sure kill; an unaware one in front of you is better crept round
    if (tg && tg.z.k !== 'frozen' && (tg.sure || tg.aware)) { st.swings++; t.fightA(); return; }
    if (close.length) { t.spend(1, 0); return; }
    if (arm()) return;
    if (!t.darkness() && hunt(st)) return;
    // needs
    if (n.hunger < 55 && st.lastEat !== r.clock.min && eat()) { st.lastEat = r.clock.min; return; }
    if (treat()) return;
    if (lighten()) return;
    // night: indoors and wait it out
    const dark = t.darkness() > 0.5 || (r.clock.min > 60 * 18.5 && !p);
    if (dark) {
      if (p) { t.waitHours(1); return; }
      const near = route((x, y) => { const dp = S.doorAt[(y - 1) * 60 + x]; return dp && tw.marks[S.places[dp - 1].id] !== 'dangerous' && !st.bad[dp - 1]; });
      if (!near) { t.spend(10, 0); return; }
      if (near.dir) { if (!A.step(near.dir)) st.stuck++; return; }
      return enterAbove(st);
    }
    // day: loot, sneaking whenever one of them is in sight
    const quiet = Z().near(9).length > 0, step = d => A.step(d, !quiet ? false : Z().near(3).some(z => !Z().unaware(z)) ? true : 'sneak');
    if (p) {
      const ins = p.inside, todo = p.spots.map(si => S.spots[si]).filter(sp => !tw.spots[sp.id] && !st.skip[sp.id]);
      if (todo.length) {
        const adj = (x, y) => { for (const k of ['up', 'down', 'left', 'right']) { const d = DIRS[k]; const sp = todo.find(sp => x + d[0] >= sp.x && x + d[0] < sp.x + sp.w && y + d[1] >= sp.y && y + d[1] < sp.y + sp.h); if (sp) return { k, sp }; } return null; };
        const here = adj(me.x, me.y);
        if (here) { A.face(here.k); A.a(); if (t.ask()) answer(); if (t.loot()) A.takeAll(); if (!tw.spots[here.sp.id]) st.skip[here.sp.id] = (st.skip[here.sp.id] || 0) + 1 > 2 ? 9 : 0; return; }
        const go = route((x, y) => !!adj(x, y), danger()) || route((x, y) => !!adj(x, y));
        if (go && go.dir) { if (!step(go.dir)) st.stuck++; return; }
        // behind a locked door inside: open it
        const ld = ins.doors.find(d => d.lock >= 0 && !tw.locks[S.locks[d.lock].id]);
        if (ld && !st.tried[S.locks[ld.lock].id]) { st.tried[S.locks[ld.lock].id] = 1; A.lockMenu(ld.lock); answer(); return; }
        todo.forEach(sp => st.skip[sp.id] = 9); return;
      }
      st.done[p.id] = 1;
      const ex = ins.exit;
      if (me.x === ex.x && me.y === ex.y - 1) { A.leave(); return; }
      const out = route((x, y) => x === ex.x && y === ex.y - 1, danger()) || route((x, y) => x === ex.x && y === ex.y - 1);
      if (out && out.dir) { if (!step(out.dir)) st.stuck++; } else { A.leave(); }
      return;
    }
    const want = (x, y) => { const dp = S.doorAt[(y - 1) * 60 + x]; if (!dp) return false; const q = S.places[dp - 1]; return !st.done[q.id] && !st.bad[dp - 1] && tw.marks[q.id] !== 'looted' && tw.marks[q.id] !== 'dangerous'; };
    const next = route(want, danger()) || route(want);
    if (!next) {
      // this section is done: the other one, once
      if (!st.moved) { st.moved = 1; const ex = S.exits[0]; if (ex) { t.S().run.town.inside = -1; A.travel(ex.to, t.C.has('bike')); } return; }
      t.waitHours(1); return;
    }
    if (next.dir) { if (!step(next.dir)) st.stuck++; return; }
    enterAbove(st);
  }
  // standing below a door: go in, opening the lock first
  function enterAbove(st) {
    const me = t.me(), S = t.sec(), tw = run().town, dp = S.doorAt[(me.y - 1) * 60 + me.x]; if (!dp) return;
    const q = S.places[dp - 1];
    if (q.lock >= 0 && !tw.locks[S.locks[q.lock].id]) {
      st.picks[dp] = (st.picks[dp] || 0) + 1; if (st.picks[dp] > 4) { st.bad[dp - 1] = 1; return; }
      A.lockMenu(q.lock); answer(); return;
    }
    if (!A.step('up')) { st.bad[dp - 1] = 1; }
  }
  function bot(o) {
    t.make({ template: o.template, seed: o.seed, preset: o.preset });
    t.S().dice = StudioSeed.stream(StudioSeed.hash(o.seed + ':bot:' + o.i));
    A.closeNote();
    const st = { stuck: 0, fled: 0, swings: 0, sure: 0, skip: {}, done: {}, bad: {}, tried: {}, picks: {}, iter: 0 };
    let lastKey = '', same = 0;
    while (run() && run().clock.day <= o.maxDay && st.iter++ < 40000) {
      tick(st);
      if (!run()) break;
      const key = t.me().x + ',' + t.me().y + ',' + run().town.inside + ',' + run().clock.min;
      if (key === lastKey) { if (++same > 6) { t.spend(5, 0); same = 0; } } else same = 0;
      lastKey = key;
    }
    const D = t.S().dead;
    return run() ? { day: run().clock.day, alive: 1, kills: run().surv.fx.kills || 0, iter: st.iter, sure: st.sure } : { day: D.day, cause: D.cause, iter: st.iter, sure: st.sure };
  }
  return { t, A, run, Z, V, patch, street, clear, standOut, spawn, faceTo, snap, restore, fed, bot, route, tick };
};

module.exports = async function partC({ browser, fresh, report, SIZES, TEMPLATES, dist, only }) {
  // ---- the rules: fights, sneaking, a gunshot, a bite ----
  if (!only || only === 'rules') {
    const { ctx, page, errors } = await fresh({ zeds: true }), bad = [];
    await page.evaluate(`window.CK = (${HELP})()`);
    // one, two and four shamblers coming at a survivor with a bat and Melee 2, on Standard
    const odds = await page.evaluate(() => {
      const { t, A, run, Z, patch, clear, standOut, spawn, faceTo, snap, restore } = CK, out = {};
      t.make({ template: 'Luis', seed: 7, preset: 'standard' }); A.closeNote(); A.leave();
      const s = run().surv; s.skills.melee = 2; s.bag.items.forEach(o => delete o.hand); s.bag.items.push({ id: 'bat', n: 1, w: 100, hand: 1 });
      clear(); const p = patch(4, [t.me().x, t.me().y]); standOut(p[0], p[1], 'down');
      run().zeds.peace = 1; const base = snap();
      const RING = [[3, 0], [-3, 0], [0, 3], [0, -3], [2, 2], [-2, -2]];
      for (const n of [1, 2, 4]) {
        let deaths = 0, lost = 0, turns = 0, trials = 120;
        for (let k = 0; k < trials; k++) {
          restore(base); t.S().dice = StudioSeed.stream(StudioSeed.hash('odds:' + n + ':' + k));
          for (let i = 0; i < n; i++) { const z = spawn(p[0] + RING[i][0], p[1] + RING[i][1], { aw: 1, tx: { in: -1, x: p[0], y: p[1] } }); faceTo(z, p[0], p[1]); }
          let tt = 0;
          while (tt++ < 150 && run() && Z().inSec().length) { if (!t.fightA()) t.spend(1, 0); }
          if (!run()) deaths++; else lost += 100 - run().surv.needs.health;
          turns += tt;
        }
        out[n] = { deaths: Math.round(deaths / trials * 100), hpLost: Math.round(lost / Math.max(1, trials - deaths)), turns: Math.round(turns / trials) };
      }
      return out;
    });
    console.log(`     fights, bat and Melee 2 on Standard: 1 shambler: ${odds[1].deaths}% died, ${odds[1].hpLost} HP lost; 2: ${odds[2].deaths}% died, ${odds[2].hpLost} HP lost; 4: ${odds[4].deaths}% died, ${odds[4].hpLost} HP lost`);
    if (odds[1].deaths > 2 || odds[1].hpLost > 30) bad.push('one shambler is not easy: ' + JSON.stringify(odds[1]));
    if (odds[2].hpLost < 15 && odds[2].deaths < 5) bad.push('two shamblers are not a fight: ' + JSON.stringify(odds[2]));
    if (odds[4].deaths < 30) bad.push('four shamblers do not mean you run: ' + JSON.stringify(odds[4]));

    // a street of six shamblers: sneaking past by day, then walking it at night with the flashlight on
    const sneak = await page.evaluate(() => {
      const { t, A, run, Z, street, clear, standOut, spawn, snap, restore, fed } = CK, out = {};
      t.make({ template: 'June', seed: 11, preset: 'standard' }); A.closeNote(); A.leave(); clear(); run().zeds.peace = 1;
      const st = street(32); if (!st) return null;
      standOut(st[0], st[1], 'right'); const base = snap();
      for (const night of [0, 1]) {
        let aware = 0, trials = 30, through = 0, placed = 0;
        for (let k = 0; k < trials; k++) {
          restore(base); t.S().dice = StudioSeed.stream(StudioSeed.hash('sneak:' + night + ':' + k)); const r = t.S().dice;
          if (night) { const c = run().clock; t.pass(((22 * 60) - c.min + 1440) % 1440); run().town.flash = true; }
          fed();
          for (let i = 0; i < 6; i++) { const x = st[0] + 9 + Math.floor(i * 3.3), y = st[1] + (i % 2 ? 1 : -1) * (3 + r.int(2)); if (LAT.passOut(t.sec(), x, y)) spawn(x, y, { d: ['up', 'down', 'left', 'right'][r.int(4)] }); }
          // by day the careful way: sneak, and pick a way to the far end that keeps out of their cones (the cones are drawn),
          // waiting when there is none; at night just walk the street with the light on
          const noticed = new Set(), mark = () => run() && Z().inSec().forEach(z => { if (z.aw || z.tx) noticed.add(z.id); });
          const gx = st[0] + 30, gy = st[1];
          for (let turns = 0; turns < 200 && run() && t.me().x < gx; turns++) {
            if (night) { if (!A.step('right')) t.spend(1, 0); mark(); continue; }
            const cone = new Set(); Z().inSec().forEach(z => { Z().cone(z).forEach(c => cone.add(c[0] + ',' + c[1])); cone.add(z.x + ',' + z.y); });
            const near = (x, y) => Z().inSec().some(z => Math.abs(z.x - x) + Math.abs(z.y - y) <= 1);
            const go = CK.route((x, y) => x >= gx && Math.abs(y - gy) <= 3, (x, y) => cone.has(x + ',' + y) || near(x, y));
            const me = t.me(), tg = Z().target();
            // one that noticed you and reached you: fight it, one at a time
            if (tg && !Z().unaware(tg.z)) t.fightA();
            else if (go && go.dir) { if (!A.step(go.dir, 'sneak')) t.spend(1, 0); }
            else {
              // no safe way yet: step out of any cone you're in (back the way you came first), or keep still
              const out = ['left', 'up', 'down', 'right'].find(k => { const d = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[k], x = me.x + d[0], y = me.y + d[1]; return LAT.passOut(t.sec(), x, y) && !t.sec().doorAt[y * 60 + x] && !cone.has(x + ',' + y) && !near(x, y); });
              if (cone.has(me.x + ',' + me.y) && out) A.step(out, 'sneak'); else t.spend(1, 0);
            }
            mark();
          }
          placed += run() ? Z().inSec().length + Z().bodies().length : 6;
          aware += run() ? noticed.size : 6; if (run() && t.me().x >= gx) through++;
        }
        out[night ? 'night' : 'day'] = +(aware / trials).toFixed(1); out[night ? 'nightOf' : 'dayOf'] = +(placed / trials).toFixed(1); out[night ? 'nightThrough' : 'dayThrough'] = through + '/' + trials;
      }
      return out;
    });
    if (!sneak) bad.push('no open street found for the sneaking check');
    else {
      console.log(`     a street of shamblers: sneaking by day the careful way, ${sneak.day} of ${sneak.dayOf} noticed you on average (${sneak.dayThrough} got through); walking it at night with the flashlight, ${sneak.night} of ${sneak.nightOf} (${sneak.nightThrough} got through)`);
      // the Done when, measured: a careful sneaker gets through by day (fighting at most the odd one that turns round),
      // while the same street at night with the flashlight draws most of them
      const dayT = +sneak.dayThrough.split('/')[0] / 30, dayF = sneak.day / sneak.dayOf, nightF = sneak.night / sneak.nightOf;
      if (dayT < 0.8) bad.push('a careful sneaker does not get through by day: ' + sneak.dayThrough);
      if (nightF < 0.8 || nightF < dayF + 0.2) bad.push('the flashlight at night does not draw them: ' + sneak.night + ' of ' + sneak.nightOf);
    }

    // a gunshot in the middle of the section
    const gun = await page.evaluate(() => {
      const { t, A, run, Z, patch, clear, standOut, spawn } = CK;
      t.make({ template: 'Ray', seed: 21, preset: 'standard' }); A.closeNote(); A.leave(); clear(); run().zeds.peace = 1;
      const p = patch(1, [30, 30]); standOut(p[0], p[1], 'down');
      const r = t.S().dice, S = t.sec(); let n = 0;
      for (let g = 0; g < 4000 && n < 80; g++) { const x = 1 + r.int(58), y = 1 + r.int(58); if (!LAT.passOut(S, x, y) || S.doorAt[y * 60 + x] || Z().at(x, y) || Math.abs(x - p[0]) + Math.abs(y - p[1]) < 4) continue; spawn(x, y, { d: 'up' }); n++; }
      Z().turn(15);
      const all = Z().inSec(), d = z => Z().dist(z.x, z.y, p[0], p[1]);
      const heard = all.filter(z => z.heard || z.aw), within = r2 => all.filter(z => d(z) <= r2);
      return { n: all.length, heard: heard.length, far: Math.round(Math.max(0, ...heard.map(d))), in15: within(15).filter(z => z.heard || z.aw).length + '/' + within(15).length, past22: all.filter(z => d(z) > 22 && (z.heard || z.aw)).length };
    });
    console.log(`     a gunshot: ${gun.heard} of ${gun.n} heard it, the farthest ${gun.far} tiles off (${gun.in15} within 15 tiles; ${gun.past22} past 22)`);
    if (gun.far < 14 || gun.far > 24) bad.push('a gunshot does not reach about a third of the section: ' + JSON.stringify(gun));

    // B on the map: a tap turns sneaking on and off; held with a direction while one of them is close, it runs and leaves
    // sneaking as it was (Keegan, Dec 2, 2026)
    await page.evaluate(() => {
      const { t, A, run, clear, patch, standOut } = CK;
      t.make({ template: 'Ray', seed: 21, preset: 'standard' }); A.closeNote(); A.leave(); clear(); run().zeds.peace = 1;
      const p = patch(1, [30, 30]); standOut(p[0], p[1], 'right'); run().surv.fx.sneak = 0;
    });
    const bk = [];
    await page.keyboard.press('x'); bk.push(await page.evaluate(() => CK.run().surv.fx.sneak));
    await page.waitForTimeout(500); await page.keyboard.press('x'); bk.push(await page.evaluate(() => CK.run().surv.fx.sneak));
    const x0 = await page.evaluate(() => { const { t, spawn } = CK, me = t.me(); spawn(me.x - 2, me.y, { k: 'sham', aw: 1, d: 'right', tx: { in: -1, x: me.x, y: me.y } }); return me.x; });
    await page.waitForTimeout(500); await page.keyboard.down('x'); await page.keyboard.down('ArrowRight');
    let ran = false; for (let i = 0; i < 14; i++) { await page.waitForTimeout(50); ran = ran || await page.evaluate(() => CK.t.run0.on); } await page.keyboard.up('ArrowRight'); await page.keyboard.up('x'); await page.waitForTimeout(400);
    const after = await page.evaluate(() => ({ sneak: CK.run().surv.fx.sneak, x: CK.t.me().x, scr: CK.t.scr() }));
    console.log(`     B: tap on ${bk[0]}, tap off ${bk[1]}; held with a direction and one close: ran ${ran ? 'yes' : 'no'} ${after.x - x0} tiles, sneaking after ${after.sneak}`);
    if (bk[0] !== 1 || bk[1] !== 0) bad.push('a tap of B does not turn sneaking on and off: ' + bk);
    if (!ran || after.x - x0 < 2 || after.sneak) bad.push('B held with a direction does not run, or turns sneaking on: ' + JSON.stringify({ ran, after, x0 }));

    // an untreated bite that turns
    const bite = await page.evaluate(() => {
      const { t, A, run, V, clear, fed } = CK;
      t.make({ template: 'Denise', seed: 31, preset: 'standard' }); A.closeNote(); clear(); run().zeds.peace = 1;
      const s = run().surv, at = V().abs(); s.inf = { at, known: 0, bite: at };
      let h = 0, known = null;
      while (run() && h < 200) { fed(); run().surv.needs.san = 100; t.spend(60, 0, { fast: true }); h++; if (known == null && run() && run().surv.inf && run().surv.inf.known) known = h; }
      return { hours: h, known, cause: t.S().dead && t.S().dead.cause, scr: t.scr() };
    });
    console.log(`     an untreated bite: fever at ${bite.known} h, dead at ${bite.hours} h (${(bite.hours / 24).toFixed(1)} days, cause ${bite.cause}); then the screen is "${bite.scr}"`);
    if (bite.hours < 36 || bite.hours > 60) bad.push('a bite that turns does not kill in about 2 days: ' + bite.hours + ' h');
    if (bite.cause !== 'turned' || bite.scr !== 'dead') bad.push('death by the bite did not show the death screen as turned: ' + JSON.stringify(bite));
    const gone = await page.evaluate(() => localStorage.getItem('la.run'));
    if (gone) bad.push('la.run was not cleared on death');
    report('part C: fights, sneaking, a gunshot, a bite, death', [...bad, ...errors]);
    await ctx.close();
  }

  // ---- the fight screen at every size and SAN level: screenshots for the look check against mockup 10 ----
  if (!only || only === 'screens') for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h, zeds: true }), bad = [], shots = [];
    await page.evaluate(`window.CK = (${HELP})()`);
    // the two frames of mockup 10 (day: a fight with a bat; night: holding B with a machete behind an unaware trucker),
    // then the day frame at SAN 45 and 15 (grit, phantoms, fake marks; the real ones still readable)
    for (const [name, san, night] of [['fight-day', 72, 0], ['fight-night', 58, 1], ['fight-san45', 45, 0], ['fight-san15', 15, 0]]) {
      const r = await page.evaluate(([san, night]) => {
        const { t, A, run, Z, clear, spawn, faceTo, fed, patch } = CK;
        t.make({ template: 'Ray', seed: 7, preset: 'standard', season: 'Fall' }); A.closeNote(); A.leave(); clear(); run().zeds.peace = 1;
        const s = run().surv; s.bag.items.forEach(o => delete o.hand); s.bag.items.push({ id: night ? 'machete' : 'bat', n: 1, w: night ? 100 : 70, hand: 1 });
        const p = patch(2, [30, 26]); CK.standOut(p[0], p[1], 'right');
        const c = run().clock; t.pass(((night ? 23 * 60 + 39 : 14 * 60 + 14) - c.min + 1440) % 1440);
        fed(); s.fx.sneak = night ? 1 : 0; s.needs.san = san; s.needs.health = night ? 80 : 54; s.fx.low = 1; run().town.flash = false;
        const me = t.me(), S = t.sec(), open = (x, y) => LAT.passOut(S, x, y) && !S.doorAt[y * 60 + x] && !Z().at(x, y);
        const at = (dx, dy) => { for (let k = 0; k < 6; k++) { const x = me.x + dx + (k % 2 ? 0 : 0), y = me.y + dy - k; if (open(x, y)) return [x, y]; } return null; };
        const put = (pos, o, face) => { if (!pos) return null; const z = spawn(pos[0], pos[1], o); if (face) faceTo(z, me.x, me.y); return z; };
        if (night) {
          put([me.x + 1, me.y], { k: 'sham', role: 'trucker', d: 'right' });
          put(at(-3, -3), { k: 'sham', role: 'mail', d: 'right' }); put(at(5, -3), { k: 'sham', role: 'farmer', d: 'left' });
        } else {
          put([me.x + 1, me.y], { k: 'sham', role: 'mail', aw: 1, tx: { in: -1, x: me.x, y: me.y } }, 1);
          put(at(-3, -4), { k: 'fresh', role: 'kid', aw: 1, tx: { in: -1, x: me.x, y: me.y } }, 1);
          put(at(5, -4), { k: 'sham', role: 'farmer', aw: 1, tx: { in: -1, x: me.x, y: me.y } }, 1);
          put(at(-2, 2), { k: 'crawl', role: 'nurse', d: 'up' });
        }
        A.face('right'); Z().pick = Z().at(me.x + 1, me.y).id;
        if (night) t.spend(0, 1); else t.spend(1, 3);
        for (let i = 0; i < 3; i++) t.FD().turn();
        return { z: Z().near(9).length, sure: Z().target() && Z().target().sure };
      }, [san, night]);
      await page.evaluate(() => { const ts = document.querySelectorAll('.toast'); ts.forEach(x => x.remove()); });
      await page.waitForTimeout(3400);
      const file = `${name}-${w}x${h}.png`; shots.push(file);
      await page.locator('#cv').screenshot({ path: path.join(dist, file) });
      if (!r.z) bad.push(name + ': no zombies in sight for the screenshot');
      if (night && !r.sure) bad.push('night: the trucker with its back to you is not a sure kill');
    }
    report(`${w} x ${h}: the fight screen by day, at night and at SAN 45 and 15 (dist/${shots.join(', ')})`, [...bad, ...errors]);
    await ctx.close();
  }

  // ---- the tuning check: bot runs (spec 003, Done when) ----
  if (!only || only === 'bots') {
    const N = +(process.env.BOT_RUNS || 20), PRESETS = ['gentle', 'standard', 'harsh'], SEEDS = [1, 4242, 90210], MAXDAY = 14;
    const jobs = []; PRESETS.forEach(preset => SEEDS.forEach(seed => { for (let i = 0; i < N; i++) jobs.push({ preset, seed, i, template: TEMPLATES[i % TEMPLATES.length], maxDay: MAXDAY }); }));
    const results = [], errs = [], W = 6;
    await Promise.all(Array.from({ length: W }, async (_, w) => {
      const { ctx, page, errors } = await fresh({ zeds: true });
      await page.evaluate(`window.CK = (${HELP})()`);
      for (let j = w; j < jobs.length; j += W) {
        const o = jobs[j];
        try { results.push(Object.assign({}, o, await page.evaluate(o => CK.bot(o), o))); }
        catch (e) { errs.push(`bot ${o.preset} seed ${o.seed} run ${o.i}: ${e.message.split('\n')[0]}`); }
      }
      errs.push(...errors.slice(0, 3));
      await ctx.close();
    }));
    const bad = [...errs];
    const lines = [];
    PRESETS.forEach(preset => {
      const rs = results.filter(r => r.preset === preset), days = rs.map(r => r.alive ? MAXDAY + 1 : r.day).sort((a, b) => a - b);
      const med = days[Math.floor(days.length / 2)], causes = {};
      rs.filter(r => !r.alive).forEach(r => causes[r.cause] = (causes[r.cause] || 0) + 1);
      const per = SEEDS.map(seed => { const d = rs.filter(r => r.seed === seed).map(r => r.alive ? (MAXDAY + 1) + '+' : r.day); return `seed ${seed}: ${d.join(' ')}`; });
      lines.push(`${preset}: median day ${med}${days.length ? '' : ''}, ${rs.filter(r => r.alive).length} of ${rs.length} alive at day ${MAXDAY}; died of ${Object.keys(causes).map(k => k + ' ' + causes[k]).join(', ') || 'nothing'}`);
      per.forEach(p => lines.push('   ' + p));
      if (preset === 'standard' && rs.length) {
        const allEarly = rs.every(r => !r.alive && r.day <= 2), allLate = rs.every(r => r.alive || r.day > 10);
        if (allEarly) bad.push('every Standard bot died by day 2: bring it back before tuning');
        if (allLate) bad.push('every Standard bot lived past day 10: bring it back before tuning');
      }
    });
    lines.forEach(l => console.log('     ' + l));
    require('fs').writeFileSync(path.join(dist, 'bot-runs.txt'), lines.join('\n') + '\n\n' + JSON.stringify(results.map(r => [r.preset, r.seed, r.i, r.template, r.alive ? 'alive' : r.day, r.cause || ''])) + '\n');
    report(`the tuning check: ${N} bot runs per preset on 3 seeds (dist/bot-runs.txt)`, bad);
  }
};
module.exports.HELP = HELP;

// run on its own: node tools/check-c.js (after node tools/build.js), with ONLY=rules|screens|bots to run one part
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
  await module.exports({ browser, fresh, report, SIZES: [[320, 480], [375, 550], [375, 667]], TEMPLATES: ['Rita', 'Dale', 'June', 'Ray', 'Denise', 'Hank', 'Tommy', 'Kayla', 'Earl', 'Luis', 'Marcy', 'Kevin'], dist: path.join(__dirname, '..', 'dist'), only: process.env.ONLY });
  await browser.close(); process.exit(failed ? 1 : 0);
})();
