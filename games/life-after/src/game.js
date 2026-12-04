// Life After: the title, a new world, the survivor builder, the party card, saves and the save code (spec 001),
// and the town: two sections, the clock, day and night, searching and locks, the Bag (src/bag.js) and the Notebook
// (src/notebook.js) and the Map screen (src/mapscreen.js) (spec 002, part B); survival and fights (spec 003, part C);
// the hideout, attacks, sleep and the death screen (spec 004, part D: src/hideout.js, src/hideout-draw.js, src/death.js). window.LAG.
(function () {
  var P = LA.P, R = LA.R, D = LAD, U = LAU;
  var F8 = U.F8, F16 = U.F16, F12 = U.F12;
  var cv = document.getElementById('cv'), g = cv.getContext('2d'), screenEl = document.getElementById('screen');
  var ovl = document.getElementById('ovl');
  U.g = g;

  // ================= saves (studio-bible/saves.md; spec 001, 8) =================
  var VERSION = 5;
  var key = function (k) { return Studio.savePrefix('la.') + k; };   // dev.la.* on the Dev shelf
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(key(k)); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem(key(k), JSON.stringify(v)); } catch (e) {} },
    del: function (k) { try { localStorage.removeItem(key(k)); } catch (e) {} }
  };
  // Upgrade steps: STEPS_UP[n] turns a version n - 1 save into version n. Old steps never change.
  // Version 1 is the first. Parts C and D add their steps here.
  var STEPS_UP = {
    // 2 (part B, the town): the stand-in room is gone. The town is built from the seed and the survivor wakes as on day 1.
    2: function (o) {
      var run = o.run;
      if (run) {
        run.v = 2; delete run.map; run.town = null; run.clock = { day: 1, min: 7 * 60 }; run.season = run.startSeason;
        // the job's flashlight comes with batteries in it
        if (run.surv && run.surv.bag) run.surv.bag.items.forEach(function (it) { if (it.id === 'flashlight' && it.charge == null) it.charge = 480; });
      }
      return { run: run, record: o.record };
    },
    // 3 (part B, the Bag): dropped items lie in piles, a torch can be lit, and the first weapon you carry is in your hand
    3: function (o) {
      var run = o.run;
      if (run) {
        run.v = 3;
        if (run.town) { run.town.piles = run.town.piles || {}; run.town.torch = false; }
        if (run.surv && run.surv.bag) { var w = run.surv.bag.items.filter(function (it) { return LAI.ITEMS[it.id] && LAI.ITEMS[it.id].kind === 'weapon'; })[0]; if (w && !run.surv.bag.items.some(function (it) { return it.hand; })) w.hand = 1; }
      }
      return { run: run, record: o.record };
    },
    // 4 (part C, survival and fights): the hammer and nails split into a Hammer and 12 Nails (Keegan, Dec 2, 2026);
    // the survivor gets wounds, infection, vices and SAN state; zombies are placed fresh from the seed, away from you
    4: function (o) {
      var run = o.run;
      if (run) {
        run.v = 4;
        var split = function (list) { if (!list) return; for (var i = list.length - 1; i >= 0; i--) if (list[i] && list[i].id === 'hammer') list.splice(i + 1, 0, { id: 'nails', n: 12 }); };
        if (run.surv && run.surv.bag) split(run.surv.bag.items);
        if (run.town) { for (var k in run.town.spots) split(run.town.spots[k]); for (var k2 in run.town.piles) split(run.town.piles[k2]); }
        if (run.surv) { run.surv.fx = null; run.surv.wounds = []; }
        run.zeds = null;
      }
      return { run: run, record: o.record };
    },
    // 5 (part D, the hideout): no hideout yet, no builds, no big moments; best runs keep the 5 best per preset
    5: function (o) {
      var run = o.run, rec = o.record || newRecord();
      if (run) { run.v = 5; run.hide = null; run.places = {}; run.moments = run.moments || []; run.stats = null; }
      ['gentle', 'standard', 'harsh'].forEach(function (k) { rec[k] = (rec[k] || []).slice(0, 5); });
      return { run: run, record: rec };
    }
  };
  function openSaves() {
    var v = store.get('version', null);
    if (v == null) { store.set('version', VERSION); return; }
    if (v < VERSION) {
      // back up first, then run each step above the stored version, in order
      store.set('backup.v' + v, { version: v, run: store.get('run', null), record: store.get('record', null) });
      var run = store.get('run', null), rec = store.get('record', null);
      for (var n = v + 1; n <= VERSION; n++) if (STEPS_UP[n]) { var o = STEPS_UP[n]({ run: run, record: rec }); run = o.run; rec = o.record; }
      if (run) store.set('run', run);
      if (rec) store.set('record', rec);
      store.set('version', VERSION);
    }
  }
  function newRecord() { return { gentle: [], standard: [], harsh: [] }; }
  var S = { scr: 'title', run: null };
  function save() { if (S.run) { S.run.dice = S.dice ? S.dice.save() : S.run.dice; if (S.run.town) packSeen(); store.set('run', S.run); } store.set('version', VERSION); }

  // The save code (spec 001, 9): the version, the world and the best runs as one line of text
  function exportCode() { return StudioCode.make('LA1', { version: store.get('version', VERSION), run: store.get('run', null), record: store.get('record', null) }); }
  function readCode(text) {
    var o = StudioCode.read('LA1', text);
    if (!o || typeof o.version !== 'number' || o.version < 1 || o.version > VERSION) return null;
    if (o.run != null && (typeof o.run !== 'object' || !o.run.surv || !o.run.seed && o.run.seed !== 0)) return null;
    return o;
  }
  function applyCode(o) {
    if (o.run) store.set('run', o.run); else store.del('run');
    store.set('record', o.record || newRecord());
    store.set('version', o.version);
    openSaves();
    S.run = store.get('run', null);
    S.dice = S.run ? StudioSeed.load(S.run.dice) : null;
  }

  // ================= screen size, drawing loop and input =================
  var fitInfo = null;
  function resize() {
    var f = StudioMove.fit(screenEl, cv);
    if (!f) return;
    fitInfo = f; U.W = f.w; U.H = f.h; g.imageSmoothingEnabled = false;
    titleCache = null;
  }
  window.addEventListener('resize', resize);

  var screens = {};
  function go(name, arg) { S.scr = name; if (screens[name].enter) screens[name].enter(arg); }

  var clock = StudioClock.make();
  function frame(now) {
    var n = clock.ticks(now);
    if (!fitInfo) resize();
    if (fitInfo) {
      for (var i = 0; i < n; i++) if (screens[S.scr].tick) screens[S.scr].tick();
      U.clearHits();
      g.setTransform(1, 0, 0, 1, 0, 0); g.globalAlpha = 1;
      screens[S.scr].draw(now);
      if (S.ask) U.drawAsk(S.ask);
      U.drawToast(now);
    }
    requestAnimationFrame(frame);
  }

  function press(k) {
    if (ovl.classList.contains('on')) return;
    if (S.ask) { U.askPress(S.ask, k); return; }
    var sc = screens[S.scr];
    if (sc.press) sc.press(k);
  }
  cv.addEventListener('pointerdown', function (e) {
    if (!fitInfo || ovl.classList.contains('on')) return;
    var r = cv.getBoundingClientRect();
    U.tap((e.clientX - r.left) * U.W / r.width, (e.clientY - r.top) * U.H / r.height);
  });

  // a yes / no question; the cursor starts on Not yet (play.md: No accidental point of no return)
  function ask(text, yes, yesLabel, noLabel, noFirst) {
    S.ask = { text: text, sel: noFirst === false ? 0 : 1, choices: [
      { label: yesLabel || 'Yes', run: function () { S.ask = null; yes(); } },
      { label: noLabel || 'Not yet', no: true, run: function () { S.ask = null; } }
    ] };
  }

  // ---- typing: a cardboard card with a text field, over the screen (the phone keyboard) ----
  function typeIn(o) {
    // o: {title, text, value, area, ph, ok(label), done(value) -> error text or '', readonly, copy}
    ovl.innerHTML = '';
    var cb = document.createElement('div'); cb.className = 'cb';
    var h = document.createElement('h2'); h.textContent = o.title; cb.appendChild(h);
    if (o.text) { var p = document.createElement('p'); p.textContent = o.text; cb.appendChild(p); }
    var f = document.createElement(o.area ? 'textarea' : 'input');
    if (!o.area) { f.type = o.numeric ? 'text' : 'text'; if (o.numeric) f.inputMode = 'numeric'; f.maxLength = o.max || 14; f.autocapitalize = 'words'; }
    f.spellcheck = false; f.autocomplete = 'off'; f.value = o.value || ''; if (o.ph) f.placeholder = o.ph; if (o.readonly) f.readOnly = true;
    cb.appendChild(f);
    var err = document.createElement('p'); err.className = 'err'; cb.appendChild(err);
    var bt = document.createElement('div'); bt.className = 'bt'; cb.appendChild(bt);
    function close() { ovl.classList.remove('on'); ovl.innerHTML = ''; }
    function ok() { var e = o.done ? o.done(f.value) : ''; if (e) err.textContent = e; else close(); }
    function btn(label, fn, cls) { var b = document.createElement('button'); b.textContent = label; if (cls) b.className = cls; b.onclick = fn; bt.appendChild(b); return b; }
    if (o.copy) btn('Copy', function () {
      f.select(); var done = function () { err.textContent = 'Copied.'; };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(f.value).then(done, function () { try { document.execCommand('copy'); done(); } catch (e) {} });
      else { try { document.execCommand('copy'); done(); } catch (e) {} }
    }, 'go');
    if (!o.readonly) btn(o.ok || 'OK', ok, 'go');
    btn(o.readonly ? 'Close' : 'Cancel', close);
    f.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !o.area) { e.preventDefault(); ok(); } if (e.key === 'Escape') { e.preventDefault(); close(); } });
    ovl.appendChild(cb); ovl.classList.add('on');
    if (!o.readonly) setTimeout(function () { f.focus(); }, 30);
    LAG._ovl = { field: f, ok: ok, close: close };
  }

  // ================= survivor drawing (cached) =================
  var cache = {};
  function lookKey(sv, extra) { return JSON.stringify([sv.looks, sv.job, extra]); }
  function dressOf(sv) { var j = D.job(sv.job); return LA.dress(sv.looks, j ? j.outfit : 'coverall'); }
  function portraitOf(sv, mood) {
    var k = 'p' + lookKey(sv, mood);
    return cache[k] || (cache[k] = LA.portrait(Object.assign({ mood: mood || 'ok' }, dressOf(sv))));
  }
  function spriteOf(sv, face, step) {
    var k = 's' + lookKey(sv, [face, step]);
    if (cache[k]) return cache[k];
    var c = LA.person(Object.assign({ face: face === 'left' ? 'right' : face === 'up' ? 'up' : face === 'down' ? 'down' : 'right', step: step }, dressOf(sv)));
    if (face === 'left') { var m = document.createElement('canvas'); m.width = c.width; m.height = c.height; var mg = m.getContext('2d'); mg.translate(c.width, 0); mg.scale(-1, 1); mg.drawImage(c, 0, 0); c = m; }
    return (cache[k] = c);
  }
  function moodOf(n) { return n.sleep < 30 ? 'tired' : n.health < 50 ? 'hurt' : n.san < 30 ? 'scared' : 'ok'; }

  // ================= the survivor builder's working copy =================
  var B = null;      // the draft survivor
  var W0 = null;     // the new world's settings: {preset, season, seed, typed}
  var rs = null;     // the builder's dice: made from the world seed, so the same seed and choices give the same survivor
  function blankLooks() { return { body: 1, skin: 1, face: 0, hairStyle: 0, hairColor: 1, colors: 0, age: 0 }; }
  function blank() { return { template: null, name: '', job: null, free: {}, good: [], bad: [], want: null, looks: blankLooks() }; }
  function pick(a) { return a[rs.int(a.length)]; }
  function freeLeft() { var n = 0; for (var k in B.free) n += B.free[k]; return D.FREE - n; }
  function skills() { return D.skillsOf(B.job, B.looks.age, B.free); }
  function useTemplate(t) {
    B = { template: t.name, name: t.name, job: t.job, free: {}, good: t.good.slice(), bad: t.bad.slice(), want: t.want, looks: Object.assign({}, t.looks) };
  }
  // free points that no longer fit (after a job or age change) are handed back
  function trimFree() {
    var base = D.skillsOf(B.job, B.looks.age, {});
    for (var k in B.free) { var cap = D.skillCap(B.job, B.looks.age, k); B.free[k] = Math.max(0, Math.min(B.free[k], cap - base[k])); if (!B.free[k]) delete B.free[k]; }
  }
  function randomFree() {
    B.free = {};
    for (var tries = 0; freeLeft() > 0 && tries < 200; tries++) {
      var k = pick(D.SKILLS).id, s = skills();
      if (s[k] < D.skillCap(B.job, B.looks.age, k)) B.free[k] = (B.free[k] || 0) + 1;
    }
  }
  function randomTraits() {
    // a balanced set, the way companions get one: 0 to 2 good traits, then bad ones until bad points cover them
    for (var tries = 0; tries < 100; tries++) {
      var good = [], bad = [], ng = rs.int(3);
      while (good.length < ng) { var t = pick(D.GOOD).id; if (good.indexOf(t) < 0) good.push(t); }
      var need = D.traitSum(good);
      for (var guard = 0; D.traitSum(bad) < need && guard < 20; guard++) { var b = pick(D.BAD).id; if (bad.indexOf(b) < 0) bad.push(b); }
      if (!ng && rs.int(2)) bad.push(pick(D.BAD).id);
      bad = bad.filter(function (x, i) { return bad.indexOf(x) === i; });
      if (!D.traitProblem(good, bad)) { B.good = good; B.bad = bad; return; }
    }
    B.good = []; B.bad = [];
  }
  function randomLooks() { D.LOOK_ROWS.forEach(function (r) { B.looks[r[0]] = rs.int(D.LOOKS[r[0]].length); }); trimFree(); }
  function randomAll() {
    B = blank(); B.name = pick(D.NAMES); B.job = pick(D.JOBS).id; randomLooks(); randomFree(); randomTraits(); B.want = pick(D.WANTS).id;
  }

  // ================= starting a world =================
  function seasonIndex(s) { return D.SEASONS.indexOf(s); }
  function startWorld() {
    var seed = W0.seed, world = StudioSeed.stream(StudioSeed.hash(seed + ':world'));
    if (!B.want) B.want = D.WANTS[world.int(D.WANTS.length)].id;
    var season = W0.season === 'Random' ? D.SEASONS[world.int(4)] : W0.season;
    var j = D.job(B.job), sk = skills(), uses = {};
    D.SKILLS.forEach(function (s) { uses[s.id] = 0; });
    // the bag (Part B fills in the rest): pockets, and a bag from the job worn straight away
    var pockets = 4 + (B.good.indexOf('strongBack') >= 0 ? 2 : 0) - (B.bad.indexOf('badBack') >= 0 ? 2 : 0), worn = null, items = [];
    j.items.forEach(function (it) { if (D.ITEMS[it[0]].bag && !worn) worn = it[0]; else items.push(it[0] === 'flashlight' ? { id: it[0], n: it[1], charge: 480 } : { id: it[0], n: it[1] }); });
    // the job's weapon starts in your hand (mockup 07: In hand)
    var wpn = items.filter(function (it) { return D.ITEMS[it.id].kind === 'weapon'; })[0]; if (wpn) wpn.hand = 1;
    // a job's gun starts loaded with its rounds (survivor.md: a revolver with 6 rounds, a rifle with 3)
    if (wpn && D.ITEMS[wpn.id].gun) { var am = items.filter(function (it) { return it.id === D.ITEMS[wpn.id].ammo; })[0]; if (am) { wpn.ld = Math.min(am.n, LAF.GUNS[wpn.id][3]); am.n -= wpn.ld; if (am.n <= 0) items.splice(items.indexOf(am), 1); } }
    S.run = {
      v: 5, seed: seed, typedSeed: !!W0.typed, preset: W0.preset, seasonPick: W0.season, season: season, startSeason: season,
      clock: { day: 1, min: 7 * 60 },
      surv: {
        name: B.name, job: B.job, template: B.template, skills: sk, uses: uses, free: Object.assign({}, B.free),
        traits: { good: B.good.slice(), bad: B.bad.slice() }, want: B.want, looks: Object.assign({}, B.looks),
        needs: { hunger: 70, health: 100, sleep: 80, san: 70 }, wounds: [],
        bag: { pockets: pockets, worn: worn, items: items }, recipes: j.recipes.slice(), notes: []
      },
      town: null,
      seen: { intro: false },
      hide: null, places: {}, moments: []
    };
    S.dice = StudioSeed.stream(StudioSeed.hash(seed + ':dice'));
    V.fresh(S.run.surv);
    newTown();
    S.run.zeds = Z.fresh(); if (window.LA_PEACE) S.run.zeds.peace = 1; var tw = S.run.town; Z.ensure({ sec: tw.sec, in: tw.inside, x: tw.x, y: tw.y });
    save();
    go('map');
  }

  // ================= TITLE (spec 001, 2) =================
  var titleCache = null, titleSt = { sel: 0 };
  function drawTitleScene(now) {
    var W = U.W, H = U.H, dy = Math.min(0, H - 300);
    if (!titleCache) {
      titleCache = document.createElement('canvas'); titleCache.width = 240; titleCache.height = 300;
      var tg = titleCache.getContext('2d'); tg.imageSmoothingEnabled = false;
      LA.street(tg, 240, 300, { night: true, title: true });
    }
    R(g, '#0c0e10', 0, 0, W, H);
    g.drawImage(titleCache, 0, dy);
    // the motel sign flickers: mostly on, with short dropouts; VACANCY stutters on its own
    var t = Math.floor(now / 90), on = (t % 47 === 3 || t % 47 === 5 || t % 61 === 20) ? 0 : 1, vac = (t % 23) > 2 && (t % 37) !== 9;
    LA.streetSign(g, dy, on, vac);
  }
  screens.title = {
    enter: function () { titleSt.sel = 0; },
    items: function () {
      var a = [{ lines: ['New world'], a: function () { if (S.run) ask('There is a world in progress. Starting a new one ends it for good.', newWorld, 'Start a new world'); else newWorld(); } }];
      if (S.run) a.push({ lines: ['Continue'], a: function () { go('map'); } });
      a.push({ lines: ['Best runs'], a: function () { go('best'); } });
      a.push({ lines: ['Import save'], a: importSave });
      // Back to the studio's game shelf, only when the game was opened from it (launcher.md), as in the other games
      if (window.Studio && Studio.fromShelf) a.push({ lines: ['Game shelf'], value: '◀', a: function () { Studio.toShelf(); } });
      return a;
    },
    draw: function (now) {
      var W = U.W, H = U.H;
      drawTitleScene(now);
      // the title on a dark band, as on the cover
      R(g, 'rgba(12,14,16,.86)', 0, 10, W, 30); R(g, '#0c0e10', 0, 39, W, 1);
      g.font = '16px "Press Start 2P"'; g.textBaseline = 'top';
      var tw = g.measureText('LIFE AFTER').width, tx = Math.round((W - tw) / 2);
      g.fillStyle = P.red[3]; g.fillText('LIFE AFTER', tx + 1, 18); g.fillStyle = P.warm; g.fillText('LIFE AFTER', tx, 17);
      var items = this.items(), h = items.length * 23 + 10;
      U.list({ x: 6, y: H - h - 16, w: 122, h: h }, items, titleSt);
      U.help('A pick');
    },
    press: function (k) { U.listPress(k, this.items(), titleSt); }
  };
  // the death screen and best runs (spec 004, 9 and 10; src/death.js)
  var DE = LADE.make({ U: U, store: store, newRecord: newRecord, go: go, S: function () { return S; }, newWorld: function (o) { newWorld(o); } });
  screens.dead = DE.dead;
  screens.best = DE.best;
  // o: Same seed from the death screen fills in its seed, preset and season (spec 004, 9)
  function newWorld(o) { W0 = o ? { preset: o.preset, season: o.season || 'Random', seed: o.seed, typed: true } : { preset: 'standard', season: 'Random', seed: (Math.random() * 1e9) | 0, typed: false }; rs = StudioSeed.stream(StudioSeed.hash(W0.seed + ':build')); B = blank(); go('world'); }
  function importSave() {
    typeIn({ title: 'IMPORT SAVE', text: 'Paste a save code.', area: true, ph: 'LA1:…', ok: 'Import', done: function (v) {
      var o = readCode(v);
      if (!o) return "That code didn't work.";
      setTimeout(function () {
        ask('This replaces your current world.', function () { applyCode(o); U.toast('Save imported.'); go(S.run ? 'map' : 'title'); }, 'Replace it');
      }, 0);
      return '';
    } });
  }

  // ================= NEW WORLD (spec 001, 3) =================
  var worldSt = { sel: 0 };
  function cyc(arr, cur, d) { var i = arr.indexOf(cur); return arr[(i + d + arr.length) % arr.length]; }
  screens.world = {
    items: function () {
      var pr = D.PRESETS.filter(function (p) { return p.id === W0.preset; })[0];
      return [
        { title: 'DIFFICULTY', value: pr.name, lines: [pr.note], lr: function (d) { W0.preset = cyc(D.PRESETS.map(function (p) { return p.id; }), W0.preset, d); } },
        { title: 'STARTING SEASON', value: W0.season, lines: [W0.season === 'Random' ? 'Picked by the world.' : W0.season === 'Summer' ? 'Gentler.' : W0.season === 'Winter' ? 'Brutal.' : 'In between.'],
          lr: function (d) { W0.season = cyc(D.SEASONS.concat(['Random']), W0.season, d); } },
        { title: 'SEED', value: W0.typed ? String(W0.seed) : 'Random', lines: ['A to type one.'], a: typeSeed, lr: function () { if (W0.typed) { W0.typed = false; W0.seed = (Math.random() * 1e9) | 0; rs = StudioSeed.stream(StudioSeed.hash(W0.seed + ':build')); } else typeSeed(); } },
        { lines: ['Next: your survivor'], red: true, a: function () { toStep(0); } }
      ];
    },
    draw: function () {
      R(g, '#101416', 0, 0, U.W, U.H);
      var top = U.header('NEW WORLD', { l: function () { go('title'); }, r: function () { toStep(0); }, steps: 9, at: 0 });
      U.list({ x: 4, y: top + 4, w: U.W - 8, h: U.H - top - 22 }, this.items(), worldSt);
      U.help('A pick   B back   L/R step');
    },
    press: function (k) {
      if (k === 'b' || k === 'l') go('title');
      else if (k === 'r') toStep(0);
      else U.listPress(k, this.items(), worldSt);
    }
  };
  function typeSeed() {
    typeIn({ title: 'SEED', text: 'Type a whole number. The same seed makes the same world.', value: W0.typed ? String(W0.seed) : '', numeric: true, max: 9, ph: '12345', done: function (v) {
      v = v.trim();
      if (!/^\d{1,9}$/.test(v)) return 'Use digits only, up to 9.';
      W0.seed = +v; W0.typed = true; rs = StudioSeed.stream(StudioSeed.hash(W0.seed + ':build')); B = blank(); return '';
    } });
  }

  // ================= THE SURVIVOR BUILDER (spec 001, 4) =================
  var STEPS = ['START FROM', 'NAME', 'JOB', 'FREE POINTS', 'TRAITS', 'WANT', 'LOOKS', 'READY'];
  var bStep = 0, bSt = [];
  for (var i0 = 0; i0 < 8; i0++) bSt.push({ sel: 0 });
  // can you go on from this step? '' when yes, otherwise why not
  function blocked(step) {
    if (step === 1 && !B.name.trim()) return 'Give your survivor a name first.';
    if (step === 2 && !B.job) return 'Pick a job first.';
    if (step === 4) return D.traitProblem(B.good, B.bad);
    return '';
  }
  function toStep(n) {
    if (n > bStep && S.scr === 'build') for (var s = bStep; s < n; s++) { var why = blocked(s); if (why) { U.toast(why); return; } }
    if (S.scr === 'world') { for (var s2 = 0; s2 < n; s2++) if (blocked(s2)) { n = s2; break; } }
    bStep = Math.max(0, Math.min(7, n)); S.scr = 'build';
  }
  function stepItems(step) {
    var it = [];
    var rnd = function (fn, text) { return { lines: [text || 'Random'], red: true, a: fn }; };
    if (step === 0) {
      it.push(rnd(function () { randomAll(); toStep(1); }, 'Random survivor'));
      it.push({ title: 'BLANK', lines: ['Make your own from scratch.'], a: function () { B = blank(); toStep(1); } });
      D.TEMPLATES.forEach(function (t) {
        it.push({ title: t.name.toUpperCase(), lines: [t.tag.charAt(0).toUpperCase() + t.tag.slice(1) + '. ' + D.job(t.job).name + '.'], check: B.template === t.name,
          a: function () { useTemplate(t); toStep(1); } });
      });
    } else if (step === 1) {
      it.push({ title: 'NAME', value: B.name || '—', lines: ['A to type a first name.'], a: function () {
        typeIn({ title: 'NAME', text: 'A first name.', value: B.name, max: 14, ph: 'Rita', done: function (v) { v = v.trim().replace(/\s+/g, ' '); if (!v) return 'Type a name, or pick Random.'; B.name = v; return ''; } });
      } });
      it.push(rnd(function () { B.name = pick(D.NAMES); }, 'Random name'));
    } else if (step === 2) {
      it.push(rnd(function () { B.job = pick(D.JOBS).id; trimFree(); toStep(3); }));
      D.JOBS.forEach(function (j) {
        var sk = Object.keys(j.skills).map(function (k) { return skillName(k) + ' ' + j.skills[k]; }).join(', ');
        it.push({ title: j.name.toUpperCase(), lines: [sk, j.itemText, 'Extra: ' + j.extra], check: B.job === j.id, a: function () { if (B.job !== j.id) { B.job = j.id; B.free = {}; } toStep(3); } });
      });
    } else if (step === 3) {
      var s = skills(), left = freeLeft();
      it.push({ lines: [left + ' free point' + (left === 1 ? '' : 's') + ' left. Highest start: 3' + (B.looks.age === 2 ? ' (4 in your job skill, as an older survivor)' : '') + '.'] });
      D.SKILLS.forEach(function (k) {
        it.push({ lines: [k.name + (B.free[k.id] ? '  +' + B.free[k.id] : '')], value: s[k.id], lr: function (d) {
          var cur = skills()[k.id];
          if (d > 0) {
            if (freeLeft() <= 0) { U.toast('No free points left.'); return; }
            if (cur >= D.skillCap(B.job, B.looks.age, k.id)) { U.toast(k.name + " can't start higher."); return; }
            B.free[k.id] = (B.free[k.id] || 0) + 1;
          } else if (B.free[k.id]) { B.free[k.id]--; if (!B.free[k.id]) delete B.free[k.id]; }
        } });
      });
      it.push(rnd(randomFree, 'Random points'));
      it.push({ lines: ['Take the points back'], a: function () { B.free = {}; } });
    } else if (step === 4) {
      var gp = D.traitSum(B.good), bp = D.traitSum(B.bad);
      it.push({ lines: ['Good points ' + gp + ' of ' + bp + '. Good traits ' + B.good.length + ' of 3.'], red: gp > bp });
      it.push(rnd(randomTraits, 'Random traits'));
      [['GOOD', D.GOOD, 'good'], ['BAD', D.BAD, 'bad']].forEach(function (L) {
        L[1].forEach(function (t) {
          var on = B[L[2]].indexOf(t.id) >= 0;
          it.push({ title: t.name.toUpperCase() + (L[2] === 'good' ? '  -' : '  +') + t.cost, lines: [t.text], check: on, a: function () { toggleTrait(t, L[2]); } });
        });
      });
    } else if (step === 5) {
      it.push(rnd(function () { B.want = pick(D.WANTS).id; toStep(6); }));
      D.WANTS.forEach(function (w) { it.push({ title: w.name.toUpperCase(), lines: [w.text], check: B.want === w.id, a: function () { B.want = w.id; toStep(6); } }); });
    } else if (step === 6) {
      it.push(rnd(randomLooks, 'Random looks'));
      D.LOOK_ROWS.forEach(function (r) {
        var opts = D.LOOKS[r[0]];
        it.push({ lines: [r[1]], value: r[0] === 'colors' ? 'Set ' + (B.looks.colors + 1) : opts[B.looks[r[0]]], lr: function (d) {
          B.looks[r[0]] = (B.looks[r[0]] + d + opts.length) % opts.length; if (r[0] === 'age') trimFree();
        } });
      });
      it.push({ lines: ['Older: +1 in the job skill (it can reach 4), and the sleep bar drops 10% faster.'], dim: true });
    } else if (step === 7) {
      var left7 = freeLeft();
      it.push({ title: 'START', lines: ['One life. Death ends this world.'], a: function () {
        for (var s = 0; s < 7; s++) { var why = blocked(s); if (why) { U.toast(why); return; } }
        ask('Start this world? You only get one life.', startWorld, 'Start');
      } });
      if (left7 > 0) it.push({ lines: [left7 + ' free point' + (left7 === 1 ? ' is' : 's are') + ' not spent. L to go back.'], red: true });
    }
    return it;
  }
  function toggleTrait(t, side) {
    var list = B[side], i = list.indexOf(t.id);
    if (i >= 0) { list.splice(i, 1); return; }
    if (side === 'good' && list.length >= 3) { U.toast('Up to 3 good traits.'); return; }
    var all = B.good.concat(B.bad);
    if (t.opp && all.indexOf(t.opp) >= 0) { U.toast(t.name + ' and ' + D.TRAITS[t.opp].name + " can't go together."); return; }
    list.push(t.id);
  }
  function skillName(id) { for (var i = 0; i < D.SKILLS.length; i++) if (D.SKILLS[i].id === id) return D.SKILLS[i].name; return id; }

  // the top panel: the taped photo, the map sprite at 2x on its shadow, and a summary in marker (mockup 05)
  function drawPanel(y, h, sv) {
    LA.cardboard(g, 4, y, U.W - 8, h);
    var big = h >= 88;
    var por = portraitOf(sv, 'ok');
    if (big) LA.photo(g, 10, y + 6, por, sv.name || '?');
    else { R(g, '#ece6d8', 8, y + 5, 44, 44); g.drawImage(por, 10, 4, 48, 48, 9, y + 6, 42, 42); LA.tape(g, 4, y + 3, 12, 4); }
    var sp = spriteOf(sv, 'down', 0), sx = big ? 88 : 56, sw = big ? 36 : 18;
    g.fillStyle = 'rgba(60,40,20,.35)'; g.beginPath(); g.ellipse(sx + sw / 2, y + (big ? 81 : 46), big ? 13 : 7, big ? 4 : 2, 0, 0, 7); g.fill();
    g.drawImage(sp, 0, 0, 18, 30, sx, y + (big ? 23 : 15), sw, big ? 60 : 30);
    var tx = big ? 130 : 80, j = D.job(sv.job);
    U.text(j ? j.name.toUpperCase() : 'NO JOB YET', tx, y + 9, F8, P.markR);
    var s = D.skillsOf(sv.job, sv.looks.age, sv.free), rows = D.SKILLS.filter(function (k) { return s[k.id] > 0; }).map(function (k) { return k.name + ' ' + s[k.id]; });
    if (!big) rows = [rows.join(', ')];
    g.font = F16;
    var lines = []; rows.forEach(function (r) { lines = lines.concat(LA.wrap(g, r, U.W - tx - 10)); });
    var max = Math.floor((h - 24) / 12);
    lines.slice(0, max).forEach(function (l, i) { U.text(l, tx, y + 19 + i * 12, F16, P.marker); });
    if (!big && sv.name) U.text(sv.name, tx, y + h - 15, F16, P.markR);
  }
  // the party card's look on the Ready step and the Party screen: photo, name, job, bars, traits and want
  screens.build = {
    draw: function () {
      R(g, '#101416', 0, 0, U.W, U.H);
      var top = U.header('STEP ' + (bStep + 1) + ' OF 8 · ' + STEPS[bStep], { l: function () { press('l'); }, r: function () { press('r'); }, rDim: bStep === 7, steps: 9, at: bStep + 1 });
      var ph = U.H >= 290 ? 92 : 56;
      drawPanel(top + 4, ph, B);
      var items = stepItems(bStep), ly = top + ph + 9;
      if (bStep === 7) { ly = drawReady(ly); }
      U.list({ x: 4, y: ly, w: U.W - 8, h: U.H - ly - 16 }, items, bSt[bStep]);
      U.help(bStep === 7 ? 'A start   B back   L step' : 'A pick   B back   L/R step');
    },
    press: function (k) {
      if (k === 'l' || k === 'b') { if (bStep === 0) go('world'); else bStep--; return; }
      if (k === 'r') { if (bStep < 7) toStep(bStep + 1); return; }
      U.listPress(k, stepItems(bStep), bSt[bStep]);
    }
  };
  // the Ready step: the world's preset, season and seed, the traits and the want, over the Start card
  function drawReady(y) {
    var pr = D.PRESETS.filter(function (p) { return p.id === W0.preset; })[0];
    var w = D.want(B.want);
    var lines = [
      'World: ' + pr.name + ', ' + (W0.season === 'Random' ? 'random season' : W0.season) + ', seed ' + W0.seed,
      'Traits: ' + (B.good.concat(B.bad).map(function (t) { return D.TRAITS[t].name; }).join(', ') || 'none'),
      'Want: ' + (w ? w.name : 'random')
    ];
    g.font = F16;
    var all = []; lines.forEach(function (l) { all = all.concat(LA.wrap(g, l, U.W - 28)); });
    var h = 8 + all.length * 13;
    LA.cardboard(g, 4, y, U.W - 8, h);
    all.forEach(function (l, i) { U.text(l, 12, y + 3 + i * 13, F16, P.marker); });
    return y + h + 5;
  }

  // ================= THE TOWN (spec 002) =================
  // Two sections from the seed (src/town.js), drawn by assets/town-art.js. You walk tile by tile; buildings open as
  // inside maps. Time moves only when you act: a step, a search, a lock, a trip, a wait (spec 002, 3).
  var T = 16, IT = LAI.ITEMS, TOP = 58;
  var TOWN = null, townKey = '';
  function town() { var k = S.run.seed + ':' + S.run.preset; if (townKey !== k) { TOWN = LAT.make(S.run.seed, S.run.preset); townKey = k; groundCache = {}; insideCache = {}; } return TOWN; }
  var groundCache = {}, insideCache = {};
  function sec() { return town()[S.run.town.sec]; }
  function here() { var t = S.run.town; return t.inside >= 0 ? sec().places[t.inside] : null; }

  // ---- the town's saved state (spec 002, Wiring: Saves) ----
  // town: {sec, inside, x, y, dir, spots: {id: items left}, locks: {id: 'open'|'broken'}, bike, marks, seen: {sec: bits},
  //        seenPlaces, roads: {strip}, flash}. The layout itself is never saved: the seed makes it again.
  function newTown() {
    var T0 = town(), w = T0.houses.wake, sv = S.run.surv;
    S.run.town = { sec: 'houses', inside: w.place, x: w.x, y: w.y, dir: 'down', spots: {}, locks: {}, bike: null, marks: {}, seen: {}, seenPlaces: {},
      roads: { strip: sv.job === 'trucker' || hasItem('roadmap') }, flash: false, torch: false, piles: {}, woke: false };
  }
  var seenBits = {};
  function bits(id) {
    if (seenBits[id] && seenBits[id].seed === townKey) return seenBits[id].b;
    var b = new Uint8Array(450), s = S.run.town.seen[id];
    if (s) { try { var raw = atob(s); for (var i = 0; i < raw.length && i < 450; i++) b[i] = raw.charCodeAt(i); } catch (e) {} }
    seenBits[id] = { seed: townKey, b: b }; return b;
  }
  function packSeen() { var t = S.run.town; if (!t) return; for (var id in seenBits) { if (seenBits[id].seed !== townKey) continue; var b = seenBits[id].b, s = ''; for (var i = 0; i < b.length; i++) s += String.fromCharCode(b[i]); t.seen[id] = btoa(s); } }
  function see(x, y) { if (x < 0 || y < 0 || x >= 60 || y >= 60) return; var b = bits(S.run.town.sec), k = y * 60 + x; b[k >> 3] |= 1 << (k & 7); var dp = sec().doorAt[k]; if (dp) S.run.town.seenPlaces[sec().places[dp - 1].id] = 1; }
  function seenTile(id, x, y) { var k = y * 60 + x; return !!(bits(id)[k >> 3] & (1 << (k & 7))); }

  // ---- the bag (spec 002, 8) ----
  function bag() { return S.run.surv.bag; }
  function cap() { var b = bag(); return b.pockets + (b.worn ? IT[b.worn].bag : 0); }
  function used() { return bag().items.reduce(function (n, it) { return n + IT[it.id].slots; }, 0); }
  function hasItem(id) { return bag().items.some(function (it) { return it.id === id; }); }
  function count(id) { return bag().items.reduce(function (n, it) { return n + (it.id === id ? it.n : 0); }, 0); }
  // put an item in the bag: stacks first, then free slots. Returns how many went in.
  function give(it) {
    var d = IT[it.id], b = bag(), left = it.n, took = 0;
    // a mattress with no room in the bag is dragged: 3 minutes a step, a ring of 3 (spec 004, 2)
    if (it.id === 'mattress' && used() + d.slots > cap()) { if (S.run.surv.fx.drag) return 0; S.run.surv.fx.drag = 1; U.toast('No room. You drag the mattress behind you.', 2600); return 1; }
    if (d.kind === 'bag' && !b.worn) { b.worn = it.id; U.toast('You put on the ' + d.name.toLowerCase() + '.'); return it.n; }
    if (d.stack > 1 && it.w == null) b.items.forEach(function (s) { if (left && s.id === it.id && s.n < d.stack) { var k = Math.min(d.stack - s.n, left); s.n += k; left -= k; took += k; } });
    while (left > 0 && used() + d.slots <= cap()) { var k2 = Math.min(d.stack, left), o = Object.assign({}, it, { n: k2 }); if (d.food && d.keeps) o.made = S.run.clock.day; b.items.push(o); left -= k2; took += k2; }
    if (it.id === 'roadmap' && took) S.run.town.roads.strip = true;
    // finding a keepsake lifts you, 5 to 10 SAN, once each (spec 003, 10)
    if (took && (it.id === 'photo' || it.id === 'mixtape') && !it.found) { it.found = 1; b.items.forEach(function (o) { if (o.id === it.id) o.found = 1; }); var up = 5 + S.dice.int(6); V.san(up); U.toast('You hold onto it a moment. SAN +' + up + '.'); S.run.surv.fx.keep = 1; moment('Found a keepsake.'); }
    return took;
  }
  function slow() { return bag().worn && IT[bag().worn].slow; }

  // ---- notes (spec 002, 11): the first time something happens, a short line goes in the notebook ----
  var NOTES = {
    wake: 'Weeks since it started. It\'s quiet out there.',
    lock: 'Locked. A key would be quiet. Picking takes time. Forcing it is loud.',
    full: 'My bag\'s full. I can\'t carry it all.',
    dusk: 'Getting dark. Everything is harder in the dark.',
    trip: 'Hours on the open road between towns. Nowhere to hide out there.',
    clean: 'This part of town is nearly picked clean. I\'ll have to go farther.'
  };
  function note(id, text) {
    var sv = S.run.surv; if (sv.notes.some(function (n) { return n.id === id; })) return;
    // a skill reaching 3 or 5 is a big moment (spec 004, 9)
    var lv = /^lvl:(\w+):(\d)$/.exec(id); if (lv && (lv[2] === '3' || lv[2] === '5')) moment(DE.skillLine(lv[1], +lv[2]));
    text = text || NOTES[id];
    sv.notes.push({ id: id, day: S.run.clock.day, min: S.run.clock.min, sec: S.run.town ? S.run.town.sec : 'houses', text: text });
    U.toast('New note: ' + text, 3200);
  }

  // ---- the clock (spec 002, 3 and 13; bible, Difficulty presets) ----
  function duskHour(season) { return season === 'Summer' ? 21 : season === 'Winter' ? 17 : 19; }
  // how dark it is, 0 (day) to 1 (night): dark comes on over the hour after dusk and lifts over the hour before dawn (6 AM)
  function darkness() {
    var m = S.run.clock.min, d = duskHour(S.run.season) * 60;
    if (m >= d + 60 || m < 300) return 1;
    if (m >= d) return (m - d) / 60;
    if (m < 360) return 1 - (m - 300) / 60;
    return 0;
  }
  function pass(min, rest) {
    if (!S.run) return;
    var c = S.run.clock;
    var wasLight = darkness() < 0.05, wasDark = darkness() > 0.5;
    // the clock runs a day at a time, so midnight's costs land on the right day
    var left = min;
    while (left > 0) {
      var step = Math.min(left, 1440 - c.min); c.min += step; left -= step;
      var r = V.tick(step, rest);
      if (r.dead && !S.dying) { S.dying = r.dead; }
      if (r.passOut) S.passOut = true;
      if (c.min >= 1440) { c.min -= 1440; c.day++; newDay(); V.midnight(); if (S.run.zeds) Z.newDay(); HI.midnight(); }
    }
    HI.passed(min);
    // the week mark: dawn on day 8 (spec 004, 11)
    if (!S.run.seen.week && (c.day > 8 || c.day === 8 && c.min >= 360)) { S.run.seen.week = 1; note('week', 'A week. Still here.'); moment('A week. Still here.'); }
    if (S.run.zeds && wasDark !== darkness() > 0.5) Z.daylight();
    // a lit flashlight burns its batteries: 8 hours a pair, and the next pair goes in by itself
    if (S.run.town && S.run.town.flash) {
      var fl = bag().items.filter(function (it) { return it.id === 'flashlight'; })[0], left = min;
      while (fl && left > 0) {
        var use = Math.min(left, fl.charge || 0); fl.charge = (fl.charge || 0) - use; left -= use;
        if (fl.charge <= 0) { if (takeOne('batteriesD')) { fl.charge = 480; U.toast('New batteries in the flashlight.'); } else { S.run.town.flash = false; U.toast('The flashlight died.'); break; } }
      }
    }
    // a lit torch burns down: 2 hours, then it's gone
    if (S.run.town && S.run.town.torch) {
      var tc = bag().items.filter(function (it) { return it.id === 'torch' && it.lit; })[0];
      if (!tc) S.run.town.torch = false;
      else { tc.charge = (tc.charge == null ? IT.torch.burn : tc.charge) - min; if (tc.charge <= 0) { bag().items.splice(bag().items.indexOf(tc), 1); S.run.town.torch = false; U.toast('The torch burns out.'); } }
    }
    if (wasLight && darkness() > 0.05) note('dusk');
  }
  function newDay() {
    var c = S.run.clock, D0 = LAD.SEASONS.indexOf(S.run.startSeason);
    S.run.season = LAD.SEASONS[(D0 + Math.floor((c.day - 1) / 14)) % 4];
    // cereal goes stale after 3 weeks (spec 002, 9: Spoiling)
    bag().items.forEach(function (it) { var d = IT[it.id]; if (d.keeps && it.made != null && c.day - it.made >= d.keeps) { it.id = 'spoiled'; delete it.made; } });
  }
  function takeOne(id) { var b = bag(); for (var i = 0; i < b.items.length; i++) if (b.items[i].id === id) { if (--b.items[i].n <= 0) b.items.splice(i, 1); return true; } return false; }
  // ---- piles (spec 002, 8): what you drop stays on that tile, in this section or inside this place ----
  function pileKey(x, y) { var t = S.run.town; return t.sec + ':' + t.inside + ':' + x + ':' + y; }
  function pileAt(x, y) { var p = S.run.town.piles[pileKey(x, y)]; return p && p.length ? p : null; }
  function dropItem(it) { var t = S.run.town, k = pileKey(me.x, me.y); (t.piles[k] = t.piles[k] || []).push(it); }
  function openPile(x, y) { var p = pileAt(x, y); if (!p) return false; lootSt = { list: p, title: 'ON THE GROUND', sel: 0, pile: pileKey(x, y) }; return true; }
  function clockText(m) { var hh = Math.floor(m / 60), mm = m % 60; return ((hh + 11) % 12 + 1) + ':' + (mm < 10 ? '0' : '') + mm + (hh < 12 ? ' AM' : ' PM'); }
  function trait(id) { var t = S.run.surv.traits; return t.good.indexOf(id) >= 0 || t.bad.indexOf(id) >= 0; }
  function halve(min, why) { return why ? Math.ceil(min / 2) : min; }

  // ================= SURVIVAL AND FIGHTS (spec 003) =================
  // src/survival.js keeps the needs, SAN, wounds and infection; src/fight.js the dead and the fight rules;
  // src/fight-draw.js draws them. The clock and the turns meet here: every action is turns of 1 minute.
  var V = LAV.make({
    run: function () { return S.run; }, note: function (id, t) { note(id, t); }, toast: function (t, ms) { U.toast(t, ms); },
    trait: function (id) { return trait(id); }, dark: function () { return darkness(); }, outside: function () { return S.run.town && S.run.town.inside < 0; },
    dice: function () { return S.dice; }, has: function (id) { return hasItem(id); }, take1: function (id) { return takeOne(id); },
    take: function (it) { var b = bag(), i = b.items.indexOf(it); if (i >= 0 && --it.n <= 0) b.items.splice(i, 1); }, count: function (id) { return count(id); },
    healK: function () { return HI.healK(); }
  });
  var Z = LAF.make({
    run: function () { return S.run; }, town: function () { return town(); }, get me() { return me; }, dark: function () { return darkness(); }, dice: function () { return S.dice; },
    toast: function (t, ms) { U.toast(t, ms); }, note: function (id, t) { note(id, t); }, trait: function (id) { return trait(id); }, V: V,
    bag: function () { return bag(); }, take1: function (id) { return takeOne(id); }, count: function (id) { return count(id); }, has: function (id) { return hasItem(id); },
    lit: function () { return S.run.town.flash || S.run.town.torch; }, flash: function () { return S.run.town.flash; },
    lightR: function () { var t = S.run.town; return t.torch ? Math.max(6, vision()) : vision(); },
    solid: function (sec, inn, x, y, who) { return HI.solid(sec, inn, x, y, who); }
  });
  var FD = LAFD.make({
    U: U, run: function () { return S.run; }, get me() { return me; }, dark: function () { return darkness(); }, dice: function () { return S.dice; }, V: V,
    held: function (k) { return StudioInput.held(k); }, running: function () { return !!run0.on; }, sneaking: function () { return !run0.on && sneakOn(); }, runOK: function () { return runOK(); },
    mixtape: function () { return S.run.surv.fx.play === 'cassette'; }, count: function (id) { return count(id); },
    note: function (id, t) { note(id, t); }, toast: function (t, ms) { U.toast(t, ms); },
    lightR: function () { var t = S.run.town; return t.torch ? Math.max(6, vision()) : vision(); },
    open: function (x, y) { return openAt(x, y) && !(here() ? false : sec().doorAt[y * 60 + x]); },
    shade: function (x, y) { var Sx = sec(); for (var k in StudioMove.DIRS) { var d = StudioMove.DIRS[k], q = Sx.g[(y + d[1]) * 60 + x + d[0]]; if (q === LAT.G.BUILD || q === LAT.G.TREE || q === LAT.G.HEDGE) return true; } return false; },
    boxButton: function (k) { boxButton(k); }
  }, Z);

  // ================= THE HIDEOUT (spec 004) =================
  // src/hideout.js keeps the rules: claiming, builds, crates, cooking, the night's roll and the attacks;
  // src/hideout-draw.js draws them and their cards. Sleep is here, since it runs the clock.
  var sleeping = 0;
  var HI = LAHO.make({
    run: function () { return S.run; }, town: function () { return town(); }, get me() { return me; }, dice: function () { return S.dice; },
    trait: function (id) { return trait(id); }, toast: function (t, ms) { U.toast(t, ms); }, note: function (id, t) { note(id, t); }, save: function () { if (S.run) save(); },
    moment: function (t) { moment(t); }, count: function (id) { return count(id); }, take1: function (id) { return takeOne(id); },
    takeItem: function (it) { var b = bag(), i = b.items.indexOf(it); if (i >= 0 && --it.n <= 0) b.items.splice(i, 1); },
    has: function (id) { return hasItem(id); }, give: function (it) { return give(it); }, bag: function () { return bag(); },
    drop: function (it) { dropItem(it); }, dropAt: function (x, y, it) { var t = S.run.town, k = t.sec + ':' + t.inside + ':' + x + ':' + y; (t.piles[k] = t.piles[k] || []).push(it); },
    spend: function (m, ring, o) { return spend(m, ring, o); }, V: V, Z: Z, dark: function () { return darkness(); }, sleeping: function () { return sleeping; },
    ended: function (how) { if (how === 'slipped') save(); }, openAt: function (x, y) { return openAt(x, y); },
    step: function (x, y, free) {
      var dx = x - me.x, dy = y - me.y, dir = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up';
      StudioMove.place(me, x, y, dir); var t = S.run.town; t.x = x; t.y = y; t.dir = dir;
      if (free) return; spend(1, walkRing());
    },
    face: function (dir) { me.dir = dir; S.run.town.dir = dir; }, fightA: function () { return fightA(); },
    wear: function (w) { Z.wear(w); }, killCost: function () { Z.killCost(); },
    leave: function () { leave(); }, placeOut: function (x, y, dir) { var t = S.run.town; t.inside = -1; StudioMove.place(me, x, y, dir); t.x = x; t.y = y; t.dir = dir; lookAround(); }
  });
  var HD = LAHD.make({
    U: U, run: function () { return S.run; }, S: function () { return S; }, Z: Z, bag: function () { return bag(); }, cap: function () { return cap(); }, used: function () { return used(); },
    clockText: clockText, dark: function () { return darkness(); }, here: function () { return here(); }, toast: function (t, ms) { U.toast(t, ms); },
    drop: function (it) { dropItem(it); }, save: function () { if (S.run) save(); }, go: go, mv: function () { mv.held = []; }, sleep: function (h) { sleep(h); }
  }, HI);
  screens.crate = HD.crate;
  function moment(text) { if (S.run) HI.moment(text); }
  // Start → Sleep: 1 to 10 hours (spec 004, 4). A full night (8 hours) lifts SAN 5, in a real bed 8. Sleeping rough
  // heals half and costs 5 SAN (the homeless never pay it). You wake to an attack, a hit, or one of them close:
  // Light Sleeper wakes before it reaches you; Heavy Sleeper only to an alarm or a hit.
  function sleep(h) {
    var place = HI.sleepPlace(), sv = S.run.surv, left = h * 60, why = null, start = S.run.clock.day * 1440 + S.run.clock.min;
    if (place.rough) note('rough', 'Slept rough. Every sound was one of them.');
    var wake = function (r, seen) {
      if (r.hits.length) { why = 'hit'; return true; }
      if (trait('heavySleeper')) return false;
      var reach = trait('lightSleeper') ? 8 : 2;
      if (seen.concat(Z.inSpace()).some(function (z) { return !Z.unaware(z) && Z.dist(z.x, z.y, me.x, me.y) <= reach; })) { why = 'near'; return true; }
      return false;
    };
    sleeping = 1; mv.held = [];
    while (left > 0 && S.run) {
      var m = Math.min(10, left), r = spend(m, 0, { rest: 'sleep', wake: wake, fast: !Z.nearAny(20) });
      left -= r.took || m;
      if (!S.run || r.dead) { sleeping = 0; return; }
      if (r.attack) { why = 'attack'; var A = S.run.hide && S.run.hide.attack; if (A) A.resume = left; break; }
      if (r.woke || r.stopped) break;
    }
    sleeping = 0;
    if (!S.run) return;
    var slept = S.run.clock.day * 1440 + S.run.clock.min - start;
    // SAN for the night: a full night lifts it; sleeping rough costs 5 (not for the homeless)
    if (slept >= 480 && !place.rough) V.san(place.bed ? 8 : 5);
    if (place.rough && slept >= 240 && sv.job !== 'homeless') V.san(-5, 'rough');
    if (why === 'attack') { save(); return; }
    U.toast(why === 'hit' ? 'Something has you. You\'re awake.' : why === 'near' ? 'You wake. Something\'s close.' : 'You wake. ' + clockText(S.run.clock.min) + '.', 2600);
    lookAround(); save();
  }

  // running (spec 003, 8): hold B and a direction with one of them within 3 tiles; 3 turns (the athlete 4, Bad Knee 2,
  // a sprained ankle 1 less), then 10 turns of walking before you can run again
  var run0 = { on: false, half: 0 };
  function runMax() { return 3 + (S.run.surv.job === 'athlete' ? 1 : 0) - (trait('badKnee') ? 1 : 0) - (V.ankle() ? 1 : 0); }
  // B + a direction runs only when one that's after you is within 3 tiles; beside one that hasn't noticed you, B sneaks
  // (Claude's call, to tell sneaking and running apart: spec 003, 7 and 8, and its open question)
  function runOK() { var fx = S.run.surv.fx; return !(fx.runCool > 0) && (fx.runLeft == null || fx.runLeft > 0) && !Z.grabber() && Z.near(3).length > 0; }
  // the noise of a step: walk 2, less with the Sneak skill (1 for every 2 levels, down to 1); Soft steps makes it 1
  function walkRing() { var sk = S.run.surv.skills.sneak; return V.can('Soft steps') ? 1 : Math.max(1, 2 - Math.floor(sk / 2)); }
  var carry = 0;
  // an action took min minutes and made a ring: the world takes its turns. With the dead close, one turn a minute;
  // with nothing near, the clock jumps and the far ones drift. o.stop: stop early when one comes into sight or hits you.
  function spend(min, ring, o) {
    o = o || {};
    if (!S.run) return { done: false };
    if (!S.run.zeds) { Z.ensure({ sec: S.run.town.sec, in: S.run.town.inside, x: me.x, y: me.y }); }
    var k = V.slowK(); if (k !== 1 && min) { carry += min * (k - 1); var extra = Math.floor(carry); carry -= extra; min += extra; }
    var close = Z.nearAny(20), atk = S.run.hide && S.run.hide.attack;
    if ((!close || o.fast) && !atk) {
      pass(min, o.rest);
      var r0 = Z.turn(ring);
      if (min >= 10) Z.drift(min - 1);
      var st0 = after(r0, o) || hideTurn(ring, o);
      return st0 ? Object.assign(st0, { took: min }) : { done: true, took: min };
    }
    for (var i = 0; i < Math.max(1, min); i++) {
      if (min) pass(1, o.rest);
      var r = Z.turn(i === 0 ? ring : 0);
      var stop = after(r, o) || hideTurn(i === 0 ? ring : 0, o);
      if (stop) return Object.assign(stop, { took: i + 1 });
      if (!S.run) return { done: false };
    }
    return { done: true, took: min };
  }
  // the hideout after each world turn (spec 004): noise and light that bring an attack, the attack's own turn, and the
  // attack arriving. A new attack stops what you were doing.
  function hideTurn(ring, o) {
    if (!S.run || !S.run.hide) return null;
    HI.heard(ring); HI.lightCheck();
    var A = S.run.hide.attack;
    if (A && A.phase === 'fight' && !o.free) { HI.turn(); if (!S.run) return { done: false, dead: true }; if (S.run.surv.needs.health <= 0) { die('bite'); return { done: false, dead: true }; } }
    if (HI.due()) { mv.held = []; mapMenu = null; lootSt = null; HD.ui = null; return { done: false, stopped: true, attack: true }; }
    return null;
  }
  // after each turn: hits on you, the first sight of them, notes and danger marks, phantoms, SAN at zero, death
  function after(r, o) {
    if (!S.run) return { done: false };
    var t = S.run.town;
    if (r.hits.length) {
      var worst = r.hits.filter(function (h) { return h.k === 'bite'; })[0] || r.hits.filter(function (h) { return h.k === 'scratch'; })[0] || r.hits[0];
      U.toast(worst.text + (r.hits.length > 1 ? ' (' + r.hits.length + ' attacks)' : ''), 2600);
      S.lastHit = worst.k;
    }
    var seen = Z.inSpace().filter(Z.visible);
    if (seen.length) note('zombie', 'One of them. It was a person once. It hasn\'t seen me yet, or maybe it has.');
    if (Z.ring && Z.ring.r >= 2 && seen.some(function (z) { return Z.dist(z.x, z.y, me.x, me.y) <= 10; })) note('ring', 'Every sound I make carries. They turn toward it.');
    // a place where you saw 3 or more of them marks itself dangerous
    var p = here();
    if (p) { var zm = S.run.zeds.seenAt, ids = zm[p.id] = zm[p.id] || []; seen.forEach(function (z) { if (ids.indexOf(z.id) < 0) ids.push(z.id); }); if (ids.length >= 3) t.marks[p.id] = 'dangerous'; }
    FD.turn();
    if ((S.run.surv.fx.kills || 0) > 0 && !S.run.seen.kill1) { S.run.seen.kill1 = 1; moment('First kill.'); }
    if (S.run.surv.needs.health <= 0 || S.dying) { die(S.dying || (S.lastHit ? S.lastHit : 'wounds')); return { done: false, dead: true }; }
    if (S.passOut && !o.rest) { S.passOut = false; passOut(); return { done: false }; }
    if (S.run.surv.needs.san <= 0 && !o.ctl) { loseControl(); return { done: false }; }
    if (o.wake && o.wake(r, seen)) return { done: false, stopped: true, woke: true };
    if (o.stop && (r.hits.length || r.saw || (o.rest && r.heard === 0 && seen.some(function (z) { return !Z.unaware(z); })))) return { done: false, stopped: true };
    return null;
  }
  // sleep runs out: you pass out where you stand for 4 hours (spec 003, 9)
  function passOut() {
    V.san(-10, 'pass');
    U.toast('Your legs give out. You pass out where you stand.', 3200);
    note('passout', 'I passed out on my feet. Anything could have found me.');
    for (var i = 0; i < 240 && S.run; i += 10) { var r = spend(10, 0, { rest: 'sleep', fast: !Z.nearAny(20) }); if (r && r.dead) return; }
    if (S.run) U.toast('You come to. ' + clockText(S.run.clock.min) + '.');
  }
  // at 0 SAN you lose control for 3 turns: freeze, or run from the nearest one (Calm only freezes); then SAN is 10
  function loseControl() {
    var sv = S.run.surv, near = Z.near(8)[0], runAway = !trait('calm') && near && S.dice.int(2);
    U.toast(runAway ? 'You can\'t think. You run.' : 'You can\'t think. You freeze.', 2600);
    for (var i = 0; i < 3 && S.run; i++) {
      if (runAway) {
        var best = null, bd = -1;
        ['up', 'down', 'left', 'right'].forEach(function (k) { var d = StudioMove.DIRS[k], nx = me.x + d[0], ny = me.y + d[1]; if (!openAt(nx, ny) || Z.at(nx, ny) || (!here() && sec().doorAt[ny * 60 + nx])) return; var dd = Z.dist(nx, ny, near.x, near.y); if (dd > bd) { bd = dd; best = [nx, ny, k]; } });
        if (best) { StudioMove.place(me, best[0], best[1], best[2]); S.run.town.x = me.x; S.run.town.y = me.y; S.run.town.dir = me.dir; }
        spend(1, 4, { ctl: true });
      } else spend(1, 0, { ctl: true });
    }
    if (S.run) { sv.needs.san = Math.max(sv.needs.san, 10); save(); }
  }
  // death (spec 004, 9): the life story is worked out, the best runs updated, then la.run is cleared
  function die(cause) {
    if (!S.run || S.scr === 'dead') return;
    var day = S.run.clock.day, t = S.run.town, where = '';
    if (t) {
      var p = here();
      if (p) where = HI.isHide(t.sec, t.inside) ? 'at ' + (p.kind === 'home' ? 'home' : 'the ' + p.name.replace(/^The /, '')) : p.kind === 'home' ? 'at ' + p.name : 'in the ' + p.name.replace(/^The /, '');
      else { var st = sec().streets, best = null; (st || []).forEach(function (q) { if (!best || Math.abs(q.y - me.y) < Math.abs(best.y - me.y)) best = q; }); where = best ? 'on ' + best.name : 'on the highway strip'; }
    }
    if (cause === 'fire' && !where) where = 'at home';
    S.dead = DE.story(S.run, cause, where); S.dead.day = day; S.dead.cause = cause;
    DE.record(S.dead);
    U.toast('', 1);
    S.run = null; S.dying = null; S.passOut = false; S.ask = null; store.del('run');
    mapMenu = null; lootSt = null; mapNote = null;
    go('dead');
  }
  // what happens when you walk into the tile ahead with B held, or step while grabbed (spec 003, 3 and 8)
  function boxButton(k) {
    if (k === 'a') { fightA(); return; }
    if (k === 'aim') { var r = Z.aim(); if (r) { U.toast(r.text); spend(1, 0); save(); } return; }
    if (k === 'reload') { var rl = Z.reload(); if (rl) { U.toast(rl.text); if (!rl.free) spend(1, 0); save(); } else U.toast('No rounds for it.'); return; }
    if (k === 'bag') { mv.held = []; go('bag', 'bag'); return; }
    if (k === 'shove') { var tg = Z.target(); if (tg && tg.next && V.can('Shove')) { var sr = Z.shove(tg.z); U.toast(sr.text); spend(1, sr.ring); save(); } return; }
  }
  // A with one of them in reach: swing or shoot (spec 003, 5); returns false when there's nothing to hit
  function fightA() {
    var tg = Z.target(); if (!tg) return false;
    var r = Z.attack(); if (!r) return false;
    if (r.text) U.toast(r.text);
    if (r.min || r.ring) spend(r.min || 1, r.ring);
    if (S.run) save();
    return true;
  }
  // a body to search: a killed one leaves 0 to 1 things (spec 003, 2: searching takes 10 minutes)
  function searchBody(b) {
    if (b.searched) { if (!b.items.length) { U.toast('Nothing more on them.'); return; } lootSt = { list: b.items, title: 'ON THE BODY', sel: 0 }; return; }
    var r = spend(10, 2, { stop: true });
    if (!S.run) return;
    if (!r.done) { U.toast('You stop. Something\'s coming.'); return; }
    b.searched = 1; save();
    if (!b.items.length) { U.toast('Nothing on them.'); return; }
    lootSt = { list: b.items, title: 'ON THE BODY', sel: 0 };
  }
  // the Bag's USE for medicine, vices and players, and its SET DOWN for the boombox
  // the boombox, set down and turned on, rings 10 every turn for 6 hours: they walk to it (spec 003, 7)
  function setDownBoombox(it) {
    if (!(it.charge > 0)) { if (!hasItem('batteriesD')) { U.toast('It needs D batteries.'); return false; } takeOne('batteriesD'); it.charge = 360; }
    var b = bag(), i = b.items.indexOf(it); if (i >= 0) b.items.splice(i, 1);
    it.on = Math.min(360, it.charge); it.charge = 0; dropItem(it);
    U.toast('You set it down and turn it up. Loud.', 2600); note('boombox', 'Music, loud, in a dead town. They\'ll all come to it.');
    spend(1, 10); if (S.run) save(); return true;
  }
  function useItem(it) {
    var r = V.use(it);
    if (!r) return false;
    if (r.sleep) { deepSleep(r.sleep); return true; }
    if (r.min) spend(r.min, 0);
    save(); return true;
  }
  function deepSleep(min) {
    for (var i = 0; i < min && S.run; i += 10) { var r = spend(10, 0, { rest: 'sleep', fast: !Z.nearAny(20) }); if (r && r.dead) return; }
    if (S.run) { S.run.surv.fx.groggy = 120; U.toast('You wake groggy. ' + clockText(S.run.clock.min) + '.'); save(); }
  }
  // finding a dead person, or gore up close, costs 5 SAN the first time (spec 003, 10)
  function goreCheck() {
    var Sx = sec(), p = here(), sv = S.run.surv;
    var spots = p ? p.spots.map(function (si) { return Sx.spots[si]; }) : Sx.spots.filter(function (s) { return s.place < 0; });
    spots.forEach(function (s) {
      if (s.kind !== 'body' || sv.gore[s.id]) return;
      if (Math.abs(s.x - me.x) <= 1 && Math.abs(s.y - me.y) <= 1) { sv.gore[s.id] = 1; V.san(-5, 'gore'); note('dead', 'Someone dead, right there. I made myself look.'); }
    });
  }

  // ---- walking ----
  var mv = { held: [] }, me = {}, mapMenu = null, mapNote = null, menuSt = { sel: 0 }, codeSt = { sel: 0 }, waitSt = { sel: 0, h: 2 }, lootSt = null;
  function openAt(x, y) {
    var t = S.run.town, Sx = sec(), p = here();
    if (p) {
      var ins = p.inside; if (!LAT.passIn(ins, x, y)) return false;
      var di = ins.doorAt[y * ins.W + x]; if (di) { var L = ins.doors[di - 1].lock; if (L >= 0 && !t.locks[Sx.locks[L].id]) return false; }
      if (bikeAt(p, x, y)) return false;
      if (HI.solid(t.sec, t.inside, x, y, 'me')) return false;
      return true;
    }
    if (!LAT.passOut(Sx, x, y)) return false;
    var dp = Sx.doorAt[y * 60 + x];
    if (dp) { var pl = Sx.places[dp - 1]; if (pl.lock >= 0 && !t.locks[Sx.locks[pl.lock].id]) return false; }
    var b = t.bike; if (b && b.x != null && b.sec === t.sec && b.x === x && b.y === y) return false;
    return true;
  }
  // the bike waits in its garage until you first ride it; after that it's parked by the road where you got off
  function bikeAt(p, x, y) { var b = S.run.town.bike; return !!(p.bike && p.bike.x === x && p.bike.y === y && (!b || b.place === p.id && b.x == null)); }
  function lockedAt(x, y) {
    var t = S.run.town, Sx = sec(), p = here(), L = -1;
    if (p) { var ins = p.inside; if (x < 0 || y < 0 || x >= ins.W || y >= ins.H) return false; var di = ins.doorAt[y * ins.W + x]; if (di) L = ins.doors[di - 1].lock; }
    else { if (x < 0 || y < 0 || x >= 60 || y >= 60) return false; var dp = Sx.doorAt[y * 60 + x]; if (dp) L = Sx.places[dp - 1].lock; }
    return L >= 0 && !t.locks[Sx.locks[L].id];
  }
  var bumpT = 0, stepMode = 'walk', botB = false, bRanAt = 0, bUndo = false;
  function arrive() {
    var t = S.run.town, Sx = sec(), p = here(), fx = S.run.surv.fx;
    t.x = me.x; t.y = me.y; t.dir = me.dir;
    if (p) {
      if (p.inside.exit.x === me.x && p.inside.exit.y === me.y) leave();
    } else {
      var dp = Sx.doorAt[me.y * 60 + me.x];
      if (dp) enter(dp - 1);
      else lookAround();
    }
    goreCheck();
    // the step's turn (spec 003, 1, 7, 8): walking, sneaking (2 minutes, a ring of 1) or running (2 tiles a turn, a ring of 4)
    var stepMin = slow() || V.ankle() ? 2 : 1;
    if (stepMode === 'run') {
      run0.half++;
      if (run0.half >= 2 || !runOK() && run0.half) { run0.half = 0; fx.runLeft = (fx.runLeft == null ? runMax() : fx.runLeft) - 1; if (fx.runLeft <= 0) { fx.runCool = 10; U.toast('You\'re out of breath.'); } spend(1, 4); }
    } else if (fx.drag) {
      // dragging a mattress: 3 minutes a step and a ring of 3 (spec 004, 2)
      run0.half = 0; spend(3, 3);
    } else {
      run0.half = 0;
      if (fx.runCool > 0) { fx.runCool--; if (!fx.runCool) fx.runLeft = runMax(); }
      if (stepMode === 'sneak') {
        // a turn sneaking within 6 tiles of one that hasn't noticed you counts toward Sneak (spec 003, 14)
        if (Z.near(6).some(function (z) { return Z.unaware(z); })) V.used('sneak');
        spend(Math.max(2, stepMin), 1);
      } else spend(stepMin, walkRing());
    }
    if (S.run) save();
  }
  // before each step: walk, sneak (tap B turns it on and off; Keegan, Dec 2, 2026) or run (B held with one within
  // 3 tiles); a grab holds you once; one of them in the way stops you (you face it)
  function sneakOn() { return !!(S.run && S.run.surv.fx.sneak); }
  function bPress() {
    var fx = S.run.surv.fx;
    // a finger's tap lands when it lifts, so a hold that just ran is not a tap; a key lands when it goes down, so a
    // key held on into a run takes its toggle back (stepOK)
    if (performance.now() - bRanAt < 400) return;
    fx.sneak = fx.sneak ? 0 : 1; bUndo = true;
    U.toast(fx.sneak ? 'Sneaking.' : 'Walking.', 900); save();
  }
  function stepOK(x, y) {
    var bHeld = StudioInput.held('b'), held = bHeld || botB === true;
    if (Z.at(x, y)) { if (performance.now() - bumpT > 1500) { bumpT = performance.now(); U.toast('One of them is right there. A to hit it.'); } return false; }
    var gz = Z.grabber();
    if (gz && Z.man(x, y, gz.x, gz.y) > 1) {
      Z.letGo(); U.toast('It has hold of you. You can\'t pull free.'); spend(1, 2); if (S.run) save(); return false;
    }
    if (held && runOK()) {
      stepMode = 'run'; run0.on = true;
      if (bHeld) { bRanAt = performance.now(); if (bUndo) { S.run.surv.fx.sneak = S.run.surv.fx.sneak ? 0 : 1; } }
    } else { stepMode = sneakOn() || botB ? 'sneak' : 'walk'; run0.on = false; }
    bUndo = false;
    return true;
  }
  // running into a wall: a fall can turn your ankle, and very rarely break your arm (spec 003, 12)
  function runBump() {
    if (!StudioInput.held('b') || !runOK() || performance.now() - bumpT < 1500) return;
    bumpT = performance.now();
    var r = S.dice.next();
    if (r < 0.02) V.addWound('arm'); else if (r < 0.2) V.addWound('ankle'); else return;
    spend(1, 3); if (S.run) save();
  }
  function enter(pi) {
    var t = S.run.town, p = sec().places[pi];
    t.inside = pi; t.seenPlaces[p.id] = 1;
    StudioMove.place(me, p.inside.exit.x, p.inside.exit.y - 1, 'up'); t.x = me.x; t.y = me.y; t.dir = 'up';
    mv.held = [];
  }
  function leave() {
    var t = S.run.town, p = here(), pi = t.inside;
    t.inside = -1; mark(pi);
    StudioMove.place(me, p.door.x, p.door.y + 1, 'down'); t.x = me.x; t.y = me.y; t.dir = 'down';
    mv.held = []; lookAround();
  }
  // a place's mark on the map: looted once every spot is searched, promising while one is left (spec 002, 12)
  function mark(pi) {
    var Sx = sec(), p = Sx.places[pi], t = S.run.town, left = p.spots.filter(function (si) { return !t.spots[Sx.spots[si].id]; }).length;
    if (t.marks[p.id] === 'dangerous') return;
    if (!left) t.marks[p.id] = 'looted';
    else if (left < p.spots.length || p.lock >= 0 && !t.locks[Sx.locks[p.lock].id]) t.marks[p.id] = 'promising';
    var looted = Sx.places.filter(function (q) { return t.marks[q.id] === 'looted'; }).length;
    if (looted >= Sx.places.length * 0.8) note('clean');
  }
  // what you can see: the screen by day, a few tiles round you at night (spec 002, 5)
  function vision() { return trait('nightOwl') ? 6 : trait('nearsighted') ? 2 : 4; }
  function lookAround() {
    var t = S.run.town; if (t.inside >= 0) return;
    var k = darkness(), r = k > 0.5 ? (t.torch ? Math.max(6, vision()) : vision()) : 0;
    if (!r) { for (var y = t.y - 8; y <= t.y + 8; y++) for (var x = t.x - 8; x <= t.x + 8; x++) see(x, y); return; }
    for (var y2 = t.y - r; y2 <= t.y + r; y2++) for (var x2 = t.x - r; x2 <= t.x + r; x2++) if ((x2 - t.x) * (x2 - t.x) + (y2 - t.y) * (y2 - t.y) <= r * r + 1) see(x2, y2);
    if (t.flash) { var d = StudioMove.DIRS[t.dir]; for (var s = 1; s <= 7; s++) for (var w = -Math.floor(s / 2); w <= Math.floor(s / 2); w++) see(t.x + d[0] * s + d[1] * w, t.y + d[1] * s + d[0] * w); }
  }
  // the road out: walking off the edge asks first (spec 002, 2)
  function edge(nx, ny) {
    var t = S.run.town, Sx = sec(); if (t.inside >= 0) return false;
    var ex = Sx.exits.filter(function (e) { return (nx < 0 || nx >= 60) && ny >= e.y0 && ny <= e.y1; })[0];
    if (!ex) return false;
    var to = town()[ex.to], name = to.name === 'Highway strip' ? 'the highway strip' : 'the houses';
    var bike = t.bike && t.bike.sec === t.sec;
    // the road map opens behind the question (spec 002, 2); either way you come back to the map
    var ch = [{ label: 'Walk (about 3 hours)', run: function () { S.ask = null; go('map'); travel(ex, 180, false); } }];
    if (bike) ch.push({ label: 'Bike (about 1 hour)', run: function () { S.ask = null; go('map'); travel(ex, 60, true); } });
    ch.push({ label: 'Not yet', no: true, run: function () { S.ask = null; go('map'); } });
    go('mapscr', 'road');
    S.ask = { text: 'Walk to ' + name + '? About 3 hours.' + (bike ? ' Bike? About 1 hour.' : ''), sel: ch.length - 1, choices: ch };
    mv.held = [];
    return true;
  }
  function travel(ex, min, bike) {
    var t = S.run.town, from = t.sec, lane = me.y - ex.y0;
    pass(min); if (!S.run) return;
    t.sec = ex.to; t.inside = -1; t.roads.strip = true;
    var back = sec().exits.filter(function (e) { return e.to === from; })[0];
    var x = back.x, y = back.y0 + lane;
    StudioMove.place(me, x, y, back.dir === 'left' ? 'right' : 'left'); t.x = x; t.y = y; t.dir = me.dir;
    if (bike) { t.bike = { sec: t.sec, taken: true, x: x + (back.dir === 'left' ? 1 : -1), y: back.y0 - 1 }; if (!LAT.passOut(sec(), t.bike.x, t.bike.y)) t.bike.y = back.y1 + 1; }
    if (S.run.zeds) { Z.drift(min); Z.turn(0); }
    note('trip'); lookAround(); save();
  }

  // ---- searching (spec 002, 6) ----
  function spotItems(s) { var st = S.run.town.spots[s.id]; return st || null; }
  function searchTime(s) {
    var p = s.place >= 0 ? sec().places[s.place] : null;
    return halve(halve(10, trait('steadyHands')), S.run.surv.job === 'clerk' && p && p.clerk);
  }
  function search(si) {
    var Sx = sec(), s = Sx.spots[si], t = S.run.town;
    if (s.lock >= 0 && !t.locks[Sx.locks[s.lock].id]) { lockMenu(s.lock); return; }
    if (!spotItems(s)) {
      var sr = spend(searchTime(s), 2, { stop: true });
      if (!S.run) return;
      if (!sr.done) { U.toast('You stop searching. Something\'s coming.'); return; }
      t.spots[s.id] = s.items.map(function (it) { return Object.assign({}, it); });
      if (s.place >= 0) mark(s.place);
      save();
      if (!t.spots[s.id].length) { U.toast(s.kind === 'body' ? 'Nothing on them.' : 'Nothing in the ' + s.name.toLowerCase() + '.'); return; }
    } else if (!t.spots[s.id].length) { U.toast(s.kind === 'body' ? 'You already searched them.' : 'The ' + s.name.toLowerCase() + ' is empty.'); return; }
    lootSt = { list: t.spots[s.id], title: s.name.toUpperCase(), sel: 0 };
  }
  function itemLabel(it) { var d = IT[it.id]; return (it.name || d.name) + (it.n > 1 ? ' ×' + it.n : '') + (it.w != null ? ' (' + Math.max(0, Math.round(it.w)) + '%)' : ''); }
  function take(list, idx) {
    var Sx = sec(), it = list[idx];
    var n = give(it);
    if (!n) { U.toast('No room in your bag.'); note('full'); return false; }
    it.n -= n; if (it.n <= 0) list.splice(idx, 1);
    for (var pk in S.run.town.piles) if (!S.run.town.piles[pk].length) delete S.run.town.piles[pk];
    else { U.toast('No room for the rest.'); note('full'); }
    if (it.id === 'carkeys' && n) U.toast('The keys go with the ' + Sx.props[it.car].label + '.');
    save(); return true;
  }
  function lootItems() {
    var list = lootSt.list, out = [];
    list.forEach(function (it, i) { out.push({ lines: [itemLabel(it)], a: function () { take(list, i); if (!list.length) lootSt = null; } }); });
    out.push({ lines: ['Take all'], red: true, a: function () { for (var i = list.length - 1; i >= 0; i--) if (!take(list, i)) break; if (!list.length) lootSt = null; } });
    out.push({ lines: ['Leave'], a: function () { lootSt = null; } });
    return out;
  }

  // ---- locks (spec 002, 7) ----
  var FORCE_TOOLS = ['crowbar', 'fireaxe', 'hammer'];
  function lockMenu(li) {
    var Sx = sec(), L = Sx.locks[li], t = S.run.town, sv = S.run.surv, ch = [];
    note('lock');
    if (L.place >= 0 && L.what === 'door') { t.marks[Sx.places[L.place].id] = t.marks[Sx.places[L.place].id] || 'promising'; }
    var key = bag().items.filter(function (it) { return it.id === 'key' && it.lock === L.id || it.id === 'carkeys' && L.car != null && it.car === L.car; })[0];
    var steady = trait('steadyHands'), fix = sv.skills.fixing, picks = hasItem('lockpicks');
    var tool = FORCE_TOOLS.map(function (id) { return bag().items.filter(function (it) { return it.id === id; })[0]; }).filter(Boolean)[0];
    var done = function (how, min, text, ring) { S.ask = null; t.locks[L.id] = how; if (ring) V.used('fixing'); spend(min, ring || 0); if (!S.run) return; save(); U.toast(text); };
    if (key) ch.push({ label: 'Use the ' + (key.id === 'carkeys' ? 'car keys' : 'key'), run: function () { done('open', 0, 'The key turns.'); } });
    if (picks || fix >= 3) {
      var chance = Math.min(95, 40 + 10 * fix), pm = halve(20, steady);
      ch.push({ label: 'Pick it (' + pm + ' min, ' + chance + '%)', run: function () {
        S.ask = null; V.used('fixing');
        var ok = S.dice.next() * 100 < chance;
        var pr = spend(pm, 0, { stop: true }); if (!S.run) return;
        if (!pr.done) { U.toast('You stop picking. Something\'s coming.'); save(); return; }
        if (ok) { t.locks[L.id] = 'open'; U.toast('Click. It opens.'); } else U.toast("The lock won't give.");
        save();
      } });
    }
    if (tool) {
      var fm = halve(5, steady);
      ch.push({ label: 'Force it with the ' + IT[tool.id].name.split(' ')[0].toLowerCase() + ' (' + fm + ' min, loud)', run: function () {
        tool.w = (tool.w == null ? 100 : tool.w) - 10;
        var broke = tool.w <= 0; if (broke) bag().items.splice(bag().items.indexOf(tool), 1);
        done('broken', fm, broke ? 'It gives, and your ' + IT[tool.id].name.split(' ')[0].toLowerCase() + ' breaks.' : 'It gives with a crack. That was loud.', 6);
      } });
    }
    if (L.what === 'door' || L.what === 'room') ch.push({ label: 'Kick it (10 min, very loud)', run: function () { done('broken', 10, 'The door bursts in. That was very loud.', 8); } });
    ch.push({ label: 'Leave it', no: true, run: function () { S.ask = null; } });
    // the cursor starts on the key if you have it, otherwise on Leave it (play.md, No accidental point of no return)
    S.ask = { text: 'Locked: ' + L.name + '.', sel: key ? 0 : ch.length - 1, choices: ch };
    mv.held = [];
  }

  // ---- A on the map: search, open a lock, take the bike ----
  function act() {
    if (fightA()) return;
    var t = S.run.town, Sx = sec(), p = here(), a = StudioMove.ahead(me), ax = a[0], ay = a[1];
    var body = Z.bodyAt(ax, ay) || Z.bodyAt(me.x, me.y); if (body) { searchBody(body); return; }
    if (openPile(ax, ay)) return;
    if (!actAhead(t, Sx, p, ax, ay)) openPile(me.x, me.y);
  }
  // what's on the tile ahead: a bike, a search spot, a locked door. False when there's nothing there to do.
  function actAhead(t, Sx, p, ax, ay) {
    if (p) {
      var ins = p.inside; if (ax < 0 || ay < 0 || ax >= ins.W || ay >= ins.H) return false;
      var k = ay * ins.W + ax;
      if (bikeAt(p, ax, ay)) {
        if (t.bike) { U.toast('Your bike. Ride it from the edge of town.'); return true; }
        ask('Take the bike? You ride it between sections, and it waits where you leave it.', function () { t.bike = { sec: t.sec, place: p.id, taken: true }; U.toast('The bike is yours. Ride it from the edge of town.'); save(); }, 'Take it');
        return true;
      }
      if (hideAct(p, ins, ax, ay)) return true;
      if (ins.spotAt[k]) { search(ins.spotAt[k] - 1); return true; }
      if (ins.doorAt[k]) { var L = ins.doors[ins.doorAt[k] - 1].lock; if (L >= 0 && !t.locks[Sx.locks[L].id]) { lockMenu(L); return true; } }
      return false;
    }
    if (ax < 0 || ay < 0 || ax >= 60 || ay >= 60) return false;
    var k2 = ay * 60 + ax;
    if (Sx.spotAt[k2]) { search(Sx.spotAt[k2] - 1); return true; }
    if (Sx.doorAt[k2]) { var pl = Sx.places[Sx.doorAt[k2] - 1]; if (pl.lock >= 0 && !t.locks[Sx.locks[pl.lock].id]) { lockMenu(pl.lock); return true; } }
    return false;
  }

  // ---- A in a building: a bed's mattress to take; in your hideout, a build to use, fix or strip, or the Build list
  // for the door, window or floor you face (spec 004, 2 and mockup 11) ----
  function mattressKey(p, fi) { return S.run.town.sec + ':' + p.id + ':' + fi; }
  function hideAct(p, ins, ax, ay) {
    var t = S.run.town;
    if (HI.inHide()) {
      var sp = HI.spot();
      if (sp && sp.build) { buildMenu(sp.build); return true; }
      if (sp && sp.op) {
        var bs = HI.buildsAt(t.sec, t.inside, sp.op.id);
        if (bs.length) { opMenu(sp, bs); return true; }
        HD.openBuild(sp); return true;
      }
    }
    // a bed: take the mattress (homes and the motel)
    var fi = -1; ins.furn.forEach(function (f, i) { if (f.k === 'bed' && ax >= f.x && ax < f.x + (f.w || 1) && ay >= f.y && ay < f.y + (f.h || 1)) fi = i; });
    if (fi >= 0) {
      var mk = mattressKey(p, fi), mt = t.mattress = t.mattress || {};
      if (mt[mk]) { U.toast('Just the frame. The mattress is gone.'); return true; }
      ask('Take the mattress? It\'s big: 2 slots, or you drag it.', function () { if (give({ id: 'mattress', n: 1 })) { mt[mk] = 1; insideCache = {}; save(); } }, 'Take it');
      return true;
    }
    if (HI.inHide()) { var sp2 = HI.spot(); if (sp2 && sp2.x != null) { HD.openBuild(sp2); return true; } }
    return false;
  }
  // A at a floor build: open the crate, sleep in the bed, cook at the stove; or strip it
  function buildMenu(b) {
    var d = LAHO.BY[b.k], ch = [];
    if (b.k === 'crate') { HD.openCrate(b); return; }
    if (b.k === 'bed') ch.push({ label: 'Sleep', run: function () { S.ask = null; HD.openSleep(); } });
    if (b.k === 'stove') {
      var cans = bag().items.filter(function (it) { return IT[it.id].can; });
      cans.slice(0, 3).forEach(function (it) { ch.push({ label: 'Cook the ' + IT[it.id].short.toLowerCase() + ' (15 min)', run: function () { S.ask = null; HI.cook(it); } }); });
      if (!cans.length) ch.push({ label: 'Nothing to cook', run: function () { S.ask = null; } });
    }
    ch.push({ label: 'Take it apart (15 min)', run: function () { S.ask = null; HI.strip(b); } });
    ch.push({ label: 'Leave it', no: true, run: function () { S.ask = null; } });
    S.ask = { text: d.name + '. ' + d.text.replace('{w}', 'way in'), sel: 0, choices: ch }; mv.held = [];
  }
  // A at a door or window with builds on it: fix the board, reset the spikes, build more, strip one
  function opMenu(sp, bs) {
    var ch = [], b = bs.filter(function (q) { return q.k === 'board' || q.k === 'block'; })[0], spk = bs.filter(function (q) { return q.k === 'spikes' && q.used; })[0];
    if (b && HI.fixable(b)) ch.push({ label: 'Fix the board (10 min, 1 nail, +15)', run: function () { S.ask = null; HI.fix(b); } });
    if (spk) ch.push({ label: 'Reset the spikes (10 min)', run: function () { S.ask = null; HI.resetSpikes(spk); } });
    if (HI.options(sp).length) ch.push({ label: 'Build here', run: function () { S.ask = null; HD.openBuild(sp); } });
    bs.forEach(function (q) { ch.push({ label: 'Take down the ' + LAHO.BY[q.k].name.toLowerCase(), run: function () { S.ask = null; HI.strip(q); } }); });
    ch.push({ label: 'Leave it', no: true, run: function () { S.ask = null; } });
    var desc = bs.map(function (q) { return LAHO.BY[q.k].name + (q.hp != null ? ' ' + Math.round(q.hp) : ''); }).join(', ');
    S.ask = { text: sp.op.name + ': ' + desc + '.', sel: 0, choices: ch }; mv.held = [];
  }

  // ---- ambient life: a stray dog, crows on the poles, litter on the wind (art-style.md, Maps are alive) ----
  var life = { sec: null, dog: null, crows: [], bits: [] };
  function lifeFor(Sx) {
    if (life.sec === Sx.id) return life;
    var r = StudioSeed.stream(StudioSeed.hash(S.run.seed + ':life:' + Sx.id));
    var bins = Sx.props.filter(function (p) { return p.k === 'bins' || p.k === 'mailbox'; }), b = bins[r.int(Math.max(1, bins.length))] || { x: 30, y: 30 };
    var at = StudioMove.nearestOpen(b.x + 1, b.y, 60, 60, function (x, y) { return LAT.passOut(Sx, x, y) && !Sx.doorAt[y * 60 + x]; }) || [30, 30];
    life = { sec: Sx.id, dog: { x: at[0], y: at[1], hx: at[0], hy: at[1], px: at[0] * T, py: at[1] * T, flip: 0, f: 0, t: 0 }, crows: [], bits: [] };
    Sx.props.forEach(function (p, i) { if ((p.k === 'pole' || p.k === 'upole' || p.k === 'flag') && r.int(2)) life.crows.push({ x: p.x * T + 4 + r.int(8), y: p.y * T - (p.k === 'upole' ? 53 : p.k === 'flag' ? 45 : 47), f: r.int(4), fly: 0, home: null }); });
    Sx.buildings.forEach(function (bd) { if (r.int(3) === 0) life.crows.push({ x: bd.x * T + 8 + r.int(bd.w * T - 16), y: bd.y * T + 2, f: r.int(4), fly: 0 }); });
    life.crows.forEach(function (c) { c.home = [c.x, c.y]; });
    return life;
  }
  function lifeTick() {
    var t = S.run.town, Sx = sec(); if (t.inside >= 0) return;
    var L = lifeFor(Sx), d = L.dog;
    d.f++;
    if (d.mv) { d.mv.t++; var k = d.mv.t / 24; d.px = Math.round((d.mv.fx + (d.mv.tx - d.mv.fx) * k) * T); d.py = Math.round((d.mv.fy + (d.mv.ty - d.mv.fy) * k) * T); if (d.mv.t >= 24) { d.x = d.mv.tx; d.y = d.mv.ty; d.mv = null; } }
    else if (++d.t > 70) {
      d.t = 0; var dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]], dd = dirs[(d.f >> 3) % 4], nx = d.x + dd[0], ny = d.y + dd[1];
      var near = Math.abs(nx - d.hx) + Math.abs(ny - d.hy) <= 4, clear = !(nx === me.x && ny === me.y);
      if (near && clear && LAT.passOut(Sx, nx, ny) && !Sx.doorAt[ny * 60 + nx]) { d.mv = { fx: d.x, fy: d.y, tx: nx, ty: ny, t: 0 }; if (dd[0]) d.flip = dd[0] > 0 ? 1 : 0; }
    }
    L.crows.forEach(function (c) {
      c.f = (c.f + (Math.random() < 0.02 ? 1 : 0)) % 8;
      var dx = c.x - me.px, dy = c.y - me.py;
      if (!c.fly && dx * dx + dy * dy < 40 * 40) c.fly = 1;
      if (c.fly) { c.fly++; c.x += 1.2; c.y -= 0.9; if (c.fly > 260) { c.fly = 0; c.x = c.home[0]; c.y = c.home[1]; } }
    });
    if (darkness() < 0.5 && L.bits.length < 4 && Math.random() < 0.01) L.bits.push({ x: -4, y: TOP + Math.random() * (U.H - TOP), v: 0.3 + Math.random() * 0.4, c: ['#e8e4d8', '#d8c08a', '#c8503a'][Math.floor(Math.random() * 3)], ph: Math.random() * 6 });
    L.bits = L.bits.filter(function (b) { b.x += b.v; b.ph += 0.05; return b.x < U.W + 6; });
  }

  // ---- the map screen ----
  function camFor(mw, mh) {
    // with the fight box up, you stay in the middle of the map above it (mockup 10)
    var W = U.W, H = U.H, hb = S.scr === 'map' && S.run && !lootSt && !mapMenu ? HD.bottom() : 0;
    var box = hb || (S.scr === 'map' && S.run && S.run.zeds && !lootSt && !mapMenu && FD.subject() ? 65 : 0), vh = H - TOP - box, cx, cy;
    cx = mw <= W ? (mw - W) / 2 : Math.max(0, Math.min(mw - W, me.px + 8 - W / 2));
    if (mh <= vh) cy = (mh - vh) / 2 - TOP;
    else cy = Math.max(-TOP + 8, Math.min(mh - H, me.py + 8 - TOP - vh / 2));
    return [Math.round(cx), Math.round(cy)];
  }
  var flick = { on: 1, vac: 1 };
  screens.map = {
    enter: function () {
      if (!S.dice) S.dice = StudioSeed.load(S.run.dice);
      if (!S.run.town) newTown();
      var t = S.run.town, Sx = sec(), p = here();
      var open = function (x, y) { return openAt(x, y) && (p || !Sx.doorAt[y * 60 + x]); };
      var W0 = p ? p.inside.W : 60, H0 = p ? p.inside.H : 60;
      var at = open(t.x, t.y) ? [t.x, t.y] : StudioMove.nearestOpen(t.x, t.y, W0, H0, open) || [t.x, t.y];
      StudioMove.place(me, at[0], at[1], t.dir || 'down'); t.x = me.x; t.y = me.y;
      // an upgraded part B save: survival state, and a fresh set of zombies from the seed, away from you (spec 003, Wiring)
      if (!S.run.surv.fx) V.fresh(S.run.surv);
      if (!S.run.zeds) { if (window.LA_PEACE) S.run.zeds = Object.assign(Z.fresh(), { peace: 1 }); Z.ensure({ sec: t.sec, in: t.inside, x: t.x, y: t.y }); }
      mv.held = []; mapMenu = null; lootSt = null; stepMode = 'walk';
      if (!t.woke) { mapNote = ["Weeks since it started.", "It's quiet out there."]; }
      lookAround(); save();
    },
    tick: function () {
      if (!S.run) return;
      lifeTick();
      if (mapMenu || mapNote || S.ask || lootSt || HD.showing()) return;
      StudioMove.update(me, StudioMove.last(mv.held), {
        passable: function (x, y) {
          var p = here(), W0 = p ? p.inside.W : 60, H0 = p ? p.inside.H : 60;
          if (x < 0 || y < 0 || x >= W0 || y >= H0) { edge(x, y); return false; }
          var ok = openAt(x, y);
          if (!ok && lockedAt(x, y) && performance.now() - bumpT > 1500) { bumpT = performance.now(); U.toast('Locked. Press A to look closer.'); }
          if (!ok) { runBump(); return false; }
          return stepOK(x, y);
        },
        busy: function () { return false; },
        arrive: arrive
      });
      if (S.run && !me.mv) S.run.town.dir = me.dir;
    },
    draw: function (now) {
      var W = U.W, H = U.H, sv = S.run.surv, t = S.run.town, Sx = sec(), p = here(), k = darkness();
      var fl = Math.floor(now / 90); flick.on = !(fl % 47 === 3 || fl % 47 === 5 || fl % 61 === 20); flick.vac = (fl % 23) > 2 && (fl % 37) !== 9;
      R(g, '#0c0e10', 0, 0, W, H);
      var ox, oy, cam, mw, mh;
      if (p) {
        // the inside, drawn once per light (day, dusk, night) and per bed stripped of its mattress (spec 004; mockup 11)
        var phase = k < 0.05 ? 'day' : k < 0.6 ? 'dusk' : 'night', mt = t.mattress || {}, bare = '';
        p.inside.furn.forEach(function (f, i) { if (f.k === 'bed') { f.bare = !!mt[t.sec + ':' + p.id + ':' + i]; bare += f.bare ? 1 : 0; } });
        var key = Sx.id + p.id + phase + bare; if (!insideCache[key]) insideCache[key] = LA.interior(Sx, p, phase);
        mw = p.inside.W * T; mh = p.inside.H * T; cam = camFor(mw, mh); ox = -cam[0]; oy = -cam[1];
        g.drawImage(insideCache[key], ox, oy);
        HD.yard(ox, oy, p, now);
        HD.walls(ox, oy, p, now);
        var ilist = [];
        drawPiles(ox, oy, ilist);
        if (p.bike && bikeAt(p, p.bike.x, p.bike.y)) ilist.push({ y: p.bike.y * T + T, f: function () { drawBike(ox + p.bike.x * T, oy + p.bike.y * T); } });
        HD.sprites(ilist, ox, oy, now);
        FD.sprites(ilist, ox, oy, now);
        ilist.push({ y: me.py + T + 0.5, f: function () { drawMe(ox, oy); } });
        ilist.sort(function (a, b2) { return a.y - b2.y; }).forEach(function (e) { e.f(); });
      } else {
        if (!groundCache[Sx.id]) groundCache[Sx.id] = LA.townGround(Sx);
        mw = 60 * T; mh = 60 * T; cam = camFor(mw, mh); ox = -cam[0]; oy = -cam[1];
        g.drawImage(groundCache[Sx.id], ox, oy);
        drawOutside(Sx, ox, oy, now, k);
      }
      // night (spec 002, 5): dark but readable, with pools of light at the neon, your own few tiles and the flashlight
      var atk = S.run.hide && S.run.hide.attack, lit = atk && atk.power > 0 && p && HI.inHide();
      if (k > 0 && !lit) {
        var cxp = ox + me.px + 8, cyp = oy + me.py + 4, pools = [[cxp, cyp, ((t.torch ? Math.max(6, vision()) : vision()) + 0.5) * T]], cones = [];
        if (t.flash) { var ang = { right: 0, down: Math.PI / 2, left: Math.PI, up: -Math.PI / 2 }[me.dir]; cones.push([cxp, cyp, ang, 7.5 * T, 0.42]); }
        if (p) pools = pools.concat(HD.pools(ox, oy));
        if (!p) Sx.props.forEach(function (q) { if (q.k === 'sign') pools.push([ox + q.x * T + 8, oy + q.y * T - 50, 34]); });
        if (!p) Sx.neon.forEach(function (n, i) { if (i && Math.abs(Sx.neon[i - 1].y - n.y) < 40 && Math.abs(Sx.neon[i - 1].x - n.x) < 60) return; pools.push([ox + n.x + 20, oy + n.y + 6, 30]); });
        StudioLight.night(g, { dark: '#0c101a', alpha: (p ? 0.74 : 0.84) * k, warm: '#8a7a5a', beam: '#ffecbe', pools: pools, cones: cones });
        if (!p) {
          LA.townNeon(g, Sx, ox, oy, k > 0.5, now);
          var behind = false;
          Sx.props.forEach(function (q) { if (q.k === 'sign') { var sx = ox + q.x * T, sy = oy + q.y * T + T; if (sx > -60 && sx < W + 60 && sy > 0 && sy < H + 70) { LA.townProp(g, Sx, q, sx, sy, now, { night: k > 0.5, flick: q.text === 'MOTEL' ? flick.on : 1, flickVac: flick.vac }); if (q.y <= me.y && Math.abs(q.x - me.x) < 4) behind = true; } } });
          // a lit sign is drawn again over the dark; you stay in front of it when you stand in front of it
          if (behind) drawMe(ox, oy);
        }
      }
      if (!(atk && HI.inHide())) drawGlows(Sx, p, ox, oy, now, k);
      // the fight marks, over the dark at night (spec 003; mockup 10-fights)
      FD.over(ox, oy, now);
      if (p) HD.over(ox, oy, now);
      // Nearsighted by day: past 6 tiles the world is shapes (spec 002, 5)
      if (trait('nearsighted') && k < 0.5 && !p) blurFar(ox + me.px + 8, oy + me.py + 8, 6 * T);
      if (!p) lifeFor(Sx).bits.forEach(function (b) { R(g, b.c, b.x, b.y + Math.sin(b.ph) * 3, 2, 1); });
      // the top bar card (mockup 04): face, the four bars, day, clock and season; the place on a tab under it
      var n = sv.needs;
      var hh2 = LA.hud(g, W, { portrait: portraitOf(sv, moodOf(n)), food: n.hunger, hp: n.health, rest: n.sleep, san: n.san, day: S.run.clock.day, clock: clockText(S.run.clock.min), season: S.run.season.toUpperCase(), seasonCol: { Spring: '#8aa850', Summer: '#c8a050', Fall: '#c87a3a', Winter: '#a8c4d0' }[S.run.season] });
      // in your hideout the tab carries the home mark; in an attack, the turn, how many are left and your weapon (mockup 12)
      var tw = HD.tabs(hh2 + 1) - 5;
      if (tw < 0) { g.font = F12; var tab = (p ? p.name : Sx.name).toUpperCase(); tw = g.measureText(tab).width + 8; R(g, '#14181a', 3, hh2 + 1, tw, 11); R(g, '#4e5854', 3, hh2 + 11, tw, 1); U.text(tab, 7, hh2 + 1, F12, P.dim); }
      var tx2 = tw + 5;
      if ((t.flash || t.torch) && tw + 50 < W) { R(g, '#14181a', tw + 5, hh2 + 1, 40, 11); U.text(t.torch ? 'TORCH LIT' : 'LIGHT ON', tw + 9, hh2 + 1, F12, P.warm); tx2 += 42; }
      if (!(atk && HI.inHide())) FD.tabs(hh2 + 1, tx2);
      // tap the map to walk; tap one of the dead to pick it as your target
      U.hit(0, 0, W, H, function (x, y) { var z = Z.at(Math.floor((x - ox) / T), Math.floor((y - oy + 6) / T)); if (z && Z.visible(z)) { Z.pick = z.id; return; } tapWalk(x - ox, y - oy); });
      // a card at the bottom keeps the short notes above it (mockups 11 and 12)
      if (!lootSt && !mapNote && !mapMenu && !S.ask && HD.draw()) { FD.grit(hh2, H - HD.bottom()); U.toastLift = HD.bottom(); }
      else if (!lootSt && !mapNote && !mapMenu && !S.ask) { var bt = FD.box(); FD.grit(hh2, bt); } else FD.grit(hh2, H);
      if (lootSt) drawLoot();
      if (mapNote) { U.narrate(mapNote); U.hit(0, 0, W, H, function () { closeNote(); }); }
      if (mapMenu) drawMapMenu();
    },
    press: function (k) {
      if (mapNote) { if (k === 'a' || k === 'b' || k === 'start') closeNote(); return; }
      if (lootSt) { if (k === 'b') lootSt = null; else U.listPress(k, lootItems(), lootSt); return; }
      if (mapMenu) { mapMenuPress(k); return; }
      if (HD.press(k)) return;
      if (k === 'start' && S.run.hide && S.run.hide.attack && HI.inHide()) { U.toast('No time. They\'re at the boards.'); return; }
      if (k === 'start') { mapMenu = 'menu'; menuSt.sel = 0; mv.held = []; return; }
      if (k === 'select') { U.toast("No one's with you."); return; }
      if (k === 'a' && !me.mv) { act(); return; }
      if (k === 'b') { bPress(); return; }
      // L opens the bag and R the map; both stop the clock (spec 002, 8 and 12)
      if (k === 'l') { mv.held = []; go('bag', 'bag'); return; }
      if (k === 'r') { mv.held = []; packSeen(); go('mapscr', 'section'); return; }
    },
    hold: function (dir, on) { if (mapMenu || mapNote || lootSt || S.ask || HD.showing()) { mv.held = []; return; } mv.held = StudioMove.hold(mv.held, dir, on); }
  };
  function drawMe(ox, oy) {
    var sv = S.run.surv, step = StudioMove.walkFrame(me), sp = spriteOf(sv, me.dir, step), sx = ox + me.px - 1, sy = oy + me.py - 14;
    LA.shadow(g, sx + 9, sy + 28, 6, 0.38); g.drawImage(sp, sx, sy);
  }
  function drawBike(x, y) {
    LA.shadow(g, x + 9, y + 15, 7, 0.3); g.strokeStyle = '#3a4a5a'; g.lineWidth = 1; g.beginPath(); g.arc(x + 4, y + 11, 3.5, 0, 7); g.arc(x + 13, y + 11, 3.5, 0, 7); g.stroke();
    R(g, '#c8503a', x + 4, y + 8, 9, 1); R(g, '#c8503a', x + 8, y + 5, 1, 4); R(g, '#1a1a1a', x + 6, y + 4, 4, 1); R(g, '#9aa0a0', x + 12, y + 5, 1, 4);
  }
  // props, the dog and you, back to front, then the crows and the gas station canopy on top
  function drawOutside(Sx, ox, oy, now, k) {
    var W = U.W, H = U.H, list = [], t = S.run.town, L = lifeFor(Sx), canopy = null;
    Sx.props.forEach(function (q) {
      if (q.k === 'canopy') { canopy = q; return; }
      if (LA.townFlat[q.k]) return;
      var sx = ox + q.x * T, sy = oy + q.y * T + T;
      if (sx < -110 || sx > W + 40 || sy < -10 || sy > H + 70) return;
      list.push({ y: q.y * T + T, f: function () { LA.townProp(g, Sx, q, sx, sy, now, { night: k > 0.5, season: S.run.season, flick: q.text === 'MOTEL' ? flick.on : 1, flickVac: flick.vac }); } });
    });
    var b = t.bike; if (b && b.x != null && b.sec === t.sec) list.push({ y: b.y * T + T, f: function () { drawBike(ox + b.x * T, oy + b.y * T); } });
    drawPiles(ox, oy, list);
    var d = L.dog; list.push({ y: d.py + T, f: function () { LA.dog(g, ox + d.px + 1, oy + d.py + 14, d.flip, d.mv ? Math.floor(d.f / 4) : (d.f >> 4) % 6 < 3 ? 0 : 4); } });
    FD.sprites(list, ox, oy, now);
    list.push({ y: me.py + T + 0.5, f: function () { drawMe(ox, oy); } });
    list.sort(function (a, b2) { return a.y - b2.y; }).forEach(function (e) { e.f(); });
    if (canopy) {
      var cx0 = ox + canopy.x * T, cy0 = oy + canopy.y * T, under = me.x >= canopy.x && me.x < canopy.x + canopy.w && me.y >= canopy.y && me.y < canopy.y + canopy.h;
      LA.townCanopy(g, canopy, cx0, cy0, under ? 0.45 : 1, k > 0.5);
      if (k > 0.5) Sx.neonCanopy = { x: cx0, y: cy0 };
    }
    L.crows.forEach(function (c) { LA.crow(g, ox + c.x, oy + c.y, c.fly ? Math.floor(c.fly / 6) : c.f, !!c.fly); });
  }
  // piles of dropped things: the top item's icon on the tile, on its shadow. list: draw back to front with the props
  function drawPiles(ox, oy, list) {
    var t = S.run.town, pre = t.sec + ':' + t.inside + ':';
    for (var key in t.piles) {
      if (key.indexOf(pre) !== 0 || !t.piles[key].length) continue;
      var xy = key.slice(pre.length).split(':'), x = +xy[0], y = +xy[1], top = t.piles[key][t.piles[key].length - 1];
      (function (x, y, id) {
        var f = function () { var sx = ox + x * T - 2, sy = oy + y * T - 5; LA.shadow(g, sx + 10, sy + 18, 7, 0.3); LAIC.draw(g, id, sx, sy); };
        if (list) list.push({ y: y * T + T - 1, f: f }); else f();
      })(x, y, top.id);
    }
  }
  // usable things glow cyan (bible, Art): unsearched spots, doors to places not yet looted, a locked lock, piles
  function drawGlows(Sx, p, ox, oy, now, k) {
    var t = S.run.town, a = (k > 0.5 ? 0.85 : 0.55) + 0.25 * Math.sin(now / 300), seeR = k > 0.5 ? (vision() + 3) * T : 1e9;
    var near = function (x, y) { var dx = x - me.px, dy = y - me.py; return dx * dx + dy * dy <= seeR * seeR; };
    g.strokeStyle = 'rgba(63,240,232,' + a.toFixed(2) + ')'; g.lineWidth = 1;
    var box2 = function (x, y, w, h) { g.strokeRect(Math.round(x) + 0.5, Math.round(y) + 0.5, w - 1, h - 1); };
    var pre = t.sec + ':' + t.inside + ':';
    for (var pk in t.piles) if (pk.indexOf(pre) === 0 && t.piles[pk].length) { var xy = pk.slice(pre.length).split(':'); if (near(+xy[0] * T, +xy[1] * T)) box2(ox + xy[0] * T, oy + xy[1] * T, T, T); }
    if (p) {
      p.spots.forEach(function (si) { var s = Sx.spots[si]; if (t.spots[s.id] && !t.spots[s.id].length) return; if (t.spots[s.id] && t.spots[s.id].length) return; box2(ox + s.x * T, oy + s.y * T - (s.y < 2 ? 0 : 2), s.w * T, s.h * T + 2); });
      p.inside.doors.forEach(function (d) { if (d.lock >= 0 && !t.locks[Sx.locks[d.lock].id]) box2(ox + d.x * T + 1, oy + d.y * T, 14, T); });
      if (p.bike && !t.bike) box2(ox + p.bike.x * T, oy + p.bike.y * T + 2, T, 14);
      return;
    }
    var vx0 = -ox - 60, vx1 = -ox + U.W + 60, vy0 = -oy - 60, vy1 = -oy + U.H + 60;
    Sx.props.forEach(function (q) {
      if (q.k !== 'car' && q.k !== 'body') return;
      var X = q.x * T, Y = q.y * T; if (X < vx0 || X > vx1 || Y < vy0 || Y > vy1 || !near(X, Y)) return;
      var spots = q.k === 'car' ? q.spots : [q.s];
      if (!spots.some(function (si) { return !t.spots[Sx.spots[si].id]; })) return;
      if (q.k === 'car') box2(ox + X - 1, oy + Y - 10, 50, 26); else box2(ox + X - 3, oy + Y + 3, 22, 12);
    });
    Sx.places.forEach(function (q) {
      var X = q.door.x * T, Y = q.door.y * T; if (X < vx0 || X > vx1 || Y < vy0 || Y > vy1 || !near(X, Y)) return;
      if (t.marks[q.id] === 'looted') return;
      box2(ox + X + 2, oy + Y - 2, 12, 18);
    });
  }
  var blurC = null;
  function blurFar(cx, cy, r) {
    var W = U.W, H = U.H; if (!blurC) blurC = document.createElement('canvas');
    blurC.width = Math.ceil(W / 3); blurC.height = Math.ceil(H / 3); var bg = blurC.getContext('2d'); bg.imageSmoothingEnabled = false;
    bg.drawImage(cv, 0, 0, blurC.width, blurC.height);
    g.save(); g.beginPath(); g.rect(0, 0, W, H); g.arc(cx, cy, r, 0, Math.PI * 2, true); g.clip('evenodd');
    g.imageSmoothingEnabled = false; g.drawImage(blurC, 0, 0, W, H); g.restore();
  }
  function closeNote() { mapNote = null; S.run.town.woke = true; note('wake'); save(); }
  // a tap on the map walks one step toward it
  function tapWalk(x, y) {
    var tx = Math.floor(x / T), ty = Math.floor(y / T), dx = tx - me.x, dy = ty - me.y;
    if (!dx && !dy) return;
    if (Math.abs(dx) + Math.abs(dy) === 1) { var dir0 = dx > 0 ? 'right' : dx < 0 ? 'left' : dy > 0 ? 'down' : 'up'; if (me.dir === dir0 && !openAt(tx, ty)) { act(); return; } }
    var dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    mv.held = [dir]; setTimeout(function () { mv.held = []; }, 120);
  }
  // what you found: take one, take all, or leave (spec 002, 6), on the cardboard surface
  function drawLoot() {
    var items = lootItems(), h = Math.min(U.H - 90, items.length * 23 + 12), w = U.W - 16;
    R(g, 'rgba(8,10,12,.5)', 0, 0, U.W, U.H);
    U.hit(0, 0, U.W, U.H, function () { lootSt = null; });
    var y = Math.max(TOP + 4, U.H - h - 32);
    R(g, P.card, 8, y - 14, w, 14); U.text(lootSt.title, 13, y - 11, F8, P.warm);
    var room = cap() - used(); U.text(room + ' slot' + (room === 1 ? '' : 's') + ' free', 8 + w - 4 - U.width(room + ' slots free', F12), y - 14, F12, P.dim);
    U.list({ x: 8, y: y, w: w, h: h }, items, lootSt);
    U.help('A take   B leave');
  }
  // the Start menu (spec 002, Wiring): Party, Notebook, Wait, Save code, Quit to title.
  // The flashlight is turned on and off in the Bag (spec 002, 5).
  function menuItems() {
    if (mapMenu === 'code') return [
      { lines: ['Export'], a: function () { save(); typeIn({ title: 'EXPORT', text: 'Copy this code and keep it somewhere safe. Import it to get this world back.', area: true, readonly: true, copy: true, value: exportCode() }); } },
      { lines: ['Import'], a: importSave }
    ];
    if (mapMenu === 'wait') return [
      { lines: ['Hours'], value: waitSt.h, lr: function (d) { waitSt.h = Math.max(1, Math.min(10, waitSt.h + d)); } },
      { lines: ['Wait ' + waitSt.h + ' hour' + (waitSt.h === 1 ? '' : 's')], red: true, a: function () { mapMenu = null; waitHours(waitSt.h); } }
    ];
    var out = [
      { lines: ['Party'], a: function () { mapMenu = null; go('party'); } },
      { lines: ['Notebook'], a: function () { mapMenu = null; go('notebook', 'notes'); } },
      { lines: ['Wait'], a: function () { mapMenu = 'wait'; waitSt.sel = 0; } },
      { lines: ['Sleep'], a: function () { mapMenu = null; HD.openSleep(); } }
    ];
    // Claim this place, only when you can (spec 004, Wiring); Build in your hideout (mockup 11)
    var cl = HI.canClaim();
    if (cl && cl.ok) out.push({ lines: ['Claim this place'], a: function () {
      mapMenu = null;
      if (S.run.hide) ask('Leave your old hideout? Its builds stay there.', function () { HI.claim(); }, 'Move here'); else HI.claim();
    } });
    if (HI.inHide()) out.push({ lines: ['Build'], a: function () { mapMenu = null; var sp = HI.spot(); if (!sp || sp.build) U.toast('Face a door, a window or an open floor.'); else HD.openBuild(sp); } });
    if (S.run.surv.fx.drag) out.push({ lines: ['Drop the mattress'], a: function () { mapMenu = null; S.run.surv.fx.drag = 0; dropItem({ id: 'mattress', n: 1 }); save(); } });
    out.push({ lines: ['Save code'], a: function () { mapMenu = 'code'; codeSt.sel = 0; } });
    out.push({ lines: ['Quit to title'], a: function () { save(); mapMenu = null; go('title'); } });
    return out;
  }
  // Wait (Start → Wait) stops at once if one of them comes into sight or a noise wakes you (spec 003, Wiring)
  function waitHours(h) {
    var left = h * 60, stopped = false;
    while (left > 0 && S.run) {
      var r = spend(Math.min(10, left), 0, { rest: 'wait', stop: true, fast: !Z.nearAny(20) }); left -= Math.min(10, left);
      if (r.dead) return;
      if (!r.done || Z.near(8).some(function (z) { return !Z.unaware(z); })) { stopped = true; break; }
    }
    if (!S.run) return;
    lookAround(); save();
    U.toast(stopped ? 'You stop waiting. Something\'s out there. It\'s ' + clockText(S.run.clock.min) + '.' : 'You wait. It\'s ' + clockText(S.run.clock.min) + '.', 2600);
  }
  function toggleLight() {
    var t = S.run.town, fl = bag().items.filter(function (it) { return it.id === 'flashlight'; })[0];
    if (!fl) return;
    if (t.flash) { t.flash = false; save(); return; }
    if (!(fl.charge > 0)) { if (takeOne('batteriesD')) fl.charge = 480; else { U.toast('No batteries.'); return; } }
    setLight('torch', false);
    t.flash = true; lookAround(); save();
  }
  // one light at a time: lighting one puts the other out
  function setLight(which, on) {
    var t = S.run.town;
    if (which === 'torch') { t.torch = on; if (on) t.flash = false; else bag().items.forEach(function (it) { delete it.lit; }); }
    else { t.flash = on; if (on) { t.torch = false; bag().items.forEach(function (it) { delete it.lit; }); } }
    lookAround();
  }
  function drawMapMenu() {
    var items = menuItems(), st = mapMenu === 'code' ? codeSt : mapMenu === 'wait' ? waitSt : menuSt, h = items.length * 23 + 10, w = mapMenu === 'wait' ? 140 : 124;
    R(g, 'rgba(8,10,12,.45)', 0, 0, U.W, U.H);
    U.hit(0, 0, U.W, U.H, function () { mapMenuPress('b'); });
    if (mapMenu !== 'menu') U.text(mapMenu === 'code' ? 'SAVE CODE' : 'WAIT', U.W - w - 6, 52, F8, P.warm);
    U.list({ x: U.W - w - 6, y: 62, w: w, h: h }, items, st);
  }
  function mapMenuPress(k) {
    var st = mapMenu === 'code' ? codeSt : mapMenu === 'wait' ? waitSt : menuSt;
    if (k === 'b' || k === 'start') { mapMenu = mapMenu === 'menu' ? null : 'menu'; return; }
    U.listPress(k, menuItems(), st);
  }

  // ================= THE BAG (L) and its Recipes page (src/bag.js; spec 002, 8 to 10) =================
  var C = {
    run: function () { return S.run; }, bag: bag, count: count, has: hasItem, give: give, used: used, cap: cap, slow: slow,
    pass: function (m, ring) { spend(m, ring || 0); }, save: function () { if (S.run) save(); },
    used0: function (sk) { V.used(sk); }, useText: function (it) { return V.useText(it); }, useItem: function (it) { return useItem(it); },
    ate: function (it) { V.ate(it); }, shots: function (id) { return LAF.GUNS[id] ? LAF.GUNS[id][3] : 0; },
    reload: function (it) { it.hand = 1; bag().items.forEach(function (o) { if (o !== it) delete o.hand; }); var r = Z.reload(); if (!r) { U.toast('No rounds for it.'); return false; } U.toast(r.text); if (!r.free) spend(1, 0); if (S.run) save(); return true; },
    setDown: function (it) { return setDownBoombox(it); }, halve: halve, trait: trait, clockText: clockText, go: go,
    takeItem: function (it) { var b = bag(), i = b.items.indexOf(it); if (i >= 0 && --it.n <= 0) b.items.splice(i, 1); },
    dropItem: function (it) { dropItem(it); },
    choose: function (text, choices, sel) { S.ask = { text: text, sel: sel || 0, choices: choices }; },
    closeAsk: function () { S.ask = null; },
    carLabel: function (it) { return (it.name || 'Car keys: car').replace(/^Car keys: /, ''); },
    lights: function () { var t = S.run.town; return { flash: t.flash, torch: t.torch, set: setLight, toggleFlash: toggleLight }; }
  };
  var BAG = LAS.bag(C);
  screens.bag = BAG.screen;
  // the Notebook (Start → Notebook): Notes and the same Recipes page (src/notebook.js; spec 002, 11)
  var BOOK = LAS.notebook(C);
  screens.notebook = BOOK.screen;
  // the Map screen (R): This section and the Road map (src/mapscreen.js; spec 002, 2 and 12)
  C.sec = sec; C.here = here; C.town = town; C.seenTile = seenTile;
  // the hideout's parts of the Bag and the Map screen (spec 004, 1 and 3)
  C.cookHow = function () { return HI.cookHow(); }; C.cook = function (it) { var ok = HI.cook(it); if (S.run && ok) go('map'); return ok; };
  C.home = function () { var h = S.run && S.run.hide; return h ? { sec: h.sec, pi: h.pi } : null; };
  C.seenCount = function (id) { var b = bits(id), n = 0; for (var i = 0; i < b.length; i++) n += b[i]; return n; };
  var MAPS = LAS.mapScreen(C);
  screens.mapscr = MAPS.screen;

  // ================= THE PARTY CARD (spec 001, 6; ui.md, Party menu, one fixed lead) =================
  var plist = StudioParty.list({
    count: function () { return 1; }, lead: function () { return 0; }, cycle: function () {},
    actions: function () { return []; }, close: function () { go('map'); }, pulse: function () { return S.run.surv.needs.health < 25; },
    headerH: 16, cardH: 84, detailMin: 60,
    paint: {
      header: function (c, r) { U.text('PARTY', r.x + 2, r.y + 4, F8, P.warm); U.text('A details   B back', r.x + r.w - U.width('A details   B back', F12), r.y + 2, F12, P.dim); },
      card: function (c, i, r, st) {
        var sv = S.run.surv, n = sv.needs, j = D.job(sv.job);
        LA.cardboard(c, r.x, r.y, r.w, r.h);
        if (st.on) { c.strokeStyle = P.cyan; c.lineWidth = 2; c.strokeRect(r.x - 1, r.y - 1, r.w + 2, r.h + 2); }
        // the portrait at 2x of the top bar's face, on its lit backing
        R(c, '#ece6d8', r.x + 8, r.y + 6, 40, 40); c.drawImage(portraitOf(sv, moodOf(n)), 12, 6, 44, 44, r.x + 10, r.y + 8, 36, 36); LA.tape(c, r.x + 5, r.y + 4, 12, 4);
        U.text(sv.name.toUpperCase(), r.x + 54, r.y + 7, F8, P.markR);
        U.text(j.name, r.x + 54, r.y + 16, F16, P.marker);
        var bars = [['food', 'FOOD', n.hunger, '#d06a3a'], ['hp', 'HP', n.health, '#c8503a'], ['rest', 'REST', n.sleep, '#a88a40'], ['san', 'SAN', n.san, '#2ab8b0']];
        bars.forEach(function (b, k) {
          var bx = r.x + 54 + (k % 2) * 82, by = r.y + 34 + Math.floor(k / 2) * 12;
          LA.icon(c, b[0], bx, by, b[3]); U.text(b[1], bx + 9, by - 2, F12, P.marker);
          R(c, '#86683c', bx + 32, by + 1, 42, 5); R(c, b[3], bx + 32, by + 1, Math.round(42 * b[2] / 100), 5);
        });
        var stl = V.status(), stt = stl.length ? stl.slice(0, 2).join(', ') + (stl.length > 2 ? ' +' + (stl.length - 2) : '') : 'No wounds';
        c.font = F16; while (c.measureText(stt).width > r.w - 90 && stt.length > 4) stt = stt.slice(0, -2);
        U.text(stt, r.x + 10, r.y + 62, F16, stl.length ? P.markR : P.marker);
        var pr = D.PRESETS.filter(function (p) { return p.id === S.run.preset; })[0];
        U.text(pr.name, r.x + r.w - 10 - U.width(pr.name, F16), r.y + 62, F16, P.markR);
      },
      detail: function (c, r) {
        var sv = S.run.surv, w = D.want(sv.want);
        LA.cardboard(c, r.x, r.y + 4, r.w, r.h - 4);
        var lines = [];
        c.font = F16;
        ['Good: ' + (sv.traits.good.map(function (t) { return D.TRAITS[t].name; }).join(', ') || 'none'),
          'Bad: ' + (sv.traits.bad.map(function (t) { return D.TRAITS[t].name; }).join(', ') || 'none'),
          'Want: ' + w.name + '. ' + w.text, 'Job extra: ' + D.job(sv.job).extra].forEach(function (l) { lines = lines.concat(LA.wrap(c, l, r.w - 16)); });
        lines.forEach(function (l, i) { if (10 + i * 13 < r.h - 8) U.text(l, r.x + 8, r.y + 9 + i * 13, F16, P.marker); });
      }
    },
    colors: { box: '#101416', border: P.line, shadow: 'rgba(0,0,0,.4)', on: P.cardHi, text: P.text, dim: P.dim, cursor: P.cyan },
    font: F16
  });
  screens.party = {
    enter: function () { plist.reset(0); },
    draw: function (now) {
      R(g, '#101416', 0, 0, U.W, U.H);
      plist.draw(g, U.W, U.H, now);
      U.hit(0, 0, U.W, U.H, function (x, y) { if (y > 20 && y < 112) go('detail'); });
      U.hit(0, 0, 80, 20, function () { go('map'); });
    },
    press: function (k) { if (k === 'a') go('detail'); else if (k === 'start') go('map'); else plist.press(k); }
  };
  // the detail page: all 8 skills with their level, abilities unlocked, and the world's preset, season and seed
  var detSt = { sel: 0 };
  screens.detail = {
    enter: function () { detSt.sel = 0; detSt.off = 0; },
    items: function () {
      var sv = S.run.surv, out = [];
      D.SKILLS.forEach(function (k) {
        var lv = sv.skills[k.id], ab = D.ABILITIES[k.id], got = lv >= 5 ? ab.join(', ') : lv >= 3 ? ab[0] : '';
        out.push({ lines: [k.name].concat(got ? ['Can: ' + got] : []), value: lv });
      });
      var pr = D.PRESETS.filter(function (p) { return p.id === S.run.preset; })[0];
      out.push({ title: 'THE WORLD', lines: [pr.name + '. Started in ' + S.run.startSeason.toLowerCase() + (S.run.seasonPick === 'Random' ? ' (random)' : '') + '.', 'Seed ' + S.run.seed] });
      return out;
    },
    draw: function () {
      R(g, '#101416', 0, 0, U.W, U.H);
      var top = U.header(S.run.surv.name.toUpperCase() + ' · SKILLS');
      U.list({ x: 4, y: top + 4, w: U.W - 8, h: U.H - top - 22 }, this.items(), detSt);
      U.help('B back');
      U.hit(0, 0, 60, 20, function () { go('party'); });
    },
    press: function (k) { if (k === 'b' || k === 'a') go('party'); else if (k === 'start') go('map'); else U.listPress(k, this.items(), detSt); }
  };

  // ================= start up =================
  openSaves();
  S.run = store.get('run', null);
  if (S.run) S.dice = StudioSeed.load(S.run.dice);
  if (!store.get('record', null)) store.set('record', newRecord());
  StudioInput.start({
    press: press,
    walking: function () { return S.scr === 'map' && !mapMenu && !mapNote && !lootSt && !S.ask && !ovl.classList.contains('on'); },
    hold: function (dir, on) { if (S.scr === 'map') screens.map.hold(dir, on); }
  });
  window.addEventListener('pagehide', save);
  document.addEventListener('visibilitychange', function () { if (document.hidden) save(); });

  function boot() {
    resize();
    if (S.run && Studio.continued) go('map'); else go('title');
    requestAnimationFrame(frame);
  }
  var fonts = document.fonts ? Promise.all([document.fonts.load(F16), document.fonts.load(F8), document.fonts.load('16px "Press Start 2P"')]) : Promise.resolve();
  var booted = false; var once = function () { if (!booted) { booted = true; boot(); } };
  fonts.then(once, once); setTimeout(once, 1500);

  // ================= test hooks (tools/check.js) =================
  window.LAG = {
    VERSION: VERSION, key: key, store: store, exportCode: exportCode, readCode: readCode, applyCode: applyCode,
    _t: {
      S: function () { return S; }, B: function () { return B; }, W0: function () { return W0; }, step: function () { return bStep; },
      scr: function () { return S.scr; }, go: go, me: function () { return me; }, ask: function () { return S.ask; },
      menu: function () { return mapMenu; }, note: function () { return mapNote; }, loot: function () { return lootSt; },
      town: town, sec: sec, here: here, darkness: darkness, pass: pass, clockText: clockText, cap: cap, used: used, give: give,
      // the part A and B checks play without the dead: no zombies are placed or added
      peace: function () { var zd = S.run.zeds || Z.fresh(); zd.peace = 1; zd.list = []; S.run.zeds = zd; save(); },
      Z: function () { return Z; }, V: function () { return V; }, FD: function () { return FD; },
      H: function () { return HI; }, HD: function () { return HD; }, DE: function () { return DE; }, sleep: sleep, moment: moment, hideAct: hideAct, spend: spend, die: die, run0: run0, stepOK: stepOK, arrive: arrive, waitHours: waitHours, boxButton: boxButton, fightA: fightA,
      seenTile: seenTile, vision: vision, bag: function () { return BAG; }, book: function () { return BOOK; }, maps: function () { return MAPS; }, edge: edge, pileAt: pileAt, C: C,
      // the same moves the screens make, without walking every step: the checks use these to play a week fast
      act: {
        // stand on a tile (inside a place, or outside with inside = -1), charging 1 minute a step for steps taken
        at: function (inside, x, y, steps) { var t = S.run.town; t.inside = inside; StudioMove.place(me, x, y, 'up'); t.x = x; t.y = y; if (steps) pass(steps * (slow() ? 2 : 1)); lookAround(); save(); },
        face: function (dir) { me.dir = dir; S.run.town.dir = dir; },
        // one real step, as the D-pad makes it (b true: as if B were held, so run with one of them close, else sneak;
        // b 'sneak': sneak)
        step: function (dir, b) {
          var d = StudioMove.DIRS[dir], x = me.x + d[0], y = me.y + d[1], p = here(), W0 = p ? p.inside.W : 60, H0 = p ? p.inside.H : 60;
          me.dir = dir; S.run.town.dir = dir;
          if (x < 0 || y < 0 || x >= W0 || y >= H0 || !openAt(x, y)) return false;
          botB = b === true ? true : b ? 'sneak' : false; var ok = stepOK(x, y); botB = false; if (!ok) return false;
          StudioMove.place(me, x, y, dir); arrive(); return true;
        },
        a: function () { act(); }, enter: function (pi) { enter(pi); save(); }, leave: function () { leave(); save(); }, travel: function (to, bike) { var ex = sec().exits.filter(function (e) { return e.to === to; })[0]; StudioMove.place(me, ex.x, ex.y0, ex.dir); travel(ex, bike ? 60 : 180, bike); },
        takeAll: function () { if (!lootSt) return 0; var it = lootItems(), all = it[it.length - 2]; all.a(); lootSt = null; return 1; },
        lockMenu: lockMenu, toggleLight: toggleLight, closeNote: function () { if (mapNote) closeNote(); }, mark: mark
      },
      // make a world straight from settings, through the same builder steps the screens use
      make: function (o) {
        newWorld();
        W0.preset = o.preset || 'standard'; W0.season = o.season || 'Random';
        if (o.seed != null) { W0.seed = o.seed; W0.typed = true; rs = StudioSeed.stream(StudioSeed.hash(W0.seed + ':build')); }
        if (o.template === 'blank' || !o.template) B = blank(); else if (o.template === 'random') randomAll(); else useTemplate(D.TEMPLATES.filter(function (t) { return t.name === o.template; })[0]);
        if (o.name) B.name = o.name; if (o.job) { B.job = o.job; B.free = {}; }
        if (o.free) B.free = o.free; if (o.good) B.good = o.good; if (o.bad) B.bad = o.bad; if (o.want) B.want = o.want; if (o.looks) Object.assign(B.looks, o.looks);
        if (o.randomPoints) randomFree(); if (o.randomTraits) randomTraits(); if (o.randomLooks) randomLooks();
        for (var s = 0; s < 7; s++) { var why = blocked(s); if (why) return { ok: false, why: why, step: s }; }
        startWorld(); return { ok: true, run: JSON.parse(JSON.stringify(S.run)) };
      },
      blocked: blocked, toStep: toStep, items: function () { return stepItems(bStep); }, ovl: function () { return LAG._ovl; }
    }
  };
})();
