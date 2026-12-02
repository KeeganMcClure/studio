// Life After: the Notebook (Start → Notebook), spec 002, 11, drawn from mockup 09 notebook v1. Two pages, flipped with
// L and R: Notes, your survivor's own lines in marker on a ruled spiral-pad sheet taped to the cardboard, each with the
// day and time, the newest in red and at the bottom, scrolling up; and Recipes, the same page as the Bag's (src/bag.js).
//   LAS.notebook(C)   {screen, st}
(function () {
  var LAS = window.LAS = window.LAS || {};
  var P = LA.P, R = LA.R, K = P.kraft, U = LAU;
  var F8 = U.F8, F16 = U.F16, F12 = U.F12;
  var PAPER = '#ece6d8', PAPERD = '#d2ccbe', RULE = '#b8c4cc', MARGIN = '#d89a8a';

  LAS.notebook = function (C) {
    var RP = LAS.recipes(C), st = { page: 'notes', off: 0, rec: { sel: 0 } };
    // a sheet torn from a spiral pad: ruled lines, a red margin, the torn holes along the top (mockup 09)
    function sheet(g, x, y, w, h, lh) {
      R(g, 'rgba(30,20,10,.45)', x + 3, y + 3, w, h); R(g, PAPER, x, y, w, h); R(g, PAPERD, x, y + h - 1, w, 1); R(g, PAPERD, x + w - 1, y, 1, h);
      for (var ly = y + 20; ly < y + h - 4; ly += lh) R(g, RULE, x + 2, ly, w - 4, 1);
      R(g, MARGIN, x + 22, y + 2, 1, h - 4);
      for (var hx = x + 10; hx < x + w - 6; hx += 14) { R(g, K[1], hx, y, 5, 3); R(g, PAPERD, hx, y + 3, 5, 1); }
    }
    function head(n) { return 'DAY ' + n.day + ' · ' + C.clockText(n.min); }
    // every note as lines on the rules: its day and time, then its words wrapped to the sheet
    function lines(maxW) {
      var notes = C.run().surv.notes, out = [];
      U.g.font = F16;
      notes.forEach(function (n, i) {
        out.push({ t: head(n), head: 1, i: i });
        LA.wrap(U.g, n.text, maxW).forEach(function (t) { out.push({ t: t, i: i }); });
      });
      return out;
    }
    function geo() { var top = 39, x = 6, w = U.W - 12, h = U.H - top - 20, lh = 14, first = top + 2 + 20 + lh; return { top: top, x: x, w: w, h: h, lh: lh, first: first, fit: Math.floor((top + h - 8 - first) / lh) + 1, maxW: w - 4 - 34 }; }
    function maxOff() { var G = geo(); return Math.max(0, lines(G.maxW).length - G.fit); }
    function drawNotes() {
      var g = U.g, W = U.W, G = geo(), INK = P.marker, RED = P.markR, notes = C.run().surv.notes;
      LA.cardboard(g, 4, G.top - 3, W - 8, G.h + 6);
      sheet(g, G.x + 2, G.top + 2, G.w - 4, G.h - 4, G.lh); LA.tape(g, W / 2 - 12, G.top - 1, 24, 6);
      U.text('WHAT I KNOW', G.x + 30, G.top + 9, F8, RED);
      var ct = notes.length + ' note' + (notes.length === 1 ? '' : 's'); U.text(ct, G.x + G.w - 10 - U.width(ct, F12), G.top + 7, F12, INK);
      var all = lines(G.maxW), newest = notes.length - 1;
      st.off = Math.max(0, Math.min(st.off, maxOff()));
      // the newest entries that fit, at the bottom; Up scrolls back to older ones
      var end = all.length - st.off, shown = all.slice(Math.max(0, end - G.fit), end), ly = G.first;
      if (!all.length) U.text('Nothing yet.', G.x + 30, ly - 13, F16, INK);
      shown.forEach(function (l) {
        if (l.head) { U.text(l.t, G.x + 30, ly - 10, F12, l.i === newest ? RED : '#5e5a54'); R(g, l.i === newest ? RED : INK, G.x + 12, ly - 5, 6, 2); }
        else U.text(l.t, G.x + 30, ly - 13, F16, INK);
        ly += G.lh;
      });
      if (end - G.fit > 0) U.text('▲', W - 20, G.top + 24, F8, INK);
      if (st.off > 0) U.text('▼', W - 20, G.top + G.h - 14, F8, INK);
      // tap the top or bottom half of the sheet to scroll
      U.hit(0, G.top, W, G.h / 2, function () { st.off = Math.min(maxOff(), st.off + 2); });
      U.hit(0, G.top + G.h / 2, W, G.h / 2, function () { st.off = Math.max(0, st.off - 2); });
    }
    function close() { C.go('map'); }
    var screen = {
      enter: function (page) { st.page = page || 'notes'; st.off = 0; },
      draw: function () {
        R(U.g, '#101416', 0, 0, U.W, U.H);
        LAS.tabs(C, ['NOTES', 'RECIPES'], st.page === 'notes' ? 0 : 1, st.page === 'recipes' ? function () { st.page = 'notes'; } : null, st.page === 'notes' ? function () { st.page = 'recipes'; } : null);
        if (st.page === 'notes') { drawNotes(); U.help('Up/Down scroll   B back   L/R page'); }
        else { RP.draw(39, st.rec); U.help('A make   B back   L/R page'); }
      },
      press: function (k) {
        if (k === 'b' || k === 'start') { close(); return; }
        if (st.page === 'notes') {
          if (k === 'r') st.page = 'recipes';
          else if (k === 'up') st.off = Math.min(maxOff(), st.off + 1);
          else if (k === 'down') st.off = Math.max(0, st.off - 1);
          return;
        }
        if (k === 'l') st.page = 'notes'; else RP.press(k, st.rec);
      }
    };
    return { screen: screen, st: st, maxOff: maxOff };
  };
})();
