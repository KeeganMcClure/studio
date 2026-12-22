// Sarah's Sim sound and music (spec 013; bible, Sound). The shared Web Audio setup and the iPhone rules (first tap, the
// 'ambient' audio session, fading on leaving, never an error) are in engine/sound.js (StudioSound). This file says what plays
// and when:
//   part B  music: a gentle playlist by the phone's time of day, carols all December, Halloween week, Valentine's Day and their
//           anniversary, never stopping (the next song fades in 1 to 2 seconds after one ends), 2 second fades into and out of the title
//   part C  the cats: meow when tapped or asking for a treat, a chirp when they greet her, a purr while petted or napping near
//   part D  sound effects: taps, menu chimes, pick up and put down, a gentle bump, coins, unlocks, notes, lamps, watering, the
//           door chime, the gift, page turns, the sizzle, the mower and the vacuum
//   part E  room sounds: a lit fire crackles, lit candles flutter, a napping cat purrs, only near Sarah and on screen
//   part F  the volumes, kept in ss.sound for the whole game (a save without it reads as Music 6, Sounds 7)
//
// Placeholders (Dec 7, 2026): Keegan's Suno songs and the real Louie and Ralph recordings come later. Until then every song,
// meow, chirp and purr, and the six real-recording effects (page turn, sizzle, fire, mower, vacuum, blender), are made in code
// from the sound samples page. A file swaps in just by being there: the build lists every file in assets/sound/ (window.SS_SOUND),
// and the game plays the file in place of its code sound. assets/sound/sources.md says which is which.
(function () {
  var Snd = window.StudioSound, I = Snd.I;
  var PACK = window.SS_SOUND || { list: { music: [], cats: [], fx: [] }, files: {} };
  var FILES = PACK.files || {};
  var DEF = { music: 6, sounds: 7 };
  var snd = SS.snd = {};

  // ---------- part F: the volumes ----------
  var vol = { music: DEF.music, sounds: DEF.sounds, back: null };
  snd.load = function () {
    var v = null; try { v = JSON.parse(SS.store.get('sound') || 'null'); } catch (e) { v = null; }
    vol = { music: DEF.music, sounds: DEF.sounds, back: null };
    if (v && typeof v === 'object') {
      if (v.music >= 0 && v.music <= 10) vol.music = Math.round(v.music);
      if (v.sounds >= 0 && v.sounds <= 10) vol.sounds = Math.round(v.sounds);
      if (v.back && v.back.music >= 0 && v.back.sounds >= 0) vol.back = { music: v.back.music, sounds: v.back.sounds };
    }
    Snd.setVolume('music', vol.music); Snd.setVolume('sfx', vol.sounds);
    return vol;
  };
  function keep() { SS.store.set('sound', JSON.stringify(vol)); }
  snd.vol = function (k) { return vol[k]; };
  snd.set = function (k, n) {
    n = Math.max(0, Math.min(10, Math.round(n))); if (vol[k] === n) return;
    vol[k] = n; vol.back = null; keep();
    Snd.setVolume(k === 'music' ? 'music' : 'sfx', n);
    if (k === 'sounds') snd.fx('tap', true);   // she hears the new level (part F)
  };
  // the title's speaker: all sound off, the same as both bars at 0; on again brings back the levels from before
  snd.off = function () { return vol.music === 0 && vol.sounds === 0; };
  snd.toggleAll = function () {
    if (snd.off()) { var b = vol.back || DEF; vol.music = b.music || DEF.music; vol.sounds = b.sounds || DEF.sounds; vol.back = null; }
    else { vol.back = { music: vol.music, sounds: vol.sounds }; vol.music = 0; vol.sounds = 0; }
    keep(); Snd.setVolume('music', vol.music); Snd.setVolume('sfx', vol.sounds);
    if (!snd.off()) snd.fx('tap', true);
  };

  // ---------- files that swap in by being there ----------
  function has(rel) { return !!FILES[rel]; }
  function url(rel) { return 'sound/' + rel; }
  var buf = {};   // short files, decoded once after the first tap: rel -> AudioBuffer (or null)
  function decodeShort() {
    Object.keys(FILES).forEach(function (rel) {
      if (rel.indexOf('music/') === 0 || buf[rel] !== undefined) return;
      buf[rel] = null; Snd.buffer(url(rel)).then(function (b) { buf[rel] = b; });
    });
  }
  // songs: the first one for now loads after the title shows, then the rest one at a time (part B, Loading); a song that
  // hasn't loaded yet is skipped
  var loaded = {}, loading = false, queue = null;
  function preload() {
    if (loading || !window.fetch) return;
    if (!queue) { var now = pool(today(), true); queue = Object.keys(FILES).filter(function (r) { return r.indexOf('music/') === 0; }); queue.sort(function (a, b) { return (now.indexOf(idOf(b)) >= 0) - (now.indexOf(idOf(a)) >= 0) || (idOf(b) === 'title') - (idOf(a) === 'title'); }); }
    var next = queue.shift(); if (!next) return;
    loading = true;
    fetch(url(next)).then(function (r) { if (r.ok) return r.blob(); }).then(function (b) { if (b) loaded[idOf(next)] = true; }).catch(function () {}).then(function () { loading = false; preload(); });
  }
  function idOf(rel) { return rel.replace(/^music\//, '').replace(/\.mp3$/, ''); }

  // ---------- part B: the placeholder songs (made in code, from the sound samples page) ----------
  // each plays one pass of its tune from time t into out and returns how long that pass lasts
  function line(t, beat, out, notes, inst, v, up) {
    var x = 0; notes.forEach(function (q) { if (q[0]) inst(q[0] + (up || 0), t + x * beat, v, out, q[1] * beat); x += q[1]; }); return x;
  }
  var MB = function (n, t, v, out) { I.musicBox(n, t, v, out); };
  var KY = function (n, t, v, out, dur) { I.keys(n, t, v, Math.max(.6, dur * 1.1), out); };
  function waltzBass(t, beat, out, roots, v) { roots.forEach(function (r, i) { I.musicBox(r - 12, t + i * 3 * beat, v, out); I.musicBox(r - 5, t + (i * 3 + 1) * beat, v * .5, out); I.musicBox(r - 5, t + (i * 3 + 2) * beat, v * .5, out); }); return roots.length * 3; }
  var SONGS = {
    // Title: warm and welcoming, a music box waltz
    title: { bpm: 80, play: function (t, beat, out) {
      line(t, beat, out, [[72, 2], [77, 1], [76, 2], [74, 1], [72, 3], [69, 3], [70, 2], [74, 1], [72, 2], [70, 1], [69, 3], [67, 3], [65, 2], [69, 1], [72, 2], [77, 1], [79, 2], [77, 1], [76, 3], [74, 2], [76, 1], [77, 3], [0, 3]], MB, .18);
      return waltzBass(t, beat, out, [53, 53, 58, 48, 50, 53, 48, 53], .1) * beat; } },
    // Morning: Morning tea, the samples page's music box waltz for daytime at home
    morning: { bpm: 96, play: function (t, beat, out) {
      var m = [[77, 2, 72, 1], [74, 1, 76, 2], [77, 2, 79, 1], [81, 3], [79, 2, 77, 1], [76, 1, 74, 2], [72, 2, 74, 1], [76, 3], [77, 2, 72, 1], [74, 1, 76, 2], [77, 2, 81, 1], [84, 3], [82, 2, 81, 1], [79, 1, 76, 2], [77, 3], [77, 3]];
      m.forEach(function (bar, i) { var b = 0; for (var j = 0; j < bar.length; j += 2) { I.musicBox(bar[j], t + (i * 3 + b) * beat, .18, out); b += bar[j + 1]; } });
      return waltzBass(t, beat, out, [53, 58, 53, 48, 50, 46, 48, 48, 53, 58, 53, 57, 58, 48, 53, 53], .1) * beat; } },
    // Afternoon: a little brighter, soft keys with a music box answer, good for decorating
    afternoon: { bpm: 100, play: function (t, beat, out) {
      var ch = [[60, 64, 67], [57, 60, 64], [53, 57, 60], [55, 59, 62]], bl = [48, 45, 41, 43];
      for (var r = 0; r < 2; r++) ch.forEach(function (c, i) { var o = r * 16 + i * 4; c.forEach(function (n) { I.keys(n + 12, t + o * beat, .045, beat * 3.6, out); }); I.keys(c[2] + 12, t + (o + 2) * beat, .03, beat * 1.6, out); I.bass(bl[i], t + o * beat, beat * 3.6, out, .14); I.hat(t + (o + 1) * beat, out, .02); I.hat(t + (o + 3) * beat, out, .02); });
      line(t + 16 * beat, beat, out, [[76, 1], [79, 1], [84, 2], [81, 1], [79, 1], [76, 2], [77, 1], [76, 1], [74, 2], [72, 4]], MB, .14);
      return 32 * beat; } },
    // Evening: Lamp light, the samples page's soft lo-fi keys and brushes
    evening: { bpm: 76, play: function (t, beat, out) {
      var ch = [[65, 69, 72, 76], [64, 67, 71, 74], [62, 65, 69, 72], [60, 64, 67, 71]], bl = [41, 40, 38, 36];
      var mel = [[0, 76], [1.5, 79], [2, 77], [6, 76], [7.5, 74], [8, 72], [12, 74], [13.5, 77], [14, 76], [18, 72], [19, 71], [22, 67]];
      for (var r = 0; r < 2; r++) {
        var o = r * 16;
        ch.forEach(function (c, i) { c.forEach(function (n, j) { I.keys(n, t + (o + i * 4) * beat + j * .02, .06, beat * 3.8, out); }); I.keys(c[1], t + (o + i * 4 + 2.5) * beat, .04, beat * 1.4, out); I.bass(bl[i], t + (o + i * 4) * beat, beat * 3.5, out); });
        for (var b = 0; b < 16; b++) { var bt = t + (o + b) * beat; if (b % 4 === 0) I.kick(bt, out, .35); if (b % 2 === 1) I.snare(bt, out, .07); I.hat(bt, out, .03); I.hat(bt + beat * .62, out, .02); }
        if (r === 1) mel.forEach(function (q) { I.keys(q[1] + 12, t + (o + q[0]) * beat, .05, 1.2, out); });
      }
      return 32 * beat; } },
    // Night: very quiet and sleepy, slow chords and a few music box notes
    night: { bpm: 56, play: function (t, beat, out) {
      var ch = [[57, 60, 64], [53, 57, 60], [55, 59, 62], [52, 55, 59]];
      ch.forEach(function (c, i) { c.forEach(function (n, j) { I.keys(n, t + i * 4 * beat + j * .08, .035, beat * 3.9, out); }); I.bass(c[0] - 12, t + i * 4 * beat, beat * 3.8, out, .1); });
      line(t + 2 * beat, beat, out, [[76, 3], [72, 1], [0, 4], [74, 3], [71, 1], [0, 4], [72, 2], [69, 2]], MB, .09);
      return 16 * beat; } },
    // December: Deck the Halls (traditional), music box with sleigh bells, from the samples page
    xmas: { bpm: 132, play: function (t, beat, out) {
      var e = beat / 2, A = [[67, 3], [65, 1], [64, 2], [62, 2], [60, 2], [62, 2], [64, 2], [60, 2]], B = [[62, 1], [64, 1], [65, 1], [62, 1], [64, 3], [62, 1], [60, 2], [59, 2], [60, 4]];
      var C = [[62, 3], [64, 1], [65, 2], [62, 2], [64, 3], [65, 1], [67, 2], [62, 2], [64, 1], [66, 1], [67, 2], [69, 1], [71, 1], [72, 2], [71, 2], [69, 2], [67, 4]];
      var D2 = [[67, 3], [65, 1], [64, 2], [62, 2], [60, 2], [62, 2], [64, 2], [60, 2], [69, 1], [69, 1], [69, 1], [69, 1], [67, 3], [65, 1], [64, 2], [62, 2], [60, 4]];
      var total = line(t, e, out, [].concat(A, B, A, B, C, D2), MB, .18, 12);
      for (var b = 0; b < total; b += 4) { var bt = t + b * e; I.musicBox(48, bt, .09, out); I.musicBox(55, bt + 2 * e, .05, out); I.jingle(bt + 2 * e, out, .02); I.jingle(bt + 3 * e, out, .012); }
      return total * e; } },
    // Halloween week: cozy-spooky, never scary; a minor music box over a slow walking bass
    halloween: { bpm: 88, play: function (t, beat, out) {
      line(t, beat, out, [[69, 1], [72, 1], [76, 1], [75, 1], [76, 2], [72, 2], [71, 1], [74, 1], [77, 1], [76, 1], [74, 2], [0, 2], [69, 1], [72, 1], [76, 1], [81, 1], [80, 2], [76, 2], [77, 1], [76, 1], [74, 1], [71, 1], [69, 4]], MB, .16);
      [45, 45, 41, 41, 40, 40, 45, 45].forEach(function (n, i) { I.bass(n, t + i * 4 * beat, beat * 1.8, out, .15); I.bass(n + 7, t + (i * 4 + 2) * beat, beat * 1.8, out, .1); });
      return 32 * beat; } },
    // Valentine's Day: sweet and romantic soft keys
    valentine: { bpm: 80, play: function (t, beat, out) {
      var ch = [[65, 69, 72], [62, 65, 69], [58, 62, 65], [60, 64, 67]];
      for (var r = 0; r < 2; r++) ch.forEach(function (c, i) { var o = r * 16 + i * 4; c.forEach(function (n) { I.keys(n, t + o * beat, .05, beat * 3.8, out); }); I.bass(c[0] - 12, t + o * beat, beat * 3.6, out, .12); });
      line(t, beat, out, [[81, 2], [79, 1], [77, 1], [76, 3], [72, 1], [74, 2], [77, 2], [81, 4], [79, 2], [77, 1], [76, 1], [74, 3], [72, 1], [76, 2], [74, 2], [72, 4]], KY, .06);
      return 32 * beat; } },
    // Their anniversary: tender, a slow music box
    anniversary: { bpm: 68, play: function (t, beat, out) {
      line(t, beat, out, [[76, 3], [74, 1], [72, 2], [76, 2], [79, 4], [77, 2], [76, 1], [74, 1], [72, 4], [74, 3], [76, 1], [77, 2], [74, 2], [76, 3], [72, 1], [72, 4]], MB, .17);
      [48, 45, 41, 43, 48, 45, 43, 48].forEach(function (n, i) { I.keys(n, t + i * 4 * beat, .05, beat * 3.6, out); I.keys(n + 7, t + i * 4 * beat + .05, .03, beat * 3.6, out); });
      return 32 * beat; } }
  };
  snd.SONGS = SONGS;

  // ---------- part B: which song plays ----------
  var SLOT = { morning: ['morning-1', 'morning-2'], afternoon: ['afternoon-1', 'afternoon-2', 'afternoon-3'], evening: ['evening-1', 'evening-2'], night: ['night-1', 'night-2'] };
  function today() { return SS.now ? SS.now() : new Date(); }
  function slot(d) { var h = d.getHours(); return h >= 6 && h < 12 ? 'morning' : h >= 12 && h < 18 ? 'afternoon' : h >= 18 && h < 22 ? 'evening' : 'night'; }
  function holiday(d) {
    var m = d.getMonth(), day = d.getDate();
    if (m === 9 && day >= 24) return 'halloween';
    if (m === 1 && day === 14) return 'valentine';
    if (m === 6 && day === 10) return 'anniversary';
    return null;
  }
  // the songs for now: the time of day's, or carols all December (Title excepted), with a holiday's own song joining them
  function pool(d) { var p = d.getMonth() === 11 ? ['xmas-1', 'xmas-2', 'xmas-3'] : SLOT[slot(d)].slice(), h = holiday(d); if (h) p.push(h); return p; }
  snd.pool = pool; snd.slot = slot; snd.holiday = holiday;
  // a song can play if its file has loaded, or it has no file yet (then its code placeholder plays)
  function playable(id) { return has('music/' + id + '.mp3') ? !!loaded[id] : true; }
  function placeholder(id) { return id.replace(/-\d$/, ''); }
  // shuffled, never the same song twice in a row; a holiday's song first on its day
  snd.pick = function (d, last, first) {
    var h = holiday(d);
    if (first && h && playable(h)) return h;
    var p = pool(d).filter(function (id) { return playable(id); }), q = p.filter(function (id) { return id !== last; });
    if (q.length) p = q;
    return p.length ? p[Math.floor(Math.random() * p.length)] : null;
  };

  // ---------- part B: the player ----------
  // M.scene: 'title' or 'home'. M.state: 'idle' (nothing yet), 'song', 'gap' (1 to 2 s between songs), 'fade' (2 s, on a scene change)
  var M = snd.M = { scene: null, state: 'idle', song: null, last: null, until: 0, first: true, fadeIn: false };
  function startSong(id) {
    var out = Snd.bus('music'), ctx = Snd.ctx; if (!out || !ctx) return false;
    var fade = M.fadeIn; M.fadeIn = false;   // after another song: it fades in, from the moment it really starts
    var g = ctx.createGain(); g.gain.value = fade ? 0 : 1; g.connect(out);
    var s = { id: id, out: g, t0: Snd.now };
    var rise = function () { if (!fade) return; try { var t = Snd.now; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + 1.5); } catch (e) { g.gain.value = 1; } };
    if (has('music/' + id + '.mp3') && loaded[id]) {
      // played from a copy in memory, fetched (from the phone's offline copy) just before it starts: Safari's player is fussy
      // about songs served straight from the offline cache, and only this one song is held in memory at a time
      s.pending = true;
      fetch(url('music/' + id + '.mp3')).then(function (r) { if (!r.ok) throw new Error('missing'); return r.blob(); }).then(function (b) {
        if (M.song !== s) return;
        s.blob = URL.createObjectURL(b); s.media = Snd.media(s.blob, g); s.pending = false;
        if (!s.media) s.failed = true; else { rise(); s.media.play(); }
      }).catch(function () { s.pending = false; s.failed = true; });
    } else {
      var P = SONGS[placeholder(id)]; if (!P) return false;
      s.code = P; s.beat = 60 / P.bpm; s.next = Snd.now + .1;
      rise();
      s.end = Snd.now + 70;   // a placeholder "song" plays its loop for about a minute and a bit, then ends on the loop
    }
    M.song = s; M.last = id; M.state = 'song';
    return true;
  }
  function stopSong(fade) {
    var s = M.song; if (!s) return; M.song = null;
    try { var t = Snd.now; s.out.gain.cancelScheduledValues(t); s.out.gain.setValueAtTime(s.out.gain.value, t); s.out.gain.linearRampToValueAtTime(0, t + (fade || .1)); } catch (e) {}
    setTimeout(function () { if (s.media) s.media.stop(); if (s.blob) URL.revokeObjectURL(s.blob); try { s.out.disconnect(); } catch (e) {} }, ((fade || .1) + .3) * 1000);
  }
  function songDone(s) {
    if (s.failed) return true;
    if (s.pending) return false;
    if (s.media) return s.media.ended || s.media.failed;
    return Snd.now >= s.end - .05 && s.next >= s.end - .05;
  }
  function nextSong() {
    var id = M.scene === 'title' ? 'title' : snd.pick(today(), M.last, M.first);
    M.first = false;
    if (!id || (M.scene === 'title' && !playable('title')) || !startSong(id)) { M.state = 'gap'; M.until = Snd.now + 5; }
  }
  function musicTick(scene) {
    if (!Snd.ready()) return;
    if (scene !== M.scene) {
      var was = M.scene; M.scene = scene;
      if (scene === 'home' && was !== 'home') M.first = true;
      M.fadeIn = false;
      if (M.song) { stopSong(2); M.state = 'fade'; M.until = Snd.now + 2; } else if (M.state !== 'gap' || was === null) { M.state = 'idle'; }
      if (M.state === 'gap') M.until = Math.min(M.until, Snd.now + 2);
    }
    if (M.state === 'idle') nextSong();
    else if (M.state === 'fade' && Snd.now >= M.until) nextSong();
    else if (M.state === 'gap' && Snd.now >= M.until) nextSong();
    else if (M.state === 'song' && M.song) {
      var s = M.song;
      if (s.code) while (s.next < s.end && s.next - Snd.now < 4) { try { var len = s.code.play(s.next, s.beat, s.out); s.next += len; if (s.next >= s.end) { s.end = s.next; } } catch (e) { s.end = s.next; } }
      if (songDone(s)) { stopSong(.5); M.state = 'gap'; M.until = Snd.now + 1 + Math.random(); M.fadeIn = true; }   // a breath of 1 to 2 s, then the next song fades in (Keegan, Dec 22: the music never stops)
    }
  }
  snd.musicTick = musicTick;

  // ---------- part D: sound effects ----------
  var FX = {
    tap: function (t, o) { var g = I.env(t, .002, .14, .06), x = I.osc('sine', 900, t, .1, o, g); x.frequency.exponentialRampToValueAtTime(600, t + .06); },
    open: function (t, o) { I.musicBox(88, t, .12, o); I.musicBox(95, t + .07, .1, o); },
    close: function (t, o) { I.musicBox(95, t, .09, o); I.musicBox(88, t + .07, .09, o); },
    pick: function (t, o) { var s = I.noise(), bp = Snd.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 2; bp.frequency.setValueAtTime(500, t); bp.frequency.exponentialRampToValueAtTime(2500, t + .18); var g = I.env(t, .05, .18, .15); s.connect(bp); bp.connect(g); g.connect(o); s.start(t); s.stop(t + .3); },
    place: function (t, o) { var g = I.env(t, .003, .35, .18), x = I.osc('sine', 190, t, .25, o, g); x.frequency.exponentialRampToValueAtTime(85, t + .15); var s = I.noise(), lp = Snd.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1200; var g2 = I.env(t, .001, .12, .04); s.connect(lp); lp.connect(g2); g2.connect(o); s.start(t); s.stop(t + .08); },
    // a piece can't go there: a low, gentle bump, never a buzzer
    bump: function (t, o) { var g = I.env(t, .004, .22, .16), x = I.osc('sine', 150, t, .2, o, g); x.frequency.exponentialRampToValueAtTime(110, t + .14); var g2 = I.env(t + .09, .004, .14, .14), y = I.osc('sine', 130, t + .09, .18, o, g2); y.frequency.exponentialRampToValueAtTime(95, t + .22); },
    coin: function (t, o) { I.osc('square', I.hz(83), t, .1, o, I.env(t, .002, .04, .08)); I.osc('square', I.hz(88), t + .08, .45, o, I.env(t + .08, .002, .04, .4)); },
    unlock: function (t, o) { [84, 88, 91, 96, 100].forEach(function (n, i) { I.musicBox(n, t + i * .07, .1, o); }); I.jingle(t + .36, o, .02); },
    // a note from Keegan: the sparkle, slower and warmer
    note: function (t, o) { [79, 84, 88, 91, 96].forEach(function (n, i) { I.musicBox(n, t + i * .14, .1, o); I.keys(n - 12, t + i * .14, .03, .8, o); }); I.jingle(t + .72, o, .015); },
    lamp: function (t, o) { [0, .06].forEach(function (d, i) { var s = I.noise(), hp = Snd.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 3000; var g = I.env(t + d, .001, i ? .08 : .16, .025); s.connect(hp); hp.connect(g); g.connect(o); s.start(t + d); s.stop(t + d + .05); }); },
    water: function (t, o) { for (var i = 0; i < 18; i++) { var st = t + i * .045 + Math.random() * .03, f = 600 + Math.random() * 900, g = I.env(st, .003, .045, .05), x = I.osc('sine', f, st, .07, o, g); x.frequency.exponentialRampToValueAtTime(f * 1.8, st + .05); } },
    // a visitor arrives: a soft door chime
    door: function (t, o) { I.musicBox(79, t, .16, o); I.musicBox(75, t + .32, .16, o); },
    // the first-open gift: paper rustle, then the sparkle
    gift: function (t, o) { FX.rustle(t, o); FX.unlock(t + .45, o); },
    rustle: function (t, o) { for (var i = 0; i < 4; i++) { var s = I.noise(), bp = Snd.ctx.createBiquadFilter(), st = t + i * .09; bp.type = 'bandpass'; bp.frequency.value = 2200 + i * 500; bp.Q.value = .8; var g = I.env(st, .02, .1, .1); s.connect(bp); bp.connect(g); g.connect(o); s.start(st, Math.random()); s.stop(st + .2); } },
    // the real-recording sounds' code stand-ins (part D: a page turn, the sizzle and the rest come as CC0 files later)
    page: function (t, o) { var s = I.noise(), bp = Snd.ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(3000, t); bp.frequency.exponentialRampToValueAtTime(900, t + .3); bp.Q.value = .8; var g = Snd.ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.16, t + .12); g.gain.linearRampToValueAtTime(0, t + .32); s.connect(bp); bp.connect(g); g.connect(o); s.start(t); s.stop(t + .4); },
    pop: function (t, o) { var s = I.noise(), hp = Snd.ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 2000; var g = I.env(t, .001, .04 + Math.random() * .06, .01); s.connect(hp); hp.connect(g); g.connect(o); s.start(t, Math.random()); s.stop(t + .03); }
  };
  var LEN = { gift: 1.4, unlock: .8, note: 1.6, door: 1.2, water: 1, coin: .6 };
  var FX_FILE = { page: 'fx/page.mp3' };
  var lastAt = {};
  snd.fx = function (name, force) {
    if (!Snd.ready() || vol.sounds <= 0) return;
    var now = performance.now(); if (!force && lastAt[name] && now - lastAt[name] < 60) return; lastAt[name] = now;   // fast taps: only the newest few
    var g = Snd.voice(LEN[name] || .5); if (!g) return;
    try {
      if (FX_FILE[name] && buf[FX_FILE[name]]) { Snd.playBuffer(buf[FX_FILE[name]], g, .7); return; }
      FX[name](Snd.now + .01, g);
    } catch (e) {}
  };
  snd.tap = function () { snd.fx('tap'); };
  // any button: a soft tap. The D-pad taps only in menus and cards, not while it slides the view or walks.
  snd.press = function (k, G) {
    if (k === 'up' || k === 'down' || k === 'left' || k === 'right') { if (!(G.menu || G.confirm || G.bubble || G.screen !== 'home' || G.focus)) return; }
    snd.fx('tap');
  };
  // page turns in the memory book and the Guide
  function turned(name) { var f = SS[name]; if (!f) return; SS[name] = function (G) { var m = G.menu, p0 = m && (m.page !== undefined ? m.page : m.topic); var r = f.apply(this, arguments); var m2 = G.menu; if (m2 && (m2.page !== undefined ? m2.page : m2.topic) !== p0) snd.fx('page', true); return r; }; }
  turned('bookTurn'); turned('guideTurn');

  // ---------- part C: the cats ----------
  // the code cat from the samples page; Ralph is bigger, so his voice sits lower
  function meow(t, o, who) {
    var k = who === 'ralph' ? .82 : 1.08, d = who === 'ralph' ? .8 : .65, ctx = Snd.ctx, src = ctx.createOscillator(); src.type = 'sawtooth'; var f = src.frequency;
    f.setValueAtTime(480 * k, t); f.linearRampToValueAtTime(720 * k, t + .22); f.linearRampToValueAtTime(640 * k, t + .45); f.linearRampToValueAtTime(420 * k, t + d);
    var vib = ctx.createOscillator(), vg = ctx.createGain(); vib.frequency.value = 6; vg.gain.value = 12; vib.connect(vg); vg.connect(f);
    var f1 = ctx.createBiquadFilter(), f2 = ctx.createBiquadFilter(); f1.type = f2.type = 'bandpass'; f1.Q.value = f2.Q.value = 5;
    f1.frequency.setValueAtTime(800 * k, t); f1.frequency.linearRampToValueAtTime(1300 * k, t + .25); f1.frequency.linearRampToValueAtTime(700 * k, t + d);
    f2.frequency.setValueAtTime(2200 * k, t); f2.frequency.linearRampToValueAtTime(2900 * k, t + .25); f2.frequency.linearRampToValueAtTime(1800 * k, t + d);
    var g = ctx.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.32, t + .08); g.gain.setValueAtTime(.32, t + .4); g.gain.linearRampToValueAtTime(0, t + d);
    src.connect(f1); src.connect(f2); f1.connect(g); f2.connect(g); g.connect(o); src.start(t); vib.start(t); src.stop(t + d + .05); vib.stop(t + d + .05);
  }
  function chirp(t, o, who) {
    var k = who === 'ralph' ? .85 : 1.05, ctx = Snd.ctx, src = ctx.createOscillator(); src.type = 'sawtooth'; src.frequency.setValueAtTime(380 * k, t); src.frequency.linearRampToValueAtTime(640 * k, t + .28);
    var am = ctx.createOscillator(), ag = ctx.createGain(), g = ctx.createGain(); am.frequency.value = 28; ag.gain.value = .2; am.connect(ag); ag.connect(g.gain);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(.2, t + .04); g.gain.linearRampToValueAtTime(0, t + .32);
    var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1100 * k; bp.Q.value = 2; src.connect(bp); bp.connect(g); g.connect(o); src.start(t); am.start(t); src.stop(t + .35); am.stop(t + .35);
  }
  // the cat's own recordings, once they're there: <cat>-<sound>-<n>.mp3 (part C)
  function catFiles(who, kind) { return Object.keys(FILES).filter(function (r) { return r.indexOf('cats/' + who + '-' + kind + '-') === 0 && buf[r]; }); }
  var catAt = {};
  snd.cat = function (who, kind) {
    if (!Snd.ready() || vol.sounds <= 0 || (who !== 'louie' && who !== 'ralph')) return;
    var now = performance.now(), key = who + kind; if (catAt[key] && now - catAt[key] < 900) return; catAt[key] = now;
    var g = Snd.voice(1); if (!g) return;
    try {
      var fs = catFiles(who, kind);
      if (fs.length) { Snd.playBuffer(buf[fs[Math.floor(Math.random() * fs.length)]], g, .8); return; }
      (kind === 'chirp' ? chirp : meow)(Snd.now + .01, g, who);
    } catch (e) {}
  };

  // ---------- loops: the purr, the sizzle, the mower, the vacuum, the blender, fire, candles, watering (parts C, D, E) ----------
  function loopFile(rel) { return function (out) { var s = Snd.playBuffer(buf[rel], out, 1, true); return function () { try { s.stop(); } catch (e) {} }; }; }
  function noiseThrough(out, type, f, q, v) { var s = I.noise(), b = Snd.ctx.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; var g = Snd.ctx.createGain(); g.gain.value = v; s.connect(b); b.connect(g); g.connect(out); s.start(); return { s: s, b: b, g: g }; }
  function popper(out, rate, every) { var alive = true; (function tick() { if (!alive || !Snd.ctx) return; var t = Snd.now; for (var i = 0; i < rate; i++) FX.pop(t + Math.random() * .5, out); setTimeout(tick, every || 500); })(); return function () { alive = false; }; }
  var LOOPS = {
    purr: function (who) { return function (out) {
      var ctx = Snd.ctx, n = noiseThrough(out, 'lowpass', who === 'ralph' ? 320 : 400, 0, 0), am = ctx.createOscillator(); am.type = 'square'; am.frequency.value = who === 'ralph' ? 23 : 27;
      var ag = ctx.createGain(); ag.gain.value = .25; am.connect(ag); ag.connect(n.g.gain);
      var br = ctx.createOscillator(), bg = ctx.createGain(); br.frequency.value = .62; bg.gain.value = .12; br.connect(bg); bg.connect(n.g.gain); n.g.gain.value = .3;
      am.start(); br.start(); return function () { try { n.s.stop(); am.stop(); br.stop(); } catch (e) {} };
    }; },
    sizzle: function (out) { var n = noiseThrough(out, 'highpass', 3500, 0, .07), p = popper(out, 4, 300); return function () { p(); try { n.s.stop(); } catch (e) {} }; },
    fire: function (out) { var n = noiseThrough(out, 'lowpass', 500, 0, .1), p = popper(out, 3, 500); return function () { p(); try { n.s.stop(); } catch (e) {} }; },
    candle: function (out) {
      var ctx = Snd.ctx, n = noiseThrough(out, 'bandpass', 700, 1.2, .03), lfo = ctx.createOscillator(), lg = ctx.createGain(); lfo.frequency.value = 3.1; lg.gain.value = .02; lfo.connect(lg); lg.connect(n.g.gain); lfo.start();
      return function () { try { n.s.stop(); lfo.stop(); } catch (e) {} };
    },
    // the mower, vacuum and blender are the softest of all (part D, Loudness)
    mower: function (out) {
      var ctx = Snd.ctx, o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 58; var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; var g = ctx.createGain(); g.gain.value = .05;
      var w = ctx.createOscillator(), wg = ctx.createGain(); w.frequency.value = 7; wg.gain.value = 3; w.connect(wg); wg.connect(o.frequency);
      o.connect(lp); lp.connect(g); g.connect(out); o.start(); w.start(); var n = noiseThrough(out, 'lowpass', 900, 0, .02);
      return function () { try { o.stop(); w.stop(); n.s.stop(); } catch (e) {} };
    },
    vacuum: function (out) {
      var ctx = Snd.ctx, n = noiseThrough(out, 'bandpass', 1100, .9, .06), o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = 1350; g.gain.value = .006; o.connect(g); g.connect(out); o.start();
      return function () { try { n.s.stop(); o.stop(); } catch (e) {} };
    },
    blender: function (out) {
      var ctx = Snd.ctx, o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 150; var bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 900; bp.Q.value = 1.5; var g = ctx.createGain(); g.gain.value = .04;
      var w = ctx.createOscillator(), wg = ctx.createGain(); w.frequency.value = 3; wg.gain.value = 12; w.connect(wg); wg.connect(o.frequency);
      o.connect(bp); bp.connect(g); g.connect(out); o.start(); w.start(); return function () { try { o.stop(); w.stop(); } catch (e) {} };
    },
    water: function (out) { var alive = true; (function tick() { if (!alive || !Snd.ctx) return; FX.water(Snd.now, out); setTimeout(tick, 900); })(); return function () { alive = false; }; }
  };
  var LOOP_FILE = { sizzle: 'fx/sizzle.mp3', fire: 'fx/fire.mp3', mower: 'fx/mower.mp3', vacuum: 'fx/vacuum.mp3', blender: 'fx/blender.mp3' };
  function loopMaker(kind, who) {
    if (kind === 'purr') { var fs = catFiles(who, 'purr'); return fs.length ? loopFile(fs[0]) : LOOPS.purr(who); }
    if (LOOP_FILE[kind] && buf[LOOP_FILE[kind]]) return loopFile(LOOP_FILE[kind]);
    return LOOPS[kind];
  }
  // want: { key: [kind, level, who] } for this frame; everything else running fades out
  var running = {};
  function loopsTick(want) {
    if (!Snd.ready() || vol.sounds <= 0) want = {};
    Object.keys(running).forEach(function (k) { if (!want[k]) { Snd.stopLoop(k); delete running[k]; } });
    Object.keys(want).forEach(function (k) { var w = want[k]; Snd.loop(k, loopMaker(w[0], w[2]), w[1], w[3] || 'sfx'); running[k] = true; });
  }
  snd.loopsNow = function () { return Object.keys(running); };

  // ---------- part E: room sounds ----------
  var FIRE = { 'stone-fireplace': 1, 'fire-pit': 1 }, CANDLE = { candles: 1, 'candle-trio': 1, 'candle-cluster': 1, 'date-candles': 1 };
  function roomWants(G, want) {
    var s = G.people && G.people.sarah, W = G.W; if (!s || !W || G.menu || G.away) return;
    var list = [];
    W.pieces.forEach(function (p) {
      var id = p.id, kind = FIRE[id] ? 'fire' : CANDLE[id] ? 'candle' : null; if (!kind) return;
      var d = SS.DEF[id]; if (d && d.lamp && !p.lit) return;   // only lit ones
      var f = W.floorOf(p), ft = W.foot(p.host ? W.hostOf(p) : p); if (!ft) return;
      list.push({ key: 'room:' + p.uid, kind: kind, f: f, x: (ft[0] + ft[2]) / 2, y: (ft[1] + ft[3]) / 2 });
    });
    ['louie', 'ralph'].forEach(function (who) { var a = G.cats && G.cats[who]; if (a && a.on && (a.pose === 'curl' || a.pose === 'loaf') && !a.held) list.push({ key: 'room:nap-' + who, kind: 'purr', who: who, f: a.f, x: a.x, y: a.y }); });
    var near = list.filter(function (q) {
      if (q.f !== s.f || q.f !== G.floor) return false;
      q.d = Math.hypot(q.x - s.x, q.y - s.y); if (q.d > 4) return false;   // within about 4 tiles of Sarah
      var v = SS.vp(q.x, q.y, 0), sp = G.toScreen ? G.toScreen(v[0], v[1] - q.f * SS.FH) : null;
      return !sp || (sp[0] >= -8 && sp[0] <= 248 && sp[1] >= 16 && sp[1] <= (G.viewBottom || G.H) + 8);   // and on screen
    });
    near.sort(function (a, b) { return a.d - b.d; });
    near.slice(0, 2).forEach(function (q) {   // at most two at once, the closest
      var k = 1 - q.d / 5, base = q.kind === 'fire' ? .9 : q.kind === 'candle' ? .5 : .45;
      want[q.key] = [q.kind, Math.max(.05, base * k), q.who, 'room'];
    });
  }

  // ---------- each frame (game.js loop) ----------
  var last = { menu: null, tray: false, hold: false, coins: null, save: null, pop: null, knock: null, where: null, bubbles: {}, louieAt: 0, greetAt: -1e9 };
  var roomAt = 0, roomWant = {};
  snd.tick = function (G) {
    var scene = G.screen === 'home' ? 'home' : 'title';
    if (G.screen === 'home' || G.screen === 'title' || G.screen === 'gift' || G.screen === 'open') musicTick(scene);
    if (G.screen === 'title' || G.screen === 'home') { preload(); }
    if (G.screen !== 'home') { last.where = 'title'; loopsTick({}); return; }
    // menus and cards opening and closing: two rising notes, two falling (a note found and something new get their own)
    var mk = G.menu ? G.menu.kind : null;
    if (mk !== last.menu) {
      if (mk === 'note') snd.fx('note'); else if (mk === 'reward') snd.fx('unlock');
      else if (mk && !last.menu) snd.fx('open'); else if (!mk && last.menu) snd.fx('close');
      last.menu = mk;
    }
    var tray = !!(G.tray && G.tray.open && G.trayState() === 'catalog');
    if (tray !== last.tray) { if (!mk) snd.fx(tray ? 'open' : 'close'); last.tray = tray; }
    // lifting a piece (putting it down and the bump are called where they happen, game.js)
    var hold = !!G.hold; if (hold && !last.hold) snd.fx('pick'); last.hold = hold;
    // coins come in, in Life
    if (G.save !== last.save) { last.save = G.save; last.coins = G.save && G.save.coins; }
    else if (G.save && G.mode === 'life' && G.save.coins > last.coins) { snd.fx('coin'); last.coins = G.save.coins; }
    else if (G.save) last.coins = G.save.coins;
    // a memory book page fills
    if (G.pop && G.pop !== last.pop) snd.fx('unlock'); last.pop = G.pop;
    // a visitor knocks
    if (G.knock && G.knock !== last.knock) snd.fx('door'); last.knock = G.knock;
    // a cat greets her when she opens the game or comes home (a chirp; at most once a minute)
    var where = mk === 'street' ? 'street' : G.yard ? 'yard' : G.away ? 'away' : G.gig ? 'gig' : 'home';
    if (where === 'home' && last.where && last.where !== 'home' && G.save && G.save.home === 'philly' && performance.now() - last.greetAt > 60000) {
      last.greetAt = performance.now(); var who = Math.random() < .5 ? 'louie' : 'ralph'; setTimeout(function () { snd.cat(who, 'chirp'); }, 700);
    }
    last.where = where;
    // Louie (and Ralph) asking for something: a meow when the bubble shows; Louie chats on while it stays (part C)
    ['louie', 'ralph'].forEach(function (w) {
      var a = G.cats && G.cats[w], b = a && a.bubble, asks = b && (b.icon === 'dots' || b.icon === 'treat') ? b : null;
      if (asks && asks !== last.bubbles[w]) snd.cat(w, 'meow');
      else if (asks && w === 'louie' && performance.now() - last.louieAt > 4500) { last.louieAt = performance.now(); snd.cat(w, 'meow'); }
      if (asks !== last.bubbles[w] && w === 'louie') last.louieAt = performance.now();
      last.bubbles[w] = asks;
    });
    // the loops for this frame
    var want = {}, m = G.menu;
    if (G.act && G.act.started && G.act.job && G.act.job.act && G.act.job.act.fx === 'pet' && G.act.job.target.agent) { var cw = G.act.job.target.agent.who; want['pet-' + cw] = ['purr', .8, cw]; }
    if (m && m.kind === 'cook' && m.state === 'step' && !m.done && ((m.game === 'hold' && m.heat) || (m.game === 'stir' && m.last !== undefined))) want.sizzle = ['sizzle', .8];
    if (m && m.kind === 'chore' && !m.end && m.down) { if (m.id === 'mow') want.mower = ['mower', .7]; if (m.id === 'vacuum') want.vacuum = ['vacuum', .7]; if (m.id === 'water') want.water = ['water', .8]; }
    var now = performance.now();
    if (now - roomAt > 300) { roomAt = now; roomWant = {}; try { roomWants(G, roomWant); } catch (e) { roomWant = {}; } }
    for (var k in roomWant) want[k] = roomWant[k];
    loopsTick(want);
  };

  // ---------- the first tap starts sound (part A) ----------
  var started = false;
  function first() {
    Snd.unlock();
    if (!started && Snd.ctx) { started = true; snd.load(); decodeShort(); }
  }
  ['pointerup', 'touchend', 'click', 'keydown'].forEach(function (ev) { window.addEventListener(ev, first, true); });
  snd.load();
})();
