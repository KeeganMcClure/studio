// Sarah's Sim: sitting on a seat, in pictures (bible, Homes and people, Sitting; Keegan, Dec 22, 2026). Where a person's picture
// goes so their butt is on the cushion, which way they face, and the parts of the seat drawn again over them: its back seen from
// behind, its near arm seen from the front. Only the drawing moves: a.x, a.y and a.z (sorting, walking, taps) stay as they were.
// Code-drawn figures (?art=code, guests) don't use the spots: they were made for the code seats.
//   SS.SEATS              each seat's spot and near arm. A new seat gets its line here (check.js fails without one)
//   SS.seatSpot(W, p)     a placed seat's line, or the plain one
//   SS.seatFace(p)        {flip, back} of someone sitting on it, in the current view
//   SS.seatPoint(...)     the drawing point moved onto the cushion
//   SS.hideLegs(...)      draws someone seen from behind without their legs: the seat hides them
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
  // a seat's back drawn again over someone seen from behind, from a line across their lower back down (sit-v1), only across the
  // one sitting (x: their middle), so it never covers someone beside them on a sofa
  SS.drawSeatBack = function (c, W, seat, cutY, x) {
    var b = bare(W, seat);
    c.save(); c.beginPath(); c.rect(Math.round(x) - 12, cutY, 24, 5000); c.clip(); c.drawImage(b.sp.cv, Math.round(b.q[0] - b.sp.ox), Math.round(b.q[1] - b.sp.oy)); c.restore();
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
