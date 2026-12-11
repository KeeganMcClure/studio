// Sarah's Sim: Coming soon board mockup v1 (Dec 11, 2026). Drawn in code at the game's
// own size (215 x 466, shown at 2x on a 430 x 932 phone). The cork, the sofa, the
// wallpapers, the door, the roses and the Creator person are pictures already in the game.
// drawComingSoon(ctx, state, imgs): state 'board' (the corkboard) or 'card' (one card opened).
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
    valentine: function (I, x, y, w, h) {
      R(x, y, w, h, '#fbe4ea'); R(x, y + h - 12, w, 12, '#f3cdd7');
      drawImg(I.vase, x + 12, y + h - 12 - I.vase.height * 2 + 4, 2);
      drawImg(I.painting, x + w - 34, y + h - 12 - I.painting.height * 2 + 2, 2);
      heart(x + w / 2 - 3, y + 6, P.rose); heart(x + 10, y + 10, P.roseHi); heart(x + w - 16, y + 8, P.roseHi);
    }
  };

  var CARDS = [
    { id: 'neighbors', month: 'JANUARY', title: ['The neighbors', 'move in'], note: ['Dot, Marco and Jules, Theo and', 'Priya move in on the block, and', 'Priya brings Biscuit the dog.', 'They knock, chat, ask for gigs', 'and come to your parties.'], peek: 'SNEAK PEEK', hearted: true },
    { id: 'furniture', month: 'JANUARY', title: ['Sharper up', 'close'], note: ['Furniture, walls and floors', 'redrawn twice as big, so', 'they stay crisp when you', 'zoom in on a room.'] },
    { id: 'creator', month: 'JANUARY', title: ['More faces', 'and hair'], note: ['More faces, hair and clothes', 'in the Creator for everyone', 'you make.'], hearted: true },
    { id: 'walls', month: 'JANUARY', title: ['New walls', 'and floors'], note: ['More wallpapers, floors,', 'doors and stairs to build', 'with.'] },
    { id: 'valentine', month: 'FEBRUARY', title: ["Valentine's", 'Day'], note: ["Valentine's pieces redrawn,", 'ready for Feb 14.'] }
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

  window.drawComingSoon = function (ctx, state, I) {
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
    label('JANUARY', cx + cw / 2, cy + 12, -0.02);
    var tilts = [-0.03, 0.025, 0.02, -0.025];
    for (var i = 0; i < 4; i++) {
      var col = i % 2, row = Math.floor(i / 2);
      var x = left + col * (colW + gapX), y = cy + 26 + row * (cardH + 10);
      polaroid(I, CARDS[i], x, y, colW, cardH, tilts[i]);
      if (i % 2) tape(x + colW / 2, y + 1, 18, P.tapeB, 0.1); else pin(x + colW / 2, y + 2);
    }
    var fyb = cy + 26 + 2 * (cardH + 10) + 8;
    label('FEBRUARY', cx + cw / 2, fyb + 6, 0.02);
    polaroid(I, CARDS[4], left, fyb + 20, colW, cardH, -0.02); tape(left + colW / 2, fyb + 21, 18, P.tapeA, -0.08);
    // a sticky note: what the hearts mean
    var nx = left + colW + gapX + 4, ny = fyb + 28;
    c.save(); c.translate(nx + 38, ny + 34); c.rotate(0.04); c.translate(-38, -34);
    R(2, 3, 76, 66, 'rgba(40,20,10,.3)'); R(0, 0, 76, 66, '#fff0a8'); R(0, 0, 76, 8, '#f7e27e');
    ['More on the way!', 'Tap a card to', 'read about it.', 'Tap the heart to', 'tell Keegan you', 'want it soonest.'].forEach(function (s, k) { vt(s, 5, 10 + k * 9, '#6b5230', 10); });
    c.restore(); pin(nx + 38, ny + 3);

    // footer, like the memory book
    R(fx + 6, fy + fh - 20, fw - 12, 1, P.edge);
    R(fx + 8, fy + fh - 15, 9, 9, P.sage); R(fx + 11, fy + fh - 13, 1, 5, '#fff'); R(fx + 10, fy + fh - 12, 1, 3, '#fff'); R(fx + 12, fy + fh - 12, 1, 3, '#fff');
    txt('CLOSE', fx + 21, fy + fh - 14, P.soft, 6);
    heart(fx + fw - 56, fy + fh - 15, P.rose); txt('2 OF 5', fx + fw - 8, fy + fh - 14, P.soft, 6, 'right');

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
