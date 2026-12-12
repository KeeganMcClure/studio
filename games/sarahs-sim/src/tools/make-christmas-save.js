// Makes test-saves/v3-christmas-week.json (January safety, Job 3): a Life save played by the game's clock from Christmas Eve
// (Dec 24, 7 PM) to Jan 2, through the game's own functions, the way the checks drive it (tools/check.js): the gifts and
// Keegan's note under the tree, pieces bought and placed on two floors, two outfits recolored on both people, a home built on
// an empty lot, a garden at different stages, favorites, photos, Dot let in twice for two story steps, the placeholder group's
// visit, a New Year's Eve party, Ralph's bowtie, a charger hunt mid-week and the memory book's moments. It ends with Make a
// backup (the file the game itself writes), cut to the test-saves format, then opens the result in a fresh page as check.js
// part 7 does.
// Runs the public build already in dist/ (it does not build). Math.random is seeded, so a rerun plays the same week.
// Usage (from games/sarahs-sim/src): node tools/make-christmas-save.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const DIST = path.join(__dirname, '..', 'dist');
const OUT = path.join(__dirname, '..', 'test-saves', 'v3-christmas-week.json');
if (!fs.existsSync(path.join(DIST, 'index.html'))) { console.log('no dist/index.html: build first (node tools/build.js)'); process.exit(1); }

let url;
function serve() {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.png': 'image/png', '.json': 'application/json', '.css': 'text/css' };
  const server = require('http').createServer((req, res) => {
    const file = path.join(DIST, decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '') || 'index.html');
    if (!file.startsWith(DIST + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); res.end(); return; }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' }); fs.createReadStream(file).pipe(res);
  });
  return new Promise(ok => server.listen(0, '127.0.0.1', () => { url = 'http://127.0.0.1:' + server.address().port + '/index.html'; ok(server); }));
}

