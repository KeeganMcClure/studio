// Sarah's Sim drawing kit: the palette (bible, Art, Palette), text, the menu surface (bible, Art: the cream card with a
// rose border and a stitched inner line, as in mockups/start-menu-v1) and the small icons every screen shares.
// Ported from the approved mockups' drawing code (look-iso-v1, decorate-v1, start-menu-v1, cooking-v1).
var SS = window.SS = window.SS || {};
(function () {
  var P = SS.P = {
    bg1: '#3a2633', bg2: '#22171f',
    wall: ['#f3d2c4', '#ecc1b2', '#dcab9c'], trim: '#fff1e2',
    floor: ['#d39a66', '#c88d5a', '#bb8150', '#a96e45'], plank: '#93603c',
    rose: '#e46f8b', roseHi: '#f39bb0', roseSh: '#b44f63',
    sage: ['#9cc1b6', '#7fa7a0', '#5d8580'], honey: ['#f3d38a', '#e7b75f', '#c78f3e'],
    leaf: '#6aa361', leafHi: '#8fc47b', leafSh: '#437a47', glow: '#ffd56b',
    tray: '#fff6ea', trayEdge: '#e8cdb4', ink: '#6b4250', soft: '#b38a8f', cell: '#fbeedd', blush: '#fde3ea',
    card: 'rgba(255,246,234,.97)', dark: '#3b2430', INK: 'rgba(59,36,48,.85)', gold: '#ffd56b', goldSh: '#c78f3e'
  };
  // the 24-color cozy palette for paint mode (bible, Decorating, Colors; mockups/decorate-v1 paint tray)
  SS.PAINT = ['#f39bb0', '#e46f8b', '#b44f63', '#e99a70', '#c96f45', '#f3d38a', '#e7b75f', '#c78f3e', '#b5d4ca', '#7fa7a0', '#5d8580', '#8fc47b',
    '#6aa361', '#a9c9e8', '#7d93c4', '#4f6a9e', '#c8a6d8', '#9a7bb4', '#f6ead0', '#e6d3b0', '#8e5a37', '#55311d', '#fff1e2', '#2f2228'];
  SS.PATTERNS = ['plain', 'stripes', 'plaid', 'floral', 'leopard', 'dots'];   // bible, Outfits (the same set as clothes)

  var c;
  SS.use = function (ctx) { c = ctx; return SS; };
  var R = SS.R = function (x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  // Bigger text (spec 001, part G): every word about a third bigger. Labels grow but keep close to their old width, so the
  // approved layouts still hold; body text in VT323 grows fully, and the cards that wrap it make room (SS.lh)
  // fit: in Bigger text, keep a label to its usual width (taller letters only), for boxes sized to the words (the top bar)
  // fit as a number: never wider than that many pixels, at either size (squeezed a little rather than run past a card's edge;
  // post-switch sweep F 90, Dec 9)
  var txt = SS.txt = function (s, x, y, col, size, align, fit) {
    size = size || 8; var mw = typeof fit === 'number' ? fit : null;
    if (SS.BIG) { c.font = size + 'px "Press Start 2P", monospace'; var w0 = c.measureText(s).width, big = Math.round(size * 1.33); c.font = big + 'px "Press Start 2P", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; var m0 = fit ? w0 + 1 : w0 * 1.12 + 1; c.fillText(s, Math.round(x), Math.round(y - (big - size) / 2), mw ? Math.min(mw, m0) : m0); return; }
    c.font = size + 'px "Press Start 2P", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; if (mw && c.measureText(s).width > mw) c.fillText(s, Math.round(x), Math.round(y), mw); else c.fillText(s, Math.round(x), Math.round(y));
  };
  SS.lh = function (n) { return SS.BIG ? Math.round(n * 1.33) : n; };
  SS.tw = function (s, size) { c.font = (size || 8) + 'px "Press Start 2P", monospace'; return Math.ceil(c.measureText(s).width); };
  // body text in VT323, for anything read for meaning (studio-bible/ui.md, Readable text)
  var vt = SS.vt = function (s, x, y, col, size, align) { c.font = Math.round((size || 12) * (SS.BIG ? 1.33 : 1)) + 'px "VT323", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, Math.round(x), Math.round(y)); };
  SS.vtw = function (s, size) { c.font = Math.round((size || 12) * (SS.BIG ? 1.33 : 1)) + 'px "VT323", monospace'; return Math.ceil(c.measureText(s).width); };
  // body text kept inside maxw, for lines that fit at the usual size but run past their card in Bigger text: a size smaller
  // at a time (never under 8), then squeezed only if it still doesn't fit (post-switch sweep F 90, Dec 9). Where it fits, it
  // draws exactly as SS.vt
  SS.vtFit = function (s, x, y, col, size, maxw, align) {
    size = size || 12; var sz = size; while (sz > 8 && SS.vtw(s, sz) > maxw) sz--;
    var y2 = y + Math.round((size - sz) * (SS.BIG ? 1.33 : 1) / 2);
    if (SS.vtw(s, sz) <= maxw) { vt(s, x, y2, col, sz, align); return; }
    c.font = Math.round(sz * (SS.BIG ? 1.33 : 1)) + 'px "VT323", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, Math.round(x), Math.round(y2), maxw);
  };
  // a row of chips (a gig's likes): each as wide as its words, shrunk evenly when the row would run past maxw
  SS.chipWidths = function (labels, size, pad, gap, maxw) {
    var ws = labels.map(function (l) { return SS.vtw(l, size) + pad; }), sum = ws.reduce(function (a, b) { return a + b; }, 0) + gap * (labels.length - 1);
    if (sum <= maxw) return ws;
    var k = (maxw - gap * (labels.length - 1)) / (sum - gap * (labels.length - 1)); return ws.map(function (w) { return Math.floor(w * k); });
  };
  var heart = SS.heart = function (x, y, col, s) { s = s || 1; [[1, 0, 2], [4, 0, 2], [0, 1, 7], [0, 2, 7], [1, 3, 5], [2, 4, 3], [3, 5, 1]].forEach(function (r) { R(x + r[0] * s, y + r[1] * s, r[2] * s, s, col); }); };
  SS.rnd = function (i) { var x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  // the menu card (bible, Art, Menu surface)
  SS.frame = function (x, y, w, h) {
    R(x + 2, y + 3, w, h, 'rgba(34,18,28,.35)');
    R(x, y, w, h, P.card); R(x, y + h - 1, w, 1, P.trayEdge);
    c.strokeStyle = P.rose; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    c.strokeStyle = 'rgba(228,111,139,.35)'; c.setLineDash([2, 2]); c.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5); c.setLineDash([]);
  };
  SS.header = function (x, y, w, title, sub) {
    heart(x + 8, y + 7, P.rose); txt(title, x + 19, y + 7, P.ink, 8);
    if (sub) txt(sub, x + w - 8, y + 8, P.soft, 6, 'right');
    R(x + 6, y + 19, w - 12, 1, P.trayEdge);
  };
  // a plain card with a single border (the action bubble, the meters, toasts)
  SS.card = function (x, y, w, h, edge) { R(x + 2, y + 3, w, h, 'rgba(34,23,31,.35)'); R(x, y, w, h, P.tray); R(x, y + h - 1, w, 1, P.trayEdge); c.strokeStyle = edge || P.rose; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w - 1, h - 1); };
  // a button: on = rose with white text (the picked row)
  SS.btn = function (x, y, w, s, on, h, size) {
    h = h || 14;
    R(x, y, w, h, on ? P.rose : P.cell); R(x, y + h - 1, w, 1, on ? P.roseSh : P.trayEdge); if (on) R(x, y, w, 1, P.roseHi);
    txt(s, x + w / 2, y + Math.round((h - (size || 6)) / 2), on ? '#fff' : P.ink, size || 6, 'center', w - 4);   // never past the chip, at either size (Dec 10 Job 2)
  };
  SS.chev = function (x, y, col) { R(x, y, 1, 7, col); R(x + 1, y + 1, 1, 5, col); R(x + 2, y + 2, 1, 3, col); R(x + 3, y + 3, 1, 1, col); };
  SS.check = function (x, y, col) { R(x, y + 3, 2, 2, col); R(x + 2, y + 5, 2, 2, col); R(x + 4, y + 3, 2, 2, col); R(x + 6, y + 1, 2, 2, col); R(x + 8, y - 1, 2, 2, col); };
  SS.cross = function (x, y, col) { for (var i = 0; i < 7; i++) { R(x + i, y + i, 2, 1, col); R(x + 6 - i, y + i, 2, 1, col); } };
  // the back chip: a tap target (no B button since spec 014, so a back arrow on it instead of the B)
  SS.backArrow = function (x, y, col) { for (var k = 0; k < 4; k++) { R(x + 7 - k, y + 2 + k, 2, 1, col); R(x + 7 - k, y + 9 - k, 2, 1, col); } };
  // the BACK chip (spec 014, part C2): a full screen with no other tap way back gets one at the top left, in the tray card
  // colors. uiHit (game.js) grows a small tap area to a thumb's size, as for every button
  SS.backChip = function (G, x, y, fn) {
    var w = 42, h = 15; R(x, y, w, h, '#fff6ea'); R(x, y + h - 1, w, 1, '#e8cdb4'); R(x, y, 1, h, '#e8cdb4'); R(x + w - 1, y, 1, h, '#e8cdb4'); R(x, y, w, 1, '#e8cdb4');
    SS.backArrow(x + 3, y + 1, '#6b4250'); txt('BACK', x + 15, y + 5, '#6b4250', 6);
    return SS.hit(G, x, y, w, h, fn, { back: true });
  };
  SS.backHint = function (x, y, label) { R(x, y, 12, 12, P.sage[1]); R(x, y + 11, 12, 1, P.sage[2]); SS.backArrow(x, y, '#fff'); txt(label || 'BACK', x + 16, y + 3, P.soft, 6); };
  SS.addButton = function (x, y, w, label) {
    c.strokeStyle = P.rose; c.setLineDash([3, 2]); c.strokeRect(x + .5, y + .5, w - 1, 17); c.setLineDash([]);
    R(x + 8, y + 8, 7, 2, P.rose); R(x + 10, y + 6, 2, 6, P.rose); txt(label, x + 22, y + 6, P.rose, 7);
  };
  SS.finger = function (px, py) { c.fillStyle = 'rgba(255,255,255,.45)'; c.beginPath(); c.arc(px, py, 7, 0, 7); c.fill(); c.strokeStyle = 'rgba(255,255,255,.95)'; c.stroke(); };
  // a small chip over a piece: a symbol (↻ ✥ ✕) or a short word
  SS.chip = function (x, y, s, w, on) {
    w = w || 14;
    R(x, y, w, 13, on ? P.rose : '#fff6ea'); R(x, y + 12, w, 1, on ? P.roseSh : P.trayEdge); c.strokeStyle = P.rose; c.strokeRect(x + .5, y + .5, w - 1, 12);
    var ink = on ? '#fff' : P.ink;
    if (s === 'turn') { c.strokeStyle = ink; c.beginPath(); c.arc(x + w / 2, y + 7, 3.5, -2.6, 2.2); c.stroke(); R(x + w / 2 - 5, y + 2, 3, 1, ink); R(x + w / 2 - 3, y + 2, 1, 3, ink); }
    else if (s === 'move') { R(x + w / 2 - .5, y + 2, 1, 9, ink); R(x + w / 2 - 4.5, y + 6, 9, 1, ink); R(x + w / 2 - 1.5, y + 3, 3, 1, ink); R(x + w / 2 - 1.5, y + 9, 3, 1, ink); R(x + w / 2 - 3.5, y + 5, 1, 3, ink); R(x + w / 2 + 2.5, y + 5, 1, 3, ink); }
    else if (s === 'away') SS.cross(x + w / 2 - 4, y + 3, ink);
    else txt(s, x + w / 2, y + 4, ink, 5, 'center', w - 2);
  };
  // 12 x 12 row icons for the Start menu (mockups/start-menu-v1)
  function heartTiny(x, y, col) { R(x, y, 1, 1, col); R(x + 2, y, 1, 1, col); R(x, y + 1, 3, 1, col); R(x + 1, y + 2, 1, 1, col); }
  SS.ICONS = {
    home: function (x, y, k, k2) { R(x + 5, y, 2, 1, k); R(x + 3, y + 1, 6, 1, k); R(x + 1, y + 2, 10, 2, k); R(x + 2, y + 4, 8, 7, k); R(x + 5, y + 7, 2, 4, k2); R(x + 3, y + 5, 2, 2, k2); R(x + 8, y + 1, 2, 2, k); },
    people: function (x, y, k, k2) { R(x + 2, y + 1, 4, 4, k); R(x + 1, y + 6, 6, 5, k); R(x + 7, y + 2, 4, 4, k2); R(x + 7, y + 7, 5, 4, k2); },
    homes: function (x, y, k, k2) { R(x + 2, y + 2, 4, 1, k); R(x + 1, y + 3, 6, 1, k); R(x + 1, y + 4, 6, 7, k); R(x + 3, y + 8, 2, 3, k2); R(x + 8, y + 4, 3, 1, k2); R(x + 7, y + 5, 5, 6, k2); R(x + 9, y + 8, 1, 3, k); },
    fav: function (x, y, k) { R(x + 2, y + 2, 3, 1, k); R(x + 7, y + 2, 3, 1, k); R(x + 1, y + 3, 10, 3, k); R(x + 2, y + 6, 8, 1, k); R(x + 3, y + 7, 6, 1, k); R(x + 4, y + 8, 4, 1, k); R(x + 5, y + 9, 2, 1, k); },
    camera: function (x, y, k, k2) { R(x + 4, y + 2, 4, 1, k); R(x, y + 3, 12, 8, k); R(x + 4, y + 5, 4, 4, k2); R(x + 5, y + 6, 2, 2, k); R(x + 9, y + 4, 2, 1, k2); },
    book: function (x, y, k, k2) { R(x + 1, y + 1, 10, 10, k); R(x + 3, y + 2, 7, 8, k2); R(x + 2, y + 1, 1, 10, k2); heartTiny(x + 5, y + 4, k); },
    backup: function (x, y, k, k2) { R(x + 1, y + 6, 10, 5, k); R(x + 2, y + 7, 8, 1, k2); R(x + 5, y, 2, 5, k); R(x + 3, y + 3, 6, 1, k); R(x + 4, y + 4, 4, 1, k); },
    title: function (x, y, k, k2) { R(x + 5, y, 2, 12, k); R(x + 2, y + 3, 8, 1, k); R(x + 3, y + 2, 1, 3, k2); R(x + 8, y + 2, 1, 3, k2); R(x + 1, y + 5, 10, 1, k); R(x + 4, y + 8, 4, 1, k2); R(x + 3, y + 9, 6, 1, k); },
    party: function (x, y, k) { SS.balloonsIcon(x, y + 1, k === '#fff'); },   // the Party card's balloons (party.js)
    chores: function (x, y, k, k2) { R(x + 5, y, 2, 8, k); R(x + 1, y + 8, 10, 2, k); R(x + 1, y + 10, 1, 2, k2); R(x + 4, y + 10, 1, 2, k2); R(x + 7, y + 10, 1, 2, k2); R(x + 10, y + 10, 1, 2, k2); },   // a broom (spec 005, part D)
    menu: function (x, y, k) { R(x + 1, y + 2, 10, 2, k); R(x + 1, y + 5, 10, 2, k); R(x + 1, y + 8, 10, 2, k); },
    settings: function (x, y, k, k2) { R(x + 1, y + 4, 2, 4, k); R(x + 3, y + 3, 1, 6, k); R(x + 4, y + 2, 1, 8, k); R(x + 5, y + 1, 1, 10, k); R(x + 7, y + 4, 1, 4, k2); R(x + 9, y + 2, 1, 8, k2); },
    bigtext: function (x, y, k, k2) { R(x, y + 2, 7, 2, k); R(x + 2, y + 4, 3, 8, k); R(x + 7, y + 6, 5, 1, k2); R(x + 9, y + 7, 1, 5, k2); },
    soon: function (x, y, k, k2) { R(x + 3, y, 6, 5, k); R(x + 4, y + 1, 2, 2, k2); R(x + 2, y + 5, 8, 2, k); R(x + 5, y + 7, 2, 5, k); },   // COMING SOON: a pushpin (spec 016, part A1)
    restore: function (x, y, k) { SS.ICONS.undo(x, y, k); },   // RESTORE BEFORE LAST UPDATE: a go-back arrow (January safety, Job 5)
    undo: function (x, y, k) { c.strokeStyle = k; c.lineWidth = 1.5; c.beginPath(); c.arc(x + 6.5, y + 7, 4, -2.8, 1.6); c.stroke(); c.lineWidth = 1; R(x + 1, y + 2, 1, 4, k); R(x + 1, y + 5, 4, 1, k); }
  };
  // catalog tab icons (mockups/decorate-v1), in the bible's tab order
  SS.TABS = ['seating', 'tables', 'beds', 'storage', 'lights', 'plants', 'rugs', 'wall', 'decor', 'ours', 'holiday'];
  SS.TAB_NAMES = { seating: 'SEATING', tables: 'TABLES', beds: 'BEDS', storage: 'STORAGE', lights: 'LIGHTS', plants: 'PLANTS', rugs: 'RUGS', wall: 'WALL', decor: 'DECOR', ours: 'OURS', holiday: 'HOLIDAY' };
  SS.tabIcon = function (tab, x, y, on) {
    var k = on ? '#fff' : P.ink, k2 = on ? '#ffd9e2' : P.soft;
    ({
      ours: function () { heart(x + 3, y + 3, on ? '#fff' : P.rose); },
      seating: function () { R(x + 2, y + 1, 2, 9, k); R(x + 2, y + 6, 8, 2, k); R(x + 8, y + 6, 2, 4, k); R(x + 4, y + 2, 1, 4, k2); },
      tables: function () { R(x + 1, y + 3, 11, 2, k); R(x + 2, y + 5, 2, 5, k); R(x + 9, y + 5, 2, 5, k); },
      beds: function () { R(x + 1, y + 2, 2, 8, k); R(x + 1, y + 6, 11, 3, k); R(x + 3, y + 4, 4, 2, k2); R(x + 10, y + 5, 2, 5, k); },
      storage: function () { R(x + 2, y + 1, 9, 9, k); R(x + 3, y + 2, 7, 3, k2); R(x + 3, y + 6, 7, 3, k2); R(x + 6, y + 3, 1, 1, k); R(x + 6, y + 7, 1, 1, k); },
      lights: function () { R(x + 3, y + 1, 7, 4, k); R(x + 6, y + 5, 1, 4, k); R(x + 4, y + 9, 5, 1, k); },
      plants: function () { R(x + 4, y + 6, 5, 4, k); R(x + 2, y + 2, 3, 3, k2); R(x + 7, y + 1, 3, 4, k2); R(x + 6, y + 3, 1, 3, k); },
      rugs: function () { R(x + 1, y + 3, 11, 5, k); R(x + 3, y + 4, 7, 3, k2); R(x + 1, y + 8, 1, 2, k); R(x + 11, y + 8, 1, 2, k); },
      wall: function () { R(x + 2, y + 1, 9, 8, k); R(x + 3, y + 2, 7, 6, k2); R(x + 4, y + 5, 3, 2, k); R(x + 7, y + 4, 2, 3, k); },
      decor: function () { R(x + 4, y + 2, 5, 1, k); R(x + 5, y + 3, 3, 1, k); R(x + 3, y + 4, 7, 6, k); R(x + 4, y + 5, 2, 3, k2); },
      recent: function () { R(x + 2, y + 1, 9, 9, k); R(x + 3, y + 2, 7, 7, k2); R(x + 6, y + 3, 1, 3, k); R(x + 6, y + 6, 3, 1, k); },
      stored: function () { R(x + 1, y + 4, 11, 6, k); R(x, y + 2, 13, 2, k); R(x + 5, y + 6, 3, 1, k2); R(x + 3, y + 1, 7, 1, k2); },
      holiday: function () { R(x + 6, y + 1, 1, 2, k); R(x + 4, y + 3, 5, 2, k); R(x + 1, y + 4, 11, 2, k); R(x + 3, y + 6, 7, 2, k); R(x + 2, y + 8, 3, 2, k); R(x + 8, y + 8, 3, 2, k); }
    })[tab]();
  };
})();
