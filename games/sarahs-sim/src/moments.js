// Sarah's Sim: more together moments (Keegan's call, Dec 7; together.js). Which are on, and every word, come from the
// private data (SS_PRIVATE.romance); the placeholder turns them all off.
//   notes: a short note from him now and then, on a piece of a kind the row names (fridge, mirror, bed). It glows like
//          Keegan's notes (notes.js) and opens on the same paper, but it isn't filed in the book and the rows repeat. A row
//          with startsNightIn starts the night in when she closes it, if it's evening.
//   texts: while she scrolls, now and then a text from him pops up at the top of the screen, wherever he is. Tapping it
//          walks him over for a hug. The first text in the list is the one he sends when her battery is low.
//   a scene in the bathroom: from his bubble in the morning or evening, or now and then on its own (about once a week).
//          Both walk in, the door shuts, steam under the door, Louie waits outside and isn't pleased; the fade; they come out.
(function () {
  var TG = SS.TG, K = TG.K;
  function rand(a, b) { return a + Math.random() * (b - a); }
  function now() { return performance.now(); }
  function PV() { return TG.data(); }
  function today() { return SS.now().toDateString(); }
  function hour() { return SS.now().getHours(); }
  function pace(k, d) { var p = PV().pacing || {}; return p[k] !== undefined ? p[k] : d; }
  function busy(G) { return G.mode !== 'life' || G.scene || G.tgRest || G.tgLight || G.menu || G.confirm || G.hunt || (G.build && G.build.on) || G.gig; }

  // ---------- notes ----------
  var KIND = {
    fridge: [function (q, d) { return d.use === 'fridge'; }],
    mirror: [function (q) { return /mirror/.test(q.id); }, function (q, d) { return d.use === 'sink'; }, function (q, d) { return d.use === 'wardrobe'; }],
    bed: [function (q, d) { return d.use === 'bed'; }, function (q, d) { return d.use === 'sofa'; }]
  };
  function noteRows() { return PV().notes || []; }
  function pieceFor(G, at) {
    var W = G.W, list = KIND[at] || [function (q, d) { return d.use === at; }], pick = null;
    list.some(function (f) { pick = W.pieces.filter(function (q) { var d = W.def(q); return d && f(q, d); })[0]; return !!pick; });
    return pick;
  }
  // put note i out now (the check uses this); returns its piece
  TG.putNote = function (G, i) {
    var row = noteRows()[i]; if (!row) return null;
    var p = pieceFor(G, row.at); if (!p) return null;
    TG.state(G).note = { i: i, uid: p.uid, home: G.save.home };
    return p;
  };
  function noteHere(G) { var n = TG.state(G).note; if (!n || n.home !== G.save.home || !G.W || !G.W.byUid[n.uid] || !noteRows()[n.i]) return null; return n; }
  // about once a day, a few minutes into play
  function noteTick(G, dt) {
    if (!TG.on('notes') || busy(G)) return;
    var st = TG.state(G); if (noteHere(G) || st.noteDay === today()) return;
    G.tgNoteT = (G.tgNoteT === undefined ? rand(120, 480) : G.tgNoteT) - dt; if (G.tgNoteT > 0) return; G.tgNoteT = undefined;
    var rows = noteRows(), idx = rows.map(function (r, i) { return i; }), i = TG.pick(G, 'note', idx); if (i === null) return;
    if (TG.putNote(G, i)) st.noteDay = today();
  };
  // it shows with Keegan's notes: the glow, Look in the piece's bubble, the paper (notes.js, book.js)
  var findable = SS.findableNotes;
  SS.findableNotes = function (G) {
    var out = findable(G), n = G.mode === 'life' && TG.on('notes') && !G.gig && !(G.build && G.build.on) ? noteHere(G) : null;
    if (n) out = out.concat([{ n: { id: 'tg:' + n.i }, p: G.W.byUid[n.uid] }]);
    return out;
  };
  var look = SS.lookNote;
  SS.lookNote = function (G, piece) {
    var n = noteHere(G); var on = n && piece && piece.uid === n.uid ? SS.noteOn(G, piece) : null; if (!on || on.id !== 'tg:' + n.i) return look(G, piece);
    TG.state(G).note = null; SS.showNote(G, 'tg:' + n.i, false); G.people.sarah.bubble = { icon: 'heart', until: now() + 2000 };
    return true;
  };
  TG.noteOf = function (id) { var row = noteRows()[+String(id).slice(3)] || {}; return { lines: row.lines || [], sign: row.sign || 'Keegan', where: '' }; };
  var close = SS.closeNote;
  SS.closeNote = function (G) {
    var m = G.menu, id = m && m.kind === 'note' ? String(m.id) : '';
    close(G);
    if (!/^tg:/.test(id)) return;
    if (G.menu && G.menu.kind === 'note') G.menu = null;
    var row = noteRows()[+id.slice(3)];
    if (row && row.startsNightIn && TG.nightOk(G)) { SS.stopSarahIdle(G); SS.stopActions(G); TG.startNight(G); }
  };

  // ---------- texts on her phone ----------
  function textTick(G, dt) {
    if (G.tgText && now() > G.tgText.until) G.tgText = null;
    if (!TG.on('texts') || busy(G) || G.tgText || !(G.idle && G.idle.phone)) return;
    var st = TG.state(G); if (st.textDay !== today()) { st.textDay = today(); st.texts = 0; }
    if (st.texts >= pace('textsPerDay', 3)) return;
    G.tgTextT = (G.tgTextT === undefined ? rand(pace('textMin', 4), pace('textMax', 10)) * 60 : G.tgTextT) - dt; if (G.tgTextT > 0) return; G.tgTextT = undefined;
    TG.text(G);
  };
  TG.text = function (G) {
    var list = PV().texts || []; if (!list.length) return false;
    var low = SS.phoneOf(G) < .2, line = low ? list[0] : TG.pick(G, 'text', list.length > 1 ? list.slice(1) : list);
    G.tgText = { line: line, until: now() + 9000, t0: now() }; TG.state(G).texts = (TG.state(G).texts || 0) + 1;
    if (SS.snd && SS.snd.fx) try { SS.snd.fx('pop'); } catch (e) {}
    return true;
  };
  // tapping it: he comes over for a hug
  TG.textTap = function (G) {
    G.tgText = null; var s = G.people.sarah;
    SS.stopSarahIdle(G); SS.agentGetUp(G, s); s.path = [];
    return TG.play(G, [{ k: 'meet' }, { k: 'pose', secs: 2.4 }, { k: 'call', fn: function () { TG.heartOver(G, s, { life: 1600 }); }, secs: .4 }, { k: 'back' }], { name: 'text' });
  };
  // the banner at the top of the screen, like a phone's
  (TG.screenExtras || (TG.screenExtras = [])).push(function (G, c, W0, H) {
    var T = G.tgText; if (!T || G.menu || G.scene) return;
    var k = Math.min(1, (now() - T.t0) / 250), y = Math.round(-6 + 30 * k), x = 10, w = W0 - 48, h = 26;
    c.fillStyle = 'rgba(20,10,16,.35)'; c.fillRect(x + 2, y + 3, w, h);
    c.fillStyle = '#3b2430'; c.fillRect(x - 1, y - 1, w + 2, h + 2); c.fillStyle = '#fff6ea'; c.fillRect(x, y, w, h);
    c.fillStyle = '#e46f8b'; c.fillRect(x + 4, y + 4, 9, 9); c.fillStyle = '#fff'; c.fillRect(x + 6, y + 7, 5, 1); c.fillRect(x + 6, y + 9, 3, 1);
    SS.txt('KEEGAN', x + 17, y + 5, '#8a5a6a', 6); SS.txt(String(T.line || ''), x + 5, y + 16, '#3b2430', 6);
    SS.hit(G, x, y, w, h, function () { TG.textTap(G); });
  });

  // ---------- the bathroom scene ----------
  function showerOk(G) { var h = hour(); return !!(TG.on('shower') && G.mode === 'life' && ((h >= 6 && h < 11) || h >= 17) && TG.state(G).showerDay !== today() && TG.find(G, 'tub')); }
  TG.showerOk = showerOk;
  // steam rolls out from under the door
  K.steam = {
    tick: function (G, S, st) {
      var dr = S.door; if (!dr) return true;
      if (Math.floor(S.t / .35) !== S.sn) { S.sn = Math.floor(S.t / .35); TG.heartAt(G, dr.hallF, dr.x + (Math.random() - .5) * .5, dr.y + (Math.random() - .5) * .5, dr.stairs ? dr.z : 2, { kind: 'steam', life: 1800, dy: -6 }); }
      if (S.t > 1.4 && !S.n1) { S.n1 = 1; TG.heartAt(G, dr.hallF, dr.x, dr.y, 14, { kind: 'note', life: 1600, dy: -7 }); }
      if (S.t > 2.4 && !S.n2) { S.n2 = 1; TG.heartAt(G, dr.hallF, dr.x, dr.y, 14, { kind: 'note', life: 1600, dy: -7 }); }
      if (S.t > 3.2 && !S.h1) { S.h1 = 1; TG.heartAt(G, dr.hallF, dr.x, dr.y, 16, { life: 2000, dy: -8 }); }
      return S.t >= (st.secs || 4.2);
    }
  };
  TG.showerSteps = function (G) {
    return [
      { k: 'walk', to: function () { return TG.find(G, 'tub'); }, hand: true, max: 60 },
      { k: 'mood', light: 'warm' },
      { k: 'catsOut', lines: (PV().cats || {}).shoo || [] },
      { k: 'door' },
      { k: 'catDoor', talker: 'louie', lines: [], icon: 'grumpy' },
      { k: 'steam' },
      { k: 'fade', secs: 1, hold: .8 },
      { k: 'stake', fun: .5, energy: .05 },
      { k: 'call', fn: function (G2, S) {
        var st = TG.state(G); st.showerDay = today(); st.lastShower = Date.now(); TG.page(G, 'shower');
        ['sarah', 'keegan'].forEach(function (w) { G.people[w].towel = true; });
        var L = G.cats.louie; if (L.held) { L.pose = 'sit'; L.bubble = { icon: 'grumpy', until: now() + 3000 }; }
        Array.prototype.splice.apply(S.q, [S.i + 1, 0].concat([{ k: 'unfade' }].concat(TG.comeOut(G, S)).concat([
          { k: 'call', fn: function () { G.people.sarah.bubble = { icon: 'heart', until: now() + 1800 }; G.cats.louie.flick = now(); }, secs: 2 }])));
      } }
    ];
  };
  TG.startShower = function (G) { if (!showerOk(G)) return false; TG.state(G).showerDay = today(); TG.run(G, TG.showerSteps(G), { name: 'shower' }); return true; };
  (TG.extraActions || (TG.extraActions = [])).push(function (G) {
    if (!showerOk(G)) return null;
    return { name: String((PV().shower || {}).label || '').toUpperCase(), icon: 'heart', together: true, run: function () { TG.startShower(G); } };
  });
  // on its own, about once a week, when both are free
  function showerTick(G, dt) {
    if (busy(G) || G.act || !showerOk(G)) return;
    var st = TG.state(G), s = G.people.sarah, k = G.people.keegan;
    if (st.lastShower && Date.now() - st.lastShower < 6 * 864e5) return;
    if (s.path.length || k.path.length || (G.kday && G.kday.busy)) return;
    G.tgShowerT = (G.tgShowerT === undefined ? rand(5, 15) * 60 : G.tgShowerT) - dt; if (G.tgShowerT > 0) return; G.tgShowerT = undefined;
    if (Math.random() < pace('showerChance', .25)) { SS.stopSarahIdle(G); TG.startShower(G); }
  }

  (TG.extraTicks || (TG.extraTicks = [])).push(noteTick, textTick, showerTick);
})();
