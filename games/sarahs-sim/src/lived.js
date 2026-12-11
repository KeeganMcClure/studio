// Sarah's Sim: everyday moments with the cats and the two of them (Keegan's call, Dec 7; together.js). Not scenes: small
// things that make the home feel lived in. Which are on (catLife, coupleLife) and every word come from the private data
// (SS_PRIVATE.romance); the placeholder turns them off.
// With the cats:
//   alarm      in the morning, if she's still in bed, Louie sits on her side and stares, then talks, until someone gets up;
//              then he heads for his bowl
//   laundry    Ralph flops on whatever is lying on the floor
//   box        after she opens a gift, the empty box stays; a cat gets in within a minute, and she says a line
//   keyboard   while Keegan types at his desk, Louie walks across it; the screen fills with one letter; he says a line
//   peek       while Louie keeps her company in the bath, Keegan looks in, gets a look from Louie, and backs out
//   hostage    if Ralph has settled on them on the sofa, they stay put a while longer (what she picks next waits)
//   seat       when someone gets up from a chair or the sofa, Ralph takes the warm spot
//   audience   both cats watch her eat, Ralph a little closer each bite
//   patrol     late at night with her asleep, a cat knocks a small thing off a shelf (it stays until picked up), then both
//              curl up on the bed
//   nap        in the afternoon, if she lies down, Louie curls up by her and both doze (a page the first time)
// The two of them:
//   steal      while she eats with him close by, he takes something from her plate; she looks; he looks innocent
//   hoodie     some evenings she winds down in the charcoal hoodie dress until bedtime
//   lamp       late, him still at his desk and her in bed: she calls, he answers, his lamp stays on; half an hour later he goes
//   hands      after dinner with him close by, a quick hand game; the loser walks to the sink
(function () {
  var TG = SS.TG;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function now() { return performance.now(); }
  function PV() { return TG.data(); }
  function line(k) { return (PV().lines || {})[k] || null; }
  function today() { return SS.now().toDateString(); }
  function hour() { return SS.now().getHours(); }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function pace(k, d) { var p = PV().pacing || {}; return p[k] !== undefined ? p[k] : d; }
  function cats() { return TG.on('catLife'); }
  function couple() { return TG.on('coupleLife'); }
  function quiet(G) { return G.mode !== 'life' || G.scene || G.tgRest || G.menu || G.confirm || G.hunt || (G.build && G.build.on) || G.gig; }
  function free(c) { return !c.held && !c.path.length; }
  function say(a, text, secs, icon) { if (!a) return; a.bubble = text ? { text: text, until: now() + (secs || 1.8) * 1000 } : { icon: icon || 'heart', until: now() + (secs || 1.8) * 1000 }; }
  function release(c, wait) { if (!c || c.held !== 'tg') return; c.held = false; c.wait = wait === undefined ? rand(3, 8) : wait; if (c.on && SS.G && SS.G.W.byUid[c.on]) SS.agentGetUp(SS.G, c); }
  function walkNear(G, c, f, x, y, r, arrive) {
    SS.agentGetUp(G, c); c.held = 'tg';
    var ok = SS.walkAgent(G, c, function (ff, xx, yy) { var m = Math.abs(xx - x) + Math.abs(yy - y); return ff === f && (r === 0 ? m === 0 : m <= (r || 1) && m > 0); });
    if (!ok) { c.held = false; return false; }
    c.arrive = arrive || null; return true;
  }
  function useTile(G, p) { return G.W.useTiles(p)[0] || null; }
  var st = function (G) { return TG.state(G); };
  // which moments have played today (once a day each, unless said otherwise)
  function once(G, k) { var s = st(G); s.lived = s.lived && s.lived.day === today() ? s.lived : { day: today() }; if (s.lived[k]) return false; s.lived[k] = true; return true; }
  function done(G, k) { var s = st(G); return !!(s.lived && s.lived.day === today() && s.lived[k]); }
  TG.lived = { once: once, done: done };   // the check reads these

  // ---------- alarm: Louie wants breakfast ----------
  function alarmTick(G, dt) {
    var A = G.tgAlarm, s = G.people.sarah, L = G.cats.louie;
    if (A) {
      if (s.pose !== 'lie' || s.on !== A.bed || L.held !== 'tg' || G.scene) {   // someone's up: to the bowl
        G.tgAlarm = null; release(L, 0);
        var bowl = G.W.pieces.find(function (p) { return G.W.def(p).use === 'bowl'; }), ut = bowl && useTile(G, bowl);
        if (ut && SS.walkAgent(G, L, function (f, x, y) { return f === G.W.floorOf(bowl) && x === ut[0] && y === ut[1]; })) L.arrive = function () { L.pose = 'sit'; L.bubble = { icon: 'treat', until: now() + 4000 }; L.wait = 10; };
        return;
      }
      A.t += dt; var lines = (PV().cats || {}).door || [];
      if (A.t - A.last > 6) { A.last = A.t; var n = A.n++; L.bubble = n === 0 ? { icon: 'dots', until: now() + 2500 } : { text: lines[Math.min(n - 1, lines.length - 1)] || '...', until: now() + 2000 }; if (n && SS.snd && SS.snd.cat) try { SS.snd.cat('louie', 'meow'); } catch (e) {} }
      return;
    }
    var h = hour(); if (!cats() || quiet(G) || G.tgLight || h < 6 || h >= 10 || s.pose !== 'lie' || !s.on || !free(L) || done(G, 'alarm')) return;
    var bed = G.W.byUid[s.on]; if (!bed || G.W.def(bed).use !== 'bed') return;
    G.tgAlarmT = (G.tgAlarmT === undefined ? rand(20, 60) : G.tgAlarmT) - dt; if (G.tgAlarmT > 0) return; G.tgAlarmT = undefined;
    once(G, 'alarm'); TG.alarm(G, bed);
  }
  TG.alarm = function (G, bed) {
    var L = G.cats.louie, s = G.people.sarah, d = G.W.def(bed), M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 });
    // her side: the half of the bed nearer to her
    var a = M.wp(d.w * .25, d.d * .55), b = M.wp(d.w * .75, d.d * .55), u = Math.hypot(a[0] - s.x, a[1] - s.y) < Math.hypot(b[0] - s.x, b[1] - s.y) ? .2 : .8;
    TG.catOn(G, L, bed, d.w * u, d.d * .7, 'sit', (d.seat || 13) + 2);
    G.tgAlarm = { bed: bed.uid, t: 0, last: -5, n: 0 };
  };

  // ---------- laundry: Ralph flops on the heaps ----------
  function laundryTick(G) {
    var R = G.cats.ralph, H = G.tgHeaps; if (!cats() || !H || !H.length || !free(R) || G.tgFlop) return;
    var hp = H[H.length - 1]; G.tgFlop = true;
    if (!walkNear(G, R, hp.f, Math.floor(hp.x), Math.floor(hp.y), 1, function () { R.x = hp.x; R.y = hp.y; R.pose = 'flop'; R.bubble = { icon: 'heart', until: now() + 2000 }; })) G.tgFlop = false;
  }

  // ---------- the hooks on her actions (cuddles.js calls TG.actTick / TG.actEnd; these chain after) ----------
  var tick0 = TG.actTick, end0 = TG.actEnd;
  TG.actTick = function (G, A, a, dt, beat) {
    tick0(G, A, a, dt, beat); if (G.mode !== 'life') return;
    var V = A.tg || (A.tg = { t0: A.t }), s = G.people.sarah, k = G.people.keegan;
    if (a.fx === 'bath' && cats()) peekTick(G, A, V);
    if (a.fx === 'eat') eatTick(G, A, V, dt);
    if (V.ralph === 'on' && cats() && !V.hostage && A.t >= (A.dur || a.dur) - .2) {   // Ralph's settled: they're staying put
      V.hostage = true; A.dur = (A.dur || a.dur) + rand(pace('hostageMin', 20), pace('hostageMax', 40)); say(Math.random() < .5 ? s : k, line('hostage'), 2.4);
    }
  };
  TG.actEnd = function (G, A, cancelled) {
    var V = A && A.tg, a = A && A.job && A.job.act; end0(G, A, cancelled);
    if (!V || !a) return;
    (V.lived || []).forEach(function (c) { release(c); }); V.lived = [];
    if (a.fx === 'open' && !cancelled && cats()) boxAfter(G, A);
    if (a.fx === 'eat' && !cancelled && couple()) handsAfter(G);
  };

  // peek: Keegan looks in on her bath; Louie on the tub gives him a look; he backs out
  function peekTick(G, A, V) {
    var k = G.people.keegan, L = G.cats.louie, s = G.people.sarah;
    if (V.peek !== undefined) return;
    if (A.t < 6) return;
    V.peek = A.louie && L.held && Math.random() < pace('peek', .4) && k.f === s.f && !G.tgLight && once(G, 'peek');
    if (!V.peek) return;
    var W = G.W, tub = A.job.target.piece, dr = TG.doorOf(W, W.floorOf(tub), TG.roomOf(W, tub)); if (!dr || dr.stairs) return;
    TG.play(G, [
      { k: 'call', fn: function (G2, S) { S.movedK = true; SS.agentGetUp(G, k); SS.walkAgent(G, k, function (f, x, y) { return f === dr.f && x === dr.inT[0] && y === dr.inT[1]; }); } },
      { k: 'wait2', who: 'keegan' },
      { k: 'call', fn: function () { TG.faceEach(k, s); L.bubble = { icon: 'grumpy', until: now() + 2000 }; L.flick = now(); }, secs: 1.4 },
      { k: 'call', fn: function () { k.bubble = { icon: 'dots', until: now() + 1200 }; }, secs: .8 },
      { k: 'back' }], { name: 'peek' });
  }

  // eating: the cats watch (Ralph closer each bite); he takes something from her plate
  function eatTick(G, A, V, dt) {
    var s = G.people.sarah, k = G.people.keegan, W = G.W;
    if (cats() && !V.aud && A.t > .5) {
      V.aud = true; V.lived = V.lived || [];
      if (Math.random() < pace('audience', .6)) [G.cats.louie, G.cats.ralph].forEach(function (c, i) {
        if (!free(c) || c.f !== s.f) return;
        var q = TG.openNear(W, s.f, Math.floor(s.x) + (i ? -2 : 2), Math.floor(s.y) + 2); if (!q) return;
        if (walkNear(G, c, s.f, q[0], q[1], 0) || (TG.place(G, c, s.f, q[0], q[1]), c.held = 'tg', true)) { V.lived.push(c); c.arrive = function () { c.pose = 'sit'; TG.faceEach(c, s); }; }
      });
    }
    // Ralph edges closer every few bites
    var R = G.cats.ralph;
    if (V.lived && V.lived.indexOf(R) >= 0 && !R.path.length && Math.floor(A.t / 2.5) !== V.bite) {
      V.bite = Math.floor(A.t / 2.5);
      if (dist(R, s) > 1.4) { var dx = Math.sign(Math.floor(s.x) - Math.floor(R.x)), dy = Math.sign(Math.floor(s.y) - Math.floor(R.y)), nx = Math.floor(R.x) + dx, ny = Math.floor(R.y) + (dx ? 0 : dy); if (W.walkable(R.f, nx, ny) && !(nx === Math.floor(s.x) && ny === Math.floor(s.y))) { R.x = nx + .5; R.y = ny + .5; TG.faceEach(R, s); R.hop = now() + 200; } }
    }
    if (couple() && V.steal === undefined && A.t > 2.5) {
      V.steal = k.f === s.f && dist(k, s) < 2.6 && !k.path.length && !G.tgLight && Math.random() < pace('steal', .5) && once(G, 'steal');
      if (V.steal) { TG.faceEach(k, s); k.hand = { until: now() + 600, to: s }; setTimeout(function () { TG.faceEach(s, k); say(s, null, 1.6, 'dots'); }, 650); setTimeout(function () { k.bubble = { icon: 'note', until: now() + 1600 }; }, 1900); }
    }
  }

  // the box: the empty gift box stays; a cat gets in within a minute
  function boxAfter(G, A) {
    var W = G.W, s = G.people.sarah, at = A.job.target.piece; if (!at) return;
    var f = W.floorOf(at), x = at.x, y = at.y;
    G.tgBox = { f: f, x: x + .5, y: y + .5, t: rand(8, 40), home: G.save.home };
  }
  function boxTick(G, dt) {
    var B = G.tgBox; if (!B) return;
    if (B.home !== G.save.home || G.mode !== 'life') { G.tgBox = null; return; }
    if (B.cat) { if (B.cat.pose !== 'box' && !B.cat.path.length && B.cat.held !== 'tg') G.tgBox = null; return; }
    B.t -= dt; if (B.t > 0 || quiet(G)) return;
    var c = [G.cats.louie, G.cats.ralph].filter(free).sort(function (a, b) { return (a.f === B.f ? 0 : 99) + Math.hypot(a.x - B.x, a.y - B.y) - (b.f === B.f ? 0 : 99) - Math.hypot(b.x - B.x, b.y - B.y); })[0];
    if (!c) { B.t = 10; return; }
    B.cat = c;
    if (!walkNear(G, c, B.f, Math.floor(B.x), Math.floor(B.y), 1, function () { c.x = B.x; c.y = B.y; c.pose = 'box'; c.held = 'tg'; c.wait = 60; G.tgBoxIn = now(); var s = G.people.sarah; if (s.f === B.f) setTimeout(function () { say(s, line('box'), 2.2); }, 900); setTimeout(function () { release(c, rand(20, 40)); c.pose = 'box'; }, 30000); })) { B.cat = null; B.t = 10; }
  }
  // drawn on the floor: the empty box (with nobody in it)
  (TG.floorExtras || (TG.floorExtras = [])).push(function (c, W, f, Z) {
    var G = SS.G, B = G && G.tgBox; if (!B || B.f !== f || G.W !== W) return;
    if (B.cat && B.cat.pose === 'box' && Math.abs(B.cat.x - B.x) < .2 && Math.abs(B.cat.y - B.y) < .2) return;   // the cat's box is drawn with the cat
    var q = SS.vp(B.x, B.y, Z), x = Math.round(q[0]), y = Math.round(q[1]);
    c.fillStyle = '#3b2430'; c.fillRect(x - 9, y - 7, 18, 9); c.fillStyle = '#c99a6a'; c.fillRect(x - 8, y - 6, 16, 7); c.fillStyle = '#8e6644'; c.fillRect(x - 7, y - 6, 14, 2); c.fillStyle = '#e2b88a'; c.fillRect(x - 8, y - 6, 16, 1);
  });

  // ---------- keyboard: Louie across the desk ----------
  function keyboardTick(G, dt) {
    var kd = G.kday, k = G.people.keegan, L = G.cats.louie, W = G.W;
    if (G.tgKeys) {
      var KK = G.tgKeys, dk = W.byUid[KK.desk]; KK.t += dt;
      if (dk && KK.on && dk.typing !== 99) { dk.typing = 99; SS.forgetSprite(dk.uid); G.version++; }
      if (KK.on && KK.t > KK.on + 1 && !KK.said) { KK.said = true; TG.faceEach(k, L); say(k, line('keyboard'), 1.8); }
      if (KK.t > 14 || !kd || kd.at !== 'desk' || G.scene) { if (dk) { dk.typing = 0; SS.forgetSprite(dk.uid); } release(L); G.tgKeys = null; G.version++; }
      return;
    }
    if (!cats() || quiet(G) || !kd || kd.at !== 'desk' || k.pose !== 'sit' || k.path.length || !free(L) || L.f !== k.f || done(G, 'keys')) return;
    G.tgKeysT = (G.tgKeysT === undefined ? rand(pace('keysMin', 3), pace('keysMax', 10)) * 60 : G.tgKeysT) - dt; if (G.tgKeysT > 0) return; G.tgKeysT = undefined;
    once(G, 'keys'); TG.keys(G);
  }
  TG.keys = function (G) {
    var W = G.W, k = G.people.keegan, L = G.cats.louie, kd = G.kday, p = kd && W.byUid[kd.piece], tb = p && SS.tableFor(W, p), dk = (tb && tb.p) || (p && W.def(p).use === 'desk' ? p : null); if (!dk) return false;
    G.tgKeys = { desk: dk.uid, t: 0, on: 0 };
    var d = W.def(dk);
    if (!walkNear(G, L, W.floorOf(dk), Math.floor(k.x), Math.floor(k.y), 2, function () { TG.catOn(G, L, dk, d.w * .5, d.d * .5, 'sit', d.h || 14); G.tgKeys.on = G.tgKeys.t || .01; G.version++; })) { TG.catOn(G, L, dk, d.w * .5, d.d * .5, 'sit', d.h || 14); G.tgKeys.on = .01; }
    return true;
  };

  // ---------- seat: Ralph takes the warm spot ----------
  function seatTick(G, dt) {
    var W = G.W, R = G.cats.ralph;
    if (G.tgSeat) { var T = G.tgSeat; T.t -= dt; var p0 = W.byUid[T.uid]; if (T.t <= 0 || !p0 || [G.people.sarah, G.people.keegan].some(function (a) { return a.on === T.uid; }) || (R.held !== 'tg' && !R.path.length)) { if (R.held === 'tg') release(R, rand(5, 15)); G.tgSeat = null; } }
    ['sarah', 'keegan'].forEach(function (w) {
      var a = G.people[w], was = G.tgWasOn && G.tgWasOn[w]; (G.tgWasOn || (G.tgWasOn = {}))[w] = a.on || null;
      if (!was || a.on === was || !cats() || quiet(G) || G.tgSeat || !free(R)) return;
      var p = W.byUid[was], d = p && W.def(p); if (!d || (d.use !== 'chair' && d.use !== 'sofa') || p.host || R.f !== W.floorOf(p) || Math.hypot(R.x - p.x, R.y - p.y) > 9) return;
      if (Math.random() > pace('warmSeat', .35)) return;
      var ut = useTile(G, p); if (!ut) return;
      G.tgSeat = { uid: p.uid, t: rand(60, 120) };
      SS.agentGetUp(G, R); R.held = 'tg';
      if (!SS.walkAgent(G, R, function (f, x, y) { return f === W.floorOf(p) && x === ut[0] && y === ut[1]; })) { R.held = false; G.tgSeat = null; return; }
      R.arrive = function () { if (!W.byUid[p.uid] || [G.people.sarah, G.people.keegan].some(function (b) { return b.on === p.uid; })) { release(R); return; } TG.catOn(G, R, p, d.w / 2, .5, 'loaf', (d.seat || 15) + 1); R.bubble = { icon: 'heart', until: now() + 1800 }; };
    });
  }

  // ---------- patrol: a cat knocks a small thing off, then both curl up on the bed ----------
  function patrolTick(G, dt) {
    var h = hour(), s = G.people.sarah, W = G.W;
    if (!cats() || quiet(G) || G.tgLight || !(h >= 0 && h < 5) || s.pose !== 'lie' || !s.on || done(G, 'patrol')) return;
    var bed = W.byUid[s.on]; if (!bed || W.def(bed).use !== 'bed') return;
    G.tgPatrolT = (G.tgPatrolT === undefined ? rand(60, 240) : G.tgPatrolT) - dt; if (G.tgPatrolT > 0) return; G.tgPatrolT = undefined;
    once(G, 'patrol'); TG.patrol(G, bed);
  }
  TG.patrol = function (G, bed) {
    var W = G.W, cs = [G.cats.louie, G.cats.ralph].filter(function (c) { return !c.held; }); if (!cs.length) return false;
    var c = cs[Math.floor(Math.random() * cs.length)], smalls = W.pieces.filter(function (p) { return p.host && W.def(p).kind === 'small' && !W.def(p).lamp && W.floorOf(p) === c.f; });
    var thing = smalls[Math.floor(Math.random() * smalls.length)];
    var curl = function () { [G.cats.louie, G.cats.ralph].forEach(function (cc, i) { if (cc.held && cc.held !== 'tg') return; var d = W.def(bed); TG.catOn(G, cc, bed, d.w * (i ? .75 : .3), d.d - .25, 'curl', (d.seat || 13) + 2); cc.held = false; cc.wait = rand(120, 300); }); };
    if (!thing) { curl(); return true; }
    var host = W.hostOf(thing); SS.agentGetUp(G, c); c.held = 'tg';
    if (!SS.walkAgent(G, c, function (f, x, y) { return f === W.floorOf(host) && W.useTiles(host).some(function (q) { return q[0] === x && q[1] === y; }); })) { c.held = false; curl(); return true; }
    c.arrive = function () {
      if (W.byUid[thing.uid] && thing.host) {
        var t0 = c.tile(), q = StudioMove.nearestOpen(t0.x, t0.y, W.lot, W.lot, function (x, y) { return W.check({ id: thing.id, f: t0.f, x: x, y: y, r: 0 }, thing).ok; });
        if (q) { thing.knocked = { host: thing.host, spot: thing.spot }; delete thing.host; delete thing.spot; thing.f = t0.f; thing.x = q[0]; thing.y = q[1]; thing.r = 0; SS.forgetSprite(thing.uid); c.bubble = { icon: '!', until: now() + 1500 }; G.changed(true); G.tgKnocked = thing.uid; }
      }
      setTimeout(curl, 2500);
    };
    return true;
  };

  // ---------- nap: Louie curls up by her in the afternoon ----------
  function napTick(G, dt) {
    var s = G.people.sarah, L = G.cats.louie, W = G.W, h = hour();
    if (G.tgNap) {
      if (s.pose !== 'lie' || s.on !== G.tgNap.on || G.scene) { release(L); G.tgNap = null; return; }
      G.tgNap.t += dt; if (Math.floor(G.tgNap.t / 4) !== G.tgNap.z) { G.tgNap.z = Math.floor(G.tgNap.t / 4); L.bubble = { icon: 'z', until: now() + 2000 }; s.bubble = { icon: 'z', until: now() + 2000 }; }
      if (G.tgNap.t > 10 && !G.tgNap.page) { G.tgNap.page = true; TG.page(G, 'asleep'); }
      return;
    }
    if (!cats() || quiet(G) || G.tgLight || h < 12 || h >= 17 || s.pose !== 'lie' || !s.on || !free(L) || G.tgAlarm || done(G, 'nap')) return;
    var p = W.byUid[s.on]; if (!p || !/bed|sofa/.test(W.def(p).use)) return;
    G.tgNapT = (G.tgNapT === undefined ? rand(10, 40) : G.tgNapT) - dt; if (G.tgNapT > 0) return; G.tgNapT = undefined;
    once(G, 'nap'); TG.nap(G, p);
  }
  TG.nap = function (G, p) {
    var L = G.cats.louie, s = G.people.sarah, d = G.W.def(p), M = SS.Model(null, d, p, { x: p.x, y: p.y, rot: p.r || 0 });
    // by her knees: the end of the piece away from her head, toward the middle
    var a = M.wp(d.w * .3, d.d * .6), b = M.wp(d.w * .7, d.d * .6), u = d.use === 'sofa' ? .5 : Math.hypot(a[0] - s.x, a[1] - s.y) < Math.hypot(b[0] - s.x, b[1] - s.y) ? .3 : .7;
    TG.catOn(G, L, p, d.w * u, d.use === 'sofa' ? .62 : d.d * .78, 'curl', (d.seat || 13) + 2);
    G.tgNap = { on: p.uid, t: 0, z: -1 };
  };

  // ---------- hoodie: some evenings ----------
  // only on the map (what she owns and what Style shows stay as they are); pajamas still win at bedtime
  var wear0 = SS.mapWear;
  SS.mapWear = function (G, who, noHat) {
    if (who !== 'sarah' || !G || G.mode !== 'life' || (G.menu && G.menu.kind === 'style') || !couple() || !hoodieOn(G) || SS.sleepTime(G)) return wear0(G, who, noHat);
    var o = Object.assign({}, SS.outfitOf(G, who), { top: null, bottom: null, coat: null, dress: { id: 'charcoal-hoodie-dress', sw: 0 } });
    return SS.wearDesc(o, SS.hairColors(G, who), who, noHat);
  };
  function hoodieOn(G) { var s = G.save && G.save.tg; var h = hour(); return !!(s && s.hoodie === today() && h >= 18); }
  function hoodieTick(G) {
    var s = st(G); if (!couple() || hour() < 18 || s.hoodieAsked === today()) return;
    s.hoodieAsked = today(); if (Math.random() < pace('hoodie', .4)) s.hoodie = today();
  }
  TG.hoodie = function (G, on) { var s = st(G); s.hoodieAsked = today(); s.hoodie = on ? today() : null; };

  // ---------- lamp: him up late at his desk ----------
  function lampTick(G, dt) {
    var h = hour(), s = G.people.sarah, k = G.people.keegan, kd = G.kday, W = G.W;
    if (G.tgLamp) {
      var T = G.tgLamp; T.t += dt;
      if (T.t > pace('lampMins', 30) * 60 || !kd || kd.at !== 'desk') { G.tgLamp = null; var lp = W.byUid[T.lamp]; if (lp) { lp.lit = T.was; SS.forgetSprite(lp.uid); G.version++; } if (kd && kd.at === 'desk') TG.toBed(G); }
      return;
    }
    if (!couple() || quiet(G) || G.tgLight || !(h >= 23 || h < 2) || !kd || kd.at !== 'desk' || k.pose !== 'sit' || s.pose !== 'lie' || !s.on || done(G, 'lamp')) return;
    var bed = W.byUid[s.on]; if (!bed || W.def(bed).use !== 'bed') return;
    once(G, 'lamp'); TG.lamp(G);
  }
  TG.lamp = function (G) {
    var W = G.W, k = G.people.keegan, s = G.people.sarah;
    var lp = W.pieces.filter(function (p) { return W.def(p).lamp && W.floorOf(p) === k.f; }).sort(function (a, b) { return Math.hypot(a.x - k.x, a.y - k.y) - Math.hypot(b.x - k.x, b.y - k.y); })[0];
    G.tgLamp = { t: 0, lamp: lp ? lp.uid : null, was: lp ? !!lp.lit : false };
    if (lp) { lp.lit = true; SS.forgetSprite(lp.uid); G.version++; }
    say(s, line('bed'), 2.2); setTimeout(function () { say(k, line('five'), 2); }, 2400);
  };
  // he heads off to bed: lying in the bed she's in
  TG.toBed = function (G) {
    var W = G.W, k = G.people.keegan, s = G.people.sarah, bed = s.on && W.byUid[s.on] && W.def(W.byUid[s.on]).use === 'bed' ? W.byUid[s.on] : TG.find(G, 'bed'); if (!bed) return false;
    G.kday = { text: 'Asleep', at: 'bed', piece: bed.uid, left: 6 * 3600 };
    SS.agentGetUp(G, k); var ut = W.useTiles(bed), q = ut[1] || ut[0];
    if (SS.walkAgent(G, k, function (f, x, y) { return f === W.floorOf(bed) && ut.some(function (t) { return t[0] === x && t[1] === y; }); })) k.arrive = function () { SS.seatPerson(G, k, bed, 'lie'); };
    return true;
  };

  // ---------- hands: after dinner, the loser walks to the sink ----------
  function handsAfter(G) {
    var s = G.people.sarah, k = G.people.keegan, h = hour();
    if (h < 17 || k.f !== s.f || dist(k, s) > 5 || G.tgLight || G.scene || Math.random() > pace('hands', .5) || !once(G, 'hands')) return;
    TG.hands(G);
  }
  TG.hands = function (G) {
    var s = G.people.sarah, k = G.people.keegan, P = ['rock', 'paper', 'scissors'], a = Math.floor(Math.random() * 3), b = (a + 1 + Math.floor(Math.random() * 2)) % 3;
    var herWin = (a - b + 3) % 3 === 1, win = herWin ? s : k, lose = herWin ? k : s, W = G.W;
    var sink = W.pieces.filter(function (p) { return W.def(p).use === 'sink' && W.useTiles(p).length; }).sort(function (p, q) { return (W.floorOf(p) === s.f ? 0 : 99) + Math.hypot(p.x - s.x, p.y - s.y) - (W.floorOf(q) === s.f ? 0 : 99) - Math.hypot(q.x - s.x, q.y - s.y); })[0];   // the nearest, on this floor if there is one
    G.tgSink = sink ? sink.uid : null;
    return TG.play(G, [{ k: 'meet' },
      { k: 'call', fn: function () { TG.faceEach(s, k); TG.faceEach(k, s); s.hop = k.hop = now() + 300; s.bubble = { icon: 'dots', until: now() + 900 }; k.bubble = { icon: 'dots', until: now() + 900 }; }, secs: 1 },
      { k: 'call', fn: function () { s.bubble = { icon: P[a], until: now() + 1600 }; k.bubble = { icon: P[b], until: now() + 1600 }; }, secs: 1.7 },
      { k: 'call', fn: function () { say(win, line('win'), 1.6); win.hop = now() + 300; lose.bubble = { icon: 'dots', until: now() + 1400 }; }, secs: 1.8 },
      { k: 'call', fn: function () { var ut = sink && useTile(G, sink); if (ut) { SS.agentGetUp(G, lose); SS.walkAgent(G, lose, function (f, x, y) { return f === G.W.floorOf(sink) && x === ut[0] && y === ut[1]; }); } } },
      { k: 'wait2', who: lose.who },
      { k: 'wait', secs: 2 },
      { k: 'back' }], { name: 'hands' });
  };

  (TG.extraTicks || (TG.extraTicks = [])).push(function (G, dt) {
    if (G.mode !== 'life') return;
    alarmTick(G, dt); laundryTick(G); boxTick(G, dt); keyboardTick(G, dt); seatTick(G, dt); patrolTick(G, dt); napTick(G, dt); hoodieTick(G); lampTick(G, dt);
    if (!G.tgHeaps) G.tgFlop = false;
  });
})();
