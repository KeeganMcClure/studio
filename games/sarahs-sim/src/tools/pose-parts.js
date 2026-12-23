// Clothes marks in the wrong place on a pose part map (Designer mailbox 2026-12-14-sarahs-sim-keegan-pose-specks.md): the
// same rules as tools/fix-pose-parts.py, which fixes them (change both together). The art check runs this on every pose part
// map and fails on any pixel it finds, so an outfit's colors land only on the clothes they belong to.
// find(name, pic, parts, W, H, art): pic and parts are RGBA bytes (W x H); art is the art list. Returns the wrong pixels as
// [x, y] pairs.
const RED = 'r', GREEN = 'g', BLUE = 'b', YELLOW = 'y', MAGENTA = 'm', CYAN = 'c', BLACK = 'k';
const KEYS = { '100': RED, '010': GREEN, '001': BLUE, '110': YELLOW, '101': MAGENTA, '011': CYAN, '000': BLACK };
const PAIRS = ['pose-hug', 'pose-kiss', 'pose-cuddle', 'pose-bed-pair'];
// real bottoms the rules can't tell from a speck: Keegan's far knee in the crouching side poses, cut off from the rest of his
// jeans by his forearm, and the small patch of shorts above a bare knee (Dec 22; boxes [x0, y0, x1, y1], edges included). The same list is in fix-pose-parts.py
const KEEP = { 'pose-litter.keegan.map.side': [[13, 19, 17, 23]], 'pose-litter.keegan.zoom.side': [[27, 39, 34, 46]], 'pose-bowl.keegan.map.side': [[12, 18, 16, 22]],
  'pose-sit-low.keegan-shorts.map.front': [[3, 22, 18, 26]],
  'pose-sit-low.keegan-shorts.zoom.front': [[7, 43, 36, 52]],
  'pose-sit-low.sarah-shorts.map.front': [[4, 23, 17, 26]],
  'pose-sit-low.sarah-shorts.zoom.front': [[8, 44, 36, 53]],
  'pose-sit.sarah-shorts.zoom.front': [[8, 49, 28, 54]],
  'pose-type.keegan-shorts.map.side': [[2, 21, 15, 26]],
  'pose-type.keegan-shorts.zoom.side': [[3, 44, 30, 53]] };
const lum = c => .299 * c[0] + .587 * c[1] + .114 * c[2];
const d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;

function headsFor(art, pid, body, size, view) {
  const hs = (art[pid] || {}).heads || {};
  if (size === 'photo') return [];
  const s = size === 'zoom' ? 2 : size === 'zoom3' ? 3 : 1;
  let boxes;
  if (PAIRS.includes(pid)) { const h = hs['map.' + view] || {}; boxes = ['sarah', 'keegan'].filter(w => h[w]).map(w => h[w]); }
  else { const h = hs[body + '.map.' + view] || (body === 'sarah-skirt' ? hs['sarah.map.' + view] : null); boxes = h ? [h] : []; }
  const sc = b => b ? [b[0] * s, b[1] * s, (b[2] + 1) * s - 1, (b[3] + 1) * s - 1] : null;
  return boxes.map(b => [sc(b.head), sc(b.face)]);
}

function comps(cells, W) {
  const left = new Set(cells.map(([x, y]) => y * W + x)), out = [];
  for (const start of cells) {
    const k0 = start[1] * W + start[0]; if (!left.has(k0)) continue;
    left.delete(k0); const q = [start], c = [start];
    while (q.length) {
      const [x, y] = q.shift();
      for (const [nx, ny] of [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]]) {
        if (nx < 0 || nx >= W) continue;
        const k = ny * W + nx; if (left.has(k)) { left.delete(k); q.push([nx, ny]); c.push([nx, ny]); }
      }
    }
    out.push(c);
  }
  return out.sort((a, b) => b.length - a.length);
}

