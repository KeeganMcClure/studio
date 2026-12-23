// Sarah's Sim: kisses and cuddles (Keegan's call, Dec 7; together.js). Variations on the together actions that already exist,
// and a few on their own. Which are on, and every word, come from the private data (SS_PRIVATE.romance); the placeholder turns
// them all off, so the actions play exactly as before.
//   kisses: a quick one when he heads off to his desk; one in bed in the morning (then Louie turns up wanting breakfast);
//           and now and then her Kiss is a long one, held, the hearts coming, that Louie walks right into half the time
//   in bed: lying in together (Lie in, Go to bed) on a double bed, they lie close, with a pair picture where there is one;
//           Louie curls at their feet, Ralph squeezes between the pillows
//   on the sofa: Cuddle up is one of three ways of sitting together. A pair picture where there is one and it fits the
//           sofa, else the code version, else sitting close. Ralph sometimes climbs on, turns round three times and settles
//           (if they stay, a page; if they get up first, he stalks off); Louie sometimes sits on the arm beside them
// Pictures: a front-view pair on a sofa sits on the normal sit's own seat line (the hips where sprites.js puts a sitting
// figure's hips) at his seat, turned so she is on her own side; one that would poke past the sofa's ends uses the code version.
(function () {
  var TG = SS.TG, K = TG.K, FH = SS.FH;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function now() { return performance.now(); }
  function PV() { return TG.data(); }
  function dist(a, b) { return Math.hypot(a.x - b.x, a.y - b.y); }
  function today() { return SS.now().toDateString(); }
  var say = TG.say;

  // ---------- the hooks from agents.js: every tick of a started action, and its end ----------
  TG.actTick = function (G, A, a, dt, beat) {
    if (G.mode !== 'life') return;
    var s = G.people.sarah, k = G.people.keegan, W = G.W;
    if (!A.tg) A.tg = { t0: A.t };
    var V = A.tg;
    // the long kiss
    if (a.fx === 'kiss' && TG.on('kisses')) {
      if (V.long === undefined) { V.long = Math.random() < pace('longKiss', .3); if (V.long) { A.dur = pace('longSecs', 6); V.louie = Math.random() < .5; } }
      if (V.long) {
        if (s.act && A.t > .8) s.act.pop = true;   // her foot stays up
        if (Math.floor(A.t / .6) !== V.h) { V.h = Math.floor(A.t / .6); TG.heartAt(G, s.f, (s.x + k.x) / 2, (s.y + k.y) / 2, 50, { life: 1500, dy: -9 }); }
        if (V.louie && A.t > 2.4 && !V.lw) { V.lw = true; louieInto(G); }
        if (V.louie && V.lw && !V.stop && G.cats.louie.held === 'tg' && !G.cats.louie.path.length) { V.stop = true; A.t = A.dur; V.after = (PV().lines || {}).smooch || null; }
      }
    }
    // lying in together on a double bed
    if (a.how === 'lie' && a.together && TG.on('cuddles') && !V.bed) {
      var bed = s.on && W.byUid[s.on];
      if (bed && W.def(bed).use === 'bed' && W.def(bed).w >= 2 && k.on === bed.uid && s.pose === 'lie' && k.pose === 'lie') {
        V.bed = bed.uid; G.tgBedPair = { bed: bed.uid }; k.lieToward = s; k.lieShift = 4;
        catsOnBed(G, bed, V);
      }
    }
    // cuddling up on the sofa
    if (a.name === 'CUDDLE UP' && TG.on('cuddles') && !V.sofa) {
      var so = s.on && W.byUid[s.on];
      if (so && W.def(so).use === 'sofa' && k.on === so.uid && s.pose === 'sit' && k.pose === 'sit' && !s.path.length && !k.path.length) { V.sofa = so.uid; sofaStart(G, so, V); }
    }
    if (V.sofa) sofaTick(G, A, V, dt);
    // with the cuddles switched off (the repo's placeholder, so Dev), the pictures alone (Keegan's pick, Dec 8): cuddling up
    // on the sofa shows the cuddle picture; lying in on a double bed is the two of them under its own quilt (bednight.js); no
    // extras, no cats, no words
    if (!TG.on('cuddles') && !V.plain) {
      var on = s.on && W.byUid[s.on], du = on && W.def(on);
      if (a.name === 'CUDDLE UP' && du && du.use === 'sofa' && k.on === on.uid && s.pose === 'sit' && k.pose === 'sit' && !s.path.length && !k.path.length) { V.plain = 'sofa'; G.tgSofa = { sofa: on.uid, close: true, plain: true }; }
      if (a.how === 'lie' && a.together && du && du.use === 'bed' && du.w >= 2 && k.on === on.uid && s.pose === 'lie' && k.pose === 'lie') { V.plain = 'bed'; G.tgBedPair = { bed: on.uid, plain: true }; }
    }
  };
  TG.actEnd = function (G, A, cancelled) {
    var V = A && A.tg; if (!V) return;
    var s = G.people.sarah, k = G.people.keegan;
    if (V.bed) { G.tgBedPair = null; k.lieToward = null; k.lieShift = null; s.lieToward = null; }
    if (V.sofa) sofaEnd(G, A, V, cancelled);
    if (V.plain === 'sofa') { G.tgSofa = null; s.inPic = null; }
    if (V.plain === 'bed') G.tgBedPair = null;
    (V.cats || []).forEach(function (c) { if (c.held === 'tg') { c.held = false; c.wait = rand(3, 8); if (c.on && G.W.byUid[c.on]) SS.agentGetUp(G, c); } });
    var L = G.cats.louie; if (L.held === 'tg') { L.held = false; L.wait = 3; }
    if (V.after) setTimeout(function () { say(s, V.after, 1.8); }, 50);
  };
  function pace(k, d) { var p = PV().pacing || {}; return p[k] !== undefined ? p[k] : d; }

  // a cat put on a piece by hand, at a point on its top (u, v in the piece's own tiles)
  function catOn(G, c, p, u, v, pose, z) {
    var W = G.W, d = W.def(p), M = SS.Model(null, d, p, { x: p.x, y: p.y, rot: p.r || 0 }), q = M.wp(u, v);
    SS.agentGetUp(G, c); c.path = []; c.arrive = null; c.held = 'tg'; c.f = W.floorOf(p); c.x = q[0]; c.y = q[1]; c.z = z === undefined ? (d.seat || 12) : z; c.on = p.uid; c.pose = pose || 'loaf';
  }
  TG.catOn = catOn;
  function catsOnBed(G, bed, V) {
    var d = G.W.def(bed); V.cats = [];
    var L = G.cats.louie, R = G.cats.ralph;
    if (!L.held) { catOn(G, L, bed, d.w * .5, d.d - .22, 'curl', (d.seat || 13) + 2); V.cats.push(L); }
    if (!R.held && Math.random() < .6) { catOn(G, R, bed, d.w * .5, .3, 'loaf', (d.seat || 13) + 3); V.cats.push(R); }
  }
  // Louie walks right into the two of them
  function louieInto(G) {
    var L = G.cats.louie, s = G.people.sarah, W = G.W; if (L.held) return;
    var q = TG.openNear(W, s.f, Math.floor(s.x) + 3, Math.floor(s.y) + 1); if (!q) return;
    SS.agentGetUp(G, L); L.held = 'tg'; TG.place(G, L, s.f, q[0], q[1]); L.held = 'tg';
    var tx = Math.floor(s.x), ty = Math.floor(s.y);
    SS.walkAgent(G, L, function (f, x, y) { return f === s.f && Math.abs(x - tx) + Math.abs(y - ty) <= 1; });
    L.arrive = function () { L.pose = 'sit'; L.bubble = { icon: '!', until: now() + 1500 }; };
  }

  // ---------- on the sofa ----------
  function sofaStart(G, so, V) {
    var s = G.people.sarah, k = G.people.keegan, kinds = ['close', 'feet', 'lap'].filter(function (x) { return x !== 'lap' || TG.pic('sofaLap'); });
    var kind = G.tgForceSofa || TG.pick(G, 'sofa', kinds), fit = null;   // the checks pick one
    if (SS.seatAway && SS.seatAway(G.W, so)) kind = 'close';   // a sofa turned away: sitting close, both from behind (her feet or head in his lap face you; Dec 15)
    if (kind !== 'close') { fit = sofaFit(G, so, kind === 'feet' ? 'sofaFeet' : 'sofaLap'); if (!fit && !(kind === 'feet' && codeFeetFits(G, so))) kind = 'close'; }
    V.kind = kind; V.fit = fit;
    if (fit) { place(G, k, so, fit.kSpot); G.tgSofa = { sofa: so.uid, slot: fit.slot, flip: fit.flip }; s.x = k.x; s.y = k.y; s.z = k.z; }   // both in the one picture
    else if (kind === 'feet') { var sp = spots(G, so), ks = 0; place(G, k, so, ks); s.x = sp[sp.length - 1][0]; s.y = sp[sp.length - 1][1]; s.pose = 'lie'; V.lay = true; }
    else { G.tgSofa = { sofa: so.uid, close: true }; }
    V.ralph = Math.random() < pace('ralphJoins', .5) && !G.cats.ralph.held ? 'walk' : null;
    V.louieArm = !V.ralph && Math.random() < .5 && !G.cats.louie.held;
    if (V.louieArm) { var d = G.W.def(so); catOn(G, G.cats.louie, so, fit && fit.flip ? d.w - .12 : .12, .5, 'sit', (d.seat || 15) + 5); V.cats = [G.cats.louie]; }
  }
  function sofaTick(G, A, V, dt) {
    var s = G.people.sarah, k = G.people.keegan, so = G.W.byUid[V.sofa]; if (!so) return;
    if (V.kind === 'feet' && !V.fit && Math.floor(A.t / 3) !== V.tapB) { V.tapB = Math.floor(A.t / 3); if (V.tapB % 2) k.hand = { until: now() + 500, to: s }; }   // he taps her foot now and then
    // Ralph comes over after a few seconds, climbs on, turns round three times and loafs
    if (V.ralph === 'walk' && A.t > 3) {
      var R = G.cats.ralph; V.ralph = 'going'; SS.agentGetUp(G, R); R.held = 'tg'; V.cats = (V.cats || []).concat([R]);
      var ut = G.W.useTiles(so), f = G.W.floorOf(so);
      if (!SS.walkAgent(G, R, function (ff, x, y) { return ff === f && ut.some(function (q) { return q[0] === x && q[1] === y; }); })) { R.held = false; V.ralph = null; }
      else R.arrive = function () { var d = G.W.def(so), mid = sofaMid(G, so); catOn(G, R, so, mid[0], .55, 'sit', (d.seat || 15) + 4); V.ralph = 'turn'; V.rt = A.t; };
    }
    if (V.ralph === 'turn') { var R2 = G.cats.ralph, n = Math.floor((A.t - V.rt) / .5); if (n < 6) R2.flip = n % 2 === 0; else { R2.pose = 'loaf'; V.ralph = 'on'; V.ron = A.t; R2.bubble = { icon: 'heart', until: now() + 2000 }; } }
  }
  function sofaEnd(G, A, V, cancelled) {
    var s = G.people.sarah; G.tgSofa = null; s.inPic = null;
    if (V.ralph === 'on' || V.ralph === 'turn') {
      var R = G.cats.ralph;
      if (cancelled && A.t - (V.ron || A.t) < 60) { R.held = false; SS.agentGetUp(G, R); R.bubble = { icon: 'grumpy', until: now() + 2200 }; R.wait = 0; }   // got up too soon: he leaves offended
      else if (!cancelled) TG.page(G, 'ralph');
    }
  }
  // the sofa's seat spots (as agents.js seats people), and the middle of the seat
  function spots(G, so) { var W = G.W, d = W.def(so), M = SS.Model(null, d, so, { x: so.x, y: so.y, rot: so.r || 0 }), n = Math.max(1, Math.round(d.w)), out = []; for (var i = 0; i < n; i++) out.push(M.wp((i + .5) * d.w / n, .62)); return out; }
  function sofaMid(G, so) { var d = G.W.def(so); return [d.w / 2, .55]; }
  function place(G, a, so, i) { var sp = spots(G, so)[i]; a.x = sp[0]; a.y = sp[1]; }
  // does a picture fit on this sofa, with him at one end and her toward the other? Returns { slot, kSpot, flip } or null
  function sofaFit(G, so, slot) {
    var pic = TG.pic(slot); if (!pic) return null;
    var meta = ((PV().artFit || {})[slot]) || { x: Math.floor(pic.w / 2), hip: pic.h - 15 }, W = G.W, d = W.def(so), Z = W.floorOf(so) * FH;
    // the sofa's outline on screen: its four corners at seat height; nothing of the picture may reach past it
    var M = SS.Model(null, d, so, { x: so.x, y: so.y, rot: so.r || 0 }), xs = [[0, 0], [d.w, 0], [d.w, d.d], [0, d.d]].map(function (u) { var q = M.wp(u[0], u[1]); return SS.vp(q[0], q[1], Z + (d.seat || 15))[0]; });
    var lo = Math.min.apply(null, xs) + 1, hi = Math.max.apply(null, xs) - 1, sp = spots(G, so), best = null;
    var order = slot === 'sofaLap' ? sp.map(function (q, i) { return i; }).sort(function (a, b) { return Math.abs(a - (sp.length - 1) / 2) - Math.abs(b - (sp.length - 1) / 2); }) : [0, sp.length - 1];
    order.forEach(function (i) {
      var x = SS.vp(sp[i][0], sp[i][1], Z)[0], mid = SS.vp((sp[0][0] + sp[sp.length - 1][0]) / 2, (sp[0][1] + sp[sp.length - 1][1]) / 2, Z)[0], flip = mid > x;   // she lies toward the middle: on the left as drawn, so flip when the middle is to his right
      var left = flip ? x - (pic.w - meta.x) : x - meta.x, right = left + pic.w;
      // her side only: his own half is where the normal sit puts him anyway
      var ok = slot === 'sofaFeet' ? (flip ? right <= hi : left >= lo) : (left >= lo - 4 && right <= hi + 4);
      if (ok && !best) best = { slot: slot, kSpot: i, flip: flip };
    });
    return best;
  }
  TG.sofaFit = sofaFit;
  // her lying along a sofa in code fits only a sofa three seats long (the lying figure is about two seats wide)
  function codeFeetFits(G, so) { return G.W.def(so).w >= 3; }
  TG.codeFeetFits = codeFeetFits;
  // drawn with the world (together.js items): the pair picture on the sofa, at his seat on the sit's own seat line
  TG.sofaItem = function (W, f, Z, items, byUid) {
    var G = SS.G, T = G.tgSofa; if (!T) return;
    if (T.close) { cuddleItem(G, W, f, Z, items, byUid, T); return; }
    var so = W.byUid[T.sofa], pic = TG.pic(T.slot), k = G.people.keegan, s = G.people.sarah; if (!so || !pic || W.floorOf(so) !== f || k.on !== so.uid || s.on !== so.uid) return;
    var d = W.def(so), meta = ((PV().artFit || {})[T.slot]) || { x: Math.floor(pic.w / 2), hip: pic.h - 15 }, q = SS.vp(k.x, k.y, Z + (d.seat || 15)), floorY = q[1] + (d.seat || 15);
    var hipY = floorY + 2 - SS.SIT_BODY.keegan.H + SS.SIT_BODY.keegan.hip, x = Math.round(q[0]), y = Math.round(hipY - meta.hip) + 4, vc = SS.vxy(k.x, k.y);   // 4 px down, onto the cushion (Dec 22)
    var it = { kind: 'tg', x0: vc[0] - .2, x1: vc[0] + .2, y0: vc[1] - .2, y1: vc[1] + .2, z0: Z + (d.seat || 15), z1: Z + (d.seat || 15) + 30, head: [x, y + 2],
      draw: function (c) { if (T.flip) { c.save(); c.translate(x, 0); c.scale(-1, 1); c.drawImage(pic.im, -meta.x, y); c.restore(); } else c.drawImage(pic.im, x - meta.x, y); } };
    if (byUid && byUid[so.uid]) it.after = byUid[so.uid];
    items.push(it); s.inPic = k.inPic = it.head; T.drawn = [T.flip ? x - (pic.w - meta.x) : x - meta.x, y, pic.w, pic.h];
  };
  // cuddled up (pose-cuddle, Dec 8): one picture of the two of them, in place of the two seated figures. Its feet (the
  // anchor) on the floor under the middle of their two seats, so its seat is the sofa's, as with sitting; turned so she's on
  // her own side. One that would poke past the sofa's ends, or with nobody in pictures, leaves the code version
  function cuddleItem(G, W, f, Z, items, byUid, T) {
    var so = W.byUid[T.sofa], s = G.people.sarah, k = G.people.keegan; T.pic = false;
    if (!so || W.floorOf(so) !== f || k.on !== so.uid || s.on !== so.uid || s.pose !== 'sit' || k.pose !== 'sit' || s.path.length || k.path.length) return;
    if (SS.seatAway && SS.seatAway(W, so)) return;   // a sofa turned away: each sits from behind (the cuddle picture faces you; Dec 15)
    var P = SS.artPairPic && SS.artPairPic('pose-cuddle'); if (!P) return;
    var d = W.def(so), ps = SS.vp(s.x, s.y, Z), pk = SS.vp(k.x, k.y, Z), flip = ps[0] > pk[0], x = Math.round((ps[0] + pk[0]) / 2), y = Math.round((ps[1] + pk[1]) / 2) + 4;   // 4 px down, onto the cushion (Dec 22)
    var M = SS.Model(null, d, so, { x: so.x, y: so.y, rot: so.r || 0 }), xs = [[0, 0], [d.w, 0], [d.w, d.d], [0, d.d]].map(function (u) { var q = M.wp(u[0], u[1]); return SS.vp(q[0], q[1], Z)[0]; });
    var left = flip ? x - (P.im.width - 1 - P.an[0]) : x - P.an[0], right = left + P.im.width;
    if (left < Math.min.apply(null, xs) - 4 || right > Math.max.apply(null, xs) + 4) return;
    var vc = SS.vxy((s.x + k.x) / 2, (s.y + k.y) / 2), top = y - P.an[1];
    var it = { kind: 'tg', x0: vc[0] - .2, x1: vc[0] + .2, y0: vc[1] - .2, y1: vc[1] + .2, z0: Z + (d.seat || 15), z1: Z + (d.seat || 15) + 30, head: [x, top + 2],
      draw: function (c) { SS.drawPairPic(c, P, flip ? x + P.an[0] + 1 - P.im.width : x - P.an[0], top, flip); SS.drawSeatArm(c, W, so); } };   // its zoom picture at zoom (spec 015)
    if (byUid && byUid[so.uid]) it.after = byUid[so.uid];
    items.push(it); s.inPic = k.inPic = it.head; T.pic = true; T.drawn = [left, top, P.im.width, P.im.height];
  }
  TG.cuddleItem = cuddleItem;
  // sitting close: a throw over both, in a cozy color (not over the cuddle picture: their laps are drawn in it)
  TG.closeOver = function (c, a, p) {
    var G = SS.G, T = G && G.tgSofa; if (!T || !T.close || T.pic || T.plain || a.who !== 'sarah' || a.pose !== 'sit' || a.sitMode === 'back') return;   // no lap throw seen from behind (Dec 15)
    var k = G.people.keegan; if (!k.lastP || k.on !== a.on) return;
    var x0 = Math.round(Math.min(p[0], k.lastP[0]) - 7), x1 = Math.round(Math.max(p[0], k.lastP[0]) + 7), y = Math.round(Math.max(p[1], k.lastP[1]) + (a.z || 15) - 12);
    c.fillStyle = '#3b2430'; c.fillRect(x0 - 1, y - 1, x1 - x0 + 2, 6); c.fillStyle = '#7fa7a0'; c.fillRect(x0, y, x1 - x0, 4); c.fillStyle = '#a7c7c0'; c.fillRect(x0, y, x1 - x0, 1);
    for (var xx = x0 + 2; xx < x1; xx += 4) { c.fillStyle = '#5f8780'; c.fillRect(xx, y + 1, 1, 3); }
  };

  // ---------- kisses on their own ----------
  // a quick one when he heads to his desk; one in bed in the morning
  TG.kissTick = function (G, dt) {
    if (!TG.on('kisses') || G.mode !== 'life' || G.scene || G.tgRest || G.tgLight || G.menu || G.confirm) return;
    var s = G.people.sarah, k = G.people.keegan, st = TG.state(G), h = SS.now().getHours();
    if (G.kday !== G.tgKday) {
      var was = G.tgKday; G.tgKday = G.kday;
      if (was && G.kday && G.kday.at === 'desk' && k.path.length && !G.act && !s.path.length && s.f === k.f && dist(s, k) < 8 && Math.random() < pace('peck', .6)) {
        var l = TG.pick(G, 'peck', PV().peck || []);
        TG.play(G, [{ k: 'meet' }, { k: 'pose', kiss: true, noPop: true, secs: 1.4 }, { k: 'call', fn: function () { say(k, l, 1.6, 'heart'); }, secs: .2 }, { k: 'back' }], { name: 'peck' });
        return;
      }
    }
    // both lying in one bed in the morning, once a day: one leans over, a heart; then Louie's face at the edge, wanting breakfast
    if (h >= 6 && h < 11 && st.gmDay !== today() && s.pose === 'lie' && k.pose === 'lie' && s.on && s.on === k.on && G.W.def(G.W.byUid[s.on]).w >= 2) {
      st.gmDay = today(); var bed = G.W.byUid[s.on], by = Math.random() < .5 ? s : k, to = by === s ? k : s;
      TG.play(G, [{ k: 'call', fn: function () { by.lieToward = to; by.lieShift = 2; TG.heartOver(G, to, { life: 1600 }); }, secs: 1.6 },
        { k: 'call', fn: function () { by.lieToward = null; by.lieShift = null; var L = G.cats.louie, W = G.W, ft = W.foot(bed), q = TG.openNear(W, W.floorOf(bed), Math.floor(s.x), ft[3]); if (q && !L.held) { TG.place(G, L, W.floorOf(bed), q[0], q[1]); L.pose = 'sit'; L.held = 'tg'; L.bubble = { icon: 'treat', until: now() + 3000 }; if (SS.snd && SS.snd.cat) try { SS.snd.cat('louie', 'meow'); } catch (e) {} } }, secs: 3 },
        { k: 'call', fn: function () { var L = G.cats.louie; if (L.held === 'tg') { L.held = false; L.wait = 2; } } }], { name: 'morning' });
    }
  };
  (TG.extraTicks || (TG.extraTicks = [])).push(TG.kissTick);
})();
