// StudioCache: a cache of drawn canvases (or anything with a size) that forgets the least recently used entry once it holds
// more than its limit in pixels. Any game can use it. iPhone Safari closes a page that holds too much canvas memory, which
// looks like the game crashing; a canvas costs 4 bytes a pixel, so the limits are counted in pixels, not entries.
//
//   var C = StudioCache.make('art.paint', 16e6)   a cache that holds at most 16 million pixels
//   C.get(key)            the value, or undefined (a hit moves it to the front)
//   C.set(key, v, px)     keeps v; px is its size in pixels (left out: v.width * v.height, or 1)
//   C.del(key), C.clear(), C.px (pixels held now), C.peak (the most it has held), C.n (entries)
//   StudioCache.all       every cache made, by name, for the checks and a memory report
//   StudioCache.px()      pixels held by every cache together; StudioCache.peak, the most ever held together
(function () {
  var all = {}, total = 0, peak = 0;
  function sizeOf(v) { return v && v.width && v.height ? v.width * v.height : 1; }
  function make(name, limit) {
    var map = new Map(), C = { name: name, limit: limit, px: 0, peak: 0, n: 0, evicted: 0 };
    function drop(k) { var e = map.get(k); if (!e) return; map.delete(k); C.px -= e.px; total -= e.px; C.n--; }
    C.get = function (k) { var e = map.get(k); if (!e) return undefined; map.delete(k); map.set(k, e); return e.v; };
    C.has = function (k) { return map.has(k); };
    C.set = function (k, v, px) {
      drop(k);
      var e = { v: v, px: px === undefined ? sizeOf(v) : px };
      map.set(k, e); C.px += e.px; total += e.px; C.n++;
      // forget the oldest until it fits again (never the one just kept)
      while (C.px > C.limit && map.size > 1) { var first = map.keys().next().value; if (first === k) break; drop(first); C.evicted++; }
      if (C.px > C.peak) C.peak = C.px;
      if (total > peak) { peak = total; API.peak = peak; }
      return v;
    };
    C.del = drop;
    C.clear = function () { map.forEach(function (e, k) { drop(k); }); };
    C.keys = function () { return Array.from(map.keys()); };
    all[name] = C;
    return C;
  }
  var API = { make: make, all: all, peak: 0, px: function () { return total; } };
  if (typeof window !== 'undefined') window.StudioCache = API;
})();
