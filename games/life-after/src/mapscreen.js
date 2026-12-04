// Life After: the Map screen (R), spec 002, 12, drawn from mockup 08 map screen v2. It stops the clock. Two pages,
// flipped with L and R: This section, your survivor's map of what you've seen, with a mark on each place you can
// change with A; and the Road map, the two sections and the road between them, with your bike. Walking off the edge
// of a section opens the Road map with the trip question (spec 002, 2). Art in assets/map-art.js (window.LAM).
//   LAS.mapScreen(C)   {screen, st, places(), nextMark(p)}
(function () {
  var LAS = window.LAS = window.LAS || {};
  var P = LA.P, R = LA.R, U = LAU, INK = P.marker, RED = P.markR;
  var F8 = U.F8, F16 = U.F16, F12 = U.F12, T = 4;
  var MARKS = [null, 'looted', 'promising', 'dangerous'], MARK_NAME = { looted: 'LOOTED', promising: 'PROMISING', dangerous: 'DANGER' };
  var KIND = { home: 'Home', school: 'School', church: 'Church', shed: 'Park shed', gas: 'Gas station', barn: 'Big-box store', motel: 'Motel room',
    truck: 'Truck stop', bun: 'Burger stand', video: 'Video store', liquor: 'Liquor store', pawn: 'Pawn shop', parts: 'Auto parts', suds: 'Laundromat' };
  // short names for the paper tags (mockup 08: LINCOLN ELEM., FIRST GRACE)
  var TAG = { school: 'LINCOLN ELEM.', church: 'FIRST GRACE', shed: 'PARK SHED', gas: 'STAR FUEL', barn: 'BARGAIN BARN', motel: 'STARLITE', truck: 'CROSSROADS',
    bun: 'BIG BUN', video: 'REEL TIME', liquor: "LUCKY'S", pawn: 'GOLD MINE', parts: 'PARTSPRO', suds: 'SUDS CITY' };

  LAS.mapScreen = function (C) {
    var st = { page: 'section', sel: 0, cache: null, cacheKey: '' };
    var t = function () { return C.run().town; };
    // the places you've found in this section, in the generator's order
    function places() { var Sx = C.sec(), tt = t(); return Sx.places.filter(function (p) { return tt.seenPlaces[p.id]; }); }
    function nextMark(p) {
      var tt = t(), i = MARKS.indexOf(tt.marks[p.id] || null), n = MARKS[(i + 1) % MARKS.length];
      if (n) tt.marks[p.id] = n; else delete tt.marks[p.id];
      C.save(); return n;
    }
    function rect(p) { return { x: p.door.x, y: p.door.y, w: 1, h: 1 }; }
    // the place's building on the map, for the cyan edge: the whole building when it has one door, the room's front when not
    function outline(p) {
      var b = C.sec().buildings[p.b];
      if (b.doors.length > 1) return { x: p.door.x - 1, y: b.y, w: 3, h: b.h };
      return { x: b.x, y: b.y, w: b.w, h: b.h };
    }
    function sectionCanvas() {
      var Sx = C.sec(), key = Sx.id + ':' + C.seenCount(Sx.id);
      if (st.cacheKey !== key) { st.cache = LAM.section(Sx, function (x, y) { return C.seenTile(Sx.id, x, y); }, T); st.cacheKey = key; }
      return st.cache;
    }
    function where() {
      // where you are: on the map tile, or at the door of the place you're inside
      var tt = t(), p = C.here(); return p ? { x: p.door.x, y: p.door.y } : { x: tt.x, y: tt.y };
    }
    function info(p) {
      var Sx = C.sec(), tt = t(), n = p.spots.length, done = p.spots.filter(function (si) { return tt.spots[Sx.spots[si].id]; }).length;
      var bits = [KIND[p.kind] || 'Place'];
      bits.push(done ? done + ' of ' + n + ' spots searched' : n + ' spots, none searched');
      if (p.lock >= 0 && !tt.locks[Sx.locks[p.lock].id]) bits.push('a locked door');
      return bits.join(' · ');
    }

    // ---- page 1: This section ----
    function drawSection() {
      var g = U.g, W = U.W, H = U.H, Sx = C.sec(), tt = t(), list = places(), top = 35, cardH = 52;
      var panW = W - 8, mapX = 8, mapW = W - 16, mapH = Math.max(80, Math.min(60 * T, H - top - cardH - 16 - 10 - 34)), panH = mapH + 34;
      LA.cardboard(g, 4, top, panW, panH); LA.tape(g, 12, top - 2, 20, 5); LA.tape(g, W - 32, top - 2, 20, 5);
      U.text(Sx.name.toUpperCase(), 12, top + 7, F8, RED);
      var nt = list.length + ' of ' + Sx.places.length + ' places found'; U.text(nt, W - 12 - U.width(nt, F12), top + 5, F12, INK);
      if (st.sel >= list.length) st.sel = Math.max(0, list.length - 1);
      var pick = list[st.sel], me = where();
      // the view follows the picked place (or you), and scrolls over the 60 x 60 section
      var fx = pick ? pick.door.x : me.x, fy = pick ? pick.door.y : me.y;
      var sx = Math.max(0, Math.min(60 * T - mapW, fx * T - mapW / 2)), sy = Math.max(0, Math.min(60 * T - mapH, fy * T - mapH / 2));
      sx = Math.round(sx); sy = Math.round(sy);
      var oy = top + 18, ox = mapX, at = function (x, y) { return [ox + x * T - sx, oy + y * T - sy]; };
      g.drawImage(sectionCanvas(), sx, sy, mapW, mapH, ox, oy, mapW, mapH);
      g.save(); g.beginPath(); g.rect(ox, oy, mapW, mapH); g.clip();
      // marks on paper discs at each place's door
      list.forEach(function (p) { var m = tt.marks[p.id]; if (!m) return; var a = at(p.door.x, p.door.y); LAM.disc(g, m, a[0] + 2, a[1] - 2); });
      // your hideout: a small home mark over its door (spec 004, 1)
      var hm = C.home && C.home(); if (hm && hm.sec === tt.sec) { var hp = C.sec().places[hm.pi]; if (hp) { var ah = at(hp.door.x, hp.door.y); R(g, '#ece6d8', ah[0] - 7, ah[1] - 15, 12, 10); LA.hb.homeMark(g, ah[0] - 6, ah[1] - 14, P.markR); } } 
      // the picked place, edged in cyan
      if (pick) { var o = outline(pick), a0 = at(o.x, o.y); g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(a0[0] - 2, a0[1] - 2, o.w * T + 4, o.h * T + 4); }
      // names on taped paper tags, for everything but homes; a tag never covers another
      var tags = [];
      var putTag = function (x, y, text) { g.font = F12; var w = Math.ceil(g.measureText(text).width) + 6; if (tags.some(function (r) { return x < r[0] + r[2] && x + w > r[0] && y < r[1] + 11 && y + 11 > r[1]; })) return; tags.push([x, y, w]); LAM.tag(g, x, y, text); };
      var named = {};
      list.forEach(function (p) {
        if (p.kind === 'home' || named[p.kind]) return; named[p.kind] = 1;
        var b = Sx.buildings[p.b], a = at(b.x, b.y + b.h), x = Math.min(ox + mapW - 4 - U.width(TAG[p.kind] || '', F12) - 6, Math.max(ox + 2, a[0] + 4));
        putTag(x, a[1] + 3, TAG[p.kind] || p.name.toUpperCase());
      });
      Sx.exits.forEach(function (e) {
        if (!C.seenTile(Sx.id, e.x, e.y0)) return;
        var a = at(e.x, e.y0), lab = e.dir === 'right' ? 'HWY 9 >' : '< HOUSES', w = U.width(lab, F12) + 6;
        putTag(e.dir === 'right' ? Math.min(a[0] - w - 2, ox + mapW - w - 2) : Math.max(a[0] + 6, ox + 4), a[1] - 13, lab);
      });
      // your bike: parked by the road, or in the garage you took it from
      var bk = tt.bike;
      if (bk && bk.sec === Sx.id) {
        var bp = bk.x != null ? [bk.x, bk.y] : (function () { var q = Sx.places.filter(function (p) { return p.id === bk.place; })[0]; return q ? [q.door.x + 1, q.door.y - 1] : null; })();
        if (bp) { var ab = at(bp[0], bp[1]); LAM.bike(g, ab[0], ab[1]); }
      }
      // you are here: the red pushpin with its tag
      var am = at(me.x, me.y); LAM.pin(g, am[0] + 2, am[1]); putTag(am[0] + 8, am[1] - 3, 'YOU');
      g.restore();
      // scroll hints where the map goes on
      if (sy > 0) U.text('▲', W / 2 - 4, oy - 1, F8, INK);
      if (sy < 60 * T - mapH) U.text('▼', W / 2 - 4, oy + mapH - 7, F8, INK);
      // the key along the panel's foot
      var ky = oy + mapH + 5, kx = 12;
      [['looted', 'Looted'], ['promising', 'Promising'], ['dangerous', 'Danger']].forEach(function (k) { LAM.glyph(g, k[0], kx + 4, ky + 5); U.text(k[1], kx + 12, ky - 1, F12, INK); kx += U.width(k[1], F12) + 24; });
      // taps: a place picks it, a second tap on it changes its mark
      list.forEach(function (p, i) { var o = outline(p), a = at(o.x, o.y); if (a[1] + o.h * T < oy || a[1] > oy + mapH) return; U.hit(Math.max(ox, a[0] - 2), Math.max(oy, a[1] - 2), o.w * T + 4, o.h * T + 4, function () { if (st.sel === i) nextMark(p); else st.sel = i; }); });
      // the picked place's card
      var cy = top + panH + 6;
      LA.cardboard(g, 4, cy, W - 8, cardH);
      if (!pick) { U.text('Nothing found yet.', 12, cy + 8, F16, INK); U.text('Places show here once you\'ve seen them.', 12, cy + 24, F12, INK); return; }
      var nm = pick.name.toUpperCase(); if (U.width(nm, F8) > W - 24) U.text(pick.name, 12, cy + 3, F16, RED); else U.text(nm, 12, cy + 7, F8, RED);
      var line = info(pick); if (U.width(line, F12) > W - 24) line = line.replace(' spots searched', ' searched');
      U.text(line, 12, cy + 17, F12, INK);
      var by = cy + 31, m = tt.marks[pick.id];
      U.text('Mark', 12, by + 2, F12, INK);
      R(g, 'rgba(60,40,20,.35)', 43, by + 1, 100, 15); R(g, '#e2c48e', 42, by, 100, 15); g.strokeStyle = P.cyan; g.lineWidth = 2; g.strokeRect(41, by - 1, 102, 17);
      if (m) { LAM.glyph(g, m, 52, by + 7); U.text(MARK_NAME[m], 62, by + 4, F8, INK); } else U.text('NONE', 62, by + 4, F8, '#7a5a40');
      U.text('A: next mark', 150, by + 2, F12, INK);
      U.hit(41, by - 1, 102, 17, function () { nextMark(pick); });
    }

    // ---- page 2: the Road map ----
    function thumb(id) {
      var Sx = C.town()[id], tt = t(), known = id === 'houses' || tt.roads.strip || tt.sec === id;
      if (!known) return null;
      return LAM.section(Sx, function (x, y) { return C.seenTile(id, x, y); }, 1, { roads: true });
    }
    function drawRoad() {
      var g = U.g, W = U.W, H = U.H, tt = t(), top = 35, T0 = C.town(), cardH = Math.min(70, H - top - 16 - 120);
      var panH = H - top - 16 - cardH - 6;
      LA.cardboard(g, 4, top, W - 8, panH); LA.tape(g, 12, top - 2, 20, 5); LA.tape(g, W - 32, top - 2, 20, 5);
      U.text('THE ROAD', 12, top + 7, F8, RED);
      var hx = 12, sx = W - 12 - 64, by = top + 22 + Math.max(0, Math.round((panH - 22 - 84) / 2));
      var boxes = [['houses', hx], ['strip', sx]];
      var hy = T0.houses.highway, syy = T0.strip.highway, knowStrip = tt.roads.strip || tt.sec === 'strip';
      // the road between them: Route 9 in marker, dashed where you don't know it yet
      var y1 = by + 2 + hy, y2 = by + 2 + syy, x1 = hx + 64, x2 = sx, xm = Math.round((x1 + x2) / 2);
      // Route 9 in marker: out of the houses' east edge, a bend halfway, into the strip's west edge at its own highway
      var seg = function (ax, ay, bx2, by2) {
        if (ay === by2) { R(g, '#9a8462', ax, ay - 1, bx2 - ax, 4); R(g, INK, ax, ay - 2, bx2 - ax, 1); R(g, INK, ax, ay + 3, bx2 - ax, 1); for (var x = ax + 2; x < bx2 - 2; x += 8) R(g, '#ece6d8', x, ay, 4, 1); }
        else { var top0 = Math.min(ay, by2), h0 = Math.abs(by2 - ay); R(g, '#9a8462', ax - 1, top0 - 1, 4, h0 + 4); R(g, INK, ax - 2, top0 - 1, 1, h0 + 4); R(g, INK, ax + 3, top0 - 1, 1, h0 + 4); }
      };
      seg(x1, y1, xm + 3, y1); seg(xm, y1, xm, y2); seg(xm - 1, y2, x2, y2);
      if (!knowStrip) { R(g, 'rgba(192,154,100,.9)', xm - 4, Math.min(y1, y2) - 4, x2 - xm + 4, Math.abs(y2 - y1) + 10); }
      boxes.forEach(function (b) {
        var id = b[0], x0 = b[1], c = thumb(id);
        R(g, 'rgba(40,28,16,.35)', x0 + 3, by + 3, 64, 64); R(g, '#ece6d8', x0, by, 64, 64); R(g, '#d2ccbe', x0, by + 63, 64, 1);
        LA.tape(g, x0 + 22, by - 3, 20, 5);
        if (c) g.drawImage(c, x0 + 2, by + 2);
        else { g.font = '16px "Press Start 2P"'; U.text('?', x0 + 24, by + 24, '16px "Press Start 2P"', P.marker); }
        var label = id === 'houses' ? 'HOUSES' : c ? 'HIGHWAY STRIP' : '???';
        var lw = U.width(label, F12) + 6; LAM.tag(U.g, Math.max(8, Math.min(W - 10 - lw, x0 + 32 - lw / 2)), by + 70, label);
        if (tt.sec === id) { var p = C.here(), mx = p ? p.door.x : tt.x, my = p ? p.door.y : tt.y; LAM.pin(g, x0 + 2 + mx, by + 2 + my); }
        if (tt.bike && tt.bike.sec === id) {
          var bx = tt.bike.x, byy = tt.bike.y;
          if (bx == null) { var q = T0[id].places.filter(function (p) { return p.id === tt.bike.place; })[0]; if (q) { bx = q.door.x; byy = q.door.y; } }
          if (bx != null) LAM.bike(g, x0 + 2 + bx - 3, by + 2 + byy - 6);
        }
      });
      var rt = 'ROUTE 9', rw = U.width(rt, F12) + 6;
      LAM.tag(g, Math.round((x1 + xm) / 2 - rw / 2), y1 - 16, rt);
      // the card: the trip, each section's tally, the bike
      var cy = top + panH + 6;
      LA.cardboard(g, 4, cy, W - 8, cardH);
      var lines = [knowStrip ? 'To the strip: about 3 hours on foot, 1 by bike.' : 'Route 9 runs east out of town. You don\'t know where yet.'];
      ['houses', 'strip'].forEach(function (id) {
        if (id === 'strip' && !knowStrip) return;
        var S0 = T0[id], found = S0.places.filter(function (p) { return tt.seenPlaces[p.id]; }).length, lo = S0.places.filter(function (p) { return tt.marks[p.id] === 'looted'; }).length;
        lines.push(S0.name + ': ' + found + ' found, ' + lo + ' looted.');
      });
      lines.push(tt.bike ? 'Bike: ' + (tt.bike.x == null ? 'in its garage' : 'by the road') + (tt.bike.sec === 'strip' ? ' on the strip.' : ' in the houses.') : 'No bike yet.');
      var all = []; g.font = F12; lines.forEach(function (l) { all = all.concat(LA.wrap(g, l, W - 24)); });
      all.slice(0, Math.floor((cardH - 8) / 11)).forEach(function (l, i) { U.text(l, 12, cy + 4 + i * 11, F12, INK); });
    }

    function close() { C.closeAsk(); C.go('map'); }
    var screen = {
      enter: function (page) { st.page = page || 'section'; var list = places(), here = C.here(), me = where(); st.sel = 0;
        // start on the place you're in, or the nearest one you've found
        var best = 1e9; list.forEach(function (p, i) { var d = here && p.id === here.id ? -1 : Math.abs(p.door.x - me.x) + Math.abs(p.door.y - me.y); if (d < best) { best = d; st.sel = i; } });
      },
      draw: function () {
        R(U.g, '#101416', 0, 0, U.W, U.H);
        LAS.tabs(C, ['THIS SECTION', 'ROAD MAP'], st.page === 'section' ? 0 : 1, st.page === 'road' ? function () { st.page = 'section'; } : null, st.page === 'section' ? function () { st.page = 'road'; } : null);
        if (st.page === 'section') { drawSection(); U.help('D-pad pick   A mark   B back   L/R page'); }
        else { drawRoad(); U.help('B back   L/R page'); }
      },
      press: function (k) {
        if (k === 'b' || k === 'start') { close(); return; }
        if (st.page === 'road') { if (k === 'l') st.page = 'section'; return; }
        if (k === 'r') { st.page = 'road'; return; }
        var list = places(); if (!list.length) return;
        if (k === 'a') nextMark(list[st.sel]);
        else if (k === 'up' || k === 'down' || k === 'left' || k === 'right') st.sel = StudioNearest.step(list.map(rect), st.sel, k);
      }
    };
    return { screen: screen, st: st, places: places, nextMark: nextMark };
  };
})();