// the same switches the checks set on every page, and a seeded Math.random so the week plays the same each run
function setup() {
  window.SS_CHECK_NOHOME = true; window.SS_CHECK_NOTIPS = true; window.SS_ART_EAGER = true; window.SS_ALL_COME = true;
  let s = 20261224; Math.random = function () { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

// ---------- the week, a day at a time (each runs inside the page) ----------
const DAYS = [
  // Dec 24, 7 PM: a new Life save on Christmas Eve. Keep the cookies, buy two pieces for the living room, Sarah's new outfit
  // recolored, Ralph's bowtie on
  ['Dec 24, 7 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 24, 19); H.open(); H.calm(); SS.stopSarahIdle(G);
    const ck = G.W.pieces.find(p => p.id === 'cookies-and-milk' && p.dress);
    if (ck) { const acts = SS.actionsFor(G, { piece: ck }); G.bubble = { target: { piece: ck }, actions: acts, cur: 0, tip: [0, 0], title: '' }; G.doBubble(acts.findIndex(a => a.fx === 'keep')); out.push('kept the cookies: ' + !ck.dress); } else out.push('no cookies out');
    const sofa = G.W.pieces.find(p => p.id === 'three-seat-sofa');
    out.push(H.buy('candle-cluster', 0, [sofa.x, sofa.y]), H.buy('floor-cushion', 0, [sofa.x, sofa.y]));
    SS.openStyle(G, 'sarah'); SS.wear(G, 'sarah', 'cable-sweater'); SS.wear(G, 'sarah', 'wide-leg-trousers');
    SS.paintPart(G, 'sarah', 'top', 'body', '#7d93c4'); SS.setSwatch(G, 'sarah', 'bottom', 2);
    SS.closeStyle(G); if (G.confirm) G.confirmPick(1);   // KEEP THESE?: Keep all
    const o = SS.outfitOf(G, 'sarah'); out.push('sarah wears ' + o.top.id + ' ' + JSON.stringify(o.top.colors) + ', ' + o.bottom.id + ' swatch ' + o.bottom.sw);
    G.menu = null; SS.ralphBow(G); G.confirmPick(1); out.push('bowtie ' + !!G.save.ralphBow);
    G.changed(true); out.push('coins ' + G.save.coins); return out;
  }],
  // Dec 25, 8 AM: the gifts under the tree, Keegan's note, Keegan's Christmas outfit, the first photo
  ['Dec 25, 8 AM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 25, 8); H.open(); H.calm(); await new Promise(r => setTimeout(r, 1300)); H.calm();
    const gifts = G.W.pieces.filter(p => p.id === 'christmas-gift'); out.push(gifts.length + ' gifts, ' + gifts.filter(g => g.note).length + ' with the note');
    gifts.filter(g => !g.note).forEach(g => SS.openGift(G, g));
    const ng = G.W.pieces.find(p => p.id === 'christmas-gift' && p.note); if (ng) { SS.openGift(G, ng); out.push('note open: ' + (G.menu && G.menu.kind) + ' ' + (G.menu && G.menu.id)); SS.closeNote(G); }
    G.menu = null; out.push('gifts given: ' + (G.save.hol.given || []).join(', ') + '; note in the book: ' + !!SS.book().notes.tree);
    SS.openStyle(G, 'keegan');
    const tops = SS.styleCards(G, 'keegan', 'tops').filter(c => c.piece && !c.piece.others && !c.piece.young), top = tops.find(c => c.piece.id !== (SS.outfitOf(G, 'keegan').top || {}).id);
    SS.wear(G, 'keegan', top.piece.id); SS.wear(G, 'keegan', 'santa-hat'); SS.paintPart(G, 'keegan', 'top', SS.artClothParts(G, 'keegan', top.piece)[0], '#4f9a5c');
    SS.closeStyle(G); if (G.confirm) G.confirmPick(1); G.menu = null;
    const k = SS.outfitOf(G, 'keegan'); out.push('keegan wears ' + k.top.id + ' ' + JSON.stringify(k.top.colors) + ', ' + (k.hat || {}).id);
    G.setFloor(0); G.centerCam(true); await H.frame(); SS.openCamera(G); await H.frame(); SS.snap(G); await H.frame(); G.camera = null;
    G.changed(true); out.push('photos ' + SS.book().photos.length + ', coins ' + G.save.coins); return out;
  }],
  // Dec 26: Dot knocks and is let in (her story's first gig), two pieces on the second floor, a room saved as a favorite
  ['Dec 26, 10 AM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 26, 10); H.open(); H.calm();
    out.push(H.storyVisit('dot'));
    const desk = G.W.pieces.find(p => p.id === 'desk' && G.W.floorOf(p) === 1);
    out.push(H.buy('book-stack', 1, [desk.x, desk.y]), H.buy('cat-toy-basket', 1, [desk.x, desk.y]), H.buy('cork-board', 1, [desk.x, desk.y]));
    const sofa = G.W.pieces.find(p => p.id === 'three-seat-sofa'); const fav = SS.saveRoom(G, 0, sofa.x, sofa.y); out.push('room favorite: ' + (fav && fav.name));
    G.changed(true); out.push('coins ' + G.save.coins); return out;
  }],
  // Dec 27: Dot again (story step 2), a garden out back: a raised bed of winter greens and basil, a pot with a pine
  ['Dec 27, 11 AM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 27, 11); H.open(); H.calm();
    out.push(H.storyVisit('dot'));
    SS.enterYard(G); G.pop = null;
    out.push(H.buy('raised-bed', 0), H.plant('plant-winter-greens'), H.buy('clay-pot', 0), H.plant('plant-potted-pine'));
    SS.leaveYard(G); G.changed(true); out.push('coins ' + G.save.coins); return out;
  }],
  // Dec 28: the placeholder family's group visit (their story's first gig), a desk gig, the charger hunt with a wrong guess first,
  // her outfit saved as a favorite
  ['Dec 28, 2 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 28, 14); H.open(); H.calm(); SS.gardenTick(G);
    out.push(H.storyVisit('rp-placeholder-family'));
    out.push(H.deskGig());
    G.save.phone = .08; SS.startHunt(G); const hide = G.hunt.hide.key, marks = SS.huntMarks(G), wrong = marks.find(m => m.key !== G.hunt.spot), right = marks.find(m => m.key === G.hunt.spot);
    const pick = m => m.agent ? { agent: m.agent } : { piece: m.piece };
    const w = SS.huntTap(G, pick(wrong)), f = SS.huntTap(G, pick(right)); out.push('hunt: hid in ' + hide + ', wrong guess ' + !w + ', found ' + f + ', charging ' + G.charging);
    for (let i = 0; i < 400 && G.charging; i++) SS.tickPhone(G, 1);
    const fav = SS.saveOutfit(G, 'sarah'); out.push('outfit favorite: ' + fav.name);
    G.changed(true); out.push('coins ' + G.save.coins); return out;
  }],
  // Dec 29: a home built on the small empty lot (a room, a door, a cushion inside, named), then home; a second photo
  ['Dec 29, 1 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 29, 13); H.open(); H.calm(); SS.gardenTick(G);
    SS.goHome(G, 'lot-small'); SS.enterBuild(G); G.build.tool = 'room'; const c0 = G.save.coins;
    SS.buildDragStart(G, [3, 3, 3.5, 3.5]); SS.buildDrag(G, [6, 6, 6.5, 6.5]); SS.buildDragEnd(G);
    out.push('rooms on the lot: ' + G.W.home.floors[0].rooms.map(r => r.t.length).join() + ' for ' + (c0 - G.save.coins) + ' coins');
    G.build.tool = 'door'; G.build.door = 'wood'; G.build.doorCol = null; const seg = G.W.walls[0].find(q => q.axis === 'x' && q.y === 7 && q.x === 4) || G.W.walls[0].find(q => q.ext);
    SS.placeOnWall(G, seg); out.push('door: ' + (G.W.walls[0].some(q => q.op === 'door')));
    SS.nameHome(G, 'Little house'); SS.leaveBuild(G);
    out.push(H.buy('floor-cushion', 0, [4, 4]));
    G.changed(true); SS.goHome(G, 'philly'); H.calm();
    out.push(H.buy('picture-frame', 2, null));
    G.setFloor(2); G.centerCam(true); await H.frame(); SS.openCamera(G); await H.frame(); SS.snap(G); await H.frame(); G.camera = null;
    G.changed(true); out.push('photos ' + SS.book().photos.length + ', coins ' + G.save.coins); return out;
  }],
  // Dec 30: water the garden
  ['Dec 30, 6 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 30, 18); H.open(); H.calm(); SS.gardenTick(G);
    G.W.pieces.filter(p => SS.DEF[p.id].plant).forEach(p => SS.waterPlant(G, p));
    G.changed(true); return out;
  }],
  // Dec 31, 8 PM: one more seed, then the New Year's Eve party card: Invite everyone
  ['Dec 31, 8 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(11, 31, 20); H.open();
    const card = G.menu && G.menu.kind === 'party' ? G.menu.day : null; out.push('party card: ' + card);
    if (card) SS.partyPick(G, 0); else SS.startParty(G, 'newyear');
    out.push('party on: ' + !!G.party + ' (' + (G.party && G.party.hol) + ')');
    const seen = {}; for (let i = 0; i < 20 * 260; i++) { SS.updateAgents(G, .05); G.agents.filter(a => a.guest && a.inside).forEach(a => { seen[a.who] = 1; }); }
    out.push('guests in: ' + Object.keys(seen).join(', '));
    for (let i = 0; i < 20 * 300 && G.party; i++) SS.updateAgents(G, .05);
    out.push('party over: ' + !G.party + '; thrown: ' + JSON.stringify(G.save.party));
    H.calm(); SS.gardenTick(G); SS.enterYard(G); out.push(H.plant('plant-winter-greens')); SS.leaveYard(G);
    G.changed(true); return out;
  }],
  // Jan 1: a quiet day, the garden watered, a gig at the desk
  ['Jan 1, 11 AM', async () => {
    const G = SSG, H = window.H, out = []; H.at(0, 1, 11); H.open(); H.calm(); SS.gardenTick(G);
    G.W.pieces.filter(p => SS.DEF[p.id].plant).forEach(p => SS.waterPlant(G, p));
    out.push(H.deskGig());
    G.changed(true); out.push('coins ' + G.save.coins); return out;
  }],
  // Jan 2: a last seed (so the garden holds a seed, a sprout and grown plants), the garden as it stands, a third photo, back
  // home on the ground floor
  ['Jan 2, 4 PM', async () => {
    const G = SSG, H = window.H, out = []; H.at(0, 2, 16); H.open(); H.calm(); SS.gardenTick(G);
    SS.enterYard(G); G.pop = null; let r = H.plant('plant-winter-greens'); if (/no bed spot/.test(r)) r = [H.buy('planter-box', 0), H.plant('plant-winter-greens')].map(x => JSON.stringify(x)).join(', '); out.push(r); SS.leaveYard(G); SS.gardenTick(G);
    out.push('plants: ' + G.W.pieces.filter(p => SS.DEF[p.id].plant).map(p => p.id + ' stage ' + SS.plantStage(p) + ' water ' + Math.round(p.w * 100) + '%').join(', '));
    SS.enterYard(G); G.pop = null; await H.frame(); SS.openCamera(G); await H.frame(); SS.snap(G); await H.frame(); G.camera = null; SS.leaveYard(G);
    G.setFloor(0); G.centerCam(true); H.calm(); G.changed(true); SS.saveBookNow && SS.saveBookNow();
    out.push('photos ' + SS.book().photos.length + ', moments ' + Object.keys(SS.book().moments).length); return out;
  }],
];

