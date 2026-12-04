// Life After: the hideout (spec 004). Claiming a building, the builds and their wear, fixing and stripping, storage
// crates, cooking, sleep and waking, the night's attack roll, attacks played turn by turn with their twists, attacks
// settled in one line, attacks while you're away, and the big moments for the death screen. The drawing and the
// screens are in src/hideout-draw.js. window.LAHO.
//
//   var H = LAHO.make(C)   C: the game's helpers (see game.js, "THE HIDEOUT")
//
// Saved in la.run (spec 004, Wiring):
//   run.hide    {key, sec, pi, since, nights, last, day: {noise, shots, light, smoke}, pend: {at, n, pct} | null,
//                attack: {...} | null, report: {...} | null}   the claimed hideout, and the night's attack
//   run.places  {sec:pi: {builds: [{k, op | x, y, hp, used, items, on}]}}   builds stay in a building you leave
//   run.moments [{day, text}]   the big moments
(function () {
  var IT = LAI.ITEMS, T = 16;
  var DIRS = StudioMove.DIRS;

  // ---------------- the builds (spec 004, 2) ----------------
  // where: 'open' (a door or window), 'win' (a window only), 'floor'. bench: needs a workbench. big: halved for the
  // construction worker. small: halved by Steady Hands. hp: board health.
  var BUILDS = [
    { k: 'board', name: 'Board-up', parts: [['wood', 2], ['nails', 4]], tools: ['hammer'], min: 30, bench: 1, big: 1, where: 'open', hp: 40, text: 'Blocks this {w}: 40 health.' },
    { k: 'block', name: 'Crate block', parts: [['wood', 3], ['nails', 4]], tools: ['hammer'], min: 30, bench: 1, big: 1, where: 'glass', hp: 40, text: 'Glass can\'t be boarded. A crate across it holds 40.' },
    { k: 'alarm', name: 'Can alarm', parts: [['cans', 3], ['rope', 1]], alt: [['canalarm', 1]], min: 15, small: 1, where: 'open', text: 'Wakes you when something touches it.' },
    { k: 'covers', name: 'Blackout covers', parts: [['rags', 2], ['nails', 4]], min: 30, small: 1, where: 'win', text: 'No light shows from this window at night.' },
    { k: 'spikes', name: 'Spike trap', parts: [['wood', 2], ['nails', 4]], min: 60, bench: 1, big: 1, where: 'open', text: 'Hurts the first one through for 15. Reset: 10 min.' },
    { k: 'fire', name: 'Fire trap', parts: [['firebomb', 1], ['rope', 1]], min: 30, small: 1, where: 'open', text: 'Burns this way in for 5 turns when one comes through.' },
    { k: 'workbench', name: 'Workbench', parts: [['wood', 4], ['nails', 4]], tools: ['hammer'], min: 120, big: 1, where: 'floor', w: 2, text: 'Needed for the big builds.' },
    { k: 'bed', name: 'Real bed', parts: [['mattress', 1], ['wood', 2]], min: 60, where: 'floor', h: 2, text: 'Sleep heals 15 a night here, and lifts SAN more.' },
    { k: 'crate', name: 'Storage crate', parts: [['wood', 3], ['nails', 4]], min: 30, bench: 1, big: 1, where: 'floor', text: '12 slots of storage.' },
    { k: 'stove', name: 'Stove', parts: [['metal', 4], ['pipe', 1]], min: 120, bench: 1, big: 1, where: 'floor', text: 'Cook canned meals warm, with small smoke.' },
    { k: 'radio', name: 'Radio corner', parts: [['radio', 1], ['batteriesD', 1]], min: 30, small: 1, where: 'floor', text: 'Plays a mixtape for the whole hideout.' }
  ];
  var BY = {}; BUILDS.forEach(function (b) { BY[b.k] = b; });
  var OPEN_KINDS = ['board', 'block', 'alarm', 'covers', 'spikes', 'fire'];
  var CRATE_SLOTS = 12;
  // spec 004, 5: the night's odds
  var ODDS = { base: 5, noise: 5, shot: 10, light: 10, stove: 3, fire: 8, night: 2, cap: 60 };
  var PRESET_K = { gentle: 0.5, standard: 1, harsh: 1.5 };
  var NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve'];

  function make(C) {
    var H = { BUILDS: BUILDS, BY: BY, ODDS: ODDS, CRATE_SLOTS: CRATE_SLOTS };
    function run() { return C.run(); }
    function hide() { return run().hide; }
    function T0() { return run().town; }
    function abs() { var c = run().clock; return (c.day - 1) * 1440 + c.min; }
    function dice() { return C.dice(); }
    function trait(id) { return C.trait(id); }
    function stats() { return run().stats = run().stats || { rolls: 0, pctSum: 0, attacks: 0, settled: 0, played: 0, away: 0 }; }
    function cap1(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

    // ---------------- places, openings ----------------
    function keyOf(sec, pi) { return sec + ':' + pi; }
    function placeOf(sec, pi) { return C.town()[sec].places[pi]; }
    H.key = keyOf;
    function rec(sec, pi, make) { var P = run().places = run().places || {}, k = keyOf(sec, pi); if (!P[k] && make) P[k] = { builds: [] }; return P[k] || null; }
    H.rec = rec;
    function hereRec(make) { var t = T0(); return t.inside >= 0 ? rec(t.sec, t.inside, make) : null; }
    H.isHide = function (sec, pi) { var h = hide(); return !!(h && h.sec === sec && h.pi === pi); };
    H.inHide = function () { var t = T0(); return t && t.inside >= 0 && H.isHide(t.sec, t.inside); };
    // the doors and windows of a building: the way out at the bottom, and the windows you can reach in the top wall
    var opCache = {};
    function opens(sec, pi) {
      var ck = run().seed + ':' + run().preset + ':' + keyOf(sec, pi); if (opCache[ck]) return opCache[ck];
      var pl = placeOf(sec, pi), ins = pl.inside, out = [], ex = ins.exit, home = pl.kind === 'home';
      var free = function (x, y) { return x >= 0 && x < ins.W && LAT.passIn(ins, x, y) && !ins.spotAt[y * ins.W + x] && !(ex.x === x && ex.y === y); };
      LA.windows(pl).forEach(function (w) {
        var k = Math.floor((w.wx + 12) / T), sx = [k, k - 1, k + 1].filter(function (x) { return free(x, 2); })[0];
        if (sx == null) return;
        var room = ins.rooms.filter(function (r) { return sx >= r.x && sx < r.x + r.w && 2 >= r.y && 2 < r.y + r.h; })[0];
        var rn = room && { kitchen: 'Kitchen', bedroom: 'Bedroom', living: 'Front room', bath: 'Bathroom', garage: 'Garage', office: 'Office', nave: 'Church', room: 'Room', cafeteria: 'Cafeteria', library: 'Library', classroom: 'Classroom', back: 'Back room', floor: 'Store' }[room.type];
        out.push({ id: 'w' + w.i, kind: 'win', wx: w.wx, x: sx, y: 2, glass: pl.kind === 'gas' && !(room && room.type === 'back'), name: (rn ? rn + ' window' : 'Window') });
      });
      // two windows in one room: the second is the far one
      var seen = {}; out.forEach(function (o) { if (seen[o.name]) o.name = o.name.replace(' window', ' window, far'); seen[o.name] = 1; });
      out.push({ id: 'door', kind: 'door', x: ex.x, y: ex.y - 1, ex: ex, name: home ? 'Front door' : 'Door' });
      return (opCache[ck] = out);
    }
    H.opens = opens;
    function opById(sec, pi, id) { return opens(sec, pi).filter(function (o) { return o.id === id; })[0]; }
    function buildsAt(sec, pi, op) { var r = rec(sec, pi); return r ? r.builds.filter(function (b) { return b.op === op; }) : []; }
    function board(sec, pi, op) { return buildsAt(sec, pi, op).filter(function (b) { return b.k === 'board' || b.k === 'block'; })[0] || null; }
    H.board = board; H.buildsAt = buildsAt;
    function floorBuild(sec, pi, x, y) {
      var r = rec(sec, pi); if (!r) return null;
      for (var i = 0; i < r.builds.length; i++) { var b = r.builds[i]; if (b.op) continue; var d = BY[b.k]; if (x >= b.x && x < b.x + (d.w || 1) && y >= b.y && y < b.y + (d.h || 1)) return b; }
      return null;
    }
    H.floorBuild = floorBuild;
    function hasBuild(sec, pi, k) { var r = rec(sec, pi); return !!(r && r.builds.some(function (b) { return b.k === k; })); }
    H.hasBuild = hasBuild;
    // steps blocked by a build: floor builds for everyone; a boarded way in for the dead (you can squeeze past your own,
    // except when they're at it)
    H.solid = function (sec, inn, x, y, who) {
      if (!run() || !run().places) return false;
      if (inn >= 0) {
        if (floorBuild(sec, inn, x, y)) return true;
        var ex = placeOf(sec, inn).inside.exit;
        if (who === 'z' && ex.x === x && ex.y === y) { var b = board(sec, inn, 'door'); if (b && b.hp > 0) return true; }
        if (who === 'me' && ex.x === x && ex.y === y) { var a = run().hide && run().hide.attack; if (a && H.isHide(sec, inn) && a.out.some(function (o) { return o.op === 'door'; })) return true; }
        return false;
      }
      if (who !== 'z') return false;
      var Sx = C.town()[sec], dp = Sx.doorAt[y * 60 + x];
      if (dp) { var b2 = board(sec, dp - 1, 'door'); if (b2 && b2.hp > 0) return true; }
      return false;
    };

    // ---------------- parts: from the bag, then from the hideout's crates ----------------
    function crates() { var r = hereRec(); return r ? r.builds.filter(function (b) { return b.k === 'crate'; }) : []; }
    function have(id) { var n = C.count(id); if (H.inHide()) crates().forEach(function (b) { b.items.forEach(function (it) { if (it.id === id) n += it.n; }); }); if (id === 'mattress' && run().surv.fx.drag) n++; return n; }
    H.have = have;
    function use(id, n) {
      if (id === 'mattress' && run().surv.fx.drag) { run().surv.fx.drag = 0; n--; }
      while (n > 0 && C.take1(id)) n--;
      if (n > 0 && H.inHide()) crates().forEach(function (b) { for (var i = b.items.length - 1; i >= 0 && n > 0; i--) { var it = b.items[i]; if (it.id !== id) continue; var k = Math.min(n, it.n); it.n -= k; n -= k; if (!it.n) b.items.splice(i, 1); } });
    }
    function partsOf(d) { return d.alt && have(d.alt[0][0]) >= d.alt[0][1] ? d.alt : d.parts; }
    H.partsOf = partsOf;

    // ---------------- claiming (spec 004, 1) ----------------
    H.canClaim = function () {
      var t = T0(); if (!t || t.inside < 0) return null;
      if (H.inHide()) return null;
      var zs = run().zeds ? run().zeds.list.filter(function (z) { return z.sec === t.sec && z.in === t.inside; }) : [];
      if (zs.length) return { why: 'One of them is in here.' };
      return { ok: 1, name: placeOf(t.sec, t.inside).name };
    };
    H.claim = function () {
      var t = T0(), old = hide(), pl = placeOf(t.sec, t.inside);
      run().hide = { key: keyOf(t.sec, t.inside), sec: t.sec, pi: t.inside, since: run().clock.day, nights: 0, last: -1, day: { noise: 0, shots: 0, light: 0, smoke: 0 }, pend: old ? old.pend : null, attack: null, report: null };
      rec(t.sec, t.inside, true);
      C.moment(old ? 'Moved to ' + pl.name + '.' : 'Claimed ' + pl.name + '.');
      C.note('claim', 'This is mine now. ' + pl.name + '. Board it up, find a bed, keep quiet.');
      C.toast(old ? 'You move in. ' + pl.name + ' is your hideout now.' : pl.name + ' is your hideout now.', 2600);
      C.save();
    };

    // ---------------- where you'd build: the window, door or floor tile you face ----------------
    H.spot = function () {
      var t = T0(); if (!H.inHide()) return null;
      var me = C.me, sec = t.sec, pi = t.inside, pl = placeOf(sec, pi), ins = pl.inside, a = StudioMove.ahead(me);
      var op = opens(sec, pi).filter(function (o) { return o.x === me.x && o.y === me.y && (o.kind === 'win' ? me.dir === 'up' : me.dir === 'down'); })[0];
      if (op) return { op: op, name: op.name };
      var fx = a[0], fy = a[1], fb = floorBuild(sec, pi, fx, fy);
      if (fb) return { build: fb, name: BY[fb.k].name };
      if (floorOK(sec, pi, fx, fy, 1, 1)) return { x: fx, y: fy, name: roomName(ins, fx, fy) + ' floor' };
      return null;
    };
    function roomName(ins, x, y) {
      var r = ins.rooms.filter(function (q) { return x >= q.x && x < q.x + q.w && y >= q.y && y < q.y + q.h; })[0];
      return r ? ({ kitchen: 'Kitchen', bedroom: 'Bedroom', living: 'Front room', bath: 'Bathroom', garage: 'Garage', nave: 'Church', office: 'Office', pantry: 'Pantry', room: 'Room', back: 'Back room', floor: 'Store', hall: 'Hall', shed: 'Shed', cafeteria: 'Cafeteria', library: 'Library' }[r.type] || 'The') : 'The';
    }
    function floorOK(sec, pi, x, y, w, h) {
      var pl = placeOf(sec, pi), ins = pl.inside, ex = ins.exit, ops = opens(sec, pi);
      for (var dy = 0; dy < h; dy++) for (var dx = 0; dx < w; dx++) {
        var X = x + dx, Y = y + dy;
        if (X < 0 || Y < 0 || X >= ins.W || Y >= ins.H || !LAT.passIn(ins, X, Y) || ins.spotAt[Y * ins.W + X] || ins.doorAt[Y * ins.W + X]) return false;
        if (ins.t[Y * ins.W + X] === LAT.F.IDOOR || ex.x === X && ex.y === Y) return false;
        // the way in and the tile in front of it stay clear, so nothing is walled in
        if (ops.some(function (o) { return o.x === X && (o.y === Y || o.y + (o.kind === 'win' ? 1 : -1) === Y); })) return false;
        if (floorBuild(sec, pi, X, Y) || C.me.x === X && C.me.y === Y) return false;
        if (run().zeds && run().zeds.list.some(function (z) { return z.sec === sec && z.in === pi && z.x === X && z.y === Y; })) return false;
      }
      // and it mustn't wall off any part of the floor from the way in
      return reach(sec, pi, null) - w * h === reach(sec, pi, [x, y, w, h]);
    }
    // how many floor tiles you can walk to from inside the door, with a build's footprint in the way or not
    function reach(sec, pi, fp) {
      var ins = placeOf(sec, pi).inside, W = ins.W, ex = ins.exit, seen = new Uint8Array(W * ins.H), q = [ex.x, ex.y - 1], n = 0;
      var ok = function (x, y) { return x >= 0 && y >= 0 && x < W && y < ins.H && LAT.passIn(ins, x, y) && !ins.spotAt[y * W + x] && !floorBuild(sec, pi, x, y) && !(fp && x >= fp[0] && x < fp[0] + fp[2] && y >= fp[1] && y < fp[1] + fp[3]); };
      if (!ok(q[0], q[1])) return 0;
      seen[q[1] * W + q[0]] = 1;
      for (var i = 0; i < q.length; i += 2) {
        n++;
        for (var k in DIRS) { var nx = q[i] + DIRS[k][0], ny = q[i + 1] + DIRS[k][1]; if (ok(nx, ny) && !seen[ny * W + nx]) { seen[ny * W + nx] = 1; q.push(nx, ny); } }
      }
      return n;
    }
    // what can be built at a spot, and what each is missing
    H.options = function (sp) {
      var t = T0(), sec = t.sec, pi = t.inside, out = [];
      if (!sp || sp.build) return out;
      var here = sp.op ? buildsAt(sec, pi, sp.op.id) : [];
      BUILDS.forEach(function (d) {
        if (sp.op) {
          if (d.where === 'floor') return;
          if (d.where === 'win' && sp.op.kind !== 'win') return;
          if (d.k === 'board' && sp.op.glass) return;
          if (d.where === 'glass' && !sp.op.glass) return;
          if (here.some(function (b) { return b.k === d.k || (d.k === 'board' || d.k === 'block') && (b.k === 'board' || b.k === 'block'); })) return;
        } else if (d.where !== 'floor') return;
        out.push(H.status(d, sp));
      });
      return out;
    };
    H.status = function (d, sp) {
      var t = T0(), sec = t.sec, pi = t.inside, parts = partsOf(d), miss = [], chips = [];
      parts.forEach(function (p) { var n = have(p[0]); chips.push({ id: p[0], need: p[1], have: n }); if (n < p[1]) miss.push(IT[p[0]] ? IT[p[0]].name.toLowerCase() : p[0]); });
      (d.tools || []).forEach(function (id) { var n = have(id); chips.push({ id: id, tool: 1, have: n }); if (!n) miss.push('a ' + IT[id].name.toLowerCase()); });
      var bench = d.bench && !hasBuild(sec, pi, 'workbench') && !C.V.can('Jury-rig');
      if (bench) miss.push('a workbench');
      var o = sp && !sp.op ? origin(d, sp) : null, room = o && !floorOK(sec, pi, o[0], o[1], d.w || 1, d.h || 1);
      if (room) miss.push(d.w ? 'room for it (2 tiles wide)' : 'room for it (2 tiles long)');
      return { d: d, chips: chips, miss: miss, can: !miss.length, min: H.time(d), bench: !!d.bench && !C.V.can('Jury-rig') };
    };
    // a build two tiles big runs away from you from the tile you face
    function origin(d, sp) { var dir = C.me.dir; return [sp.x - (dir === 'left' ? (d.w || 1) - 1 : 0), sp.y - (dir === 'up' ? (d.h || 1) - 1 : 0)]; }
    H.time = function (d) {
      var m = d.min;
      if (d.big && run().surv.job === 'construction') m = Math.ceil(m / 2);
      if (d.small && trait('steadyHands')) m = Math.ceil(m / 2);
      return m;
    };
    // make it: the time passes (you stop if one comes into sight), the parts are used, the build stands
    H.make = function (d, sp) {
      var t = T0(), sec = t.sec, pi = t.inside, st = H.status(d, sp);
      if (!st.can) { C.toast('You need ' + st.miss[0] + '.'); return false; }
      var r = C.spend(st.min, 2, { stop: true });
      if (!run()) return false;
      if (!r.done) { C.toast('You stop. Something\'s coming.'); C.save(); return false; }
      partsOf(d).forEach(function (p) { use(p[0], p[1]); });
      var b = { k: d.k };
      if (sp.op) b.op = sp.op.id; else { var o = origin(d, sp); b.x = o[0]; b.y = o[1]; }
      if (d.hp) b.hp = d.hp;
      if (d.k === 'crate') b.items = [];
      if (d.k === 'radio') b.charge = IT.radio.hours * 60;
      rec(sec, pi, true).builds.push(b);
      C.V.used('fixing');
      C.note('build', 'I built something. It\'s starting to feel like a place.');
      C.toast(d.name + ' done. (' + st.min + ' min)');
      C.save(); return true;
    };
    // fix a board: 10 minutes and a nail, +15, up to 40 (spec 004, 2)
    H.fixable = function (b) { return b && (b.k === 'board' || b.k === 'block') && b.hp < 40; };
    H.fix = function (b, inAttack) {
      if (!have('nails')) { C.toast('You need a nail.'); return false; }
      if (!have('hammer')) { C.toast('You need a hammer.'); return false; }
      if (!inAttack) { var r = C.spend(10, 2, { stop: true }); if (!run()) return false; if (!r.done) { C.toast('You stop. Something\'s coming.'); return false; } }
      use('nails', 1); var was = b.hp; b.hp = Math.min(40, Math.max(0, b.hp) + 15);
      C.V.used('fixing');
      if (!inAttack) { C.toast('You nail it tight. ' + Math.round(was) + ' to ' + b.hp + '.'); C.save(); }
      return true;
    };
    // strip a build: 15 minutes, half its parts back (a crate's things go on the floor)
    H.strip = function (b) {
      var t = T0(), r0 = rec(t.sec, t.inside), d = BY[b.k];
      var r = C.spend(15, 2, { stop: true }); if (!run()) return false;
      if (!r.done) { C.toast('You stop. Something\'s coming.'); return false; }
      r0.builds.splice(r0.builds.indexOf(b), 1);
      var back = [];
      partsOf(d).forEach(function (p) { var n = Math.floor(p[1] / 2); if (p[0] === 'mattress' || p[0] === 'radio' || p[0] === 'pipe') n = p[1]; if (n) back.push({ id: p[0], n: n }); });
      back.forEach(function (it) { var got = it.id === 'mattress' ? 0 : C.give(it); if (got < it.n) C.drop({ id: it.id, n: it.n - got }); });
      if (b.items) b.items.forEach(function (it) { C.drop(it); });
      C.toast('You take the ' + d.name.toLowerCase() + ' apart.' + (back.length ? ' You keep ' + back.map(function (it) { return it.n + ' ' + IT[it.id].name.toLowerCase(); }).join(', ') + '.' : ''));
      C.save(); return true;
    };
    H.resetSpikes = function (b) { var r = C.spend(10, 1, { stop: true }); if (!run()) return; if (!r.done) { C.toast('You stop. Something\'s coming.'); return; } b.used = 0; C.toast('The spikes are set again.'); C.save(); };

    // ---------------- storage crates (spec 004, 8) ----------------
    function slotsIn(list) { return list.reduce(function (n, it) { return n + IT[it.id].slots; }, 0); }
    H.crateRoom = function (b) { return CRATE_SLOTS - slotsIn(b.items); };
    H.toCrate = function (b, it, all) {
      var d = IT[it.id], n = all ? it.n : 1, room = H.crateRoom(b);
      if (room < d.slots) { C.toast('The crate is full.'); return false; }
      var moved = 0;
      if (d.stack > 1 && it.w == null) b.items.forEach(function (s) { if (moved < n && s.id === it.id && s.n < d.stack) { var k = Math.min(d.stack - s.n, n - moved); s.n += k; moved += k; } });
      while (moved < n && H.crateRoom(b) >= d.slots) { var k2 = Math.min(d.stack, n - moved), o = Object.assign({}, it, { n: k2 }); delete o.hand; delete o.lit; b.items.push(o); moved += k2; }
      var bg = C.bag(), i = bg.items.indexOf(it);
      it.n -= moved; if (it.n <= 0 && i >= 0) bg.items.splice(i, 1);
      if (it.id === 'flashlight' && T0().flash && !C.has('flashlight')) T0().flash = false;
      C.save(); return moved > 0;
    };
    H.toBag = function (b, it) {
      var got = C.give(Object.assign({}, it));
      if (!got) { C.toast('No room in your bag.'); return false; }
      it.n -= got; if (it.n <= 0) b.items.splice(b.items.indexOf(it), 1);
      C.save(); return true;
    };

    // ---------------- cooking (spec 004, 3) ----------------
    // a canned meal eaten warm: +5 hunger and +3 SAN (Comfort food at Cooking 5: +8). A stove makes small smoke; an
    // open fire (rags and scrap wood, 15 minutes) makes big smoke. The line cook can cook on a lit torch too.
    H.stoveNear = function () {
      if (!H.inHide()) return null; var t = T0(), r = hereRec(); if (!r) return null;
      return r.builds.filter(function (b) { return b.k === 'stove' && Math.abs(b.x - C.me.x) <= 1 && Math.abs(b.y - C.me.y) <= 1; })[0] || null;
    };
    H.cookHow = function () {
      if (H.stoveNear()) return 'stove';
      if (run().surv.job === 'cook' && T0().torch) return 'torch';
      if (C.has('rags') && C.has('wood') && C.has('lighter')) return 'fire';
      return null;
    };
    H.cook = function (it) {
      var d = IT[it.id], how = H.cookHow(), sv = run().surv;
      if (!d.can) return false;
      if (!how) { C.toast('You need a stove, or rags, scrap wood and a lighter for a fire.'); return false; }
      if (!C.has('canopener') && !C.has('knife')) { C.toast('You need a can opener or a knife to open it.'); return false; }
      if (how === 'fire') { C.take1('rags'); C.take1('wood'); }
      C.takeItem(it);
      var up = C.V.can('Comfort food') ? 8 : 3;
      sv.needs.hunger = Math.min(100, sv.needs.hunger + d.food + 5); C.V.san(up); C.V.comfort(); C.V.used('cooking');
      var h = hide(), near = h && h.sec === T0().sec && nearHide(T0().inside >= 0 ? placeOf(T0().sec, T0().inside).door : { x: C.me.x, y: C.me.y }, 20);
      if (h && near && C.dark() < 0.5) h.day.smoke += how === 'stove' ? ODDS.stove : how === 'fire' ? ODDS.fire : 0;
      if (h && how === 'fire' && C.dark() > 0.5 && H.inHide() && uncovered()) h.day.light = 1;
      if (how === 'stove') { var st = H.stoveNear(); st.lit = 30; }
      C.toast('You eat it hot. Hunger +' + (d.food + 5) + ', SAN +' + up + '.' + (how === 'fire' ? ' The fire smokes.' : ''));
      C.spend(15, how === 'fire' ? 3 : 0);
      if (run()) C.save(); return true;
    };
    function nearHide(pos, r) { var h = hide(), pl = placeOf(h.sec, h.pi); return Math.abs(pl.door.x - pos.x) + Math.abs(pl.door.y - pos.y) <= r * 1.2 && Math.hypot(pl.door.x - pos.x, pl.door.y - pos.y) <= r; }
    function uncovered() { var h = hide(); return opens(h.sec, h.pi).some(function (o) { return o.kind === 'win' && !buildsAt(h.sec, h.pi, o.id).some(function (b) { return b.k === 'covers' || b.k === 'board' && b.hp > 0 || b.k === 'block' && b.hp > 0; }); }); }
    H.uncovered = uncovered;

    // ---------------- after each world turn: noise, gunshots and light near the hideout (spec 004, 5) ----------------
    H.heard = function (base) {
      var h = hide(), t = T0(); if (!h || !base || h.sec !== t.sec) return;
      var pos = t.inside >= 0 ? placeOf(t.sec, t.inside).door : { x: C.me.x, y: C.me.y };
      if (!nearHide(pos, 20)) return;
      if (base >= 15) h.day.shots++; else if (base >= 6) h.day.noise++;
    };
    H.lightCheck = function () {
      var h = hide(), t = T0(); if (!h || h.day.light || C.dark() < 0.5 || !H.inHide()) return;
      var st = hereRec().builds.filter(function (b) { return b.k === 'stove' && b.lit > 0; })[0];
      if ((t.flash || t.torch || st) && uncovered()) h.day.light = 1;
    };
    // the clock moved: the radio corner plays a mixtape while you're home; a stove's fire dies down
    H.passed = function (min) {
      var h = hide(); if (!h) return;
      var r = rec(h.sec, h.pi); if (!r) return;
      r.builds.forEach(function (b) { if (b.lit > 0) b.lit = Math.max(0, b.lit - min); });
      if (!H.inHide()) return;
      var rd = r.builds.filter(function (b) { return b.k === 'radio'; })[0];
      if (rd && rd.charge > 0 && (C.has('mixtape') || crates().some(function (c) { return c.items.some(function (it) { return it.id === 'mixtape'; }); }))) {
        var u = Math.min(min, rd.charge); rd.charge -= u; rd.on = 1; C.V.san(2 * u / 60); C.V.comfort();
        if (rd.charge <= 0) { rd.on = 0; if (C.take1('batteriesD')) rd.charge = IT.radio.hours * 60; else C.toast('The radio\'s batteries die.'); }
      } else if (rd) rd.on = 0;
    };

    // ---------------- the night's roll (spec 004, 5) ----------------
    H.odds = function () {
      var h = hide(); if (!h) return null;
      var d = h.day, parts = [['Base', ODDS.base]];
      if (d.noise) parts.push(['Noise near home ×' + d.noise, ODDS.noise * d.noise]);
      if (d.shots) parts.push(['Gunshots ×' + d.shots, ODDS.shot * d.shots]);
      if (d.light) parts.push(['Light at a window', ODDS.light]);
      if (d.smoke) parts.push(['Smoke by day', d.smoke]);
      if (h.nights) parts.push(['Nights in a row ×' + h.nights, ODDS.night * h.nights]);
      var raw = parts.reduce(function (n, p) { return n + p[1]; }, 0), pct = Math.min(ODDS.cap, raw) * (PRESET_K[run().preset] || 1);
      return { pct: Math.round(pct * 10) / 10, raw: raw, parts: parts };
    };
    // at midnight (the day that ended is in h.day)
    H.midnight = function () {
      var h = hide(); if (!h) return;
      var home = H.inHide();
      var o = H.odds(), roll = dice().next() * 100;
            stats().rolls++; stats().pctSum += o.pct;
      h.lastOdds = o.pct;
      if (roll < o.pct && !h.pend && !h.attack) {
        var n = 2 + dice().int(5) + Math.floor(Math.max(0, o.pct - 20) / 10);
        if (run().preset === 'gentle') n = Math.max(2, n - 1); // Keegan, Dec 4: attacks a little easier on Gentle
        h.pend = { at: abs() + dice().int(240), n: n, pct: o.pct };
        stats().attacks++;
      }
      // a night here counts toward nights in a row; a night away breaks the run
      h.nights = home ? h.nights + 1 : 0;
      if (home && !run().seen.firstNight) { run().seen.firstNight = 1; C.note('night', 'First night in my own place. Every sound is someone at the door.'); }
      h.day = { noise: 0, shots: 0, light: 0, smoke: 0 };
    };
    // is the attack here? Called after each world turn and while you sleep
    H.due = function () {
      var h = hide(); if (!h || !h.pend || h.attack) return false;
      if (abs() < h.pend.at) return false;
      var p = h.pend; h.pend = null;
      if (!H.inHide()) { away(p.n); return false; }
      return start(p.n, p.pct);
    };

    // ---------------- an attack (spec 004, 6) ----------------
    var KINDS = ['sham', 'sham', 'sham', 'fresh'];
    var TOUGH = { gentle: 0.8, standard: 1, harsh: 1.3 };
    function attacker(op) {
      var k = KINDS[dice().int(4)], hpR = k === 'fresh' ? [20, 28] : [24, 34], hp = Math.round((hpR[0] + dice().int(hpR[1] - hpR[0] + 1)) * (TOUGH[run().preset] || 1));
      return { id: 'a' + dice().int(1e6), k: k, role: dice().int(8), v: dice().int(1 << 16), hp: hp, max: hp, op: op };
    }
    // the dead pick a way in: doors and windows, more of them at the door
    function spread(n, sec, pi) {
      var ops = opens(sec, pi), out = [];
      for (var i = 0; i < n; i++) { var r = dice().int(ops.length + 1), op = r >= ops.length ? 'door' : ops[r].id; out.push(attacker(op)); }
      return out;
    }
    function opName(sec, pi, id) { var o = opById(sec, pi, id); return o ? o.name.toLowerCase() : 'door'; }
    function the(sec, pi, id) { return 'the ' + opName(sec, pi, id); }
    // every way in is boarded or trapped, 3 or fewer, every board at 20 or more: settled in one line (spec 004, 6)
    function settled(n, sec, pi) {
      if (n > 3) return false;
      return opens(sec, pi).every(function (o) {
        var bs = buildsAt(sec, pi, o.id), b = bs.filter(function (q) { return q.k === 'board' || q.k === 'block'; })[0];
        if (b) return b.hp >= 20;
        return bs.some(function (q) { return q.k === 'spikes' && !q.used || q.k === 'fire'; });
      });
    }
    function start(n, pct) {
      var h = hide(), sec = h.sec, pi = h.pi, out = spread(n, sec, pi);
      if (settled(n, sec, pi)) {
        // each pushes for 3 turns and gives up; the boards take it
        var where = {};
        out.forEach(function (a) { var b = board(sec, pi, a.op); if (b) b.hp = Math.max(1, b.hp - 15 * (placeOf(sec, pi).kind === 'church' ? 0.5 : 1)); where[a.op] = (where[a.op] || 0) + 1; });
        var ops = Object.keys(where), line = ops.length === 1 ? NUM[n] + ' dead pushed at ' + the(sec, pi, ops[0]) + ' and gave up.' : NUM[n] + ' dead tried the boards and gave up.';
        h.report = { title: 'HELD', settled: 1, lines: [line], rows: boardRows(), at: abs() };
        stats().settled++;
        C.note('settled', 'They came in the night. The boards held. I barely woke.');
        return false;
      }
      stats().played++;
      var A = h.attack = { phase: 'woken', turn: 0, out: out, inside: [], killed: 0, n: n, pct: pct, hp0: run().surv.needs.health, san0: run().surv.needs.san,
        boards0: {}, twists: [], alert: null, power: 0, fire: null, look: 0, sel: 0, setSel: 0, startDay: run().clock.day, asleep: !!C.sleeping() };
      opens(sec, pi).forEach(function (o) { var b = board(sec, pi, o.id); A.boards0[o.id] = b ? b.hp : null; });
      // the twist, picked now; it happens on the first turn of the fight
      A.twists.push(pickTwist(A));
      if (n >= 5 && dice().int(5) === 0) { var t2 = pickTwist(A); if (t2 !== A.twists[0]) A.twists.push(t2); }
      // woken: a can alarm where they push, or Light Sleeper; otherwise they get a free turn first (Heavy Sleeper two)
      var alarm = out.some(function (a) { return buildsAt(sec, pi, a.op).some(function (b) { return b.k === 'alarm'; }); });
      A.woke = !A.asleep ? 'awake' : alarm ? 'alarm' : trait('lightSleeper') ? 'light' : 'boards';
      A.free = A.woke === 'boards' ? (trait('heavySleeper') ? 2 : 1) : 0;
      for (var i = 0; i < A.free; i++) push(A);
      if (A.twists.indexOf('weak') >= 0) twistNow(A, 'weak');
      C.note('attack', 'They came for the house tonight. I could hear them at the boards.');
      C.save();
      return true;
    }
    function pickTwist(A) {
      var h = hide(), list = ['weak', 'inside', 'power', 'someone', 'spread'];
      var ok = list.filter(function (t) {
        if (t === 'weak') return opens(h.sec, h.pi).some(function (o) { var b = board(h.sec, h.pi, o.id); return b && b.hp > 0; });
        if (t === 'spread') return hasBuild(h.sec, h.pi, 'fire');
        if (t === 'someone') return !!(run().surv.fx.keep || C.has('photo'));
        return true;
      });
      return ok[dice().int(ok.length)];
    }
    // a twist's ALERT strip and what it does
    function twistNow(A, t) {
      var h = hide(), sec = h.sec, pi = h.pi;
      if (t === 'weak') {
        var bs = opens(sec, pi).map(function (o) { return board(sec, pi, o.id); }).filter(function (b) { return b && b.hp > 0; });
        var pushed = bs.filter(function (b) { return A.out.some(function (a) { return a.op === b.op; }); }), b = (pushed.length ? pushed : bs)[0];
        if (b) { b.hp = Math.min(b.hp, 20); A.alert = { text: (b.op === 'door' ? 'Door' : cap1(opName(sec, pi, b.op).split(' ')[0])) + ' board gives way early.', turn: A.turn }; }
      } else if (t === 'inside') {
        var spot = farTile(sec, pi);
        if (spot) { var z = C.Z.spawn({ sec: sec, in: pi, x: spot[0], y: spot[1], still: 1, atk: 1, d: 'down' }); A.inside.push(z.id); }
        A.alert = { text: 'One was already inside.', turn: A.turn };
      } else if (t === 'power') {
        A.power = 10; A.out.push(attacker('door')); A.out.push(attacker(opens(sec, pi)[0].id)); A.n += 2;
        A.alert = { text: 'The lights come on. Two more.', turn: A.turn };
      } else if (t === 'someone') {
        var a = A.out[dice().int(A.out.length)]; if (a) a.someone = 1;
        A.alert = { text: 'One of them was someone.', turn: A.turn };
      } else if (t === 'spread') {
        A.spreads = 1;
        A.alert = { text: 'If the trap goes, it spreads.', turn: A.turn };
      }
    }
    // a tile in a room away from you, for the one already inside
    function farTile(sec, pi) {
      var ins = placeOf(sec, pi).inside, best = null, bd = -1;
      for (var y = 2; y < ins.H - 1; y++) for (var x = 1; x < ins.W - 1; x++) {
        if (!floorOK(sec, pi, x, y, 1, 1) || !path(C.me.x, C.me.y, x, y)) continue;
        var d = Math.abs(x - C.me.x) + Math.abs(y - C.me.y) + (dice().int(3));
        if (d > bd) { bd = d; best = [x, y]; }
      }
      return best;
    }
    // the dead outside take their turn: push at boards, climb through what's open, trip the traps (spec 004, 6)
    function push(A) {
      var h = hide(), sec = h.sec, pi = h.pi, church = placeOf(sec, pi).kind === 'church', msgs = [];
      var byOp = {}; A.out.forEach(function (a) { (byOp[a.op] = byOp[a.op] || []).push(a); });
      Object.keys(byOp).forEach(function (op) {
        var list = byOp[op], b = board(sec, pi, op), o = opById(sec, pi, op);
        // a fire in the doorway burns what's in it
        if (A.fire && A.fire.op === op) list.forEach(function (a) { a.hp -= 10; });
        list.filter(function (a) { return a.hp <= 0; }).forEach(function (a) { gone(A, a, 'fire'); });
        list = list.filter(function (a) { return a.hp > 0; });
        if (!list.length) return;
        if (b && b.hp > 0) {
          b.hp -= 5 * list.length * (church ? 0.5 : 1);
          if (b.hp <= 0) { b.hp = 0; msgs.push('The ' + o.name.toLowerCase() + ' board breaks.'); }
          return;
        }
        // open: one climbs through a turn
        var a = list[0], spk = buildsAt(sec, pi, op).filter(function (q) { return q.k === 'spikes' && !q.used; })[0], ft = buildsAt(sec, pi, op).filter(function (q) { return q.k === 'fire'; })[0];
        if (spk) { spk.used = 1; a.hp -= 15; msgs.push('One steps on the spikes.'); if (a.hp <= 0) { gone(A, a, 'spikes'); return; } }
        if (ft) { var r0 = rec(sec, pi); r0.builds.splice(r0.builds.indexOf(ft), 1); A.fire = { op: op, turns: 5 }; C.Z.emit(8, { sec: sec, in: pi, x: o.x, y: o.y }); msgs.push('The fire trap goes up in the ' + o.name.toLowerCase() + '.'); if (A.spreads) { A.fire.spread = 3; } return; }
        if (A.fire && A.fire.op === op) return; // they won't walk into the fire
        // you stand in the way in: the first one there grabs at you through it (half miss, then a scratch, rarely a bite)
        if (C.me.x === o.x && C.me.y === o.y && H.inHide()) {
          var rr = dice().next();
          if (rr < 0.5) msgs.push('One grabs at you through the ' + o.name.toLowerCase() + ' and misses.');
          else { var dm = C.V.hurt(rr < 0.85 ? 'scratch' : 'bite'); msgs.push('One ' + (rr < 0.85 ? 'claws' : 'bites') + ' you through the ' + o.name.toLowerCase() + '. Health -' + dm + '.'); }
          return;
        }
        if (C.Z.at2(sec, pi, o.x, o.y)) return; // the way's blocked
        var z = C.Z.spawn({ sec: sec, in: pi, x: o.x, y: o.y, k: a.k, hp: a.hp, max: a.max, role: a.role, v: a.v, aw: 1, atk: 1, someone: a.someone, d: o.kind === 'win' ? 'down' : 'up', tx: { in: pi, x: C.me.x, y: C.me.y } });
        z.role = ['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'][a.role] || 'mail';
        A.out.splice(A.out.indexOf(a), 1); A.inside.push(z.id);
        msgs.push('One gets in through the ' + o.name.toLowerCase() + '.');
      });
      // a fire burns down; spreading fire takes a build with it unless it's put out
      if (A.fire) {
        var fo = opById(sec, pi, A.fire.op);
        C.Z.list().forEach(function (z) { if (z.sec === sec && z.in === pi && z.x === fo.x && z.y === fo.y) { z.hp -= 10; if (z.hp <= 0) C.Z.killZ(z); } });
        if (C.me.x === fo.x && C.me.y === fo.y && H.inHide()) { run().surv.needs.health -= 10; msgs.push('The fire catches you. Health -10.'); }
        if (A.fire.spread != null && --A.fire.spread <= 0 && !A.fire.out) {
          var r1 = rec(sec, pi), victim = r1.builds.filter(function (b) { return !b.op; }).sort(function (p, q) { return Math.abs(p.x - fo.x) + Math.abs(p.y - fo.y) - (Math.abs(q.x - fo.x) + Math.abs(q.y - fo.y)); })[0];
          if (victim) { r1.builds.splice(r1.builds.indexOf(victim), 1); if (victim.items) victim.items.forEach(function (it) { C.dropAt(victim.x, victim.y, it); }); msgs.push('The fire spreads. The ' + BY[victim.k].name.toLowerCase() + ' burns.'); A.lost = (A.lost || []).concat([BY[victim.k].name]); }
          A.fire.spread = null;
        }
        if (--A.fire.turns <= 0) A.fire = null;
      }
      return msgs;
    }
    function gone(A, a, how) { var i = A.out.indexOf(a); if (i >= 0) A.out.splice(i, 1); A.killed++; if (a.someone) C.V.san(-5, 'kill'); }
    // a world turn passed (you did something): the dead outside push, the twist lands, the end is checked
    H.turn = function () {
      var h = hide(); if (!h || !h.attack || h.attack.phase !== 'fight') return;
      var A = h.attack;
      A.turn++;
      if (A.turn === 1) A.twists.forEach(function (t) { if (t !== 'weak') twistNow(A, t); });
      if (A.power > 0) A.power--;
      var msgs = push(A);
      // the ones that got in know where you are; the one that was already inside waits until it sees you
      // the one already inside comes for you once the rest are dealt with, so every attack ends
      var t = T0(); H.alive(A).forEach(function (z) { if (z.still && !A.out.length) z.still = 0; if (!z.still && t.inside === h.pi) { z.tx = { in: h.pi, x: C.me.x, y: C.me.y }; } });
      if (msgs.length) C.toast(msgs[msgs.length - 1], 2200);
      H.check();
    };
    H.twist = twistNow;
    H.alive = function (A) { return C.Z.list().filter(function (z) { return A.inside.indexOf(z.id) >= 0; }); };
    H.left = function () { var A = hide() && hide().attack; return A ? A.out.length + H.alive(A).length : 0; };
    H.check = function () {
      var h = hide(), A = h && h.attack; if (!A || A.phase !== 'fight') return;
      A.inside.forEach(function (id) { if (!C.Z.list().some(function (z) { return z.id === id; })) { A.inside.splice(A.inside.indexOf(id), 1); A.killed++; } });
      if (!A.out.length && !H.alive(A).length) end('held');
    };
    function boardRows() {
      var h = hide(); return opens(h.sec, h.pi).map(function (o) { var b = board(h.sec, h.pi, o.id); return b ? [o.name, b.hp] : null; }).filter(Boolean);
    }
    // the end: every attacker dead, or you slipped out. The report says only what changed (mockup 12, morning).
    function end(how) {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi, sv = run().surv, lines = [], rows = [];
      var hpLost = Math.round(A.hp0 - sv.needs.health);
      lines.push((A.killed ? (A.killed === 1 ? 'One dead.' : A.killed + ' dead.') : how === 'held' ? 'They gave up.' : 'You got out.') + (hpLost > 0 ? ' Health -' + hpLost + '.' : ' Not a scratch.'));
      opens(sec, pi).forEach(function (o) { var b = board(sec, pi, o.id), was = A.boards0[o.id]; if (was == null) return; var now = b ? b.hp : 0; if (now !== was) rows.push([o.name, Math.max(0, Math.round(now))]); });
      if (A.lost) lines.push('Lost to the fire: ' + A.lost.join(', ') + '.');
      var newM = null;
      if (how === 'held' && !run().seen.held) { run().seen.held = 1; newM = 'First attack held.'; C.moment(newM); }
      h.report = { title: how === 'held' ? 'HELD' : 'GOT OUT', lines: lines, rows: rows, moment: newM, at: abs(), resume: A.asleep && how === 'held' ? A.resume : 0 };
      h.attack = null;
      C.Z.list().forEach(function (z) { delete z.atk; });
      C.save();
      C.ended(how);
    }
    H.end = end;

    // ---------------- your turn in an attack: the choice box (mockup 12) ----------------
    function path(fx, fy, tx, ty, limit) {
      var t = T0(), ins = placeOf(t.sec, t.inside).inside, W = ins.W, Hh = ins.H, prev = new Int32Array(W * Hh).fill(-1), q = [fy * W + fx], i = 0;
      prev[fy * W + fx] = fy * W + fx;
      while (i < q.length) {
        var c = q[i++], cx = c % W, cy = (c / W) | 0; if (cx === tx && cy === ty) break;
        for (var k in DIRS) {
          var nx = cx + DIRS[k][0], ny = cy + DIRS[k][1], ni = ny * W + nx;
          if (nx < 0 || ny < 0 || nx >= W || ny >= Hh || prev[ni] >= 0) continue;
          if (!C.openAt(nx, ny) || C.Z.at(nx, ny) && !(nx === tx && ny === ty)) continue;
          prev[ni] = c; q.push(ni);
        }
      }
      if (prev[ty * W + tx] < 0) return null;
      var out = [], cur = ty * W + tx; while (cur !== fy * W + fx) { out.unshift([cur % W, (cur / W) | 0]); cur = prev[cur]; }
      return limit ? out.slice(0, limit) : out;
    }
    H.path = path;
    // walk to a tile a step a turn; false if the way is blocked or one of them comes at you
    function walkTo(x, y, free) {
      var p = path(C.me.x, C.me.y, x, y); if (!p) return false;
      for (var i = 0; i < p.length; i++) {
        if (C.Z.at(p[i][0], p[i][1])) return false;
        C.step(p[i][0], p[i][1], free);
        if (!run() || !hide() || !hide().attack) return false;
        if (!free && C.Z.near(1).length) return C.me.x === x && C.me.y === y;
      }
      return C.me.x === x && C.me.y === y;
    }
    H.walkTo = walkTo;
    // the opening most under attack (most at it, then the weakest board), nearest first
    function focus(filter) {
      var h = hide(), A = h.attack, best = null, bs = -1e9;
      opens(h.sec, h.pi).forEach(function (o) {
        var n = A.out.filter(function (a) { return a.op === o.id; }).length, b = board(h.sec, h.pi, o.id);
        if (filter && !filter(o, n, b)) return;
        var here = C.me.x === o.x && C.me.y === o.y; if (!here && C.Z.at(o.x, o.y)) return;
        var p = here ? [] : path(C.me.x, C.me.y, o.x, o.y), d = p ? p.length : 99; if (!p) return;
        var s = n * 100 - (b ? b.hp : 40) - d * 3; if (s > bs) { bs = s; best = o; }
      });
      return best;
    }
    function faceOp(o) { C.face(o.kind === 'win' ? 'up' : 'down'); }
    function hitChance() {
      var w = C.Z.weapon(), s = run().surv, pre = { gentle: 10, standard: 0, harsh: -10 }[run().preset] || 0;
      var ch = w.gun ? 50 + 5 * s.skills.guns + pre + C.V.hitMod(true) : (w.id === 'fists' ? 70 : 65 + 5 * s.skills.melee) + pre + w.m[5] + C.V.hitMod(false);
      return Math.max(5, Math.min(95, Math.round(ch)));
    }
    H.hitChance = hitChance;
    H.choices = function () {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi, out = [];
      var tg = C.Z.target();
      var wq = C.Z.weapon(), dry = wq.gun && !(wq.it.ld > 0) && !C.count(IT[wq.id].ammo);
      if (tg && dry) out.push({ k: 'hit', a: 'HIT', b: 'Out of rounds', ok: 0 });
      else if (tg) out.push({ k: 'hit', a: 'HIT', b: 'The ' + LAZA.ROLES[tg.z.role].name.toLowerCase(), c: tg.chance + '%', ok: 1 });
      else {
        var ho = focus(function (o, n, b) { return n && b && b.hp > 0; });
        out.push(ho ? { k: 'through', o: ho, a: 'HIT THROUGH', b: 'Can\'t hit back', c: hitChance() + '%', ok: 1 } : { k: 'through', a: 'HIT THROUGH', b: 'None at a board', ok: 0 });
      }
      var fo = focus(function (o, n, b) { return b && b.hp < 40; });
      if (!fo) out.push({ k: 'fix', a: 'FIX BOARD', b: 'No board to fix', ok: 0 });
      else if (!have('nails')) out.push({ k: 'fix', a: 'FIX BOARD', b: 'No nails', ok: 0 });
      else if (!have('hammer')) out.push({ k: 'fix', a: 'FIX BOARD', b: 'No hammer', ok: 0 });
      else out.push({ k: 'fix', o: fo, a: 'FIX BOARD', b: (fo.kind === 'door' ? 'Door' : fo.name.split(' ')[0]) + ', 1 nail, +15', ok: 1 });
      if (A.fire && A.fire.spread != null && !A.fire.out) out.push(have('water') ? { k: 'putout', a: 'PUT OUT', b: 'Water on the fire', ok: 1 } : { k: 'putout', a: 'PUT OUT', b: 'No water', ok: 0 });
      else { var fb = fallTile(); out.push(fb ? { k: 'fall', t: fb, a: 'FALL BACK', b: 'To the ' + roomName(placeOf(sec, pi).inside, fb[0], fb[1]).toLowerCase(), ok: 1 } : { k: 'fall', a: 'FALL BACK', b: 'Nowhere safer', ok: 0 }); }
      var exits = opens(sec, pi).filter(function (o) { var b = board(sec, pi, o.id); return !(b && b.hp > 0) && !A.out.some(function (a) { return a.op === o.id; }) && !(A.fire && A.fire.op === o.id) && path(C.me.x, C.me.y, o.x, o.y); });
      var anyOpen = opens(sec, pi).some(function (o) { var b = board(sec, pi, o.id); return !(b && b.hp > 0); });
      out.push(exits.length ? { k: 'slip', o: exits[0], a: 'SLIP OUT', b: 'By the ' + exits[0].name.toLowerCase().replace(', far', ''), ok: 1 } : { k: 'slip', a: 'SLIP OUT', b: anyOpen ? 'They\'re at the way out' : 'All boarded', ok: 0 });
      return out;
    };
    // a choice: walking there takes turns; the act itself takes one more
    H.choose = function (ch) {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi;
      if (!ch.ok) { C.toast(ch.b + '.'); return; }
      // a hit always takes your turn, even one that couldn't land (out of rounds, out of reach)
      if (ch.k === 'hit') { var t0 = abs(); C.fightA(); if (run() && abs() === t0) C.spend(1, 0); return; }
      if (ch.k === 'through') {
        if (!(C.me.x === ch.o.x && C.me.y === ch.o.y) && !walkTo(ch.o.x, ch.o.y)) { if (run() && hide() && hide().attack) { C.toast('You can\'t get there.'); C.spend(1, 0); } return; }
        if (!hide() || !hide().attack) return;
        faceOp(ch.o);
        var a = A.out.filter(function (q) { return q.op === ch.o.id; })[0]; if (!a) { C.spend(1, 0); return; }
        var w = C.Z.weapon(), ok = dice().int(100) < hitChance(), ring = w.gun ? 15 : w.id === 'fists' ? 2 : 3, name = LAZA.ROLES[['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'][a.role] || 'mail'].name.toLowerCase();
        if (w.gun) { if (!(w.it.ld > 0)) { var rl = C.Z.reload(); C.toast(rl ? rl.text : 'Click. Out of rounds.'); C.spend(1, 1); return; } w.it.ld--; C.V.used('guns'); }
        if (ok) {
          var dmg = w.gun ? w.gun[0] + dice().int(w.gun[1] - w.gun[0] + 1) : w.m[0] + dice().int(w.m[1] - w.m[0] + 1);
          a.hp -= dmg; if (!w.gun) { C.V.used('melee'); C.wear(w); }
          if (a.hp <= 0) { gone(A, a, 'hit'); C.killCost(); C.toast('Through the gap. The ' + name + ' drops.' + (a.someone ? ' You knew that face.' : '')); }
          else C.toast('You hit the ' + name + ' through the boards.');
        } else C.toast('You swing through the gap and miss.');
        C.spend(1, ring); return;
      }
      if (ch.k === 'fix') {
        if (!(C.me.x === ch.o.x && C.me.y === ch.o.y) && !walkTo(ch.o.x, ch.o.y)) { if (run() && hide() && hide().attack) { C.toast('You can\'t get there.'); C.spend(1, 0); } return; }
        if (!hide() || !hide().attack) return;
        faceOp(ch.o); var b = board(sec, pi, ch.o.id);
        if (b && H.fix(b, true)) C.toast('You nail the ' + ch.o.name.toLowerCase() + ' tight. ' + Math.round(b.hp) + '.');
        C.spend(1, 2); return;
      }
      if (ch.k === 'putout') { C.take1('water'); A.fire.out = 1; A.fire.spread = null; C.toast('You douse the fire before it spreads.'); C.spend(1, 1); return; }
      if (ch.k === 'fall') { var p = path(C.me.x, C.me.y, ch.t[0], ch.t[1], 4); if (!p) return; walkTo(p[p.length - 1][0], p[p.length - 1][1]); if (run() && hide() && hide().attack) C.toast('You fall back.'); return; }
      if (ch.k === 'slip') {
        if (!(C.me.x === ch.o.x && C.me.y === ch.o.y) && !walkTo(ch.o.x, ch.o.y)) { if (run() && hide() && hide().attack) { C.toast('You can\'t get there.'); C.spend(1, 0); } return; }
        if (!hide() || !hide().attack) return;
        slipOut(ch.o); return;
      }
    };
    // the tile farthest from the way in they're using and from the ones inside, within a few steps
    function fallTile() {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi, ins = placeOf(sec, pi).inside, threats = [];
      opens(sec, pi).forEach(function (o) { var b = board(sec, pi, o.id); if (A.out.some(function (a) { return a.op === o.id; }) && !(b && b.hp > 20)) threats.push([o.x, o.y]); });
      H.alive(A).forEach(function (z) { threats.push([z.x, z.y]); });
      if (!threats.length) return null;
      var score = function (x, y) { return Math.min.apply(null, threats.map(function (q) { return Math.abs(q[0] - x) + Math.abs(q[1] - y); })); };
      var cur = score(C.me.x, C.me.y), best = null, bs = cur + 2;
      for (var y = 2; y < ins.H - 1; y++) for (var x = 1; x < ins.W - 1; x++) {
        if (!C.openAt(x, y) || C.Z.at(x, y)) continue;
        var s = score(x, y); if (s <= bs) continue;
        var p = path(C.me.x, C.me.y, x, y); if (!p || p.length > 12) continue;
        bs = s; best = [x, y];
      }
      return best;
    }
    function slipOut(o) {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi, pl = placeOf(sec, pi);
      // the ones still outside stay at the house; the ones inside stay inside
      A.out.forEach(function (a) {
        var bd = C.town()[sec].buildings[pl.b], x = pl.door.x + dice().int(3) - 1, y = pl.door.y + 2;
        var z = C.Z.spawn({ sec: sec, in: -1, x: x, y: y, k: a.k, hp: a.hp, max: a.max, role: ['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'][a.role] || 'mail', v: a.v });
      });
      A.out = [];
      var bd2 = C.town()[sec].buildings[pl.b];
      if (o.kind === 'door') C.leave();
      else {
        var wx = bd2 ? bd2.x + Math.max(0, Math.min(bd2.w - 1, Math.round(o.x * bd2.w / pl.inside.W))) : pl.door.x, wy = bd2 ? bd2.y - 1 : pl.door.y + 1;
        C.placeOut(wx, wy, 'up');
      }
      C.toast('You slip out the ' + o.name.toLowerCase() + ' into the dark.', 2600);
      end('slipped');
    }
    // the woken card's two set-up choices: grab your best weapon, or move to the way in they're at (a free turn)
    H.setup = function () {
      var b = C.bag().items, inHand = b.filter(function (it) { return it.hand; })[0], best = null, bv = -1;
      b.forEach(function (it) { var d = IT[it.id]; if (d.kind !== 'weapon' || it.hand) return; var m = LAF.MELEE[it.id], v = d.gun ? (C.count(d.ammo) || it.ld ? 40 : 0) : m ? m[0] + m[1] : 0; if (v > bv) { bv = v; best = it; } });
      var hv = inHand ? (IT[inHand.id].gun ? 40 : (LAF.MELEE[inHand.id] || [0, 0])[0] + (LAF.MELEE[inHand.id] || [0, 0])[1]) : 0;
      var out = [];
      if (best && bv > hv) out.push({ k: 'grab', it: best, a: 'GRAB THE ' + IT[best.id].short.replace(/^Slugger /, '').toUpperCase() });
      else out.push({ k: 'ready', a: 'READY' });
      var fo = focus(function (o, n) { return n > 0; });
      out.push({ k: 'move', o: fo, a: 'MOVE' });
      return out;
    };
    H.doSetup = function (s) {
      var A = hide().attack;
      if (s.k === 'grab') { C.bag().items.forEach(function (it) { delete it.hand; }); s.it.hand = 1; C.toast('You grab the ' + IT[s.it.id].short.toLowerCase() + '.'); }
      if (s.k === 'move' && s.o) { walkTo(s.o.x, s.o.y, true); faceOp(s.o); }
      A.phase = 'fight'; C.save();
    };
    H.woken = function () {
      var h = hide(), A = h.attack, sec = h.sec, pi = h.pi, byOp = {};
      A.out.forEach(function (a) { byOp[a.op] = (byOp[a.op] || 0) + 1; });
      var ops = Object.keys(byOp).sort(function (a, b) { return byOp[b] - byOp[a]; }), first = ops[0] || 'door';
      var what = A.woke === 'alarm' ? 'Cans rattle on the ' + opName(sec, pi, ops.filter(function (op) { return buildsAt(sec, pi, op).some(function (b) { return b.k === 'alarm'; }); })[0] || first) + '.' :
        A.woke === 'light' ? 'Something outside. You\'re awake at once.' : A.woke === 'awake' ? 'Something is at the ' + opName(sec, pi, first) + '.' : 'The boards crack. You wake late.';
      var at = A.out.length === 1 ? 'One dead at the ' + opName(sec, pi, first) + '.' : ops.length === 1 ? NUM[A.out.length] + ' dead at the ' + opName(sec, pi, first) + '.' : NUM[A.out.length] + ' dead at the boards.';
      return { what: what, at: at, first: first, n: A.out.length };
    };

    // ---------------- when you're away (spec 004, 7) ----------------
    function away(n) {
      var h = hide(), sec = h.sec, pi = h.pi, out = spread(n, sec, pi), lines = [], byOp = {}, inside = 0;
      stats().away++;
      out.forEach(function (a) { (byOp[a.op] = byOp[a.op] || []).push(a); });
      Object.keys(byOp).forEach(function (op) {
        var list = byOp[op], b = board(sec, pi, op), o = opById(sec, pi, op), name = o.name.toLowerCase(), church = placeOf(sec, pi).kind === 'church';
        for (var t = 0; t < 4 && list.length; t++) {
          if (b && b.hp > 0) { b.hp = Math.max(0, b.hp - 5 * list.length * (church ? 0.5 : 1)); continue; }
          var a = list.shift(), spk = buildsAt(sec, pi, op).filter(function (q) { return q.k === 'spikes' && !q.used; })[0], ft = buildsAt(sec, pi, op).filter(function (q) { return q.k === 'fire'; })[0];
          if (spk) { spk.used = 1; a.hp -= 15; lines.push('Blood on the spikes by the ' + name + '.'); }
          if (ft) { var r0 = rec(sec, pi); r0.builds.splice(r0.builds.indexOf(ft), 1); list.length = 0; lines.push('The fire trap at the ' + name + ' went off. It burned out.'); break; }
          if (a.hp > 0 && inside < 2) { inside++; var z = C.Z.spawn({ sec: sec, in: pi, x: o.x, y: o.y, k: a.k, hp: a.hp, max: a.max, still: 1, d: 'down' }); z.role = ['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'][a.role] || 'mail'; }
        }
        if (b && b.hp > 0) lines.push('Someone tried the ' + name + '. The board held.');
        else if (b) lines.push('The ' + name + '\'s board is broken. It\'s open.');
        else lines.push('The ' + name + '\'s open. They came in.');
      });
      if (inside) lines.push(inside === 1 ? 'One is still inside.' : 'Two are still inside.');
      h.report = { title: 'WHILE YOU WERE OUT', away: 1, lines: lines, rows: boardRows(), at: abs() };
      C.save();
    }
    H.away = away;

    // ---------------- sleep (spec 004, 4) ----------------
    // healing per minute of sleep, against a full night's 10 (Gentle 15, Harsh 5): a real bed 1.5 times, rough half
    H.healK = function () { var s = H.sleepPlace(); return s.bed ? 1.5 : s.rough ? 0.5 : 1; };
    H.sleepPlace = function () {
      var t = T0(), inH = H.inHide(), r = inH ? hereRec() : null;
      return { home: inH, bed: !!(r && r.builds.some(function (b) { return b.k === 'bed'; })), rough: !inH, alarm: !!(r && r.builds.some(function (b) { return b.k === 'alarm'; })),
        alarmAt: r ? (r.builds.filter(function (b) { return b.k === 'alarm'; })[0] || {}).op : null };
    };

    // ---------------- big moments ----------------
    H.moment = function (text) { var m = run().moments = run().moments || []; m.push({ day: run().clock.day, text: text }); };

    return H;
  }
  window.LAHO = { make: make, BUILDS: BUILDS, BY: BY, ODDS: ODDS, CRATE_SLOTS: CRATE_SLOTS, OPEN_KINDS: OPEN_KINDS };
})();
