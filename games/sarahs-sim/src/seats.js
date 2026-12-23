// Sarah's Sim: sitting on a seat, in pictures (bible, Homes and people, Sitting; Keegan, Dec 22, 2026). Where a person's picture
// goes so their butt is on the cushion, which way they face, and the parts of the seat drawn again over them: its back seen from
// behind, its near arm seen from the front. Only the drawing moves: a.x, a.y and a.z (sorting, walking, taps) stay as they were.
// Code-drawn figures (?art=code, guests) don't use the spots: they were made for the code seats.
//   SS.SEATS              each seat's spot and near arm. A new seat gets its line here (check.js fails without one)
//   SS.seatSpot(W, p)     a placed seat's line, or the plain one
//   SS.seatFace(p)        {flip, back} of someone sitting on it, in the current view
//   SS.seatPoint(...)     the drawing point moved onto the cushion
//   SS.hideLegs(...)      draws someone seen from behind without their legs: the seat hides them
//   SS.CAT_SPOTS          where a cat's picture goes on each piece it naps on, and SS.catPoint(...), its drawing point there
//   SS.drawCatCover(...)  the parts of the piece in front of a cat: its near arm, or its back seen from behind
//   SS.drawSeatBack(...)  its back over someone seen from behind; SS.drawSeatArm(...) its near arm over someone seen from the front
(function () {
  var FH = SS.FH, I = SS.I, SMALL = { at: [0, 6, 2] };
  // at: [across, down, down from behind], in map pixels. across: toward the seat's back when it's positive, toward its front
  // when it's negative, whichever side it faces. arm: the near arm's outline, x and y from the floor point of the seat's far place,
  // for a seat facing left (view turn 0); mirrored for one facing right (turn 3)
  SS.SEATS = {
    'club-armchair': { at: [-2, 7, 2], arm: [0, -3, 2, -4, 6, -6, 10, -8, 13, -8, 13, 8, 0, 8] },
    'three-seat-sofa': { at: [2, 7, 2], arm: [18, 4, 21, 2, 31, -2, 34, -1, 34, 18, 18, 18] },
    'two-seat-sofa': { at: [0, 7, 2], arm: [10, 2, 13, -1, 22, -4, 25, -4, 25, 13, 10, 13] },
    'loveseat': { at: [0, 7, 2], arm: [10, 1, 14, -2, 21, -6, 25, -5, 25, 12, 10, 12] },
    'reading-chair': { at: [-4, 7, 2], arm: [1, -4, 5, -6, 11, -8, 13, -5, 6, 1, 1, 0] },
    'calm-wingback': { at: [-2, 6, 2], arm: [0, -3, 2, -5, 6, -6, 8, -9, 13, -9, 13, 7, 0, 7] },
    'round-chair': { at: [-2, 6, 2], arm: [.5, -4, 4, -6, 8, -10, 9, -13, 13, -13, 13, 6, .5, 6] },
    'rocking-chair': { at: [-2, 4, 1], arm: [1.5, -10, 10, -14, 13, -14, 13, 8, 1.5, 8] },
    'egg-chair': { at: [0, 4, 0], arm: [0, -2, 4, -4, 6, -7, 7, -10, 7, -20, 14, -20, 14, 6, 0, 6] },
    'wicker-chair': { at: [-3, 3, 0], arm: [2, -5, 4.5, -9, 5, -20, 14, -20, 14, 2, 2, 2] },
    'daybed': { at: [0, 7, 2] }, 'loft-daybed': { at: [0, 7, 2] }, 'dining-chair': { at: [0, 5, 2] }, 'desk-chair': { at: [-3, 2, 0] },
    'window-seat-cushion': { at: [1, 7, 2] }, 'kitchen-stool': { at: [2, -1, 0] }
  };
  SS.seatSpot = function (W, p) { var d = W.def(p); return SS.SEATS[p.id] || (d && SS.SEATS[d.recolorOf]) || SMALL; };   // a story's recolor sits like its base piece
  SS.seatFace = function (p) { var r = p.r || 0; return SS.vface(r === 0 || r === 1, r === 1 || r === 2); };
  SS.seatPoint = function (W, seat, p, flip, behind) {
    var at = SS.seatSpot(W, seat).at;
    return behind ? [p[0], p[1] + at[2]] : [p[0] + (flip ? at[0] : -at[0]), p[1] + at[1]];
  };
  // seen from behind their legs hang in front of the seat, so nothing under the seat is drawn: no feet poke out below or beside
  // it. A stool has no back and an open frame, so theirs show. p: the drawing point (the seat's height)
  SS.hideLegs = function (c, seat, p, draw) {
    if (/stool/.test(seat.id)) return draw();
    c.save(); c.beginPath(); c.rect(-5000, -5000, 10000, 5000 + Math.round(p[1]) + 5); c.clip();
    try { return draw(); } finally { c.restore(); }
  };
  // the seat's own sprite without its props (a throw pillow sits against the far side of its back, under them, not over them),
  // and the view it's in
  function bare(W, seat) {
    var cp = {}; for (var k in seat) cp[k] = seat[k]; cp.uid = 'cover' + seat.uid; cp.props = false;   // its own sprite in the cache
    var d = W.def(seat), vq = SS.vplace(seat.x, seat.y, seat.r || 0, d.w, d.d);
    return { sp: SS.pieceSprite(cp, W, (SS.G && SS.G.t) || 0, { rot: vq.rot }), rot: vq.rot, q: I.p(vq.x, vq.y, W.floorOf(seat) * FH), d: d };
  }
  function drawBare(c, b) {   // smoothed at zoom, so it matches the seat under it
    var hi = SS.smoothHi && SS.smoothHi(), src = (hi && hi(b.sp.cv, b.sp.key)) || b.sp.cv;
    c.drawImage(src, Math.round(b.q[0] - b.sp.ox), Math.round(b.q[1] - b.sp.oy), b.sp.cv.width, b.sp.cv.height);
  }
  // a seat's back drawn again over someone seen from behind, from a line across their lower back down (sit-v1), only across the
  // one sitting (x: their middle), so it never covers someone beside them on a sofa
  SS.drawSeatBack = function (c, W, seat, cutY, x) {
    var b = bare(W, seat);
    c.save(); c.beginPath(); c.rect(Math.round(x) - 12, cutY, 24, 5000); c.clip(); drawBare(c, b); c.restore();
  };
  // the near arm, drawn over someone seen from the front: the sprite cut to the outline, whole pixels only, once per sprite (and
  // per smoothed copy at zoom, so it matches the seat under it)
  SS.drawSeatArm = function (c, W, seat) {
    var arm = SS.seatSpot(W, seat).arm; if (!arm) return false;
    var b = bare(W, seat); if (b.rot !== 0 && b.rot !== 3) return false;
    var hi = SS.smoothHi && SS.smoothHi(), src = (hi && hi(b.sp.cv, b.sp.key)) || b.sp.cv, cuts = b.sp.arms || (b.sp.arms = []);
    var cut = cuts.filter(function (q) { return q.src === src && q.key === b.sp.key; })[0];
    if (!cut) {
      var n = Math.max(1, Math.round(b.d.w)), o = b.rot === 0 ? I.p(.5 * b.d.w / n, .62, 0) : I.p(.62, .5 * b.d.w / n, 0), pts = [];
      for (var i = 0; i < arm.length; i += 2) pts.push([b.sp.ox + o[0] + (b.rot === 0 ? arm[i] : -arm[i]), b.sp.oy + o[1] + arm[i + 1]]);
      cut = { src: src, key: b.sp.key, cv: cutOut(src, pts, src.width / b.sp.cv.width) }; cuts.push(cut); if (cuts.length > 3) cuts.shift();
    }
    c.save(); c.imageSmoothingEnabled = false; c.drawImage(cut.cv, Math.round(b.q[0] - b.sp.ox), Math.round(b.q[1] - b.sp.oy), b.sp.cv.width, b.sp.cv.height); c.restore();
    return true;
  };
  // ---------- cats lying on things (Keegan, Dec 22; mockups/cats-lying-v1) ----------
  // The cats' naps used the spots made for the code furniture, so they floated over the pictures. Each piece a cat naps on has
  // its line here (check.js fails without one): [across, down] in map pixels seen from the front (view turns 0 and 3) and from
  // behind (1 and 2). across is for turns 0 and 1, mirrored for 3 and 2. over: its back is drawn over the cat from behind
  // (true), or only its lowest rows (a number). Only the drawing moves: a.x, a.y and a.z (sorting, walking, taps) stay
  SS.CAT_SPOTS = {
    'cat-bed': [3, 8, 0, 8], 'cat-tree': [3, 14, 5, 13], 'pet-stairs': [5, 5, 6, 6], 'cat-hammock': [3, 7, 3, 7], 'dog-bed': [0, 10, 0, 10],
    'floor-cushion': [3, 4, 0, 4], 'cushion-pile': [2, 6, 0, 6], 'jam-floor-cushions': [2, 6, 0, 6], 'window-seat-cushion': [1, 8, 0, 8, 5],
    'round-chair': [3, 8, 3, 7, true], 'egg-chair': [2, 7, 2, 0, true], 'rocking-chair': [3, 7, 2, 6, true], 'glider-chair': [1, 7, 2, 6, true],
    'club-armchair': [0, 14, 3, 12, true], 'thrift-armchair': [1, 9, 3, 9, true], 'calm-wingback': [1, 11, 3, 10, true], 'reading-chair': [3, 9, 3, 6, true],
    'two-seat-sofa': [2, 13, 0, 11, true], 'loveseat': [2, 12, 0, 11, true], 'velvet-loveseat': [2, 12, 0, 11, true], 'three-seat-sofa': [3, 13, 2, 11, true],
    'daybed': [1, 9, 0, 10], 'loft-daybed': [4, 9, 0, 9], 'nook-bench': [4, 11, 0, 11, true],
    'single-bed': [3, 8, 2, 7], 'bunk-bed': [4, -9, 4, -9], 'double-bed': [0, 3, 0, 3], 'bath-mat': [1, 2, 1, 2]   // a small rug: 4 down would be off its front edge
  };
  var RUG = [1, 4, 1, 4], NO_NAP = { 'nursery-crib': 1 };   // no spot in the crib works, so cats don't nap there
  SS.catSpot = function (W, p) { var d = W.def(p); return d ? SS.CAT_SPOTS[p.id] || SS.CAT_SPOTS[d.recolorOf] || (d.kind === 'rug' ? RUG : null) : null; };
  SS.catNaps = function (d) { return !!(d && d.nap && !NO_NAP[d.id]); };
  // the piece a cat lies on, or null: only in pictures (the code furniture keeps its own spots)
  function catBed(W, a, pose) { var p = a.on && W && W.byUid[a.on]; return p && /^(curl|loaf|sit)$/.test(pose) && window.StudioArt && StudioArt.any() && SS.artPieceReady(W.def(p)) && SS.catSpot(W, p) ? p : null; }
  SS.catBed = catBed;
  SS.catPoint = function (W, a, bed, p) {
    var lying = a.pose !== 'sit', d = W.def(bed), s = SS.catSpot(W, bed), rot = SS.vplace(bed.x, bed.y, bed.r || 0, d.w, d.d).rot, back = rot === 1 || rot === 2, m = rot === 2 || rot === 3 ? -1 : 1;
    var x = m * (back ? s[2] : s[0]), y = back ? s[3] : s[1];
    if (lying && d.kind !== 'rug') y += (a.z || 0) - (d.seat || 12);   // put there by hand a little higher (cuddles.js): on the same cushion
    if (d.use === 'sofa' && d.w >= 2) {   // on an end place: 5 px in along the seat, so it doesn't hang over the arm (2 with company, so neither hides the other)
      var M = SS.Model(null, d, bed, { x: bed.x, y: bed.y, rot: bed.r || 0 }), l = M.wp(0, .5), r = M.wp(d.w, .5), u = ((a.x - l[0]) * (r[0] - l[0]) + (a.y - l[1]) * (r[1] - l[1])) / (d.w * d.w);
      var e = u < 1 / d.w - .01 ? 1 : u > 1 - 1 / d.w + .01 ? -1 : 0, q0 = SS.vp(l[0], l[1], 0), q1 = SS.vp(r[0], r[1], 0);
      var by = (a.mates || (SS.G && SS.G.agents) || []).some(function (o) { return o.who !== a.who && o.on === bed.uid; }) ? 2 : 5;
      if (e) { x += e * by * Math.sign(q1[0] - q0[0]); y += e * by / 2 * Math.sign(q1[1] - q0[1]); }
    }
    return [p[0] + x, p[1] + y];
  };
  // what stands in front of the cat, p: its drawing point
  SS.drawCatCover = function (c, W, bed, p) {
    var s = SS.catSpot(W, bed), b = bare(W, bed);
    if (b.rot === 0 || b.rot === 3) { SS.drawSeatArm(c, W, bed); return; }
    if (!s[4]) return;
    var low = b.q[1] + SS.artPieceBox(b.d, bed, b.rot, 0)[3];   // the picture's bottom row
    c.save(); c.beginPath(); c.rect(Math.round(p[0]) - 20, s[4] === true ? Math.round(p[1]) - 40 : Math.round(low) - s[4], 40, 5000); c.clip(); drawBare(c, b); c.restore();
  };
  // a picture cut to a shape a row at a time, with no soft edge (a canvas clip blends its edge pixels). k: the picture's pixels to one of the shape's
  function cutOut(src, pts, k) {
    var cv = document.createElement('canvas'); cv.width = src.width; cv.height = src.height; var x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
    for (var y = 0; y < cv.height; y++) {
      var at = (y + .5) / k, xs = [];
      pts.forEach(function (a, i) { var b = pts[(i + 1) % pts.length]; if ((a[1] <= at) !== (b[1] <= at)) xs.push(a[0] + (b[0] - a[0]) * (at - a[1]) / (b[1] - a[1])); });
      xs.sort(function (a, b) { return a - b; });
      for (var j = 0; j + 1 < xs.length; j += 2) { var x0 = Math.max(0, Math.round(xs[j] * k)), x1 = Math.min(cv.width, Math.round(xs[j + 1] * k)); if (x1 > x0) x.drawImage(src, x0, y, x1 - x0, 1, x0, y, x1 - x0, 1); }
    }
    return cv;
  }
})();
