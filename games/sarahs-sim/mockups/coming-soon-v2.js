// Sarah's Sim: Coming soon board mockup v2 (Dec 11, 2026: everything by the end of March, a tab per month). Drawn in code at the game's
// own size (215 x 466, shown at 2x on a 430 x 932 phone). The cork, the sofa, the
// wallpapers, the door, the roses and the Creator person are pictures already in the game.
// drawComingSoon(ctx, state, imgs, month): state 'board' (the corkboard, month 0-2) or 'card' (one card opened).
(function () {
  var c, W = 215, H = 466;
  var P = {
    card: '#fff6ea', edge: '#e8cdb4', ink: '#6b4250', soft: '#b38a8f', rose: '#e46f8b',
    roseHi: '#f39bb0', roseSh: '#b44f63', blush: '#fde3ea', cream: '#fbf3e6', photo: '#f7efe3',
    tapeA: 'rgba(240,196,140,.85)', tapeB: 'rgba(160,205,196,.85)', pin: '#d9506a', pinHi: '#f6a3b3',
    cork: '#c99a62', corkSh: '#9c7244', sage: '#7fa7a0'
  };
  function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function txt(s, x, y, col, size, align) { c.font = (size || 8) + 'px "Press Start 2P", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, x, y); }
  function vt(s, x, y, col, size, align) { c.font = (size || 12) + 'px "VT323", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, x, y); }
  function heart(x, y, col, s) { s = s || 1; function h(a, b, w, hh) { R(x + a * s, y + b * s, w * s, hh * s, col); } h(1, 0, 2, 1); h(4, 0, 2, 1); h(0, 1, 7, 2); h(1, 3, 5, 1); h(2, 4, 3, 1); h(3, 5, 1, 1); }
  function heartOutline(x, y, col) { // 7 x 6, hollow
    var px = [[1,0],[2,0],[4,0],[5,0],[0,1],[3,1],[6,1],[0,2],[6,2],[1,3],[5,3],[2,4],[4,4],[3,5]];
    px.forEach(function (p) { R(x + p[0], y + p[1], 1, 1, col); });
  }
  function frame(x, y, w, h) { // the same cream card as the Start menu and the memory book
    R(x + 2, y + 3, w, h, 'rgba(34,18,28,.35)');
    R(x, y, w, h, P.card); R(x, y + h - 1, w, 1, P.edge);
    c.strokeStyle = P.rose; c.lineWidth = 1; c.strokeRect(x + .5, y + .5, w - 1, h - 1);
    c.strokeStyle = 'rgba(228,111,139,.35)'; c.setLineDash([2, 2]); c.strokeRect(x + 2.5, y + 2.5, w - 5, h - 5); c.setLineDash([]);
  }
  function corkArea(img, x, y, w, h) {
    var pat = c.createPattern(img, 'repeat'); c.save(); c.translate(x, y); c.fillStyle = pat; c.fillRect(0, 0, w, h); c.restore();
    R(x, y, w, 1, P.corkSh); R(x, y, 1, h, P.corkSh); R(x, y + h - 1, w, 1, 'rgba(255,255,255,.35)');
    // a thin wood frame
    c.strokeStyle = '#8a5a36'; c.lineWidth = 2; c.strokeRect(x - 1, y - 1, w + 2, h + 2);
  }
  function tape(x, y, w, col, tilt) { c.save(); c.translate(x, y); c.rotate(tilt || 0); c.fillStyle = col; c.fillRect(-w / 2, -3, w, 6); c.fillStyle = 'rgba(255,255,255,.25)'; c.fillRect(-w / 2, -3, w, 1); c.restore(); }
  function pin(x, y) { R(x - 2, y - 2, 5, 5, P.pin); R(x - 1, y - 2, 2, 1, P.pinHi); R(x - 2, y - 1, 1, 1, P.pinHi); R(x + 1, y + 3, 1, 2, 'rgba(60,30,20,.4)'); }
  function label(s, x, y, tilt) { // a paper strip pinned to the cork: the month
    c.save(); c.translate(x, y); c.rotate(tilt || 0);
    c.font = '8px "Press Start 2P", monospace'; var w = Math.ceil(c.measureText(s).width) + 14;
    c.fillStyle = 'rgba(40,20,10,.3)'; c.fillRect(-w / 2 + 1, -6, w, 13);
    c.fillStyle = P.cream; c.fillRect(-w / 2, -7, w, 13);
    c.fillStyle = P.rose; c.fillRect(-w / 2, 5, w, 1);
    c.fillStyle = P.ink; c.textAlign = 'center'; c.textBaseline = 'top'; c.fillText(s, 0, -4);
    c.restore(); pin(x, y - 8);
  }
  function drawImg(img, x, y, s) { c.imageSmoothingEnabled = false; c.drawImage(img, Math.round(x), Math.round(y), img.width * s, img.height * s); }

  // ---- card pictures (photo area w x h, origin x,y) ----
  var PICS = {
    neighbors: function (I, x, y, w, h) { // sneak peek placeholder: shapes under a sheet (the approved peek replaces this)
      R(x, y, w, h, '#e9e2f0'); R(x, y + h - 12, w, 12, '#d8cfe2');
      // a person under a sheet
      var px = x + 26, py = y + 8;
      R(px + 6, py, 14, 4, '#fbf7f0'); R(px + 3, py + 4, 20, 8, '#fbf7f0'); R(px, py + 12, 26, 26, '#fbf7f0');
      R(px - 1, py + 36, 28, 3, '#efe6da'); R(px + 3, py + 18, 1, 18, '#e4dacc'); R(px + 20, py + 16, 1, 20, '#e4dacc');
      // a dog under a sheet, tail out
      var dx = x + 52, dy = y + 26;
      R(dx + 4, dy, 8, 6, '#fbf7f0'); R(dx, dy + 6, 22, 12, '#fbf7f0'); R(dx - 1, dy + 16, 24, 3, '#efe6da');
      R(dx + 22, dy + 5, 2, 2, '#c08a52'); R(dx + 24, dy + 3, 2, 2, '#c08a52');
      txt('?', px + 9, py + 20, P.soft, 8); txt('?', dx + 8, dy + 8, P.soft, 8);
      heart(x + 4, y + 4, P.roseHi);
    },
    furniture: function (I, x, y, w, h) {
      R(x, y, w, h, '#eaf1ee'); R(x, y + h - 10, w, 10, '#dbe7e2');
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); drawImg(I.sofa, x + (w - 84) / 2, y + h - 70, 2); c.restore();
      // sparkles
      [[x + 8, y + 8], [x + w - 12, y + 12], [x + w - 20, y + h - 22]].forEach(function (p) { R(p[0], p[1] - 2, 1, 5, '#ffd56b'); R(p[0] - 2, p[1], 5, 1, '#ffd56b'); });
    },
    creator: function (I, x, y, w, h) {
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      c.imageSmoothingEnabled = false; c.drawImage(I.creator, 6, 0, 99, 100, x + (w - 74) / 2, y - 6, 74, 75); c.restore();
      // hair and face chips along the bottom
      for (var i = 0; i < 4; i++) { R(x + 4 + i * 11, y + h - 11, 9, 9, P.card); R(x + 5 + i * 11, y + h - 10, 7, 7, ['#2b2220', '#8c4a2f', '#d8a35a', '#b9b3ad'][i]); }
    },
    walls: function (I, x, y, w, h) {
      var half = Math.floor(w / 2);
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      c.imageSmoothingEnabled = false; c.drawImage(I.floral, 0, 0, 44, 46, x, y, half, h);
      c.drawImage(I.stripes, 0, 0, 44, 46, x + half, y, w - half, h);
      R(x, y + h - 10, w, 10, '#c79b6d'); for (var k = 0; k < w; k += 9) R(x + k, y + h - 10, 1, 10, '#a97f55');
      c.restore();
      drawImg(I.door, x + (w - I.door.width) / 2, y + h - I.door.height - 4, 1);
    },
    mailbox: function (I, x, y, w, h) {
      R(x, y, w, h, '#e8f0f4'); R(x, y + h - 10, w, 10, '#cfd9c4');
      var mx = x + 14, my = y + 10; // a red-topped mailbox on a post, a letter peeking out
      R(mx + 6, my + 18, 4, 26, '#7a5a3e'); R(mx, my + 4, 16, 14, '#5d8fa8'); R(mx + 2, my + 2, 12, 2, '#5d8fa8'); R(mx, my + 4, 16, 1, '#86b3c8');
      R(mx + 16, my + 2, 2, 8, '#d9506a'); R(mx + 16, my + 2, 5, 3, '#d9506a');
      R(mx - 2, my + 7, 10, 6, '#fff6ea'); R(mx - 2, my + 7, 10, 1, '#e8cdb4');
      // a postcard and a little package
      c.save(); c.translate(x + 52, y + 14); c.rotate(0.12);
      R(0, 0, 26, 18, '#fff6ea'); R(2, 2, 11, 14, '#a8cbc0'); R(3, 9, 9, 7, '#7fa7a0'); R(16, 3, 7, 5, '#f39bb0'); R(15, 10, 8, 1, '#b38a8f'); R(15, 13, 8, 1, '#b38a8f');
      c.restore();
      R(x + 50, y + 36, 22, 12, '#c99a62'); R(x + 60, y + 36, 2, 12, '#e46f8b'); R(x + 50, y + 41, 22, 2, '#e46f8b'); R(x + 50, y + 36, 22, 1, '#e0b884');
    },
    garden: function (I, x, y, w, h) {
      R(x, y, w, h, '#eef3e6'); R(x, y + h - 10, w, 10, '#d9e4c8');
      drawImg(I.tomatoes, x + 6, y + h - 10 - 50 + 6, 2);
      drawImg(I.tomato, x + 44, y + 4, 1);
      drawImg(I.spaghetti, x + 32, y + h - 40, 1);
      R(x + 36, y + 14, 6, 1, '#b38a8f'); R(x + 40, y + 13, 1, 3, '#b38a8f');
    },
    hobbies: function (I, x, y, w, h) {
      R(x, y, w, h, '#f3ece4'); R(x, y + h - 10, w, 10, '#e2d3c2');
      drawImg(I.easel0, x + 8, y + h - 10 - 34 + 2, 1);
      R(x + 30, y + 26, 3, 1, '#b38a8f'); R(x + 32, y + 25, 1, 3, '#b38a8f');
      drawImg(I.easel3, x + 38, y + h - 10 - 68 + 8, 2);
    },
    cats: function (I, x, y, w, h) {
      R(x, y, w, h, '#f6eee2'); R(x, y + h - 10, w, 10, '#e6d6c0');
      drawImg(I.louie, x + 6, y + h - 10 - 44 + 4, 2);
      drawImg(I.toys, x + 54, y + h - 10 - 20 + 2, 2);
      [[x + 58, y + 10], [x + 70, y + 18]].forEach(function (p) { heart(p[0], p[1], P.roseHi); });
    },
    seasons: function (I, x, y, w, h) {
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip();
      c.imageSmoothingEnabled = false; c.drawImage(I.spring, 62, 150, w * 2, h * 2, x, y, w, h);
      // a few blossom petals and rain streaks, drawn in code like the game's weather
      for (var k = 0; k < 14; k++) { var rx = x + (k * 37 % w), ry = y + (k * 23 % h); R(rx, ry, 1, 3, 'rgba(200,220,240,.8)'); }
      [[x + 10, y + 8], [x + 30, y + 20], [x + 64, y + 12]].forEach(function (p) { R(p[0], p[1], 2, 2, '#f6b9c8'); });
      c.restore();
    },
    out: function (I, x, y, w, h) {
      R(x, y, w, h, '#e6f0f3'); R(x, y + h - 12, w, 12, '#bcd2a8'); R(x, y + h - 12, w, 1, '#a6c08e');
      drawImg(I.bench, x + 8, y + h - 12 - 27 + 6, 1);
      drawImg(I.bistro, x + 42, y + h - 12 - 30 + 4, 1);
      R(x + 4, y + 6, 26, 9, '#fff6ea'); R(x + 4, y + 14, 26, 1, '#e8cdb4'); txt('CAFE', x + 7, y + 8, P.ink, 5);
    },
    homes: function (I, x, y, w, h) {
      R(x, y, w, h, '#eef0f6'); R(x, y + h - 8, w, 8, '#d9dbe6');
      c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); drawImg(I.home, x + 6, y - 4, 1); c.restore();
      // moving boxes and a key on a tag
      R(x + 50, y + h - 22, 16, 14, '#c99a62'); R(x + 50, y + h - 22, 16, 1, '#e0b884'); R(x + 57, y + h - 22, 2, 14, '#a97f55');
      R(x + 62, y + h - 32, 12, 10, '#c99a62'); R(x + 62, y + h - 32, 12, 1, '#e0b884');
      R(x + 60, y + 8, 5, 5, '#ffd56b'); R(x + 61, y + 9, 3, 3, '#eef0f6'); R(x + 65, y + 10, 8, 1, '#ffd56b'); R(x + 71, y + 10, 1, 3, '#ffd56b'); R(x + 69, y + 10, 1, 2, '#ffd56b');
    },
    valentine: function (I, x, y, w, h) {
      R(x, y, w, h, '#fbe4ea'); R(x, y + h - 12, w, 12, '#f3cdd7');
      drawImg(I.vase, x + 12, y + h - 12 - I.vase.height * 2 + 4, 2);
      drawImg(I.painting, x + w - 34, y + h - 12 - I.painting.height * 2 + 2, 2);
      heart(x + w / 2 - 3, y + 6, P.rose); heart(x + 10, y + 10, P.roseHi); heart(x + w - 16, y + 8, P.roseHi);
    }
  };

  var MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH'];
  var CARDS = [
    { id: 'neighbors', m: 0, title: ['The neighbors', 'move in'], note: ['Dot, Marco and Jules, Theo and', 'Priya move in on the block, and', 'Priya brings Biscuit the dog.', 'They knock, chat, ask for gigs', 'and come to your parties.'], peek: 'SNEAK PEEK', hearted: true },
    { id: 'furniture', m: 0, title: ['Sharper up', 'close'], note: [] },
    { id: 'creator', m: 0, title: ['More faces', 'and hair'], note: [], hearted: true },
    { id: 'walls', m: 0, title: ['New walls', 'and floors'], note: [] },
    { id: 'mailbox', m: 0, title: ['A mailbox', ''], note: [] },
    { id: 'valentine', m: 1, title: ["Valentine's", 'Day'], note: [] },
    { id: 'garden', m: 1, title: ['Garden to', 'kitchen'], note: [], hearted: true },
    { id: 'hobbies', m: 1, title: ['Hobbies get', 'better'], note: [] },
    { id: 'cats', m: 1, title: ['Louie and', 'Ralph learn'], note: [] },
    { id: 'seasons', m: 2, title: ['Spring and', 'rain outside'], note: [] },
    { id: 'out', m: 2, title: ['Going out', 'together'], note: [] },
    { id: 'homes', m: 2, title: ['A new home', ''], note: [] }
  ];

  function polaroid(I, card, x, y, w, h, tilt, big) {
    c.save(); c.translate(x + w / 2, y + h / 2); c.rotate(tilt || 0); c.translate(-w / 2, -h / 2);
    R(2, 3, w, h, 'rgba(40,20,10,.35)'); R(0, 0, w, h, P.photo); R(0, h - 1, w, 1, P.edge);
    var pw = w - 8, ph = big ? 104 : 52;
    if (big) { c.save(); c.translate(4, 4); c.scale(2, 2); PICS[card.id](I, 0, 0, pw / 2, ph / 2); c.restore(); } else PICS[card.id](I, 4, 4, pw, ph);
    R(4, 4 + ph, pw, 1, 'rgba(0,0,0,.08)');
    if (card.peek) { R(4, 4, 49, 9, P.rose); txt(card.peek, 6, 6, '#fff', 5); }
    if (!big) {
      vt(card.title[0], 5, ph + 6, P.ink, 12); vt(card.title[1], 5, ph + 15, P.ink, 12);
      if (card.hearted) heart(w - 12, h - 11, P.rose); else heartOutline(w - 12, h - 11, P.soft);
    }
    c.restore();
  }

  window.drawComingSoon = function (ctx, state, I, month) {
    c = ctx; c.clearRect(0, 0, W, H);
    R(0, 0, W, H, 'rgba(34,18,28,.45)'); // the home behind, dimmed
    var fx = 10, fy = 32, fw = 195, fh = 412;
    frame(fx, fy, fw, fh);
    heart(fx + 8, fy + 8, P.rose); txt('COMING SOON', fx + 19, fy + 8, P.ink, 8);
    txt('WINTER', fx + fw - 8, fy + 9, P.soft, 6, 'right');
    R(fx + 6, fy + 20, fw - 12, 1, P.edge);
    vt('Heart what you want most', fx + fw / 2, fy + 23, P.soft, 10, 'center');
    var cx = fx + 7, cy = fy + 36, cw = fw - 14, ch = fh - 36 - 24;
    corkArea(I.cork, cx, cy, cw, ch);

    var colW = 86, gapX = 9, left = cx + (cw - colW * 2 - gapX) / 2, cardH = 84;
    month = month || 0;
    // a paper tab per month across the top of the cork; the open month is cream, the others pinned behind
    var tabW = Math.floor((cw - 20) / 3);
    MONTHS.forEach(function (name, k) {
      var tx = cx + 6 + k * (tabW + 4), on = k === month;
      R(tx + 1, cy + 6, tabW, 15, 'rgba(40,20,10,.3)');
      R(tx, cy + 5, tabW, 15, on ? P.cream : '#e7d6bf');
      if (on) R(tx, cy + 19, tabW, 1, P.rose);
      txt(name.slice(0, 3), tx + tabW / 2, cy + 9, on ? P.ink : P.soft, 7, 'center');
      var n = CARDS.filter(function (cd) { return cd.m === k && cd.hearted; }).length;
      if (n) heart(tx + tabW - 9, cy + 1, P.rose);
    });
    var list = CARDS.filter(function (cd) { return cd.m === month; });
    var tilts = [-0.03, 0.025, 0.02, -0.025, -0.02, 0.03];
    var slot = 0;
    list.forEach(function (cd, i) {
      var col = i % 2, row = Math.floor(i / 2);
      var x = left + col * (colW + gapX), y = cy + 30 + row * (cardH + 10);
      polaroid(I, cd, x, y, colW, cardH, tilts[i]);
      if (i % 2) tape(x + colW / 2, y + 1, 18, P.tapeB, 0.1); else pin(x + colW / 2, y + 2);
      slot = i + 1;
    });
    // a sticky note in the next free spot: what the hearts mean
    var ncol = slot % 2, nrow = Math.floor(slot / 2);
    var nx = left + ncol * (colW + gapX) + 4, ny = cy + 38 + nrow * (cardH + 10);
    c.save(); c.translate(nx + 38, ny + 34); c.rotate(0.04); c.translate(-38, -34);
    R(2, 3, 76, 66, 'rgba(40,20,10,.3)'); R(0, 0, 76, 66, '#fff0a8'); R(0, 0, 76, 8, '#f7e27e');
    (month === 2 ? ['All by the end', 'of March!', 'Tap a card to', 'read about it.', 'Tap the heart to', 'tell Keegan.'] : ['More on the way!', 'Tap a card to', 'read about it.', 'Tap the heart to', 'tell Keegan you', 'want it soonest.']).forEach(function (s, k) { vt(s, 5, 10 + k * 9, '#6b5230', 10); });
    c.restore(); pin(nx + 38, ny + 3);

    // footer, like the memory book
    R(fx + 6, fy + fh - 20, fw - 12, 1, P.edge);
    R(fx + 8, fy + fh - 15, 9, 9, P.sage); R(fx + 11, fy + fh - 13, 1, 5, '#fff'); R(fx + 10, fy + fh - 12, 1, 3, '#fff'); R(fx + 12, fy + fh - 12, 1, 3, '#fff');
    txt('CLOSE', fx + 21, fy + fh - 14, P.soft, 6);
    heart(fx + fw - 62, fy + fh - 15, P.rose); txt('3 OF 12', fx + fw - 8, fy + fh - 14, P.soft, 6, 'right');

    if (state === 'card') {
      R(0, 0, W, H, 'rgba(34,18,28,.55)');
      var card = CARDS[0], bw = 170, bh = 230, bx = (W - bw) / 2, by = 70;
      polaroid(I, card, bx, by, bw, bh, -0.015, true);
      c.save(); c.translate(bx + bw / 2, by + bh / 2); c.rotate(-0.015); c.translate(-bw / 2, -bh / 2);
      vt('JANUARY', 6, 112, P.soft, 10); txt('The neighbors move in'.toUpperCase(), 6, 122, P.ink, 6);
      card.note.forEach(function (s, k) { vt(s, 6, 133 + k * 11, P.ink, 12); });
      // the heart button
      R(6, bh - 30, bw - 12, 22, P.rose); R(6, bh - 9, bw - 12, 1, P.roseSh);
      heart(14, bh - 22, '#fff'); txt('I WANT THIS', 26, bh - 22, '#fff', 7);
      c.restore(); pin(bx + bw / 2, by + 2);
      R(W / 2 - 70, by + bh + 10, 140, 12, 'rgba(34,18,28,.8)'); txt('TAP OUTSIDE OR B TO CLOSE', W / 2, by + bh + 13, '#fbeedd', 5, 'center');
    }
  };
})();
