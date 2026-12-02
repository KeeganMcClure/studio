// Lays out the sets sheet: each piece on a little floor patch (with the back walls for wall pieces), drawn by the game's own
// SS.pieceSprite at one game pixel per pixel, then shown 3x with crisp pixels.
(function () {
  var I = SS.I, SETS = [
    ['SOFT NURSERY', 'Marco and Jules', ['nursery-crib', 'cloud-mobile', 'rocking-chair', 'cloud-rug'], [
      'A crib with slatted sides and arched ends, a patchwork quilt and a plush bunny.', 'Clouds, a moon and a star on a wall arm. They sway.', 'Arms above the cushion, a solid front panel and curved rockers. A blanket over the back.', 'A plush, cloud-shaped rug with a stitched edge.']],
    ['ARTIST LOFT', 'Theo', ['studio-easel', 'splatter-rug', 'gallery-rail', 'loft-daybed'], [
      'A tall studio easel with one of his plant paintings half done, plus brushes and a rag.', 'A canvas drop cloth with paint splatters and one painty footprint.', 'Three of his canvases hang on strings from a picture rail.', 'An iron daybed with ball finials, a patchwork quilt, pillows and his sketchbook.']],
    ['COZY CALM', 'Priya', ['blackout-curtains', 'calm-wingback', 'tea-cart', 'dog-bed'], [
      'Heavy floor-length panels drawn shut, with a sliver of morning light where they meet.', 'A tall wingback with rolled arms, a knit throw and an open book.', 'Two tiers on wheels, with a steaming teapot and two cups, and towels and a plant below.', "Biscuit's round bolster bed with a paw print, a chew bone and a tennis ball."]],
    ['VINTAGE FLORIST', 'Dot (already built; bench and chair redrawn)', ['potting-bench', 'flower-cart', 'wicker-chair', 'big-fern'], ['Redrawn. A work top, a low slatted shelf, and a back shelf with pots of plants, tools on hooks and a watering can.', '', 'Redrawn. A round peacock fan back, a woven skirt, and rolled arms ending in scrolls.', '']]
  ];
  function cellCanvas(id, sw, t, big) {
    var d = SS.DEF[id], cv = document.createElement('canvas'); cv.width = 120; cv.height = 110;
    var c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
    c.fillStyle = '#2a1b24'; c.fillRect(0, 0, 120, 110);
    var n = Math.max(2, Math.ceil(Math.max(d.w, d.d || 1)) + (d.kind === 'rug' ? 0 : 0)), wall = d.kind === 'wall' || d.kind === 'floor' && d.h > 26;
    var tall = d.kind === 'wall' ? 56 : 58, OX = 60, OY = 110 - (n * I.TH) - 10;
    if (d.kind === 'rug') OY = 34;
    function P(x, y, h) { var q = I.p(x, y, h); return [q[0] + OX, q[1] + OY]; }
    function poly(pts, col) { c.beginPath(); c.moveTo(pts[0][0], pts[0][1]); for (var i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]); c.closePath(); c.fillStyle = col; c.fill(); }
    function ln(a, b, col, w) { c.strokeStyle = col; c.lineWidth = w || 1; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); c.lineWidth = 1; }
    if (wall) {
      poly([P(0, 0, 0), P(0, 0, tall), P(n, 0, tall), P(n, 0, 0)], '#f3d2c4'); poly([P(0, 0, 0), P(0, 0, tall), P(0, n, tall), P(0, n, 0)], '#ecc1b2');
      ln(P(0, n, 14), P(0, 0, 14), '#fff1e2', 2); ln(P(0, 0, 14), P(n, 0, 14), '#fff1e2', 2); ln(P(0, 0, 0), P(0, 0, tall), 'rgba(160,90,80,.25)');
    }
    poly([P(0, 0), P(n, 0), P(n, n), P(0, n)], '#d39a66');
    for (var j = 1; j < n * 2; j++) ln(P(0, j / 2), P(n, j / 2), 'rgba(147,96,60,.45)');
    var e1 = P(0, n), e2 = P(n, n), e3 = P(n, 0); poly([e1, e2, [e2[0], e2[1] + 3], [e1[0], e1[1] + 3]], '#a8774a'); poly([e2, e3, [e3[0], e3[1] + 3], [e2[0], e2[1] + 3]], '#8e5a37');
    var x = (n - d.w) / 2, y = d.kind === 'wall' ? 0 : Math.max(0.1, (n - d.d) / 2 - (wall ? .35 : 0)), z = d.kind === 'wall' ? d.mount : 0;
    if (d.window) { // a window on the wall behind the curtains
      var w0 = P(x + .1, 0, 10), w1 = P(x + d.w - .1, 0, 10), w2 = P(x + d.w - .1, 0, 44), w3 = P(x + .1, 0, 44);
      poly([w0, w1, w2, w3], '#fff1e2'); var i0 = P(x + .18, 0, 13), i1 = P(x + d.w - .18, 0, 13), i2 = P(x + d.w - .18, 0, 41), i3 = P(x + .18, 0, 41); poly([i0, i1, i2, i3], '#9ec3dc');
    }
    var sp = SS.pieceSprite({ uid: 'sheet-' + id + '-' + sw + (big ? 'b' : 's'), id: id, r: 0, sw: sw, props: true }, null, t, { rot: 0, zl: 0 });
    var q = P(x, y, z); c.drawImage(sp.cv, Math.round(q[0] - sp.ox), Math.round(q[1] - sp.oy));
    return cv;
  }
  function render(t) {
    var root = document.getElementById('sets'); root.innerHTML = '';
    SETS.forEach(function (s) {
      var h = document.createElement('h2'); h.innerHTML = s[0] + '<span>' + s[1] + '</span>'; root.appendChild(h);
      var g = document.createElement('div'); g.className = 'grid'; root.appendChild(g);
      s[2].forEach(function (id, k) {
        var d = SS.DEF[id], cell = document.createElement('div'); cell.className = 'cell';
        var big = cellCanvas(id, 0, t, true); cell.appendChild(big);
        var nm = document.createElement('div'); nm.className = 'n'; nm.textContent = d.name.toUpperCase() + ' · ' + d.price; cell.appendChild(nm);
        if (s[3][k]) { var ds = document.createElement('div'); ds.className = 'd'; ds.textContent = s[3][k]; cell.appendChild(ds); }
        var row = document.createElement('div'); row.className = 'sw';
        for (var i = 1; i < Math.min(4, d.swatches.length); i++) row.appendChild(cellCanvas(id, i, t, false));
        cell.appendChild(row); g.appendChild(cell);
      });
    });
  }
  var T = +(new URLSearchParams(location.search).get('t') || 3);
  Promise.all([document.fonts.load('10px "Press Start 2P"'), document.fonts.load('15px "VT323"')]).then(function () { render(T); });
})();
