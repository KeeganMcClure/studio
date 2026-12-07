// Studio sound: the shared Web Audio setup for any game that has sound (first for Sarah's Sim, spec 013, which is a named
// exception to studio-bible/art-style.md, Fonts and sound). Knows nothing about any one game: the game says what to play.
//
// The iPhone rules (spec 013, part A), kept here so every game gets them:
//   - Nothing is made until the first tap: StudioSound.unlock() runs inside a tap or key press (iOS blocks sound before one).
//   - The audio session is set to 'ambient' on purpose where the browser offers it (navigator.audioSession), so the game
//     goes quiet on silent and mixes with her own music or podcast instead of pausing it.
//   - Leaving the page (another app, a locked phone) fades everything out and suspends; coming back resumes and fades in,
//     with music carrying on where it was (the clock of a suspended context stands still).
//   - If another app takes the sound (a call), the context is resumed again on the next tap.
//   - Sound never breaks the game: every call is safe with no sound at all (blocked, no Web Audio, a file that won't load);
//     nothing here throws or shows an error.
//
//   StudioSound.unlock()                  call from a tap or key press; safe to call every time
//   StudioSound.ready()                   true once there is a running context
//   StudioSound.ctx                        the AudioContext (null until unlocked)
//   StudioSound.bus(name)                 'music', 'sfx' or 'room': a gain node to connect to
//   StudioSound.setVolume(name, step)     step 0 to 10 for 'music' or 'sfx' ('room' follows 'sfx')
//   StudioSound.voice(dur)                a short sound's own gain node on the sfx bus, or null. At most MAX_VOICES play at
//                                         once: the oldest fades out when a newer one starts (spec 013, part D)
//   StudioSound.loop(key, make, level)    a sound that runs until stopLoop: make(out) builds it and returns a stop function;
//                                         fades in over about a second. loopLevel(key, level) changes its level smoothly
//   StudioSound.stopLoop(key)             fades it out over about a second
//   StudioSound.buffer(url)               a promise of a decoded AudioBuffer, or null if it can't load (cached)
//   StudioSound.playBuffer(buf, out, gain, loop)  plays a decoded buffer into out; returns the source (or null)
//   StudioSound.media(url, out)           a long file (a song) streamed through an <audio> element into out:
//                                         {el, gain, play(), stop()}, or null
//   StudioSound.I                          small instruments for code-made sound: hz, env, osc, noise, musicBox, keys, bass,
//                                         kick, hat, snare, jingle (from the Sarah's Sim sound samples page, Dec 7, 2026)
(function () {
  var S = { ctx: null, MAX_VOICES: 4 };
  var ac = null, master = null, buses = {}, steps = { music: 6, sfx: 7 }, hidden = false, voices = [], loops = {}, bufs = {}, media = [];
  var AC = window.AudioContext || window.webkitAudioContext;

  function curve(step) { return Math.pow(Math.max(0, Math.min(10, step)) / 10, 2); }
  function setGain(g, v, tc) { try { var t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.setTargetAtTime(v, t, tc || .05); } catch (e) {} }

  S.unlock = function () {
    if (!AC) return;
    try {
      if (!ac) {
        // the iPhone's game-sound setting, set on purpose: quiet on silent, mixes with her own audio (spec 013, part A)
        try { if (navigator.audioSession) navigator.audioSession.type = 'ambient'; } catch (e) {}
        ac = S.ctx = new AC();
        master = ac.createGain(); master.gain.value = hidden ? 0 : 1; master.connect(ac.destination);
        // a soft room echo shared by music and sounds, as on the samples page
        var verb = ac.createConvolver(), len = Math.floor(ac.sampleRate * 2.2), ir = ac.createBuffer(2, len, ac.sampleRate);
        for (var ch = 0; ch < 2; ch++) { var d = ir.getChannelData(ch); for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3); }
        verb.buffer = ir; var vg = ac.createGain(); vg.gain.value = .22; verb.connect(vg); vg.connect(master);
        ['music', 'sfx', 'room'].forEach(function (n) { var b = ac.createGain(); b.connect(master); if (n !== 'room') b.connect(verb); buses[n] = b; });
        apply();
        if (ac.addEventListener) ac.addEventListener('statechange', function () { /* resumed by the next tap */ });
      }
      if (ac.state !== 'running' && !hidden) ac.resume().catch(function () {});
    } catch (e) { ac = S.ctx = null; }
  };
  // ready to schedule: a context that isn't closed, on a page she's looking at (one still starting up from the first tap
  // plays what was scheduled as soon as it runs)
  S.ready = function () { return !!(ac && ac.state !== 'closed' && !hidden); };
  S.bus = function (n) { return ac ? buses[n] || null : null; };
  function apply() {
    if (!ac) return;
    setGain(buses.music, curve(steps.music) * .75);
    setGain(buses.sfx, curve(steps.sfx) * .9);
    setGain(buses.room, curve(steps.sfx) * .9);
  }
  S.setVolume = function (n, step) { steps[n === 'sounds' ? 'sfx' : n] = step; apply(); };
  S.volume = function (n) { return steps[n === 'sounds' ? 'sfx' : n]; };

  // short sounds: each gets its own gain on the sfx bus; at most MAX_VOICES at once, the oldest fades out
  S.voice = function (dur) {
    if (!S.ready() || steps.sfx <= 0) return null;
    try {
      var now = ac.currentTime;
      voices = voices.filter(function (v) { return v.end > now; });
      while (voices.length >= S.MAX_VOICES) { var old = voices.shift(); setGain(old.g, 0, .02); }
      var g = ac.createGain(); g.connect(buses.sfx);
      voices.push({ g: g, end: now + (dur || 1) });
      setTimeout(function () { try { g.disconnect(); } catch (e) {} }, ((dur || 1) + 1.5) * 1000);
      return g;
    } catch (e) { return null; }
  };

  // loops: fire, candles, purring, the sizzle, the mower and the vacuum, started and stopped by the game each frame
  S.loop = function (key, make, level, bus) {
    if (!ac) return;
    var L = loops[key];
    if (L) { if (level !== undefined && Math.abs(level - L.level) > .01) { L.level = level; setGain(L.out, level, .25); } return; }
    if (!S.ready()) return;
    try {
      var out = ac.createGain(); out.gain.value = 0; out.connect(buses[bus || 'sfx']);
      var stop = make(out, ac.currentTime);
      L = loops[key] = { out: out, stop: stop, level: level === undefined ? 1 : level };
      setGain(L.out, L.level, .3);   // in over about a second
    } catch (e) { delete loops[key]; }
  };
  S.looping = function (key) { return !!loops[key]; };
  S.loopKeys = function () { return Object.keys(loops); };
  S.stopLoop = function (key) {
    var L = loops[key]; if (!L) return; delete loops[key];
    setGain(L.out, 0, .3);   // out over about a second
    setTimeout(function () { try { if (L.stop) L.stop(); L.out.disconnect(); } catch (e) {} }, 1600);
  };

  // files: short ones decoded once and kept; long ones streamed through an <audio> element
  S.buffer = function (url) {
    if (bufs[url]) return bufs[url];
    if (!ac || !window.fetch) return Promise.resolve(null);
    bufs[url] = fetch(url).then(function (r) { if (!r.ok) throw new Error('missing'); return r.arrayBuffer(); })
      .then(function (ab) { return new Promise(function (ok, no) { var p = ac.decodeAudioData(ab, ok, no); if (p && p.then) p.then(ok, no); }); })
      .catch(function () { return null; });
    return bufs[url];
  };
  S.playBuffer = function (buf, out, gain, loop) {
    if (!buf || !out || !ac) return null;
    try { var s = ac.createBufferSource(); s.buffer = buf; s.loop = !!loop; var g = ac.createGain(); g.gain.value = gain === undefined ? 1 : gain; s.connect(g); g.connect(out); s.start(); return s; } catch (e) { return null; }
  };
  S.media = function (url, out) {
    if (!ac || !out) return null;
    try {
      var el = new Audio(); el.preload = 'auto'; el.src = url; el.crossOrigin = 'anonymous';
      var src = ac.createMediaElementSource(el), g = ac.createGain(); src.connect(g); g.connect(out);
      var m = { el: el, gain: g, ended: false, failed: false, paused: false };
      el.addEventListener('ended', function () { m.ended = true; });
      el.addEventListener('error', function () { m.failed = true; });
      m.play = function () { var p = el.play(); if (p && p.catch) p.catch(function () { m.failed = true; }); };
      m.stop = function () { try { el.pause(); el.removeAttribute('src'); el.load(); src.disconnect(); g.disconnect(); } catch (e) {} media = media.filter(function (x) { return x !== m; }); };
      media.push(m);
      return m;
    } catch (e) { return null; }
  };

  // leaving and coming back (spec 013, part A): fade out and stop; resume and fade in, the song carrying on where it was
  function leave() {
    if (hidden) return; hidden = true;
    if (!ac) return;
    setGain(master, 0, .12);
    media.forEach(function (m) { if (!m.el.paused) { m.paused = true; try { m.el.pause(); } catch (e) {} } });
    setTimeout(function () { if (hidden && ac) ac.suspend().catch(function () {}); }, 450);
  }
  function back() {
    if (!hidden) return; hidden = false;
    if (!ac) return;
    ac.resume().catch(function () {});
    media.forEach(function (m) { if (m.paused) { m.paused = false; m.play(); } });
    setGain(master, 1, .3);
  }
  document.addEventListener('visibilitychange', function () { if (document.hidden) leave(); else back(); });
  window.addEventListener('pagehide', leave);
  window.addEventListener('pageshow', function () { if (!document.hidden) back(); });
  // a call or another app took the sound: the next tap brings it back
  ['pointerdown', 'touchend', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (ac && !hidden && ac.state !== 'running') ac.resume().catch(function () {}); }, true); });

  // ---------- instruments (from the sound samples page) ----------
  var noiseBuf = null;
  var I = S.I = {
    hz: function (n) { return 440 * Math.pow(2, (n - 69) / 12); },
    noise: function () {
      if (!noiseBuf) { noiseBuf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate); var d = noiseBuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      var s = ac.createBufferSource(); s.buffer = noiseBuf; s.loop = true; return s;
    },
    env: function (t, a, peak, dec, g) { g = g || ac.createGain(); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + a + dec); return g; },
    osc: function (type, f, t, dur, out, g) { var o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f, t); o.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .05); return o; },
    musicBox: function (n, t, v, out) {
      var f = I.hz(n); v = v || .22;
      I.osc('sine', f, t, 1.6, out, I.env(t, .003, v, 1.5)); I.osc('sine', f * 4, t, .4, out, I.env(t, .002, v * .18, .35)); I.osc('sine', f * 2, t, .9, out, I.env(t, .003, v * .25, .8));
    },
    keys: function (n, t, v, dur, out) {
      var f = I.hz(n); v = v || .12; dur = dur || 1.6; var g = I.env(t, .01, v, dur);
      var c = ac.createOscillator(), m = ac.createOscillator(), mg = ac.createGain(); c.frequency.value = f; m.frequency.value = f;
      mg.gain.setValueAtTime(f * 1.6, t); mg.gain.exponentialRampToValueAtTime(f * .05, t + .6); m.connect(mg); mg.connect(c.frequency);
      var lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2200; c.connect(lp); lp.connect(g); g.connect(out);
      c.start(t); m.start(t); c.stop(t + dur + .1); m.stop(t + dur + .1);
    },
    bass: function (n, t, dur, out, v) {
      var g = I.env(t, .02, v || .2, dur), lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 400;
      var o = ac.createOscillator(); o.type = 'triangle'; o.frequency.value = I.hz(n); o.connect(lp); lp.connect(g); g.connect(out); o.start(t); o.stop(t + dur + .1);
    },
    kick: function (t, out, v) { var o = ac.createOscillator(), g = I.env(t, .004, v || .5, .35); o.frequency.setValueAtTime(110, t); o.frequency.exponentialRampToValueAtTime(42, t + .25); o.connect(g); g.connect(out); o.start(t); o.stop(t + .45); },
    hat: function (t, out, v) { var s = I.noise(), hp = ac.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 7000; var g = I.env(t, .002, v || .05, .06); s.connect(hp); hp.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + .1); },
    snare: function (t, out, v) { var s = I.noise(), bp = ac.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1800; bp.Q.value = .7; var g = I.env(t, .005, v || .12, .22); s.connect(bp); bp.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + .3); },
    jingle: function (t, out, v) { for (var i = 0; i < 3; i++) { var f = 5200 + Math.random() * 2600; I.osc('sine', f, t + i * .012, .25, out, I.env(t + i * .012, .001, (v || .025), .22)); } }
  };
  Object.defineProperty(S, 'now', { get: function () { return ac ? ac.currentTime : 0; } });
  window.StudioSound = S;
})();
