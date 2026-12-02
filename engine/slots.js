// Studio slots: a bag drawn as rows of squares, where most things take one square and a few take two, for any game
// with a grid bag. Set Dec 2, 2026 from Life After spec 002 (8, the Bag). Knows nothing about any game or its drawing.
//
//   StudioSlots.layout(sizes, groups, cols)   where each thing sits
//     sizes:  [1, 1, 2, 1, ...]   squares each thing takes, in bag order
//     groups: [4, 6]              squares in each group (pockets, then a worn bag); each group starts a new row
//     cols:   4                   squares in a full row
//   returns { cells: [{x, y, group, item, first}], rows: [[first cell, count], ...], first: [cell of each thing] }
//     x, y: the square's column and row (rows count across all groups); item: the thing in it, or -1 when empty;
//     first: true on the first square of a thing. Things fill squares in order; a two-square thing takes the next two,
//     even across a row's end. Things that don't fit get first = -1.
//   StudioSlots.move(L, cur, dir)            the square the cursor goes to from square cur: left and right step
//     through the squares in order (wrapping), up and down go to the row above or below in the same column, or its
//     last square when that row is shorter. A two-square thing is one stop: stepping onto its second square goes on past it.
//   StudioSlots.home(L, cur)                 the first square of the thing in square cur (cur itself when empty)
(function () {
  function layout(sizes, groups, cols) {
    var cells = [], rows = [];
    groups.forEach(function (n, gi) {
      for (var i = 0; i < n; i++) {
        if (i % cols === 0) rows.push([cells.length, Math.min(cols, n - i)]);
        cells.push({ x: i % cols, y: rows.length - 1, group: gi, item: -1, first: false });
      }
    });
    var at = 0, first = [];
    sizes.forEach(function (s, k) {
      if (at + s > cells.length) { first.push(-1); return; }
      first.push(at);
      for (var j = 0; j < s; j++) { cells[at + j].item = k; cells[at + j].first = j === 0; }
      at += s;
    });
    return { cells: cells, rows: rows, first: first };
  }
  function home(L, cur) { var c = L.cells[cur]; return c && c.item >= 0 ? L.first[c.item] : cur; }
  function move(L, cur, dir) {
    var n = L.cells.length; if (!n) return 0;
    cur = home(L, cur);
    var c = L.cells[cur];
    if (dir === 'left' || dir === 'right') {
      var d = dir === 'left' ? -1 : 1, nx = cur;
      for (var k = 0; k < n; k++) { nx = (nx + d + n) % n; var h = home(L, nx); if (h !== cur) return h; }
      return cur;
    }
    var ry = c.y + (dir === 'up' ? -1 : 1);
    if (ry < 0 || ry >= L.rows.length) return cur;
    var r = L.rows[ry], col = Math.min(c.x, r[1] - 1);
    return home(L, r[0] + col);
  }
  window.StudioSlots = { layout: layout, move: move, home: home };
})();
