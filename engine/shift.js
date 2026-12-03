// Studio shift: places that don't stay put, for every game (rooms that change, doors that lead somewhere else, loops,
// scenes out of order, garbled words). Set Dec 2, 2026 from Black Lantern spec 026 (reality shift tools). Knows
// nothing about any game: the game keeps one plain object (the "shift store") in its save and asks this what to do.
//
//   StudioShift.fresh()                       a new store: {maps:{}, loops:{}, early:{}, back:{}}
//   StudioShift.state(S, map)                 that map's state ('a' unless set); StudioShift.set(S, map, state)
//   StudioShift.exit(S, table, map, key)      where exit `key` on `map` leads now, or null. table[map][key] is
//       {to, x, y, dir, wrong, back, oneWay, loop, out, states:{stateName: {...overrides}}}. An exit marked back leads
//       to where the party came in through a wrong door, if it did. The answer is a fresh object; nothing is changed.
//   StudioShift.went(S, from, e)              call after taking exit e from {map, x, y, dir}: a wrong door remembers
//                                             the way back (S.back[e.to])
//   StudioShift.lap(S, id, max)               one more time round loop id -> {lap, broke}; it breaks on lap max (3)
//   StudioShift.breakLoop(S, id), broken(S, id)
//   StudioShift.early(S, id), settle(S, id), isEarly(S, id), settled(S, id)   a scene played before its cause
//   StudioShift.garble(text, seed)            the same text with its letters scrambled (spaces, digits and marks kept)
//   StudioShift.walk(spec)                    the never-stranded check -> problems as sentences ([] when fine):
//       spec: {states:{map:[names]}, maps:[every map], hub, goals:[maps], exits:(combo) => [[from, to], ...]}
//       In every mix of map states, every place the party can reach from the hub must reach a goal and the hub.
(function () {
  function fresh() { return { maps: {}, loops: {}, early: {}, back: {} }; }
  function fix(S) { if (!S || typeof S !== 'object') S = fresh(); ['maps', 'loops', 'early', 'back'].forEach(function (k) { if (!S[k] || typeof S[k] !== 'object') S[k] = {}; }); return S; }
  function state(S, map) { return (S && S.maps && S.maps[map]) || 'a'; }
  function set(S, map, st) { fix(S).maps[map] = st; return S; }
  function copy(o) { var r = {}; for (var k in o) if (k !== 'states') r[k] = o[k]; return r; }
  function exit(S, table, map, key) {
    var t = table && table[map] && table[map][key]; if (!t) return null;
    var e = copy(t), st = state(S, map);
    if (t.states && t.states[st]) { var o = t.states[st]; for (var k in o) e[k] = o[k]; }
    if (e.back && S && S.back && S.back[map]) { var b = S.back[map]; e.to = b.map; e.x = b.x; e.y = b.y; e.dir = b.dir; e.returning = true; }
    return e;
  }
  var OPP = { up: 'down', down: 'up', left: 'right', right: 'left' };
  function went(S, from, e) {
    S = fix(S);
    if (e && e.wrong) S.back[e.to] = { map: from.map, x: from.x, y: from.y, dir: OPP[from.dir] || from.dir };  // facing back the way you came
    if (e && e.returning) delete S.back[from.map];
    return S;
  }
  function lap(S, id, max) {
    S = fix(S); var L = S.loops[id] || (S.loops[id] = { laps: 0, broke: false });
    if (L.broke) return { lap: L.laps, broke: true };
    L.laps++; if (L.laps >= (max || 3)) L.broke = true;
    return { lap: L.laps, broke: L.broke };
  }
  function breakLoop(S, id) { S = fix(S); var L = S.loops[id] || (S.loops[id] = { laps: 0, broke: false }); L.broke = true; return S; }
  function broken(S, id) { return !!(S && S.loops && S.loops[id] && S.loops[id].broke); }
  function early(S, id) { S = fix(S); if (!S.early[id]) S.early[id] = 'early'; return S; }
  function settle(S, id) { S = fix(S); S.early[id] = 'settled'; return S; }
  function isEarly(S, id) { return !!(S && S.early && S.early[id] === 'early'); }
  function settled(S, id) { return !!(S && S.early && S.early[id] === 'settled'); }
  var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  function garble(text, seed) {
    var s = (seed | 0) * 2654435761 >>> 0, out = '';
    for (var i = 0; i < text.length; i++) {
      var ch = text[i]; s = (s * 1103515245 + 12345) >>> 0;
      if (/[A-Za-z]/.test(ch) && (s >>> 16) % 3) { var c = ABC[(s >>> 8) % 26]; out += ch === ch.toLowerCase() ? c.toLowerCase() : c; }
      else out += ch;
    }
    return out;
  }
  function combos(states) {
    var maps = Object.keys(states || {}), out = [{}];
    maps.forEach(function (m) { var next = []; out.forEach(function (c) { (states[m] || ['a']).forEach(function (st) { var d = {}; for (var k in c) d[k] = c[k]; d[m] = st; next.push(d); }); }); out = next; });
    return out;
  }
  function reach(edges, from) {
    var seen = {}, todo = [from]; seen[from] = 1;
    while (todo.length) { var m = todo.pop(); edges.forEach(function (e) { if (e[0] === m && !seen[e[1]]) { seen[e[1]] = 1; todo.push(e[1]); } }); }
    return seen;
  }
  function walk(spec) {
    var bad = [];
    combos(spec.states).forEach(function (c) {
      var edges = spec.exits(c) || [], fromHub = reach(edges, spec.hub), tag = Object.keys(c).map(function (k) { return k + ':' + c[k]; }).join(' ') || 'no shifts';
      Object.keys(fromHub).forEach(function (m) {
        var r = reach(edges, m);
        if (!r[spec.hub]) bad.push('[' + tag + '] from ' + m + ' there is no way back to ' + spec.hub);
        if (!(spec.goals || []).some(function (g) { return r[g]; })) bad.push('[' + tag + '] from ' + m + ' there is no way to the next goal (' + (spec.goals || []).join(', ') + ')');
      });
    });
    return bad;
  }
  window.StudioShift = { fresh: fresh, fix: fix, state: state, set: set, exit: exit, went: went, lap: lap, breakLoop: breakLoop, broken: broken, early: early, settle: settle, isEarly: isEarly, settled: settled, garble: garble, walk: walk };
})();
