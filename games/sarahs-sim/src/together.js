// Sarah's Sim: together moments (Keegan's call, Dec 7). Small scenes the two of them play out on their own or when she asks.
// Everything here is a neutral system: which moments are on, every word they say, every page name and every picture come
// from the private data (SS_PRIVATE.romance; bible, Overview, Private data). The repo's placeholder keeps the same shape with
// dummy words and every moment off, so the public build has the systems and plays none of them.
//
// The scene runner (SS.TG.run) plays a list of steps one after another:
//   walk     both walk to a piece (side by side, a small heart between them every few steps)
//   mood     a room's lamps turn on and glow warm (light: 'warm'), or dim (light: 'dim')
//   catsOut  any cat in the room walks out with a tail flick and a small bubble
//   door     the room's door shuts (or, with no door, the top of the stairs stands in for it); the view stays outside
//   prop     a small prop hangs on the door's knob (or the banister)
//   hearts   hearts float out from under the door, then a note
//   catDoor  a cat walks up to the door and talks to it; another flops nearby
//   fade     fade to black with a line in the middle
//   stake    needs fill (time doesn't jump: Life runs on her phone's real clock, Keegan's pick Dec 7)
//   end      one of the end scenes, picked without repeats until each has played, set up while the screen is dark
//   unfade   fade back in
//   say, wait, call: a bubble, a pause, a bit of code
// Drawing: SS.TG.items (world items sorted with everything else), SS.TG.over (over a person: the small props of a scene),
// SS.TG.drawFloor (heaps on the floor), SS.TG.drawTop (props, hearts), SS.TG.drawLight (a room's warm light) and
// SS.TG.drawScreen (the fade). Pictures from the private file are used on the same switch as the hug and kiss pair
// pictures (Keegan's pick, Dec 7); otherwise every moment plays its code version.
(function () {
  var TG = SS.TG = {}, FH = SS.FH;
  function PV() { return (window.SS_PRIVATE || {}).romance || {}; }
  TG.data = PV;
  TG.on = function (k) { var r = PV(); return !!(r.on && r.on[k]); };
  function rand(a, b) { return a + Math.random() * (b - a); }
  function now() { return performance.now(); }
  // a line from a list that doesn't repeat until the list runs out (studio-bible/play.md), kept in the save
  TG.pick = function (G, key, list) {
    list = (list || []).filter(function (x) { return x !== undefined && x !== null && x !== ''; }); if (!list.length) return null;
    var S = G.save; S.shown = S.shown || {}; var sh = S.shown['tg.' + key] || (S.shown['tg.' + key] = []);
    var left = list.filter(function (x, i) { return sh.indexOf(i) < 0; }); if (!left.length) { sh.length = 0; left = list.slice(); }
    var p = left[Math.floor(Math.random() * left.length)]; sh.push(list.indexOf(p)); return p;
  };
  TG.state = function (G) { return G.save.tg || (G.save.tg = {}); };
  function today() { return SS.now().toDateString(); }
  function hour() { return SS.now().getHours(); }
  TG.evening = function () { var h = hour(); return h >= 17 || h < 6; };

  // ---------- pictures from the private file ----------
  // SS_PRIVATE.romanceArt holds the pictures as data URLs ({ w, h, anchor, src }); which
  // picture each slot uses (SS_PRIVATE.romance.art). People pictures show on the hug pair's switch; the bed's unmade picture is a state of that bed's
  // own picture, so it shows when the bed draws from its picture and recolors like it.
  var PIC = {}, BEDV = {};
  function artOf(key) { var a = (window.SS_PRIVATE || {}).romanceArt || {}; return a[key] || null; }
  function img(key) {
    if (PIC[key] !== undefined) return PIC[key];
    var e = artOf(key); if (!e || !e.src) return (PIC[key] = null);
    var im = new Image(); im.src = e.src; PIC[key] = { im: im, w: e.w, h: e.h, an: e.anchor || [Math.floor(e.w / 2), e.h - 1] };
    im.onload = function () { TG.bedArt(); if (SS.ART) SS.ART.version = (SS.ART.version || 0) + 1; if (SS.G) SS.G.version = (SS.G.version || 0) + 1; };
    return PIC[key];
  }
  // a pair picture for a slot, when pictures are on for people: { im, w, h, an } or null for the code version
  TG.pic = function (slot) {
    var k = (PV().art || {})[slot]; if (!k) return null;
    if (!(SS.artPairOn && SS.artPairOn())) return null;
    var p = img(k); return p && p.im.complete && p.im.width ? p : null;
  };
  // the unmade state of a bed's picture: registered as <bed>.<view>.messy (and its part map) in the art store
  TG.bedArt = function () {
    var A = SS.ART, base = (PV().art || {}).bedUnmade; if (!A || !base) return;
    var bed = (PV().art || {}).bedUnmadeFor || 'double-bed';
    ['front', 'back'].forEach(function (v) {
      [['', ''], ['.parts', '.parts']].forEach(function (q) {
        var k = bed + '.' + v + '.messy' + q[1]; if (A.img[k]) return;
        var p = img(base + '.' + v + q[0]); if (p && p.im.complete && p.im.width) { A.img[k] = p.im; BEDV[k] = 1; }
      });
    });
  };

  Object.keys((window.SS_PRIVATE || {}).romanceArt || {}).forEach(img);   // decoded once at boot

  // ---------- where things are ----------
  function roomTiles(W, f, room) { var out = [], g = W.rooms[f] || {}; for (var k in g) if (g[k] === room) { var q = k.split(','); out.push([+q[0], +q[1]]); } return out; }
  TG.roomOf = function (W, p) { var f = W.floorOf(p), ft = W.foot(p); return W.room(f, Math.floor((ft[0] + ft[2]) / 2), Math.floor((ft[1] + ft[3]) / 2)); };
  // the way into a room: a door on its edge, or the top of the stairs that lead up into it, or null (an open room)
  TG.doorOf = function (W, f, room) {
    var segs = W.walls[f] || [];
    for (var i = 0; i < segs.length; i++) {
      var s = segs[i]; if (s.op !== 'door' || !s.a || !s.b || (s.a !== room && s.b !== room)) continue;
      var t1 = s.axis === 'x' ? [s.x, s.y - 1] : [s.x - 1, s.y], t2 = [s.x, s.y], inT = W.room(f, t1[0], t1[1]) === room ? t1 : t2, outT = inT === t1 ? t2 : t1;
      return { f: f, hallF: f, x: s.axis === 'x' ? s.x + .5 : s.x, y: s.axis === 'x' ? s.y : s.y + .5, z: 0, axis: s.axis, inT: inT, outT: outT };
    }
    var st = W.stairs.filter(function (q) { return q.floor === f - 1; })[0];
    if (st) { var N = st.tiles.length, top = st.tiles[N - 1]; return { f: f, hallF: f - 1, stairs: st, x: top[0] + .5, y: top[1] + .5, z: FH * N / (N + 1), inT: st.to, outT: st.from }; }
    return null;
  };
  // the nearest piece with a use (a double bed first for beds)
  TG.find = function (G, use, near) {
    var W = G.W, s = near || G.people.sarah;
    var ps = W.pieces.filter(function (p) { var d = W.def(p); return d.use === use && !p.host && W.useTiles(p).length; });
    ps.sort(function (a, b) { var da = W.def(a), db = W.def(b); return (use === 'bed' ? (db.w >= 2) - (da.w >= 2) : 0) * 100 + (W.floorOf(a) === s.f ? 0 : 50) + Math.hypot(a.x - s.x, a.y - s.y) - (W.floorOf(b) === s.f ? 0 : 50) - Math.hypot(b.x - s.x, b.y - s.y); });
    return ps[0] || null;
  };
  function useGoal(W, p, not) { var f = W.floorOf(p), ut = W.useTiles(p); return function (ff, x, y) { return ff === f && ut.some(function (q) { return q[0] === x && q[1] === y; }) && !(not && not[0] === x && not[1] === y); }; }
  function tileGoal(f, x, y) { return function (ff, xx, yy) { return ff === f && xx === x && yy === y; }; }
  // the tile next to (x, y) she can stand on, nearest first
  function openNear(W, f, x, y, skip) { return StudioMove.nearestOpen(x, y, W.lot, W.lot, function (xx, yy) { return W.walkable(f, xx, yy) && !(skip && skip(xx, yy)); }); }
  TG.openNear = openNear;
  function place(G, a, f, x, y) { SS.agentGetUp(G, a); a.path = []; a.arrive = null; var q = openNear(G.W, f, Math.floor(x), Math.floor(y)) || [Math.floor(x), Math.floor(y)]; a.f = f; a.x = q[0] + .5; a.y = q[1] + .5; a.z = 0; }
  TG.place = place;
  function lieIn(G, a, bed, lane) {
    var W = G.W, ut = W.useTiles(bed), q = ut[Math.min(ut.length - 1, lane || 0)] || ut[0];
    SS.agentGetUp(G, a); a.path = []; a.arrive = null; a.f = W.floorOf(bed); a.x = q[0] + .5; a.y = q[1] + .5; SS.seatPerson(G, a, bed, 'lie');
  }
  TG.lieIn = lieIn;
  // two people in one bed: each in their own lane (a double bed has two)
  TG.bothIn = function (G, bed) { var s = G.people.sarah, k = G.people.keegan; lieIn(G, s, bed, 0); lieIn(G, k, bed, 1); };
  function faceEach(a, b) { var dx = b.x - a.x, dy = b.y - a.y; if (Math.abs(dx) + Math.abs(dy) < .01) return; a.flip = (dx - dy) < 0; a.back = (dx + dy) < 0; }
  TG.faceEach = faceEach;

  // ---------- floating things: hearts, notes, steam ----------
  // each { f, x, y, z (lot point), t0, life, kind: 'heart' | 'note' | 'steam' | 'spark', dx, dy (px a second) }
  function floater(G, o) { var S = G.tgFx || (G.tgFx = []); o.t0 = now(); S.push(o); if (S.length > 60) S.shift(); }
  TG.floater = floater;
  TG.heartAt = function (G, f, x, y, z, o) { o = o || {}; floater(G, { kind: o.kind || 'heart', f: f, x: x, y: y, z: z || 0, life: o.life || 1800, dx: o.dx === undefined ? rand(-3, 3) : o.dx, dy: o.dy === undefined ? -9 : o.dy, s: o.s || 1 }); };
  function heartOver(G, a, o) { TG.heartAt(G, a.f, a.x, a.y, (a.z || 0) + (a.pose === 'lie' ? 22 : 46), o); }
  TG.heartOver = heartOver;

  // ---------- the runner ----------
  var K = {};
  TG.K = K;
  TG.busy = function (G) { return !!(G.scene || G.tgRest); };
  TG.run = function (G, steps, o) {
    o = o || {}; if (G.scene) TG.end(G, true); if (G.tgLight) TG.endLight(G);
    SS.stopActions(G); G.queue = []; G.bubble = null; G.meters = null;
    tidy(G);   // a scene that starts right after a load first puts back a bed or lamp saved mid-scene (Dec 8)
    var S = G.scene = { q: steps.slice(), i: -1, t: 0, o: o, lamps: [], held: [], hidden: [], name: o.name || 'scene', fade: 0 };
    next(G, S);
    return S;
  };
  // a light scene: a few seconds that play around whatever she's doing. It doesn't stop her or hold taps; a tap ends it
  // (game.js), and Keegan goes back to what he was doing after
  TG.play = function (G, steps, o) {
    o = o || {}; if (G.scene || G.tgRest) return null; if (G.tgLight) TG.endLight(G);
    var S = G.tgLight = { q: steps.slice(), i: -1, t: 0, o: o, lamps: [], held: [], hidden: [], name: o.name || 'touch', fade: 0, light: true };
    next(G, S);
    return S;
  };
  function next(G, S) {
    if (G.scene !== S && G.tgLight !== S) return;
    S.i++; S.t = 0;
    var st = S.q[S.i];
    if (!st) { if (S.light) TG.endLight(G); else TG.end(G); return; }
    var k = K[st.k]; if (!k) { next(G, S); return; }
    if (k.start && k.start(G, S, st) === false) { next(G, S); return; }
  }
  TG.tick = function (G, dt) { [G.scene, G.tgLight].forEach(function (S) { if (S) runTick(G, S, dt); }); if (G.tgRest) restTick(G, dt); glowTick(G, dt); };
  function runTick(G, S, dt) {
    {
      var st = S.q[S.i], k = st && K[st.k];
      S.t += dt;
      if (st && k) { var done = k.tick ? k.tick(G, S, st, dt) : S.t >= (st.secs || 0); if (done || S.t > (st.max || 45)) { if (k.done) k.done(G, S, st); next(G, S); } }
      // walking side by side: a small heart between them every few steps
      if (S.hand) { S.hk = (S.hk || 0) + dt; var s = G.people.sarah, kk = G.people.keegan; if (S.hk > .9 && s.f === kk.f && Math.hypot(s.x - kk.x, s.y - kk.y) < 1.8 && (s.path.length || kk.path.length)) { S.hk = 0; TG.heartAt(G, s.f, (s.x + kk.x) / 2, (s.y + kk.y) / 2, 30, { life: 900, dy: -6, dx: 0 }); } }
    }
  }
  // the end of a light scene: what it put on them comes off; Keegan picks up where he was
  TG.endLight = function (G) {
    var S = G.tgLight; if (!S) return; G.tgLight = null;
    S.held.forEach(function (c) { if (!c.held) return; c.held = false; c.wait = rand(2, 5); });
    var k = G.people.keegan, s = G.people.sarah;
    [s, k].forEach(function (a) { a.hop = null; a.sway = null; a.mug = null; a.hand = null; if (S.acts) { a.act = null; a.extra = null; } });
    k.bubble = k.bubble && k.bubble.until ? k.bubble : null;
    G.tgPair = null;
    if (S.o.after) S.o.after(G);
    if (S.movedK && SS.keeganBack) SS.keeganBack(G);
  };
  // the end of a scene: lamps back as they were, cats free, the view follows her again, Keegan back to his day
  TG.end = function (G, quiet) {
    var S = G.scene; if (!S) return; G.scene = null;
    S.lamps.forEach(function (q) { var p = G.W.byUid[q.uid]; if (p) { p.lit = q.lit; delete p.mood; SS.forgetSprite(p.uid); } });
    S.held.forEach(function (c) { if (!c.held) return; c.held = false; c.wait = rand(2, 5); c.bubble = null; });   // a cat already settled (the warm spot) keeps its nap
    ['sarah', 'keegan'].forEach(function (w) { var a = G.people[w]; a.hidden = false; a.towel = null; a.act = null; a.extra = null; if (!S.keepMessy) a.messy = null; });
    G.tgProps = null; G.tgHeaps = null; G.tgShare = null;
    if (S.unmake !== undefined) unmakeBed(G, S.unmake, false);
    if (S.fridge && G.W.byUid[S.fridge]) { G.W.byUid[S.fridge].open = false; SS.forgetSprite(S.fridge); }
    G.version = (G.version || 0) + 1;
    if (S.o.after) S.o.after(G);
    if (!G.tgRest && !quiet && SS.keeganNext) SS.keeganNext(G);
  };
  // hold the view on one floor (the hall outside the door) instead of following her (game.js)
  TG.holdFloor = function (G) { return G.scene && G.scene.holdF !== undefined ? G.scene.holdF : null; };
  function hold(G, S, f) { S.holdF = f; if (G.setFloor) G.setFloor(f); }

  // ---------- the steps ----------
  K.wait = { tick: function (G, S, st) { return S.t >= (st.secs || 1); } };
  K.call = { start: function (G, S, st) { st.fn(G, S); } , tick: function (G, S, st) { return S.t >= (st.secs || 0); } };
  K.say = { start: function (G, S, st) { var a = who(G, st.who); if (a && st.text) a.bubble = { text: st.text, until: now() + (st.secs || 1.6) * 1000 }; }, tick: function (G, S, st) { return S.t >= (st.secs || 1.6); } };
  function who(G, w) { return G.people[w] || G.cats[w] || null; }
  // walk: st.to(G, S) returns the piece; both walk to its use tiles, holding hands (hearts between them)
  K.walk = {
    start: function (G, S, st) {
      var p = typeof st.to === 'function' ? st.to(G, S) : st.to; if (!p) return false;
      var W = G.W, s = G.people.sarah, k = G.people.keegan, ok = 0;
      S.hand = !!st.hand; S.walkTo = p;
      [s, k].forEach(function (a) { SS.agentGetUp(G, a); a.bubble = null; });
      if (SS.walkAgent(G, s, useGoal(W, p))) ok++;
      var sg = s.path.length ? s.path[s.path.length - 1] : { x: s.x, y: s.y };
      if (SS.walkAgent(G, k, useGoal(W, p, [Math.floor(sg.x), Math.floor(sg.y)])) || SS.walkAgent(G, k, useGoal(W, p))) ok++;
      st.ok = ok;
    },
    tick: function (G, S, st) { var s = G.people.sarah, k = G.people.keegan; return !s.path.length && !k.path.length; },
    done: function (G, S) { S.hand = false; }
  };
  // mood: the room's lamps on, glowing warm (or dimmed); candles flicker brighter. Put back at the end
  K.mood = {
    start: function (G, S, st) {
      var W = G.W, p = S.walkTo || st.piece; if (!p) return false;
      var f = W.floorOf(p), room = TG.roomOf(W, p);
      S.moodRoom = { f: f, room: room, light: st.light || 'warm', t0: now() };
      W.pieces.forEach(function (q) { var d = W.def(q); if (!d.lamp || W.floorOf(q) !== f) return; var h = q.host ? W.hostOf(q) : q, ft = q.wall ? [q.wall[0], q.wall[1]] : W.foot(h); if (W.room(f, Math.floor(ft[0]), Math.floor(ft[1])) !== room && !q.wall) return;
        S.lamps.push({ uid: q.uid, lit: !!q.lit }); q.lit = true; q.mood = st.light || 'warm'; SS.forgetSprite(q.uid); });
      G.version = (G.version || 0) + 1;
    },
    tick: function (G, S, st) { return S.t >= (st.secs || 1.2); }
  };
  // catsOut: a cat in the room walks out the way in, with a tail flick and a small bubble
  K.catsOut = {
    start: function (G, S, st) {
      var W = G.W, p = S.walkTo; if (!p) return false;
      var f = W.floorOf(p), room = TG.roomOf(W, p), dr = TG.doorOf(W, f, room), lines = st.lines || [];
      S.out = [];
      [G.cats.louie, G.cats.ralph].forEach(function (c) {
        if (c.f !== f || W.room(f, Math.floor(c.x), Math.floor(c.y)) !== room) return;
        SS.agentGetUp(G, c); c.held = true; if (S.held.indexOf(c) < 0) S.held.push(c);
        c.flick = now(); var line = lines[S.out.length % Math.max(1, lines.length)];
        c.bubble = line ? { text: line, until: now() + 1800 } : { icon: 'grumpy', until: now() + 1800 };
        var goal = dr ? (dr.stairs ? tileGoal(dr.hallF, dr.outT[0], dr.outT[1]) : function (ff, x, y) { return ff === dr.hallF && W.room(ff, x, y) !== room && Math.abs(x - dr.outT[0]) + Math.abs(y - dr.outT[1]) <= 2; }) : function (ff, x, y) { return ff === f && W.room(ff, x, y) !== room; };
        if (SS.walkAgent(G, c, goal)) S.out.push(c); else c.held = false;
      });
    },
    tick: function (G, S, st) { return S.t > 2.5 && S.out.every(function (c) { return !c.path.length; }); }
  };
  // door: the way in shuts; the view stays outside it (the floor below, for the stairs). People inside are hidden
  K.door = {
    start: function (G, S, st) {
      var W = G.W, p = S.walkTo; if (!p) return false;
      var f = W.floorOf(p), dr = TG.doorOf(W, f, TG.roomOf(W, p)); if (!dr) { S.noDoor = true; return false; }
      S.door = dr; hold(G, S, dr.hallF);
      if (dr.hallF === f) { var room = TG.roomOf(W, p); ['sarah', 'keegan'].forEach(function (w) { var a = G.people[w]; if (W.room(a.f, Math.floor(a.x), Math.floor(a.y)) === room) a.hidden = true; }); }
      if (SS.snd && SS.snd.fx) try { SS.snd.fx('lamp'); } catch (e) {}
    },
    tick: function (G, S, st) { return S.t >= (st.secs || .8); }
  };
  // prop: a small thing on the knob: { kind: 'sock', col }
  K.prop = {
    start: function (G, S, st) { if (!S.door) return false; G.tgProps = (G.tgProps || []).concat([{ kind: st.kind || 'sock', col: st.col || sockColor(G), door: S.door, t0: now() }]); },
    tick: function (G, S, st) { return S.t >= (st.secs || 1); }
  };
  function sockColor(G) { var D = SS.mapWear && SS.mapWear(G, 'keegan'); return D && D.k && D.shoes ? D.shoes.r[1] : '#e8dccd'; }
  // hearts out from under the door, then a note
  K.hearts = {
    start: function (G, S, st) { S.hn = 0; },
    tick: function (G, S, st) {
      var dr = S.door, n = st.n || 3; if (!dr && !S.walkTo) return true;
      var at = dr || { f: G.W.floorOf(S.walkTo), x: S.walkTo.x + 1, y: S.walkTo.y + 1, z: 20 };
      var f = dr ? dr.hallF : at.f, z = dr ? (dr.stairs ? dr.z : 4) : at.z;
      if (S.hn < n && S.t > S.hn * .7) { TG.heartAt(G, f, at.x + (dr && !dr.stairs ? (dr.axis === 'x' ? 0 : .25) : 0), at.y + (dr && !dr.stairs ? (dr.axis === 'x' ? .25 : 0) : 0), z, { life: 2200, dy: -8 }); S.hn++; }
      if (S.hn === n && S.t > n * .7 + .4 && st.note !== false) { TG.heartAt(G, f, at.x, at.y, z + 6, { kind: 'note', life: 1800, dy: -7 }); S.hn++; }
      return S.t >= n * .7 + 2.2;
    }
  };
  // catDoor: one cat walks up to the door and talks to it (lines in turn); another flops nearby and waits
  K.catDoor = {
    start: function (G, S, st) {
      var W = G.W, dr = S.door; if (!dr) return false;
      var talk = G.cats[st.talker || 'louie'], flop = st.flopper ? G.cats[st.flopper] : null;
      [talk, flop].forEach(function (c, i) {
        if (!c) return; SS.agentGetUp(G, c); c.held = true; if (S.held.indexOf(c) < 0) S.held.push(c);
        var tq = i === 0 ? dr.outT : (openNear(W, dr.hallF, dr.outT[0] + 1, dr.outT[1] + 1, function (x, y) { return x === dr.outT[0] && y === dr.outT[1]; }) || dr.outT);
        var arrive = function () { c.pose = i === 0 ? 'sit' : 'loaf'; if (i === 0) { c.flip = (dr.x - c.x - (dr.y - c.y)) < 0; } };
        if (SS.walkAgent(G, c, tileGoal(dr.hallF, tq[0], tq[1]))) c.arrive = arrive; else { place(G, c, dr.hallF, tq[0], tq[1]); arrive(); }
      });
      S.talker = talk; S.said = 0;
    },
    tick: function (G, S, st) {
      var c = S.talker, lines = st.lines || [];
      if (c.path.length) return S.t > 20;
      S.ct = (S.ct || 0) + 1;
      if (S.said < lines.length && (S.lastSay === undefined || S.t - S.lastSay > 1.5)) { c.bubble = { text: lines[S.said], until: now() + 1400 }; S.lastSay = S.t; S.said++; if (SS.snd && SS.snd.cat) try { SS.snd.cat(c.who, S.said === lines.length ? 'meow' : 'chirp'); } catch (e) {} }
      if (!lines.length) { if (!S.iconDone) { S.iconDone = true; c.bubble = { icon: st.icon || 'grumpy', until: now() + 2400 }; } return S.t > 2.5; }   // nothing to say: a look
      return S.said >= lines.length && S.t - S.lastSay > 1.5;
    }
  };
  // fade to black with a line, held while the next scene is set up out of sight
  K.fade = {
    start: function (G, S, st) { S.fadeDir = 1; S.line = st.line || null; },
    tick: function (G, S, st, dt) { S.fade = Math.min(1, S.fade + dt / (st.secs || 1)); return S.fade >= 1 && S.t >= (st.secs || 1) + (st.hold === undefined ? 2.4 : st.hold); }
  };
  K.unfade = {
    start: function (G, S) { S.line = null; },
    tick: function (G, S, st, dt) { S.fade = Math.max(0, S.fade - dt / (st.secs || .8)); return S.fade <= 0; }
  };
  // stake: what a moment fills, for both; and a soft glow on both for the next hour
  K.stake = {
    start: function (G, S, st) {
      ['sarah', 'keegan'].forEach(function (w) { var n = SS.needsOf(G, w); if (st.fun) n.fun = Math.min(1, n.fun + st.fun); if (st.energy) n.energy = Math.min(1, n.energy + st.energy); if (st.hunger) n.hunger = Math.max(.1, Math.min(1, n.hunger + st.hunger)); });
      if (st.glow) TG.state(G).glowUntil = Date.now() + st.glow * 60000;
      if (SS.moodDid) SS.moodDid(G, 'both', st.mood || 'keegan');   // LOVED, or the moment's own [word, reason] from the private file (spec 006 part C)
      G.changed && G.changed(true);
      return false;
    }
  };
  // end: an end scene, picked from the private list without repeats until each has played
  K.end = {
    start: function (G, S, st) {
      var list = (st.list || PV().after || []).filter(function (id) { return END[id] && (!END[id].can || END[id].can(G, S)); });
      var id = st.id || TG.pick(G, 'after', list); if (!id) return false;
      S.endId = id; var steps = END[id].steps(G, S) || [];
      Array.prototype.splice.apply(S.q, [S.i + 1, 0].concat(steps));
      return false;
    }
  };

  // ---------- the end scenes (each id is named in the private list) ----------
  // Every one is set up while the screen is dark, then the fade lifts.
  var END = TG.END = {};
  function bedOf(S, G) { var b = S.walkTo && G.W.def(S.walkTo).use === 'bed' ? S.walkTo : TG.find(G, 'bed'); return b; }
  function hallSpot(G, S, n) { var dr = S.door, W = G.W; if (!dr) return null; var used = {}, out = []; var q = dr.outT; out.push(q); used[q] = 1;
    for (var r = 1; out.length < n && r < 4; r++) for (var dx = -r; dx <= r; dx++) for (var dy = -r; dy <= r; dy++) { var x = q[0] + dx, y = q[1] + dy; if (out.length < n && !used[[x, y]] && W.walkable(dr.hallF, x, y) && !W.stairAt(dr.hallF, x, y)) { used[[x, y]] = 1; out.push([x, y]); } }
    return out; }
  function catsAt(G, S, spots, pose) { [G.cats.louie, G.cats.ralph].forEach(function (c, i) { var q = spots[i]; if (!q) return; place(G, c, S.door.hallF, q[0], q[1]); c.pose = pose || 'sit'; c.held = true; if (S.held.indexOf(c) < 0) S.held.push(c); c.flip = false; c.back = false; }); }
  function comeOut(G, S) { // the two of them come out the door, and it's over
    var dr = S.door; if (!dr) return [];
    return [{ k: 'call', fn: function () { var W = G.W, sp = hallSpot(G, S, 4) || [dr.outT, dr.outT]; ['sarah', 'keegan'].forEach(function (w, i) { var a = G.people[w]; a.hidden = false; var q = sp[i + 2] || sp[i] || dr.outT; place(G, a, dr.hallF, dr.outT[0], dr.outT[1]); SS.walkAgent(G, a, tileGoal(dr.hallF, q[0], q[1])); }); }, secs: 2.2 }];
  }
  TG.comeOut = comeOut;
  function upstairs(G, S, bed) { S.holdF = undefined; if (G.setFloor) G.setFloor(G.W.floorOf(bed)); }
  // the cats sit outside the shut door; Louie slow-blinks at you
  END.doorCats = {
    can: function (G, S) { return !!S.door; },
    steps: function (G, S) {
      return [{ k: 'call', fn: function () { var sp = hallSpot(G, S, 3) || []; catsAt(G, S, [sp[0], sp[1] || sp[0]], 'sit'); TG.page(G, 'doorCats'); } },
        { k: 'unfade' }, { k: 'wait', secs: .8 },
        { k: 'call', fn: function () { G.cats.louie.bubble = { icon: 'blink', until: now() + 2600 }; }, secs: 2.8 },
        { k: 'call', fn: function () { G.cats.ralph.bubble = { icon: 'grumpy', until: now() + 1800 }; }, secs: 2 }].concat(comeOut(G, S));
    }
  };
  // both resting in bed, hair a mess, a few hearts, a small thing passed between them; Ralph comes in and stares from the foot
  END.bedShare = {
    can: function (G, S) { var b = bedOf(S, G); return !!b && G.W.def(b).w >= 2; },
    steps: function (G, S) {
      var bed = bedOf(S, G);
      return [{ k: 'call', fn: function () { upstairs(G, S, bed); TG.bothIn(G, bed); messy(G, true); G.tgShare = { t0: now() }; var R = G.cats.ralph; R.held = true; if (S.held.indexOf(R) < 0) S.held.push(R); if (S.door) place(G, R, S.door.f, S.door.inT[0], S.door.inT[1]); ['sarah', 'keegan'].forEach(function (w) { G.people[w].hidden = false; }); } },
        { k: 'unfade' },
        { k: 'call', fn: function () { var R = G.cats.ralph, W = G.W, ft = W.foot(bed), q = openNear(W, W.floorOf(bed), Math.floor((ft[0] + ft[2]) / 2), ft[3]); if (q) SS.walkAgent(G, R, tileGoal(W.floorOf(bed), q[0], q[1])); R.arrive = function () { R.pose = 'sit'; R.bubble = { icon: 'dots', until: now() + 4000 }; }; } },
        { k: 'hearts', n: 3, note: false }, { k: 'wait', secs: 4 }, { k: 'call', fn: function () { G.tgShare = null; } }];
    }
  };
  // one end scene: one walks out, the other stays
  END.towelWalk = {
    can: function (G, S) { return !!bedOf(S, G); },
    steps: function (G, S) {
      var bed = bedOf(S, G), walker = Math.random() < .5 ? 'sarah' : 'keegan', stay = walker === 'sarah' ? 'keegan' : 'sarah';
      return [{ k: 'call', fn: function () { upstairs(G, S, bed); var W = G.W; unmakeBed(G, bed.uid, true); S.unmake = bed.uid; lieIn(G, G.people[stay], bed, 0); var a = G.people[walker]; a.hidden = false; G.people[stay].hidden = false; a.towel = true; var ut = W.useTiles(bed)[0]; place(G, a, W.floorOf(bed), ut[0], ut[1]); messy(G, true); } },
        { k: 'unfade' },
        { k: 'call', fn: function () { var W = G.W, a = G.people[walker], dr = S.door, f = W.floorOf(bed), goal = dr ? tileGoal(dr.f, dr.inT[0], dr.inT[1]) : null; if (goal) SS.walkAgent(G, a, goal); G.people[stay].bubble = { icon: 'yawn', until: now() + 2400 }; }, secs: 3 },
        { k: 'call', fn: function () { G.people[stay].bubble = { icon: 'heart', until: now() + 2000 }; }, secs: 3 }];
    }
  };
  // heaps on the hall floor, Louie asleep on the last one
  END.floorTrail = {
    can: function (G, S) { return !!S.door; },
    steps: function (G, S) {
      return [{ k: 'call', fn: function () { var dr = S.door, sp = hallSpot(G, S, 4) || [dr.outT]; G.tgHeaps = heapsFor(G, dr.hallF, sp); var L = G.cats.louie, last = sp[sp.length - 1]; place(G, L, dr.hallF, last[0], last[1]); L.x = G.tgHeaps[G.tgHeaps.length - 1].x; L.y = G.tgHeaps[G.tgHeaps.length - 1].y; L.pose = 'curl'; L.held = true; if (S.held.indexOf(L) < 0) S.held.push(L); L.bubble = { icon: 'z', until: now() + 9000 }; } },
        { k: 'unfade' }, { k: 'wait', secs: 5 }].concat(comeOut(G, S), [{ k: 'wait', secs: 1.5 }]);
    }
  };
  // both resting in bed, one lying toward the other, slow hearts. Stays until she taps something else
  END.restTogether = {
    can: function (G, S) { var b = bedOf(S, G); return !!b && G.W.def(b).w >= 2; },
    steps: function (G, S) {
      var bed = bedOf(S, G);
      return [{ k: 'call', fn: function () { upstairs(G, S, bed); TG.bothIn(G, bed); ['sarah', 'keegan'].forEach(function (w) { G.people[w].hidden = false; }); G.people.sarah.lieToward = G.people.keegan; messy(G, true); S.keepMessy = true; G.tgRest = { bed: bed.uid, pic: 'bedRest', t: 0, line: (PV().restLine || null) }; } },
        { k: 'unfade' }];
    }
  };
  // they get up and Ralph takes the warm spot
  END.warmSpot = {
    can: function (G, S) { return !!bedOf(S, G); },
    steps: function (G, S) {
      var bed = bedOf(S, G);
      return [{ k: 'call', fn: function () { upstairs(G, S, bed); TG.bothIn(G, bed); ['sarah', 'keegan'].forEach(function (w) { G.people[w].hidden = false; }); var R = G.cats.ralph, W = G.W; R.held = true; if (S.held.indexOf(R) < 0) S.held.push(R); var ft = W.foot(bed), q = openNear(W, W.floorOf(bed), ft[2], ft[3]); if (q) place(G, R, W.floorOf(bed), q[0], q[1]); R.pose = 'sit'; } },
        { k: 'unfade' }, { k: 'wait', secs: 1.5 },
        { k: 'call', fn: function () { var W = G.W, f = W.floorOf(bed), ft = W.foot(bed); ['sarah', 'keegan'].forEach(function (w, i) { var a = G.people[w]; SS.agentGetUp(G, a); var q = openNear(W, f, Math.floor(ft[0]) - 1 - i, Math.floor(ft[3]) + 1); if (q) SS.walkAgent(G, a, tileGoal(f, q[0], q[1])); }); TG.warmSpot(G, bed, 'ralph'); }, secs: 5 }];
    }
  };
  // a snack together at the open fridge
  END.kitchenRaid = {
    can: function (G) { return !!G.W.pieces.filter(function (p) { return G.W.def(p).use === 'fridge'; })[0]; },
    steps: function (G, S) {
      var W = G.W, fr = W.pieces.filter(function (p) { return W.def(p).use === 'fridge'; })[0], lines = (PV().giggle || []);
      return [{ k: 'call', fn: function () { S.holdF = undefined; var f = W.floorOf(fr), ut = W.useTiles(fr); ['sarah', 'keegan'].forEach(function (w, i) { var a = G.people[w]; a.hidden = false; var q = ut[i] || openNear(W, f, ut[0][0] + i, ut[0][1]) || ut[0]; place(G, a, f, q[0], q[1]); }); if (G.setFloor) G.setFloor(f); fr.open = true; S.fridge = fr.uid; SS.forgetSprite(fr.uid); messy(G, true); } },
        { k: 'unfade' },
        { k: 'call', fn: function (G2, S2) { S2.raid = { fr: fr, t: 0 }; }, secs: 0 },
        { k: 'raid', secs: 7, lines: lines }];
    }
  };
  // the snack pose for both, the fridge open, a bubble each in turn
  K.raid = {
    tick: function (G, S, st) {
      var fr = S.raid && S.raid.fr; if (!fr) return true;
      var beat = Math.floor(S.t * 4), q = SS.vp(fr.x + .5, fr.y + .5, 0);
      ['sarah', 'keegan'].forEach(function (w, i) { var a = G.people[w], me = SS.vp(a.x, a.y, 0); a.act = { kind: 'arms', name: 'snackEat', back: false, flip: q[0] < me[0], t: (beat + i * 2) % 4, stage: Math.min(2, Math.floor(S.t / st.secs * 3)) }; });
      if (Math.floor(S.t / 1.4) !== S.gk) { S.gk = Math.floor(S.t / 1.4); var a2 = G.people[S.gk % 2 ? 'keegan' : 'sarah'], l = (st.lines || [])[S.gk % Math.max(1, (st.lines || []).length)]; a2.bubble = l ? { text: l, until: now() + 1200 } : { icon: 'heart', until: now() + 1200 }; }
      return S.t >= st.secs;
    },
    done: function (G) { ['sarah', 'keegan'].forEach(function (w) { G.people[w].act = null; }); }
  };

  // ---------- small shared bits ----------
  function messy(G, on) { ['sarah', 'keegan'].forEach(function (w) { G.people[w].messy = on ? (G.people[w].messy || { seed: Math.floor(Math.random() * 1000) }) : null; }); }
  TG.messy = messy;
  // a bed made or unmade: its picture's unmade state, or the code rumple over any bed
  function unmakeBed(G, uid, on) { var p = G.W.byUid[uid]; if (!p) return; p.messy = on || undefined; if (!on) delete p.messy; SS.forgetSprite(uid); TG.bedArt(); G.version = (G.version || 0) + 1; }
  TG.unmakeBed = unmakeBed;
  // a cat takes the warm spot someone just left: walks over and curls up there
  TG.warmSpot = function (G, p, cat) {
    var c = G.cats[cat || 'ralph'], W = G.W; if (!c || !p || !W.byUid[p.uid]) return false;
    SS.agentGetUp(G, c); c.held = true;
    if (!SS.walkAgent(G, c, useGoal(W, p))) { c.held = false; return false; }
    c.arrive = function () { if (W.byUid[p.uid]) { SS.seatPerson(G, c, p, 'curl'); c.pose = cat === 'louie' ? 'curl' : 'loaf'; c.bubble = { icon: 'z', until: now() + 8000 }; } c.held = false; c.wait = rand(15, 30); };
    return true;
  };
  // small tinted heaps on the floor from what each of them wears (tops and bottoms), in a line
  function heapsFor(G, f, spots) {
    var cols = [];
    ['sarah', 'keegan'].forEach(function (w) { var D = SS.mapWear && SS.mapWear(G, w), c = SS.artPoseColors && D && D.k ? SS.artPoseColors(G, w, D) : null; cols.push(c ? c.top : w === 'sarah' ? '#c9636b' : '#5d7a99', c ? c.bottoms : '#4a6a96'); });
    return spots.map(function (q, i) { return { f: f, x: q[0] + .5 + rand(-.15, .15), y: q[1] + .5 + rand(-.15, .15), col: cols[i % cols.length], w: 4 + (i % 3), seed: i }; });
  }
  TG.heapsFor = heapsFor;
  TG.page = function (G, id, focus) { var pg = (PV().pages || {})[id]; if (pg && id !== 'nightIn' && TG.on('pages') && SS.extraMoment) SS.extraMoment(G, 'us', 'tg-' + id, pg, focus); };   // the night in has its own moment already
  // the extra pages in the two of us chapter, in the private list's order (book.js)
  if (SS.extraPagesFor) SS.extraPagesFor.push(function (ch) { var pg = PV().pages || {}; if (ch !== 'us' || !TG.on('pages')) return []; return Object.keys(pg).filter(function (k) { return k !== 'nightIn'; }).map(function (k) { return { id: 'tg-' + k, cap: pg[k] }; }); });

  // ---------- resting together: stays until she taps something else ----------
  function restTick(G, dt) {
    var R = G.tgRest, s = G.people.sarah, k = G.people.keegan;
    if (G.scene) return;
    R.t += dt;
    if (!G.W.byUid[R.bed] || s.on !== R.bed || k.on !== R.bed) { TG.endRest(G); return; }
    if (Math.floor(R.t / 3.5) !== R.h) { R.h = Math.floor(R.t / 3.5); heartOver(G, G.people.sarah, { life: 2600, dy: -5 }); }
    if (R.t > 1.5 && !R.said) { R.said = true; var l = (PV().rest || {}).line; if (l) s.bubble = { text: l, until: now() + 2400 }; }
  }
  TG.endRest = function (G) {
    var R = G.tgRest; if (!R) return; G.tgRest = null;
    var s = G.people.sarah, k = G.people.keegan; s.lieToward = null; [s, k].forEach(function (a) { a.messy = null; a.bubble = null; });
    if (k.on === R.bed) SS.agentGetUp(G, k);
    if (SS.keeganNext) SS.keeganNext(G);
  };
  // her tap anywhere ends the resting
  TG.tapped = function (G) { if (G.tgRest) { var s = G.people.sarah; TG.endRest(G); SS.agentGetUp(G, s); } };

  // ---------- the glow: a soft pink sparkle on both now and then, for the next hour ----------
  function glowTick(G, dt) {
    var until = (G.save.tg || {}).glowUntil; if (!until || Date.now() > until) return;
    G.tgGlowT = (G.tgGlowT || 0) - dt; if (G.tgGlowT > 0) return; G.tgGlowT = rand(2.5, 4);
    ['sarah', 'keegan'].forEach(function (w) { var a = G.people[w]; if (!a.hidden) TG.heartAt(G, a.f, a.x + rand(-.25, .25), a.y + rand(-.25, .25), (a.pose === 'lie' ? 14 : 30) + rand(0, 10), { kind: 'spark', life: 900, dy: -4, dx: 0 }); });
  }

  // ---------- drawing ----------
  // over a person (agents.js, after the figure): small props, a carried mug, a tail flick
  TG.over = function (c, a, p, headY, lieAt) {
    if (a.messy) strayHair(c, a, lieAt ? lieAt[0] : p[0], lieAt ? lieAt[1] + 4 : headY, !!lieAt);
    if (a.towel && !lieAt && a.pose !== 'sit') towel(c, a, p);
    if ((a.mug === true || a.mug > now()) && !lieAt && a.pose !== 'lie' && a.sitMode !== 'back') mug(c, a, p);   // no props on a back view (Dec 15)
    if (a.flick && now() - a.flick < 900) flick(c, a, p);
    if (a.hand && now() < a.hand.until && a.hand.to.lastP) handPop(c, a, a.hand.to.lastP);
    if (a.blanket) { if (a.pose !== 'lie') a.blanket = null; else throwOver(c, a, p); }
    if (TG.closeOver) TG.closeOver(c, a, p);
    if (SS.WD) SS.WD.over(c, a, p, lieAt);   // Wind down together: the joint, bong or brownie (winddown.js)
  };
  // 3 to 5 stray pixels in the hair color sticking out of the top and sides of the head
  function strayHair(c, a, x, top, lying) {
    var G = SS.G, H = (SS.hairColors && G ? SS.hairColors(G, a.who) : null) || ['#c96f45', '#a3441f', '#7a3318'], col = H[1] || H[0], s = a.messy.seed || 0;
    var pts = a.who === 'sarah' ? [[-5, 2], [-3, -1], [1, -2], [4, 0], [6, 3]] : [[-4, 1], [-1, -1], [3, -1], [5, 2]];
    c.fillStyle = col; pts.forEach(function (q, i) { if ((s + i) % 5 === 4 && i > 2) return; c.fillRect(Math.round(x + q[0]), Math.round(top + q[1] + (lying ? 1 : 0)), 1, 1 + ((s + i) % 2)); });
    c.fillStyle = H[0] || col; c.fillRect(Math.round(x + pts[1][0]), Math.round(top + pts[1][1] - 1), 1, 1);
  }
  // a wrap, from the chest to the knees
  function towel(c, a, p) {
    var x = Math.round(p[0]), y = Math.round(p[1]), t0 = y - (a.who === 'sarah' ? 27 : 29), b0 = y - 12;   // chest to just over the knees, body wide
    c.fillStyle = '#3b2430'; c.fillRect(x - 5, t0, 1, b0 - t0); c.fillRect(x + 4, t0, 1, b0 - t0); c.fillRect(x - 4, b0, 8, 1);
    c.fillStyle = '#f4ece0'; c.fillRect(x - 4, t0, 8, b0 - t0);
    c.fillStyle = '#ffffff'; c.fillRect(x - 4, t0, 8, 1);
    c.fillStyle = '#d9cbb9'; c.fillRect(x + 2, t0 + 1, 1, 3); c.fillRect(x + 3, t0 + 1, 1, b0 - t0 - 1);
    c.fillStyle = '#7fa7a0'; c.fillRect(x - 4, b0 - 3, 8, 1);
  }
  function mug(c, a, p) { var sits = a.pose === 'sit' && a.top !== undefined, x = Math.round(p[0] + ((sits && a.drawnFace ? a.drawnFace.flip : a.flip) ? -8 : 6)), y = Math.round(sits ? a.top + 17 : p[1] - (a.who === 'sarah' ? 20 : 22)); /* sitting: at the hands, measured from the head as drawn */ c.fillStyle = '#3b2430'; c.fillRect(x - 1, y - 1, 6, 6); c.fillStyle = '#fff6ea'; c.fillRect(x, y, 4, 4); c.fillStyle = '#e46f8b'; c.fillRect(x, y + 1, 4, 1); c.fillStyle = 'rgba(255,255,255,.6)'; if ((now() / 300 | 0) % 2) c.fillRect(x + 1, y - 3, 1, 2); else c.fillRect(x + 2, y - 4, 1, 2); }
  // a tiny hand at the other one's hip, on the side facing the one it belongs to
  function handPop(c, a, tp) {
    var side = (a.lastP || tp)[0] < tp[0] ? -1 : 1, x = Math.round(tp[0] + side * 5), y = Math.round(tp[1] - 17), sk = ((SS.lookOf && SS.G ? SS.lookOf(SS.G, a.who).skin : null) || [])[0] || '#f2c3a6';
    c.fillStyle = '#3b2430'; c.fillRect(x - 2, y - 1, 5, 4); c.fillStyle = sk; c.fillRect(x - 1, y, 3, 2);
  }
  // a throw over someone lying on a sofa, from the shoulders down
  function throwOver(c, a, p) { var x = Math.round(p[0]), y = Math.round(p[1]); c.fillStyle = '#3b2430'; c.fillRect(x - 12, y - 15, 22, 7); c.fillStyle = '#c9636b'; c.fillRect(x - 11, y - 14, 20, 5); c.fillStyle = '#e8949a'; c.fillRect(x - 11, y - 14, 20, 1); c.fillStyle = '#a3444f'; c.fillRect(x - 3, y - 13, 1, 4); c.fillRect(x + 4, y - 13, 1, 4); }
  // a cat's tail flick as it leaves: a short curl over its back
  function flick(c, a, p) { var k = Math.floor((now() - a.flick) / 150) % 2, x = Math.round(p[0] + (a.flip ? 6 : -7)), y = Math.round(p[1] - 14 - k); c.fillStyle = '#3b2430'; c.fillRect(x - 1, y - 1, 3, 6); c.fillStyle = a.who === 'ralph' ? '#e2873a' : '#9a9aa6'; c.fillRect(x, y, 1, 4); }
  // the floor: small heaps (under everyone)
  TG.drawFloor = function (c, W, f, Z) {
    (TG.floorExtras || []).forEach(function (fn) { fn(c, W, f, Z); });   // an empty box (lived.js)
    var G = SS.G; if (!G || G.W !== W || !G.tgHeaps) return;
    G.tgHeaps.forEach(function (h) { if (h.f !== f) return; var q = SS.vp(h.x, h.y, Z), x = Math.round(q[0]), y = Math.round(q[1]), w = h.w, ramp = StudioIso.ramp(h.col);
      c.fillStyle = '#3b2430'; c.fillRect(x - w / 2 - 1 | 0, y - 3, w + 2, 4); c.fillRect(x - w / 2 | 0, y - 4, w, 1);
      c.fillStyle = ramp[1]; c.fillRect(x - w / 2 | 0, y - 3, w, 3); c.fillStyle = ramp[0]; c.fillRect((x - w / 2 | 0) + 1, y - 3, Math.max(1, w - 3), 1); c.fillStyle = ramp[2]; c.fillRect((x + w / 2 | 0) - 1, y - 2, 1, 2); });
  };
  // world items sorted with everything else: a small thing passed between two people lying in bed
  TG.items = function (W, f, Z, items, byUid) {
    var G = SS.G; if (!G || G.W !== W) return;
    var s0 = G.people.sarah, k0 = G.people.keegan; s0.inPic = k0.inPic = null;
    var R = G.tgRest, pic = R && !G.scene && TG.pic(R.pic), bed = R && W.byUid[R.bed];
    if (pic && bed && W.floorOf(bed) === f && s0.on === bed.uid && k0.on === bed.uid && W.def(bed).w >= 2) {
      var it = bedPair(W, bed, Z, pic); if (byUid && byUid[bed.uid]) it.after = byUid[bed.uid]; items.push(it); s0.inPic = k0.inPic = it.head;
    }
    var SP = G.tgBedPair, pic3 = SP && !R && TG.pic('bedPair'), bed3 = SP && W.byUid[SP.bed];
    if (pic3 && bed3 && W.floorOf(bed3) === f && s0.on === bed3.uid && k0.on === bed3.uid && s0.pose === 'lie' && k0.pose === 'lie') { var it3 = bedPair(W, bed3, Z, pic3); if (byUid && byUid[bed3.uid]) it3.after = byUid[bed3.uid]; items.push(it3); s0.inPic = k0.inPic = it3.head; }
    else if (SP && !R && bed3 && W.floorOf(bed3) === f && s0.on === bed3.uid && k0.on === bed3.uid && s0.pose === 'lie' && k0.pose === 'lie') { var it4 = bedPairArt(W, bed3, Z); if (it4) { if (byUid && byUid[bed3.uid]) it4.after = byUid[bed3.uid]; items.push(it4); s0.inPic = k0.inPic = it4.head; } }
    if (TG.sofaItem) TG.sofaItem(W, f, Z, items, byUid);
    var P2 = G.tgPair, pic2 = P2 && TG.pic(P2.slot);
    if (pic2 && s0.f === f && k0.f === f && !s0.path.length && !k0.path.length) { var it2 = standPair(Z, pic2, P2); items.push(it2); s0.inPic = k0.inPic = it2.head; }
    if (G.tgShare) { var s = G.people.sarah, k = G.people.keegan; if (s.f === f && s.lieHead && k.lieHead) items.push(itemAt(s.x, s.y, Z + 30, function (c) { shareProp(c, s, k); })); }
  };
  // two people lying together in one picture (side view, heads on the left as drawn): centred on the mattress across both
  // halves, at the sleep pose's height, turned so the heads lie toward the pillow, with the code blanket over the lower half
  function bedPair(W, bed, Z, pic) {
    var d = W.def(bed), M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 }), top = (d.seat || 13) + 2;
    var mid = M.wp(d.w / 2, d.d / 2), q = SS.vp(mid[0], mid[1], Z + top), hw = M.wp(d.w / 2, .3), hq = SS.vp(hw[0], hw[1], Z + top), flip = hq[0] > q[0];
    var ramp = d.parts.some(function (p) { return p[0] === 'quilt'; }) ? M.ramp('quilt') : StudioIso.ramp('#c9636b');
    var f0 = M.wp(.1, d.d * .5), f1 = M.wp(d.w - .1, d.d - .1), vr = SS.vrect(Math.min(f0[0], f1[0]), Math.min(f0[1], f1[1]), Math.max(f0[0], f1[0]), Math.max(f0[1], f1[1]));
    var vc = SS.vxy(mid[0], mid[1]), x = Math.round(q[0]), y = Math.round(q[1]);
    var head = [Math.round(flip ? x + pic.an[0] - 12 : x - pic.an[0] + 12), y - pic.an[1] + 2];
    return { kind: 'tg', x0: vc[0] - .3, x1: vc[0] + .3, y0: vc[1] - .3, y1: vc[1] + .3, z0: Z + top, z1: Z + top + 4, head: head,
      draw: function (c) {
        c.save(); if (flip) { c.translate(x, 0); c.scale(-1, 1); c.drawImage(pic.im, -pic.an[0], y - pic.an[1]); } else c.drawImage(pic.im, x - pic.an[0], y - pic.an[1]); c.restore();
        SS.I.box(c, vr[0], vr[1], vr[2] - vr[0], vr[3] - vr[1], 3, Z + top, [ramp[0], ramp[1], ramp[2]], { hi: false });
      } };
  }
  TG.bedPair = bedPair;
  // lying in together in the PixelLab picture (pose-bed-pair, Dec 8): the two of them seen from above under one light blue
  // blanket, pillows drawn in. The pillows at the bed's head end and the anchor (the bottom of the blanket) at the foot of
  // the covers, in the middle of the bed. null for the code figures
  function bedPairArt(W, bed, Z) {
    var P = SS.artPairPic && SS.artPairPic('pose-bed-pair'); if (!P) return null;
    var d = W.def(bed), M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 }), top = (d.seat || 13) + 2;
    var hw = M.wp(d.w / 2, .12), fw = M.wp(d.w / 2, d.d - .08), hq = SS.vp(hw[0], hw[1], Z + top), fq = SS.vp(fw[0], fw[1], Z + top);
    var x = Math.round((hq[0] + fq[0]) / 2), y = Math.round(fq[1]), mid = M.wp(d.w / 2, d.d / 2), vc = SS.vxy(mid[0], mid[1]), y0 = y - P.an[1];
    return { kind: 'tg', x0: vc[0] - .3, x1: vc[0] + .3, y0: vc[1] - .3, y1: vc[1] + .3, z0: Z + top, z1: Z + top + 4, head: [x, y0 + 2], art: true,
      draw: function (c) { SS.drawPairPic(c, P, x - P.an[0], y0, false, SS.bedBreathing(performance.now())); } };   // its zoom picture at zoom (spec 015), with the slow breath
  }
  TG.bedPairArt = bedPairArt;
  // two people standing in one picture (side view, facing right as drawn): on the hug pair's floor line, the far one's feet
  // (pixart.js, artMapPose: the pair stands at the far one's feet + 1), between the two of them; flipped to face the other way
  function standPair(Z, pic, P2) {
    var G = SS.G, s = G.people.sarah, k = G.people.keegan, ps = SS.vp(s.x, s.y, Z), pk = SS.vp(k.x, k.y, Z), far = ps[1] < pk[1] ? ps : pk;
    var left = P2.leftWho === 'sarah' ? ps : pk, right = left === ps ? pk : ps, flip = left[0] > right[0];
    var x = Math.round((ps[0] + pk[0]) / 2), y = Math.round(far[1] + 1), vc = SS.vxy((s.x + k.x) / 2, (s.y + k.y) / 2);
    return { kind: 'tg', x0: vc[0] - .2, x1: vc[0] + .2, y0: vc[1] - .2, y1: vc[1] + .2, z0: Z, z1: Z + 30, head: [x, y - pic.h + 2],
      draw: function (c) { c.save(); if (flip) { c.translate(x, 0); c.scale(-1, 1); c.drawImage(pic.im, -pic.an[0], y - pic.an[1]); } else c.drawImage(pic.im, x - pic.an[0], y - pic.an[1]); c.restore(); } };
  }
  TG.standPair = standPair;
  function itemAt(x, y, z, draw) { var v = SS.vxy(x, y); return { kind: 'tg', x0: v[0] - .1, x1: v[0] + .1, y0: v[1] - .1, y1: v[1] + .1, z0: z, z1: z + 2, draw: draw }; }
  function shareProp(c, s, k) {
    var t = (now() - G0()) / 1000, holder = Math.floor(t / 3) % 2 ? s : k, h = holder.lieHead; if (!h) return;
    var x = Math.round(h[0] + 5), y = Math.round(h[1] + 9);
    c.fillStyle = '#3b2430'; c.fillRect(x - 1, y - 1, 6, 3); c.fillStyle = '#fff6ea'; c.fillRect(x, y, 4, 1); c.fillStyle = '#e0603a'; c.fillRect(x + 4, y, 1, 1);
    c.fillStyle = 'rgba(230,225,240,.55)'; for (var i = 0; i < 4; i++) { var ph = (t * .8 + i / 4) % 1; c.fillRect(Math.round(x + 5 + Math.sin(ph * 6 + i) * 1.5), Math.round(y - 2 - ph * 10), 1, 1); }
  }
  function G0() { return (SS.G && SS.G.tgShare && SS.G.tgShare.t0) || 0; }
  // on top of the floor: props on the knob and floating hearts
  TG.drawTop = function (c, W, f, Z) {
    var G = SS.G; if (!G || G.W !== W) return;
    (G.tgProps || []).forEach(function (pr) { var d = pr.door; if (d.hallF !== f) return; propOn(c, pr, d, Z); });
    var t = now(); G.tgFx = (G.tgFx || []).filter(function (o) { return t - o.t0 < o.life; });
    G.tgFx.forEach(function (o) {
      if (o.f !== f) return; var k = (t - o.t0) / o.life, q = o.arc ? SS.vp(o.x + (o.x1 - o.x) * k, o.y + (o.y1 - o.y) * k, Z + o.z + (o.z1 - o.z) * k + Math.sin(k * Math.PI) * 24) : SS.vp(o.x, o.y, Z + o.z), x = q[0] + o.dx * k * o.life / 1000, y = q[1] + o.dy * k * o.life / 1000, a = k > .6 ? (1 - k) / .4 : 1;
      if (o.kind === 'heart') SS.poseHeart(c, x, y, o.s || 1, a);
      else if (o.kind === 'note') { c.save(); c.globalAlpha = a; c.font = '6px sans-serif'; c.fillStyle = '#fff1e2'; c.fillText('♪', Math.round(x - 2), Math.round(y)); c.restore(); }
      else if (o.kind === 'spark') { c.save(); c.globalAlpha = a; c.fillStyle = '#ffd0dc'; c.fillRect(Math.round(x), Math.round(y) - 1, 1, 3); c.fillRect(Math.round(x) - 1, Math.round(y), 3, 1); c.restore(); }
      else if (o.kind === 'steam') { c.save(); c.globalAlpha = a * .55; c.fillStyle = '#ffffff'; for (var i = 0; i < 4; i++) c.fillRect(Math.round(x + Math.sin(k * 6 + i) * 2 + i * 2 - 4), Math.round(y - i), 2, 1); c.restore(); }
    });
  };
  // a sock (or another small thing) hanging on the knob; on the stairs, on the banister at the top
  function propOn(c, pr, d, Z) {
    var q = d.stairs ? SS.vp(d.x, d.y, Z + d.z + 9) : SS.vp(d.x + (d.axis === 'x' ? .22 : 0), d.y + (d.axis === 'y' ? .22 : 0), Z + 16), x = Math.round(q[0]), y = Math.round(q[1]), r = StudioIso.ramp(pr.col);
    c.fillStyle = '#3b2430'; c.fillRect(x - 1, y - 1, 4, 7); c.fillRect(x - 1, y + 4, 6, 3);
    c.fillStyle = r[0]; c.fillRect(x, y, 2, 6); c.fillRect(x, y + 5, 4, 1); c.fillStyle = '#e46f8b'; c.fillRect(x, y + 1, 2, 1);
  }
  // a room's warm light (or dim), over the time-of-day tint
  TG.drawLight = function (c, W, f, Z) {
    var G = SS.G; if (!G || G.W !== W || !G.scene || !G.scene.moodRoom) return;
    var M = G.scene.moodRoom; if (M.f !== f) return;
    var k = Math.min(1, (now() - M.t0) / 1500), tiles = roomTiles(W, f, M.room);
    c.save(); c.globalAlpha = k * (M.light === 'dim' ? .35 : .22); c.fillStyle = M.light === 'dim' ? '#2a1b34' : '#ff8fb0';
    tiles.forEach(function (q) { var a = SS.vp(q[0], q[1], Z), b = SS.vp(q[0] + 1, q[1], Z), cc = SS.vp(q[0] + 1, q[1] + 1, Z), d = SS.vp(q[0], q[1] + 1, Z); c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(cc[0], cc[1]); c.lineTo(d[0], d[1]); c.closePath(); c.fill(); });
    c.restore();
    if (M.light !== 'dim') W.pieces.forEach(function (p) { if (!p.mood || W.floorOf(p) !== f) return; var h = p.host ? W.hostOf(p) : p, ft = p.wall ? [p.wall[0], p.wall[1], p.wall[0] + 1, p.wall[1] + 1] : W.foot(h), q = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, Z + 26), fl = 1 + Math.sin(now() / 160 + p.uid) * .08;
      var g = c.createRadialGradient(q[0], q[1], 1, q[0], q[1], 34 * fl); g.addColorStop(0, 'rgba(255,150,180,' + (.32 * k) + ')'); g.addColorStop(1, 'rgba(255,150,180,0)'); c.fillStyle = g; c.fillRect(q[0] - 40, q[1] - 40, 80, 80); });
    // candles in the room flicker brighter
    if (M.light !== 'dim') W.pieces.forEach(function (p) { if (!/candle/.test(p.id) || W.floorOf(p) !== f || p.wall) return; var h = p.host ? W.hostOf(p) : p, ft = W.foot(h); if (W.room(f, Math.floor((ft[0] + ft[2]) / 2), Math.floor((ft[1] + ft[3]) / 2)) !== M.room) return;
      var q = SS.vp((ft[0] + ft[2]) / 2, (ft[1] + ft[3]) / 2, Z + (p.host ? (W.def(h).h || 0) : 0) + 8), fl = .8 + .2 * Math.sin(now() / 90 + p.uid) + .1 * Math.sin(now() / 37), g = c.createRadialGradient(q[0], q[1], 1, q[0], q[1], 14 * fl);
      g.addColorStop(0, 'rgba(255,210,150,' + (.45 * k * fl).toFixed(3) + ')'); g.addColorStop(1, 'rgba(255,210,150,0)'); c.fillStyle = g; c.fillRect(q[0] - 16, q[1] - 16, 32, 32); });
  };
  // the fade, over the whole screen, with its line
  TG.drawScreen = function (G, c, W0, H) {
    (TG.screenExtras || []).forEach(function (f) { f(G, c, W0, H); });   // a text on her phone (moments.js)
    var S = G.scene; if (!S || !S.fade) return;
    c.fillStyle = 'rgba(14,9,14,' + S.fade.toFixed(3) + ')'; c.fillRect(0, 0, W0, H);
    if (S.line && S.fade > .8) { c.globalAlpha = (S.fade - .8) / .2; SS.txt(S.line, W0 / 2, Math.round(H / 2) - 4, '#fff1e2', 6, 'center'); c.globalAlpha = 1; }
  };
  // a bed's code rumple: the blanket pulled 2 px lower on one side and off the foot corner, a pillow nudged sideways
  TG.rumple = function (c, d, p, rot, zl) {
    var M = SS.Model(null, d, p, { x: 0, y: 0, rot: rot || 0 }), top = (d.seat || 13) + 1 + (zl || 0), I = SS.I;
    var pt = function (u, v, z) { var w = M.wp(u, v); return I.p(w[0], w[1], z); };
    var ramp = d.parts && d.parts.some(function (q) { return q[0] === 'quilt'; }) ? (function () { try { return SS.Model(null, d, p, { x: 0, y: 0, rot: rot || 0 }).ramp('quilt'); } catch (e) { return null; } })() : null;
    ramp = ramp || StudioIso.ramp('#c9636b');
    var quad = function (a, b, cc, dd, col) { c.fillStyle = col; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.lineTo(cc[0], cc[1]); c.lineTo(dd[0], dd[1]); c.closePath(); c.fill(); };
    // the folds: a few darker creases across the quilt
    [.45, .62, .8].forEach(function (v, i) { var a = pt(.12, d.d * v, top), b = pt(d.w * (.55 + i * .1), d.d * (v + .05), top); c.strokeStyle = ramp[2]; c.beginPath(); c.moveTo(Math.round(a[0]) + .5, Math.round(a[1]) + .5); c.lineTo(Math.round(b[0]) + .5, Math.round(b[1]) + .5); c.stroke(); });
    // the corner at the foot pulled off: a flap hanging over the foot end
    quad(pt(d.w * .55, d.d - .02, top), pt(d.w - .02, d.d - .02, top), pt(d.w - .02, d.d + .06, top - 7), pt(d.w * .6, d.d + .06, top - 5), ramp[1]);
    quad(pt(d.w * .62, d.d + .06, top - 5), pt(d.w - .02, d.d + .06, top - 7), pt(d.w - .02, d.d + .07, top - 8), pt(d.w * .62, d.d + .07, top - 6), ramp[2]);
    // one side 2 px lower: the sheet showing along the near edge
    quad(pt(d.w - .1, d.d * .3, top), pt(d.w - .02, d.d * .3, top), pt(d.w - .02, d.d * .9, top), pt(d.w - .1, d.d * .9, top), '#f6efe4');
    // a pillow nudged sideways
    var pc = pt(d.w * .62, .3, top + 3); c.fillStyle = '#3b2430'; c.fillRect(Math.round(pc[0]) - 5, Math.round(pc[1]) - 3, 10, 5); c.fillStyle = '#fff6ea'; c.fillRect(Math.round(pc[0]) - 4, Math.round(pc[1]) - 2, 8, 3); c.fillStyle = '#e8dccd'; c.fillRect(Math.round(pc[0]) - 4, Math.round(pc[1]), 8, 1);
  };

  // ---------- the night in (a together action, and a question he asks now and then) ----------
  function nightOk(G) { var r = PV().nightIn; return !!(r && TG.on('nightIn') && G.mode === 'life' && TG.evening() && TG.state(G).nightDay !== today() && TG.find(G, 'bed')); }
  TG.nightOk = nightOk;
  TG.nightSteps = function (G) {
    var r = PV().nightIn || {}, cats = PV().cats || {};
    return [
      { k: 'walk', to: function () { return TG.find(G, 'bed'); }, hand: true, max: 60 },
      { k: 'mood', light: 'warm' },
      { k: 'catsOut', lines: cats.shoo || [] },
      { k: 'door' },
      { k: 'prop', kind: 'sock' },
      { k: 'hearts', n: 3 },
      { k: 'catDoor', talker: 'louie', flopper: 'ralph', lines: cats.door || [] },
      { k: 'fade', secs: 1, line: TG.pick(G, 'nightLine', r.line || []) },
      { k: 'stake', fun: 1, energy: .15, hunger: -.25, glow: 60, mood: r.mood },   // the clock stays real (Keegan, Dec 7); needs move as if an hour went by
      { k: 'call', fn: function () { TG.state(G).nightDay = today(); SS.moment(G, 'cozy-night'); TG.page(G, 'nightIn'); } },
      { k: 'end' },
      { k: 'unfade' }
    ];
  };
  TG.startNight = function (G) { if (!nightOk(G)) return false; TG.state(G).nightDay = today(); TG.run(G, TG.nightSteps(G), { name: 'nightIn' }); return true; };
  // the action in Keegan's bubble (agents.js): only in the evening and late night, once a day
  TG.keeganActions = function (G) {
    var out = [], r = PV();
    if (nightOk(G)) out.push({ name: String((r.nightIn || {}).label || '').toUpperCase(), icon: 'heart', together: true, run: function () { TG.startNight(G); } });
    (TG.extraActions || []).forEach(function (f) { var a = f(G); if (a) out.push(a); });
    return out;
  };
  // he asks now and then in the evening (about once every few evenings); she can say yes or no, with no penalty
  TG.askTick = function (G, dt) {
    if (G.scene || G.tgRest || G.confirm || G.menu || G.act || G.people.sarah.path.length || (G.kday && G.kday.busy) || !nightOk(G)) return;
    var st = TG.state(G); if (st.askDay === today()) return;
    G.tgAskT = (G.tgAskT === undefined ? rand(90, 240) : G.tgAskT) - dt; if (G.tgAskT > 0) return; G.tgAskT = rand(120, 300);
    st.askDay = today();
    if (st.lastAsk && Date.now() - st.lastAsk < 2 * 86400000) return;
    if (Math.random() > .5) return;
    st.lastAsk = Date.now();
    var r = PV().nightIn || {}, ask = TG.pick(G, 'ask', r.ask || []); if (!ask) return;
    G.people.keegan.bubble = { icon: 'heart', until: now() + 3000 };
    G.confirm = { title: 'KEEGAN', text: ask, options: [(r.no || 'NO').toUpperCase(), (r.yes || 'YES').toUpperCase()], cur: 1, pick: function (i) { if (i === 1) TG.startNight(G); } };
  };
  // the whole tick, from agents.js
  // nothing of a scene outlives it: a bed left unmade or a lamp left warm in a save (it was saved mid-scene) goes back
  function tidy(G) { if (G.tgTidy === G.W.pieces || G.scene) return; G.tgTidy = G.W.pieces; G.W.pieces.forEach(function (p) { if (p.messy || p.mood) { delete p.messy; delete p.mood; SS.forgetSprite(p.uid); } }); }
  TG.update = function (G, dt) { tidy(G); if (G.mode !== 'life') return; TG.tick(G, dt); TG.askTick(G, dt); if (TG.extraTicks) TG.extraTicks.forEach(function (f) { f(G, dt); }); };
})();
