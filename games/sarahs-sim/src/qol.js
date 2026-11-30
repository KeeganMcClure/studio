// Sarah's Sim: quality of life (spec 001, part G; bible, Decorating, Quality of life). Small changes on screens that already
// exist, so the buttons follow the approved trays (decorate-v1): an icon with a word under it, and color is never the only sign.
//   Recent        the catalog opens on the last 8 different pieces she placed in this mode, newest first (hidden while empty)
//   Copy colors   tap Copy colors, then any other piece: it takes the same swatch, painted parts and patterns. Parts copy by
//                 name (fabric, wood, cushion) across kinds of piece; parts it doesn't have are skipped. Each paste is an Undo step
//   Another one   a copy beside the picked piece, same turn, colors and props; to storage with a note when nothing is free.
//                 Life: one from storage first, then she buys another at its price (asked first). One-of-a-kind pieces can't
//   Storage tab   every piece she's put away in this mode, grouped with a count (×3) and shown in its stored colors
//   Group         drag a box over the floor: those pieces (and what's stacked on them) move, turn or go away as one
//   Clear room    every piece in a room goes to storage, after a question that starts on Keep; one Undo step
//   My colors     the last 6 paint colors, across every piece (and Style's paint, once it's built), kept for the whole game
//   Find Sarah    her face in the top bar slides the view to her, on her floor
//   New things    a rose dot with a white center on a catalog tab, its card, the memory book row and the menu button
// Redo, hold to grab and Bigger text live where they act: game.js (the undo stack, the hold), kit.js (text) and ui.js (trays).
(function () {
  var FH = SS.FH;

  // ---------- Recent ----------
  SS.markRecent = function (G, id) {
    var d = SS.DEF[id]; if (!d || d.tab === 'none' || G.gig) return;
    var r = (G.save.recent || []).filter(function (x) { return x !== id; }); r.unshift(id); G.save.recent = r.slice(0, 8);
  };

  // ---------- the new things dot ----------
  // a catalog card is new when she can pick it now and hasn't seen it yet. The first time a mode opens, everything she can
  // already pick counts as seen, so the dot only ever marks what unlocks after (a craft she made, a neighbor's set, a holiday)
  function pickable(G) {
    var out = [];
    SS.TABS.forEach(function (tab) { G.catalogList(tab, true).items.forEach(function (it) { if (it.id && !it.away) out.push(it.id); }); });
    return out;
  }
  SS.seedSeen = function (G) { if (!Array.isArray(G.save.seen)) G.save.seen = pickable(G); };
  SS.isNew = function (G, it) { return !!(it && it.id && !it.away && !it.soon && Array.isArray(G.save.seen) && G.save.seen.indexOf(it.id) < 0 && !G.gig); };
  SS.tabNew = function (G, tab) { if (tab === 'recent' || tab === 'stored' || G.gig) return false; return G.catalogList(tab, true).items.some(function (it) { return SS.isNew(G, it); }); };
  SS.anyCatalogNew = function (G) { return SS.TABS.some(function (t) { return SS.tabNew(G, t); }); };
  SS.markSeen = function (G, ids) {
    var s = G.save.seen, n = 0; if (!Array.isArray(s)) return;
    ids.forEach(function (id) { if (s.indexOf(id) < 0) { s.push(id); n++; } });
    if (n) G.changed(true, true);
  };
  // the cards on the page she's looking at count as seen once she moves on (another tab or page, or the tray closes)
  SS.peekCards = function (G, key, ids) {
    var T = G.tray;
    if (T.peek && T.peek.key !== key) { SS.markSeen(G, T.peek.ids); T.peek = null; }
    if (key && ids.length) T.peek = { key: key, ids: ids };
  };
  SS.menuNew = function (G) { return !!(SS.bookNew && SS.bookNew()); };

  // ---------- Copy colors ----------
  // a piece's colors by part name: its swatch, then anything painted over it
  function colorsOf(p) {
    var d = SS.DEF[p.id], sw = d.swatches[p.sw || 0] || d.swatches[0], out = {};
    d.parts.forEach(function (q) { out[q[0]] = (p.colors && p.colors[q[0]]) || sw[q[0]]; });
    return out;
  }
  SS.startCopy = function (G, p) { G.copy = { src: p.uid, target: null, n: 0 }; G.paint = null; G.toast('COPY COLORS', 1600, 'Tap any piece to paint it the same. Tap Done when you\'re finished.'); };
  SS.pasteColors = function (G, dst) {
    var C = G.copy, src = C && G.W.byUid[C.src]; if (!src || !dst || dst === src) return false;
    var sd = SS.DEF[src.id], dd = SS.DEF[dst.id];
    G.snapshot();
    if (src.id === dst.id) { // the same piece: everything, exactly
      dst.sw = src.sw || 0;
      if (src.colors) dst.colors = JSON.parse(JSON.stringify(src.colors)); else delete dst.colors;
      if (src.pats) dst.pats = JSON.parse(JSON.stringify(src.pats)); else delete dst.pats;
    } else { // another kind: the same swatch number, then each part with the same name takes the same color and pattern
      dst.sw = Math.min(src.sw || 0, dd.swatches.length - 1);
      var from = colorsOf(src), mine = dd.swatches[dst.sw] || dd.swatches[0], names = dd.parts.map(function (q) { return q[0]; });
      var shared = names.filter(function (n) { return from[n]; });
      if (shared.length) { dst.colors = {}; names.forEach(function (n) { dst.colors[n] = from[n] || mine[n]; }); } else delete dst.colors;
      var pats = {}; dd.parts.forEach(function (q) { var sp = sd.parts.filter(function (r) { return r[0] === q[0]; })[0]; if (q[1] === 'fab' && sp && sp[1] === 'fab' && src.pats && src.pats[q[0]] && src.pats[q[0]] !== 'plain') pats[q[0]] = src.pats[q[0]]; });
      if (Object.keys(pats).length) dst.pats = pats; else delete dst.pats;
    }
    SS.forgetSprite(dst.uid); C.n++; C.target = dst.uid;
    G.changed(true, true);
    G.toast('COLORS COPIED', 700);
    return true;
  };
  // buttons: the D-pad moves the target to the nearest piece that way on the screen, A pastes
  SS.copyAim = function (G, dir) {
    var C = G.copy, W = G.W, cur = W.byUid[C.target] || W.byUid[C.src]; if (!cur) return;
    var at = G.pieceScreen(cur), D = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], best = null;
    W.pieces.forEach(function (q) {
      if (q === cur || q.uid === C.src || W.floorOf(q) !== G.floor) return;
      var s = G.pieceScreen(q), dx = s[0] - at[0], dy = s[1] - at[1], along = dx * D[0] + dy * D[1];
      if (along <= 2) return;
      var score = along + Math.abs(dx * D[1] - dy * D[0]) * 2;
      if (!best || score < best.s) best = { s: score, q: q };
    });
    if (best) C.target = best.q.uid;
  };

  // ---------- Another one ----------
  // one-of-a-kind pieces: her crafts, and gifts, can't be bought again in Life (spec 001, part G)
  function oneOfAKind(G, d) { return d.tab === 'none' || (G.mode === 'life' && !G.gig && (d.craft || d.tab === 'ours')); }
  SS.anotherWhy = function (G, p) {
    var d = SS.DEF[p.id];
    if (d.tab === 'none') return 'Each gift is one of a kind.';
    if (!oneOfAKind(G, d)) return null;
    if (G.save.stored.some(function (s) { return s.id === p.id; })) return null;
    return d.craft === 'painting' ? 'Paint another at the easel to have two.' : d.craft ? 'Make another at the easel when its season comes round.' : 'Only one of these is yours.';
  };
  // the nearest free spot to a piece: a free stack spot first for small things, then the floor nearby, or the same wall
  SS.spotNear = function (G, p) {
    var W = G.W, d = SS.DEF[p.id], f = W.floorOf(p), best = null;
    function tryC(cd, dd) { cd.id = p.id; if (cd.f === undefined && !cd.host) cd.f = f; if ((!best || dd < best.d) && W.check(cd).ok) best = { d: dd, cd: cd }; }
    if (d.kind === 'wall') {
      var s0 = p.wall;
      W.walls[f].forEach(function (s) { if (s.axis !== s0[2]) return; var dd = Math.abs(s.x - s0[0]) + Math.abs(s.y - s0[1]); if (dd === 0 || dd > 8) return; tryC({ wall: [s.x, s.y, s.axis], side: p.side || 1, f: f }, dd); });
      return best && best.cd;
    }
    var near = p.host ? W.hostOf(p) : p, ft = W.foot(near), cx = (ft[0] + ft[2]) / 2, cy = (ft[1] + ft[3]) / 2;
    if (d.kind === 'small') {
      if (p.host) { var h = W.hostOf(p); W.def(h).spots.forEach(function (sp, i) { tryC({ host: h.uid, spot: i }, i === p.spot ? 99 : .1 * Math.abs(i - p.spot)); }); if (best) return best.cd; }
      W.pieces.forEach(function (h) { var hd = W.def(h); if (h === p || W.floorOf(h) !== f || !hd.spots.length) return; hd.spots.forEach(function (sp, i) { var pos = W.spotPos(h, i), dd = Math.hypot(pos.x - cx, pos.y - cy); if (dd < 4) tryC({ host: h.uid, spot: i }, dd); }); });
      if (best) return best.cd;
    }
    var sz = W.size(d, p.r || 0), n = Math.ceil(Math.max(sz[0], sz[1]));
    for (var r = 1; r <= 6 && !best; r++) for (var dx = -r - n; dx <= r + n; dx++) for (var dy = -r - n; dy <= r + n; dy++) {
      var x = ft[0] + dx, y = ft[1] + dy;
      if (Math.max(Math.abs(dx), Math.abs(dy)) > r + n - 1 || (x === p.x && y === p.y)) continue;
      tryC({ x: x, y: y, r: p.r || 0, f: f }, Math.hypot(x + sz[0] / 2 - cx, y + sz[1] / 2 - cy));
    }
    return best && best.cd;
  };
  SS.anotherOne = function (G, p, paid) {
    var d = SS.DEF[p.id], why = SS.anotherWhy(G, p);
    if (why) { G.toast('ONE OF A KIND', 2200, why); return; }
    var life = G.mode === 'life' && !G.gig, st = life ? G.save.stored.filter(function (s) { return s.id === p.id; })[0] : null;
    if (life && !st && !paid) { // she'll buy one: the price shows first, and the question starts on Not now
      var price = d.price || 0;
      if ((G.save.coins || 0) < price) { G.toast('NOT ENOUGH COINS', 2000, 'Another one is ' + price + ' coins and you have ' + (G.save.coins || 0) + '.'); return; }
      G.confirm = { title: 'ANOTHER ONE?', text: d.name + ' costs ' + price + ' coins. You have ' + (G.save.coins || 0) + '.', options: ['NOT NOW', 'BUY ' + price], cur: 0, pick: function (i) { if (i === 1) SS.anotherOne(G, p, true); } };
      return;
    }
    G.snapshot();
    var q = { id: p.id, sw: p.sw || 0, props: p.props !== false };
    if (p.colors) q.colors = JSON.parse(JSON.stringify(p.colors)); if (p.pats) q.pats = JSON.parse(JSON.stringify(p.pats));
    if (d.lamp) q.lit = !!p.lit;
    if (st) { G.save.stored.splice(G.save.stored.indexOf(st), 1); if (st.paid) q.paid = st.paid; }
    else if (life) { var pr = d.price || 0; G.save.coins = (G.save.coins || 0) - pr; if (pr) q.paid = pr; }
    var cd = SS.spotNear(G, p);
    if (!cd) { G.save.stored.push({ id: q.id, sw: q.sw, colors: q.colors, pats: q.pats, props: q.props, paid: q.paid }); G.changed(true, true); G.toast('NO ROOM NEARBY', 2200, 'It went to storage. Drag it out of the Storage tab.'); return; }
    if (cd.host) { q.host = cd.host; q.spot = cd.spot; } else if (cd.wall) { q.wall = cd.wall; if ((cd.side || 1) < 0) q.side = -1; q.f = cd.f; q.r = 0; } else { q.x = cd.x; q.y = cd.y; q.r = cd.r || 0; q.f = cd.f; }
    G.W.add(q); if (q.host) q.f = G.W.floorOf(q);
    SS.markRecent(G, q.id);
    G.changed(true, true);
    if (!G.gig) { SS.catsNotice(G, q); SS.roomEdit(G, q); SS.bookRooms(G); }
    G.toast(st ? 'ANOTHER ONE, FROM STORAGE' : life ? 'BOUGHT ANOTHER ONE' : 'ANOTHER ONE', 1100, life && !st ? '-' + (d.price || 0) + ' coins' : '');
  };

  // ---------- the Storage tab ----------
  // grouped by piece and colors, newest put away first
  SS.storedItems = function (G) {
    if (G.gig) return [];
    var groups = {}, order = [];
    G.save.stored.forEach(function (s) {
      var d = SS.DEF[s.id]; if (!d) return;
      var k = JSON.stringify([s.id, s.sw || 0, s.colors || null, s.pats || null, s.props !== false]);
      if (!groups[k]) { groups[k] = { id: s.id, def: d, sw: s.sw || 0, colors: s.colors, pats: s.pats, st: s, stored: 0, fromStore: true }; order.unshift(k); }
      groups[k].stored++; groups[k].st = s;
    });
    return order.map(function (k) { return groups[k]; });
  };

  // ---------- Group ----------
  // the pieces a box of tiles covers on a floor: every floor piece with a tile in it, and what's stacked on them
  function floorPiecesIn(G, f, x0, y0, x1, y1) {
    var W = G.W;
    return W.pieces.filter(function (p) {
      if (p.host || p.wall || p.f !== f) return false;
      var ft = W.foot(p); return ft[0] <= x1 && ft[2] > x0 && ft[1] <= y1 && ft[3] > y0;
    });
  }
  function withStacked(W, list) { var out = list.slice(), i = 0; while (i < out.length) { W.stacked(out[i]).forEach(function (q) { if (out.indexOf(q) < 0) out.push(q); }); i++; } return out; }
  SS.groupBoxPieces = function (G, B) { var x0 = Math.min(B.a[0], B.b[0]), x1 = Math.max(B.a[0], B.b[0]), y0 = Math.min(B.a[1], B.b[1]), y1 = Math.max(B.a[1], B.b[1]); return withStacked(G.W, floorPiecesIn(G, G.floor, x0, y0, x1, y1)); };
  SS.makeGroup = function (G, B) {
    var all = SS.groupBoxPieces(G, B); G.groupBox = null;
    var base = all.filter(function (p) { return !p.host; });
    if (!base.length) { G.groupPick = true; G.toast('NOTHING IN THE BOX', 1200, 'Drag a box over the floor around the pieces.'); return; }
    G.groupPick = false; G.sel = null; G.paint = null;
    G.group = { uids: base.map(function (p) { return p.uid; }), f: G.floor };
  };
  SS.groupPieces = function (G) { var W = G.W, g = G.group; if (!g) return []; return withStacked(W, g.uids.map(function (u) { return W.byUid[u]; }).filter(Boolean)); };
  SS.groupBase = function (G) { var W = G.W; return G.group ? G.group.uids.map(function (u) { return W.byUid[u]; }).filter(Boolean) : []; };
  // would these floor pieces fit at these spots, with the rest of the group out of the way?
  function fits(W, moves) {
    var saved = W.pieces, set = moves.map(function (m) { return m.p; }), ok = true;
    W.pieces = saved.filter(function (q) { return set.indexOf(q) < 0; });
    // rugs first, so the rest can stand on them
    moves.slice().sort(function (a, b) { return (W.def(b.p).kind === 'rug') - (W.def(a.p).kind === 'rug'); }).forEach(function (m) {
      if (!ok) return;
      if (!W.check({ id: m.p.id, f: m.f, x: m.x, y: m.y, r: m.r }).ok) { ok = false; return; }
      var t = {}; for (var k in m.p) t[k] = m.p[k]; t.x = m.x; t.y = m.y; t.r = m.r; t.f = m.f; W.pieces.push(t);
    });
    W.pieces = saved; return ok;
  }
  function apply(G, moves) { moves.forEach(function (m) { m.p.x = m.x; m.p.y = m.y; m.p.r = m.r; m.p.f = m.f; SS.forgetSprite(m.p.uid); }); SS.groupPieces(G).forEach(function (q) { SS.forgetSprite(q.uid); }); }
  // dragging the group: it follows the finger a tile at a time; where it doesn't fit it glows rose, and on letting go it
  // slides back to where it was
  SS.groupDragStart = function (G, tile) { var base = SS.groupBase(G); G.group.drag = { from: tile, orig: base.map(function (p) { return { p: p, x: p.x, y: p.y, r: p.r || 0, f: p.f }; }), ok: true }; };
  SS.groupDragTo = function (G, tile) {
    var D = G.group.drag; if (!D) return;
    var dx = tile[0] - D.from[0], dy = tile[1] - D.from[1];
    if (D.dx === dx && D.dy === dy) return; D.dx = dx; D.dy = dy;
    var moves = D.orig.map(function (o) { return { p: o.p, x: o.x + dx, y: o.y + dy, r: o.r, f: o.f }; });
    D.ok = fits(G.W, moves); apply(G, moves); G.changed(false);
  };
  SS.groupDragEnd = function (G) {
    var D = G.group && G.group.drag; if (!D) return; G.group.drag = null;
    if (!D.dx && !D.dy) return;
    var now = D.orig.map(function (o) { return { p: o.p, x: o.p.x, y: o.p.y, r: o.p.r || 0, f: o.p.f }; });
    apply(G, D.orig);   // back where it was, for the undo step
    if (!D.ok) { G.changed(false); G.toast('IT DOESN\'T FIT THERE', 1100, 'The group slid back.'); return; }
    G.snapshot(); apply(G, now); G.changed(true, true); afterGroup(G);
  };
  function afterGroup(G) { var base = SS.groupBase(G); if (base[0]) { SS.roomEdit(G, base[0]); SS.bookRooms(G); } }
  // the D-pad moves it a tile (in the direction it points on screen)
  SS.groupStep = function (G, dir) {
    var D0 = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] }[dir], D = SS.vdirInv(D0[0], D0[1]);
    var moves = SS.groupBase(G).map(function (p) { return { p: p, x: p.x + D[0], y: p.y + D[1], r: p.r || 0, f: p.f }; });
    if (!fits(G.W, moves)) { G.toast('NO ROOM THAT WAY', 900); return; }
    G.snapshot(); apply(G, moves); G.changed(true, true); afterGroup(G);
  };
  // a quarter turn clockwise, the same way a single piece turns, around the middle of the group
  SS.groupTurn = function (G) {
    var W = G.W, base = SS.groupBase(G); if (!base.length) return;
    var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    base.forEach(function (p) { var ft = W.foot(p); x0 = Math.min(x0, ft[0]); y0 = Math.min(y0, ft[1]); x1 = Math.max(x1, ft[2]); y1 = Math.max(y1, ft[3]); });
    var cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    var moves = base.map(function (p) {
      var d = W.def(p), ft = W.foot(p), fx = (ft[0] + ft[2]) / 2, fy = (ft[1] + ft[3]) / 2, r = ((p.r || 0) + 1) % 4;
      var nx = cx - (fy - cy), ny = cy + (fx - cx), sz = d.kind === 'small' ? [1, 1] : W.size(d, r).map(function (v) { return Math.ceil(v - 1e-6); });
      return { p: p, x: Math.round(nx - sz[0] / 2), y: Math.round(ny - sz[1] / 2), r: d.kind === 'wall' ? 0 : r, f: p.f };
    });
    if (!fits(W, moves)) { G.toast('NO ROOM TO TURN IT HERE', 1200); return; }
    G.snapshot(); apply(G, moves); G.changed(true, true); afterGroup(G);
  };
  // put the whole group away (gig pieces are lent, so they just go back)
  function storeAll(G, list) {
    list.forEach(function (q) { if (!G.gig) G.save.stored.push({ id: q.id, sw: q.sw || 0, colors: q.colors, pats: q.pats, props: q.props, paid: q.paid }); });
    list.filter(function (q) { return !q.host || list.indexOf(G.W.byUid[q.host]) < 0; }).forEach(function (q) { G.W.remove(q); });
  }
  SS.groupAway = function (G) {
    var all = SS.groupPieces(G); if (!all.length) { G.group = null; return; }
    G.snapshot(); if (!G.gig) SS.roomEdit(G, all[0]); storeAll(G, all); G.group = null; G.changed(true);
    G.toast('PUT AWAY', 1300, all.length + (all.length === 1 ? ' piece waits' : ' pieces wait') + ' in the Storage tab.');
  };
  SS.endGroup = function (G) { if (G.group && G.group.drag) SS.groupDragEnd(G); G.group = null; G.groupPick = false; G.groupBox = null; };

  // ---------- Clear room ----------
  SS.askClearRoom = function (G, f, x, y) {
    var R0 = SS.roomAt(G, f, x, y); if (!R0) { G.toast('TAP A ROOM', 1000, 'Clear room empties the room in the middle of the view.'); return; }
    var list = SS.piecesIn(G, R0); if (!list.length) { G.toast('THIS ROOM IS EMPTY', 1000); return; }
    var name = (R0.r.name || 'room').toLowerCase();
    G.confirm = { title: 'CLEAR THIS ROOM?', text: 'All ' + list.length + ' pieces in the ' + name + ' go to storage. The walls, floor and wallpaper stay, and Undo brings it all back.', options: ['KEEP', 'CLEAR ROOM'], cur: 0, pick: function (i) {
      if (i !== 1) return;
      G.snapshot(); G.deselect(); G.group = null; if (!G.gig) SS.roomEdit(G, list[0]); storeAll(G, list); G.changed(true);
      G.toast('ROOM CLEARED', 1500, 'Everything is in the Storage tab. Undo brings it back.');
    } };
  };

  // ---------- My colors ----------
  SS.myColors = function () { return SS.prefs().colors.slice(0, 6); };
  SS.useColor = function (cc) { var o = SS.prefs(); o.colors = [cc].concat(o.colors.filter(function (x) { return x !== cc; })).slice(0, 6); SS.setPrefs(o); };

  // ---------- Bigger text ----------
  SS.toggleBig = function (G) { var o = SS.prefs(); o.big = !o.big; SS.setPrefs(o); SS.sizeTrays(); if (G && G.W) G.centerCam(); };

  // ---------- Find Sarah ----------
  SS.findSarah = function (G) {
    if (G.gig) { G.toast('SARAH IS AT THIS GIG', 1200, 'Hand it in from the banner to go home.'); return; }
    if (G.away) { SS.goHome(G, 'philly'); }
    var s = G.people && G.people.sarah; if (!s) return;
    G.bubble = null; G.menu = null;
    if (s.f !== G.floor) G.setFloor(s.f);
    var q = SS.vp(s.x, s.y, s.f * FH + 16);
    G.slideTo(q[0], q[1]);
  };
})();
