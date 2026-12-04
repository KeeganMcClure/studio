// Sarah's Sim: Guide mockup v1 (Dec 4, 2026), for spec 011. All art drawn in code.
// Needs people-v1.js, decorate-v1.js and start-menu-v1.js loaded first (the home behind, and the menu card pieces).
// drawGuide(ctx, W, H, t, state):
//   'menu'      the Start menu with the new GUIDE row, picked.
//   'contents'  the Guide: Try this next (3 things she hasn't done yet) and every topic as a tile.
//   'page'      one topic's page (Decorating): a picture of the real screen, short numbered steps, a tip, and Try it.
//   'tip'       a first-time tip: the first time she opens the catalog, one short card points at it. Got it or More.
(function () {
  var c, M;
  var P = {
    card: 'rgba(255,246,234,.97)', edge: '#e8cdb4', ink: '#6b4250', soft: '#b38a8f',
    rose: '#e46f8b', roseHi: '#f39bb0', roseSh: '#b44f63', blush: '#fde3ea', cell: '#fbeedd',
    sage: '#7fa7a0', sageHi: '#a8cbc0', sageSh: '#5d8580', honey: '#e7b75f', honeyHi: '#f3d38a', honeySh: '#c78f3e',
    leaf: '#6aa361', leafHi: '#8fc47b', leafSh: '#437a47', wood: '#b9804f', woodSh: '#8e5a37', out: '#3b2430'
  };
  function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function txt(s, x, y, col, size, align) { c.font = (size || 8) + 'px "Press Start 2P", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, x, y); }
  function vt(s, x, y, col, size, align) { c.font = (size || 12) + 'px "VT323", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, x, y); }
  function wrap(s, maxW, size) {
    c.font = (size || 12) + 'px "VT323", monospace';
    var out = [], cur = '';
    s.split(' ').forEach(function (w) { var t2 = cur ? cur + ' ' + w : w; if (c.measureText(t2).width > maxW && cur) { out.push(cur); cur = w; } else cur = t2; });
    if (cur) out.push(cur); return out;
  }
  function heart(x, y, col) { R(x + 1, y, 2, 1, col); R(x + 4, y, 2, 1, col); R(x, y + 1, 7, 2, col); R(x + 1, y + 3, 5, 1, col); R(x + 2, y + 4, 3, 1, col); R(x + 3, y + 5, 1, 1, col); }
  function button(x, y, w, label, on) {
    R(x, y, w, 14, on ? P.rose : '#fff6ea'); R(x, y + 13, w, 1, on ? P.roseSh : P.edge); if (on) R(x, y, w, 1, P.roseHi);
    if (!on) { c.strokeStyle = P.rose; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w - 1, 13); }
    txt(label, x + w / 2, y + 4, on ? '#fff' : P.rose, 6, 'center');
  }

  // ---------- the Guide row icon: a speech bubble with a question mark ----------
  function guideIcon(x, y, k, k2) {
    R(x + 1, y, 10, 1, k); R(x, y + 1, 12, 7, k); R(x + 1, y + 8, 10, 1, k); R(x + 2, y + 9, 3, 1, k); R(x + 2, y + 10, 1, 1, k);
    R(x + 4, y + 2, 4, 1, k2); R(x + 7, y + 3, 1, 1, k2); R(x + 6, y + 4, 1, 1, k2); R(x + 5, y + 5, 1, 1, k2); R(x + 5, y + 7, 1, 1, k2); R(x + 4, y + 3, 1, 1, k2);
  }

  // ---------- 12 x 12 topic icons, drawn in two inks ----------
  var TOPIC_ICONS = {
    around: function (x, y, k, k2) { R(x + 4, y, 4, 12, k); R(x, y + 4, 12, 4, k); R(x + 5, y + 1, 2, 1, k2); R(x + 5, y + 10, 2, 1, k2); R(x + 1, y + 5, 1, 2, k2); R(x + 10, y + 5, 1, 2, k2); },
    decor: function (x, y, k, k2) { R(x + 1, y + 3, 3, 6, k); R(x + 8, y + 3, 3, 6, k); R(x + 2, y + 2, 8, 4, k); R(x + 3, y + 6, 6, 2, k2); R(x + 1, y + 8, 10, 2, k); R(x + 2, y + 10, 1, 2, k); R(x + 9, y + 10, 1, 2, k); R(x + 1, y + 2, 2, 1, k2); },
    style: function (x, y, k, k2) { R(x + 3, y + 1, 6, 1, k); R(x, y + 2, 12, 3, k); R(x + 2, y + 5, 8, 6, k); R(x + 4, y + 1, 4, 2, k2); R(x + 5, y + 6, 2, 2, k2); R(x, y + 5, 2, 1, k); R(x + 10, y + 5, 2, 1, k); },
    people: function (x, y, k, k2) { R(x + 3, y + 1, 5, 5, k); R(x + 1, y + 7, 9, 5, k); R(x + 4, y + 3, 1, 1, k2); R(x + 6, y + 3, 1, 1, k2); R(x + 9, y, 1, 3, k2); R(x + 8, y + 1, 3, 1, k2); },
    build: function (x, y, k, k2) { for (var r = 0; r < 4; r++) { R(x, y + 1 + r * 3, 12, 2, k); R(x + (r % 2 ? 2 : 5), y + 1 + r * 3, 1, 2, k2); R(x + (r % 2 ? 8 : 11), y + 1 + r * 3, 1, 2, k2); } },
    yard: function (x, y, k, k2) { R(x + 5, y + 3, 2, 6, k); R(x + 1, y + 2, 4, 3, k); R(x + 7, y + 1, 4, 3, k); R(x + 2, y + 3, 2, 1, k2); R(x + 8, y + 2, 2, 1, k2); R(x + 1, y + 9, 10, 3, k); R(x + 2, y + 10, 8, 1, k2); },
    life: function (x, y, k, k2) { R(x + 3, y + 1, 6, 10, k); R(x + 1, y + 3, 10, 6, k); R(x + 2, y + 2, 8, 8, k); R(x + 3, y + 3, 6, 6, k2); R(x + 5, y + 4, 2, 3, k); R(x + 6, y + 6, 2, 1, k); },
    gigs: function (x, y, k, k2) { R(x + 3, y + 1, 6, 10, k); R(x + 1, y + 3, 10, 6, k); R(x + 2, y + 2, 8, 8, k); R(x + 5, y + 3, 2, 6, k2); R(x + 4, y + 4, 4, 1, k2); R(x + 4, y + 7, 4, 1, k2); },
    cats: function (x, y, k, k2) { R(x + 1, y + 1, 2, 3, k); R(x + 9, y + 1, 2, 3, k); R(x + 1, y + 3, 10, 7, k); R(x + 2, y + 10, 8, 1, k); R(x + 3, y + 5, 2, 2, k2); R(x + 7, y + 5, 2, 2, k2); R(x + 5, y + 8, 2, 1, k2); },
    cook: function (x, y, k, k2) { R(x + 4, y, 1, 3, k2); R(x + 7, y + 1, 1, 2, k2); R(x + 1, y + 4, 10, 1, k); R(x + 2, y + 5, 8, 6, k); R(x, y + 6, 2, 1, k); R(x + 10, y + 6, 2, 1, k); R(x + 3, y + 7, 6, 1, k2); },
    street: function (x, y, k, k2) { R(x, y + 3, 5, 9, k); R(x + 6, y + 1, 6, 11, k); R(x + 1, y + 5, 1, 1, k2); R(x + 3, y + 5, 1, 1, k2); R(x + 7, y + 3, 1, 2, k2); R(x + 10, y + 3, 1, 2, k2); R(x + 8, y + 8, 2, 4, k2); R(x + 2, y + 9, 1, 3, k2); },
    book: function (x, y, k, k2) { R(x + 1, y + 1, 10, 10, k); R(x + 3, y + 2, 7, 8, k2); R(x + 2, y + 1, 1, 10, k2); R(x + 5, y + 4, 1, 1, k); R(x + 7, y + 4, 1, 1, k); R(x + 5, y + 5, 3, 1, k); R(x + 6, y + 6, 1, 1, k); },
    holiday: function (x, y, k, k2) { R(x + 1, y + 4, 10, 8, k); R(x, y + 3, 12, 2, k); R(x + 5, y + 3, 2, 9, k2); R(x + 3, y, 2, 3, k); R(x + 7, y, 2, 3, k); R(x + 5, y + 2, 2, 1, k); },
    fav: function (x, y, k, k2) { R(x + 1, y + 1, 3, 1, k); R(x + 6, y + 1, 3, 1, k); R(x, y + 2, 10, 3, k); R(x + 1, y + 5, 8, 1, k); R(x + 2, y + 6, 6, 1, k); R(x + 3, y + 7, 4, 1, k); R(x + 4, y + 8, 2, 1, k); R(x + 1, y + 2, 1, 1, k2); R(x + 7, y + 8, 5, 4, k); R(x + 8, y + 9, 3, 2, k2); },
    chall: function (x, y, k, k2) { R(x + 5, y, 2, 2, k); R(x + 4, y + 2, 4, 2, k); R(x, y + 4, 12, 2, k); R(x + 2, y + 6, 8, 2, k); R(x + 2, y + 8, 3, 2, k); R(x + 7, y + 8, 3, 2, k); R(x + 1, y + 10, 2, 2, k); R(x + 9, y + 10, 2, 2, k); R(x + 5, y + 4, 2, 2, k2); },
    backup: function (x, y, k, k2) { R(x + 1, y + 6, 10, 5, k); R(x + 2, y + 7, 8, 1, k2); R(x + 5, y, 2, 5, k); R(x + 3, y + 3, 6, 1, k); R(x + 4, y + 4, 4, 1, k); }
  };
  var TOPICS = [
    ['GETTING AROUND', 'around'], ['DECORATING', 'decor'], ['OUTFITS', 'style'], ['NEW PEOPLE', 'people'],
    ['BUILDING', 'build'], ['YARD & GARDEN', 'yard'], ['LIFE MODE', 'life'], ['GIGS & CHORES', 'gigs'],
    ['THE CATS', 'cats'], ['COOKING', 'cook'], ['THE STREET', 'street'], ['MEMORY BOOK', 'book'],
    ['HOLIDAYS', 'holiday'], ['FAVES & PHOTOS', 'fav'], ['CHALLENGES', 'chall'], ['BACKUPS', 'backup']
  ];

  // ---------- the Start menu with GUIDE added after MEMORY BOOK ----------
  function menuCard(W, H, t) {
    var rows = [['BACK TO HOME', 'home'], ['PEOPLE', 'people', 1], ['HOMES', 'homes', 1], ['FAVORITES', 'fav', 1], ['CAMERA', 'camera'],
      ['MEMORY BOOK', 'book', 1], ['GUIDE', 'guide', 1], ['BIGGER TEXT', 'bigtext'], ['MAKE A BACKUP', 'backup'], ['TITLE', 'title']];
    var rh = 17, w = 184, h = 22 + rows.length * rh + 18, x = (W - w) / 2, y = Math.max(26, Math.round((H - h) / 2) - 10), pick = 6;
    M.frame(x, y, w, h); M.header(x, y, w, 'MENU', 'SANDBOX');
    rows.forEach(function (r, i) {
      var ry = y + 23 + i * rh, on = i === pick;
      if (on) { R(x + 5, ry, w - 10, rh - 2, P.rose); R(x + 5, ry, w - 10, 1, P.roseHi); R(x + 5, ry + rh - 3, w - 10, 1, P.roseSh); }
      var k = on ? '#fff' : P.ink, k2 = on ? P.roseSh : P.cell;
      if (r[1] === 'guide') guideIcon(x + 10, ry + 2, k, k2);
      else if (r[1] === 'bigtext') { txt('A', x + 10, ry + 5, k, 5); txt('A', x + 15, ry + 2, k, 8); }
      else M.icons[r[1]](x + 10, ry + 2, k, k2);
      txt(r[0], x + 28, ry + 4, k, 7);
      if (r[2]) M.chev(x + w - 14, ry + 4, on ? '#fff' : P.soft);
      if (r[1] === 'bigtext') { R(x + w - 40, ry + 3, 26, 10, P.edge); txt('OFF', x + w - 27, ry + 6, P.ink, 4, 'center'); }
    });
    var fy = y + 23 + rows.length * rh + 3;
    M.check(x + 10, fy + 3, P.sage); txt('SAVED JUST NOW', x + 24, fy + 3, P.soft, 6);
  }

  // ---------- the Guide's contents ----------
  function checkBox(x, y, done) {
    R(x, y, 9, 9, P.out); R(x + 1, y + 1, 7, 7, done ? '#8fd08c' : '#fff');
    if (done) M.check(x + 1, y + 3, P.leafSh);
  }
  function contents(W, H, t) {
    var x = 6, w = W - 12, y = 6, tilesRows = Math.ceil(TOPICS.length / 2), th = 19,
      h = Math.min(H - 12, 24 + 12 + 3 * 18 + 8 + 12 + tilesRows * (th + 2) + 22);
    M.frame(x, y, w, h); M.header(x, y, w, 'GUIDE', 'HOW IT ALL WORKS');
    // Try this next: three things she hasn't done yet, picked for the mode she's in
    var ty = y + 24;
    R(x + 8, ty + 1, 5, 5, P.honey); R(x + 9, ty, 3, 1, P.honey); R(x + 9, ty + 6, 3, 1, P.honey); R(x + 10, ty + 2, 1, 1, '#fff');
    txt('TRY THIS NEXT', x + 17, ty, P.roseSh, 6);
    var tries = [['Design an outfit in Style'], ['Build on an empty lot'], ['Save a room as a favorite']];
    tries.forEach(function (r, i) {
      var ry = ty + 11 + i * 18, on = i === 0;
      R(x + 6, ry, w - 12, 16, on ? P.blush : P.cell); R(x + 6, ry + 15, w - 12, 1, P.edge);
      if (on) R(x + 6, ry, 2, 15, P.rose);
      checkBox(x + 11, ry + 3, false);
      vt(r[0], x + 25, ry + 2, P.ink, 12);
      M.chev(x + w - 15, ry + 4, on ? P.rose : P.soft);
    });
    // every topic, two across
    var gy = ty + 11 + 3 * 18 + 6;
    R(x + 6, gy - 2, w - 12, 1, P.edge);
    txt('ALL TOPICS', x + 8, gy + 3, P.soft, 6);
    var tw = (w - 16) / 2;
    TOPICS.forEach(function (tp, i) {
      var col = i % 2, row = Math.floor(i / 2), tx = x + 6 + col * (tw + 4), tyy = gy + 13 + row * (th + 2);
      if (tyy + th > y + h - 20) return;
      R(tx, tyy, tw, th, P.cell); R(tx, tyy + th - 1, tw, 1, P.edge);
      R(tx + 3, tyy + 3, 14, 13, i % 3 === 0 ? '#f9dfe5' : i % 3 === 1 ? '#e3efe9' : '#fbecc9');
      TOPIC_ICONS[tp[1]](tx + 4, tyy + 3, i % 3 === 0 ? P.roseSh : i % 3 === 1 ? P.sageSh : P.honeySh, '#fff');
      txt(tp[0], tx + 21, tyy + 7, P.ink, 5);
    });
    M.backHint(x + 8, y + h - 16);
    // the tips switch: off stops first-time tips; on again shows each one once more
    txt('TIPS', x + w - 46, y + h - 13, P.ink, 6, 'right');
    R(x + w - 40, y + h - 15, 30, 11, P.rose); R(x + w - 40, y + h - 15, 30, 1, P.roseHi); R(x + w - 40, y + h - 5, 30, 1, P.roseSh);
    txt('ON', x + w - 25, y + h - 12, '#fff', 5, 'center');
  }

  // ---------- one page: Decorating ----------
  var SNAP;
  function snapshot(W, H, t) { // the real catalog screen, drawn once off screen and cropped into the page's picture
    var oc = document.createElement('canvas'); oc.width = W; oc.height = H;
    window.drawDecorate(oc.getContext('2d'), W, H, t, 'catalog');
    return oc;
  }
  function page(W, H, t) {
    var x = 6, w = W - 12, y = 6, h = H - 12;
    M.frame(x, y, w, h); M.header(x, y, w, 'DECORATING', '2 OF 16');
    // the picture: the room as it really looks, with the lamp being dragged onto the table
    var steps = [
      'Tap the catalog in the tray, then pick a tab.',
      'Drag a card into the room. Green means it fits there.',
      'Tap a placed piece to turn, move or put it away.',
      'Pick a swatch, or Paint to color each part.'
    ], tipText = 'Press and hold a piece to grab it. Undo brings anything back.';
    var used = 0; steps.forEach(function (s) { used += Math.max(15, wrap(s, w - 40, 12).length * 10 + 5); });
    used += 10 + wrap(tipText, w - 40, 12).length * 10 + 8;
    var px = x + 8, py = y + 25, pw = w - 16, ph = Math.max(72, Math.min(150, h - 25 - used - 34));
    R(px - 2, py - 2, pw + 4, ph + 4, P.out); R(px - 1, py - 1, pw + 2, ph + 2, '#fff1e2');
    SNAP = snapshot(W, H, t);
    c.drawImage(SNAP, 14, Math.max(40, 138 - ph / 2), pw, ph, px, py, pw, ph);
    R(px, py + ph - 12, 70, 12, 'rgba(255,246,234,.92)'); txt('DRAG TO PLACE', px + 4, py + ph - 9, P.ink, 5);
    // the steps, numbered, in plain words
    var sy = py + ph + 8;
    steps.forEach(function (s, i) {
      var lines = wrap(s, w - 40, 12);
      R(x + 10, sy + 1, 11, 11, P.rose); R(x + 10, sy + 1, 11, 1, P.roseHi); R(x + 10, sy + 11, 11, 1, P.roseSh);
      txt(String(i + 1), x + 13, sy + 3, '#fff', 6);
      lines.forEach(function (l, j) { vt(l, x + 27, sy + j * 10, P.ink, 12); });
      sy += Math.max(15, lines.length * 10 + 5);
    });
    // a tip in its own box
    var tipLines = wrap(tipText, w - 40, 12), tb = 8 + tipLines.length * 10;
    R(x + 8, sy + 2, w - 16, tb, P.blush); R(x + 8, sy + 2 + tb - 1, w - 16, 1, '#f2c3cf');
    heart(x + 13, sy + 7, P.rose);
    tipLines.forEach(function (l, j) { vt(l, x + 25, sy + 5 + j * 10, P.ink, 12); });
    // page turning and Try it
    var by = y + h - 19;
    M.backHint(x + 8, by + 3);
    R(x + 74, by + 1, 16, 14, P.cell); R(x + 74, by + 14, 16, 1, P.edge); R(x + 80, by + 4, 1, 7, P.ink); R(x + 79, by + 5, 1, 5, P.ink); R(x + 78, by + 6, 1, 3, P.ink); R(x + 77, by + 7, 1, 1, P.ink);
    R(x + 94, by + 1, 16, 14, P.cell); R(x + 94, by + 14, 16, 1, P.edge); M.chev(x + 100, by + 4, P.ink);
    for (var d = 0; d < 16; d++) R(x + 116 + d * 3, by + 7, 2, 2, d === 1 ? P.rose : P.edge);
    button(x + w - 58, by + 1, 50, 'TRY IT', true);
  }

  // ---------- a first-time tip, over the catalog ----------
  function tip(W, H, t) {
    var ty = H - 110;   // the catalog tray's top (decorate-v1)
    // a soft ring pulses round the first card it means
    var pulse = (Math.sin(t / 1.5) + 1) / 2, cx = 5, cy = ty + 51;
    c.strokeStyle = 'rgba(255,255,255,' + (.6 + pulse * .4) + ')'; c.lineWidth = 2; c.strokeRect(cx - 2, cy - 2, 59, 31);
    c.strokeStyle = 'rgba(228,111,139,' + (.5 + pulse * .5) + ')'; c.lineWidth = 1; c.strokeRect(cx - 4.5, cy - 4.5, 64, 36); c.lineWidth = 1;
    // the card
    var w = 224, lines = wrap('Drag a card into the room to place it. Tap it after to turn it or change its colors.', w - 18, 12);
    var h = 22 + lines.length * 10 + 22, x = 8, y = ty - h - 12;
    M.frame(x, y, w, h);
    heart(x + 8, y + 7, P.rose); txt('TIP', x + 19, y + 7, P.ink, 7); txt('THE CATALOG', x + w - 8, y + 8, P.soft, 5, 'right');
    lines.forEach(function (l, j) { vt(l, x + 9, y + 18 + j * 10, P.ink, 12); });
    button(x + w - 126, y + h - 19, 72, 'IN THE GUIDE', false);
    button(x + w - 50, y + h - 19, 42, 'GOT IT', true);
    // its pointer, down to the card
    var tx = 32;
    for (var i = 0; i < 7; i++) R(tx - 6 + i, y + h + i, 13 - i * 2, 1, i === 0 ? P.rose : 'rgba(255,246,234,.97)');
    R(tx - 7, y + h, 1, 1, P.rose); R(tx + 7, y + h, 1, 1, P.rose);
    for (var j = 1; j < 7; j++) { R(tx - 7 + j, y + h + j, 1, 1, P.rose); R(tx + 7 - j, y + h + j, 1, 1, P.rose); }
  }

  window.drawGuide = function (ctx, W, H, t, st) {
    c = ctx; t = t || 0; st = st || 'contents'; M = window.SS_MENU;
    window.drawDecorate(ctx, W, H, t, st === 'tip' ? 'home' : 'home');
    c = ctx; M.use(ctx); c.imageSmoothingEnabled = false;
    if (st === 'tip') { tip(W, H, t); return; }
    R(0, 0, W, H, 'rgba(34,18,28,.62)');   // the home dims and holds still behind
    if (st === 'menu') menuCard(W, H, t);
    else if (st === 'page') page(W, H, t);
    else contents(W, H, t);
  };
})();
