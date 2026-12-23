// Sarah's Sim: quality of life for decorating (spec 001, part G; bible, Decorating, Quality of life; Keegan, Nov 29).
//   Recent: a row before the first catalog tab with the last 8 different pieces she placed in this mode.
//   Copy colors: from the piece tray, then tap other pieces to give them the same swatch, painted parts and patterns.
//   Another one: a copy beside the picked piece (Life: storage first, then it buys one, showing the price first).
//   Storage: a tab after Holiday with everything she's put away, counted and in its stored colors; placing one is free.
//   Hold to grab, and a long press on the floor for Clear room (game.js reads the pointer); Move a group; Clear a room;
//   My colors (the last 6 colors she painted with); Redo (game.js); Find Sarah; the New things dot; Bigger text.
(function () {
  var P = SS.P;
  function R(x, y, w, h, col) { SS.R(x, y, w, h, col); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }

  // ---------- the catalog's tabs: Recent first (when there's anything in it), Storage last ----------
  SS.TAB_NAMES.recent = 'RECENT'; SS.TAB_NAMES.stored = 'STORAGE: PUT AWAY';
  SS.catalogTabs = function (G) { if (G.yard) return SS.YARD_TABS; if (SS.challengeTabs && SS.challengeTabs(G)) return SS.YARD_TABS; var r = G.gig ? [] : (G.save.recent || []).length ? ['recent'] : []; return r.concat(SS.TABS).concat(G.gig ? [] : ['stored']); };
  SS.noteRecent = function (G, id) { if (G.gig) return; var r = G.save.recent || (G.save.recent = []), i = r.indexOf(id); if (i >= 0) r.splice(i, 1); r.unshift(id); if (r.length > 8) r.length = 8; };
  // a card for the Recent or Storage tab, shaped like the catalog's own (game.js)
  SS.qolList = function (G, tab, base) {
    if (tab === 'recent') return (G.save.recent || []).map(function (id) { return base(SS.DEF[id]); }).filter(function (it) { return it && it.def; });
    // Storage: every piece she's put away, grouped by kind and colors, with its count; taking one places it free
    var groups = {}, order = [];
    G.save.stored.forEach(function (st) {
      if (!SS.DEF[st.id]) return;
      var k = st.id + '|' + (st.sw || 0) + '|' + JSON.stringify(st.colors || 0) + '|' + JSON.stringify(st.pats || 0);
      if (!groups[k]) { groups[k] = { id: st.id, def: SS.DEF[st.id], sw: st.sw || 0, colors: st.colors, pats: st.pats, stored: 0, entry: st }; order.push(k); }
      groups[k].stored++;
    });
    return order.map(function (k) { return groups[k]; });
  };

  // ---------- the New things dot (spec 001, part G): a rose dot with a white center, so it has a shape too ----------
  SS.markNew = function (G, id) { var f = G.save.fresh || (G.save.fresh = []); if (f.indexOf(id) < 0) f.push(id); };
  SS.isNew = function (G, id) { return (G.save.fresh || []).indexOf(id) >= 0; };
  var SEEN = {};
  SS.seeNew = function (G, id) { // shown on screen: it clears after she's had a moment to see it
    if (!SS.isNew(G, id)) return; var now = performance.now();
    if (!SEEN[id]) SEEN[id] = now; else if (now - SEEN[id] > 1200) { G.save.fresh.splice(G.save.fresh.indexOf(id), 1); delete SEEN[id]; G.changed(true); }
  };
  SS.newDot = function (x, y) { R(x - 1, y, 5, 3, P.dark); R(x, y - 1, 3, 5, P.dark); R(x, y, 3, 3, P.rose); R(x + 1, y + 1, 1, 1, '#fff'); };
  SS.tabHasNew = function (G, tab) { if (!(G.save.fresh || []).length) return false; if (tab === 'stored') return G.save.stored.some(function (s) { return SS.isNew(G, s.id); }); if (tab === 'recent') return false; return SS.CATALOG.some(function (d) { return d.tab === tab && SS.isNew(G, d.id); }); };
  SS.bookHasNew = function () { var b = SS.book ? SS.book() : null; if (!b) return false; var n = Object.keys(b.moments || {}).length; return n > (b.seenCount || 0); };
  SS.bookSeen = function () { var b = SS.book(); b.seenCount = Object.keys(b.moments || {}).length; if (SS.saveBookNow) SS.saveBookNow(); };
  SS.anyNew = function (G) { return (G.save.fresh || []).length > 0 || SS.bookHasNew() || !!(SS.soonHasNew && SS.soonHasNew()); };   // and an unseen Coming soon card (spec 016 part A2)

  // ---------- Copy colors ----------
  // a piece's colors part by part: what she painted, else its swatch's
  function colorsOf(p) { var d = SS.DEF[p.id], sw = d.swatches[p.sw || 0] || d.swatches[0] || {}, out = {}; d.parts.forEach(function (q) { out[q[0]] = (p.colors && p.colors[q[0]]) || sw[q[0]]; }); return out; }
  SS.copyStart = function (G, p) { G.copy = { id: p.id, sw: p.sw || 0, colors: colorsOf(p), raw: p.colors ? clone(p.colors) : null, pats: p.pats ? clone(p.pats) : null, n: 0 }; G.deselect(); G.toast('COPY COLORS', 1400, 'Tap other pieces to give them these colors. Done when you\'re finished.'); };
  SS.copyPaste = function (G, t) {
    var C = G.copy; if (!C || !t) return false;
    var d = SS.DEF[t.id];
    G.snapshot();   // each paste is one Undo step
    if (t.id === C.id) { t.sw = C.sw; if (C.raw) t.colors = clone(C.raw); else delete t.colors; if (C.pats) t.pats = clone(C.pats); else delete t.pats; }
    else {
      var any = false, mine = colorsOf(t);
      d.parts.forEach(function (q) { if (C.colors[q[0]]) { mine[q[0]] = C.colors[q[0]]; any = true; } if (C.pats && C.pats[q[0]] && q[1] === 'fab') { t.pats = t.pats || {}; t.pats[q[0]] = C.pats[q[0]]; } });
      if (!any) { G.undo.pop(); G.toast('NO MATCHING PARTS', 1300, d.name + ' has no parts with the same names.'); return false; }
      t.colors = mine;
    }
    SS.forgetSprite(t.uid); C.n++; G.changed(true); return true;
  };
  SS.drawCopyBanner = function (G, W) {
    var x = 4, y = 4, w = W - 32, h = 20; R(x, y, w, h, P.tray); R(x, y + h - 1, w, 1, P.trayEdge); G.c.strokeStyle = P.rose; G.c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    var sw = G.copy.colors, ks = Object.keys(sw).slice(0, 3); ks.forEach(function (k, i) { R(x + 5 + i * 8, y + 6, 7, 7, P.dark); R(x + 6 + i * 8, y + 7, 5, 5, sw[k]); });
    SS.txt('TAP PIECES TO PAINT', x + 32, y + 7, P.ink, 5);
    SS.hit(G, x, y, w, h, function () {}, { block: true });   // first, under Done: on top it hid Done from a tap once the game got bigger (spec 014 touch walk, Dec 8)
    SS.btn(x + w - 42, y + 3, 38, 'DONE', true, 13, 5); SS.hit(G, x + w - 44, y, 42, h, function () { G.copy = null; });
  };

  // ---------- Another one ----------
  SS.anotherOne = function (G, p) {
    var W = G.W, d = SS.DEF[p.id], S = G.save;
    var st = G.gig ? null : S.stored.filter(function (s) { return s.id === p.id; })[0];
    if (d.set && G.mode === 'life' && !st) { G.toast('ONLY ONE OF THESE', 2200, 'Pieces from a set come from its story. Keep helping them for more.'); return; }
    var price = !st && G.mode === 'life' && !G.gig && !d.craft && d.tab !== 'ours' ? (d.price || 0) : 0;
    function go() {
      if (price && (S.coins || 0) < price) { G.toast('NOT ENOUGH COINS', 2000, 'It\'s ' + price + ' coins and you have ' + (S.coins || 0) + '.'); return; }
      G.snapshot();
      var inst = { id: p.id, sw: p.sw || 0, props: p.props, r: p.r || 0 }; if (p.colors) inst.colors = clone(p.colors); if (p.pats) inst.pats = clone(p.pats); if (d.lamp) inst.lit = p.lit;
      if (st) { S.stored.splice(S.stored.indexOf(st), 1); if (st.paid) inst.paid = st.paid; }
      if (price) { S.coins -= price; inst.paid = price; }
      var spot = freeSpotNear(W, p, inst);
      if (!spot) { delete inst.r; S.stored.push(inst); G.changed(true); G.toast('NO ROOM NEARBY', 2000, 'Another ' + d.name.toLowerCase() + ' went to storage.'); return; }
      for (var k in spot) inst[k] = spot[k];
      W.add(inst); if (inst.host) inst.f = W.floorOf(inst);
      SS.noteRecent(G, p.id); G.changed(true); G.select(inst);
      G.toast('ANOTHER ONE', 1000, price ? '-' + price + ' coins' : st ? 'From your storage.' : '');
    }
    if (price) G.confirm = { title: 'ANOTHER ONE?', text: 'Another ' + d.name.toLowerCase() + ' is ' + price + ' coins.', options: ['NOT NOW', 'BUY ' + price], cur: 0, pick: function (i) { if (i === 1) go(); } };
    else go();
  };
  // the nearest free spot beside a piece for a copy of it: another stack spot on the same host, a tile nearby, or the next stretch of wall
  function freeSpotNear(W, p, inst) {
    var d = SS.DEF[p.id];
    if (p.host) { var h = W.hostOf(p), hd = W.def(h); for (var i = 0; i < hd.spots.length; i++) if (W.check({ id: p.id, host: h.uid, spot: i }).ok) return { host: h.uid, spot: i }; }
    if (p.wall) {
      var best = null, f = p.f;
      W.walls[f].forEach(function (s) { var c = { id: p.id, f: f, wall: [s.x, s.y, s.axis], side: p.side || 1 }; if (!W.check(c).ok) return; var dd = Math.abs(s.x - p.wall[0]) + Math.abs(s.y - p.wall[1]) + (s.axis === p.wall[2] ? 0 : 3); if (dd && (!best || dd < best.d)) best = { d: dd, c: c }; });
      return best ? { f: f, wall: best.c.wall, side: best.c.side } : null;
    }
    var f2 = W.floorOf(p), x0 = p.host ? W.foot(W.hostOf(p))[0] : p.x, y0 = p.host ? W.foot(W.hostOf(p))[1] : p.y, best2 = null;
    for (var dx = -5; dx <= 5; dx++) for (var dy = -5; dy <= 5; dy++) {
      if (!dx && !dy) continue; var c2 = { id: p.id, f: f2, x: x0 + dx, y: y0 + dy, r: inst.r || 0 };
      var dd2 = Math.abs(dx) + Math.abs(dy); if (best2 && dd2 >= best2.d) continue;
      if (W.check(c2).ok) best2 = { d: dd2, c: c2 };
    }
    return best2 ? { f: f2, x: best2.c.x, y: best2.c.y, r: best2.c.r } : null;
  }

  // ---------- Clear a room ----------
  function roomPieces(G, R0) {
    var W = G.W, keep = {};
    W.pieces.forEach(function (p) {
      if (p.host || W.floorOf(p) !== R0.f) return;
      if (p.wall) { if (W.wallSegs(p).some(function (k) { var m = /^(-?\d+),(-?\d+)(x|y)$/.exec(k), s = m && W.seg(R0.f, +m[1], +m[2], m[3]); return s && W.roomOn(s, p.side) === R0.r; })) keep[p.uid] = 1; return; }
      var ft = W.foot(p); for (var x = ft[0]; x < ft[2]; x++) for (var y = ft[1]; y < ft[3]; y++) if (R0.tiles.indexOf(x + ',' + y) >= 0) keep[p.uid] = 1;
    });
    return W.pieces.filter(function (p) { return keep[p.uid]; });
  }
  SS.clearRoom = function (G, f, x, y) {
    var R0 = SS.roomAt(G, f, x, y); if (!R0) { G.toast('THAT\'S NOT A ROOM', 1100, 'Look at a room, then clear it.'); return; }
    var list = roomPieces(G, R0); if (!list.length) { G.toast('IT\'S ALREADY EMPTY', 1100); return; }
    G.confirm = { title: 'CLEAR THE ' + R0.r.name.toUpperCase() + '?', text: 'All ' + list.length + (list.length === 1 ? ' piece' : ' pieces') + ' go to storage. Walls, floors and wallpaper stay. Undo brings them back.', options: ['KEEP', 'CLEAR'], cur: 0, pick: function (i) {
      if (i !== 1) return;
      G.snapshot(); stashAll(G, list); G.deselect(); G.changed(true);
      G.toast('ROOM CLEARED', 1400, 'Everything is in Storage, the last catalog tab.');
    } };
  };
  function stashAll(G, roots) {
    var W = G.W;
    function stash(p) { W.stacked(p).forEach(stash); if (!G.gig) G.save.stored.push({ id: p.id, sw: p.sw || 0, colors: p.colors, pats: p.pats, props: p.props, paid: p.paid }); }
    roots.forEach(function (p) { if (!W.byUid[p.uid]) return; stash(p); W.remove(p); });
  }

  // ---------- Move a group ----------
  // Group (in the view buttons): drag a box over the floor; every piece inside (with what's stacked on it) glows, then she drags
  // the group, turns it a quarter turn, or puts it all away. It keeps its layout, and slides back if it doesn't fit.
  SS.groupStart = function (G) { if (G.gig && false) return; G.deselect(); G.copy = null; G.group = { stage: 'box' }; G.toast('MOVE A GROUP', 1500, 'Drag a box over the pieces to pick them up together.'); };
  SS.groupBox = function (G, a, b) {
    var W = G.W, x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]) + 1, y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]) + 1;
    var roots = W.pieces.filter(function (p) { if (p.host || p.wall || W.floorOf(p) !== G.floor) return false; var ft = W.foot(p); return ft[0] < x1 && ft[2] > x0 && ft[1] < y1 && ft[3] > y0; });
    if (!roots.length) { G.toast('NO PIECES THERE', 1000); return; }
    G.group = { stage: 'got', uids: roots.map(function (p) { return p.uid; }) };
  };
  SS.groupRoots = function (G) { var W = G.W; return (G.group && G.group.uids || []).map(function (u) { return W.byUid[u]; }).filter(Boolean); };
  SS.groupTiles = function (G) { var W = G.W, out = []; SS.groupRoots(G).forEach(function (p) { var ft = W.foot(p); for (var x = ft[0]; x < ft[2]; x++) for (var y = ft[1]; y < ft[3]; y++) out.push([x, y]); }); return out; };
  // move (dx, dy) tiles, or turn a quarter turn around the group's middle; all or nothing
  SS.groupMove = function (G, dx, dy, turn) {
    var W = G.W, roots = SS.groupRoots(G); if (!roots.length) return false;
    var bx0 = 1e9, by0 = 1e9, bx1 = -1e9, by1 = -1e9; roots.forEach(function (p) { var ft = W.foot(p); bx0 = Math.min(bx0, ft[0]); by0 = Math.min(by0, ft[1]); bx1 = Math.max(bx1, ft[2]); by1 = Math.max(by1, ft[3]); });
    var cx = (bx0 + bx1) / 2, cy = (by0 + by1) / 2, before = G.stateNow();
    var all = []; function collect(p) { all.push(p); W.stacked(p).forEach(collect); } roots.forEach(collect);
    var saved = all.map(clone);
    all.forEach(function (p) { if (W.byUid[p.uid]) W.remove(p); });
    var ok = true, placed = [];
    roots.forEach(function (p) {
      if (!ok) return; var q = clone(saved[all.indexOf(p)]), d = SS.DEF[p.id], ft = [p.x, p.y].concat([0, 0]), sz = W.size(d, p.r || 0);
      if (turn) {
        var pcx = p.x + Math.ceil(sz[0] - 1e-6) / 2, pcy = p.y + Math.ceil(sz[1] - 1e-6) / 2, nx = cx - (pcy - cy), ny = cy + (pcx - cx);
        q.r = ((p.r || 0) + 1) % 4; var s2 = W.size(d, q.r); q.x = Math.round(nx - Math.ceil(s2[0] - 1e-6) / 2); q.y = Math.round(ny - Math.ceil(s2[1] - 1e-6) / 2);
      } else { q.x = p.x + dx; q.y = p.y + dy; }
      void ft;
      if (W.check(q).ok) { W.add(q); placed.push(q); } else ok = false;
    });
    if (ok) all.forEach(function (p, i) { if (p.host) { var q2 = clone(saved[i]); W.add(q2); } });
    if (!ok) { // it slides back: everything as it was
      placed.forEach(function (q) { W.remove(q); }); saved.forEach(function (q) { if (!W.byUid[q.uid]) W.add(clone(q)); });
      G.toast('IT DOESN\'T FIT THERE', 1100); G.changed(true); return false;
    }
    G.undo.push(before); if (G.undo.length > 10) G.undo.shift(); G.redo = [];
    all.forEach(function (p) { SS.forgetSprite(p.uid); });
    G.changed(true); return true;
  };
  SS.groupAway = function (G) { var roots = SS.groupRoots(G); if (!roots.length) return; G.snapshot(); stashAll(G, roots); G.group = null; G.changed(true); G.toast('PUT AWAY', 1200, roots.length + (roots.length === 1 ? ' piece' : ' pieces') + ' went to storage.'); };
  SS.drawGroupBanner = function (G, W) {
    var x = 4, y = 4, w = W - 32, h = 20, gp = G.group; R(x, y, w, h, P.tray); R(x, y + h - 1, w, 1, P.trayEdge); G.c.strokeStyle = P.rose; G.c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    SS.hit(G, x, y, w, h, function () {}, { block: true });
    if (gp.stage === 'box') { SS.txt('DRAG A BOX OVER PIECES', x + 6, y + 7, P.ink, 5); }
    else {
      SS.txt(gp.uids.length + ' PIECES', x + 6, y + 7, P.ink, 5);
      SS.btn(x + w - 128, y + 3, 40, 'TURN', false, 13, 5); SS.hit(G, x + w - 130, y, 42, h, function () { SS.groupMove(G, 0, 0, true); });
      SS.btn(x + w - 86, y + 3, 40, 'AWAY', false, 13, 5); SS.hit(G, x + w - 88, y, 42, h, function () { SS.groupAway(G); });
    }
    SS.btn(x + w - 42, y + 3, 38, 'DONE', true, 13, 5); SS.hit(G, x + w - 44, y, 42, h, function () { G.group = null; });
  };

  // ---------- My colors: the last 6 colors she painted with, kept for the whole game (like favorites) ----------
  SS.myColors = function () { try { return JSON.parse(SS.store.get('mycolors') || '[]'); } catch (e) { return []; } };
  SS.useColor = function (col) { var l = SS.myColors().filter(function (c) { return c !== col; }); l.unshift(col); SS.store.set('mycolors', JSON.stringify(l.slice(0, 6))); };

  // ---------- Find Sarah: the view slides to her and her floor ----------
  SS.findSarah = function (G) {
    if (G.away || G.gig || !G.people) { G.toast('SARAH IS AT HOME', 1300, 'Go home from the menu\'s Homes to find her.'); return; }
    var s = G.people.sarah; if (G.floor !== s.f) G.setFloor(s.f);
    var q = SS.vp(s.x, s.y, s.f * SS.FH + 20); G.cam.x = q[0] + SS.OFF[0]; G.cam.y = q[1] + SS.OFF[1] + 10;
    s.bubble = { icon: 'heart', until: performance.now() + 1200 };
  };
  SS.drawSarahFace = function (G, x, y) { // a little face button in the top bar
    R(x, y, 15, 15, 'rgba(255,246,234,.95)'); R(x, y + 14, 15, 1, P.trayEdge);
    var wear = SS.mapWear ? SS.mapWear(G, 'sarah') : null, drawn = SS.artHeadIn && SS.artHeadIn(G.c, 'sarah', wear, x + 1, y + 1, 13, 13);   // her picture head
    var img = !drawn && SS.headImg ? SS.headImg('sarah', false, wear) : null;
    if (img) { var c = G.c; c.save(); c.beginPath(); c.rect(x + 1, y + 1, 13, 13); c.clip(); c.drawImage(img, Math.round(x + 7.5 - img.width / 2), y + 1); c.restore(); }
    SS.hit(G, x - 3, y - 4, 21, 22, function () { SS.findSarah(G); });   // its tap area fills the gaps beside it (Dec 10 Job 5)
  };

  // ---------- Bigger text: every word in cards, trays and bubbles about a third bigger (kept for the whole game) ----------
  SS.bigText = function () { return SS.store.get('bigtext') === '1'; };
  SS.setBigText = function (on) { SS.store.set('bigtext', on ? '1' : '0'); SS.BIG = on; };
  SS.BIG = false;
})();
