// Sarah's Sim: Tell Keegan mockup v1 (spec 018). Drawn over the real built game with its own drawing kit (SS.frame, SS.txt...),
// so sizes, colors and type are the game's. Run by tell-keegan-v1.shoot.js inside the built page; not game code.
(function () {
  var P = SS.P, W = 240, R = SS.R, txt = SS.txt, vt = SS.vt;
  var real = SS.drawMenu;
  // a speech bubble with a heart: the Tell Keegan icon
  function bubble(x, y, k, k2) { R(x + 1, y, 11, 9, k); R(x, y + 1, 13, 7, k); R(x + 3, y + 9, 3, 1, k); R(x + 3, y + 10, 2, 1, k); SS.heart(x + 3, y + 2, k2); }
  function wash(H) { R(0, 0, W, H, 'rgba(34,18,28,.62)'); }

  function settings(G, H) {
    wash(H);
    var rh = 22, w = 196, h = 24 + 4 * rh + 22, x = (W - w) / 2, y = Math.round((H - h) / 2) - 6;
    SS.frame(x, y, w, h); SS.header(x, y, w, 'SETTINGS');
    [['MUSIC', 6], ['SOUNDS', 7]].forEach(function (r, i) {
      var ry = y + 23 + i * rh, sx = x + 84, sy = ry + 6;
      txt(r[0], x + 10, ry + 7, P.ink, 6); SS.speaker(G.c, sx, sy, P.ink, false);
      for (var k = 0; k < 10; k++) { var hg = 3 + Math.round(k * .6); R(sx + 12 + k * 9, sy + 9 - hg, 7, hg, k < r[1] ? P.rose : P.trayEdge); }
    });
    var by = y + 23 + 2 * rh; txt('BIGGER TEXT', x + 10, by + 7, P.ink, 6); R(x + w - 42, by + 5, 30, 11, P.trayEdge); txt('OFF', x + w - 27, by + 8, P.ink, 5, 'center');
    var ty = y + 23 + 3 * rh;
    R(x + 5, ty, w - 10, rh - 2, P.rose); R(x + 5, ty, w - 10, 1, P.roseHi); R(x + 5, ty + rh - 3, w - 10, 1, P.roseSh);
    bubble(x + 10, ty + 4, '#fff', P.rose); txt('TELL KEEGAN', x + 29, ty + 7, '#fff', 6); SS.chev(x + w - 14, ty + 7, '#fff');
    SS.backHint(x + 8, y + h - 16);
  }

  function tell(G, H, m) {
    wash(H);
    var w = 224, x = 8, tw = 62, th = Math.round(tw * H / W), big = H < 380;
    if (big) { th = 84; tw = Math.round(th * W / H); }
    var h = 22 + 20 + 12 + 40 + 14 + th + 14 + (big ? 6 : 26) + 24 + 20, y = Math.max(3, Math.round((H - h) / 2) - 4), cy = y + 24;
    SS.frame(x, y, w, h); SS.header(x, y, w, 'TELL KEEGAN');
    vt('Something look off, or have an idea?', x + 10, cy, P.ink, 12); cy += 20;
    txt('WHAT HAPPENED?', x + 10, cy + 1, P.soft, 6); vt('if you like', x + w - 10, cy - 2, P.soft, 11, 'right'); cy += 11;
    R(x + 9, cy, w - 18, 38, '#fff'); G.c.strokeStyle = P.trayEdge; G.c.lineWidth = 1; G.c.strokeRect(x + 9.5, cy + .5, w - 19, 37);
    SS.wrap(m.note, w - 30).slice(0, 3).forEach(function (l, i) { vt(l, x + 14, cy + 3 + i * 11, P.dark, 12); }); cy += 44;
    txt('WHICH PICTURE?', x + 10, cy, P.soft, 6); cy += 10;
    var gap = (w - 18 - 3 * tw) / 2;
    m.shots.forEach(function (s, i) {
      var px = Math.round(x + 9 + i * (tw + gap)), on = i === m.pick;
      R(px, cy, tw, th, P.dark); G.c.imageSmoothingEnabled = true; G.c.imageSmoothingQuality = 'high'; G.c.drawImage(s.img, px, cy, tw, th); G.c.imageSmoothingEnabled = false;
      if (on) { [[px - 2, cy - 2, tw + 4, 2], [px - 2, cy + th, tw + 4, 2], [px - 2, cy, 2, th], [px + tw, cy, 2, th]].forEach(function (q) { R(q[0], q[1], q[2], q[3], P.rose); }); R(px + tw - 12, cy, 12, 11, P.rose); SS.check(px + tw - 11, cy + 3, '#fff'); }
      else R(px, cy, tw, th, 'rgba(255,246,234,.35)');
      txt(s.name, px + tw / 2, cy + th + 5, on ? P.rose : P.soft, 5, 'center', tw + 6);
    });
    cy += th + 15;
    if (!big) { vt('Your note goes on the picture, with a few', x + 10, cy, P.soft, 11); vt('details that help Keegan fix it.', x + 10, cy + 10, P.soft, 11); cy += 25; } else cy += 1;
    R(x + 9, cy, w - 18, 20, P.rose); R(x + 9, cy, w - 18, 1, P.roseHi); R(x + 9, cy + 19, w - 18, 1, P.roseSh);
    bubble(x + 52, cy + 5, '#fff', P.rose); txt('SEND A PICTURE', x + 72, cy + 7, '#fff', 7);
    SS.backHint(x + 8, y + h - 16);
  }

  SS.drawMenu = function (G, w, H) {
    if (G.menu.kind === 'settings') return settings(G, H);
    if (G.menu.kind === 'tell') return tell(G, H, G.menu);
    return real(G, w, H);
  };

  // the picture Keegan gets: the screen as it was, sharp, with a cream strip under it holding the note and the small print
  window.tellPicture = function (shot, note, facts) {
    var k = 3, sw = W * k, sh = Math.round(sw * shot.height / shot.width), cv = document.createElement('canvas'), c = cv.getContext('2d');
    var wrap = function (s, f, mw) { c.font = f; var out = [], l = ''; s.split(' ').forEach(function (q) { var t = l ? l + ' ' + q : q; if (c.measureText(t).width > mw && l) { out.push(l); l = q; } else l = t; }); out.push(l); return out; };
    var NF = '44px "VT323", monospace', FF = '26px "VT323", monospace', nl = wrap(note, NF, sw - 60), pad = 24;
    var strip = pad + 34 + nl.length * 42 + 14 + facts.length * 27 + pad; cv.width = sw; cv.height = sh + strip;
    c.imageSmoothingEnabled = false; c.drawImage(shot, 0, 0, sw, sh);
    c.fillStyle = '#fff6ea'; c.fillRect(0, sh, sw, strip); c.fillStyle = P.rose; c.fillRect(0, sh, sw, 6);
    var y = sh + pad; c.textBaseline = 'top'; c.fillStyle = P.rose; c.font = '18px "Press Start 2P", monospace'; c.fillText('TELL KEEGAN', 30, y + 2); y += 34;
    c.fillStyle = P.dark; c.font = NF; nl.forEach(function (l) { c.fillText(l, 30, y); y += 42; }); y += 14;
    c.fillStyle = '#8a6470'; c.font = FF; facts.forEach(function (l) { c.fillText(l, 30, y); y += 27; });
    return cv;
  };
})();
