// Life After: zombies and fights on the map (spec 003, 1 to 8): turns, the four kinds, how a zombie chooses its move,
// its attacks, your attacks with every weapon and gun, noise rings, sight cones and the next-step marks' plans.
// Rules only; src/fight-draw.js draws them. Line of sight is shared (engine/sight.js). window.LAF.
//
//   var Z = LAF.make(C)   C: {run(), town(), sec(), here(), me, dark(), dice(), toast(), note(id, text), trait(id), V,
//                             bag(), take1(id), count(id), has(id), lit(), abs()}
//   Z.ensure(away)        places each section's zombies from the seed the first time (away: keep them off this tile)
//   Z.inSpace()           the zombies in the space you're in (outside, or inside this place)
//   Z.turn(ring, why)     one turn of the world after your action: your noise ring first, then every zombie within
//                         20 tiles acts (the rest every 10th turn). Returns {hits: [...], saw: zombie, heard: n}
//   Z.target()            what A would hit now: {z, gun, chance, sure, reach, why} or null
//   Z.attack()            you swing or shoot at the target: {ring, min, killed} or null
//   Z.reload()            fill the gun in your hand from your rounds
//   Z.shove(z)            push it back a tile (Melee 3)
//   Z.near(r)             zombies within r tiles of you, in your space, that you can see
//   Z.bodyAt(x, y)        a killed one's body on that tile, in your space
(function () {
  var IT = LAI.ITEMS, DIRS = StudioMove.DIRS;
  // spec 003, 5: [damage low, high, reach, noise ring, wear in hits, to-hit bonus]
  var MELEE = {
    fists: [3, 5, 1, 2, 0, 0], knife: [6, 9, 1, 2, 25, 0], bat: [10, 14, 1, 3, 40, 0], nailbat: [13, 17, 1, 3, 35, 0], pipe: [11, 15, 1, 3, 70, 0],
    fireaxe: [16, 22, 1, 4, 60, 0], machete: [11, 15, 1, 2, 45, 0], hatchet: [10, 14, 1, 3, 45, 0], golfclub: [9, 13, 2, 3, 20, 0],
    shovel: [9, 12, 1, 3, 60, 0], hockey: [7, 10, 1, 3, 25, 10], cleaver: [14, 18, 1, 2, 20, 0], crowbar: [7, 10, 1, 3, 80, 0],
    // not in spec 003's table: the pitchfork is in items.md with the longest reach (Claude's call: a golf club's reach, a pipe's hit)
    pitchfork: [10, 14, 2, 3, 40, 0]
  };
  // [damage low, high, range, shots]
  var GUNS = { revolver: [30, 40, 5, 6], pistol: [22, 30, 6, 15], rifle: [45, 60, 10, 4], shotgun: [30, 40, 3, 5] };
  var HP = { sham: [24, 34], fresh: [20, 28], crawl: [12, 18], frozen: [24, 34] };
  var TOUGH = { gentle: 0.8, standard: 1, harsh: 1.3 };
  var HIT_PRESET = { gentle: 10, standard: 0, harsh: -10 };
  var ROLES = ['mail', 'nurse', 'farmer', 'cook', 'kid', 'business', 'trucker', 'church'];
  // what each one carried (spec 003, 2: their outfit hints at their loot): 0 to 1 items
  var CARRY = {
    mail: ['soda', 'photo', 'chocolate'], nurse: ['bandage', 'painkillers', 'alcohol'], farmer: ['seeds', 'jerky', 'lighter'],
    cook: ['knife', 'beans', 'cleaver'], kid: ['chocolate', 'drawing', 'cards'], business: ['cigarettes', 'whiskey', 'photo'],
    trucker: ['jerky', 'lighter', 'cigarettes'], church: ['photo', 'water', 'chocolate']
  };

  function make(C) {
    var Z = {};
    function run() { return C.run(); }
    function zs() { return run().zeds; }
    function T() { return run().town; }
    function dist(ax, ay, bx, by) { var dx = ax - bx, dy = ay - by; return Math.sqrt(dx * dx + dy * dy); }
    function man(ax, ay, bx, by) { return Math.abs(ax - bx) + Math.abs(ay - by); }
    // a zombie's or your place on the section's grid: inside a building counts as its door
    function secPos(sec, inn, x, y) { if (inn < 0) return [x, y]; var p = C.town()[sec].places[inn]; return [p.door.x, p.door.y]; }
    function meIn() { return T().inside; }
    function mePos() { return secPos(T().sec, T().inside, C.me.x, C.me.y); }

    // ---- placing them (spec 003, 2) ----
    function hp(k, r) { var h = HP[k], t = TOUGH[run().preset] || 1; return Math.round((h[0] + r.int(h[1] - h[0] + 1)) * t); }
    function newZ(r, sec, inn, x, y, kind) {
      var k = kind || (r.int(10) === 0 ? 'crawl' : r.int(6) === 0 ? 'fresh' : 'sham');
      if (inn >= 0 && k === 'crawl') k = 'sham';
      var z = { id: zs().next++, k: k, sec: sec, in: inn, x: x, y: y, d: ['up', 'down', 'left', 'right'][r.int(4)], role: ROLES[r.int(8)], v: r.int(1 << 16), t: r.int(3), aw: 0, tx: null };
      z.hp = z.max = hp(k === 'frozen' ? 'sham' : k, r);
      return z;
    }
    function openOut(S, x, y) { return LAT.passOut(S, x, y) && !S.doorAt[y * 60 + x] && !S.spotAt[y * 60 + x]; }
    function openIn(ins, x, y) { return LAT.passIn(ins, x, y) && !ins.spotAt[y * ins.W + x] && !(ins.exit.x === x && ins.exit.y === y); }
    function place(sec, away) {
      var S = C.town()[sec], r = StudioSeed.stream(StudioSeed.hash(run().seed + ':zeds:' + sec)), list = [], n = 25 + r.int(6);
      var taken = {}, wake = sec === 'houses' ? C.town().houses.wake.place : -1;
      var far = function (x, y, inn) { if (!away || away.sec !== sec) return true; var a = secPos(sec, away.in, away.x, away.y), b = secPos(sec, inn, x, y); return dist(a[0], a[1], b[0], b[1]) >= 10 && !(inn >= 0 && inn === away.in); };
      // about a third stand still indoors by day and come out at dusk
      var indoors = Math.round(n / 3), guard = 0;
      while (list.length < indoors && guard++ < 400) {
        var pi = r.int(S.places.length), p = S.places[pi]; if (pi === wake) continue;
        var ins = p.inside, x = 1 + r.int(ins.W - 2), y = 2 + r.int(ins.H - 3), key = pi + ':' + x + ':' + y;
        if (!openIn(ins, x, y) || taken[key] || !far(x, y, pi)) continue;
        taken[key] = 1; var z = newZ(r, sec, pi, x, y); z.night = 1; z.home = pi; list.push(z);
      }
      guard = 0;
      while (list.length < n && guard++ < 4000) {
        var ox = 1 + r.int(58), oy = 1 + r.int(58), k2 = '-1:' + ox + ':' + oy;
        if (!openOut(S, ox, oy) || taken[k2] || !far(ox, oy, -1)) continue;
        taken[k2] = 1; list.push(newZ(r, sec, -1, ox, oy));
      }
      // winter: about half the shamblers outside are frozen where they stand (spec 003, 2)
      if (run().season === 'Winter') list.forEach(function (z) { if (z.in < 0 && z.k === 'sham' && r.int(2)) z.k = 'frozen'; });
      return list;
    }
    Z.fresh = function () { return { next: 1, list: [], bodies: [], turn: 0, placed: {}, day: run().clock.day, dusk: 0, seenAt: {} }; };
    // one more of them, where o says (the checks and the look screenshots use this): o = {sec, in, x, y, k, ...}
    Z.spawn = function (o) { var z = newZ(C.dice(), o.sec, o.in, o.x, o.y, o.k); Object.assign(z, o); zs().list.push(z); return z; };
    Z.ensure = function (away) {
      if (!run().zeds) run().zeds = Z.fresh();
      if (zs().peace) return;
      ['houses', 'strip'].forEach(function (sec) { if (!zs().placed[sec]) { zs().placed[sec] = 1; zs().list = zs().list.concat(place(sec, away)); } });
    };
    Z.inSec = function () { var s = T().sec; return zs().list.filter(function (z) { return z.sec === s; }); };
    Z.inSpace = function () { var s = T().sec, i = T().inside; return zs().list.filter(function (z) { return z.sec === s && z.in === i; }); };
    Z.at = function (x, y) { var s = T().sec, i = T().inside; for (var n = 0, L = zs().list; n < L.length; n++) { var z = L[n]; if (z.sec === s && z.in === i && z.x === x && z.y === y) return z; } return null; };
    function zAt(sec, inn, x, y, not) { for (var n = 0, L = zs().list; n < L.length; n++) { var z = L[n]; if (z !== not && z.sec === sec && z.in === inn && z.x === x && z.y === y) return z; } return null; }

    // ---- what blocks sight and steps (spec 003, 7: walls and closed doors) ----
    var G = LAT.G, F = LAT.F;
    function blocker(sec, inn) {
      var S = C.town()[sec];
      if (inn < 0) return function (x, y) { if (x < 0 || y < 0 || x >= 60 || y >= 60) return true; var g = S.g[y * 60 + x]; return g === G.BUILD || g === G.TREE || g === G.HEDGE; };
      var ins = S.places[inn].inside;
      return function (x, y) { if (x < 0 || y < 0 || x >= ins.W || y >= ins.H) return true; var t = ins.t[y * ins.W + x]; return t === F.WALL || t === F.BACK || t === F.IDOOR && !(C.me.x === x && C.me.y === y && T().inside === inn); };
    }
    Z.blocker = blocker;
    function lockedDoor(sec, inn, x, y) {
      var S = C.town()[sec], L = -1;
      if (inn < 0) { var dp = S.doorAt[y * 60 + x]; if (dp) L = S.places[dp - 1].lock; }
      else { var ins = S.places[inn].inside, di = ins.doorAt[y * ins.W + x]; if (di) L = ins.doors[di - 1].lock; }
      return L >= 0 && !T().locks[S.locks[L].id];
    }
    // can a zombie step here? (never onto you, another zombie, a wall or a locked door)
    function walk(z, x, y) {
      var S = C.town()[z.sec];
      if (z.in < 0) { if (!LAT.passOut(S, x, y) || S.spotAt[y * 60 + x]) return false; }
      else { var ins = S.places[z.in].inside; if (!LAT.passIn(ins, x, y) || ins.spotAt[y * ins.W + x]) return false; }
      if (lockedDoor(z.sec, z.in, x, y)) return false;
      // the hideout's builds and boards (spec 004)
      if (C.solid && C.solid(z.sec, z.in, x, y, 'z')) return false;
      if (T().sec === z.sec && T().inside === z.in && C.me.x === x && C.me.y === y) return false;
      return !zAt(z.sec, z.in, x, y, z);
    }

    // ---- speed (spec 003, 2) ----
    function moves(z) {
      if (z.k === 'frozen') return false;
      if (z.k === 'fresh') return true;
      if (z.k === 'crawl') return z.t % 2 === 0;
      var h = run().clock.min / 60, season = run().season;
      if (season === 'Summer' && h >= 12 && h < 18) return true;
      if (season === 'Winter' && z.in < 0) return z.t % 3 === 0;
      return z.t % 3 !== 2;
    }

    // ---- sight (spec 003, 7) ----
    function sightRange() {
      var dark = C.dark() > 0.5, r = dark ? 3 : 6;
      if (dark && C.lit()) r = 10;
      else if (dark && run().surv.fx.cig > 0) r = Math.max(r, 5);
      return r;
    }
    Z.sightRange = sightRange;
    function seesYou(z) {
      if (z.k === 'frozen' || z.down > 0) return false;
      if (z.sec !== T().sec || z.in !== T().inside) return false;
      return StudioSight.sees({ x: z.x, y: z.y, dir: z.d, range: sightRange(), deg: 90 }, C.me.x, C.me.y, blocker(z.sec, z.in));
    }
    Z.seesYou = seesYou;
    Z.cone = function (z) { return StudioSight.cone({ x: z.x, y: z.y, dir: z.d, range: C.dark() > 0.5 ? 3 : 6, deg: 90 }, blocker(z.sec, z.in)); };
    // can you see it? By day within 9 tiles in a clear line; at night only in your own light. A crawler only within 2.
    Z.visible = function (z) {
      if (z.sec !== T().sec || z.in !== T().inside) return false;
      var d = dist(z.x, z.y, C.me.x, C.me.y);
      if (z.k === 'crawl' && d > 2.3) return false;
      if (T().inside < 0 && C.dark() > 0.5) {
        var r = C.lightR();
        if (d > r + 0.5 && !(C.flash() && StudioSight.inCone({ x: C.me.x, y: C.me.y, dir: C.me.dir, range: 7.5, deg: 70 }, z.x, z.y))) return false;
      } else if (d > 9.5) return false;
      return StudioSight.clear(C.me.x, C.me.y, z.x, z.y, blocker(z.sec, z.in));
    };

    // ---- noise (spec 003, 6) ----
    // A ring of r tiles from where you are. Night +2, drunk +2; from inside a building it's 2 smaller past the walls.
    Z.ring = null;
    function emit(r, src) {
      if (r <= 0) return 0;
      var heard = 0;
      zs().list.forEach(function (z) {
        if (z.sec !== src.sec || z.k === 'frozen') return;
        var ok;
        // a ring reaches every tile within it, as drawn (mockup 10); but the sneak's ring of 1 is quiet and wakes nobody,
        // even beside you, so you can creep up behind one for the sure kill (mockup 10, night; spec 003, 5)
        if (r < 2) return;
        if (z.in === src.in) ok = dist(z.x, z.y, src.x, src.y) <= r + 0.5;
        else {
          var a = secPos(src.sec, src.in, src.x, src.y), b = secPos(z.sec, z.in, z.x, z.y), lose = (src.in >= 0 ? 2 : 0) + (z.in >= 0 ? 2 : 0);
          ok = dist(a[0], a[1], b[0], b[1]) <= r - lose + 0.5;
        }
        // a noise is remembered: it walks to where it came from, even if it can't move this turn (spec 003, 7)
        if (ok) { z.heard = { in: src.in, x: src.x, y: src.y }; z.hT = zs().turn; z.tx = z.heard; heard++; }
      });
      return heard;
    }
    Z.emit = function (r, src) { return emit(r, src); };
    // night makes every ring 2 bigger (spec 003, 6), except the sneak's ring of 1, which mockup 10 shows staying 1 at
    // night (a question for Keegan); drunk adds 2 to every ring
    Z.ringSize = function (base) { if (!base) return 0; return base + (C.dark() > 0.5 && base > 1 ? 2 : 0) + C.V.ringAdd(); };

    // ---- moving (spec 003, 3) ----
    // a walk-distance map from you, in your space, so a zombie that sees you comes around furniture and walls
    var field = null;
    function buildField() {
      var sec = T().sec, inn = T().inside, S = C.town()[sec], W = inn < 0 ? 60 : S.places[inn].inside.W, H = inn < 0 ? 60 : S.places[inn].inside.H;
      var d = new Int16Array(W * H).fill(-1), q = [[C.me.x, C.me.y]], i = 0;
      d[C.me.y * W + C.me.x] = 0;
      var probe = { sec: sec, in: inn };
      while (i < q.length) {
        var c = q[i++], cd = d[c[1] * W + c[0]]; if (cd >= 26) continue;
        for (var k in DIRS) {
          var nx = c[0] + DIRS[k][0], ny = c[1] + DIRS[k][1]; if (nx < 0 || ny < 0 || nx >= W || ny >= H || d[ny * W + nx] >= 0) continue;
          var ok = inn < 0 ? LAT.passOut(S, nx, ny) && !S.spotAt[ny * 60 + nx] && !S.doorAt[ny * 60 + nx] : LAT.passIn(S.places[inn].inside, nx, ny) && !S.places[inn].inside.spotAt[ny * W + nx];
          if (!ok || lockedDoor(sec, inn, nx, ny) || C.solid && C.solid(sec, inn, nx, ny, 'z')) continue;
          d[ny * W + nx] = cd + 1; q.push([nx, ny]);
        }
      }
      field = { sec: sec, in: inn, W: W, H: H, d: d };
    }
    function stepToward(z, gx, gy, useField) {
      var useF = useField && field && field.sec === z.sec && field.in === z.in && field.d[z.y * field.W + z.x] >= 0;
      var cur = useF ? field.d[z.y * field.W + z.x] : dist(z.x, z.y, gx, gy), best = null, bs = 1e9;
      // a fixed order per zombie, so the next-step mark shows exactly the step it will take
      var order = ['up', 'right', 'down', 'left', 'up', 'right', 'down'].slice(z.id % 4, z.id % 4 + 4);
      order.forEach(function (k) {
        var nx = z.x + DIRS[k][0], ny = z.y + DIRS[k][1];
        if (!walk(z, nx, ny)) return;
        var s;
        if (useF) { var fd = field.d[ny * field.W + nx]; s = fd < 0 ? 999 : fd; } else s = dist(nx, ny, gx, gy);
        if (s < bs) { bs = s; best = k; }
      });
      if (!best || bs >= 999) return null;
      // never a step away; with no map to follow, a sideways slide round a corner is fine
      if (useF ? bs >= cur : bs > cur + 0.75) return null;
      return best;
    }
    // the goal in its own space: where it's headed, through a door when that's in another space
    function goalIn(z, g) {
      if (g.in === z.in) return [g.x, g.y];
      var S = C.town()[z.sec];
      if (z.in >= 0) { var ex = S.places[z.in].inside.exit; return [ex.x, ex.y]; }
      var p = S.places[g.in]; return [p.door.x, p.door.y];
    }
    function cross(z) {
      var S = C.town()[z.sec];
      if (z.in >= 0) {
        var p = S.places[z.in], ex = p.inside.exit;
        if (z.x === ex.x && z.y === ex.y) { var ox = p.door.x, oy = p.door.y + 1; if (!zAt(z.sec, -1, ox, oy) && !(T().sec === z.sec && T().inside < 0 && C.me.x === ox && C.me.y === oy)) { z.in = -1; z.x = ox; z.y = oy; z.d = 'down'; z.jump = 1; } }
        return;
      }
      var dp = S.doorAt[z.y * 60 + z.x];
      if (dp) { var q = S.places[dp - 1], ix = q.inside.exit.x, iy = q.inside.exit.y - 1; if (!zAt(z.sec, dp - 1, ix, iy) && !(T().sec === z.sec && T().inside === dp - 1 && C.me.x === ix && C.me.y === iy)) { z.in = dp - 1; z.x = ix; z.y = iy; z.d = 'up'; z.jump = 1; } }
    }
    // the move it would make now (spec 003, 3): you, a noise, the last place it saw or heard, or a wander
    function choose(z, dry) {
      var sees = seesYou(z), turn = zs().turn;
      if (sees) return { k: 'you', g: { in: T().inside, x: C.me.x, y: C.me.y }, field: true };
      // one that got into your hideout in an attack knows where you are, and finds its way round the walls (spec 004, 6)
      if (z.atk && z.sec === T().sec && z.in === T().inside) return { k: 'you', g: { in: T().inside, x: C.me.x, y: C.me.y }, field: true };
      if (z.heard && turn - z.hT <= 1) return { k: 'noise', g: z.heard };
      if (z.tx) return { k: 'last', g: z.tx };
      if (z.home != null && z.night) {
        var dark = C.dark() > 0.5;
        if (dark && z.in >= 0) return { k: 'out', g: { in: -1, x: C.town()[z.sec].places[z.in].door.x, y: C.town()[z.sec].places[z.in].door.y + 3 } };
        if (!dark && z.in !== z.home) { var hp0 = C.town()[z.sec].places[z.home]; return { k: 'home', g: { in: z.home, x: hp0.inside.exit.x, y: hp0.inside.exit.y - 2 } }; }
        if (!dark) return { k: 'still' };
      }
      return { k: 'wander' };
    }
    function act(z, out) {
      z.t++;
      if (z.down > 0) { z.down--; return; }
      if (z.k === 'frozen') return;
      // one left standing still in your hideout waits until it sees you (spec 004, 6 and 7)
      if (z.still) { if (!seesYou(z)) return; z.still = 0; }
      var adj = z.sec === T().sec && z.in === T().inside && man(z.x, z.y, C.me.x, C.me.y) === 1;
      if (!moves(z)) { if (seesYou(z)) { z.aw = 1; z.tx = { in: T().inside, x: C.me.x, y: C.me.y }; face(z, C.me.x, C.me.y); } return; }
      // next to you at the start of its turn: it attacks, if it knows you're there (it sees you, or it was after you or a
      // noise); one that hasn't noticed you just carries on, so you can creep up behind it
      if (adj && (seesYou(z) || z.tx || z.grab)) { face(z, C.me.x, C.me.y); z.aw = 1; z.tx = { in: T().inside, x: C.me.x, y: C.me.y }; out.hits.push(bite(z)); return; }
      var c = choose(z);
      if (c.k === 'you') { if (!z.aw && !z.seen) out.saw = out.saw || z; z.aw = 1; z.seen = 1; z.tx = c.g; }
      else if (c.k === 'noise') { z.aw = 1; z.tx = c.g; }
      if (c.k === 'still') return;
      if (c.k === 'wander') {
        if (C.dice().int(3)) return;
        var k = ['up', 'down', 'left', 'right'][C.dice().int(4)], nx = z.x + DIRS[k][0], ny = z.y + DIRS[k][1];
        if (z.in < 0 && C.town()[z.sec].doorAt[ny * 60 + nx]) return;
        if (walk(z, nx, ny)) { trail(z); z.x = nx; z.y = ny; } z.d = k; return;
      }
      var gl = goalIn(z, c.g), st = stepToward(z, gl[0], gl[1], c.field);
      if (c.k === 'last' && z.in === c.g.in && z.x === c.g.x && z.y === c.g.y) { z.tx = null; return; }
      if (!st) {
        // stuck: a door or the way out may be right here
        if (z.in === c.g.in && man(z.x, z.y, gl[0], gl[1]) <= 1 && c.k !== 'you') z.tx = null;
        return;
      }
      var tx = z.x + DIRS[st][0], ty = z.y + DIRS[st][1];
      z.d = st;
      if (!walk(z, tx, ty)) return;
      trail(z); z.x = tx; z.y = ty;
      if (z.in >= 0 || C.town()[z.sec].doorAt[z.y * 60 + z.x]) {
        var wantOther = c.g.in !== z.in;
        if (wantOther) cross(z);
      }
      if (c.k === 'last' && z.in === c.g.in && z.x === c.g.x && z.y === c.g.y) z.tx = null;
    }
    function trail(z) { z.tr = (z.tr || []).concat([[z.x, z.y, z.in]]).slice(-4); }
    function face(z, x, y) { var dx = x - z.x, dy = y - z.y; z.d = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); }
    // its attack: 50% miss, 35% scratch, 15% bite (spec 003, 3)
    function bite(z) {
      var r = C.dice().next(), name = LAZA.ROLES[z.role].name.toLowerCase();
      if (r < 0.5) return { z: z, k: 'miss', text: 'The ' + name + ' grabs at you and misses.' };
      if (r < 0.85) { var d = C.V.hurt('scratch'); return { z: z, k: 'scratch', text: 'The ' + name + ' claws you. Health -' + d + '.' }; }
      var d2 = C.V.hurt('bite'); z.grab = 1; run().surv.fx.grab = z.id;
      return { z: z, k: 'bite', text: 'The ' + name + ' bites you. Health -' + d2 + '. It has hold of you.' };
    }
    Z.grabber = function () { var id = run().surv.fx.grab; if (!id) return null; var z = zs().list.filter(function (q) { return q.id === id; })[0]; if (!z || z.sec !== T().sec || z.in !== T().inside || man(z.x, z.y, C.me.x, C.me.y) > 1) { run().surv.fx.grab = 0; return null; } return z; };
    Z.letGo = function () { run().surv.fx.grab = 0; zs().list.forEach(function (z) { z.grab = 0; }); };

    // ---- one turn of the world (spec 003, 1) ----
    Z.turn = function (ring, opt) {
      opt = opt || {};
      var out = { hits: [], saw: null, heard: 0 };
      zs().turn++;
      var src = { sec: T().sec, in: T().inside, x: C.me.x, y: C.me.y };
      var r = ring ? Z.ringSize(ring) : 0;
      Z.ring = r ? { sec: src.sec, in: src.in, x: src.x, y: src.y, r: r, turn: zs().turn } : null;
      if (r) out.heard = emit(r, src);
      // the boombox, set down and on, rings 10 every turn where it stands
      boomboxes();
      buildField();
      var mp = mePos(), turn = zs().turn, sec = T().sec;
      zs().list.forEach(function (z) {
        z.aw = 0; z.px0 = z.x; z.py0 = z.y; z.in0 = z.in; z.jump = 0;
        if (z.sec !== sec) return;
        var p = secPos(z.sec, z.in, z.x, z.y), near = dist(p[0], p[1], mp[0], mp[1]) <= 20;
        if (near || (turn + z.id) % 10 === 0) act(z, out);
        if (z.heard && turn - z.hT <= 0) z.aw = 1;
      });
      Z.plans();
      return out;
    };
    // what a zombie in your space will do next turn if you stand still: step to a tile, or hit you (the next-step marks)
    Z.plans = function () {
      Z.inSpace().forEach(function (z) {
        z.plan = null;
        if (z.k === 'frozen' || z.down > 0) return;
        var t0 = z.t; z.t++; var mv = moves(z); z.t = t0;
        if (!mv) return;
        if (man(z.x, z.y, C.me.x, C.me.y) === 1 && (seesYou(z) || z.tx || z.grab)) { z.plan = { atk: 1, x: C.me.x, y: C.me.y }; return; }
        var c = choose(z, true);
        if (c.k === 'still' || c.k === 'wander') return;
        var gl = goalIn(z, c.g), st = stepToward(z, gl[0], gl[1], c.field);
        if (st) z.plan = { x: z.x + DIRS[st][0], y: z.y + DIRS[st][1], d: st };
      });
    };
    function boomboxes() {
      var t = T(), pre = t.sec + ':';
      for (var key in t.piles) {
        if (key.indexOf(pre) !== 0) continue;
        t.piles[key].forEach(function (it) {
          if (it.id === 'boombox' && it.on > 0) {
            it.on--; var xy = key.split(':'); emit(10, { sec: t.sec, in: +xy[1], x: +xy[2], y: +xy[3] });
            if (it.on <= 0) { it.on = 0; }
          }
        });
      }
    }
    // long waits and trips: the section drifts without a turn for every minute
    Z.drift = function (min) {
      var n = Math.min(40, Math.floor(min / 10)), sec = T().sec, out = { hits: [], saw: null };
      for (var i = 0; i < n; i++) { zs().turn++; zs().list.forEach(function (z) { if (z.sec === sec && (z.in !== T().inside || dist(z.x, z.y, C.me.x, C.me.y) > 20)) act(z, out); }); }
    };
    // dusk and dawn: the ones that stand indoors by day come out; far ones go straight to it
    Z.daylight = function () {
      var dark = C.dark() > 0.5, sec = T().sec, mp = mePos();
      zs().list.forEach(function (z) {
        if (z.home == null || !z.night || z.tx) return;
        var p = secPos(z.sec, z.in, z.x, z.y); if (z.sec === sec && dist(p[0], p[1], mp[0], mp[1]) <= 20) return;
        var S = C.town()[z.sec], hp0 = S.places[z.home];
        if (dark && z.in >= 0) { var spot = StudioMove.nearestOpen(hp0.door.x, hp0.door.y + 2, 60, 60, function (x, y) { return openOut(S, x, y) && !zAt(z.sec, -1, x, y); }); if (spot) { z.in = -1; z.x = spot[0]; z.y = spot[1]; } }
        if (!dark && z.in < 0) { var ins = hp0.inside, sp = StudioMove.nearestOpen(ins.exit.x, ins.exit.y - 2, ins.W, ins.H, function (x, y) { return openIn(ins, x, y) && !zAt(z.sec, z.home, x, y); }); if (sp) { z.in = z.home; z.x = sp[0]; z.y = sp[1]; } }
      });
    };
    // a new day: 2 to 4 fresh turns walk into each section from its edges (spec 003, 2); winter freezes, spring thaws
    Z.newDay = function () {
      var r = C.dice(), season = run().season;
      if (zs().peace) return;
      ['houses', 'strip'].forEach(function (sec) {
        var S = C.town()[sec], n = 2 + r.int(3);
        for (var i = 0, guard = 0; i < n && guard < 200; guard++) {
          var side = r.int(4), x = side === 0 ? 1 : side === 1 ? 58 : 1 + r.int(58), y = side === 2 ? 1 : side === 3 ? 58 : 1 + r.int(58);
          if (!openOut(S, x, y) || zAt(sec, -1, x, y)) continue;
          if (sec === T().sec && T().inside < 0 && dist(x, y, C.me.x, C.me.y) < 8) continue;
          var z = newZ(r, sec, -1, x, y, 'fresh'); z.tx = { in: -1, x: 20 + r.int(20), y: 20 + r.int(20) }; zs().list.push(z); i++;
        }
      });
      zs().list.forEach(function (z) {
        if (season === 'Winter' && z.in < 0 && z.k === 'sham' && r.int(2)) z.k = 'frozen';
        if (season !== 'Winter' && z.k === 'frozen') { z.thaw = (z.thaw || 0) + 1; if (z.thaw >= 1 + r.int(2)) z.k = 'sham'; }
      });
    };

    // ---- your attacks (spec 003, 5) ----
    function hand() { var b = C.bag().items; for (var i = 0; i < b.length; i++) if (b[i].hand) return b[i]; return null; }
    Z.hand = hand;
    // what you fight with: a broken arm can't use a 2-slot weapon or a gun, so it's fists
    function weapon() {
      var w = hand();
      if (!w) return { id: 'fists', it: null, m: MELEE.fists };
      var d = IT[w.id];
      if (C.V.arm() && (d.slots > 1 || d.gun)) return { id: 'fists', it: null, m: MELEE.fists, arm: 1 };
      if (d.gun) { if (!GUNS[w.id]) return { id: 'fists', it: null, m: MELEE.fists }; return { id: w.id, it: w, gun: GUNS[w.id] }; }
      return { id: w.id, it: w, m: MELEE[w.id] || MELEE.fists };
    }
    Z.weapon = weapon;
    function behind(z) {
      // you're behind it or at its side: not in the half it faces
      var d = DIRS[z.d], dx = C.me.x - z.x, dy = C.me.y - z.y;
      return dx * d[0] + dy * d[1] <= 0;
    }
    function unaware(z) { return !z.aw && !seesYou(z); }
    Z.pick = null;
    function lineTarget(range, needClear) {
      var d = DIRS[C.me.dir];
      for (var s = 1; s <= range; s++) {
        var x = C.me.x + d[0] * s, y = C.me.y + d[1] * s, z = Z.at(x, y);
        if (z) return z;
        if (blocker(T().sec, T().inside)(x, y)) return null;
      }
      return null;
    }
    Z.target = function () {
      var w = weapon(), list = Z.inSpace();
      if (!list.length) return null;
      var z = null, reach = w.gun ? w.gun[2] : w.m[2];
      if (Z.pick) { var pz = list.filter(function (q) { return q.id === Z.pick; })[0]; if (pz && Z.visible(pz) && inReach(pz, w)) z = pz; else if (!pz) Z.pick = null; }
      if (!z) z = lineTarget(reach, true);
      if (z && !Z.visible(z)) z = null;
      if (!z) {
        // nearest you can reach; for melee, next to you; for a gun, in range and in sight
        var best = null, bd = 1e9;
        list.forEach(function (q) { if (!Z.visible(q) || !inReach(q, w)) return; var d = dist(q.x, q.y, C.me.x, C.me.y); if (d < bd) { bd = d; best = q; } });
        z = best;
      }
      if (!z) return null;
      return info(z, w);
    };
    function inReach(z, w) {
      var d = dist(z.x, z.y, C.me.x, C.me.y);
      if (w.gun) return d <= w.gun[2] + 0.5 && StudioSight.clear(C.me.x, C.me.y, z.x, z.y, blocker(z.sec, z.in));
      if (man(z.x, z.y, C.me.x, C.me.y) === 1) return true;
      if (w.m[2] >= 2 && (z.x === C.me.x || z.y === C.me.y) && man(z.x, z.y, C.me.x, C.me.y) === 2) {
        var mx = (z.x + C.me.x) / 2, my = (z.y + C.me.y) / 2; return !blocker(z.sec, z.in)(mx, my) && !Z.at(mx, my);
      }
      return false;
    }
    Z.inReach = function (z) { return inReach(z, weapon()); };
    function info(z, w) {
      var s = run().surv, pre = HIT_PRESET[run().preset] || 0, sure = false, ch;
      var aimed = run().surv.fx.aim === z.id;
      if (w.gun) {
        ch = 50 + 5 * s.skills.guns + pre + C.V.hitMod(true) + (aimed ? 25 : 0) + (unaware(z) ? 10 : 0);
        if (aimed && C.V.can('Headshot')) sure = true;
      } else {
        ch = (w.id === 'fists' ? 70 : 65 + 5 * s.skills.melee) + pre + w.m[5] + C.V.hitMod(false) + (unaware(z) ? 10 : 0);
        // from behind or the side, unaware: a sure kill, at the weapon's reach (a golf club's 2 tiles too)
        if (unaware(z) && behind(z)) sure = true;
      }
      ch = Math.max(5, Math.min(95, Math.round(ch)));
      if (sure) ch = 100;
      return { z: z, w: w, gun: !!w.gun, chance: ch, sure: sure, aimed: aimed, aware: !unaware(z), next: man(z.x, z.y, C.me.x, C.me.y) === 1 };
    }
    function kill(z, how) {
      var L = zs().list; L.splice(L.indexOf(z), 1);
      var r = C.dice(), carry = r.int(2) ? [{ id: CARRY[z.role][r.int(3)], n: 1 }] : [];
      zs().bodies.push({ sec: z.sec, in: z.in, x: z.x, y: z.y, role: z.role, v: z.v, items: carry, searched: 0 });
      if (run().surv.fx.grab === z.id) Z.letGo();
      // SAN: your first kill of the day costs 5, then 1 each (spec 003, 10)
      var fx = run().surv.fx;
      if (fx.killDay !== run().clock.day) { fx.killDay = run().clock.day; C.V.san(-5, 'kill'); } else C.V.san(-1, 'kill');
      fx.kills = (fx.kills || 0) + 1;
      C.note('kill', 'I put one down. It was a ' + LAZA.ROLES[z.role].name.toLowerCase() + ' once. I can\'t think about that.');
    }
    function roll(a, b) { return a + C.dice().int(b - a + 1); }
    Z.attack = function () {
      var tg = Z.target(); if (!tg) return null;
      var z = tg.z, w = tg.w, fx = run().surv.fx;
      face2(z);
      var out = { ring: 0, min: 1, killed: false, text: '' }, name = LAZA.ROLES[z.role].name.toLowerCase();
      if (tg.gun) {
        var gun = w.it, G2 = w.gun;
        if (!(gun.ld > 0)) { var rl = Z.reload(); if (!rl) { C.toast('Click. Out of rounds.'); out.ring = 1; return out; } return rl; }
        gun.ld--; out.ring = 15; fx.aim = 0;
        var targets = w.id === 'shotgun' ? coneTargets(z, G2[2]) : [z];
        var hits = 0;
        targets.forEach(function (q) {
          var inf = info(q, w), ok = tg.sure && q === z || C.dice().int(100) < inf.chance;
          if (!ok) return;
          hits++; C.V.used('guns');
          var dmg = tg.sure && q === z ? q.hp : roll(G2[0], G2[1]);
          q.hp -= dmg; q.aw = 1; q.tx = { in: T().inside, x: C.me.x, y: C.me.y };
          if (w.id === 'shotgun') q.down = 1;
          if (q.hp <= 0) { kill(q); out.killed = true; }
        });
        out.text = hits ? (out.killed ? 'BANG. The ' + name + ' drops.' : 'BANG. You hit the ' + name + '.') : 'BANG. You miss.';
        C.note('gun', 'The shot rang off every wall in town. Everything heard that.');
        return out;
      }
      // melee
      var m = w.m, sure = tg.sure;
      out.ring = sure ? 2 : m[3]; // a sure kill is quiet: a ring of 2 (spec 003, 5; mockup 10)
      if (Z.grabber() === z) Z.letGo();
      if (!sure && C.dice().int(100) >= tg.chance) { out.text = 'You swing at the ' + name + ' and miss.'; z.aw = 1; z.tx = { in: T().inside, x: C.me.x, y: C.me.y }; return out; }
      var dmg = sure ? z.hp : Math.round(roll(m[0], m[1]) * (tg.aware ? 1 : 1.25));
      z.hp -= dmg; z.aw = 1; z.tx = { in: T().inside, x: C.me.x, y: C.me.y };
      C.V.used('melee', w.it ? IT[w.id].short.replace(/^Slugger /, '') : 'my fists');
      wear(w);
      var also = null;
      if (z.hp <= 0) { kill(z); out.killed = true; out.text = sure ? 'You take the ' + name + ' from behind. Quiet.' : 'The ' + name + ' goes down.'; }
      else {
        out.text = 'You hit the ' + name + '.';
        if (w.id === 'shovel') push(z);
      }
      // Sweep (Melee 5): the same swing hits a second one next to you
      if (C.V.can('Sweep') && !sure) {
        also = Z.inSpace().filter(function (q) { return q !== z && man(q.x, q.y, C.me.x, C.me.y) === 1; })[0];
        if (also) { var d2 = roll(m[0], m[1]); also.hp -= d2; also.aw = 1; if (also.hp <= 0) { kill(also); out.text += ' The swing takes another down.'; } else out.text += ' The swing catches another.'; }
      }
      return out;
    };
    function face2(z) { var dx = z.x - C.me.x, dy = z.y - C.me.y; C.me.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up'); T().dir = C.me.dir; }
    function coneTargets(z, range) {
      var dir = [z.x - C.me.x, z.y - C.me.y];
      return Z.inSpace().filter(function (q) { return Z.visible(q) && StudioSight.sees({ x: C.me.x, y: C.me.y, dir: dir, range: range, deg: 90 }, q.x, q.y, blocker(q.sec, q.in)); });
    }
    function wear(w) {
      if (!w.it || !w.m[4]) return;
      var it = w.it; it.w = (it.w == null ? 100 : it.w) - 100 / w.m[4];
      if (it.w <= 0.01) {
        var b = C.bag().items; b.splice(b.indexOf(it), 1);
        C.toast('Your ' + IT[it.id].short.toLowerCase() + ' breaks.', 2600);
      }
    }
    function push(z) {
      var dx = z.x - C.me.x, dy = z.y - C.me.y, nx = z.x + dx, ny = z.y + dy;
      if (walk(z, nx, ny)) { z.x = nx; z.y = ny; z.jump = 0; }
    }
    // Shove (Melee 3): walk into one to push it back a tile, quietly; it breaks a grab
    Z.shove = function (z) { push(z); if (Z.grabber()) Z.letGo(); z.aw = 1; return { ring: 1, min: 1, text: 'You shove the ' + LAZA.ROLES[z.role].name.toLowerCase() + ' back.' }; };
    Z.reload = function () {
      var w = hand(); if (!w || !IT[w.id].gun || !GUNS[w.id]) return null;
      var shots = GUNS[w.id][3], have = C.count(IT[w.id].ammo), need = shots - (w.ld || 0);
      if (!need) { C.toast('It\'s full.'); return null; }
      if (!have) return null;
      var n = Math.min(need, have); for (var i = 0; i < n; i++) C.take1(IT[w.id].ammo);
      w.ld = (w.ld || 0) + n;
      // the army veteran never spends a turn reloading
      var free = run().surv.job === 'veteran';
      return { ring: 0, min: free ? 0 : 1, free: free, text: 'You load ' + n + ' round' + (n === 1 ? '' : 's') + '.' };
    };
    // Steady shot (Guns 3): spend a turn aiming at the target for a much better chance
    Z.aim = function () { var tg = Z.target(); if (!tg || !tg.gun || !C.V.can('Steady shot')) return null; run().surv.fx.aim = tg.z.id; return { ring: 0, min: 1, text: 'You take aim.' }; };
    Z.near = function (r) { return Z.inSpace().filter(function (z) { return Z.visible(z) && dist(z.x, z.y, C.me.x, C.me.y) <= r + 0.5; }); };
    Z.nearAny = function (r) { var mp = mePos(); return Z.inSec().some(function (z) { var p = secPos(z.sec, z.in, z.x, z.y); return dist(p[0], p[1], mp[0], mp[1]) <= r; }); };
    Z.bodyAt = function (x, y) { var s = T().sec, i = T().inside; return zs().bodies.filter(function (b) { return b.sec === s && b.in === i && b.x === x && b.y === y; })[0] || null; };
    Z.bodies = function () { var s = T().sec, i = T().inside; return zs().bodies.filter(function (b) { return b.sec === s && b.in === i; }); };
    Z.at2 = function (sec, inn, x, y) { return zAt(sec, inn, x, y); }; Z.list = function () { return zs().list; }; Z.killZ = function (z) { kill(z); };
    // for the attack's hit through a board (spec 004, 6): a melee weapon wears; a kill costs SAN as any kill does
    Z.wear = wear;
    Z.killCost = function () { var fx = run().surv.fx; if (fx.killDay !== run().clock.day) { fx.killDay = run().clock.day; C.V.san(-5, 'kill'); } else C.V.san(-1, 'kill'); fx.kills = (fx.kills || 0) + 1; };
    Z.dist = dist; Z.man = man; Z.unaware = unaware; Z.behind = behind; Z.info = function (z) { return info(z, weapon()); };
    return Z;
  }
  window.LAF = { make: make, MELEE: MELEE, GUNS: GUNS };
})();
