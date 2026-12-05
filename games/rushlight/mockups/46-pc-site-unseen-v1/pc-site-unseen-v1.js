// Rushlight PC rework: walking a site unseen, mockup v1 (Dec 5, 2026). Built on the approved grid fight mockup (45).
// The squad has come onto Pell's camp unseen (bible World and contracts, Sites are battlefields): each cousin's sight is shaded red,
// and Shift-click is moving the whole squad toward the hut. Grid fight mockup notes follow.
// Art pick (Keegan, Dec 5): the pixel look on a bigger canvas, 640 × 360, scaled up crisp (3× on a 1920 × 1080 screen).
// Scene: Pell's charcoal camp (bible World and contracts, People jobs; spec 006 D2), the cousins' fight, round 2, the company's turn.
// Fighters are the approved folk front views (species-art, mockup 38) rasterized at design size (34 × 50) on 32 px tiles:
// about twice the phone map sprite (14 × 26 on 16 px tiles). Portraits are the approved 64 × 64 heads at 1×.
// The grid view, turn order, cover and the action bar are placeholders for questions not yet asked (change map, Open questions).
(function () {
  const W = 640, H = 360, T = 32, COLS = 20, ROWS = 9, Z = 3;
  const X = StudioPix, mix = X.mix, ramp = X.ramp;
  const PAL = { peat: '#1c1814', soot: '#2c2621', duskD: '#3b4757', dusk: '#5c6c7c', moss: '#56623a', rust: '#9a4528', tallow: '#d9b45a', straw: '#c8a552', bone: '#e6dcc4', ash: '#857e72', blood: '#5e1a18', card: '#231e1a', cardOn: '#3b3229', line: '#4d4134' };
  const IK = { peat: '#1c1814', soot: '#2c2621', rust: '#76331d', moss: '#4e5a24', dim: '#5a4a3a' };
  const art = document.createElement('canvas'); art.width = W; art.height = H;
  const a = art.getContext('2d'); a.imageSmoothingEnabled = false;
  let seed = 1796; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const R = (x, y, w, h, c) => { a.fillStyle = c; a.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h)); };
  const P = (x, y, c) => R(x, y, 1, 1, c);
  const blit = (G, x, y) => a.drawImage(G.canvas ? G.canvas(1) : G, Math.round(x), Math.round(y));

  // ---------------- the ground: leaf litter over trodden mud, lit from the upper left ----------------
  const GROUND = ['#6e5a3c', '#5e4c32', '#4e3e2a', '#7a6544'];
  for (let y = 0; y < 300; y++) for (let x = 0; x < W; x++) {
    const n = Math.sin(x * .05 + y * .03) + Math.sin(x * .013 - y * .041) * 1.4 + rnd() * .9;
    const light = (1 - x / W) * .35 + (1 - y / 300) * .2;
    let c = n > 1.3 ? GROUND[3] : n > .2 ? GROUND[0] : n > -.9 ? GROUND[1] : GROUND[2];
    c = mix(c, '#c89a5a', light * .25);
    P(x, y, c);
  }
  // trodden mud lane from the bottom left to the hut, and the clearing round the fire
  const mudAt = (x, y) => { const t = Math.abs((y - 300) + (x - 40) * .52); return t < 26 + Math.sin(x * .08) * 5; };
  for (let y = 0; y < 300; y++) for (let x = 0; x < W; x++) {
    const fire = Math.hypot((x - 488) / 1.4, y - 172) < 52 + Math.sin(x * .3) * 3;
    if (mudAt(x, y) || fire) { const r = rnd(); P(x, y, r < .08 ? '#3e3024' : r < .5 ? '#5a4632' : '#524030'); }
  }
  // fallen leaves: oak and birch, rust and gold, a few still green
  const LEAF = ['#b8582a', '#d07a3a', '#c8a552', '#8a3a22', '#e0a050', '#6a7a3a'];
  for (let i = 0; i < 2600; i++) {
    const x = rnd() * W, y = rnd() * 296; if (mudAt(x, y) && rnd() < .9) continue;
    const edge = Math.min(x, W - x, y * 2.2, 296 - y) / 160; if (rnd() < Math.min(.85, edge)) continue;
    const c = LEAF[(rnd() * LEAF.length) | 0], s = rnd(), d = mix(c, '#1c1814', .35), l = mix(c, '#fff0c8', .25);
    if (s < .5) { R(x, y, 2, 1, c); P(x, y + 1, d); P(x + 1, y - 1, l); } else { R(x, y, 3, 2, c); P(x, y, l); P(x + 2, y + 1, d); P(x + 1, y + 2, d); P(x + 3, y, d); }
  }
  // moss and dark leaf mould under the trees
  for (let i = 0; i < 26; i++) { const cx = rnd() < .5 ? rnd() * 120 : 520 + rnd() * 120, cy = rnd() * 290, rx = 6 + rnd() * 14, ry = 3 + rnd() * 5;
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1 && rnd() < .7) P(cx + x, cy + y, rnd() < .5 ? '#4e5a2c' : '#5a6a32'); }
  // puddles in the lane that catch the sky
  [[96, 262, 18, 5], [190, 214, 12, 4], [300, 160, 9, 3]].forEach(([cx, cy, rx, ry]) => {
    for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) P(cx + x, cy + y, y < 0 ? '#8a9cb4' : '#5c6c7c');
    R(cx - rx + 2, cy - ry, rx, 1, '#c8d4e0'); R(cx - rx + 1, cy + ry, rx * 2 - 2, 1, '#3e3024');
  });
  // grass tufts along the edges
  for (let i = 0; i < 160; i++) {
    const x = rnd() * W, y = rnd() * 296; if (mudAt(x, y)) continue;
    const g = ramp('#6a7a3a', '#c8d49a');
    P(x, y, g[2]); P(x + 1, y - 1, g[1]); P(x - 1, y - 1, g[2]); P(x + 2, y - 2, g[0]); P(x, y - 2, g[1]);
  }

  // ---------------- the grid: a faint chalk dot at every corner, so the squares read without a net over the art ----------------
  for (let r = 0; r <= ROWS; r++) for (let c = 0; c <= COLS; c++) { P(c * T, r * T, 'rgba(230,220,196,.22)'); }

  // ---------------- props, drawn with the studio pixel grid (four-tone volume, the selective outline) ----------------
  const EARTH = ramp('#5a4632', '#a88a5e'), TURF = ramp('#4e5a2c', '#a4b07a'), CHAR = ramp('#2e2a26', '#6a625a');
  const BARK = ramp('#5a4030', '#a07a5a'), LOGE = ramp('#c8a06a', '#f2dcb4'), THATCH = ramp('#a88a4a', '#f0d898'), WATTLE = ramp('#8a7458', '#d8c4a0');
  const shadow = (cx, cy, rx, ry, k = .32) => { for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) { a.fillStyle = `rgba(20,14,10,${k})`; a.fillRect(Math.round(cx + x), Math.round(cy + y), 1, 1); } };

  // a charcoal clamp: a turf-capped earth mound, a vent at the top with smoke (full cover, 2 × 2 tiles)
  function clamp(tx, ty, lit) {
    const ox = tx * T, oy = ty * T; shadow(ox + 36, oy + 56, 34, 9);
    const G = X.grid(68, 60, 1);
    G.vol(34, 40, 31, 19, EARTH, { clump: 1 });
    G.vol(34, 32, 26, 14, TURF, { fur: 13, clump: 1 });
    G.vol(30, 24, 7, 3, CHAR, {});
    for (let i = 0; i < 6; i++) G.vol(10 + i * 10, 48 + (i % 2) * 3, 3, 2, CHAR, { dark: 1 });
    G.rim(.35).outline(c => mix(c, '#1c1814', .55));
    blit(G, ox, oy - 4);
    if (lit) for (let i = 0; i < 4; i++) { P(ox + 30 + i, oy + 20, '#ff9a3a'); }
    // smoke: soft grey puffs drifting right on the breeze
    if (lit) for (let i = 0; i < 9; i++) { const sx = ox + 30 + i * 4 + Math.sin(i) * 2, sy = oy + 14 - i * 7, r = 3 + i * .9;
      for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) { a.fillStyle = `rgba(${200 - i * 6},${196 - i * 6},${190 - i * 6},${.42 - i * .04})`; a.fillRect(Math.round(sx + x), Math.round(sy + y), 1, 1); } }
  }
  // a woodpile: split logs stacked three high under a lean of bark (half cover, 2 × 1 tiles)
  function woodpile(tx, ty) {
    const ox = tx * T, oy = ty * T; shadow(ox + 32, oy + 28, 31, 6);
    const G = X.grid(66, 34, 1);
    G.vol(33, 22, 30, 9, BARK, { clump: 1 });
    for (let row = 0; row < 3; row++) for (let i = 0; i < 6 - row; i++) {
      const cx = 8 + i * 10 + row * 5, cy = 26 - row * 7;
      G.vol(cx, cy, 4.6, 4, BARK, {}); G.vol(cx - .5, cy - .2, 3, 2.6, LOGE, {}); G.p(cx - 1, cy - 1, '#8a6a44');
    }
    G.rim(.3).outline(c => mix(c, '#1c1814', .55));
    blit(G, ox - 1, oy - 6);
  }
  // Pell's hut: wattle walls, a heavy thatch with a smoke hole, a hide over the door
  function hut(tx, ty) {
    const ox = tx * T, oy = ty * T, w = 136; shadow(ox + 70, oy + 92, 70, 10);
    const G = X.grid(w + 8, 100, 1);
    G.r(12, 46, w - 16, 44, WATTLE[1]);
    for (let y = 48; y < 90; y += 4) for (let x = 12; x < w - 4; x += 2) G.p(x + (y % 8 ? 1 : 0), y, WATTLE[2]);
    for (let x = 18; x < w - 4; x += 14) G.r(x, 46, 3, 44, BARK[1]);
    G.r(12, 46, 4, 44, WATTLE[0]); G.r(w - 8, 46, 4, 44, WATTLE[2]);
    G.r(58, 60, 22, 30, '#2a1e16'); G.r(60, 62, 18, 28, '#4a3426'); G.line(60, 62, 77, 89, '#6a4a32'); G.r(58, 60, 22, 2, BARK[2]);
    G.tri([[2, 52], [w / 2 + 4, 0], [w + 6, 52]], THATCH[1]);
    G.tri([[w / 2 + 4, 0], [w + 6, 52], [w / 2 + 4, 52]], THATCH[2]);
    for (let i = 0; i < 40; i++) { const x = 6 + i * 3.4, y0 = 52 - Math.abs(x - w / 2 - 4) * .0; G.line(x, 50, x + 1, 55, i % 3 ? THATCH[2] : THATCH[3]); }
    for (let y = 8; y < 50; y += 5) { const hw = (y / 52) * (w / 2 + 2); G.line(w / 2 + 4 - hw, y, w / 2 + 4 + hw, y, THATCH[y % 10 ? 0 : 2]); }
    G.r(w / 2, 4, 8, 4, '#2a1e16');
    G.rim(.3).outline(c => mix(c, '#1c1814', .55));
    blit(G, ox - 4, oy - 4);
    // a thread of smoke from the roof and a pelt drying on the wall
    for (let i = 0; i < 7; i++) { const r = 2 + i * .7, sx = ox + 70 + i * 3, sy = oy - 6 - i * 6; for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r) { a.fillStyle = `rgba(190,186,180,${.34 - i * .04})`; a.fillRect(Math.round(sx + x), Math.round(sy + y), 1, 1); } }
    R(ox + 26, oy + 54, 12, 14, '#7a5a3a'); R(ox + 27, oy + 55, 10, 12, '#9a7450'); R(ox + 30, oy + 68, 6, 4, '#7a5a3a');
  }
  // a fire pit with a ring of stones and two log seats
  function firepit(tx, ty) {
    const cx = tx * T + 16, cy = ty * T + 18; shadow(cx, cy + 4, 15, 5, .25);
    const ST = ramp('#7a766e', '#d8d2c4');
    for (let i = 0; i < 10; i++) { const an = i / 10 * Math.PI * 2; const G = X.grid(8, 7, 1); G.vol(4, 3.5, 3.2, 2.6, ST, {}); G.outline(c => mix(c, '#1c1814', .55)); blit(G, cx + Math.cos(an) * 11 - 4, cy + Math.sin(an) * 6 - 3); }
    R(cx - 6, cy - 3, 12, 6, '#2e2a26');
    [['#ff9a3a', 0, 0, 3, 4], ['#ffd27a', -1, -2, 2, 3], ['#e0582a', 3, 1, 2, 2], ['#e0582a', -4, 1, 2, 2], ['#fff0c8', 0, -1, 1, 1]].forEach(([c, x, y, w, h]) => R(cx + x - 1, cy + y - 2, w, h, c));
    // firelight on the ground
    for (let y = -26; y <= 26; y++) for (let x = -40; x <= 40; x++) { const d = Math.hypot(x / 40, y / 26); if (d < 1) { a.fillStyle = `rgba(255,170,80,${(1 - d) * .16})`; a.fillRect(cx + x, cy + y, 1, 1); } }
  }
  function seatlog(px, py) { const G = X.grid(30, 12, 1); G.vol(15, 6, 13, 4.5, BARK, { clump: 1 }); G.vol(26, 6, 3, 4, LOGE, {}); G.rim(.3).outline(c => mix(c, '#1c1814', .55)); shadow(px + 15, py + 10, 14, 3, .25); blit(G, px, py); }
  function stump(px, py) { const G = X.grid(20, 18, 1); G.r(3, 6, 14, 10, BARK[1]); G.r(3, 6, 4, 10, BARK[0]); G.r(13, 6, 4, 10, BARK[2]); G.vol(10, 6, 7, 3, LOGE, {}); G.p(10, 6, '#8a6a44'); G.p(8, 5, '#8a6a44'); G.rim(.3).outline(c => mix(c, '#1c1814', .55)); shadow(px + 10, py + 16, 10, 3, .25); blit(G, px, py); }
  function barrow(px, py) { const G = X.grid(40, 26, 1); G.r(6, 6, 26, 10, BARK[1]); G.r(6, 6, 26, 2, BARK[0]); G.r(6, 14, 26, 2, BARK[2]); G.line(30, 12, 39, 16, BARK[2]); G.line(30, 9, 39, 13, BARK[1]);
    G.vol(8, 19, 5, 5, ramp('#4a4036', '#9a8a70'), {}); G.vol(8, 19, 2, 2, BARK, {}); G.r(14, 4, 14, 3, '#2e2a26'); G.r(16, 3, 4, 2, '#3e3832'); G.rim(.3).outline(c => mix(c, '#1c1814', .55)); shadow(px + 22, py + 24, 18, 4, .25); blit(G, px, py); }

  // trees: autumn oaks and a birch along the top and left edges, canopies hanging in over the clearing
  function tree(px, py, k, leaves) {
    const trunk = k === 'birch' ? ramp('#d8d2c4', '#ffffff') : BARK;
    shadow(px + 4, py + 2, 22, 7, .28);
    const G = X.grid(16, 44, 1); G.r(3, 0, 10, 44, trunk[1]); G.r(3, 0, 3, 44, trunk[0]); G.r(10, 0, 3, 44, trunk[2]);
    if (k === 'birch') for (let y = 2; y < 44; y += 5) G.r(5 + (y % 3), y, 4, 1, '#2e2a26'); else for (let y = 4; y < 44; y += 7) G.line(6, y, 8, y + 4, trunk[3]);
    G.r(0, 40, 16, 4, trunk[1]); G.r(0, 40, 4, 4, trunk[0]);
    G.rim(.3).outline(c => mix(c, '#1c1814', .55)); blit(G, px - 8, py - 44);
    const L = ramp(leaves, mix(leaves, '#fff0c8', .6));
    const C = X.grid(80, 60, 1);
    [[40, 34, 26, 18], [22, 30, 16, 14], [58, 28, 17, 14], [40, 18, 20, 13], [28, 44, 14, 9], [54, 44, 14, 9]].forEach(([x, y, rx, ry]) => C.vol(x, y, rx, ry, L, { fur: 15, clump: 1 }));
    C.rim(.4).outline(c => mix(c, '#1c1814', .55)); blit(C, px - 40, py - 92);
  }

  // ---------------- lay out the camp ----------------
  // draw back to front by where each thing meets the ground
  const scene = [
    [62, () => tree(40, 62, 'oak', '#8a3a22')], [52, () => tree(126, 52, 'oak', '#b8582a')], [60, () => tree(190, 60, 'birch', '#d0a040')],
    [56, () => tree(410, 56, 'oak', '#c8a552')], [64, () => tree(496, 64, 'oak', '#8a3a22')], [50, () => tree(584, 50, 'birch', '#d0a040')],
    [150, () => tree(8, 150, 'oak', '#c8a552')], [262, () => tree(14, 262, 'birch', '#b8582a')], [196, () => tree(628, 196, 'oak', '#b8582a')],
    [96, () => hut(7, 0)], [128, () => clamp(13, 2, true)], [128, () => clamp(1, 2, false)],
    [160, () => woodpile(11, 4)], [224, () => woodpile(4, 6)],
    [192, () => firepit(16, 5)], [170, () => seatlog(15 * T + 2, 4 * T + 22)], [214, () => seatlog(17 * T + 6, 6 * T + 4)],
    [246, () => stump(9 * T + 6, 7 * T + 6)],
  ].sort((u, v) => u[0] - v[0]);
  scene.forEach(f => f[1]());
  // Pell's snares: frogs on a line between two pegs (a sign, already read)
  R(11 * T + 4, 7 * T + 20, 40, 1, '#c8b08a'); [0, 39].forEach(d => R(11 * T + 4 + d, 7 * T + 16, 2, 6, BARK[2]));
  [10, 20, 30].forEach(d => { R(11 * T + 4 + d, 7 * T + 21, 3, 4, '#5a6a32'); P(11 * T + 5 + d, 7 * T + 22, '#8a9a5a'); });

  // ---------------- what the cousins can see: shaded red, edged in rust ----------------
  const blocked = new Set(['13,2', '14,2', '13,3', '14,3', '1,2', '2,2', '1,3', '2,3', '11,4', '12,4', '4,6', '5,6', '16,5', '9,7', '0,4', '0,8', '19,6']);
  for (let c = 0; c < 20; c++) for (let r = 0; r < 2; r++) blocked.add(c + ',' + r);
  for (let c = 7; c < 12; c++) blocked.add(c + ',2');
  const tall = new Set(['13,2', '14,2', '13,3', '14,3', '1,2', '2,2', '1,3', '2,3', '16,5']); for (let c = 7; c < 12; c++) tall.add(c + ',2');
  const sees = (ec, er, range, ok) => { const m = new Set(); for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
      const k = c + ',' + r; if (blocked.has(k) || Math.abs(c - ec) + Math.abs(r - er) > range || (c === ec && r === er) || !ok(c, r)) continue;
      let clear = true; for (let t = .1; t < .95; t += .05) { const sc = Math.round(ec + (c - ec) * t), sr = Math.round(er + (r - er) * t); if (tall.has(sc + ',' + sr)) { clear = false; break; } }
      if (clear) m.add(k); } return m; };
  const seen = new Set([...sees(12, 3, 5, (c, r) => c <= 13 && r >= 3), ...sees(17, 4, 4, (c, r) => c <= 17 && r >= 3)]);
  a.fillStyle = 'rgba(200,70,50,.16)'; seen.forEach(k => { const [c, r] = k.split(',').map(Number); a.fillRect(c * T + 1, r * T + 1, T - 1, T - 1); });
  seen.forEach(k => { const [c, r] = k.split(',').map(Number);
    [[0, -1, 0, 0, T, 1], [0, 1, 0, T - 1, T, 1], [-1, 0, 0, 0, 1, T], [1, 0, T - 1, 0, 1, T]].forEach(([dc, dr, x, y, w, h]) => { if (!seen.has((c + dc) + ',' + (r + dr))) R(c * T + x, r * T + y, w, h, 'rgba(224,110,80,.8)'); }); });
  // a small eye over each cousin's head shows which way he's looking
  // ---------------- the squad's move: three ghost rings where Shift-click sends them, a dotted path from each ----------------
  const dest = [[7, 5], [6, 6], [7, 6]], from = [[3, 7], [2, 8], [4, 8]];
  from.forEach(([c0, r0], i) => { const [c1, r1] = dest[i]; for (let k = 0; k <= 40; k++) { if (k % 4 > 1) continue; const t = k / 40; R(c0 * T + 15 + (c1 - c0) * T * t, r0 * T + 26 + (r1 - r0) * T * t, 2, 2, 'rgba(240,210,120,.85)'); } });
  dest.forEach(([c, r]) => { const fx = c * T + 16, fy = r * T + 28; for (let an = 0; an < Math.PI * 2; an += .02) if (Math.sin(an * 10) > -.2) P(fx + Math.cos(an) * 13, fy + Math.sin(an) * 4.6, '#ffe9a8'); R(c * T + 1, r * T + 1, T - 1, T - 1, 'rgba(217,180,90,.14)'); });
  // the square under the cursor, and the half cover shields the woodpile gives there
  R(7 * T, 5 * T, T, 1, '#ffe9a8'); R(7 * T, 6 * T - 1, T, 1, '#ffe9a8'); R(7 * T, 5 * T, 1, T, '#ffe9a8'); R(8 * T - 1, 5 * T, 1, T, '#ffe9a8');
  function shield(px, py, full) { R(px, py, 7, 6, '#1c1814'); R(px + 1, py + 1, 5, 4, full ? '#d9b45a' : '#857e72'); R(px + 2, py + 6, 3, 1, '#1c1814'); P(px + 3, py + 7, '#1c1814');
    R(px + 2, py + 2, 3, 1, '#1c1814'); if (full) R(px + 2, py + 4, 3, 1, '#1c1814'); }
  shield(4 * T + 12, 7 * T + 2, false); shield(5 * T + 12, 7 * T + 2, false);

  // ---------------- the fighters ----------------
  RLSP.front('fox', 'bandit', {}); // warm the cache
  const units = [
    { k: 'badger', role: 'merc2', look: { neck: 1, shade: 1 }, c: 2, r: 8, side: 'us', hp: .8 },
    { k: 'mouse', role: 'merc3', look: { neck: 2 }, c: 4, r: 8, side: 'us', hp: 1 },
    { k: 'hare', role: 'merc1', look: { neck: 0, mark: 2 }, c: 3, r: 7, side: 'us', hp: .55, sel: true },
    { k: 'rat', role: 'bandit', look: { neck: 1, mark: 1 }, c: 12, r: 3, side: 'foe', hp: 1, eye: -1 },
    { k: 'hedgehog', role: 'bandit', look: { neck: 2, shade: 0 }, c: 17, r: 4, side: 'foe', hp: 1, eye: -1 },
  ].sort((u, v) => u.r - v.r);
  units.forEach(u => {
    const fx = u.c * T + 16, fy = u.r * T + 28;
    // the base: a ring on the square, tallow for the company, rust for the foe
    const ring = u.side === 'us' ? (u.sel ? '#ffe9a8' : '#d9b45a') : '#c0583a';
    shadow(fx, fy, 12, 4, .45);
    for (let an = 0; an < Math.PI * 2; an += .02) { const x = fx + Math.cos(an) * 13, y = fy + Math.sin(an) * 4.6; if (u.side === 'us' || Math.sin(an * 6) > -.3) P(x, y, ring); }
    if (u.sel) for (let an = 0; an < Math.PI * 2; an += .02) P(fx + Math.cos(an) * 14, fy + Math.sin(an) * 5.6, 'rgba(255,233,168,.5)');
    const s = RLSP.front(u.k, u.role, u.look); a.drawImage(s, Math.round(fx - 16), Math.round(fy - 49));
    // health: a short bar over the head; foes show no numbers until Identified (Carried rules, Enemies)
    const by = fy - 56, bw = 22; R(fx - bw / 2 - 1, by - 1, bw + 2, 5, '#1c1814'); R(fx - bw / 2, by, bw, 3, '#3a2e26');
    R(fx - bw / 2, by, Math.round(bw * u.hp), 3, u.side === 'us' ? '#8aa050' : '#c0583a'); R(fx - bw / 2, by, Math.round(bw * u.hp), 1, u.side === 'us' ? '#c8d49a' : '#e0905e');
    if (u.eye) { const ex = fx - 4, ey = fy - 66; R(ex - 1, ey - 1, 11, 7, '#1c1814'); R(ex, ey, 9, 5, '#e0905e'); R(ex + 1, ey + 1, 7, 3, '#f2dcc4'); R(ex + 3, ey + 1, 3, 3, '#1c1814'); P(ex + 3, ey + 1, '#5e1a18'); }
    if (u.target) { // the reticle: four corner brackets
      const x0 = fx - 18, y0 = fy - 52, x1 = fx + 17, y1 = fy + 6, c = '#ffe9a8';
      [[x0, y0, 1, 1], [x1, y0, -1, 1], [x0, y1, 1, -1], [x1, y1, -1, -1]].forEach(([x, y, sx, sy]) => { R(sx > 0 ? x : x - 5, y, 6, 2, '#1c1814'); R(x, sy > 0 ? y : y - 5, 2, 6, '#1c1814'); R(sx > 0 ? x : x - 4, y, 5, 1, c); R(x, sy > 0 ? y : y - 4, 1, 5, c); });
    }
  });

  // afternoon light: warm from the upper left, a cool edge to the lower right, and a vignette
  const lg = a.createLinearGradient(0, 0, W, 300); lg.addColorStop(0, 'rgba(255,214,140,.16)'); lg.addColorStop(.6, 'rgba(255,214,140,0)'); lg.addColorStop(1, 'rgba(40,50,80,.22)');
  a.fillStyle = lg; a.fillRect(0, 0, W, 300);
  const vg = a.createRadialGradient(W / 2, 150, 120, W / 2, 150, 400); vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(14,10,8,.5)'); a.fillStyle = vg; a.fillRect(0, 0, W, 300);

  // ---------------- the HUD (dark cards like the battle, parchment for the hit card) ----------------
  function card(x, y, w, h, on) { R(x, y, w, h, '#1c1814'); R(x + 1, y + 1, w - 2, h - 2, on ? PAL.cardOn : PAL.card); R(x + 1, y + 1, w - 2, 1, '#4d4134'); R(x + 2, y + 2, w - 4, h - 4, 'rgba(0,0,0,0)'); }
  function parch(x, y, w, h) {
    R(x - 1, y - 1, w + 2, h + 2, '#1c1814');
    for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) { const e = Math.min(xx, yy, w - 1 - xx, h - 1 - yy); const n = rnd();
      let c = mix('#e8d8b0', '#c8b088', (yy / h) * .5 + n * .12); if (e < 3) c = mix(c, '#8a6a44', (3 - e) / 3 * .55); P(x + xx, y + yy, c); }
    R(x + 3, y + 3, w - 6, 1, '#5a3e2b'); R(x + 3, y + h - 4, w - 6, 1, '#5a3e2b'); R(x + 3, y + 3, 1, h - 6, '#5a3e2b'); R(x + w - 4, y + 3, 1, h - 6, '#5a3e2b');
  }
  function bar(x, y, w, k, c, c2) { R(x - 1, y - 1, w + 2, 6, '#1c1814'); R(x, y, w, 4, '#3a2e26'); R(x, y, Math.round(w * k), 4, c); R(x, y, Math.round(w * k), 1, c2); }
  // bottom bar
  R(0, 300, W, 60, '#14110e'); R(0, 300, W, 1, '#4d4134'); R(0, 301, W, 1, '#2c2621');
  // the selected merc: portrait on its lit backing, name, trade, bars
  card(6, 304, 196, 52, true);
  const por = RLSP.portrait('hare', { neck: 0, mark: 2 }, 1); a.drawImage(por, 0, 8, 64, 48, 9, 307, 64, 46);
  R(9, 307, 64, 1, '#1c1814');
  bar(98, 331, 70, .55, '#c0583a', '#e0905e'); bar(98, 340, 70, .7, '#5c7c9c', '#a4bcd4'); bar(98, 349, 70, .62, '#a0306a', '#e070b0');
  // the action bar
  const acts = [['1', 'SHOOT', true], ['2', 'SKILLS'], ['3', 'ITEMS'], ['4', 'GUARD'], ['5', 'OVERWATCH']];
  acts.forEach(([k, n, on], i) => { on = false; const x = 210 + i * 58; card(x, 304, 54, 34, on); if (on) { R(x, 304, 54, 1, '#ffe9a8'); R(x, 337, 54, 1, '#ffe9a8'); R(x, 304, 1, 34, '#ffe9a8'); R(x + 53, 304, 1, 34, '#ffe9a8'); }
    R(x + 4, 307, 9, 9, '#1c1814'); R(x + 5, 308, 7, 7, on ? '#d9b45a' : '#5a4a3a'); });
  // action points for this turn (placeholder for the actions-per-turn question): two pips
  // end turn
  card(210, 341, 286, 15, false);
  // the other two mercs
  [['badger', { neck: 1 }, .8, 1, .9], ['mouse', { neck: 2 }, 1, .5, .75]].forEach(([k, l, h1, w1, s1], i) => {
    const x = 504, y = 304 + i * 27; card(x, y, 130, 25, false);
    const pp = RLSP.portrait(k, l, 1); a.drawImage(pp, 12, 8, 42, 40, x + 2, y + 2, 22, 21);
    bar(x + 28, y + 17, 30, h1, '#c0583a', '#e0905e'); bar(x + 62, y + 17, 30, w1, '#5c7c9c', '#a4bcd4'); bar(x + 96, y + 17, 30, s1, '#a0306a', '#e070b0');
  });
  // top left: the round and whose turn it is; top right: the place card
  card(6, 6, 206, 30, false);
  card(468, 6, 166, 30, false);
  // the hit card beside the target (parchment, the menu surface)
  parch(478, 206, 154, 86);
  // a wax seal on the hit card's corner, as on the menus
  const SEAL = ramp('#8a2a22', '#e07060'); const sg = X.grid(14, 14, 1); sg.vol(7, 7, 6, 6, SEAL, {}); sg.vol(7, 7, 3, 3, SEAL, { dark: 1 }); sg.rim(.4).outline(c => mix(c, '#1c1814', .55)); blit(sg, 622, 200);


  // ---------------- scale up crisp, then the words at full resolution (VT323 and Press Start 2P, the game's fonts) ----------------
  const out = document.getElementById('c'); out.width = W * Z; out.height = H * Z;
  const o = out.getContext('2d'); o.imageSmoothingEnabled = false; o.drawImage(art, 0, 0, W * Z, H * Z);
  const t = (s, x, y, size, c, font = 'VT323', align = 'left') => { o.font = `${size * Z}px "${font}"`; o.textAlign = align; o.textBaseline = 'top';
    o.fillStyle = '#1c1814'; if (c !== '#1c1814' && c !== '#2c2621' && c !== '#76331d' && c !== '#5a4a3a' && c !== '#4e5a24') o.fillText(s, x * Z + Z, y * Z + Z); o.fillStyle = c; o.fillText(s, x * Z, y * Z); };
  t('UNSEEN', 12, 10, 8, PAL.tallow, 'Press Start 2P'); t('No fight yet  ·  moving the squad', 12, 21, 13, PAL.bone);
  t("PELL'S CAMP", 474, 10, 8, PAL.tallow, 'Press Start 2P'); t('Day 6 · afternoon · 41 groats', 474, 21, 13, PAL.bone);
  t('WENZEL', 80, 308, 8, PAL.bone, 'Press Start 2P'); t('Hare · Crossbowman · L3', 80, 317, 13, '#c8bca4');
  acts.forEach(([k, n, on], i) => { on = false; const x = 210 + i * 58; t(k, x + 8.5, 307, 9, on ? '#1c1814' : PAL.bone, 'VT323', 'center'); t(n, x + 27, 322, n.length > 6 ? 11 : 13, on ? PAL.tallow : PAL.bone, 'VT323', 'center'); });
  t('Click: move Wenzel  ·  Shift-click: move the squad', 353, 343, 12, '#c8bca4', 'VT323', 'center');
  t('HEDDA', 532, 305, 12, PAL.bone); t('Halberdier', 562, 305, 12, '#a89c84');
  t('PIM', 532, 332, 12, PAL.bone); t('Barber-surgeon', 552, 332, 12, '#a89c84');
  // hit card
  const hx0 = 486; t('UNSEEN', hx0, 212, 8, IK.moss, 'Press Start 2P'); t("Pell's cousins can't see you", hx0, 222, 12, IK.soot);
  t('Red squares: they see in', hx0, 236, 12, IK.peat); t('Step in: roll Stealth', hx0, 247, 12, IK.dim); t('Loud: the fight starts', hx0, 258, 12, IK.dim);
  t('Strike first: your turn', hx0, 273, 12, IK.moss);
  // small HP/WP/SAN labels
  [['HP', 331, '6/11'], ['WP', 340, '7/10'], ['SAN', 349, '38/60']].forEach(([s, y, v]) => { t(s, 80, y - 3, 11, PAL.bone); t(v, 197, y - 3, 11, PAL.bone, 'VT323', 'right'); });
})();