(async () => {
  const server = await serve();
  const browser = await chromium.launch();
  const errors = [];
  const watch = page => {
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
  };
  const ctx = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true, acceptDownloads: true });
  await ctx.addInitScript(setup);
  await ctx.addInitScript(() => localStorage.setItem('ss.gift', '1'));   // the launch gift already opened, as in the checks
  const page = await ctx.newPage(); watch(page);
  await page.goto(url + '?date=2026-12-24&clock=19:00');
  await page.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 15000 });
  await page.evaluate(() => window.StudioArt && StudioArt.ready);
  await page.waitForTimeout(300);

  // helpers inside the page: the clock, buying and placing a piece as she would (card, spot, A), a few frames
  await page.evaluate(() => {
    const G = SSG, H = window.H = {};
    H.T = new Date(2026, 11, 24, 19, 0).getTime(); SS.now = () => new Date(H.T);
    H.at = (mo, d, h, mi) => { H.T = new Date(mo === 0 ? 2027 : 2026, mo, d, h, mi || 0).getTime(); };
    H.frame = () => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(r, 30))));
    H.calm = () => { G.confirm = null; G.knock = null; G.menu = null; G.pop = null; G.toastT = null; G.bubble = null; };
    H.open = () => { G.openMode('life'); };   // opening the game that day
    H.key = k => document.dispatchEvent(new KeyboardEvent('keydown', { key: k }));
    H.log = [];
    // the free spot on floor f nearest a tile (her rooms first), for this piece
    H.spot = (id, f, near) => {
      const W = G.W; let best = null;
      for (let x = -2; x < W.lot + 2; x++) for (let y = -2; y < W.lot + 2; y++) for (let r = 0; r < 4; r++) {
        if (!W.check({ id, f, x, y, r }).ok) continue;
        const d = near ? Math.abs(x - near[0]) + Math.abs(y - near[1]) : 0; if (!best || d < best.d) best = { x, y, r, d };
      }
      return best;
    };
    H.buy = (id, f, near) => {
      const d = SS.DEF[id]; G.setFloor(f); G.floor = f;
      const it = G.catalogList(d.tab).items.find(x => x.id === id); if (!it) return 'no card for ' + id;
      const c0 = G.save.coins; G.takeCard(it); if (!G.hold) return 'could not take ' + id + ' (' + c0 + ' coins)';
      let cand = null;
      if (d.kind === 'wall' || d.kind === 'small' || d.plant) cand = G.hold.cand;   // the game's own aim: a wall, a table top, a bed spot
      if ((!cand || !G.hold.ok) && d.kind === 'wall') {   // the nearest bare wall that takes it
        let best = null; G.W.walls[f].forEach(w => { if (w.op || w.win) return; [1, -1].forEach(side => { const c = { wall: [w.x, w.y, w.axis], side }; if (!G.W.check(Object.assign({ id, f }, c)).ok) return; const dd = near ? Math.abs(w.x - near[0]) + Math.abs(w.y - near[1]) : 0; if (!best || dd < best.d) best = { d: dd, c }; }); });
        if (best) { cand = best.c; G.hold.ok = true; }
      }
      if (!cand || !G.hold.ok) { const s = H.spot(id, f, near); if (!s) { G.cancelHold(); return 'no spot for ' + id; } cand = { x: s.x, y: s.y }; G.hold.r = s.r; }
      G.hold.cand = cand; G.hold.f = f; H.key('z');
      if (G.hold) { G.cancelHold(); return 'could not place ' + id; }
      const p = G.W.pieces[G.W.pieces.length - 1];
      return { id, uid: p.uid, f: G.W.floorOf(p), paid: c0 - G.save.coins };
    };
    // in the yard: a seed or a plant into the nearest free bed or pot spot that takes it
    H.plant = id => {
      const d = SS.DEF[id], it = G.catalogList(d.tab).items.find(x => x.id === id); if (!it) return 'no card for ' + id;
      const c0 = G.save.coins; G.setFloor(0); G.takeCard(it); if (!G.hold) return 'could not take ' + id;
      if (!G.hold.ok) { let c = null; G.W.pieces.forEach(h => { const hd = G.W.def(h); if (c || !hd.garden) return; hd.spots.forEach((sp, i) => { if (!c && G.W.spotFree(h, i) && G.W.check({ id, host: h.uid, spot: i }).ok) c = { host: h.uid, spot: i }; }); }); if (!c) { G.cancelHold(); return 'no bed spot for ' + id; } G.hold.cand = c; }
      H.key('z'); if (G.hold) { G.cancelHold(); return 'could not plant ' + id; }
      return id + ' planted for ' + (c0 - G.save.coins);
    };
    // a room gig: furnish the client's room with lent pieces, as she would, and hand it in
    H.fill = () => { const W = G.W, n = []; [['monstera', 0, 0], ['bookshelf', 2, 0], ['club-armchair', 1, 2], ['side-table', 3, 2], ['wool-rug', 1, 3], ['floor-lamp', 0, 2], ['two-seat-sofa', 2, 3]].forEach(q => { const p = { id: q[0], f: 0, x: W.ax + q[1], y: W.ay + q[2], r: 0, sw: 0 }; if (W.check(p).ok) { W.add(p); n.push(q[0]); } }); return n; };
    H.finish = () => {
      if (G.gig && G.gig.outfit) { SS.wear(G, 'guest', 'long-wool-coat'); SS.wear(G, 'guest', 'canvas-high-tops'); SS.handInOutfit(G); for (let k = 0; k < 2 && G.menu && G.menu.kind === 'style'; k++) SS.handInOutfit(G); }
      else { H.fill(); SS.handIn(G); }
      if (!G.menu || G.menu.kind !== 'gigdone') return 'could not hand in';
      const pay = G.menu.pay, hearts = G.menu.hearts; SS.gigDone(G); return 'paid ' + pay + ' (' + hearts + ' hearts)';
    };
    // a knock, Let in, the chat to her ask, yes: their story's next gig, done
    H.storyVisit = who => {
      const v = SS.visitOf(G, who), st0 = v.step; G.save.storyDay = null; v.last = null;
      SS.forceKnock(G, who); const faces = (G.knock.faces || []).join('+'); SS.letIn(G);
      if (!G.menu || G.menu.kind !== 'visit') return who + ': no chat';
      const story = !!G.menu.story; for (let n = 0; n < 12 && !G.menu.asking; n++) SS.visitNext(G);
      SS.visitPick(G, 0); if (!G.gig) { G.menu = null; return who + ' (' + faces + '): let in, no gig (story ' + story + ')'; }
      const r = H.finish(); return who + ' (' + faces + '): let in, story ' + story + ', step ' + st0 + ' -> ' + SS.visitOf(G, who).step + ', ' + r;
    };
    // Find a gig at the desk, the first offer, furnished and handed in
    H.deskGig = () => {
      const desk = G.W.pieces.find(p => p.id === 'desk'), a = SS.ACTIONS.desk.find(x => x.fx === 'gig');
      G.bubble = { target: { piece: desk }, actions: [a], cur: 0, tip: [100, 100], title: 'DESK' }; G.doBubble(0);
      if (!G.menu || G.menu.kind !== 'gig') return 'no gig offered';
      SS.acceptGig(G, G.menu.offers[0]); return 'desk gig: ' + H.finish();
    };
  });
  const step = async (name, fn, arg) => {
    const r = await page.evaluate(fn, arg);
    console.log('-- ' + name + (r && r.length ? ':\n   ' + [].concat(r).map(x => typeof x === 'string' ? x : JSON.stringify(x)).join('\n   ') : ''));
    return r;
  };
  for (const [name, fn] of DAYS) await step(name, fn);

  // ---------- Make a backup: the Start menu's row, as she'd tap it, and the file it downloads ----------
  const dl = page.waitForEvent('download', { timeout: 15000 });
  await page.evaluate(() => { const G = SSG; window.H.calm(); G.openMenu(); G.menuPick(SS.MENU_ROWS.findIndex(r => r[1] === 'backup')); });
  const file = await dl, text = fs.readFileSync(await file.path(), 'utf8');
  const back = JSON.parse(text);
  const stats = await page.evaluate(() => {
    const G = SSG, b = SS.book(), S = G.save, rec = (S.homes || {});
    const built = Object.keys(rec).filter(k => k !== 'philly' && rec[k].data && rec[k].data.floors.some(f => (f.rooms || []).length)).map(k => k + ' (' + rec[k].data.name + ', ' + rec[k].pieces.length + ' piece)');
    return { moments: Object.keys(b.moments).length, ids: Object.keys(b.moments), photos: b.photos.length, pieces: G.W.pieces.length,
      floors: [...new Set(G.W.pieces.filter(p => !p.dress).map(p => G.W.floorOf(p)))].sort(), coins: S.coins, built, bow: !!S.ralphBow, favs: SS.favorites().length,
      bought: G.W.pieces.filter(p => p.paid && !SS.DEF[p.id].yard && !SS.DEF[p.id].plant).map(p => p.id + '@' + G.W.floorOf(p)),
      yard: G.W.pieces.filter(p => SS.DEF[p.id].yard || SS.DEF[p.id].plant).map(p => p.id + (SS.DEF[p.id].plant ? ' stage ' + SS.plantStage(p) : '')),
      outfits: ['sarah', 'keegan'].map(w => { const o = SS.outfitOf(G, w); return w + ': ' + Object.keys(o).filter(k => o[k] && (o[k].colors || o[k].sw)).map(k => o[k].id).join('+'); }) };
  });
  const fl = [...new Set(stats.bought.map(b => +b.split('@')[1]))].sort(); stats.bfloors = fl.map(f => ['the ground floor', 'the second floor', 'the top floor'][f]).join(', ').replace(/, ([^,]*)$/, ' and $1');
  const SN = ['a seed', 'a sprout', 'growing', 'ready']; stats.stages = stats.yard.filter(y => / stage /.test(y)).map(y => SN[+y.split(' stage ')[1]]).sort().join(', ');
  console.log('book and home:', JSON.stringify(stats, null, 1));

  // ---------- the test-saves format: every key but before.*, old.* and build ----------
  const keys = {};
  Object.keys(back.keys).sort().forEach(k => { if (/^(before|old)\./.test(k) || k === 'build') return; keys[k] = back.keys[k]; });
  let photosOut = false;
  const size = o => Buffer.byteLength(JSON.stringify(o, null, 1));
  if (size(keys) > 1e6) { Object.keys(keys).filter(k => /^photo\./.test(k)).forEach(k => delete keys[k]); photosOut = true; }
  const made = 'test save, Christmas week (Dec 24 7 PM to Jan 2 by the game clock, Life, Dec 2026 build; January safety Job 3): the gifts opened and Keegan\'s note found; '
    + stats.bought.length + ' pieces bought and placed indoors on ' + stats.bfloors + ' (plus the garden\'s beds and pots); Sarah\'s and Keegan\'s new outfits recolored; a home built on the small empty lot; a garden with plants at different stages (' + stats.stages + '); '
    + stats.favs + ' favorites; ' + stats.photos + ' photos' + (photosOut ? ' (in the book, their picture keys left out for size)' : '')
    + '; Dot let in twice for two story steps; the placeholder family\'s visit; a New Year\'s Eve party; Ralph\'s bowtie; a charger hunt on Dec 28; '
    + stats.moments + ' memory book moments';
  const out = { game: 'sarahs-sim', version: back.version, made, keys };
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + '\n');
  console.log('wrote ' + path.relative(process.cwd(), OUT) + ' (' + fs.statSync(OUT).size + ' bytes, ' + Object.keys(keys).length + ' keys: ' + Object.keys(keys).join(', ') + ')');
  console.log('made: ' + made);
  await ctx.close();

  // ---------- open it the way check.js part 7 does ----------
  {
    const c2 = await browser.newContext({ viewport: { width: 375, height: 667 }, hasTouch: true });
    await c2.addInitScript(() => { window.SS_CHECK_NOHOME = true; window.SS_CHECK_NOTIPS = true; window.SS_ART_EAGER = true; window.SS_ALL_COME = true; });
    const p2 = await c2.newPage(); const e2 = []; p2.on('pageerror', e => e2.push('page error: ' + e.message));
    await p2.goto(url); await p2.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 15000 });
    await p2.evaluate(o => { Object.keys(o.keys).forEach(k => localStorage.setItem(SS.PRE + k, o.keys[k])); }, out);
    await p2.reload(); await p2.waitForFunction(() => window.SSG && document.getElementById('cv').width > 0, null, { timeout: 15000 });
    await p2.evaluate(() => window.StudioArt && StudioArt.ready); await p2.waitForTimeout(300);
    const r = await p2.evaluate(() => { const m = SS.lastMode(); SSG.openMode(m); return { m, n: SSG.W.pieces.length, screen: SSG.screen, home: SSG.save.home, moments: Object.keys(SS.book().moments).length }; });
    await p2.waitForTimeout(500);
    console.log('reopened: ' + JSON.stringify(r) + (e2.length ? '\n   ' + e2.join('\n   ') : ', no page errors'));
    if (r.screen !== 'home' || !r.n) errors.push('the save does not open on the home with pieces');
    errors.push(...e2.map(e => 'reopening: ' + e));
    await c2.close();
  }
  await browser.close(); server.close();
  if (errors.length) { console.log('ERRORS:\n   ' + errors.join('\n   ')); process.exitCode = 1; } else console.log('no page errors');
})();
