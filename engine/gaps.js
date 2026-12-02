// Studio gaps: finds room for a small decoration on a busy screen (a keepsake pinned between cards on a board, a
// sticker beside a menu), for every game. Set Dec 2, 2026 from Black Lantern spec 024 (the seasonal case board).
// Knows nothing about any game.
//
//   StudioGaps.place(cands, avoid, bounds)   the first candidate rect that lies inside bounds and touches none of
//                                            the avoid rects, or null when none fits
//     cands:  [{x, y, w, h}, ...]   tried in order, so put the best spots first
//     avoid:  [{x, y, w, h}, ...]   what must stay uncovered (text, buttons, other decorations)
//     bounds: {x, y, w, h}          where a decoration may sit at all (optional)
//   StudioGaps.hits(a, b)                    true when two rects overlap
//
// The answer depends only on what's passed in, so the same screen always lays out the same way.
(function () {
  function hits(a, b) { return a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h; }
  function inside(a, b) { return !b || (a.x >= b.x && a.y >= b.y && a.x + a.w <= b.x + b.w && a.y + a.h <= b.y + b.h); }
  function place(cands, avoid, bounds) {
    for (var i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (!c || !inside(c, bounds)) continue;
      var ok = true;
      for (var j = 0; j < avoid.length && ok; j++) if (avoid[j] && hits(c, avoid[j])) ok = false;
      if (ok) return c;
    }
    return null;
  }
  window.StudioGaps = { place: place, hits: hits };
})();
