// Sarah's Sim: Keegan's notes hidden around the home (spec 007, part C).
// Each note is a row in the private data (SS_PRIVATE.notes; the repo only has placeholder rows, spec 007 Privacy):
//   { id, lines, sign, where, at, date: 'MM-DD' }   a dated note, findable from that day on (it waits until she finds it)
//   { id, lines, sign, where, at, month: n }        a first-month note: the nth becomes findable 3 × n days after her first day
// `at` is the kind of piece it hides in (bed, dresser, sofa, bookshelf, fridge, desk, frame, jar, coat, gift). If that piece
// isn't in the home, it moves to a similar one, then any drawer or shelf, so a note is never lost. A findable note glows
// softly on its piece (easier to see the first time); tapping it shows Look, and the Note found paper opens (book.js).
// Notes come in Life and Sandbox alike, and each is found only once (it's one book).
(function () {
  var DAY = 864e5;
  function rows() { var pv = window.SS_PRIVATE || {}; return (pv.notes || []).filter(function (n) { return n && n.id && n.id !== 'tree'; }); }
  SS.noteRows = rows;
  function dayStart(t) { var d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); }
  SS.firstPlay = function () { var b = SS.book(); if (!b.firstPlay) { b.firstPlay = dayStart(SS.now().getTime()); SS.saveBookNow(); } return b.firstPlay; };
  // is this note findable now? (found notes never are again)
  SS.noteFindable = function (n) {
    var b = SS.book(); if (b.notes[n.id]) return false;
    var now = SS.now(), first = SS.firstPlay();
    if (n.date) {
      var q = n.date.split('-'), m = +q[0] - 1, d = +q[1], y = now.getFullYear();
      var occ = new Date(y, m, d).getTime(); if (occ > now.getTime()) occ = new Date(y - 1, m, d).getTime();   // its most recent date
      return occ >= first;   // from her first day of play on; it stays until she finds it
    }
    if (n.month) return dayStart(now.getTime()) - first >= 3 * n.month * DAY;
    return false;
  };
  // where a note hides: the pieces of its kind, then similar ones, then any drawer or shelf, then any big piece
  var KIND = {
    bed: function (q, d) { return d.use === 'bed'; },
    dresser: function (q, d) { return /dresser|drawer|chest|wardrobe|nightstand/.test(q.id); },
    wardrobe: function (q, d) { return d.use === 'wardrobe'; },
    sofa: function (q, d) { return d.use === 'sofa'; },
    bookshelf: function (q, d) { return d.use === 'bookshelf'; },
    fridge: function (q, d) { return d.use === 'fridge'; },
    desk: function (q, d) { return d.use === 'desk'; },
    frame: function (q, d) { return d.kind === 'wall' && /frame|art|picture|print|photo|mirror/.test(q.id); },
    jar: function (q, d) { return /jar|cookie|canister/.test(q.id); },
    coat: function (q, d) { return /coat|hook|rack/.test(q.id); },
    gift: function (q, d) { return d.use === 'gift'; },
    chair: function (q, d) { return d.use === 'chair'; }
  };
  var SIMILAR = { bed: ['sofa', 'chair'], dresser: ['wardrobe', 'bookshelf', 'desk'], sofa: ['chair', 'bed'], bookshelf: ['dresser', 'desk'], fridge: ['jar', 'desk'], desk: ['bookshelf', 'dresser'], frame: ['bookshelf', 'dresser'], jar: ['fridge', 'bookshelf'], coat: ['dresser', 'chair'], gift: ['sofa', 'bookshelf'], chair: ['sofa', 'bed'] };
  function pieceFor(G, n) {
    var W = G.W, ps = W.pieces.filter(function (q) { return SS.DEF[q.id] && !SS.DEF[q.id].plant; });
    var b = SS.book(), at = (b.noteAt || (b.noteAt = {}))[n.id];
    if (at && at.home === G.save.home && W.byUid[at.uid] && W.byUid[at.uid].id === at.id) return W.byUid[at.uid];   // it stays where it was put
    var kinds = [n.at].concat(SIMILAR[n.at] || []), pick = null;
    kinds.some(function (k) { var f = KIND[k]; if (!f) return false; pick = ps.filter(function (q) { return f(q, SS.DEF[q.id]); })[0]; return !!pick; });
    if (!pick) pick = ps.filter(function (q) { var d = SS.DEF[q.id]; return d.tab === 'storage' || d.spots.length; })[0];
    if (!pick) pick = ps.filter(function (q) { return SS.DEF[q.id].kind === 'floor'; })[0];
    if (!pick) return null;
    b.noteAt[n.id] = { home: G.save.home, uid: pick.uid, id: pick.id }; SS.saveBookNow();
    return pick;
  };
  SS.notePiece = pieceFor;
  // the notes she can find in this home right now, with their pieces
  SS.findableNotes = function (G) {
    if (!G.W || G.gig || G.build.on) return [];
    var out = [];
    rows().forEach(function (n) { if (!SS.noteFindable(n)) return; var p = pieceFor(G, n); if (p) out.push({ n: n, p: p }); });
    return out;
  };
  SS.noteOn = function (G, piece) { var f = SS.findableNotes(G).filter(function (q) { return q.p === piece; })[0]; return f ? f.n : null; };
  // the soft glow on a piece holding a note; brighter on her very first note (part C, Finding one)
  SS.drawNoteGlows = function (G, toScreen, top) {
    if (G.menu || G.hold || G.camera || G.confirm) return;
    var c = G.c, t = performance.now(), first = !Object.keys(SS.book().notes).some(function (k) { return k !== 'tree'; });
    SS.findableNotes(G).forEach(function (q, i) {
      var W = G.W; if ((W.floorOf(q.p) || 0) !== G.floor) return;
      var v = top(q.p), s = toScreen(v[0], v[1]), a = (first ? .5 : .28) + Math.sin(t / 500 + i) * (first ? .18 : .1);
      var g = c.createRadialGradient(s[0], s[1], 1, s[0], s[1], first ? 16 : 11); g.addColorStop(0, 'rgba(255,236,200,' + a.toFixed(2) + ')'); g.addColorStop(1, 'rgba(255,236,200,0)');
      c.fillStyle = g; c.fillRect(s[0] - 18, s[1] - 18, 36, 36);
      // a folded paper peeking out
      SS.R(s[0] - 3, s[1] - 2, 7, 5, '#fff6ea'); SS.R(s[0] - 3, s[1] - 2, 7, 1, '#e8cdb4'); SS.R(s[0] + 1, s[1], 2, 1, '#e46f8b');
      SS.hit(G, s[0] - 12, s[1] - 12, 24, 24, function () { G.openBubble({ piece: q.p }, [s[0], s[1] - 8]); });
    });
  };
  // Look: Sarah opens it, and the Note found paper unfolds (book.js files it and fires the moments)
  SS.lookNote = function (G, piece) {
    var n = SS.noteOn(G, piece); if (!n) return false;
    var b = SS.book(); if (b.noteAt) delete b.noteAt[n.id];
    SS.showNote(G, n.id, true);
    if (SS.moodDid) SS.moodDid(G, 'sarah', 'note');   // LOVED (spec 006 part C)
    return true;
  };
  // the note under the tree waits for her first open, even if that's after Christmas (part C, Christmas)
  SS.treeNoteWaits = function (G) {
    // it looks for the note itself, not a flag: a save whose note gift went on Dec 26 (before dates Job 1) gets it back
    if (!G.W || G.gig || G.away || G.save.home !== 'philly' || SS.book().notes.tree) return;
    var W = G.W;
    if (W.pieces.some(function (q) { return q.note; })) { G.save.treeNoteSet = true; return; }   // it's out, waiting to be opened
    var d = SS.now(); if (d.getMonth() === 11 && d.getDate() <= 25) return;   // before Christmas it waits for the day itself (holidays.js)
    var near = W.pieces.filter(function (q) { return q.id === 'christmas-tree'; })[0] || W.pieces.filter(function (q) { return SS.DEF[q.id].use === 'sofa'; })[0] || W.pieces[0];
    if (!near) return;
    var g = (SS.placeGift && SS.placeGift(G, near)) || (SS.placeNear(G, 'christmas-gift', near) && W.pieces[W.pieces.length - 1]);   // where it shows (first-20-minutes Job 2)
    if (g && g.id === 'christmas-gift') { g.note = true; g.gift = 0; G.save.treeNoteSet = true; G.changed(true); }
  };
})();