function find(name, pic, parts, W, H, art) {
  const seg = name.split('.'), pid = seg[0], size = seg[seg.length - 2], view = seg[seg.length - 1], body = seg.length === 4 ? seg[1] : null;
  const lab = new Map(), K = (x, y) => y * W + x;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = K(x, y) * 4; if (!pic[i + 3] || parts[i + 3] <= 127) continue;
    lab.set(K(x, y), KEYS['' + +(parts[i] > 127) + +(parts[i + 1] > 127) + +(parts[i + 2] > 127)]);
  }
  const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? undefined : lab.get(K(x, y));
  const pair = PAIRS.includes(pid), BOTS = pair ? [BLUE, YELLOW] : [BLUE], TOPS = [RED, GREEN];
  const heads = headsFor(art, pid, body, size, view), s = size === 'zoom' ? 2 : size === 'zoom3' || size === 'photo' ? 3 : 1;
  const col = (x, y) => { const i = K(x, y) * 4; return [pic[i], pic[i + 1], pic[i + 2]]; };
  const inbox = (x, y, b) => b && b[0] <= x && x <= b[2] && b[1] <= y && y <= b[3];
  const inHead = (x, y) => heads.some(([h]) => inbox(x, y, h));
  const bad = new Set(), all = [...lab.entries()].map(([k, v]) => [k % W, Math.floor(k / W), v]);
  // 1. the waist
  const split = (xs, T, lo, hi) => {
    let best = null;
    for (let c = lo; c <= hi; c++) {
      const cost = xs.filter(([y, k]) => T.includes(k) !== (y < c)).length, mid = (lo + hi) / 2;
      if (!best || cost < best[0] || (cost === best[0] && Math.abs(c - mid) < Math.abs(best[1] - mid))) best = [cost, c];
    }
    return best[1];
  };
  for (const [T, Bs] of pair ? [[[RED], [BLUE]], [[GREEN], [YELLOW]]] : [[TOPS, BOTS]]) {
    const cols = new Map();
    all.forEach(([x, y, k]) => { if (T.includes(k) || Bs.includes(k)) { if (!cols.has(x)) cols.set(x, []); cols.get(x).push([y, k]); } });
    const mixed = new Map([...cols].filter(([, v]) => v.some(([, k]) => T.includes(k)) && v.some(([, k]) => Bs.includes(k))));
    if (!mixed.size) continue;
    const raw = new Map([...mixed].map(([x, v]) => [x, split(v, T, 0, H)]));
    const waist = new Map([...mixed.keys()].map(x => {
      const w = []; raw.forEach((r, xx) => { if (Math.abs(xx - x) <= 4 * s) mixed.get(xx).forEach(() => w.push(r)); });
      w.sort((a, b) => a - b); return [x, w[Math.floor(w.length / 2)]];
    }));
    const far = (x, y) => Math.abs(y - waist.get(x)) > 2 * s;
    const mean = cs => { cs = cs.filter(c => lum(c) >= 50); return cs.length ? [0, 1, 2].map(i => cs.reduce((t, c) => t + c[i], 0) / cs.length) : null; };
    const pick = (want, side) => { const out = []; mixed.forEach((v, x) => v.forEach(([y, k]) => { if (want.includes(k) && side(x, y) && far(x, y)) out.push(col(x, y)); })); return out; };
    const refT = mean(pick(T, (x, y) => y < waist.get(x))), refB = mean(pick(Bs, (x, y) => y >= waist.get(x)));
    const near = (c, ref) => ref ? d2(c, ref) : 1e9;
    mixed.forEach((v, x) => {
      const c = split(v, T, waist.get(x) - 2 * s, waist.get(x) + 2 * s);
      v.forEach(([y, k]) => {
        if (T.includes(k) === (y < c)) return;
        if (!far(x, y) && Math.abs(y - c) <= 2 * s) {
          const [me, other] = T.includes(k) ? [refT, refB] : [refB, refT];
          if (near(col(x, y), other) >= near(col(x, y), me)) return;
        }
        bad.add(K(x, y));
      });
    });
  }
  for (const B of BOTS) {
    const cells = all.filter(([, , k]) => k === B);
    if (!cells.length) continue;
    // 2. in a head
    cells.forEach(([x, y]) => { if (inHead(x, y)) bad.add(K(x, y)); });
    // 3. small patches away from the legs, or drawn in a color the legs don't use
    const cs = comps(cells.filter(([x, y]) => !bad.has(K(x, y))).map(([x, y]) => [x, y]), W);
    if (!cs.length) continue;
    const tot = cs.reduce((t, c) => t + c.length, 0), big = Math.max(8 * s * s, tot * .12);
    let main = cs.filter(c => c.length >= big).flat(); if (!main.length) main = cs[0];
    const ref = main.map(([x, y]) => col(x, y));
    const x0 = Math.min(...main.map(p => p[0])) - s, x1 = Math.max(...main.map(p => p[0])) + s, y0 = Math.min(...main.map(p => p[1])) - s, y1 = Math.max(...main.map(p => p[1])) + s;
    cs.forEach(c => {
      if (c.length >= big) return;
      if ((KEEP[name] || []).some(b => c.every(([x, y]) => b[0] <= x && x <= b[2] && b[1] <= y && y <= b[3]))) return;   // a real knee
      const away = c.some(([x, y]) => !(x0 <= x && x <= x1 && y0 <= y && y <= y1));
      const off = Math.max(...c.map(([x, y]) => Math.min(...ref.map(r => d2(col(x, y), r))))) > 40 ** 2;
      if (away || off) c.forEach(([x, y]) => bad.add(K(x, y)));
    });
  }
  // 4. tops in a head, but for a collar
  for (const T of TOPS) {
    const shirt = all.filter(([x, y, k]) => k === T && !bad.has(K(x, y)) && !inHead(x, y)).map(([x, y]) => col(x, y));
    comps(all.filter(([x, y, k]) => k === T && !bad.has(K(x, y))).map(([x, y]) => [x, y]), W).forEach(c => {
      const joined = c.some(([x, y]) => !inHead(x, y));
      c.forEach(([x, y]) => {
        if (!inHead(x, y)) return;
        if (!joined || !shirt.length || Math.min(...shirt.map(r => d2(col(x, y), r))) > 24 ** 2) bad.add(K(x, y));
      });
    });
  }
  // 6. skin or hair specks in a shirt: a small patch marked skin or hair, outside the heads, is that top when 60% of its
  // border is one top's marks and it is drawn nearer that top's colors than the real skin's or hair's (in the heads). A patch
  // that only gets there with the outline left out of its border must also be close to the top's colors and not skin-warm
  const warm = c => c[0] - c[2];   // red over blue: skin is warm, a white or grey tee isn't
  const avg = ps => ps.length ? [0, 1, 2].map(i => ps.reduce((t, [x, y]) => t + col(x, y)[i], 0) / ps.length) : null;
  for (const K2 of [MAGENTA, CYAN]) {
    const allk = all.filter(([x, y, k]) => k === K2 && !bad.has(K(x, y))).map(([x, y]) => [x, y]);
    const inK = allk.filter(([x, y]) => inHead(x, y)), kref = avg(inK.length ? inK : allk);
    comps(allk.filter(([x, y]) => !inHead(x, y)), W).forEach(c => {
      if (c.length > 12 * s * s) return;
      const cs = new Set(c.map(([x, y]) => K(x, y))), edge = [];
      c.forEach(([x, y]) => [[x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]].forEach(([nx, ny]) => { if (!(nx >= 0 && ny >= 0 && nx < W && ny < H && cs.has(K(nx, ny)))) edge.push(at(nx, ny)); }));
      const inner = edge.filter(v => v !== undefined && v !== BLACK);   // the border without the outline and the empty around it
      for (const T of TOPS) {
        const tref = avg(all.filter(([x, y, k]) => k === T && !bad.has(K(x, y))));
        if (!tref || !kref) continue;
        const near = ([x, y]) => d2(col(x, y), tref) < d2(col(x, y), kref);
        const close = ([x, y]) => { const v = col(x, y); return near([x, y]) && d2(v, tref) < 48 * 48 && 2 * Math.abs(warm(v) - warm(tref)) < Math.abs(warm(v) - warm(kref)); };
        const share = (e) => e.filter(v => v === T).length >= .6 * e.length;
        if ((share(edge) && c.every(near)) || (inner.length && share(inner) && c.every(close))) c.forEach(([x, y]) => bad.add(K(x, y)));
      }
    });
  }
  // 5. holes in the legs
  all.forEach(([x, y, k]) => {
    if (TOPS.includes(k) || BOTS.includes(k) || bad.has(K(x, y))) return;
    const c = col(x, y); if (lum(c) < 50 || c[2] - c[0] < 15) return;
    const nb = []; for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) if (dx || dy) nb.push(at(x + dx, y + dy));
    if (BOTS.some(B => nb.filter(v => v === B).length >= 5)) bad.add(K(x, y));
  });
  return [...bad].map(k => [k % W, Math.floor(k / W)]);
}

module.exports = { find };
