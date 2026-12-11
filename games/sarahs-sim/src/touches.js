// Sarah's Sim: small together touches (Keegan's call, Dec 7; together.js). A few seconds each, played around whatever the two
// of them are doing: a light scene (SS.TG.play) never stops her or holds taps, and Keegan goes back to his day after.
// Which touches are on, how often, and every word come from the private data (SS_PRIVATE.romance); the repo's placeholder
// turns them all off.
//   touch: when he walks past her close by, now and then one gives the other a quick tap: a small hand pop, a hop, a bubble.
//          At most once an hour (pacing.tapMins). One time in three she gets him first. A cat nearby walks off, unimpressed.
//   idle:  every 10 to 20 minutes (pacing.idleMins) while both are idle within 4 tiles, one of a few small moments fits what
//          they're doing: a heart sent across the room, a wink, a look, a hug at the stove, a kiss on the head, a sway in the
//          kitchen, a mug brought over in the morning, a blanket over her if she dozed off on the sofa
//   after the charger hunt: he comes over with a kiss on the head
(function () {
  var TG = SS.TG, K = TG.K;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function now() { return performance.now(); }
  function PV() { return TG.data(); }
  function pace(k, d) { var p = PV().pacing || {}; return p[k] !== undefined ? p[k] : d; }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function line(G, key, list) { return TG.pick(G, key, list || []); }
  function say(a, text, secs, icon) { a.bubble = text ? { text: text, until: now() + (secs || 1.6) * 1000 } : { icon: icon || 'heart', until: now() + (secs || 1.6) * 1000 }; }
  TG.say = say;
  function idleOf(G) { // she's free: no action, not walking, no screen or question up
    var s = G.people.sarah; return G.mode === 'life' && !G.scene && !G.tgRest && !G.tgLight && !G.menu && !G.confirm && !G.bubble && !G.hunt && !G.act && !s.path.length && !G.queue.length;
  }
  function kFree(G) { var k = G.people.keegan; return !(G.kday && G.kday.busy) && !k.held && k.f === G.people.sarah.f; }

  // ---------- steps ----------
  // meet: he walks to a tile beside her (the nearest open one)
  K.meet = {
    start: function (G, S, st) {
      var W = G.W, s = G.people.sarah, k = G.people.keegan, sx = Math.floor(s.x), sy = Math.floor(s.y);
      S.movedK = true; SS.agentGetUp(G, k);
      var ok = SS.walkAgent(G, k, function (f, x, y) { return f === s.f && Math.abs(x - sx) + Math.abs(y - sy) === 1; });
      if (!ok) return false;
    },
    tick: function (G) { return !G.people.keegan.path.length; }, max: 25
  };
  // pose: the hug (or the kiss) held for a few seconds; sway: side to side by a pixel
  K.pose = {
    start: function (G, S, st) { S.acts = true; var s = G.people.sarah, k = G.people.keegan; if (s.f !== k.f || dist(s, k) > 1.6) return false; TG.faceEach(s, k); TG.faceEach(k, s); if (st.sway) { s.sway = k.sway = 1; } },
    tick: function (G, S, st) {
      var s = G.people.sarah, k = G.people.keegan; SS.hugPose(G, s, k, !!st.kiss, Math.floor(S.t * 4) + (st.kiss ? 3 : 0));
      if (st.kiss && st.noPop) { if (s.act) s.act.pop = false; if (k.act) k.act.pop = false; }
      if (st.notes && Math.floor(S.t / 1.2) !== S.nb) { S.nb = Math.floor(S.t / 1.2); TG.heartAt(G, s.f, (s.x + k.x) / 2, (s.y + k.y) / 2, 50, { kind: 'note', life: 1600, dy: -7 }); }
      if (st.mid && S.t >= st.secs / 2 && !S.midDone) { S.midDone = true; st.mid(G, S); }
      return S.t >= (st.secs || 2);
    },
    done: function (G) { var s = G.people.sarah, k = G.people.keegan; [s, k].forEach(function (a) { a.act = null; a.extra = null; a.sway = null; a.barPos = null; }); }
  };
  K.back = { start: function (G) { if (SS.keeganBack) SS.keeganBack(G); var S = G.tgLight; if (S) S.movedK = false; return false; } };

  // ---------- the quick tap (a pair picture where there is one, else the code version) ----------
  function tapScene(G, herFirst) {
    var s = G.people.sarah, k = G.people.keegan, by = herFirst ? s : k, to = herFirst ? k : s, p = PV().pat || {};
    var cat = [G.cats.louie, G.cats.ralph].filter(function (c) { return c.f === s.f && dist(c, s) < 3 && !c.held; })[0];
    return [
      { k: 'call', fn: function (G2, S) { k.path = []; k.arrive = null; TG.faceEach(by, to); TG.faceEach(to, by); G.tgPair = { slot: herFirst ? 'pairTapB' : 'pairTapA', leftWho: by.who }; by.hand = { until: now() + 700, to: to }; say(by, 'pat!', 1); TG.heartOver(G, to, { life: 1200 }); }, secs: .7 },
      { k: 'call', fn: function () { to.hop = now() + 400; say(to, null, 1, '!'); if (cat) catOff(G, cat); }, secs: 1 },
      { k: 'call', fn: function () { G.tgPair = null; say(to, line(G, herFirst ? 'pat.him' : 'pat.her', herFirst ? p.him : p.her), 1.8); TG.page(G, 'pat'); }, secs: 1.9 }
    ];
  }
  // a cat near a noise flattens its ears and walks off slowly
  function catOff(G, c) {
    var W = G.W; SS.agentGetUp(G, c); c.bubble = { icon: 'grumpy', until: now() + 1800 }; var sp = c.speed; c.speed = sp * .6;
    var fx = Math.floor(c.x), fy = Math.floor(c.y);
    if (SS.walkAgent(G, c, function (f, x, y) { return f === c.f && Math.abs(x - fx) + Math.abs(y - fy) >= 3; })) c.arrive = function () { c.speed = sp; c.pose = 'loaf'; c.wait = rand(6, 12); }; else c.speed = sp;
  }
  TG.tap = function (G, herFirst) {
    if (herFirst === undefined) herFirst = Math.random() < 1 / 3;
    TG.state(G).tapAt = Date.now();
    return TG.play(G, tapScene(G, herFirst), { name: 'tap' });
  };

  // ---------- the idle touches ----------
  var IDLE = TG.IDLE = {
    // a heart sent across the room: an arc to the other, who catches it with a hop; a cat in the way gets it on the head
    send: { can: function (G) { var s = G.people.sarah, k = G.people.keegan; return dist(s, k) >= 1.5 && !k.path.length; },
      steps: function (G) {
        var s = G.people.sarah, k = G.people.keegan, by = Math.random() < .5 ? s : k, to = by === s ? k : s;
        var cat = [G.cats.louie, G.cats.ralph].filter(function (c) { return c.f === s.f && segDist(c, by, to) < .6 && dist(c, by) > .6 && dist(c, to) > .6; })[0];
        var end = cat || to;
        return [{ k: 'call', fn: function () { TG.faceEach(by, to); say(by, null, 1, 'heart'); }, secs: .6 },
          { k: 'call', fn: function () { arc(G, by, end, 1.4); }, secs: 1.5 },
          { k: 'call', fn: function () { if (cat) say(cat, null, 1.8, 'dots'); else { to.hop = now() + 400; say(to, null, 1.4, 'heart'); } }, secs: 1.6 }];
      } },
    // a wink and a line; the other answers with a heart
    wink: { can: function () { return (PV().flirt || []).length > 0; },
      steps: function (G) { var s = G.people.sarah, k = G.people.keegan, by = Math.random() < .5 ? s : k, to = by === s ? k : s;
        return [{ k: 'call', fn: function () { TG.faceEach(by, to); by.wink = now() + 900; say(by, line(G, 'flirt', PV().flirt), 1.8); }, secs: 1.9 }, { k: 'call', fn: function () { say(to, null, 1.4, 'heart'); }, secs: 1.4 }]; } },
    // while she paints, crafts or reads, he stops and looks; she turns and catches him; he looks away whistling
    look: { busyOk: true, can: function (G) { var a = G.act && G.act.started && G.act.job.act; return !!(a && /^(paint|craft|read)$/.test(a.fx || '')) && !G.people.keegan.path.length; },
      steps: function (G) { var s = G.people.sarah, k = G.people.keegan, l = PV().lines || {};
        return [{ k: 'call', fn: function () { TG.faceEach(k, s); say(k, l.look || null, 1.6, 'dots'); }, secs: 1.8 },
          { k: 'call', fn: function () { say(s, null, 1.2, '!'); }, secs: 1.2 },
          { k: 'call', fn: function () { say(k, null, 1.8, 'note'); TG.page(G, 'looking'); }, secs: 1.8 }]; } },
    // while he cooks, she comes up behind him for a hug; Ralph turns up at their feet asking for food
    stove: { can: function (G) { var k = G.people.keegan; return !!(G.kday && G.kday.at === 'stove' && !k.path.length && G.W.byUid[G.kday.piece]); },
      steps: function (G) { var s = G.people.sarah, k = G.people.keegan;
        return [{ k: 'call', fn: function (G2, S) { SS.walkAgent(G, s, function (f, x, y) { return f === k.f && Math.abs(x - Math.floor(k.x)) + Math.abs(y - Math.floor(k.y)) === 1; }); S.sWalk = true; } },
          { k: 'wait2', who: 'sarah' }, { k: 'pose', secs: 3, mid: function () { SS.callRalph(G, G.W.byUid[G.kday.piece] || k); } }]; } },
    // he walks by while she reads or scrolls and gives her a kiss on the head, then goes back
    head: { busyOk: true, can: function (G) { var a = G.act && G.act.started && G.act.job.act; return !!((a && a.fx === 'read') || (G.idle && G.idle.phone)); },
      steps: function (G) { return headKiss(G); } },
    // in the evening, a hug and a slow sway with notes; halfway Louie walks right between them
    dance: { can: function (G) { var h = SS.now().getHours(), s = G.people.sarah; return h >= 17 && h < 23 && s.pose === 'stand' && !s.on && kFree(G); },
      steps: function (G) {
        return [{ k: 'meet' }, { k: 'pose', secs: 5, sway: true, notes: true, mid: function () { louieThrough(G); } }, { k: 'call', fn: function () { TG.page(G, 'dance'); } }, { k: 'back' }];
      } },
    // mornings, he brings her a mug, a heart, and goes back
    mug: { busyOk: true, can: function (G) { var h = SS.now().getHours(); return h >= 6 && h < 11 && kFree(G); },
      steps: function (G) { var s = G.people.sarah, k = G.people.keegan;
        return [{ k: 'call', fn: function () { k.mug = true; } }, { k: 'meet' }, { k: 'call', fn: function () { k.mug = null; s.mug = now() + 20000; TG.faceEach(k, s); TG.heartOver(G, s, { life: 1400 }); say(s, null, 1.4, 'heart'); }, secs: 1.5 }, { k: 'back' }]; } },
    // she dozed off lying on the sofa: he puts a throw over her and turns the nearest lamp down
    tuck: { busyOk: true, can: function (G) { var s = G.people.sarah, p = s.on && G.W.byUid[s.on]; return s.pose === 'lie' && !!p && G.W.def(p).use === 'sofa' && !s.blanket && kFree(G); },
      steps: function (G) { var s = G.people.sarah;
        return [{ k: 'meet' }, { k: 'call', fn: function () { s.blanket = true; var W = G.W, l = W.pieces.filter(function (p) { return W.def(p).lamp && p.lit && W.floorOf(p) === s.f; }).sort(function (a, b) { return dist(a, s) - dist(b, s); })[0]; if (l) { l.lit = false; SS.forgetSprite(l.uid); G.version++; } TG.heartOver(G, s, { life: 1600 }); }, secs: 1.5 }, { k: 'back' }]; } }
  };
  function headKiss(G) {
    var s = G.people.sarah, k = G.people.keegan;
    return [{ k: 'meet' }, { k: 'call', fn: function () { TG.faceEach(k, s); k.lean = now() + 900; TG.heartOver(G, s, { life: 1400, s: 1 }); say(s, null, 1.4, 'heart'); }, secs: 1.4 }, { k: 'back' }];
  }
  TG.headKiss = headKiss;
  // midnight on New Year's Eve (dates Job 3): in the same room they hug (a kiss where kisses are on); otherwise they just cheer
  TG.newYear = function (G) {
    var s = G.people && G.people.sarah, k = G.people && G.people.keegan; if (!s || !k) return null;
    var W = G.W, rs = W.room(s.f, Math.floor(s.x), Math.floor(s.y)), rk = W.room(k.f, Math.floor(k.x), Math.floor(k.y));
    if (TG.on('flirt') && s.f === k.f && rs && rs === rk && !G.scene && !G.tgRest && !s.hidden && !k.hidden && kFree(G) &&
      TG.play(G, [{ k: 'meet' }, { k: 'pose', secs: 4, kiss: TG.on('kisses'), noPop: true }, { k: 'call', fn: function () { TG.heartOver(G, s, { life: 1400 }); } }, { k: 'back' }], { name: 'newyear' })) return 'hug';
    say(s, 'Happy New Year!', 2.4); say(k, 'Happy New Year!', 2.4); return 'cheer';
  };
  // wait2: wait until one of them stops walking
  K.wait2 = { tick: function (G, S, st) { return !G.people[st.who || 'sarah'].path.length; }, max: 20 };
  function segDist(p, a, b) { var dx = b.x - a.x, dy = b.y - a.y, L = dx * dx + dy * dy || 1, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / L)); return Math.hypot(a.x + t * dx - p.x, a.y + t * dy - p.y); }
  // a heart in an arc from one to the other
  function arc(G, a, b, secs) { var fx = G.tgFx || (G.tgFx = []); fx.push({ kind: 'heart', arc: true, f: a.f, x: a.x, y: a.y, z: 40, x1: b.x, y1: b.y, z1: b.kind === 'cat' ? 20 : 40, t0: now(), life: secs * 1000, dx: 0, dy: 0 }); }
  // Louie walks right between them, and they step round him
  function louieThrough(G) {
    var L = G.cats.louie, s = G.people.sarah, k = G.people.keegan, W = G.W; if (L.held) return;
    var mx = Math.floor((s.x + k.x) / 2), my = Math.floor((s.y + k.y) / 2), q0 = TG.openNear(W, s.f, mx - 2, my + 2), q1 = TG.openNear(W, s.f, mx + 2, my - 2);
    if (!q0 || !q1) return; TG.place(G, L, s.f, q0[0], q0[1]); SS.walkAgent(G, L, function (f, x, y) { return f === s.f && x === q1[0] && y === q1[1]; });
    setTimeout(function () { say(s, (PV().lines || {}).dance || null, 1.4, 'dots'); }, 900);
  }

  // ---------- when they happen ----------
  TG.touchTick = function (G, dt) {
    if (G.mode !== 'life' || G.scene || G.tgRest || G.tgLight || G.menu || G.confirm) return;
    var s = G.people.sarah, k = G.people.keegan, st = TG.state(G);
    // the quick tap: he walks right past her
    if (TG.on('pat') && k.path.length && !s.path.length && !G.act && s.pose === 'stand' && !s.on && k.f === s.f && dist(s, k) < 1.3 && !(G.kday && G.kday.busy)) {
      if (!G.tgPassed) { G.tgPassed = true; if (Date.now() - (st.tapAt || 0) > pace('tapMins', 60) * 60000 && Math.random() < pace('tapChance', .5)) { TG.tap(G); return; } }
    } else if (dist(s, k) > 2) G.tgPassed = false;
    // the idle touches: every 10 to 20 minutes while both are idle within 4 tiles
    if (!TG.on('flirt') || k.f !== s.f || dist(s, k) > 4) return;
    var free = idleOf(G), list = Object.keys(IDLE).filter(function (id) { var t = IDLE[id]; return (free || (t.busyOk && !G.scene && !G.menu && !G.confirm && !s.path.length)) && (!t.can || t.can(G)); });
    if (!list.length) return;
    if (G.tgIdleT === undefined) G.tgIdleT = rand(pace('idleMin', 10), pace('idleMax', 20)) * 60;
    G.tgIdleT -= dt; if (G.tgIdleT > 0) return;
    G.tgIdleT = rand(pace('idleMin', 10), pace('idleMax', 20)) * 60;
    TG.touch(G, TG.pick(G, 'touch', list));
  };
  TG.touch = function (G, id) { var t = IDLE[id]; if (!t || (t.can && !t.can(G))) return null; return TG.play(G, t.steps(G), { name: id }); };
  // after she finds the charger (phone.js): he comes over with a kiss on the head
  TG.charged = function (G) { if (TG.on('flirt') && kFree(G) && !G.scene && !G.tgLight) TG.play(G, headKiss(G), { name: 'charged' }); };
  (TG.extraTicks || (TG.extraTicks = [])).push(TG.touchTick);
})();
