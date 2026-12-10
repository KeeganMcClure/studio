// Mockup code for mockups/sky-v3.png (Dec 10, 2026). Not game code: a reference for the Developer.
// Drawn in place of drawHome's radial backdrop; k is 'day' | 'dusk' | 'night'. Uses SS.I, SS.OFF, SSG.cam, SSG.W.lot.
// The lawn's snow in the mockup was recolored after drawing; in the game, draw the lot's grass in the snow colors instead.
function backdrop(W, H, k) {
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const c = cv.getContext('2d');
  const T = {
    day:  { sky:['#9fc3dc','#c9dbe6','#ece3da'], far:'#b7c6d3', farWin:null, lit:'#b98473', shade:'#9c6a5c', roofTop:'#f4f1ee', trim:'#efe6dc', win:'#c9d8e4', winLit:null, door:'#5b6b5e', snow:'#f3f1ee', snowSh:'#e1e5ec', street:'#cfd3da', curb:'#bfc4cc', lamp:'#f3e2b0' },
    dusk: { sky:['#4f4478','#9a6f93','#eba98c'], far:'#7a6388', farWin:'#f3c98a', lit:'#8a5560', shade:'#6c4252', roofTop:'#e6cdd2', trim:'#c9a3a3', win:'#5b4560', winLit:'#ffd38a', door:'#3d3040', snow:'#e8d3d7', snowSh:'#d2bccb', street:'#bfa9bd', curb:'#ad97ad', lamp:'#ffd38a' },
    night:{ sky:['#3a2633','#2c1d28','#22171f'], far:'#33232f', farWin:'#c9955a', lit:'#3a2630', shade:'#2c1c25', roofTop:'#4a4458', trim:'#3b2a35', win:'#2a1e28', winLit:'#f3c46a', door:'#1d131a', snow:'#4a4458', snowSh:'#3e3a4c', street:'#34303f', curb:'#2c2836', lamp:'#f3c46a' } }[k];
  const I = SS.I, cam = SSG.cam, L = SSG.W.lot;
  const P = (x, y, z) => { const q = I.p(x, y, z || 0); return cam.toView(q[0] + SS.OFF[0], q[1] + SS.OFF[1]); };
  const poly = (pts, col) => { c.fillStyle = col; c.beginPath(); pts.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.closePath(); c.fill(); };
  const quad = (a, b2, cc, d, col) => poly([a, b2, cc, d], col);
  // sky
  const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, T.sky[0]); g.addColorStop(.35, T.sky[1]); g.addColorStop(.6, T.sky[2]); c.fillStyle = g; c.fillRect(0, 0, W, H);
  const E = 16, A = -E, B = L + E;   // the snowy ground reaches 16 tiles past the lot on every side
  // far towers standing on the ground's far edges
  let s = 7; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  for (let t = 0; t <= 1.0001; t += 1 / 14) {
    const e1 = P(A + (B - A) * t, A), e2 = P(A, A + (B - A) * t);
    [e1, e2].forEach((e, j) => { const h = 26 + Math.floor(rnd() * 50), w = 7 + Math.floor(rnd() * 6); c.fillStyle = T.far; c.fillRect(Math.round(e[0] - w / 2), Math.round(e[1] - h), w, h + 2); if (h > 60) c.fillRect(Math.round(e[0] - 1), Math.round(e[1] - h - 8), 2, 8); if (T.farWin) for (let yy = e[1] - h + 4; yy < e[1] - 3; yy += 5) for (let xx = e[0] - w / 2 + 2; xx < e[0] + w / 2 - 1; xx += 3) if (rnd() < .3) { c.fillStyle = T.farWin; c.fillRect(Math.round(xx), Math.round(yy), 1, 2); } });
  }
  // the ground plane, on the game's own plane
  quad(P(A, A), P(B, A), P(B, B), P(A, B), T.snow);
  // faint tile lines every 4 tiles, so the plane reads as the same ground
  c.strokeStyle = T.snowSh; c.lineWidth = 1;
  for (let x = A; x <= B; x += 4) { const p1 = P(x, A), p2 = P(x, B); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.globalAlpha = .35; c.stroke(); c.globalAlpha = 1; }
  for (let y = A; y <= B; y += 4) { const p1 = P(A, y), p2 = P(B, y); c.beginPath(); c.moveTo(p1[0], p1[1]); c.lineTo(p2[0], p2[1]); c.globalAlpha = .35; c.stroke(); c.globalAlpha = 1; }
  // streets behind the lot on both back sides, with a curb
  quad(P(A, -5), P(B, -5), P(B, -1.6), P(A, -1.6), T.street); quad(P(A, -1.6), P(B, -1.6), P(B, -1), P(A, -1), T.curb);
  quad(P(-5, A), P(-1.6, A), P(-1.6, B), P(-5, B), T.street); quad(P(-1.6, A), P(-1, A), P(-1, B), P(-1.6, B), T.curb);
  // rowhouses across the streets: iso boxes with their lit and shaded fronts toward the home
  const house = (x0, y0, x1, y1, h, faceY) => {
    const top = [P(x0, y0, h), P(x1, y0, h), P(x1, y1, h), P(x0, y1, h)];
    quad(P(x1, y0), P(x1, y1), P(x1, y1, h), P(x1, y0, h), T.shade);   // +x face (right front, shade)
    quad(P(x0, y1), P(x1, y1), P(x1, y1, h), P(x0, y1, h), T.lit);     // +y face (left front, lit)
    poly(top, T.roofTop);
    quad(P(x0, y1, h - 3), P(x1, y1, h - 3), P(x1, y1, h), P(x0, y1, h), T.trim);
    quad(P(x1, y0, h - 3), P(x1, y1, h - 3), P(x1, y1, h), P(x1, y0, h), T.trim);
    const floors = Math.floor(h / 30);
    for (let f = 0; f < floors; f++) {
      const z0 = 10 + f * 30;
      if (faceY) for (let u = x0 + .5; u < x1 - .6; u += 1.4) { const lit = T.winLit && rnd() < .5; quad(P(u, y1, z0), P(u + .7, y1, z0), P(u + .7, y1, z0 + 14), P(u, y1, z0 + 14), lit ? T.winLit : T.win); }
      else for (let u = y0 + .5; u < y1 - .6; u += 1.4) { const lit = T.winLit && rnd() < .5; quad(P(x1, u, z0), P(x1, u + .7, z0), P(x1, u + .7, z0 + 14), P(x1, u, z0 + 14), lit ? T.winLit : T.win); }
    }
    if (faceY) quad(P(x1 - 1.2, y1, 0), P(x1 - .6, y1, 0), P(x1 - .6, y1, 18), P(x1 - 1.2, y1, 18), T.door);
    else quad(P(x1, y1 - 1.2, 0), P(x1, y1 - .6, 0), P(x1, y1 - .6, 18), P(x1, y1 - 1.2, 18), T.door);
  };
  // draw back to front: the row across the back-right street (faces +y), then the back-left row (faces +x)
  for (let x = A + 1; x < B - 1; x += 3.2) house(x, -12, x + 3.2, -6, 88 + Math.floor(rnd() * 3) * 10, true);
  for (let y = A + 1; y < B - 1; y += 3.2) house(-12, y, -6, y + 3.2, 88 + Math.floor(rnd() * 3) * 10, false);
  // a street lamp at the corner
  const lp = P(-1.4, -1.4); c.fillStyle = '#3b2a35'; c.fillRect(Math.round(lp[0]), Math.round(lp[1] - 34), 2, 34); c.fillStyle = T.lamp; c.fillRect(Math.round(lp[0]) - 2, Math.round(lp[1] - 38), 6, 5);
  return cv;
}
