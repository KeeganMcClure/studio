// The PixelLab art checks (spec 012, part H), run by npm run check after the main checks (which run once in each art mode):
//   1. the art list: every listed file exists; each part map matches its picture's size and transparency; every part-map color
//      is in the key and named in parts; each part name is one the game uses for that id; each id exists in the game; turning
//      pieces have 2 or 4 views; anchors are set; each id has a recipe; nothing is listed without an approved date
//   1c. pose part maps: each outfit color only on its own clothes (tools/pose-parts.js; Keegan, Dec 14)
//   2. recolor: every converted piece with each swatch, two paint colors per part and each pattern on each part that takes one,
//      at all 4 turns, props on and off: a recolorable part must change, a fixed part must not, and the picture may not spill
//      more than 10% past the code drawing's bounds
//   3. people: every converted layer on each body that has pictures, in every view, at both sizes, with 3 skin tones, 3 hair
//      shades with highlights on and off, a hat and a patterned top with a print: no missing view, no empty layer
//   4. fallback: one picture taken out of the list draws in code with no error
//   5. old saves: every save in test-saves/ loads in both art modes with every piece in the same place, turn and colors
//   5d. the moving pieces: sway, steam, tick and twinkle on their pictures
//   6. size: the bundle's size and the art's share
// Until the art threads deliver, the list is empty: checks 2 to 4 also run on a made-up test picture (built here, never part of
// the game), so the pipeline itself is proven before any real picture arrives.
// Usage: node tools/build.js && node tools/art-check.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const { artFiles, readList } = require('./art-files.js');
const ROOT = path.join(__dirname, '..');
const ART = path.join(ROOT, '..', 'assets', 'pixellab');
// served over http, as on the web: from a file:// page the browser won't load the real songs (Dec 22)
let url;
const DIST = path.join(ROOT, 'dist'), TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.css': 'text/css', '.mp3': 'audio/mpeg' };
const server = require('http').createServer((req, res) => {
  const file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
  if (!file.startsWith(DIST + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
});
const KINDS = ['piece', 'prop', 'texture', 'door', 'window', 'stair', 'body', 'head', 'hair', 'cloth', 'pose', 'face', 'cat', 'cat-extra', 'figure', 'face-box', 'plant', 'scene', 'minigame'];   // minigame: the cooking pictures (Dec 6), drawn as delivered

let failed = 0;
const report = (name, bad) => { console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}`); bad.forEach(p => console.log('     - ' + p)); failed += bad.length; };

(async () => {
  const list = readList(path.join(ART, 'art.json'));   // under the game's ids (tools/art-files.js, ALIAS)
  const ids = list ? Object.keys(list) : [];
  console.log(`Art list: ${ids.length} entries`);

  // ---------- 1a. the art list, on disk ----------
  {
    const bad = [];
    if (!list) bad.push('assets/pixellab/art.json is missing');
    const folders = fs.existsSync(ART) ? fs.readdirSync(ART).filter(f => f !== 'code-refs' && f !== 'references' && fs.statSync(path.join(ART, f)).isDirectory()) : [];
    ['furniture', 'building', 'people', 'cats', 'neighbors', 'plants', 'scenes'].forEach(f => { if (folders.indexOf(f) < 0) bad.push('folder assets/pixellab/' + f + '/ is missing'); });
    const find = name => folders.map(f => path.join(ART, f, name)).find(p => fs.existsSync(p));
    ids.forEach(id => {
      const e = list[id];
      if (!e.approved) bad.push(id + ': listed without an approved date');
      if (KINDS.indexOf(e.kind) < 0) bad.push(id + ': kind "' + e.kind + '" is not one of ' + KINDS.join(', '));
      if (!e.views || !e.views.length) bad.push(id + ': no views');
      // every picture the entry stands for (tools/art-files.js: borrowed files, bodies, sizes, frames), with its part map
      artFiles(id, e).forEach(x => {
        if (!find(x.file)) bad.push(id + ': ' + x.file + ' is missing');
        if (e.parts && Object.keys(e.parts).length && !find(x.parts)) bad.push(id + ': ' + x.parts + ' is missing');
      });
      (e.views || []).forEach(v => {
        const s = v.split('.'), tries = [v, 'style.' + v]; while (s.length > 1) { s.pop(); tries.push(s.join('.')); }
        if (!e.anchor || !tries.some(t => e.anchor[t]) && !(e.bodies || []).some(b => e.anchor[b + '.' + v] || e.anchor[b + '.style.' + v])) bad.push(id + ': no anchor for ' + v);
      });
      if (e.kind === 'cloth' && !(e.bodies && e.bodies.length)) bad.push(id + ': clothes are drawn per body, but no bodies are listed');
      // a recipe of its own, the one it borrows files from, or a shared one ("recipe": "louie-walk" for a set made in one go)
      if (![id, e.file, e.delivered, e.recipe].some(r => r && find(r.replace(/\.recipe\.md$/, '') + '.recipe.md'))) bad.push(id + ': no recipe (' + id + '.recipe.md)');
      Object.keys(e.parts || {}).forEach(col => { if (!/^#(ff0000|00ff00|0000ff|ffff00|ff00ff|00ffff|000000)$/i.test(col)) bad.push(id + ': part map color ' + col + ' is not in the key'); });
      if (e.kind === 'piece' && !(e.views || []).every(v => v === 'one')) { const v = e.views || []; const two = v.indexOf('front') >= 0 && v.indexOf('back') >= 0, four = two && v.indexOf('right') >= 0 && v.indexOf('left') >= 0; if (!two) bad.push(id + ': a turning piece needs front and back (or all four)'); if (v.indexOf('right') >= 0 !== v.indexOf('left') >= 0) bad.push(id + ': right and left come together'); void four; }
    });
    // the recipes never hold the PixelLab key (studio-bible/pc-games.md)
    folders.forEach(f => fs.readdirSync(path.join(ART, f)).filter(n => n.endsWith('.md')).forEach(n => { if (/(pixellab|api)[_ -]?(key|token)\s*[:=]\s*\S{12,}/i.test(fs.readFileSync(path.join(ART, f, n), 'utf8'))) bad.push(f + '/' + n + ' looks like it holds a key'); }));
    report('art list on disk: files, part maps, anchors, key colors, recipes, approval dates, turning views', bad);
  }

  await new Promise(ok => server.listen(0, '127.0.0.1', ok)); url = 'http://127.0.0.1:' + server.address().port + '/index.html';
  const browser = await chromium.launch();
  async function open(q, init) {
    const ctx = await browser.newContext({ viewport: { width: 430, height: 932 }, hasTouch: true });
    await ctx.addInitScript(() => { window.SS_CHECK_NOTIPS = true; window.SS_ART_EAGER = !/[?&]lazy\b/.test(location.search); localStorage.setItem('ss.gift', '1'); });   // every picture decoded up front, unless the check asks for the game's own lazy loading
    if (init) await ctx.addInitScript(init);
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    await page.goto(url + (q || ''));
    await page.waitForFunction(() => window.SSG && window.StudioArt, null, { timeout: 5000 });
    await page.evaluate(() => StudioArt.ready);
    await page.waitForTimeout(200);
    return { ctx, page, errors };
  }

  // ---------- 1c. clothes marks on the pose part maps (Designer mailbox 2026-12-14-sarahs-sim-keegan-pose-specks.md) ----------
  // every pose part map, read from disk: no bottoms mark above the waist, in a head or in a stray patch away from the legs; no
  // top mark below the waist or in a head (but for a collar); no jeans pixel left out of the bottoms (tools/pose-parts.js, the
  // same rules tools/fix-pose-parts.py fixes)
  {
    const bad = [], { find } = require('./pose-parts.js'), dir = path.join(ART, 'people'), page = await browser.newPage();
    const names = fs.readdirSync(dir).filter(n => /^pose-.*\.parts\.png$/.test(n)).map(n => n.slice(0, -'.parts.png'.length)).sort();
    for (const n of names) {
      const urls = [n + '.png', n + '.parts.png'].map(f => 'data:image/png;base64,' + fs.readFileSync(path.join(dir, f)).toString('base64'));
      const [pic, parts] = await page.evaluate(async us => Promise.all(us.map(async u => {
        const i = new Image(); i.src = u; await i.decode();
        const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const x = c.getContext('2d'); x.drawImage(i, 0, 0);
        return { w: i.width, h: i.height, d: Array.from(x.getImageData(0, 0, i.width, i.height).data) };
      })), urls);
      const wrong = find(n, pic.d, parts.d, pic.w, pic.h, list || {});
      if (wrong.length) bad.push(n + ': ' + wrong.length + ' clothes pixels in the wrong place, first at ' + wrong.slice(0, 4).map(p => p.join(',')).join(' ') + ' (python3 tools/fix-pose-parts.py --fix ' + n + ')');
    }
    await page.close();
    report('pose part maps: ' + names.length + ' maps, each outfit color only on its own clothes, no bottoms on a face, beard, arm or shirt, no top in the jeans, no skin or hair specks in a shirt (Keegan, Dec 14 and 15)', bad);
  }

  // shared in-page helpers: the code drawing's box, a piece's sprite pixels, the made-up test picture
  const HELPERS = () => {
    window.AC = {};
    AC.box = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let l = 1e9, t = 1e9, r = -1, b = -1; for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (d[(y * cv.width + x) * 4 + 3] > 20) { l = Math.min(l, x); r = Math.max(r, x); t = Math.min(t, y); b = Math.max(b, y); } return r < 0 ? null : [l, t, r + 1, b + 1]; };
    let n = 0;
    AC.sprite = (p, rot, code) => { const was = StudioArt.code; StudioArt.code = !!code; try { const s = SS.pieceSprite(Object.assign({ uid: 'ac' + (n++) }, p), null, 0, { rot }); return { cv: s.cv, ox: s.ox, oy: s.oy }; } finally { StudioArt.code = was; } };
    // the box drawn, relative to the piece's origin
    AC.relBox = s => { const b = AC.box(s.cv); return b && [b[0] - s.ox, b[1] - s.oy, b[2] - s.ox, b[3] - s.oy]; };
    // a made-up picture for a piece: the code drawing's size, three bands (part 1, part 2, fixed outline), and a part map
    AC.fixture = (id) => {
      const d = SS.DEF[id], png = {}, anchor = {}, parts = {};
      const p1 = d.parts[0] && d.parts[0][0], p2 = (d.parts[1] && d.parts[1][0]) || null;
      parts['#ff0000'] = p1; if (p2) parts['#00ff00'] = p2; parts['#000000'] = 'fixed';
      ['front', 'back'].forEach((v, i) => {
        const s = AC.sprite({ id, sw: 0 }, i * 2, true), b = AC.box(s.cv), w = b[2] - b[0], h = b[3] - b[1];
        const cv = document.createElement('canvas'), pm = document.createElement('canvas'); cv.width = pm.width = w; cv.height = pm.height = h;
        const c = cv.getContext('2d'), m = pm.getContext('2d');
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
          const edge = x === 0 || y === 0 || x === w - 1 || y === h - 1, band = y < h * .5 ? 1 : 2;
          if (edge) { c.fillStyle = '#3b2430'; m.fillStyle = '#000000'; }
          else { const g = 120 + ((x * 7 + y * 3) % 5) * 12 + (v === 'back' && x < w / 2 ? 30 : 0); c.fillStyle = `rgb(${g},${g},${g})`; m.fillStyle = band === 1 || !p2 ? '#ff0000' : '#00ff00'; }
          c.fillRect(x, y, 1, 1); m.fillRect(x, y, 1, 1);
        }
        png[id + '.' + v] = cv.toDataURL(); png[id + '.' + v + '.parts'] = pm.toDataURL();
        anchor[v] = [s.ox - b[0], s.oy - b[1]];
      });
      // a prop: a little mug, its own picture, at the first spot
      const mug = document.createElement('canvas'); mug.width = 4; mug.height = 5; const mc = mug.getContext('2d'); mc.fillStyle = '#f7f3ec'; mc.fillRect(0, 0, 4, 5); mc.fillStyle = '#7d4c30'; mc.fillRect(1, 0, 2, 1);
      png['ac-mug.one'] = mug.toDataURL();
      const list = {}; list[id] = { kind: 'piece', views: ['front', 'back'], anchor, parts, fx: {}, approved: '2026-12-06', props: [{ id: 'ac-mug', at: { front: [anchor.front[0], anchor.front[1] - 10], back: [anchor.back[0], anchor.back[1] - 10] } }] };
      list['ac-mug'] = { kind: 'prop', views: ['one'], anchor: { one: [2, 4] }, parts: {}, approved: '2026-12-06' };
      return { list, png };
    };
    // the made-up wallpaper: a 22 x 46 strip with base and light parts
    AC.paperFixture = (kind) => {
      const cv = document.createElement('canvas'), pm = document.createElement('canvas'); cv.width = pm.width = 22; cv.height = pm.height = 46; const c = cv.getContext('2d'), m = pm.getContext('2d');
      for (let y = 0; y < 46; y++) for (let x = 0; x < 22; x++) { const st = x % 11 < 4; const g = st ? 200 : 150; c.fillStyle = `rgb(${g},${g},${g})`; c.fillRect(x, y, 1, 1); m.fillStyle = st ? '#00ff00' : '#ff0000'; m.fillRect(x, y, 1, 1); }
      const png = {}; png[kind + '.one'] = cv.toDataURL(); png[kind + '.one.parts'] = pm.toDataURL();
      const list = {}; list[kind] = { kind: 'texture', views: ['one'], anchor: { one: [0, 45] }, parts: { '#ff0000': 'base', '#00ff00': 'light' }, approved: '2026-12-06' };
      return { list, png };
    };
  };

  // the recolor check for one converted piece (real or made up): returns problems
  const RECOLOR = (id) => {
    const bad = [], d = SS.DEF[id], e = StudioArt.entry(id);
    if (!d) return [id + ': no piece with this id in the catalog yet, so it is not drawn'];
    if (!SS.artPieceReady(d)) return [id + ': listed but not ready to draw (a view, state, prop or effect is missing), so it stays code'];
    const partNames = Object.values(e.parts || {}).filter(p => p !== 'fixed');
    const known = d.parts.map(p => p[0]);
    partNames.forEach(p => { if (known.indexOf(p) < 0) bad.push(id + ': part "' + p + '" is not one of the piece\'s parts (' + known.join(', ') + ')'); });
    const views = e.views.filter(v => /^(front|back|right|left|one)$/.test(v));
    partNames.forEach(p => { if (!views.some(v => (StudioArt.parts(id, v) || {})[p])) bad.push(`${id}: part ${p} has no pixels in any view`); });
    views.forEach(v => {
      const P = StudioArt.paint(id, v, {}), im = P.getContext('2d').getImageData(0, 0, P.width, P.height).data;
      const parts = {}; // which pixels are which part, from painting each part alone in pure colors
      const probe = (colors) => StudioArt.paint(id, v, colors).getContext('2d').getImageData(0, 0, P.width, P.height).data;
      const diff = (a, b) => { const out = []; for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) out.push(i); return out; };
      // each swatch, and two paint colors per part
      const looks = d.swatches.map(sw => { const o = {}; partNames.forEach(p => { if (sw[p]) o[p] = sw[p]; }); return o; });
      partNames.forEach(p => ['#e46f8b', '#4f6a9e'].forEach(col => { const o = {}; o[p] = col; looks.push(o); }));
      const fixedIdx = []; { const a = probe(looks[0] || {}), b = probe(Object.fromEntries(partNames.map(p => [p, '#22aa44']))); const ch = new Set(diff(a, b)); for (let i = 0; i < im.length; i += 4) if (im[i + 3] && !ch.has(i)) fixedIdx.push(i); }
      const shown = StudioArt.parts(id, v) || {};
      partNames.forEach(p => {
        if (!shown[p]) return;   // not seen from this side (a dresser's knobs from the back); it must show in some view, below
        const a = probe(Object.fromEntries([[p, '#e46f8b']])), b = probe(Object.fromEntries([[p, '#4f6a9e']]));
        if (!diff(a, b).length) bad.push(`${id} ${v}: part ${p} does not change color`);
        parts[p] = true;
      });
      looks.forEach(o => { const a = probe(o); if (fixedIdx.some(i => a[i] !== im[i] || a[i + 1] !== im[i + 1] || a[i + 2] !== im[i + 2])) bad.push(`${id} ${v}: a fixed part changed color with ${JSON.stringify(o)}`); });
    });
    // patterns on each fabric part; all 4 turns; props on and off; the 10% bounds rule
    const fab = d.parts.filter(p => p[1] === 'fab').map(p => p[0]).filter(p => partNames.indexOf(p) >= 0);
    const pats = ['stripes', 'plaid', 'floral', 'leopard', 'dots'];
    for (let rot = 0; rot < 4; rot++) {
      const code = AC.sprite({ id, sw: 0 }, rot, true), cb = AC.relBox(code);
      [true, false].forEach(props => {
        const s = AC.sprite({ id, sw: 0, props: props ? undefined : false }, rot, false), pb = AC.relBox(s);
        if (!pb) { bad.push(`${id} turn ${rot}: nothing drawn`); return; }
        const cw = cb[2] - cb[0], ch = cb[3] - cb[1];
        // Keegan's exceptions to the 10% rule: dinner on its plate, 16 px to the code's 13 (Dec 8)
        if (id !== 'plated-meal' && (pb[2] - pb[0] > cw * 1.1 + 1 || pb[3] - pb[1] > ch * 1.1 + 1)) bad.push(`${id} turn ${rot}: the picture (${pb[2] - pb[0]} x ${pb[3] - pb[1]}) is more than 10% bigger than the code drawing (${cw} x ${ch})`);
      });
      const tv = SS.artTurn(StudioArt.entry(id), rot);
      const ev = StudioArt.entry(id).views, one = ev.indexOf('one') >= 0 && ev.indexOf('front') < 0;
      if (one ? tv.view !== 'one' || tv.flip !== ((rot + (StudioArt.entry(id).shift || 0)) % 2 === 1) : ev.indexOf('right') < 0 && tv.view !== ['front', 'back', 'back', 'front'][(rot + (StudioArt.entry(id).shift || 0)) % 4]) bad.push(`${id} turn ${rot}: uses ${tv.view}${tv.flip ? ' flipped' : ''}`);
      fab.forEach(part => pats.forEach(name => {
        const plain = AC.sprite({ id, sw: 0 }, rot, false), pp = {}; pp[part] = name;
        const pat = AC.sprite({ id, sw: 0, pats: pp }, rot, false);
        const a = plain.cv.getContext('2d').getImageData(0, 0, plain.cv.width, plain.cv.height).data, b = pat.cv.getContext('2d').getImageData(0, 0, pat.cv.width, pat.cv.height).data;
        let same = a.length === b.length; if (same) { same = true; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { same = false; break; } }
        // a part this side barely shows (a seat behind its backrest, soil behind a planter's lip: under 16 pixels) can't show
        // a pattern from here; not a fault (the Dec 7 prompt: the sofas' dots at turns 1 and 2)
        const seen = (StudioArt.parts(id, tv.view) || {})[part] || 0;
        if (same && seen < 16) return;
        if (same) bad.push(`${id} turn ${rot}: the ${name} pattern does not show on ${part}`);
      }));
    }
    // props on and off: the prop must show only with props on
    if ((e.props || []).length) {
      const on = AC.sprite({ id, sw: 0 }, 0, false), off = AC.sprite({ id, sw: 0, props: false }, 0, false);
      const a = on.cv.getContext('2d').getImageData(0, 0, on.cv.width, on.cv.height).data, b = off.cv.getContext('2d').getImageData(0, 0, off.cv.width, off.cv.height).data;
      let same = a.length === b.length; if (same) for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) { same = false; break; }
      if (same) bad.push(`${id}: the props switch changes nothing`);
    }
    return bad;
  };

  // ---------- 1b, 2, 3. the art list in the game, recolor, people ----------
  // Twice: the pictures switched on (SS.ART_ON) must pass; then every delivered picture (?art=all) is checked the same way
  // and its problems listed as the work still to do before its batch can go on (they don't fail the check).
  for (const preview of [false, true]) {
    const { ctx, page, errors } = await open(preview ? '?art=all' : '');
    const report2 = preview ? (name, bad) => { console.log(`${bad.length ? 'todo' : 'ok  '} delivered, not switched on yet: ${name}`); bad.forEach(p => console.log('     - ' + p)); } : report;
    await page.evaluate(HELPERS);
    const r = await page.evaluate(RECOLOR_SRC => {
      const RECOLOR = eval('(' + RECOLOR_SRC + ')');
      const A = StudioArt, out = { list: [], recolor: [], people: [], info: [] };
      const PIECE_PARTS = id => (SS.DEF[id] ? SS.DEF[id].parts.map(p => p[0]) : []);
      const exists = (id, e) => {
        switch (e.kind) {
          // a plant's stage pictures shared by many plants (plant-seed, plant-sprout ...) are asked for through a plant's stages
          case 'piece': case 'plant': return !!SS.DEF[id] || A.ids('plant').some(q => { const st = A.list[q].stages; return st && typeof st === 'object' && Object.values(st).indexOf(id) >= 0; });
          case 'texture': return id === 'stair-treads' || SS.PAPER_KINDS.indexOf(id) >= 0 || !!(SS.PAPERS && SS.PAPERS[id]) || SS.FLOOR_KINDS.indexOf(id) >= 0 || /^ground-/.test(id);
          case 'cloth': return !!SS.clothById(id) || /^under-(top|bottom)$/.test(id);   // the plain underlayer is the game's own (pixart.js layersOf)
          case 'hair': return !!SS.HAIRSTYLES[id] || /^beard-/.test(id);
          case 'body': case 'head': return /^(body|head|beard)-/.test(id);
          case 'figure': return !!(SS.NEIGHBOR_INFO && SS.NEIGHBOR_INFO[id]);
          case 'door': return /^door-/.test(id);
          case 'window': return /^window-/.test(id);
          case 'stair': return /^stairs-/.test(id);
          case 'face-box': return /-face$/.test(id);
          case 'face': return !!(e.fits && A.list[e.fits] && A.list[e.fits].kind === 'head');   // a drawn face over the head it fits (Job 6)
          case 'cat': return /^(louie|ralph)-/.test(id);
          default: return true;
        }
      };
      const partsFor = (id, e) => {
        if (e.kind === 'piece' || e.kind === 'plant') return PIECE_PARTS(id);
        if (e.kind === 'cloth') return /^under-/.test(id) ? ['underlayer'] : SS.partsOf(SS.clothById(id));   // the underlayer keeps its own grey
        if (e.kind === 'body' || e.kind === 'head') return ['skin', 'hair', 'beard'];   // Keegan's chest and arm hair; a bearded head's beard
        if (e.kind === 'hair') return ['hair', 'hi'];
        if (e.kind === 'face') return ['skin'];
        if (e.kind === 'texture') return ['base', 'paint', 'main', 'light', 'stripe', 'dark', 'low', 'second', 'dot', 'floor'];
        return null;   // props, doors, windows, cats, figures, scenes: any names (drawn as delivered unless the game colors them)
      };
      A.ids().forEach(id => {
        const e = A.list[id];
        if (!exists(id, e)) out.list.push(id + ': no ' + e.kind + ' with this id in the game');
        const ok = partsFor(id, e);
        const sole = e.kind === 'cloth' && SS.artSolePart && SS.artSolePart(id, SS.clothById(id));   // one paintable part under its own name: the main part's color (pixart.js)
        if (ok) Object.values(e.parts || {}).forEach(p => { if (p !== 'fixed' && ok.indexOf(p) < 0 && !(sole && sole[0] === p)) out.list.push(id + ': part "' + p + '" is not one the game uses for it (' + ok.join(', ') + ')'); });
        A.keys(id, e, /^(body|head|face|hair|cloth|pose)$/.test(e.kind) ? ['style'] : null).map(k => k.slice(id.length + 1)).forEach(v => {
          if (!A.img[id + '.' + v]) { out.list.push(id + ': ' + v + ' did not decode'); return; }
          const pm = A.img[id + '.' + v + '.parts']; if (!pm) return;
          const im = A.img[id + '.' + v];
          if (pm.width !== im.width || pm.height !== im.height) { out.list.push(id + ' ' + v + ': the part map is ' + pm.width + ' x ' + pm.height + ', the picture ' + im.width + ' x ' + im.height); return; }
          const g = (img) => { const c = document.createElement('canvas'); c.width = img.width; c.height = img.height; const x = c.getContext('2d'); x.drawImage(img, 0, 0); return x.getImageData(0, 0, img.width, img.height).data; };
          const a = g(im), b = g(pm); let miss = 0, odd = new Set();
          const named = Object.keys(e.parts || {}).map(k => k.toLowerCase());
          for (let i = 0; i < a.length; i += 4) {
            if ((a[i + 3] > 0) !== (b[i + 3] > 127)) miss++;
            if (b[i + 3] > 127) { const h = '#' + [b[i], b[i + 1], b[i + 2]].map(n => n.toString(16).padStart(2, '0')).join(''); const k = h.replace(/80/g, 'ff'); if (named.indexOf(h) < 0 && !(e.kind === 'cloth' && k !== h && named.indexOf(k) >= 0)) odd.add(h);   // half-bright: that part's outline (engine/art.js, LINE)
            }
          }
          if (miss) out.list.push(id + ' ' + v + ': ' + miss + ' pixels where the part map and the picture disagree on transparency');
          // black on a street scene or prop is drawn as is, like fixed (the engine keeps any color it has no name for; Job 5)
          odd.forEach(h => { if (h === '#000000' && (e.kind === 'scene' || e.kind === 'prop')) return; out.list.push(id + ' ' + v + ': part map color ' + h + ' is not named in parts'); });
        });
      });
      // recolor every converted piece
      A.ids('piece').forEach(id => { out.recolor = out.recolor.concat(RECOLOR(id)); });
      // people: every layer at both sizes, every view, 3 skins, 3 hair shades with highlights on and off
      const bodies = A.ids('body');
      A.ids().filter(id => /^(body|head|hair|cloth)$/.test(A.list[id].kind)).forEach(id => {
        const e = A.list[id], cols = [];
        [0, 7, 15].forEach(s => cols.push({ skin: SS.SKINS[s][1] }));
        [0, 9, 14].forEach(h => { cols.push({ hair: SS.HAIR_SHADES[h][1], hi: SS.HAIR_SHADES[h][1] }); cols.push({ hair: SS.HAIR_SHADES[h][1], hi: SS.HAIR_SHADES[h][0] }); });
        // on each body it lists (clothes), or its own body (bodies, heads, hair drawn once)
        (e.bodies && e.bodies.length ? e.bodies.map(b => b + '.') : ['']).forEach(bp => ['style', 'map'].forEach(size => ['front', 'back', 'side'].forEach(view => {
          if (size === 'map' && view === 'side') return;
          // a body with no map pictures (the tattoo-sleeves man body, #483) is for real people, who only show at Style size
          if (size === 'map' && e.kind === 'body' && !e.map) { if (view === 'front') out.info.push(id + ': Style size only (no map pictures), for real people'); return; }
          const v = bp + size + '.' + view;
          if (!A.has(id, v)) { out.people.push(id + ': no ' + v + ' picture'); return; }
          if (bp && !A.has('body-' + bp.slice(0, -1), size + '.' + view)) out.info.push(id + ': the ' + bp.slice(0, -1) + ' body has no ' + size + '.' + view + ' picture yet');
          // a beard's back view is empty on purpose: you don't see a beard from behind (Dec 7)
          // and sideburns at map size face front with nothing to show: two pixels of hair shrink away (Job 5, Dec 8), so they
          // count as covered and draw nothing there
          if (A.list[id].kind === 'hair' && /^beard-/.test(id) && (/\.back(\.|$)/.test(v) || (/^beard-sideburns/.test(id) && v === 'map.front'))) return;
          cols.forEach(cl => { const cv = A.paint(id, v, cl); if (!cv || !AC.box(cv)) out.people.push(id + ' ' + v + ': nothing drawn'); });
        })));
        if (!bodies.length) out.info.push(id + ': no body has pictures yet, so it is not stacked');
      });
      // coverage: once a body has pictures, every piece that body can wear (the Style tabs, holidays included; a piece drawn for
      // one body only is left out of the other's wardrobe) needs its picture on that body, or that person stays code
      ['sarah', 'keegan'].forEach(who => {
        if (!A.has('body-' + who, 'style.front')) return;
        SS.CLOTHES.forEach(d => {
          if (d.only && d.only !== who) return;
          if (SS.wearsPiece && !SS.wearsPiece(SSG, who, d)) return;   // pieces for made and real people, kid pieces (Job 5)
          if (who === 'keegan' && SS.herOnly && SS.herOnly(d)) return;   // Sarah's pieces are never on Keegan (Keegan, Dec 7; #465)
          if (SS.CODE_EXTRAS.indexOf(d.slot) >= 0) return;   // glasses, sunglasses, hoops and the claw clip are code extras (step 12)
          // a piece held back on purpose (SS.ART_PEOPLE_WAIT: its picture needs a fix from the art thread) is noted, not a fault:
          // wearing it draws that person in code until it comes back
          if (!A.has(d.id, who + '.style.front') && (SS.ART_PEOPLE_WAIT || []).indexOf(d.id) >= 0 && window.SS_ART && SS_ART.list[d.id]) { out.info.push(who + ': ' + d.id + ' is held back (SS.ART_PEOPLE_WAIT), so wearing it draws ' + who + ' in code'); return; }
          if (!A.has(d.id, who + '.style.front')) out.people.push(who + ' can wear ' + d.id + ', which has no picture on that body');
        });
      });
      // a cloth picture drawn for one body is a piece only that body wears (style.js, "only")
      A.ids('cloth').forEach(id => {
        const e = A.list[id], d = SS.clothById(id); if (!d || !e.bodies) return;
        ['sarah', 'keegan'].forEach(who => { if (e.bodies.indexOf(who) < 0 && (!SS.wearsPiece || SS.wearsPiece(SSG, who, d)) && d.only !== (who === 'sarah' ? 'keegan' : 'sarah') && !(who === 'keegan' && SS.herOnly && SS.herOnly(d))) out.list.push(id + ': drawn without the ' + who + ' body, but the game lets ' + who + ' wear it'); });
      });
      out.n = A.ids().length;
      // cooking goes over whole (spec 012): say what keeps it in code
      if (SS.cookArtMissing && A.ids().some(id => A.list[id].kind === 'minigame' && A.has(id, 'one'))) { const miss = SS.cookArtMissing(); if (miss.length) out.info.push('cooking stays code until these have pictures: ' + miss.slice(0, 6).join('; ') + (miss.length > 6 ? ' (and ' + (miss.length - 6) + ' more)' : '')); }
      if (A.ids().some(id => /^(body|head|hair|cloth)$/.test(A.list[id].kind)) && !SS.artPersonOverlay) out.info.push('people pictures are listed, but the code face and print overlay is not built yet: people still draw in code');
      return out;
    }, RECOLOR.toString());
    report2(`art list in the game: ids exist, part names, part maps match their pictures (${r.n} entries)`, r.list.concat(errors));
    report2('recolor: swatches, paint, patterns, 4 turns, props on and off, the 10% size rule (every converted piece)', r.recolor);
    report2('people: every converted layer, every view, both sizes, skins, hair shades and highlights', r.people);
    // the picture figure (88 x 168, SS.ART_FIG_SIZE) on the Style screen at 430 x 932, 375 x 667 and 320 x 480: below the name
    // menu, above the tray. Runs wherever people draw in pictures (a test outfit with a picture for every layer)
    const figBad = [];
    for (const [vw, vh] of [[430, 932], [375, 667], [320, 480]]) {
      await page.setViewportSize({ width: vw, height: vh }); await page.waitForTimeout(250);
      const f = await page.evaluate(() => {
        const G = SSG, out = []; G.confirm = null; G.openMode('sandbox'); G.toastT = null;
        ['sarah', 'keegan'].forEach(who => {
          SS.openStyle(G, who); const o = SS.outfitOf(G, who); SS.WEAR_SLOTS.forEach(k => { delete o[k]; });
          o.hair = who === 'sarah' ? 'pinned' : 'buzz'; o.top = { id: 'black-tee' }; o.bottom = { id: 'straight-jeans' }; o.shoes = { id: 'canvas-high-tops' };
          const img = SS.artFigure(who, SS.lookOf(G, who), o, SS.hairColors(G, who), 0); if (!img) return;
          SS.drawStyle(G, 240, G.H); const m = G.menu, fig = m && m.fig; if (!fig) return;
          const d = img.getContext('2d').getImageData(0, 0, img.width, img.height).data; let top = -1, bot = -1;
          for (let y = 0; y < img.height && top < 0; y++) for (let x = 0; x < img.width; x++) if (d[(y * img.width + x) * 4 + 3] > 128) { top = y; break; }
          for (let y = img.height - 1; y >= 0 && bot < 0; y--) for (let x = 0; x < img.width; x++) if (d[(y * img.width + x) * 4 + 3] > 128) { bot = y; break; }
          const k = fig.s || 1;   // as drawn: a figure drawn a little shorter on a short screen (Keegan, Dec 7) is measured at its drawn size
          out.push({ who, size: [img.width, img.height], top: fig.y + Math.floor(top * k), bot: fig.y + Math.floor(bot * k), menu: 41, tray: G.H - SS.STYLE_TRAY });
        });
        G.menu = null; return out;
      });
      f.forEach(q => { if (q.top < q.menu) figBad.push(`${q.who} at ${vw} x ${vh}: the picture figure's top (y ${q.top}) is under the name menu (y ${q.menu})`); if (q.bot > q.tray) figBad.push(`${q.who} at ${vw} x ${vh}: the picture figure's feet (y ${q.bot}) go into the tray (y ${q.tray})`); });
    }
    await page.setViewportSize({ width: 430, height: 932 });
    report2('people: the picture figure fits the Style screen at 430 x 932, 375 x 667 and 320 x 480 (SS.ART_FIG_SIZE)', figBad);
    // moving and lit pieces (spec 012, part D, moving pieces; SS.ART_FX): wherever the code drawing changes when the piece is
    // switched on, or from beat to beat, the picture must change too, in every turn, so nothing a piece does today is lost
    const fxBad = await page.evaluate(() => {
      const A = StudioArt, bad = [];
      const shot = (id, rot, lit, t, code) => { const was = A.code; A.code = code; try { return SS.pieceSprite({ uid: 'fxc' + Math.random(), id, sw: 0, lit }, null, t, { rot }).cv.toDataURL(); } finally { A.code = was; } };
      A.ids('piece').forEach(id => {
        const d = SS.DEF[id]; if (!d || !SS.artPieceReady(d)) return;
        for (let rot = 0; rot < 4; rot++) {
          if (d.lamp || d.use === 'tv') { const lit = !!d.anim || d.use === 'tv' ? 1 : 0;
            if (shot(id, rot, true, lit, true) !== shot(id, rot, false, lit, true) && shot(id, rot, true, lit, false) === shot(id, rot, false, lit, false)) bad.push(id + ' turn ' + rot + ': looks the same switched on and off, unlike its code drawing'); }
          const n = d.use === 'tv' ? 8 : d.anim || 0;
          if (n > 1) { const lit = true, code = {}, pic = {}; for (let t = 0; t < n; t++) { code[shot(id, rot, lit, t, true)] = 1; pic[shot(id, rot, lit, t, false)] = 1; }
            if (Object.keys(code).length > 1 && Object.keys(pic).length < 2) bad.push(id + ' turn ' + rot + ': stands still, but its code drawing moves (' + d.moves + ')'); }
        }
      });
      return bad;
    });
    report2('moving and lit pieces: on and off, and every beat, change in the picture wherever they change in code (SS.ART_FX)', fxBad);
    r.info.forEach(s => console.log('     (' + s + ')'));
    await ctx.close();
  }

  // ---------- 2, 4 on a made-up test picture: the pipeline itself, and the fallback ----------
  {
    const { ctx, page, errors } = await open('');
    await page.evaluate(HELPERS);
    const r = await page.evaluate(async RECOLOR_SRC => {
      const RECOLOR = eval('(' + RECOLOR_SRC + ')'), bad = [], id = 'three-seat-sofa';
      SSG.openMode('sandbox');
      // keep the real list, then load the made-up one in its place for this test only
      const fx = AC.fixture(id), fp = AC.paperFixture('floral');
      const pack = { list: Object.assign({}, fx.list, fp.list), png: Object.assign({}, fx.png, fp.png) };
      await StudioArt.load(pack, { eager: true });
      if (!StudioArt.has(id, 'front') || !StudioArt.has(id, 'back')) bad.push('the test picture did not load');
      RECOLOR(id).forEach(b => bad.push('test picture: ' + b));
      // swatches show: two swatches draw differently
      const s0 = AC.sprite({ id, sw: 0 }, 0, false), s1 = AC.sprite({ id, sw: 1 }, 0, false);
      if (s0.cv.toDataURL() === s1.cv.toDataURL()) bad.push('test picture: two swatches look the same');
      // turns: turn 1 is the back flipped, turn 3 the front flipped
      const t1 = SS.artPieceView(SS.DEF[id], { id }, 1), t3 = SS.artPieceView(SS.DEF[id], { id }, 3);
      if (t1.view !== 'back' || !t1.flip || t3.view !== 'front' || !t3.flip) bad.push('test picture: turns 1 and 3 are not the flipped back and front');
      // the wallpaper: two colors, both paintable
      const ta = SS.artPaperTexture('floral', '#e46f8b', 44, 46), tb = SS.artPaperTexture('floral', '#4f6a9e', 44, 46);
      if (!ta || !tb || ta.toDataURL() === tb.toDataURL()) bad.push('test wallpaper: its color does not change it');
      if (!SS.paperOf({ paper: 'floral', paperCol: '#e46f8b' }).texture.startsWith('art:')) bad.push('test wallpaper: the wall does not use the picture');
      // fallback: take the picture out; the piece draws exactly as the code does
      StudioArt.drop(id);
      const fb = AC.sprite({ id, sw: 0 }, 0, false), code = AC.sprite({ id, sw: 0 }, 0, true);
      if (fb.cv.toDataURL() !== code.cv.toDataURL()) bad.push('fallback: with its picture taken out, the piece does not draw as the code does');
      StudioArt.drop('floral');
      if (SS.paperOf({ paper: 'floral', paperCol: '#e46f8b' }).texture.startsWith('art:')) bad.push('fallback: the wallpaper still asks for its picture');
      // people stay whole: with no layers listed, Sarah's figure is the code one
      if (SS.artFigure('sarah', SS.lookOf(SSG, 'sarah'), SS.outfitOf(SSG, 'sarah'), SS.hairColors(SSG, 'sarah'), 0)) bad.push('people: a figure drew in pictures with no layers listed');
      // made-up layers for what Sarah wears (clothes per body), with a stand-in for the face overlay: she stacks; take one
      // piece out and she's whole code again; the grey underlayer is asked for only with nothing on top
      const o = SS.outfitOf(SSG, 'sarah'), L = SS.lookOf(SSG, 'sarah'), H = SS.hairColors(SSG, 'sarah');
      const lay = (w, h, col) => { const cv = document.createElement('canvas'); cv.width = 88; cv.height = 168; const c = cv.getContext('2d'); c.fillStyle = col; c.fillRect(44 - w / 2, 167 - h, w, h); return cv.toDataURL(); };
      const ppack = { list: {}, png: {} }, add = (id, kind, bodies, w, h, col) => { ppack.list[id] = { kind, views: ['style.front'], anchor: { 'style.front': [44, 167] }, parts: {}, approved: '2026-12-06' }; if (bodies) ppack.list[id].bodies = bodies; ppack.png[id + '.' + (bodies ? bodies[0] + '.' : '') + 'style.front'] = lay(w, h, col); };
      add('body-sarah', 'body', null, 30, 145, '#f2c3a6'); add('head-sarah', 'head', null, 24, 145, '#f2c3a6'); add(o.hair, 'hair', null, 26, 145, '#d9904f');
      SS.WEAR_SLOTS.forEach(k => { if (o[k]) add(o[k].id, 'cloth', ['sarah'], 34, 60, '#3b6ea8'); });
      await StudioArt.load(ppack, { eager: true });
      const keep = SS.artPersonOverlay; SS.artPersonOverlay = function () {};
      const fig = SS.artFigure('sarah', L, o, H, 0);
      if (!fig || fig.width !== 88 || fig.height !== 168) bad.push('people: Sarah does not stack from made-up layers at 88 x 168');
      const noTop = JSON.parse(JSON.stringify(o)); delete noTop.top;
      if (SS.artFigure('sarah', L, noTop, H, 0)) bad.push('people: with nothing on top she drew without an underlayer picture');
      StudioArt.drop(o.top.id);
      if (SS.artFigure('sarah', L, o, H, 0)) bad.push('people: with her top\'s picture taken out she still drew in pictures (she must be whole code)');
      SS.artPersonOverlay = keep;
      await StudioArt.load(window.SS_ART, { eager: true });
      return bad;
    }, RECOLOR.toString());
    report('the pipeline on made-up pictures: recolor, patterns, turns, props, wallpaper colors, people stacked per body; fallback to code', r.concat(errors));
    await ctx.close();
  }

  // ---------- 4. fallback on the real list: take one picture out ----------
  if (ids.length) {
    const { ctx, page, errors } = await open('');
    await page.evaluate(HELPERS);
    const bad = await page.evaluate(() => {
      const out = [], id = StudioArt.ids('piece')[0];
      if (!id) return out;
      StudioArt.drop(id);
      const fb = AC.sprite({ id, sw: 0 }, 0, false), code = AC.sprite({ id, sw: 0 }, 0, true);
      if (fb.cv.toDataURL() !== code.cv.toDataURL()) out.push(id + ': with its picture taken out, it does not draw as the code does');
      SSG.openMode('sandbox');
      return out;
    });
    await page.waitForTimeout(600);
    report('fallback: a piece taken out of the list draws in code with no error', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4b. action poses in pictures (Keegan's pick "B with recolor", Dec 6), delivered, not switched on: ?art=all ----------
  // every action and sitting pose draws from its picture for both of them, in the outfit's colors (the top's color is in the
  // picture), the hug and the kiss as one picture of the pair; switched off, the code poses draw as before
  {
    const { ctx, page, errors } = await open('?art=all');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox');
      if (!StudioArt.ids('pose').length) return out;
      const cases = { 'sit': { pose: 'sit', seatH: 12, sit: 'front' }, 'sit back': { pose: 'sit', seatH: 12, sit: 'back', back: true }, 'sit low': { pose: 'sit', seatH: 3, sit: 'low' },
        kneel: { act: { kind: 'kneel' } }, read: { pose: 'sit', seatH: 12, act: { kind: 'arms', name: 'read' } }, eat: { pose: 'sit', seatH: 12, act: { kind: 'eat' } },
        paint: { act: { kind: 'arms', name: 'paint' } }, stir: { act: { kind: 'arms', name: 'stir' } }, gift: { act: { kind: 'arms', name: 'gift' } }, bowl: { act: { kind: 'arms', name: 'bowl' } },
        litter: { act: { kind: 'arms', name: 'litter' } }, type: { pose: 'sit', seatH: 12, act: { kind: 'type' } }, game: { pose: 'sit', seatH: 12, act: { kind: 'game' } }, sleep: { pose: 'lie' },
        hug: { act: { kind: 'hugFar', toX: 15 } }, kiss: { act: { kind: 'hugFar', toX: 15, blush: true } }, phone: { arms: 'phone' }, 'phone sitting': { pose: 'sit', seatH: 12, arms: 'phone' } };
      ['sarah', 'keegan'].forEach(who => Object.keys(cases).forEach(name => {
        const cv = document.createElement('canvas'); cv.width = 90; cv.height = 70; const c = cv.getContext('2d');
        const o = Object.assign({ look: SS.mapWear(G, who), t: 0 }, JSON.parse(JSON.stringify(cases[name])));
        if (SS.artMapPose(c, who, 45, 50, o) === null) { out.push(who + ' ' + name + ': no picture, draws in code'); return; }
        // the same pose in another top color draws differently: the top follows the outfit
        const L2 = JSON.parse(JSON.stringify(o.look)), blue = ['#8fb8ff', '#3a6ee0', '#2a4fa8', '#1b2f66'];
        ['coat', 'dress'].forEach(k => { if (L2[k]) L2[k] = blue; }); if (L2.top) L2.top.r = blue; if (!L2.top && !L2.coat && !L2.dress) L2.top = { kind: 'tee', r: blue };
        const keep = SS.mapWear, cv2 = document.createElement('canvas'); cv2.width = 90; cv2.height = 70;
        if (name === 'hug' || name === 'kiss') SS.mapWear = (g, w) => w === who ? L2 : keep(g, w);
        SS.artMapPose(cv2.getContext('2d'), who, 45, 50, Object.assign({}, o, { look: L2 })); SS.mapWear = keep;
        if (cv.toDataURL() === cv2.toDataURL()) out.push(who + ' ' + name + ': the top does not follow the outfit\'s color');
      }));
      if (!SS.artPairOn()) out.push('the hug and kiss pair picture is not on');
      return out;
    });
    const off = await (async () => { const o2 = await open('?art=code'); const r = await o2.page.evaluate(() => { const c = document.createElement('canvas').getContext('2d'); return SS.artMapPose(c, 'sarah', 40, 40, { look: SS.mapWear(SSG, 'sarah'), pose: 'sit', seatH: 12 }) === null && !SS.artPairOn(); }); await o2.ctx.close(); return r; })();
    if (!off) bad.push('the pose pictures draw with ?art=code');
    // switched on with people (Job 1, Dec 8): the default page draws them too
    const on = await (async () => { const o2 = await open(''); const r = await o2.page.evaluate(() => { SSG.confirm = null; SSG.openMode('sandbox'); const c = document.createElement('canvas').getContext('2d'); return SS.artMapPose(c, 'sarah', 40, 40, { look: SS.mapWear(SSG, 'sarah'), pose: 'sit', seatH: 12 }) !== null; }); await o2.ctx.close(); return r; })();
    if (!on) bad.push('the pose pictures are not switched on');
    report('action poses in pictures (switched on Dec 8), both of them, recolored from the outfit; the hug and kiss as one picture; code with ?art=code', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4e. memory on the iPhone (Job 2, Dec 8): the game's own lazy loading, every cache under its pixel limit ----------
  // Opens the page as she does (pictures decode as they are first drawn), times the boot, then walks every floor and the yard of
  // the home, every catalog tab and page, the Style screen in every tab for both of them, cooking every dish and the street,
  // letting the game draw each stop. Fails if a cache ever holds more than its limit; prints boot time and the peak.
  {
    const { ctx, page, errors } = await open('?lazy');
    const t0 = Date.now();
    await page.waitForFunction(() => window.SSG && SSG.screen === 'title', null, { timeout: 10000 });
    const boot = await page.evaluate(() => ({ ms: Math.round(StudioArt.bootMs || 0), decoded: StudioArt.loaded, listed: Object.keys(StudioArt.src).length }));
    boot.page = Date.now() - t0;
    const step = async (fn, arg) => { await page.evaluate(fn, arg); await page.waitForTimeout(120); };
    await step(() => { const G = SSG; G.confirm = null; G.openMode('sandbox'); });
    const floors = await page.evaluate(() => SSG.W.floors);
    for (let f = 0; f < floors; f++) for (const [dx, dy] of [[0, 0], [-120, 0], [120, 0], [0, -80], [0, 80]]) await step(a => { const G = SSG; G.menu = null; G.setFloor(a.f); G.cam.x += a.dx; G.cam.y += a.dy; }, { f, dx, dy });
    // at 2x and 3x the room draws at zoom size (spec 015): the zoom layer, the filtered pieces and the zoom people are kept too
    for (const z of [2, 3]) for (let f = 0; f < floors; f++) for (const [dx, dy] of [[0, 0], [-60, 0], [60, 0], [0, -40], [0, 40]]) await step(a => { const G = SSG; G.menu = null; G.setFloor(a.f); G.zoomTo = null; G.pinchAt = 0; G.cam.zoom = a.z; G.cam.x += a.dx; G.cam.y += a.dy; }, { f, dx, dy, z });
    await step(() => { const G = SSG; G.cam.zoom = 1; G.centerCam && G.centerCam(false); });
    await step(() => { const G = SSG; if (SS.enterYard && SS.yardTiles && SS.yardTiles(G.W).length) SS.enterYard(G); });
    await step(() => { const G = SSG; G.yard = null; });
    const tabs = await page.evaluate(() => (SS.TABS || []).slice());
    for (const tab of tabs) for (let pg = 0; pg < 4; pg++) await step(a => { const G = SSG; G.menu = null; G.tray.open = true; G.tray.tab = a.tab; G.tray.page = a.pg; }, { tab, pg });
    await step(() => { SSG.tray.open = false; });
    for (const who of ['sarah', 'keegan']) for (const tab of await page.evaluate(() => SS.STYLE_TABS.slice())) for (let pg = 0; pg < 3; pg++)
      await step(a => { const G = SSG; if (!G.menu || G.menu.kind !== 'style' || G.menu.who !== a.who) { G.menu = null; SS.openStyle(G, a.who); } G.menu.tab = a.tab; G.menu.page = a.pg; }, { who, tab, pg });
    const dishes = await page.evaluate(() => (SS.DISHES || SS.RECIPES || []).length || 19);
    for (let d = 0; d < dishes; d++) await step(a => { const G = SSG; G.menu = null; SS.openCooking(G, a); SS.cookStart(G); }, d);
    await step(() => { const G = SSG; G.menu = null; G.bubble = null; SS.openStreet(G); });
    await step(() => { SSG.menu = null; });
    const mem = await page.evaluate(() => { const out = { caches: {}, peak: StudioCache.peak, now: StudioCache.px(), decoded: StudioArt.loaded };
      Object.keys(StudioCache.all).forEach(n => { const C = StudioCache.all[n]; out.caches[n] = { peak: C.peak, limit: C.limit, n: C.n, evicted: C.evicted }; }); return out; });
    const bad = [];
    Object.keys(mem.caches).forEach(n => { const C = mem.caches[n]; if (C.peak > C.limit) bad.push(`${n} held ${(C.peak / 1e6).toFixed(1)} million pixels, over its limit of ${(C.limit / 1e6).toFixed(1)}`); });
    if (boot.ms > 1000) bad.push(`the boot pictures took ${boot.ms} ms to decode (over a second: the title needs a loading line)`);
    report(`memory (Job 2): lazy loading, every cache under its pixel limit through the home, catalog, Style, cooking and the street`, bad.concat(errors));
    console.log(`     (boot: ${boot.decoded} of ${boot.listed} pictures decoded before the title, in ${boot.ms} ms; page ready in ${boot.page} ms. After the walk: ${mem.decoded} decoded)`);
    console.log(`     (caches at their peak, million pixels: ` + Object.keys(mem.caches).map(n => `${n} ${(mem.caches[n].peak / 1e6).toFixed(1)} of ${(mem.caches[n].limit / 1e6).toFixed(0)} (${mem.caches[n].evicted} let go)`).join('; ') + `; all together ${(mem.peak / 1e6).toFixed(1)}, about ${Math.round(mem.peak * 4 / 1048576)} MB)`);
    await ctx.close();
  }
  // ---------- 4h. real people in pictures (Job 6, Dec 8): the example row, drawn faces, beards, the sleeves body, kids ----------
  {
    const { ctx, page, errors } = await open('');
    const r = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const out = [], info = [], A = StudioArt;
      // every drawn face is listed, fits a head, and has front and side pictures
      const faces = A.ids('face'); if (faces.length < 13) out.push('only ' + faces.length + ' drawn faces are in the art list, not 13');
      faces.forEach(id => { const e = A.entry(id); if (!A.has(e.fits, 'style.front')) out.push(id + ' fits ' + e.fits + ', which has no picture'); ['front', 'side'].forEach(v => { if (!A.has(id, 'style.' + v)) out.push(id + ' has no style.' + v + ' picture'); }); });
      // the example row (private.example.js) draws in pictures, front, side and back, and its hall figure and knock face too
      const row = SS.realPeople().find(p => p.art), V = row && SS.VISITORS['rp-' + row.id];
      if (!row) out.push('no example row with an art block'); else {
        [0, 1, 2].forEach(f => { const m = SS.artRowMissing(row.art, f); if (m) out.push('the example row can\'t draw in pictures (' + ['front', 'side', 'back'][f] + '): ' + m); });
        const fig = SS.visitorFigure(V, 0); if (!fig || fig.width !== SS.ART_FIG_SIZE[0]) out.push('the example row\'s hall figure is not its picture figure');
        // the drawn face, not the code face: the head with and without the face layer differ, and its tint follows the hair
        const noFace = Object.assign({}, row.art, { face: null }), a = SS.artRowFigure(row.art, 0, row.look), b = SS.artRowFigure(noFace, 0, row.look);
        if (a && b && a.toDataURL() === b.toDataURL()) out.push('the drawn face changes nothing on the head');
        const tint2 = Object.assign({}, row.art, { hair: Object.assign({}, row.art.hair, { tint: '#d97b4e' }) }), c2 = SS.artRowFigure(tint2, 0, row.look);
        if (a && c2 && a.toDataURL() === c2.toDataURL()) out.push('the hair tint does not change the hair');
        const c3 = document.createElement('canvas'); c3.width = 30; c3.height = 30; if (!SS.drawFigureFace(c3.getContext('2d'), 'rp-' + row.id, 0, 0, 30, 0)) out.push('the knock face did not draw');
      }
      // a bearded head's beard takes the beard tint; a face on the wrong head and a hair over the brow stay code
      const man = { body: 'man', skin: 1, head: 'head-big-grin-beard', hair: { id: 'crop', tint: '#2f2a2c' }, beardTint: '#5a3b2b', clothes: { top: { id: 'black-polo', sw: 0 }, bottom: { id: 'khaki-chinos', sw: 0 }, shoes: { id: 'sneakers', sw: 0 } } };
      const m1 = SS.artRowFigure(man, 0), m2 = SS.artRowFigure(Object.assign({}, man, { beardTint: '#e9e5e8' }), 0);
      if (!m1) out.push('a bearded head row does not draw: ' + SS.artRowMissing(man, 0)); else if (m2 && m1.toDataURL() === m2.toDataURL()) out.push('a bearded head\'s beard does not take the beard tint');
      if (!SS.artRowMissing(Object.assign({}, man, { head: 'head-round-w', face: 'face-big-grin' }), 0)) out.push('a face on a head it was not drawn for is allowed');
      if (!SS.artRowMissing({ body: 'sarah', head: 'head-wide-w', hair: { id: 'twists' }, clothes: {} }, 0)) out.push('twists over the brow on the wide head are allowed');
      // the sleeves body wears the man's clothes; a kid draws with a code cap of hair in their tint
      if (SS.artRowMissing(Object.assign({}, man, { body: 'man-sleeves' }), 0)) out.push('the tattoo-sleeves body can\'t wear the man\'s clothes: ' + SS.artRowMissing(Object.assign({}, man, { body: 'man-sleeves' }), 0));
      const kid = { body: 'kid-g', skin: 8, head: 'head-round-kid-g', face: 'face-kid-girl', hair: { cap: true, tint: '#2f2a2c' }, clothes: { top: { id: 'kid-tee', sw: 0 }, bottom: { id: 'kid-jeans', sw: 0 }, shoes: { id: 'kid-sneakers', sw: 0 } } };
      const k1 = SS.artRowFigure(kid, 0), k2 = SS.artRowFigure(Object.assign({}, kid, { hair: { cap: true, tint: '#e9e5e8' } }), 0);
      if (!k1) out.push('a kid row does not draw: ' + SS.artRowMissing(kid, 0)); else if (k2 && k1.toDataURL() === k2.toDataURL()) out.push('a kid\'s hair cap does not take the hair tint');
      // Dec 8 groups prompt, Job 2: a bearded head's beard is the row's own beard color or stays as drawn, never the hair color:
      // a row with brown hair and the ginger beard. With no beard color, changing the hair color leaves the beard alone (the
      // bald row: the beard is the only place the hair color could land); with one, the beard takes it
      const gb = { body: 'man', skin: 1, head: 'head-ginger-grin-beard', hair: { tint: '#5a3b2b' }, clothes: man.clothes };
      const g1 = SS.artRowFigure(gb, 0), g2 = SS.artRowFigure(Object.assign({}, gb, { hair: { tint: '#2f2a2c' } }), 0), g3 = SS.artRowFigure(Object.assign({}, gb, { beardTint: '#2f2a2c' }), 0);
      if (!g1) out.push('the ginger-beard head does not draw: ' + SS.artRowMissing(gb, 0));
      else { if (g2 && g1.toDataURL() !== g2.toDataURL()) out.push('the ginger beard takes the hair color'); if (g3 && g1.toDataURL() === g3.toDataURL()) out.push('the ginger beard does not take the row\'s own beard color'); }
      const gh = SS.artRowFigure(Object.assign({}, gb, { hair: { id: 'crop', tint: '#5a3b2b' } }), 0), gh2 = SS.artRowFigure(Object.assign({}, gb, { hair: { id: 'crop', tint: '#2f2a2c' } }), 0);
      if (!gh || !gh2 || gh.toDataURL() === gh2.toDataURL()) out.push('brown hair over the ginger beard does not draw in its own color');
      // the kid hair pictures: a real kid can name kid-bowl or kid-bob instead of the cap; the hair sits on the kid's head
      [['kid-b', 'head-round-kid-b', 'face-kid-boy', 'kid-bowl'], ['kid-g', 'head-round-kid-g', 'face-kid-girl', 'kid-bob']].forEach(q => {
        const k0 = Object.assign({}, kid, { body: q[0], head: q[1], face: q[2], hair: {} }), kh = Object.assign({}, k0, { hair: { id: q[3], tint: '#2f2a2c' } });
        const f0 = SS.artRowFigure(k0, 0), f1 = SS.artRowFigure(kh, 0); if (!f1) { out.push('a kid with ' + q[3] + ' does not draw: ' + SS.artRowMissing(kh, 0)); return; }
        if (!f0) return;
        const d0 = f0.getContext('2d').getImageData(0, 0, f0.width, f0.height).data, d1 = f1.getContext('2d').getImageData(0, 0, f1.width, f1.height).data, hb = SS.artHeadBox(q[1], 'style.front');
        let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let i = 0; i < d1.length; i += 4) if (d0[i] !== d1[i] || d0[i + 1] !== d1[i + 1] || d0[i + 2] !== d1[i + 2] || d0[i + 3] !== d1[i + 3]) { const x = (i / 4) % f1.width, y = Math.floor(i / 4 / f1.width); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
        if (x1 < 0) out.push(q[3] + ' draws nothing on the kid');
        else if (x0 < hb[0] - 4 || x1 > hb[2] + 4 || y0 < hb[1] - 6 || y1 > hb[3]) out.push(q[3] + ' sits off the kid\'s head: hair ' + [x0, y0, x1, y1] + ', head ' + hb);
      });
      // the Creator offers the four photo styles where they fit, and a made kid with kid hair draws it in pictures
      const H = SS.madeHairFor, has = (look, h) => H(look).indexOf(h) >= 0;
      if (!has({ age: 'kid', gender: 'man' }, 'kid-bowl') || has({ age: 'kid', gender: 'man' }, 'kid-bob') || !has({ age: 'kid', gender: 'woman' }, 'kid-bob') || has({ age: 'kid', gender: 'woman' }, 'kid-bowl')) out.push('the Creator does not offer the bowl cut to kid boys and the kid bob to kid girls');
      if (!has({ age: 'adult' }, 'bob-bangs') || !has({ age: 'adult', gender: 'man' }, 'high-tight') || has({ age: 'kid' }, 'bob-bangs') || has({ age: 'adult' }, 'kid-bob')) out.push('the Creator does not offer the bob with bangs and the high and tight to grown-ups alone');
      const ma = SS.madeArt({ age: 'kid', gender: 'man', face: 'round', drawnFace: 'face-kid-boy', skin: 3 }, { hair: 'kid-bowl', shade: 1, top: { id: 'kid-tee', sw: 0 } });
      if (!ma || !ma.hair || ma.hair.id !== 'kid-bowl') out.push('a made kid with the bowl cut does not wear its picture: ' + (ma ? JSON.stringify(ma.hair) : SS.madeArtWhy));
      // the private placeholder's kids: one with each kid hair picture
      ['kid-bowl', 'kid-bob'].forEach(h => { const k = SS.realPeople().find(p => p.kid && p.art && p.art.hair && p.art.hair.id === h); if (!k) out.push('no placeholder kid with ' + h); else if (SS.artRowMissing(k.art, 0)) out.push('the placeholder kid with ' + h + ' can\'t draw in pictures: ' + SS.artRowMissing(k.art, 0)); });
      // with a layer missing, the code look plays
      if (SS.artRowFigure(Object.assign({}, row.art, { head: 'head-nobody' }), 0)) out.push('a row with a missing picture still draws in pictures');
      return { out, info };
    });
    report('real people (Job 6): the example row in pictures, drawn faces on their heads, beards (the ginger beard keeps its own color), the sleeves body, kids and their kid hair pictures, the four photo styles in the Creator, code when a picture is missing', r.out.concat(errors));
    await ctx.close();
  }
  // ---------- 4i. made people in pictures (Job 7, Dec 8; Keegan's stand-ins): bodies, heads, beards, faces, fitted clothes ----------
  {
    const { ctx, page, errors } = await open('');
    const r = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const out = [], wait = ms => new Promise(res => setTimeout(res, ms));
      const o = { hair: 'bob', top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'canvas-high-tops', sw: 0 } };
      const want = [  // [gender, build, face, body, head]
        ['woman', 'slim', 'round', 'slim-w', 'head-round-w'], ['woman', 'sturdy', 'square', 'sturdy-w', 'head-square-w'], ['woman', 'broad', 'heart', 'broad-w', 'head-heart-w'],
        ['woman', 'curvy', 'oval', 'broad-w', 'head-round-w'], ['man', 'slim', 'long', 'slim-m', 'head-long-m'], ['man', 'sturdy', 'diamond', 'sturdy-m', 'head-diamond-m'],
        ['man', 'curvy', 'wide', 'curvy-m', 'head-wide-m'], ['man', 'broad', 'oval', 'sturdy-m', 'head-round-m'], ['nonbinary', 'slim', 'soft', 'slim-w', 'head-soft-w'], ['nonbinary', 'broad', 'round', 'broad-w', 'head-round-w']];
      for (const [g, b, f, body, head] of want) {
        const L = { gender: g, build: b, face: f, skin: 3 }, a = SS.madeArt(L, o);
        if (!a) { out.push(g + ' ' + b + ': stays code (' + SS.madeArtWhy + ')'); continue; }
        if (a.body !== body || a.head !== head) out.push(g + ' ' + b + ' ' + f + ': ' + a.body + ' ' + a.head + ', not ' + body + ' ' + head);
        SS.artRowFigure(a, 0, L); SS.artRowFigure(a, 1, L);
      }
      await wait(600);   // fitted clothes and pictures decode when first asked for (Job 2)
      for (const [g, b, f] of want) {
        const L = { gender: g, build: b, face: f, skin: 3 }, a = SS.madeArt(L, o);
        if (!a) continue; const m = SS.artRowMissing(a, 0) || SS.artRowMissing(a, 1); if (m) { out.push(g + ' ' + b + ': missing ' + m); continue; }
        if (!SS.artRowFigure(a, 0, L)) out.push(g + ' ' + b + ': no picture figure');
      }
      const bm = SS.madeArt({ gender: 'man', build: 'sturdy', face: 'oval', extras: { facial: { s: 'full' } } }, o);
      if (!bm || bm.beard !== 'beard-full-round') out.push('an oval-faced man\'s beard is not the round head\'s (' + (bm && bm.beard) + ')');
      // pictures too (creator fixes, Job 3): stubble, tattoos, a slider; still code: a nonbinary kid
      [[{ gender: 'man', extras: { facial: { s: 'stubble' } } }, 'stubble'], [{ gender: 'woman', extras: { tattoos: { wrist: { d: 'heart' } } } }, 'tattoos'], [{ gender: 'woman', tune: { build: 2 } }, 'the build slider']]
        .forEach(([L, what]) => { if (!SS.madeArt(Object.assign({ face: 'round' }, L), o)) out.push(what + ' draws in code; it should be a picture (' + SS.madeArtWhy + ')'); });
      if (SS.madeArt({ face: 'round', gender: 'nonbinary', age: 'kid', drawnFace: 'face-kid-girl' }, o)) out.push('a nonbinary kid draws in pictures; it should stay code');
      // a drawn face from the Creator, only where its creator field matches
      const df = { gender: 'woman', build: 'slim', face: 'round', drawnFace: 'face-bright-smile' };
      if ((SS.madeArt(df, o) || {}).face !== 'face-bright-smile') out.push('a picked drawn face is not drawn');
      if ((SS.madeArt(Object.assign({}, df, { face: 'square' }), o) || {}).face) out.push('a drawn face is drawn on a head shape it does not fit');
      return { out };
    });
    report('made people (Job 7): every build and face shape in pictures (curvy women, broad men and nonbinary people on the nearest body; oval adults on the round head), beards, drawn faces, fitted clothes; code where it should be', r.out.concat(errors));
    await ctx.close();
  }
  // ---------- 4g. the cats (Job 4, Dec 8): both party-hat colors, feet on the floor, and what they still need to switch on ----------
  {
    const { ctx, page, errors } = await open('?art=all');
    const r = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const out = [], info = [];
      // the hat in the other cat's color uses its own pictures; the own color the plain party pictures
      [['louie', 'green', 'louie-party-green-sit'], ['louie', 'pink', 'louie-party-sit'], ['ralph', 'pink', 'ralph-party-pink-sit'], ['ralph', 'green', 'ralph-party-sit']].forEach(([who, hat, want]) => {
        const k = SS.artCatKey(who, 'sit', { hat }); if (!k || k.id !== want) out.push(who + ' in the ' + hat + ' party hat uses ' + (k ? k.id : 'code') + ', not ' + want);
      });
      // still code by design: a hat on the curl, Ralph with a hat and his bowtie
      // Keegan, Dec 22: Ralph in a hat leaves his bowtie off (it's back when the hat comes off), and a curled-up cat wears no hat
      const kid = (who, pose, o) => (SS.artCatKey(who, pose, o) || {}).id;
      if (kid('ralph', 'sit', { hat: true, bow: true }) !== 'ralph-santa-sit') out.push('Ralph in a hat and his bowtie is not drawn in the hat');
      if (kid('ralph', 'sit', { bow: true }) !== 'ralph-bow-sit') out.push('Ralph\'s bowtie does not come back without the hat');
      SS.CAT_HATS.forEach(hat => { if (kid('louie', 'curl', { hat }) !== 'louie-curl' || kid('ralph', 'curl', { hat }) !== 'ralph-curl' || kid('ralph', 'curl', { hat, bow: true }) !== 'ralph-bow-curl') out.push('curled up in hat ' + hat + ': not the plain curl (Ralph: his bowtie curl)'); });
      // every picture pose stands on its foot point: its lowest solid row within 2 px of it
      ['louie', 'ralph'].forEach(who => ['sit', 'loaf', 'curl', 'flop', 'walk1', 'walk2'].forEach(pose => SS.CAT_HATS.forEach(hat => {
        const k = SS.artCatKey(who, pose, { hat }); if (!k) return;
        const cv = document.createElement('canvas'); cv.width = 60; cv.height = 60; const c = cv.getContext('2d'); StudioArt.draw(c, k.id, k.view, 30, 50, {});
        const d = c.getImageData(0, 0, 60, 60).data; let low = -1; for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128) low = Math.max(low, Math.floor(i / 4 / 60));
        if (Math.abs(low - 49) > 2) out.push(k.id + ' ' + k.view + ': its feet are ' + (49 - low) + ' px off the floor');
      })));
      // Finish-art Job 1 (Dec 8): every picture is in and the cats are switched on. Every pose, in every hat and Ralph's bowtie,
      // draws from a picture, also a hat with the bowtie and a hat on the curl
      const miss = SS.catArtMissing();
      if (miss.length) out.push('cat pictures missing: ' + miss.join(', '));
      ['louie', 'ralph'].forEach(who => ['sit', 'loaf', 'curl', 'flop', 'box', 'walk1', 'walk2', 'eat', 'lick', 'play', 'sitside'].forEach(pose => SS.CAT_HATS.forEach(hat => [false, true].forEach(bow => {
        if (bow && who !== 'ralph') return;
        if (!SS.artCatKey(who, pose, { hat, bow })) out.push(who + ' ' + pose + (hat ? ' in the ' + (hat === true ? 'Santa' : hat + ' party') + ' hat' : '') + (bow ? ' in the bowtie' : '') + ' draws in code');
      }))));
      if (!SS.ART_ON.includes('ralph-bow-flop') || !SS.ART_ON.includes('louie-sit')) out.push('the cats are not switched on');
      // Ralph's bare flop wiggles through its frames; his dressed flops are one picture
      const fr = t => (SS.artCatKey('ralph', 'flop', { t }) || {}).view, fb = t => (SS.artCatKey('ralph', 'flop', { t, bow: true }) || {}).view;
      if (new Set([0, 260, 520, 780].map(fr)).size < 2) out.push('Ralph\'s bare flop does not wiggle');
      if (new Set([0, 260, 520].map(fb)).size !== 1) out.push('Ralph\'s bowtie flop should be one picture');
      return { out, info };
    });
    report('the cats (Job 4, Finish-art Job 1): switched on, every pose in every hat and the bowtie from a picture, both party-hat colors, no hat on the curl, no bowtie under a hat, feet on the floor, Ralph\'s flop wiggles', r.out.concat(errors));
    r.info.forEach(l => console.log('     (' + l + ')'));
    await ctx.close();
  }
  // ---------- 4f2. the chores in pictures (Dec 10 Dev prompt, Job 1) ----------
  // every chore piece is listed, decodes and is anchored at its bottom centre; each chore draws its pieces from the pictures
  // (all but plate-stack, which can't grow plate by plate) and none in code. The 10% size rule is for pieces in the room:
  // a chore picture is drawn at 1x or 2x and must fit the 240 px wide chore screen instead
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const out = [], A = StudioArt, G = SSG; G.confirm = null; G.openMode('sandbox'); G.menu = null;
      const ids = [].concat(...Object.values(SS.CHORE_ART));
      if (ids.length !== 29) out.push('the chores list ' + ids.length + ' pieces, not 29');
      ids.forEach(id => {
        const e = A.list[id]; if (!e) { out.push(id + ': not switched on'); return; }
        if (e.kind !== 'minigame') out.push(id + ': kind ' + e.kind + ', not minigame');
        if (!A.has(id, 'one')) { out.push(id + ': does not decode'); return; }
        const sz = A.size(id, 'one'), an = A.anchor(id, 'one');
        if (Math.abs(an[0] - (sz[0] - 1) / 2) > 1.5 || an[1] < sz[1] - 3 || an[1] > sz[1]) out.push(id + ': anchor ' + an + ' is not the bottom centre of ' + sz.join(' x '));
        if (sz[0] * 2 > 240 && sz[0] > 120) out.push(id + ': too wide for the chore screen');
      });
      if (!SS.choreArtOn()) out.push('the chores are not in pictures: ' + SS.choreArtMissing().join(', '));
      const keep = A.paint, seen = {}, code0 = SS.choreCodeDrawn; A.paint = function (id) { seen[id] = 1; return keep.apply(this, arguments); };
      const draw = () => SS.drawChore(G, 240, G.H);
      try {
        const tweak = {
          mow: m => { draw(); m.faceR = true; },
          weed: m => { draw(); m.weeds[0].pull = 10; m.weeds[1].out = true; m.weeds[1].fly = performance.now(); },
          water: m => { m.can = [3, 3]; },
          rake: m => { m.tool = [2, 2]; draw(); m.leaves.slice(0, 10).forEach(l => { l.inPile = true; l.t = 0; }); },
          shovel: m => { m.tool = [3, 3]; m.path.slice(0, 9).forEach(s => { s.snow = 0; }); },
          dishes: m => { draw(); m.spots[0].left = .5; m.down = { x: 120, y: 120, x0: 120, y0: 120 }; m.stack = 2; },
          vacuum: m => { m.tool = [3, 3]; },
          laundry: m => { m.cat = false; m.items.forEach((it, i) => [0, 1, 2].forEach(f => { m.cur = i; m.fold = f; m.stack = i; draw(); })); }
        };
        SS.CHORES.forEach(ch => { SS.openChore(G, ch.id); tweak[ch.id](G.menu); draw(); G.menu = null; });
      } catch (e) { out.push('chores: ' + e.message); } finally { A.paint = keep; G.menu = null; }
      ids.filter(id => id !== 'plate-stack' && !seen[id]).forEach(id => out.push(id + ': never drawn in its chore'));
      if (SS.choreCodeDrawn !== code0) out.push((SS.choreCodeDrawn - code0) + ' chore pieces drawn in code');
      return out;
    });
    report('the chores in pictures (Dec 10 Job 1): 29 pieces listed, decoded, anchored bottom centre, each drawn in its chore, none in code', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 4f. Christmas morning and cooking (Job 3, Dec 8): state pictures, the small code touches, cooking in pictures ----------
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const out = [], A = StudioArt, G = SSG; G.confirm = null; G.openMode('sandbox');
      let n = 0;
      const px = (id, o, rot) => { const s = SS.pieceSprite(Object.assign({ uid: 'j3-' + (n++), id, sw: 0 }, o), null, 0, { rot: rot || 0 }); return s.cv.getContext('2d').getImageData(0, 0, s.cv.width, s.cv.height).data; };
      const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
      // every state each rule can give is a picture, and each looks different from the plain one
      const cases = {
        'christmas-gift': [[{ gift: 0 }, 'gift0'], [{ gift: 1 }, 'gift1'], [{ gift: 2 }, 'gift2'], [{ gift: 3 }, 'gift3'], [{ gift: 2, opened: 2 }, 'open2']],
        'plated-meal': [[{ eaten: 0 }, 'full'], [{ eaten: 1 }, 'half'], [{ eaten: 2 }, 'crumbs']],
        easel: [[{}, ''], [{ work: 1 }, 'work1'], [{ work: true }, 'work3'], [{ work: 1, craftPic: 1 }, 'craft1'], [{ work: 3, craftPic: 1 }, 'craft2'], [{ work: 2, canvasBack: true }, 'back']],
        'studio-easel': [[{}, 'work3'], [{ work: 0 }, ''], [{ work: 2 }, 'work2'], [{ work: 4 }, 'work3']],
        fridge: [[{}, ''], [{ open: true }, 'open']],
        'cat-bowls': [[{ level: 0 }, 'empty'], [{ level: 2 }, 'full']],
        'litter-box': [[{ clumps: 0 }, 'clean'], [{ clumps: 2 }, 'clumps2'], [{ clumps: 3 }, 'clumps3']]
      };
      Object.keys(cases).forEach(id => {
        const d = SS.DEF[id]; if (!SS.artPieceReady(d)) { out.push(id + ': not ready to draw from pictures'); return; }
        cases[id].forEach(([o, want]) => { const v = SS.artPieceView(d, o, 0), got = v.view.split('.').slice(1).join('.'); if (got !== want) out.push(id + ' ' + JSON.stringify(o) + ': shows ' + (got || 'plain') + ', not ' + (want || 'plain')); if (!A.has(id, v.view)) out.push(id + ': no picture ' + v.view); });
      });
      // the fridge's notes go while its door is open; the bookshelf's gap and the laptop's screen show over their pictures
      const notes = (o) => { const keep = A.draw, ids = []; A.draw = function (c, id) { ids.push(id); return keep.apply(this, arguments); }; try { px('fridge', o); } finally { A.draw = keep; } return ids.indexOf('prop-fridge-notes') >= 0; };
      if (!notes({})) out.push('fridge: the notes picture is not on the closed door');
      if (notes({ open: true })) out.push('fridge: the notes picture shows while the door is open');
      if (same(px('bookshelf', {}), px('bookshelf', { out: true }))) out.push('bookshelf: no gap while a book is out');
      if (same(px('desk', {}), px('desk', { typing: 5 }))) out.push('desk: the laptop screen does not change while he types');
      if (same(px('desk', { typing: 5 }), px('desk', { typing: 99 }))) out.push('desk: a cat on the keyboard looks like typing');
      // cooking: every picture it needs is on, and the pan, boards, knife, the chopped ingredient and the dishes draw from them
      if (SS.cookArtMissing().length) out.push('cooking is missing: ' + SS.cookArtMissing().slice(0, 5).join('; '));
      if (!SS.cookArtOn()) out.push('cooking is not in pictures');
      const keep = A.paint, seen = {}; A.paint = function (id) { seen[id] = 1; return keep.apply(this, arguments); };
      try {
        SS.DISHES.forEach((d, i) => {
          G.menu = null; SS.openCooking(G, i); SS.drawCooking(G, 240, G.H); if (!seen['dish-' + d.id]) out.push(d.name + ': the recipe card does not show its picture');
          SS.cookStart(G); d.steps.forEach((st, k) => { const m = G.menu; m.step = k; m.game = st[1]; m.n = 2; m.angle = 3; SS.drawCooking(G, 240, G.H);
            if (st[1] === 'chop') { const ing = SS.cookChopIngr(d, st); if (!ing || !seen[ing]) out.push(d.name + ', ' + st[0] + ': the ingredient on the board is not its picture'); } });
        });
        ['cast-iron-pan', 'cutting-board', 'chef-knife'].forEach(id => { if (!seen[id]) out.push('cooking: ' + id + ' is never drawn'); });
      } catch (e) { out.push('cooking: ' + e.message); } finally { A.paint = keep; G.menu = null; }
      return out;
    });
    report('Christmas morning and cooking (Job 3): every state picture, the fridge notes, the book gap, the typing screen, cooking in pictures', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4d. people switched on (Job 1, Dec 8): drawn faces, Sarah's day hair, the screens outside the home ----------
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox');
      if (!StudioArt.has('body-sarah', 'style.front')) return ['Sarah\'s body pictures are not switched on'];
      // a head with its face drawn in (face: drawn) gets no code face at Style size; prints and extras still go over it
      ['sarah', 'keegan'].forEach(who => {
        if (!SS.artDrawnFace(who)) out.push(who + '\'s head is not marked face: drawn');
        const keep = SS.codeFace, asked = []; SS.codeFace = function (L, o, H, f, what) { asked.push(what); return keep.apply(this, arguments); };
        try { const o = JSON.parse(JSON.stringify(SS.outfitOf(G, who))); o.glasses = { id: 'clear-glasses', sw: 0 }; o._n = Math.random(); SS.artPersonStack(who, o, SS.lookOf(G, who), SS.hairColors(G, who), 'style', 'front', false); } finally { SS.codeFace = keep; }
        if (asked.indexOf('face') >= 0) out.push(who + ': the code face is drawn over the drawn face');
        if (SS.clothById('clear-glasses') && asked.indexOf('extras') < 0) out.push(who + ': the code extras (glasses) are not drawn over the picture');
      });
      // Sarah's day hair is her curly bob (PR #471) in a new game; she can still pick the pinned curls
      const fresh = SS.outfitOf({ save: { style: {} }, menu: null }, 'sarah');
      if (fresh.hair !== 'sarah-curls') out.push('a new game\'s Sarah wears ' + fresh.hair + ', not sarah-curls');
      if (SS.styleCards(G, 'sarah', 'hair').map(c => c.hair).indexOf('pinned') < 0) out.push('pinned is gone from Sarah\'s hair list');
      // and she draws in pictures in it, both sizes
      const o = SS.outfitOf(G, 'sarah'), keepO = JSON.parse(JSON.stringify(o)); o.hair = 'sarah-curls';
      if (!SS.artFigure('sarah', SS.lookOf(G, 'sarah'), o, SS.hairColors(G, 'sarah'), 0)) out.push('Sarah in sarah-curls is not a picture figure on the Style screen');
      Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keepO);
      // the screens that drew the code figure directly: cooking (Keegan's Style picture), the street and its lot card (Sarah's
      // map picture), the visitor chat (Sarah's Style picture)
      const spy = (name) => { const was = SS[name], n = { hits: 0 }; SS[name] = function () { const r = was.apply(this, arguments); if (r) n.hits++; return r; }; return { n, undo: () => { SS[name] = was; } }; };
      const st = spy('artStyleAt'), mp = spy('artMapAt');
      try {
        SS.openCooking(G, 4); SS.drawCooking(G, 240, G.H); if (!st.n.hits) out.push('cooking: Keegan is not his picture figure');
        st.n.hits = 0; G.menu = null; SS.openStreet(G); SS.drawStreet(G, 240, G.H); if (!mp.n.hits) out.push('the street: Sarah is not her picture figure');
        G.menu = null; G.knock = { who: 'dot' }; SS.letIn(G); if (G.menu && G.menu.kind === 'visit') { SS.drawVisit(G, 240, G.H); if (!st.n.hits) out.push('the visitor chat: Sarah is not her picture figure'); }
      } catch (e) { out.push('screens: ' + e.message); } finally { st.undo(); mp.undo(); G.menu = null; }
      return out;
    });
    report('people switched on (Job 1): no code face over drawn faces, Sarah\'s curly bob, cooking, the street and the visitor chat in pictures', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4c. the pose check (Dec 7): coats, patterns, hats and faces on the pose pictures ----------
  {
    const { ctx, page, errors } = await open('?art=all');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox');
      if (!StudioArt.ids('pose').length) return out;
      // every pose picture a face shows in has head points (art.json heads), Keegan asleep aside (no hair to find; eyes closed)
      StudioArt.ids('pose').forEach(id => { const e = StudioArt.entry(id), pair = /^pose-(hug|kiss|cuddle|bed-pair)$/.test(id);
        (pair ? [/^pose-(hug|kiss)$/.test(id) ? 'map.side' : 'map.front'] : ['sarah', 'keegan'].reduce((a, w) => a.concat(e.views.map(v => w + '.map.' + v)), [])).forEach(v => {
          if (!StudioArt.has(id, v) || (id === 'pose-sleep' && /^keegan/.test(v))) return;
          const h = e.heads && e.heads[v]; if (!h) { out.push(id + ' ' + v + ': no head points'); return; }
          (pair ? [h.sarah, h.keegan] : [h]).forEach(q => { if (!q || !q.head || (!/back/.test(v) && !q.face)) out.push(id + ' ' + v + ': head points incomplete'); });
        }); });
      const draw = (who, o) => { const cv = document.createElement('canvas'); cv.width = 90; cv.height = 70; SS.artMapPose(cv.getContext('2d'), who, 45, 50, Object.assign({ look: SS.mapWear(G, who) }, o)); return cv.toDataURL(); };
      const poses = { sit: { pose: 'sit', seatH: 12, sit: 'front' }, kneel: { act: { kind: 'kneel' } }, gift: { act: { kind: 'arms', name: 'gift' } }, 'sit back': { pose: 'sit', seatH: 12, sit: 'back', back: true } };
      ['sarah', 'keegan'].forEach(who => {
        const o = SS.outfitOf(G, who), keep = JSON.parse(JSON.stringify(o));
        // the hat stays on in a pose; the face blinks like standing (t 0 open, a blink time closed)
        Object.keys(poses).forEach(k => { const a = draw(who, Object.assign({ t: 0 }, poses[k])); o.hat = { id: 'pink-cap', sw: 0 }; const b = draw(who, Object.assign({ t: 0 }, poses[k])); delete o.hat; if (a === b) out.push(who + ' ' + k + ': the hat drops in the pose'); });
        let bt = null; for (let t = 0; t < 20000 && bt === null; t += 25) if (StudioRig.blink(t, who === 'sarah' ? 3 : 7)) bt = t;
        let open = 0; for (let t = 0; t < 20000; t += 25) if (!StudioRig.blink(t, who === 'sarah' ? 3 : 7)) { open = t; break; }
        // the pose pictures have their own drawn faces (studio PR #473): no code eyes go on them, so no code blink either (Job 1, Dec 8)
        if (bt !== null && draw(who, Object.assign({ t: open }, poses.sit)) !== draw(who, Object.assign({ t: bt }, poses.sit))) out.push(who + ': a code face is still drawn on the pose picture');
        // a coat is the pose's top
        o.coat = { id: 'long-wool-coat', sw: 0 }; const D = SS.mapWear(G, who); if (SS.artPoseColors(G, who, D).top !== D.coat[1]) out.push(who + ': with a coat on, the pose top is not the coat'); delete o.coat;
        Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep);
      });
      // Sarah in a dress or a skirt sits and kneels in the skirt picture (sarah-skirt, PR #478); the tartan pajamas keep trousers
      { const o = SS.outfitOf(G, 'sarah'), keep = JSON.parse(JSON.stringify(o));
        const pic = () => draw('sarah', Object.assign({ t: 0 }, poses.sit));
        delete o.dress; o.top = { id: 'black-tee', sw: 0 }; o.bottom = { id: 'straight-jeans', sw: 0 }; const jeans = pic();
        o.bottom = { id: 'pleated-skirt', sw: 0 }; const sk = pic(); if (!SS.artWearsSkirt(SS.mapWear(G, 'sarah'))) out.push('a skirt is not seen as a skirt');
        delete o.top; delete o.bottom; o.dress = { id: 'wrap-dress', sw: 0 }; const dr = pic(); if (!SS.artWearsSkirt(SS.mapWear(G, 'sarah'))) out.push('a dress is not seen as a skirt');
        o.dress = { id: 'christmas-pajamas', sw: 0 }; if (SS.artWearsSkirt(SS.mapWear(G, 'sarah'))) out.push('the Christmas pajamas (trousers) use the skirt picture');
        if (StudioArt.has('pose-lounge', 'sarah-skirt.map.side') && (sk === jeans || dr === jeans)) out.push('a skirt or a dress sits in the trousers picture');
        Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep); }
      // the red tartan pajamas stay red (the plaid lines cover less than half)
      const o = SS.outfitOf(G, 'sarah'), keep = JSON.parse(JSON.stringify(o)); delete o.top; delete o.bottom; o.dress = { id: 'christmas-pajamas', sw: 0, pats: { set: { p: 'plaid', b: '#f3ead8' } } };
      const pj = SS.artPoseColors(G, 'sarah', SS.mapWear(G, 'sarah')); if (pj.top !== '#b8434a' || pj.bottoms !== '#b8434a') out.push('the tartan pajamas are not red in a pose: ' + pj.top);
      Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep);
      return out;
    });
    report('the pose check (Dec 7, Dec 8): head points on every pose picture, the hat stays on, no code face over the drawn one, skirts and dresses in the skirt picture, a coat and the tartan pajamas keep their colors', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 4e. outfit paint stays in pictures (Keegan, Dec 9 bug) ----------
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = []; G.confirm = null; G.openMode('sandbox');
      if (!StudioArt.has('body-sarah', 'style.front')) return ['Sarah\'s body pictures are not switched on'];
      const o = SS.outfitOf(G, 'sarah'), keep = JSON.parse(JSON.stringify(o)), L = SS.lookOf(G, 'sarah'), H = SS.hairColors(G, 'sarah');
      try {
        delete o.dress; delete o.coat; o.top = { id: 'lilac-hoodie', sw: 0 }; o.bottom = { id: 'straight-jeans', sw: 0 };
        // the paint tray offers only the parts the hoodie's picture has: its body, not sleeves or hood
        const parts = SS.artClothParts(G, 'sarah', SS.clothById('lilac-hoodie'));
        if (parts.indexOf('sleeves') >= 0 || parts.indexOf('hood') >= 0) out.push('the hoodie\'s paint tray offers parts its picture lacks: ' + parts);
        if (parts[0] !== 'body') out.push('the hoodie\'s main part is not first in the paint tray: ' + parts);
        // paint saved on a part the picture lacks (an old save) keeps her in her picture, front, side and back
        o.top.colors = { sleeves: '#4f6a9e' }; o.top.pats = { hood: { p: 'dots', b: '#fff6ea' } }; o.bottom.colors = { button: '#e46f8b' };
        ['front', 'side', 'back'].forEach(v => { if (!SS.artPersonStack('sarah', o, L, H, 'style', v, false)) out.push('paint on a part the picture lacks turns her to code (' + v + ')'); });
        // painting the main part still shows
        const a = SS.artPersonStack('sarah', o, L, H, 'style', 'front', false).cv.toDataURL();
        o.top.colors.body = '#4f6a9e'; const b = SS.artPersonStack('sarah', o, L, H, 'style', 'front', false).cv.toDataURL();
        if (a === b) out.push('painting the hoodie\'s body changes nothing');
        // in code art every part is offered
        StudioArt.code = true; const cp = SS.artClothParts(G, 'sarah', SS.clothById('lilac-hoodie')); StudioArt.code = false;
        if (cp.length !== 3) out.push('in code art the hoodie does not offer all three parts: ' + cp);
      } catch (e) { out.push('outfit paint: ' + e.message); } finally { StudioArt.code = false; Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep); }
      return out;
    });
    report('outfit paint stays in pictures (Dec 9): the paint tray offers only parts the picture has, and old paint on a missing part keeps her in her picture', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4f. no code flash on the Style screen with lazy decoding (Dec 9 sweep A 11) ----------
  {
    const { ctx, page, errors } = await open('?lazy');
    const bad = await page.evaluate(async () => {
      const G = SSG, out = [], frame = () => new Promise(ok => requestAnimationFrame(() => requestAnimationFrame(ok)));
      G.confirm = null; G.openMode('sandbox'); SS.stopActions && SS.stopActions(G);
      // a figure is code when it is the code figure's size (52 wide) while every layer of the look is listed
      const watch = async (what, n) => {
        for (let i = 0; i < (n || 30); i++) {
          await frame(); const m = G.menu; if (!m || m.kind !== 'style') return;
          const f = SS.figure(G, m.who, m.face, G.t);
          if (f.width !== SS.ART_FIG_SIZE[0]) { out.push(what + ': a code figure (' + f.width + ' x ' + f.height + ') on frame ' + i); return; }
        }
      };
      SS.openStyle(G, 'sarah'); await watch('open Style (Sarah)');
      for (const f of [1, 2, 3, 0]) { G.menu.face = f; await frame(); } await watch('a fast spin');
      G.menu.who = 'keegan'; G.menu.face = 0; SS.styleWarm(G, 'keegan'); await watch('switch to Keegan');
      for (let i = 0; i < 5; i++) { G.menu.sleep = !G.menu.sleep; await watch('the moon and the sun', 4); }
      G.menu.sleep = false; G.menu.who = 'sarah';
      for (const id of ['cable-sweater', 'wide-leg-trousers', 'white-sneakers', 'black-beanie']) { if (SS.clothById(id)) { SS.wear(G, 'sarah', id); await watch('wearing ' + id); } }
      SS.closeStyle(G); await frame(); SS.openStyle(G, 'sarah'); await watch('leave Style and come back at once');
      // the card icons: a fresh tab shows picture icons (or an empty spot while decoding), never the code icon
      const d = SS.clothById('cable-sweater'), ic = SS.artPieceIcon(d, 'sarah', 0, G); if (!ic) out.push('a card icon fell back to code while its picture decoded');
      SS.closeStyle(G);
      return out;
    });
    report('no code flash on the Style screen with lazy decoding (Dec 9 sweep A 11): open, a fast spin, Keegan, the moon, new pieces, leaving and coming back, card icons', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4g. the Style screen sweep (Dec 9): every piece in pictures, taps on the picture figure, hats, overalls ----------
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = [], A = StudioArt; G.confirm = null; G.openMode('sandbox'); SS.openStyle(G, 'sarah');
      const tabs = SS.STYLE_TABS, held = SS.ART_PEOPLE_WAIT || [];
      for (const who of ['sarah', 'keegan']) {
        G.menu.who = who; G.menu.sleep = false;
        const o = SS.outfitOf(G, who), keep = JSON.parse(JSON.stringify(o)), L = SS.lookOf(G, who), H = SS.hairColors(G, who);
        // E 1: every piece they can wear, every swatch (front) and all four faces (first swatch), Style and the map
        const pieces = []; tabs.forEach(t => SS.styleCards(G, who, t).forEach(it => { if (it.piece && pieces.indexOf(it.piece) < 0) pieces.push(it.piece); }));
        if (pieces.some(d => held.indexOf(d.id) >= 0)) out.push(who + ': a held piece (' + held + ') is on a wardrobe tab (D 4)');
        for (const d of pieces) {
          if (!A.entry(d.id)) continue;   // not switched on: code by design
          const cur = SS.outfitOf(G, who); if ((cur[d.slot] || {}).id !== d.id) SS.wear(G, who, d.id);   // wearing what's on takes it off
          if ((cur[d.slot] || {}).id !== d.id) { out.push(who + ': ' + d.id + ' does not go on'); continue; }
          if (cur.dress && (cur.top || cur.bottom)) out.push(who + ': ' + d.id + ' leaves a dress and a top or bottom on together (C 6)');
          d.sw.forEach((sw, i) => { cur[d.slot].sw = i; if (!SS.artFigure(who, L, cur, H, 0)) out.push(who + ': ' + d.id + ' swatch ' + (i + 1) + ' draws in code'); });
          cur[d.slot].sw = 0;
          [1, 2, 3].forEach(f => { if (!SS.artFigure(who, L, cur, H, f)) out.push(who + ': ' + d.id + ' draws in code at face ' + f); });
          if (!SS.artPersonStack(who, cur, L, H, 'map', 'front', false)) out.push(who + ': ' + d.id + ' draws in code on the map');
          Object.keys(cur).forEach(k => delete cur[k]); Object.assign(cur, JSON.parse(JSON.stringify(keep)));
        }
        // their sleep outfits too
        G.menu.sleep = true; const so = SS.outfitOf(G, who); [0, 1, 2, 3].forEach(f => { if (!SS.artFigure(who, L, so, H, f)) out.push(who + '\'s sleep outfit draws in code at face ' + f); }); G.menu.sleep = false;
        // G 1: a tap on each worn piece of the picture figure opens that piece, at all four faces
        const look = who === 'sarah' ? { top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 }, shoes: { id: 'white-sneakers', sw: 0 }, hat: { id: 'beanie', sw: 0 } } : { top: { id: 'plain-tee', sw: 0 }, bottom: { id: 'khaki-chinos', sw: 0 }, shoes: { id: 'white-sneakers', sw: 0 }, hat: { id: 'black-cap', sw: 0 } };
        const tl = Object.assign({ hair: o.hair }, look);
        [0, 1, 2, 3].forEach(f => {
          const seen = {}; for (let y = 0; y < 168; y += 2) for (let x = 0; x < 88; x += 2) { const sl = SS.artSlotAt(who, tl, L, f, x, y); if (sl) seen[sl] = 1; }
          Object.keys(look).forEach(sl => { if (!seen[sl] && !(sl === 'shoes' && f === 2)) out.push(who + ' face ' + f + ': no tap on the figure opens the ' + sl + ' (G 1)'); });
          if (SS.artSlotAt(who, tl, L, f, 44, 2) === 'shoes') out.push(who + ': a tap on the head opens the shoes');
        });
        // D 2: no hair drawn above a hat's crown, any of their hairstyles, every hat, four faces
        const hats = SS.CLOTHES.filter(d => d.slot === 'hat' && A.entry(d.id) && held.indexOf(d.id) < 0 && SS.wearsPiece(G, who, d));
        for (const hair of SS.hairFor ? SS.hairFor(who) : [o.hair]) for (const hat of hats) for (const f of [0, 1, 2]) {
          const v = 'style.' + ['front', 'side', 'back'][f], hv = who + '.' + v; if (!A.has(hat.id, hv)) continue;
          const wear = { hair, hat: { id: hat.id, sw: 0 }, top: { id: 'plain-tee', sw: 0 }, bottom: look.bottom }, fig = SS.artFigure(who, L, wear, H, f);
          if (!fig) { out.push(who + ' ' + hair + ' + ' + hat.id + ' face ' + f + ': in code'); continue; }
          const an = A.anchor('body-' + who, v), ha = A.anchor(hat.id, hv), hp = A.paint(hat.id, hv, {}), hd = hp.getContext('2d').getImageData(0, 0, hp.width, hp.height).data;
          let top = -1; for (let i = 3; i < hd.length && top < 0; i += 4) if (hd[i] > 128) top = Math.floor((i - 3) / 4 / hp.width);
          const rows = an[1] - ha[1] + top; if (rows <= 0) continue;
          const fd = fig.getContext('2d').getImageData(0, 0, fig.width, rows).data; let n = 0; for (let i = 3; i < fd.length; i += 4) if (fd[i] > 128) n++;
          if (n > 0) out.push(who + ' ' + hair + ' + ' + hat.id + ' face ' + f + ': ' + n + ' pixels above the crown (D 2)');
        }
        Object.keys(o).forEach(k => delete o[k]); Object.assign(o, keep);
      }
      // D 1: the code face overlay carries no code hair, side face, every hairstyle, with and without a hat
      const L = SS.lookOf(G, 'sarah'), H = SS.hairColors(G, 'sarah');
      Object.keys(SS.HAIRSTYLES).forEach(hair => [null, 'beanie'].forEach(hat => { const o = { hair }; if (hat) o.hat = { id: hat, sw: 0 };
        const cv = SS.codeFace(L, o, H, 1, 'print'), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 0) n++;
        if (n) out.push('the side code overlay draws ' + n + ' pixels of code hair for ' + hair + (hat ? ' under a ' + hat : '') + ' (D 1)'); }));
      // C 4: overalls draw over the top (the bib shows on a tee)
      const so = { hair: SS.outfitOf(G, 'sarah').hair, top: { id: 'plain-tee', sw: 0 } };
      const a = SS.artFigure('sarah', L, Object.assign({ bottom: { id: 'overalls', sw: 0 } }, so), H, 0), b = SS.artFigure('sarah', L, Object.assign({ bottom: { id: 'straight-jeans', sw: 0 } }, so), H, 0);
      if (a && b) { const da = a.getContext('2d').getImageData(0, 60, 88, 20).data, db = b.getContext('2d').getImageData(0, 60, 88, 20).data; let diff = 0; for (let i = 0; i < da.length; i++) if (da[i] !== db[i]) diff++; if (diff < 40) out.push('overalls don\'t show over a tee: the chest is the tee (C 4)'); }
      SS.closeStyle(G);
      return out;
    });
    report('the Style sweep (Dec 9): every piece and swatch in pictures at four faces and on the map, sleep outfits, taps open the piece under the finger, no hair above a hat, no code hair in the overlay, overalls over the top, no dress with a top, the held hat off the tabs', bad.concat(errors));
    await ctx.close();
  }
  // ---------- 4d. the last four poses (Dec 8): the phone, the bath, cuddling up and lying in together ----------
  // spec 012 part H on each: both bodies, 10 outfits with a dress and a skirt, all four turns (a front picture flips for the
  // side turns), a picture every time and never a code figure; head points, no code face over the drawn one, Sarah's skirt
  // picture in a dress or a skirt, and Keegan never in her clothes
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready);
      const G = SSG, out = [], A = StudioArt; G.confirm = null; G.openMode('sandbox');
      const ids = ['pose-phone', 'pose-bath', 'pose-cuddle', 'pose-bed-pair'];
      ids.forEach(id => { if (!A.entry(id)) out.push(id + ': not switched on'); });
      if (out.length) return out;
      // head points on every picture (the pairs: one for each of them)
      ids.forEach(id => { const e = A.entry(id), pair = !e.bodies; (pair ? ['map.front'] : e.bodies.map(b => b + '.map.front')).forEach(v => {
        const h = e.heads && e.heads[v]; if (!h) { out.push(id + ' ' + v + ': no head points'); return; }
        (pair ? [h.sarah, h.keegan] : [h]).forEach(q => { if (!q || !q.head || !q.face) out.push(id + ' ' + v + ': head points incomplete'); }); }); });
      const px = cv => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i]) n++; return n; };
      const canvas = () => { const cv = document.createElement('canvas'); cv.width = 90; cv.height = 70; return cv; };
      // 10 outfits from the clothing pictures each can wear (Sarah: the first a dress, the second a skirt)
      const cloth = A.ids('cloth').map(id => SS.clothById(id)).filter(Boolean);
      const of = (who, slot) => cloth.filter(d => d.slot === slot && (A.entry(d.id).bodies || []).indexOf(who) >= 0 && !(who === 'keegan' && SS.herOnly(d)));
      const outfits = who => { const tops = of(who, 'top'), bots = of(who, 'bottom'), dr = of(who, 'dress'), sk = bots.filter(d => d.kind === 'skirt'), L = [];
        for (let i = 0; i < 10; i++) { if (who === 'sarah' && i === 0 && dr.length) L.push({ dress: { id: dr[0].id, sw: 0 } }); else if (who === 'sarah' && i === 1 && sk.length) L.push({ top: { id: tops[0].id, sw: 0 }, bottom: { id: sk[0].id, sw: 0 } }); else L.push({ top: { id: tops[i % tops.length].id, sw: i % 2 }, bottom: { id: bots[i % bots.length].id, sw: i % 2 } }); }
        return L; };
      const wear = (who, o) => { const w = SS.outfitOf(G, who); Object.keys(w).forEach(k => delete w[k]); Object.assign(w, JSON.parse(JSON.stringify(o))); };
      const keep = { sarah: JSON.parse(JSON.stringify(SS.outfitOf(G, 'sarah'))), keegan: JSON.parse(JSON.stringify(SS.outfitOf(G, 'keegan'))) };
      const shots = {};
      ['sarah', 'keegan'].forEach(who => outfits(who).forEach((o, i) => { wear(who, o);
        [false, true].forEach(flip => {   // a front picture: the two front turns draw it as is, the two side turns flipped
          const tag = who + ' outfit ' + i + (flip ? ' flipped' : '');
          [['phone', { arms: 'phone', pose: 'stand' }], ['phone sitting', { arms: 'phone', pose: 'sit', seatH: 12 }]].forEach(([k, o2]) => {
            const cv = canvas(); if (SS.artMapPose(cv.getContext('2d'), who, 45, 60, Object.assign({ look: SS.mapWear(G, who), t: 0, flip }, o2)) === null || !px(cv)) out.push(tag + ' ' + k + ': no picture'); else shots[tag + k] = cv.toDataURL(); });
          const cb = canvas(); if (!SS.artBath(cb.getContext('2d'), who, 45, 40, { flip }) || !px(cb)) out.push(tag + ' bath: no picture');
        });
      }));
      // the top follows the outfit in the phone picture; Sarah in a dress or a skirt stands in her skirt picture
      if (shots['sarah outfit 2phone'] === shots['sarah outfit 3phone']) out.push('the phone picture does not follow the outfit');
      { wear('sarah', { top: { id: 'black-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } }); const D = SS.mapWear(G, 'sarah');
        const a = canvas(); SS.artMapPose(a.getContext('2d'), 'sarah', 45, 60, { look: D, arms: 'phone', t: 0 }); wear('sarah', { dress: { id: 'wrap-dress', sw: 0 } });
        const b = canvas(); SS.artMapPose(b.getContext('2d'), 'sarah', 45, 60, { look: SS.mapWear(G, 'sarah'), arms: 'phone', t: 0 }); if (A.has('pose-phone', 'sarah-skirt.map.front') && a.toDataURL() === b.toDataURL()) out.push('a dress stands with the phone in the trousers picture'); }
      // Keegan never in her clothes: a dress put on him is gone from his phone picture
      { wear('keegan', { top: { id: 'black-tee', sw: 0 }, bottom: { id: 'straight-jeans', sw: 0 } }); const a = SS.artPoseColors(G, 'keegan', SS.mapWear(G, 'keegan'));
        const w = SS.outfitOf(G, 'keegan'); w.dress = { id: 'wrap-dress', sw: 0 }; const D = SS.mapWear(G, 'keegan'); if (D.dress) out.push('Keegan wears her dress on the map');
        const b = SS.artPoseColors(G, 'keegan', D); if (a.top !== b.top || a.bottoms !== b.bottoms) out.push('her dress changed Keegan\'s phone picture'); }
      // no code face on the phone picture (no code blink); seen from behind, the standing back picture (no code figure)
      ['sarah', 'keegan'].forEach(who => { wear(who, keep[who]); let bt = null; for (let t = 0; t < 20000 && bt === null; t += 25) if (StudioRig.blink(t, who === 'sarah' ? 3 : 7)) bt = t;
        const d = t => { const cv = canvas(); SS.artMapPose(cv.getContext('2d'), who, 45, 60, { look: SS.mapWear(G, who), arms: 'phone', t }); return cv.toDataURL(); };
        if (bt !== null && d(0) !== d(bt)) out.push(who + ': a code face blinks on the phone picture');
        if (SS.artMapPerson(canvas().getContext('2d'), who, 45, 60, { look: SS.mapWear(G, who), arms: 'phone', back: true, t: 0 }) === null) out.push(who + ': with the phone from behind, not the standing back picture'); });
      // the pairs, each in all 10 of each one's outfits: a picture every time, and the tops follow the outfits
      ['pose-cuddle', 'pose-bed-pair'].forEach(id => { const seen = {}; const so = outfits('sarah'), ko = outfits('keegan');
        for (let i = 0; i < 10; i++) { wear('sarah', so[i]); wear('keegan', ko[i]); const P = SS.artPairPic(id); if (!P || !px(P.im)) { out.push(id + ' outfit ' + i + ': no picture'); continue; } seen[P.im.toDataURL()] = 1; }
        if (Object.keys(seen).length < 2) out.push(id + ': the tops do not follow the outfits'); });
      // the bath: only the skin and hair recolor
      { wear('sarah', keep.sarah); const a = canvas(); SS.artBath(a.getContext('2d'), 'sarah', 45, 40, {}); const lk = SS.lookOf; SS.lookOf = (g, w) => Object.assign(lk(g, w), { skin: SS.SKINS[12] });
        const b = canvas(); SS.artBath(b.getContext('2d'), 'sarah', 45, 40, {}); SS.lookOf = lk; if (a.toDataURL() === b.toDataURL()) out.push('the bath picture does not follow her skin'); }
      ['sarah', 'keegan'].forEach(who => wear(who, keep[who]));
      return out;
    });
    // ?art=code: all four stay code
    const off = await (async () => { const o2 = await open('?art=code'); const r = await o2.page.evaluate(() => { SSG.confirm = null; SSG.openMode('sandbox'); const c = document.createElement('canvas').getContext('2d'); return SS.artMapPose(c, 'sarah', 40, 40, { look: SS.mapWear(SSG, 'sarah'), arms: 'phone' }) === null && !SS.artBath(c, 'sarah', 40, 40, {}) && !SS.artPairPic('pose-cuddle') && !SS.artPairPic('pose-bed-pair'); }); await o2.ctx.close(); return r; })();
    if (!off) bad.push('the last poses draw with ?art=code');
    report('the last four poses (Dec 8): the phone standing and sitting, the bath, cuddling up and lying in together, both of them in 10 outfits each and flipped; the skirt picture, Keegan never in her clothes, no code face; code with ?art=code', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 4g. the memory book's photo-size poses (Dec 8): every file there, anchors inside, never on the map ----------
  // the pose entries' "photo" size (spec 007 part A, Portrait photos): each picture and part map decodes, its anchor (the feet)
  // is inside the picture, there's no head-point face over it, and drawing every map pose (both of them, all acts, flipped, the
  // pairs, the bath) never asks for a photo picture
  {
    const { ctx, page, errors } = await open('');
    const bad = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready); await StudioArt.loadAll();
      const G = SSG, out = [], A = StudioArt; G.confirm = null; G.openMode('life'); SS.stopSarahIdle(G);
      const ids = A.ids('pose').filter(id => (A.entry(id).sizes || []).indexOf('photo') >= 0);
      if (ids.length < 9) out.push('only ' + ids.length + ' poses have a photo size (9 delivered)');
      ids.forEach(id => { const e = A.entry(id); A.keys(id, e).filter(k => /\.photo\./.test(k)).forEach(k => {
        const v = k.slice(id.length + 1); if (!A.img[k] || (e.parts && !A.img[k + '.parts'])) { out.push(id + ' ' + v + ': picture or part map missing'); return; }
        const an = e.anchor && e.anchor[v], sz = A.size(id, v); if (!an) out.push(id + ' ' + v + ': no anchor'); else if (an[0] < 0 || an[1] < 0 || an[0] >= sz[0] || an[1] >= sz[1]) out.push(id + ' ' + v + ': anchor ' + an + ' outside the ' + sz + ' picture');
        if (e.heads && e.heads[v]) out.push(id + ' ' + v + ': has head points (its face is drawn in)'); }); });
      if (A.has('pose-game', 'sarah.photo.front')) out.push('pose-game has a photo picture for Sarah (Keegan only)');
      // the map never asks for the photo size
      const asked = [], has = A.has, paint = A.paint; A.has = function (id, v) { if (/photo/.test(v)) asked.push(id + ' ' + v); return has.apply(A, arguments); }; A.paint = function (id, v) { if (/photo/.test(v)) asked.push(id + ' ' + v); return paint.apply(A, arguments); };
      try {
        const c = document.createElement('canvas').getContext('2d'), acts = [null, { kind: 'kneel' }, { kind: 'type' }, { kind: 'game' }, { kind: 'eat' }, { kind: 'hugFar', toX: 6 }, { kind: 'hugFar', toX: 6, blush: true },
          { kind: 'arms', name: 'read' }, { kind: 'arms', name: 'snackEat' }, { kind: 'arms', name: 'paint' }, { kind: 'arms', name: 'stir' }, { kind: 'arms', name: 'gift' }, { kind: 'arms', name: 'bowl' }, { kind: 'arms', name: 'litter' }];
        ['sarah', 'keegan'].forEach(who => [false, true].forEach(flip => ['stand', 'sit', 'lie'].forEach(pose => {
          acts.forEach(act => [0, 12].forEach(seatH => SS.person(c, who, 60, 60, { pose, flip, act, seatH, t: 0, look: SS.mapWear(G, who) })));
          ['phone', null].forEach(arms => SS.person(c, who, 60, 60, { pose, flip, arms, t: 0, look: SS.mapWear(G, who) }));
          SS.artBath(c, who, 60, 40, { flip });
        })));
        SS.artPairPic('pose-cuddle'); SS.artPairPic('pose-bed-pair');
      } finally { A.has = has; A.paint = paint; }
      if (asked.length) out.push('the map asked for photo pictures: ' + [...new Set(asked)].slice(0, 5).join(', '));
      return out;
    });
    report('the memory book\'s photo-size poses (Dec 8): every picture and part map, anchors inside, no head points, never chosen on the map', bad.concat(errors));
    await ctx.close();
  }

  // ---------- 4h. the zoom pictures (spec 015 parts C, D and F): every pose and cat zoom picture listed, decoded, part map each, ----------
  // exactly twice its map picture's size, and its anchor (the map anchor x 2) inside it
  {
    const { ctx, page, errors } = await open('');
    const r = await page.evaluate(async () => {
      await (window.StudioArt && StudioArt.ready); await StudioArt.loadAll();
      const out = [], A = StudioArt; let poses = 0, cats = 0;
      Object.keys(A.src).filter(k => /(^|\.)zoom\./.test(k) && !/\.parts$/.test(k)).forEach(k => {
        const id = A.ids().find(i => k.indexOf(i + '.') === 0) || k.split('.')[0], v = k.slice(id.length + 1), e = A.entry(id);
        if (!e) { out.push(k + ': no art list entry'); return; }
        if (e.kind === 'cat') cats++; else poses++;
        if (!A.img[k]) { out.push(id + ' ' + v + ': does not decode'); return; }
        if (e.parts && Object.keys(e.parts).length && !A.img[k + '.parts']) out.push(id + ' ' + v + ': no part map');
        const mv = v.replace(/(^|\.)zoom\./, '$1map.'), mk = id + '.' + (e.kind === 'cat' ? v.replace(/^zoom\./, '') : mv);
        const m = A.img[mk]; if (!m) { out.push(id + ' ' + v + ': no map picture beside it (' + mk + ')'); return; }
        const z = A.img[k]; if (z.width !== m.width * 2 || z.height !== m.height * 2) out.push(id + ' ' + v + ': ' + z.width + ' x ' + z.height + ', not twice the map picture\'s ' + m.width + ' x ' + m.height);
        const an = A.anchor(id, e.kind === 'cat' ? v.replace(/^zoom\./, '') : mv); if (an && (an[0] * 2 >= z.width || an[1] * 2 >= z.height)) out.push(id + ' ' + v + ': anchor x 2 outside the picture');
      });
      return { out, poses, cats };
    });
    const bad = r.out.slice();
    if (r.poses < 51) bad.push('only ' + r.poses + ' pose zoom pictures listed (51 delivered)');
    if (r.cats < 98) bad.push('only ' + r.cats + ' cat zoom pictures listed (98 in the repo)');
    report(`the zoom pictures (spec 015): ${r.poses} pose and ${r.cats} cat zoom pictures listed, decoded, part maps, twice the map size`, bad.concat(errors));
    await ctx.close();
  }


  // ---------- 4h2. sharp at 3x (Designer mailbox, Dec 19): sitting draws the zoom3 picture; Keegan's beard isn't green or grey ----------
  // 1. at 3x sitting on a seat draws pose-lounge's zoom3 picture (three times the map's, 1:1) for Sarah, Sarah in a skirt, Keegan, and both in shorts;
  //    at 2x the zoom picture as before; no grey left in his zoom3 head (his beard his hair shade)
  // 2. the shrunk Style stack (standing at 1x, 2x, 3x): in his green flannel, no shirt green above his collar. The shrink
  //    snapped to the figure's 32 most used colors, his beard's shades weren't among them, and they took the flannel's green
  {
    const { ctx, page, errors } = await open('');
    const r = await page.evaluate(async () => {
      await StudioArt.loadAll(); const G = SSG, A = StudioArt, out = [], z0 = SS.ZOOM; G.openMode('sandbox'); G.toastT = null;
      const cv = document.createElement('canvas'); cv.width = 240; cv.height = 240; const c = cv.getContext('2d');
      const sit = (who, z) => { SS.ZOOM = z; c.setTransform(z, 0, 0, z, 0, 0); SS.lastPoseZoom = null; SS.artMapPose(c, who, 30, 48, { pose: 'sit', look: SS.mapWear(G, who), seatH: 12 }); return SS.lastPoseZoom; };
      const grey = (p, b, s) => { const d = p.getContext('2d').getImageData(0, 0, p.width, p.height).data; let n = 0;
        for (let y = b[1] * s; y < (b[3] + 1) * s; y++) for (let x = b[0] * s; x < (b[2] + 1) * s; x++) { const i = (y * p.width + x) * 4; if (d[i + 3] < 128) continue; const lo = Math.min(d[i], d[i + 1], d[i + 2]), hi = Math.max(d[i], d[i + 1], d[i + 2]); if (lo > 90 && hi - lo < 40 && !(lo > 240)) n++; }
        return n; };
      const o = SS.outfitOf(G, 'sarah'), keep = JSON.parse(JSON.stringify(o)), ok = SS.outfitOf(G, 'keegan'), keepK = JSON.parse(JSON.stringify(ok));
      for (const body of ['sarah', 'sarah-skirt', 'sarah-shorts', 'keegan', 'keegan-shorts']) {
        const who = /^keegan/.test(body) ? 'keegan' : 'sarah';
        if (who === 'sarah') { delete o.dress; o.top = { id: 'plain-tee', sw: 0 }; o.bottom = { id: body === 'sarah-skirt' ? 'pleated-skirt' : body === 'sarah-shorts' ? 'jean-shorts' : 'straight-jeans', sw: 0 }; }
        else { ok.bottom = { id: body === 'keegan-shorts' ? 'chino-shorts' : 'straight-jeans', sw: 0 }; }
        const z3 = sit(who, 3), z2 = sit(who, 2), z1 = sit(who, 1);
        if (z3 !== 'pose-lounge.' + body + '.zoom3.side') out.push(body + ' sitting at 3x draws ' + z3 + ', not pose-lounge.' + body + '.zoom3.side');
        if (z2 !== 'pose-lounge.' + body + '.zoom.side') out.push(body + ' sitting at 2x draws ' + z2 + ', not its zoom picture');
        if (z1 !== null) out.push(body + ' sitting at 1x draws a zoom picture (' + z1 + ')');
        const p = A.paint('pose-lounge', body + '.zoom3.side', SS.artPoseColors(G, who, SS.mapWear(G, who)), {}), m = A.imgOf('pose-lounge.' + body + '.map.side');
        if (!p || !m || p.width !== m.width * 3 || p.height !== m.height * 3) out.push(body + ': the zoom3 picture is not three times the map picture');
      }
      Object.keys(o).forEach(x => delete o[x]); Object.assign(o, keep); Object.keys(ok).forEach(x => delete ok[x]); Object.assign(ok, keepK);
      // each outfit part covers about as much of the zoom3 picture as of the zoom one (2.25 times the pixels): his zoom3 shoes
      // were marked fixed but for the toes, so his white high-tops sat in brown boots (Dec 22, 143 pixels re-marked shoes)
      const changed = (v, part, col) => { const g = x => { const cv = document.createElement('canvas'); cv.width = x.width; cv.height = x.height; const q = cv.getContext('2d'); q.drawImage(x, 0, 0); return q.getImageData(0, 0, x.width, x.height).data; };
        const a = g(A.paint('pose-lounge', v, Object.assign({}, col, { [part]: '#ff00aa' }), {})), b = g(A.paint('pose-lounge', v, Object.assign({}, col, { [part]: '#00aa55' }), {})); let n = 0;
        for (let i = 0; i < a.length; i += 4) if (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2]) n++; return n; };
      for (const body of ['sarah', 'sarah-skirt', 'sarah-shorts', 'keegan', 'keegan-shorts']) { const who = /^keegan/.test(body) ? 'keegan' : 'sarah', col = SS.artPoseColors(G, who, SS.mapWear(G, who));
        for (const part of ['top', 'sleeves', 'bottoms', 'shoes', 'skin', 'hair']) { const z = changed(body + '.zoom.side', part, col), z3 = changed(body + '.zoom3.side', part, col);
          if (z >= 20 && z3 < z * 2.25 * .5) out.push(body + ' zoom3: the ' + part + ' color reaches ' + z3 + ' pixels, under half of the zoom picture\'s ' + z + ' x 2.25'); } }
      // his zoom3 head with the beard step on it, as the game draws it: no grey left
      { const hd = A.entry('pose-lounge').heads['keegan.map.side'], p = A.paint('pose-lounge', 'keegan.zoom3.side', SS.artPoseColors(G, 'keegan', SS.mapWear(G, 'keegan')), {});
        const b = document.createElement('canvas'); b.width = p.width; b.height = p.height; const bx = b.getContext('2d'); bx.drawImage(p, 0, 0); SS.artPoseBeard(bx, p, G, hd, 3, 'pose-lounge.keegan.zoom3.side');
        const n = grey(b, [hd.head[0], (hd.face || hd.head)[1], hd.head[2], hd.head[3]], 3); if (n) out.push('Keegan sitting at 3x: ' + n + ' grey pixels left in his face and beard'); }
      // the shrunk Style stack in his green flannel
      const k = SS.outfitOf(G, 'keegan'), kk = JSON.parse(JSON.stringify(k)); k.top = { id: 'green-flannel', sw: 0 }; delete k.coat;
      const st = SS.artPersonStack('keegan', k, SS.lookOf(G, 'keegan'), SS.hairColors(G, 'keegan'), 'style', 'front', false), Z = SS.artZoomScale('keegan');
      const green = (cv, y1) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data, at = []; for (let y = 0; y < y1; y++) for (let x = 0; x < cv.width; x++) { const i = (y * cv.width + x) * 4; if (d[i + 3] > 127 && d[i + 1] > d[i] + 15) at.push(x + ',' + y); } return at; };
      if (!st || !Z) out.push('no Style stack for Keegan');
      else {
        const collar = (() => { for (let y = 0; y < st.cv.height; y++) if (green(st.cv, y + 1).length) return y; return -1; })();
        if (collar < 0) out.push('the check needs his flannel green, and found none');
        else for (const z of [1, 2, 3]) {
          const f = SS.artZoomPerson('keegan', k, false, 'front', 'stand', z), y1 = Math.floor(f.ay - (Z.feet - collar) * Z.s * z) - z, g = green(f.cv, y1);
          if (g.length) out.push('Keegan standing at ' + z + 'x in his flannel: ' + g.length + ' shirt-green pixels in his head (' + g.slice(0, 4).join(' ') + ')');
        }
      }
      Object.keys(k).forEach(x => delete k[x]); Object.assign(k, kk);
      SS.ZOOM = z0; return out;
    });
    report('sharp at 3x (Dec 19 mailbox): sitting draws the zoom3 picture for Sarah, her skirt, Keegan and both in shorts (2x keeps zoom), each outfit part recolors as much of it as of the zoom picture, no grey on his 3x face, no flannel green in his beard at 1x, 2x and 3x', r.concat(errors));
    await ctx.close();
  }

  // ---------- 5. old saves in both art modes ----------
  {
    const dir = path.join(ROOT, 'test-saves'), bad = [];
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.json'));
    for (const q of ['?art=code', '']) for (const f of files) {
      const obj = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8'));
      const { ctx, page, errors } = await open(q);
      await page.evaluate(o => { localStorage.clear(); Object.keys(o.keys).forEach(k => localStorage.setItem(SS.PRE + k, o.keys[k])); }, obj);
      await page.reload(); await page.waitForTimeout(300);
      const r = await page.evaluate(() => {
        const out = [], pick = p => JSON.stringify({ id: p.id, f: p.f, x: p.x, y: p.y, r: p.r || 0, wall: p.wall || null, host: p.host ? 1 : 0, spot: p.spot, sw: p.sw || 0, colors: p.colors || null, pats: p.pats || null });
        ['sandbox', 'life'].forEach(m => {
          const saved = SS.modeSave(m); if (!saved || !saved.pieces) return;
          SSG.openMode(m);
          const now = SSG.W.pieces.map(pick), was = saved.pieces.map(pick);
          was.forEach(w => { const i = now.indexOf(w); if (i < 0) out.push(m + ': ' + JSON.parse(w).id + ' moved, turned, changed color or went missing'); else now.splice(i, 1); });
          SSG.screen = 'title'; SSG.mode = null;
        });
        return out;
      });
      r.forEach(s => bad.push(f + (q ? ' (art: code)' : ' (art: pictures)') + ': ' + s));
      errors.forEach(e => bad.push(f + ': ' + e));
      await ctx.close();
    }
    report(`old saves load in both art modes with every piece in place (${files.length} save(s))`, bad);
  }

  // ---------- 5b. the title street lines up ----------
  // the picture is the whole title frame (240 x 360, sidewalk at row 260): drawn for a sidewalk at gy, its house rows must land
  // where the picture has them, gy - 260 down (Dec 6: it was drawn 260 px low, under the sidewalk, and the title showed only sky)
  {
    const { ctx, page, errors } = await open(''), bad = [];
    const r = await page.evaluate(() => {
      const out = []; if (!SS.ART.has('title-street', 'winter')) return out;
      const cv = document.createElement('canvas'); cv.width = 240; cv.height = 400; const c = cv.getContext('2d'), A = SS.titleArt;
      A.use(c); SS.use(c); A.setSeason(new Date(2026, 11, 6)); A.street(240, 400, 0, 300, 150);
      const pic = StudioArt.img['title-street.winter'], pc = document.createElement('canvas'); pc.width = 240; pc.height = 360; pc.getContext('2d').drawImage(pic, 0, 0);
      const a = c.getImageData(0, 300 - 260 + 120, 240, 120).data, b = pc.getContext('2d').getImageData(0, 120, 240, 120).data; let same = 0, n = 0;
      for (let i = 0; i < a.length; i += 4) { if (b[i + 3] < 255) continue; n++; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 24) same++; }
      if (!n || same / n < .9) out.push('the title street picture is not where its sidewalk line says (' + Math.round(same / Math.max(1, n) * 100) + '% of its house rows match)');
      SS.use(SSG.c || c); return out;
    });
    report('the title street picture sits on the sidewalk line', bad.concat(r, errors)); await ctx.close();
  }

  // ---------- 5c. the first-open gift, the shelf cover and the title's holiday touches (Dec 8 bug round, Job 1) ----------
  // the gift draws its box, lid and bow from pictures (code with ?art=code); each holiday touch shows on the title only in its
  // holiday's season days; the shelf cover carries its four season pictures (tools/cover-art.js) and draws them
  {
    const bad = [];
    const cover = require('./cover-art.js'), csrc = fs.readFileSync(cover.COVER, 'utf8');
    if (cover.apply(csrc) !== csrc) bad.push('assets/cover.js is out of date with its pictures: run node tools/cover-art.js');
    for (const q of ['', '?art=code']) {
      const { ctx, page, errors } = await open(q);
      const r = await page.evaluate((code) => {
        const out = [], A = SS.ART, drawn = [], d0 = A.draw; A.draw = function (c, id) { drawn.push(id); return d0.apply(A, arguments); };
        const cv = document.createElement('canvas'); cv.width = 240; cv.height = 400; const c = cv.getContext('2d'), T = SS.titleArt; T.use(c); SS.use(c);
        T.gift(240, 400, 0, 0); T.gift(240, 400, 3, .5);
        const gift = ['box', 'lid', 'bow'].filter(k => drawn.indexOf('first-gift-' + k) >= 0);
        const touches = {}; let shown = 0;
        Object.keys(SS.HOLIDAYS).forEach(h => {
          const ids = Object.keys((window.SS_ART && window.SS_ART.list) || {}).filter(id => ((window.SS_ART.list[id] || {}).title || {}).holiday === h); if (!ids.length) return;
          const days = { newyear: [2026, 11, 31], valentines: [2027, 1, 14], 'keegan-bday': [2027, 2, 17], spring: [2027, 3, 5], july4: [2027, 6, 4], anniversary: [2027, 6, 8], 'sarah-bday': [2027, 7, 31], halloween: [2026, 9, 31], thanksgiving: [2026, 10, 26] }[h];
          if (!days) { out.push('no test day for the ' + h + ' touch'); return; }
          const season = window.SS_ART.list[ids[0]].title.season;
          [[days, true], [[2027, 4, 12], false]].forEach(([dd, want]) => {
            SS.setDate(dd[0], dd[1], dd[2]); T.setSeason(new Date(dd[0], dd[1], dd[2])); drawn.length = 0;
            SS.artTouches(c, 'title', 'title-street', season, 0, 0, season);
            shown += ids.filter(id => drawn.indexOf(id) >= 0).length;
            ids.forEach(id => { if ((drawn.indexOf(id) >= 0) !== want) out.push(id + (want ? ' does not show on ' : ' shows outside its days, on ') + dd.join('-')); });
          });
          touches[h] = ids.length;
        });
        SS.setDate(null); A.draw = d0; SS.use(SSG.c || c);
        return { out, gift, touches, shown };
      });
      const pics = !q;
      if (pics && r.gift.length !== 3) bad.push('the gift does not draw from its three pictures (' + (r.gift.join(', ') || 'none') + ')');
      if (!pics && r.gift.length) bad.push('the gift draws pictures with ?art=code');
      if (pics) { r.out.forEach(o => bad.push(o)); if (Object.keys(r.touches).length !== 9) bad.push('the holiday touches cover ' + Object.keys(r.touches).length + ' holidays, not 9'); }
      else if (r.shown) bad.push('a holiday touch draws with ?art=code');
      // the shelf cover, as the launcher runs it, in each season: code first, then its picture once decoded
      const cv = await page.evaluate(async (code) => {
        const out = [], RD = Date;
        for (const [m, s] of [[0, 'winter'], [3, 'spring'], [6, 'summer'], [9, 'fall']]) {
          window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(2026, m, 15, 20); } };
          const fake = { StudioCovers: {} }; new Function('window', code)(fake);
          const c = document.createElement('canvas'); c.width = 120; c.height = 80; const x = c.getContext('2d'); fake.StudioCovers['sarahs-sim'](x);
          await new Promise(ok => setTimeout(ok, 200));
          const im = new Image(); im.src = (code.match(new RegExp(s + ": '(data:image/png;base64,[^']+)'")) || [])[1] || ''; await new Promise(ok => { im.onload = ok; im.onerror = ok; setTimeout(ok, 500); });
          if (!im.naturalWidth) { out.push('the cover has no ' + s + ' picture'); continue; }
          const p = document.createElement('canvas'); p.width = 120; p.height = 80; p.getContext('2d').drawImage(im, 0, 0);
          const a = x.getImageData(0, 30, 120, 50).data, b = p.getContext('2d').getImageData(0, 30, 120, 50).data; let n = 0, same = 0;
          for (let i = 0; i < a.length; i += 4) { if (b[i + 3] < 255) continue; n++; if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) < 30) same++; }
          if (!n || same / n < .8) out.push('the ' + s + ' cover does not draw its picture (' + Math.round(same / Math.max(1, n) * 100) + '% match)');
        }
        window.Date = RD; return out;
      }, csrc);
      cv.forEach(o => bad.push('cover: ' + o));
      bad.push(...errors.map(e => (q || 'pictures') + ': ' + e)); await ctx.close();
    }
    report('the first-open gift in pictures (code with ?art=code), the title holiday touches only on their days, the shelf cover in its season pictures', bad);
  }

  // ---------- 5d. the moving pieces' picture effects (Dec 8 bug round, Job 2) ----------
  // each piece that sways, steams, ticks or twinkles draws from its pictures, and its effect moves it: the sprite differs
  // between beats (the clock: between two times), in every view; a mirrored turn moves too
  {
    const bad = [];
    const { ctx, page, errors } = await open('');
    const r = await page.evaluate(() => {
      const out = [], ids = ['monstera', 'snake-plant', 'fiddle-leaf-fig', 'big-fern', 'pothos-shelf', 'hanging-plant', 'kitchen-hanging-planter', 'window-plants-shelf', 'cloud-mobile', 'hedge', 'stove', 'mugs', 'tea-cart', 'wall-clock', 'sun-catcher'];
      const sig = (s) => { const c = s.cv.getContext('2d'), d = c.getImageData(0, 0, s.cv.width, s.cv.height).data; let h = 0; for (let i = 0; i < d.length; i += 4) h = (h * 31 + d[i] * 7 + d[i + 1] * 3 + d[i + 2] + d[i + 3] * 11) | 0; return s.cv.width + 'x' + s.cv.height + ':' + h; };
      const RD = Date;
      ids.forEach(id => {
        const d = SS.DEF[id]; if (!d) { out.push(id + ': not in the catalog'); return; }
        if (SS.ART_ON.indexOf(id) < 0) out.push(id + ': not switched on');
        if (!SS.artPieceReady(d)) { out.push(id + ': not ready to draw from pictures'); return; }
        [0, 1].forEach(rot => {
          const seen = {};
          if (d.moves === 'tick') [[3, 0], [7, 40]].forEach(([h, m], k) => { window.Date = class extends RD { constructor(...a) { if (a.length) super(...a); else super(2027, 0, 5, h, m); } }; const s = SS.pieceSprite({ uid: 'fx5d' + id + rot + k, id, sw: 0 }, null, 0, { rot }); window.Date = RD; seen[sig(s)] = 1; });
          else for (let t = 0; t < 24; t += 2) seen[sig(SS.pieceSprite({ uid: 'fx5d' + id + rot + t, id, sw: 0 }, null, t, { rot }))] = 1;
          if (Object.keys(seen).length < 2) out.push(id + ' (turn ' + rot + '): its picture does not move (' + d.moves + ')');
        });
      });
      window.Date = RD; return out;
    });
    r.forEach(o => bad.push(o)); bad.push(...errors); await ctx.close();
    report('the moving pieces (sway, steam, tick, twinkle) draw from pictures and move in every turn', bad);
  }

  // ---------- 6. size ----------
  {
    const html = fs.readFileSync(path.join(ROOT, 'dist', 'index.html'), 'utf8');
    const m = html.match(/window\.SS_ART = (.*);\n<\/script>/), art = m ? m[1].length : 0;
    console.log(`     bundle ${(html.length / 1024).toFixed(1)} KB, of which PixelLab art ${(art / 1024).toFixed(1)} KB (${(art / html.length * 100).toFixed(1)}%)` + (html.length > 10 * 1024 * 1024 ? ' -- over 10 MB: tell Keegan' : ''));
  }

  await browser.close(); server.close();
  console.log(failed ? `\n${failed} art problem(s)` : '\nall art checks passed');
  process.exit(failed ? 1 : 0);
})();
