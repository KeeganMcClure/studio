// Sarah's Sim: Party card mockup v1 (Nov 29, 2026), for spec 009 part C. All art drawn in code.
// On a holiday day, the card shows over the dimmed home when she opens the game: "Throw a party?" with Invite everyone and
// Not this time. The cursor starts on Not this time (spec 009). It is a menu card (bible, Art: menu surface; start-menu-v1).
// The faces are the neighbors she has met, from neighbors-v1, so she can see who will come.
// Needs people-v1.js, decorate-v1.js, start-menu-v1.js, visitor-v1.js and neighbors-v1.js loaded first.
//   drawParty(ctx, W, H, t, state)   state 'ask' (the card) or 'yes' (Invite everyone picked, the cursor moved up)
(function () {
  var c, M;
  function R(x, y, w, h, col) { c.fillStyle = col; c.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); }
  function vt(s, x, y, col, size, align) { c.font = (size || 13) + 'px "VT323", monospace'; c.fillStyle = col; c.textAlign = align || 'left'; c.textBaseline = 'top'; c.fillText(s, x, y); c.textAlign = 'left'; }
  // bunting across the top of the card, in the game's accents
  function bunting(x, y, w, t) {
    var cols = ['#e46f8b', '#e7b75f', '#7fa7a0', '#f39bb0', '#9cc1b6', '#f3d38a'];
    c.strokeStyle = '#b38a8f'; c.lineWidth = 1; c.beginPath(); c.moveTo(x, y + .5); c.quadraticCurveTo(x + w / 2, y + 7.5, x + w, y + .5); c.stroke();
    for (var i = 0, n = Math.floor(w / 13); i < n; i++) {
      var fx = x + 6 + i * 13, sag = Math.round(7 * (1 - Math.pow((fx - x - w / 2) / (w / 2), 2)) * .5), sw = (Math.floor(t / 2) + i) % 4 === 0 ? 1 : 0;
      c.fillStyle = cols[i % cols.length]; c.beginPath(); c.moveTo(fx - 4, y + sag + 1); c.lineTo(fx + 4, y + sag + 1); c.lineTo(fx + sw, y + sag + 9); c.closePath(); c.fill();
      c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(fx - 3, y + sag + 1, 3, 1);
    }
  }
  function face(who, x, y, t) {
    R(x - 1, y - 1, 26, 26, '#e8cdb4'); R(x, y, 24, 24, '#e6efdf');
    c.save(); c.beginPath(); c.rect(x, y, 24, 24); c.clip();
    if (who === 'biscuit') window.SS_NEIGHBORS.draw(c, 'biscuit', x, y + 1, 2, t, { frame: 0 });
    else window.SS_NEIGHBORS.draw(c, who, x - 1, y + (who === 'theo' ? -1 : 0), 1.25, t, { prop: false });
    c.restore();
  }
  // Life mode top bar on Christmas Eve evening (as neighborhood-v1): day and time, then coins
  function topBar(W) {
    M.use(c);
    R(0, 0, W, 23, '#1f1419'); // (the decorate mockup's Sandbox chips sit here; Life mode shows the day and coins instead)
    R(4, 4, 150, 15, 'rgba(255,246,234,.95)'); R(4, 18, 150, 1, '#e8cdb4');
    R(9, 8, 6, 7, '#f3d38a'); R(12, 8, 4, 5, 'rgba(255,246,234,1)'); // the moon: evening
    M.txt('THU DEC 24', 20, 8, '#6b4250', 6); M.txt('6:10 PM', 150, 8, '#6b4250', 6, 'right');
    R(W - 62, 4, 58, 15, 'rgba(255,246,234,.95)'); R(W - 62, 18, 58, 1, '#e8cdb4');
    var cx = W - 57, cy = 8; R(cx + 1, cy, 5, 7, '#c78f3e'); R(cx, cy + 1, 7, 5, '#c78f3e'); R(cx + 1, cy + 1, 5, 5, '#f3d38a'); R(cx + 3, cy + 2, 1, 3, '#c78f3e'); R(cx + 1, cy + 1, 2, 1, '#fff3c4');
    M.txt('1,180', W - 8, 8, '#6b4250', 7, 'right');
  }
  // 12 x 12 row icons: two balloons for a party; a cozy mug for a quiet night in
  var ICON = {
    balloons: function (x, y, k, k2, on) { // two round balloons with outlines, a shine, a knot and curly strings
      var BAL = ['..ooo..', '.obbbo.', 'obhbbbo', 'obhbbso', 'obbbbso', '.obbso.', '..oso..', '...o...', '..oko..'];
      function one(bx, by, base, shade) {
        BAL.forEach(function (row, j) { for (var i = 0; i < 7; i++) { var ch = row[i]; if (ch === '.') continue;
          R(bx + i, by + j, 1, 1, ch === 'o' ? '#3b2430' : ch === 'h' ? '#fff8ee' : ch === 's' ? shade : ch === 'k' ? shade : base); } });
      }
      var str = on ? '#fff' : '#6b4250';
      one(x - 1, y - 3, on ? '#f3d38a' : '#e46f8b', on ? '#c78f3e' : '#b44f63');
      one(x + 6, y - 1, on ? '#9cc1b6' : '#e7b75f', on ? '#5d8580' : '#c78f3e');
      R(x + 2, y + 6, 1, 2, str); R(x + 3, y + 8, 1, 2, str); R(x + 4, y + 10, 1, 2, str); R(x + 5, y + 12, 1, 1, str);   // a wavy string each,
      R(x + 9, y + 8, 1, 2, str); R(x + 8, y + 10, 1, 2, str); R(x + 7, y + 12, 1, 1, str); R(x + 6, y + 13, 1, 1, str);   // meeting at a bow
      R(x + 5, y + 13, 1, 1, '#e46f8b'); R(x + 7, y + 13, 1, 1, '#e46f8b'); R(x + 6, y + 14, 1, 1, str);
    },
    mug: function (x, y, k, k2, on) {
      var m = on ? '#fff' : '#7fa7a0';
      R(x + 3, y, 1, 2, on ? '#ffd0dc' : '#b38a8f'); R(x + 6, y + 1, 1, 2, on ? '#ffd0dc' : '#b38a8f');
      R(x + 1, y + 4, 8, 7, m); R(x + 1, y + 4, 8, 1, on ? '#ffd0dc' : '#a8cbc0'); R(x + 9, y + 5, 2, 1, m); R(x + 10, y + 6, 1, 3, m); R(x + 9, y + 8, 2, 1, m);
      R(x, y + 11, 11, 1, k);
    }
  };
  function row(x, y, w, label, icon, on) {
    var P = M.P, rh = 19;
    if (on) { R(x, y, w, rh, P.rose); R(x, y, w, 1, P.roseHi); R(x, y + rh - 1, w, 1, P.roseSh); }
    else { R(x, y, w, rh, P.cell); R(x, y + rh - 1, w, 1, P.edge); }
    ICON[icon](x + 6, y + 3, on ? '#fff' : P.ink, on ? P.roseSh : P.cell, on);
    M.txt(label, x + 24, y + 6, on ? '#fff' : P.ink, 7);
    if (on) { c.fillStyle = '#fff'; c.beginPath(); c.moveTo(x + w - 14, y + 5); c.lineTo(x + w - 9, y + 9.5); c.lineTo(x + w - 14, y + 14); c.closePath(); c.fill(); }
  }
  function card(W, H, t, st) {
    M.use(c); var P = M.P;
    var w = 208, h = 194, x = Math.round((W - w) / 2), y = Math.max(30, Math.round((H - h) / 2) - 6);
    M.frame(x, y, w, h); M.header(x, y, w, 'PARTY', 'CHRISTMAS EVE');
    bunting(x + 8, y + 23, w - 16, t);
    var guests = ['dot', 'marco', 'jules', 'theo', 'priya', 'biscuit'], gx = x + Math.round((w - guests.length * 30 + 4) / 2);
    guests.forEach(function (g, i) { face(g, gx + i * 30, y + 40 + ((Math.floor(t / 3) + i) % 6 === 0 ? -1 : 0), t); });
    M.txt('THROW A PARTY?', x + w / 2, y + 74, P.ink, 8, 'center');
    vt('Your neighbors drop by over a few', x + w / 2, y + 88, P.soft, 13, 'center');
    vt('minutes, each with a little gift.', x + w / 2, y + 100, P.soft, 13, 'center');
    var yes = st === 'yes';
    row(x + 8, y + 122, w - 16, 'INVITE EVERYONE', 'balloons', yes);
    row(x + 8, y + 145, w - 16, 'NOT THIS TIME', 'mug', !yes);
    M.txt('A PICKS · B IS NOT THIS TIME', x + w / 2, y + 176, P.soft, 5, 'center');
  }
  window.drawParty = function (ctx, W, H, t, st) {
    c = ctx; t = t || 0; st = st || 'ask'; M = window.SS_MENU;
    window.drawDecorate(ctx, W, H, t, 'home');
    c = ctx; c.imageSmoothingEnabled = false;
    R(0, 0, W, H, 'rgba(34,18,28,.62)'); // the home dims and holds still behind the card
    topBar(W);
    card(W, H, t, st);
  };
})();
