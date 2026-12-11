// Sarah's Sim saves (bible, Saves; spec 001, part A; studio-bible/saves.md). Keys, under the 'ss.' prefix (Dev builds keep
// their own, 'dev.ss.', engine/studio.js):
//   ss.version     the save version (1 from the first build); older saves are backed up, then each upgrade step runs
//   ss.gift        '1' once the first-open gift has been opened, for the whole game (never shows again)
//   ss.last        the mode she played last: 'sandbox' or 'life' (Continue opens it)
//   ss.sandbox     Sandbox's save: its home and pieces (and stored pieces), and homes: each built-on home's own walls and rooms
//                  (version 2, the Build screen) and the pieces in homes other than the Philly home
//   ss.life        Life's save: its home and pieces, coins, crafts made, the painting pool's shown list
//   ss.favorites   rooms and outfits, shared by every mode (spec 001, part E, not built yet: kept empty)
//   ss.backupAt    when she last made a backup file; ss.remindAt  when the title may offer one again
//   ss.book        the memory book (book.js); ss.photo.<id>  each of her camera photos in the book, one key each (Dec 1 sweep:
//                  photos are the only thing that grows big, so they live apart and a full phone never stops the rest saving)
//   ss.guide       the Guide (spec 011, guide.js): the TIPS switch, the first-time tips seen, and the Try this next items done
//                  in each mode that no memory book moment tracks. Kept once for the whole game; a save without it reads as
//                  tips on and none seen
//   ss.build       the build that last opened this save (tools/build.js stamps window.SS_BUILD; January safety, Job 5)
//   ss.before.<build>.<key>  a copy of every save key above (not photos) made when a new build first opens, before anything
//                  changes; the last two are kept (ss.befores lists them, oldest first). RESTORE BEFORE LAST UPDATE reads one back
// A stored piece with lost: true was placed in the home under an id this build doesn't know (a later build renamed or dropped
// it): it waits in Storage, unlisted, until a build knows its id again (January safety, Job 2).
// RULE for every later build: renaming or removing a piece id always adds an upgrade step, like SS.RENAMED_IDS and UPGRADES[2].
// A backup file holds every key above (engine/backup.js), so importing on a new phone keeps every mode, the favorites
// and the gift.
(function () {
  var VERSION = SS.SAVE_VERSION = 3;
  var PRE = SS.PRE = (window.Studio ? Studio.savePrefix('ss.') : 'ss.');
  // upgrade steps: UPGRADES[n] turns a version n save into version n + 1. Old steps are never changed.
  SS.RENAMED_IDS = [['crib', 'nursery-crib'], ['baby-mobile', 'cloud-mobile'], ['loft-easel', 'studio-easel'], ['hanging-gallery', 'gallery-rail'], ['calm-reading-chair', 'calm-wingback'], ['biscuit-bed', 'dog-bed']];
  var UPGRADES = {
    // 1 to 2 (Nov 28, the Build screen, spec 004): a save keeps the homes she builds on, apart from the Philly home's pieces
    1: function (s) { s.homes = s.homes || {}; s.home = s.home || 'philly'; return s; },
    // 2 to 3 (Dec 2, the neighbors' sets from mockups/sets-v1): six set pieces drawn as stand-ins took new ids. Placed, stored
    // and unlocked pieces keep their place under the new id.
    2: function (s) { var j = JSON.stringify(s); SS.RENAMED_IDS.forEach(function (q) { j = j.split('"' + q[0] + '"').join('"' + q[1] + '"'); }); return JSON.parse(j); }
  };
  function get(k) { try { return localStorage.getItem(PRE + k); } catch (e) { return null; } }
  // a save that doesn't fit (the phone's space for the page is full) keeps the last copy that did, and says so gently
  // (SS.saveFailed, game.js) instead of failing without a sign. quiet: the caller tells her itself.
  function set(k, v, quiet) { try { localStorage.setItem(PRE + k, v); return true; } catch (e) { if (!quiet && SS.saveFailed) SS.saveFailed(k); return false; } }
  function del(k) { try { localStorage.removeItem(PRE + k); } catch (e) {} }
  // is there room for n more characters, and some to spare? (tries it, then takes it back)
  function room(n) { var k = PRE + 'room.check'; try { localStorage.setItem(k, new Array(n + 1).join('.')); localStorage.removeItem(k); return true; } catch (e) { try { localStorage.removeItem(k); } catch (e2) {} return false; } }
  SS.store = { get: get, set: set, del: del, room: room };

  // ---------- a copy of her save before a new build runs (January safety, Job 5) ----------
  // Before SS.loadAll changes anything: when this build isn't the one that last opened the save, every save key is copied to
  // ss.before.<that build>.<key>, then ss.build is set. The last two copies are kept. No room: no copy, and the game goes on.
  function saveKeys() {
    var out = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PRE) === 0) out.push(k.slice(PRE.length)); } } catch (e) {}
    return out.filter(function (k) { return !/^(before\.|befores$|build$|photo\.|old\.|room\.)/.test(k); });
  }
  function befores() { try { return JSON.parse(get('befores') || '[]'); } catch (e) { return []; } }
  SS.BUILD = window.SS_BUILD || null;
  SS.beforeUpdate = function () {
    var now = SS.BUILD; if (!now) return;
    var was = get('build'); if (was === now) return;
    var keys = saveKeys(), has = get('sandbox') || get('life');
    if (has) {
      var id = was || 'older', size = 0; keys.forEach(function (k) { size += (get(k) || '').length + k.length + id.length + 8; });
      if (room(size)) {
        var list = befores().filter(function (b) { return b !== id; });
        keys.forEach(function (k) { set('before.' + id + '.' + k, get(k), true); });
        list.push(id);
        while (list.length > 2) { var gone = list.shift(); try { for (var i = localStorage.length - 1; i >= 0; i--) { var lk = localStorage.key(i); if (lk && lk.indexOf(PRE + 'before.' + gone + '.') === 0) localStorage.removeItem(lk); } } catch (e) {} }
        set('befores', JSON.stringify(list), true);
      }
    }
    set('build', now, true);
  };
  // the copy made before the last update, if there is one: RESTORE BEFORE LAST UPDATE reads it back
  SS.beforeLast = function () { var l = befores(); return l.length ? l[l.length - 1] : null; };
  SS.restoreBefore = function () {
    var id = SS.beforeLast(); if (!id) return false;
    var pre = 'before.' + id + '.', keep = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(PRE + pre) === 0) keep.push(k.slice((PRE + pre).length)); } } catch (e) {}
    if (!keep.length) return false;
    saveKeys().forEach(function (k) { if (keep.indexOf(k) < 0) del(k); });   // what the update added goes; photos stay
    keep.forEach(function (k) { set(k, get(pre + k)); });
    SS.loadAll(); if (SS.forgetBook) SS.forgetBook(); if (SS.forgetGuide) SS.forgetGuide();
    return true;
  };

  // ---------- a placed piece this build doesn't know goes to Storage, never away (January safety, Job 2) ----------
  // It goes into stored exactly as it was (id, colors, props), with lost: true, and anything standing on it goes with it. Once
  // a build knows the id again, it's an ordinary stored piece. Returns how many were lost and found.
  var PLACE = ['uid', 'x', 'y', 'r', 'f', 'host', 'spot', 'wall', 'knocked', 'work'];
  SS.rescueLost = function (s) {
    var lost = 0, found = 0;
    s.stored = s.stored || [];
    function sweep(list) {
      if (!list || !list.length) return list;
      var gone = {}, more = true;
      list.forEach(function (p) { if (!SS.DEF[p.id]) gone[p.uid] = true; });
      while (more) { more = false; list.forEach(function (p) { if (!gone[p.uid] && p.host !== undefined && gone[p.host]) { gone[p.uid] = true; more = true; } }); }
      list.forEach(function (p) {
        if (!gone[p.uid]) return;
        var q = {}; for (var k in p) if (PLACE.indexOf(k) < 0) q[k] = p[k];
        if (!SS.DEF[p.id]) { q.lost = true; lost++; }
        s.stored.push(q);
      });
      return list.filter(function (p) { return !gone[p.uid]; });
    }
    s.pieces = sweep(s.pieces);
    Object.keys(s.homes || {}).forEach(function (k) { var h = s.homes[k]; if (h && h.pieces) h.pieces = sweep(h.pieces); });
    s.stored.forEach(function (q) { if (q.lost && SS.DEF[q.id]) { delete q.lost; found++; } });
    return { lost: lost, found: found };
  };

  SS.loadAll = function () {
    var v = +get('version') || 0, has = get('sandbox') || get('life');
    if (has && v < VERSION) {
      // back up the older saves first (studio-bible/saves.md), then run each step above the stored version, in order
      ['sandbox', 'life', 'favorites'].forEach(function (k) { var s = get(k); if (s) set('old.v' + v + '.' + k, s); });
      for (var n = v; n < VERSION; n++) if (UPGRADES[n]) ['sandbox', 'life'].forEach(function (k) { var s = get(k); if (s) set(k, JSON.stringify(UPGRADES[n](JSON.parse(s), k))); });
      if (v < 3 && get('favorites')) set('favorites', JSON.stringify(UPGRADES[2](JSON.parse(get('favorites')))));   // the kept designs hold piece ids too
    }
    set('version', String(VERSION));
    if (!get('favorites')) set('favorites', '[]');
  };
  SS.modeSave = function (mode) {
    var s = get(mode);
    if (s) { try { return JSON.parse(s); } catch (e) {} }
    return null;
  };
  // a new save for a mode: the furnished Philly home (spec 001, part F; in Sandbox and Life it starts the same)
  SS.newSave = function (mode) {
    var s = { v: VERSION, mode: mode, home: 'philly', homes: {}, pieces: SS.World.startPieces(SS.HOMES.philly), stored: [], made: [], started: Date.now() };
    if (mode === 'life') { s.coins = 500; s.shown = { painting: [] }; }   // Life starts with 500 coins (spec 006, part A)
    return s;
  };
  SS.writeMode = function (mode, s) { s.savedAt = Date.now(); if (set(mode, JSON.stringify(s))) { set('last', mode); SS.lastSaved = Date.now(); } };
  SS.hasAnySave = function () { return !!(get('sandbox') || get('life')); };
  SS.lastMode = function () { var m = get('last'); return m && get(m) ? m : (get('life') ? 'life' : get('sandbox') ? 'sandbox' : null); };
  SS.giftOpened = function () { return get('gift') === '1'; };
  SS.markGift = function () { set('gift', '1'); };
  // the backup reminder: about once a month, once she has a save (bible, Saves, Reminders)
  // On the game's clock (the phone's, or ?date= in Dev and the checks), so a month away can be tested (post-switch sweep G 97)
  var MONTH = 30 * 24 * 3600 * 1000, clockNow = function () { return SS.now ? SS.now().getTime() : Date.now(); };
  SS.wantsBackup = function () {
    if (!SS.hasAnySave()) return false;
    var now = clockNow(), at = +get('backupAt') || 0, until = +get('remindAt') || 0;
    if (!until) { set('remindAt', String(now + MONTH)); return false; }   // the first month after starting, no reminder
    return now >= until && now - at >= MONTH;
  };
  SS.notNow = function () { set('remindAt', String(clockNow() + MONTH)); };
  SS.makeBackup = function () {
    var d = new Date(), name = 'sarahs-sim-backup-' + d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2) + '.json';
    set('backupAt', String(clockNow())); set('remindAt', String(clockNow() + MONTH));
    return StudioBackup.file({ game: 'sarahs-sim', prefix: PRE, version: VERSION, name: name });
  };
  SS.readBackup = function (text) { return StudioBackup.read(text, 'sarahs-sim'); };
  SS.restoreBackup = function (obj) { StudioBackup.restore(obj, PRE); SS.loadAll(); if (SS.forgetBook) SS.forgetBook(); if (SS.forgetGuide) SS.forgetGuide(); };
})();
