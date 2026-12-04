// Life After: survival rules for your survivor (spec 003, 9 to 15): needs at their low points, SAN and its costs and
// lifts, vices and hooks, wounds, infection, medicine, skills growing with use and spoiled food. Pure rules on
// run.surv; the game passes in what it needs (C). window.LAV.
//
//   var V = LAV.make(C)    C: {run(), note(id, text), toast(text, ms), trait(id), dark(), outside(), give(), take(it), count(id), has(id), dice()}
//   V.fresh(surv)          fills in what part C adds to a survivor (new worlds and the save upgrade)
//   V.tick(min, rest)      the clock moved min minutes ('wait', 'sleep' or nothing): needs, bleeding, infection,
//                          healing, timers. Returns {dead: cause} or {passOut: true} or {}.
//   V.midnight()           a day ended: the no-comfort and craving costs, hooks
//   V.san(n, why)          lose (n < 0) or gain SAN; why: 'gore', 'fear', 'dark', 'kill', 'bite', 'pass' or nothing
//   V.hitMod(gun)          what your state does to a hit chance, in points (low sleep, drunk, low SAN, a broken arm, Nearsighted)
//   V.slowK()              how much longer actions take (1, or 1.25 when sleepy or groggy)
//   V.ringAdd()            what your state adds to every noise ring (drunk +2)
//   V.used(skill, what)    a use that counts toward the next level (spec 003, 14)
//   V.hurt(kind)           a zombie's scratch or bite landed (spec 003, 4)
//   V.use(it)              the Bag's USE: medicine, vices and the players. Returns true when it did something.
//   V.ate(it)              after eating: SAN from chocolate and Kola King, a spoiled meal's sickness
//   V.status()             short lines for the party card: wounds, Infected, Sick, Drunk, Hooked
(function () {
  var IT = LAI.ITEMS;
  var COST = { gentle: 0.5, standard: 1, harsh: 1.5 };
  var HEAL_NIGHT = { gentle: 15, standard: 10, harsh: 5 };
  var HUNGER = { gentle: 100 / 72, standard: 100 / 48, harsh: 100 / 36 }, SLEEP = { gentle: 100 / 36, standard: 100 / 30, harsh: 100 / 24 };
  var LEVEL = [10, 20, 35, 55, 80];
  var VICES = ['cigarettes', 'whiskey', 'pills'];
  var SKILL_LINE = { guns: 'with a gun', sneak: 'at moving quietly', medicine: 'at patching people up', fixing: 'with my hands', outdoors: 'at living rough', cooking: 'at cooking', talk: 'with people' };
  var ABILITY_TEXT = {
    Shove: 'I can shove one off me. Walk into it.', Sweep: 'One swing can take two of them.', 'Steady shot': 'If I take a breath and aim, I hit more.',
    Headshot: 'An aimed shot drops them for good.', 'Soft steps': 'Even walking, I\'m quiet now.', Vanish: 'Out of their sight, they lose me fast.',
    'Field care': 'Rags will do for a bandage or a splint.', 'Clean the bite': 'A bite cleaned and bound inside the hour might not turn.',
    Hotwire: 'I could start a car without keys. No car yet.', 'Jury-rig': 'I can fix a weapon up like new.', Tracker: 'I can read their tracks now.',
    'Read the sky': 'I can read the sky. No use yet.', 'Stretch it': 'I could make a meal go further. No one to share with yet.',
    'Comfort food': 'A hot dinner would do me good.', 'Read people': 'I\'d read a stranger\'s mood. No one around.', 'Silver tongue': 'I could talk my way out of a lot. No one to talk to.'
  };

  function make(C) {
    var V = {};
    function run() { return C.run(); }
    function sv() { return run().surv; }
    function abs() { var c = run().clock; return (c.day - 1) * 1440 + c.min; }
    function k() { return COST[run().preset] || 1; }
    V.abs = abs;

    V.fresh = function (s) {
      s.fx = Object.assign({ drunk: 0, groggy: 0, pain: 0, abx: 0, sick: 0, cig: 0, play: null, night: 0, killDay: 0, kills: 0, comfort: 0, low: 0, ctl: 0, growl: 0, yawn: 0, sleepCarry: 0 }, s.fx || {});
      s.vice = s.vice || {};
      VICES.forEach(function (v) { s.vice[v] = s.vice[v] || { last: -9, streak: 0, hooked: false }; });
      if (s.traits.bad.indexOf('smoker') >= 0) s.vice.cigarettes.hooked = true;
      s.wounds = (s.wounds || []).filter(function (w) { return w && w.k; });
      s.inf = s.inf || null;
      s.gore = s.gore || {};
      s.uses = s.uses || {};
      ['melee', 'guns', 'sneak', 'medicine', 'fixing', 'outdoors', 'cooking', 'talk'].forEach(function (id) { if (s.uses[id] == null) s.uses[id] = 0; });
      return s;
    };

    // ---- SAN (spec 003, 10) ----
    V.san = function (n, why) {
      var s = sv(), x = n;
      if (n < 0) {
        x *= k();
        if ((why === 'gore' || why === 'fear') && C.trait('brave')) x /= 2;
        if ((why === 'dark' || why === 'fear') && C.trait('jumpy')) x *= 1.5;
      }
      s.needs.san = Math.max(0, Math.min(100, s.needs.san + x));
      if (s.needs.san <= 30 && !s.fx.low) { s.fx.low = 1; C.note('lowsan', 'My hands won\'t stop shaking. I keep seeing things in the corners.'); }
      if (s.needs.san > 40) s.fx.low = 0;
      return x;
    };
    function comfort() { sv().fx.comfort = run().clock.day; }
    V.comfort = comfort;

    // ---- the clock moved (spec 003, 9, 12, 13) ----
    V.tick = function (min, rest) {
      var s = sv(), n = s.needs, fx = s.fx, older = s.looks.age === 2 ? 1.1 : 1, out = {};
      var sick = fx.sick > 0;
      // hunger and sleep drop at the preset's rates; sick doubles hunger and adds half to sleep; sleeping refills sleep
      n.hunger = Math.max(0, n.hunger - HUNGER[run().preset] * (sick ? 2 : 1) * min / 60);
      if (rest === 'sleep') n.sleep = Math.min(100, n.sleep + 12.5 * min / 60);
      else n.sleep = Math.max(0, n.sleep - SLEEP[run().preset] * older * (sick ? 1.5 : 1) * min / 60);
      // healing comes only from rest: a full night about 10 (Part D), waiting half as much
      // a real bed heals half again as much, sleeping rough half (spec 004, 4)
      if (rest) n.health = Math.min(100, n.health + HEAL_NIGHT[run().preset] / 480 * min * (rest === 'sleep' ? (C.healK ? C.healK() : 1) : 0.5));
      // starving: 2 health an hour
      if (n.hunger <= 0) n.health -= 2 * min / 60;
      // wounds: a cut bleeds until bound; an infected wound drains; healing timers run
      var now = abs();
      s.wounds.forEach(function (w) {
        if (w.k === 'cut' && !w.band) n.health -= min / 10;
        if (w.k === 'infected' && !(fx.abx > 0)) n.health -= min / 60;
        if (w.k === 'cut' && !w.clean && !w.rolled && now - w.at >= 1440) {
          w.rolled = 1;
          if (C.dice().next() < 0.2) { s.wounds.push({ k: 'infected', at: now, left: null }); C.toast('The cut is hot and swollen. It\'s infected.', 3000); C.note('infected', 'The cut went bad. It\'s hot to the touch. I need antibiotics.'); }
        }
        if (w.left != null) w.left -= min;
      });
      s.wounds = s.wounds.filter(function (w) { if (w.left != null && w.left <= 0) { C.toast(woundName(w) + ' has healed.'); return false; } return true; });
      // infection from a bite: you know at 6 hours, health drops 3 an hour from 12 unless antibiotics hold it
      if (s.inf) {
        var t = now - s.inf.at;
        if (!s.inf.known && t >= 360) { s.inf.known = 1; C.toast('You\'re burning up.', 3000); C.note('fever', 'I\'m burning up. The bite. It\'s in me.'); }
        if (t >= 720 && !(fx.abx > 0)) n.health -= 3 * Math.min(min, t - 720 + min) / 60;
      }
      // timers
      ['drunk', 'groggy', 'pain', 'abx', 'sick', 'cig'].forEach(function (id) { if (fx[id] > 0) fx[id] = Math.max(0, fx[id] - min); });
      // music and the handheld lift SAN while they play and eat their batteries (spec 003, 10)
      if (fx.play) playTick(min);
      // each hour outside at night costs 2 SAN (Jumpy 1.5 times)
      if (C.outside() && C.dark() > 0.5 && !rest) { fx.night += min; while (fx.night >= 60) { fx.night -= 60; V.san(-2, 'dark'); } }
      // body cues: a growl at 30 hunger, a yawn at 40 sleep
      if (n.hunger <= 30 && !fx.growl) { fx.growl = 1; C.toast('Your stomach growls.'); C.note('hungry', 'My stomach won\'t shut up. I need to eat.'); }
      if (n.hunger > 40) fx.growl = 0;
      if (n.sleep <= 40 && !fx.yawn) { fx.yawn = 1; C.toast('You yawn. Everything feels slow.'); C.note('tired', 'I can barely keep my eyes open. Everything takes longer.'); }
      if (n.sleep > 50) fx.yawn = 0;
      if (n.health <= 0) { n.health = 0; out.dead = s.inf && now - s.inf.at >= 720 ? 'turned' : n.hunger <= 0 ? 'starved' : s.wounds.some(function (w) { return w.k === 'cut' && !w.band; }) ? 'bled' : 'wounds'; return out; }
      if (n.sleep <= 0 && rest !== 'sleep') out.passOut = true;
      return out;
    };
    function playTick(min) {
      var s = sv(), fx = s.fx, b = s.bag.items, dev = b.filter(function (it) { return it.id === fx.play; })[0];
      if (!dev || fx.play === 'cassette' && !C.has('mixtape')) { fx.play = null; return; }
      var left = min;
      while (left > 0) {
        if (!(dev.charge > 0)) { if (C.take1('batteriesAA')) dev.charge = 360; else { fx.play = null; C.toast('The batteries die.'); return; } }
        var u = Math.min(left, dev.charge); dev.charge -= u; left -= u;
        V.san((fx.play === 'cassette' ? 3 : 2) * u / 60);
      }
      comfort();
    }
    V.midnight = function () {
      var s = sv(), day = run().clock.day - 1;   // the day that just ended
      // a day with no hot meal and no comfort costs 5
      if (s.fx.comfort < day) V.san(-5);
      VICES.forEach(function (v) {
        var x = s.vice[v];
        if (x.hooked && x.last < day) { V.san(-5); C.toast(v === 'cigarettes' ? 'You need a smoke.' : v === 'whiskey' ? 'You need a drink.' : 'You can\'t settle without a pill.', 3000); }
        if (x.last < day) x.streak = 0;
      });
    };
    function vice(v) {
      var s = sv(), x = s.vice[v], day = run().clock.day;
      if (x.last === day) return;
      x.streak = x.last === day - 1 ? x.streak + 1 : 1; x.last = day;
      if (x.streak >= 3 && !x.hooked) { x.hooked = true; C.note('hooked:' + v, v === 'cigarettes' ? 'Three days running. I\'m hooked on these now.' : v === 'whiskey' ? 'Three nights in a row. I need a drink to get through it now.' : 'I can\'t sleep without the pills anymore.'); }
    }

    // ---- what your state does to the fight (spec 003, 5, 9, 10, 12) ----
    V.hitMod = function (gun) {
      var s = sv(), m = 0;
      if (s.needs.sleep <= 40) m -= 10;
      if (s.fx.drunk > 0) m -= 10;
      if (s.needs.san < 30) m -= s.needs.san < 15 ? 15 : 10;
      if (s.wounds.some(function (w) { return w.k === 'arm'; })) m -= 20;
      if (gun && C.trait('nearsighted')) m -= 10;
      return m;
    };
    V.slowK = function () { var s = sv(); return s.needs.sleep <= 40 || s.fx.groggy > 0 ? 1.25 : 1; };
    V.ringAdd = function () { return sv().fx.drunk > 0 ? 2 : 0; };
    V.ankle = function () { return sv().wounds.some(function (w) { return w.k === 'ankle'; }) && !(sv().fx.pain > 0); };
    V.arm = function () { return sv().wounds.some(function (w) { return w.k === 'arm'; }); };

    // ---- skills grow with use (spec 003, 14; survivor.md, Getting better) ----
    V.need = function (skill) { var lv = sv().skills[skill]; if (lv >= 5) return Infinity; return Math.round(LEVEL[lv] * (C.trait('quickLearner') ? 0.75 : C.trait('stubborn') ? 1.25 : 1)); };
    V.used = function (skill, what) {
      var s = sv(); if (s.skills[skill] >= 5) return;
      s.uses[skill] = (s.uses[skill] || 0) + 1;
      if (s.uses[skill] < V.need(skill)) return;
      s.uses[skill] = 0; s.skills[skill]++;
      var lv = s.skills[skill], w = (what || '').toLowerCase(),
        line = 'I\'m getting better ' + (skill === 'melee' ? (!w || w === 'fists' || w === 'my fists' ? 'with my fists' : 'with a ' + w) : SKILL_LINE[skill]) + '.';
      C.note('lvl:' + skill + ':' + lv, line);
      var ab = LAD.ABILITIES[skill];
      if (lv === 3 || lv === 5) { var name = ab[lv === 3 ? 0 : 1]; C.note('ab:' + name, name + '. ' + ABILITY_TEXT[name]); }
    };
    V.can = function (ability) {
      var s = sv();
      for (var id in LAD.ABILITIES) { var i = LAD.ABILITIES[id].indexOf(ability); if (i >= 0) return s.skills[id] >= (i ? 5 : 3); }
      return false;
    };

    // ---- damage to you (spec 003, 4) ----
    var DMG = { gentle: [5, 15, 0.25], standard: [10, 20, 0.5], harsh: [15, 30, 0.75] };
    function woundName(w) { return { cut: 'The deep cut', ankle: 'Your ankle', arm: 'Your arm', infected: 'The infected wound' }[w.k]; }
    V.woundName = woundName;
    V.addWound = function (kind) {
      var s = sv(), now = abs();
      if (kind === 'cut') { s.wounds.push({ k: 'cut', at: now, band: 0, clean: 0, left: null }); C.note('cut', 'It cut me deep. It won\'t stop bleeding. I need to bind it.'); }
      if (kind === 'ankle') { if (s.wounds.some(function (w) { return w.k === 'ankle'; })) return; s.wounds.push({ k: 'ankle', at: now, left: 3 * 1440 }); C.toast('You turn your ankle.', 2600); }
      if (kind === 'arm') { if (s.wounds.some(function (w) { return w.k === 'arm'; })) return; s.wounds.push({ k: 'arm', at: now, left: null }); C.toast('Something cracks in your arm.', 2600); C.note('arm', 'My arm is broken. I can\'t swing anything big. It needs a splint.'); }
    };
    V.hurt = function (kind) {
      var s = sv(), D = DMG[run().preset] || DMG.standard, r = C.dice();
      if (kind === 'scratch') { s.needs.health -= D[0]; if (r.next() < 0.1) V.addWound('cut'); return D[0]; }
      s.needs.health -= D[1];
      V.san(-5, 'fear');
      C.note('bite', 'It bit me. I saw the teeth go in. Now I wait and see.');
      if (r.next() < D[2] && !s.inf) s.inf = { at: abs(), known: 0, bite: abs() };
      s.lastBite = abs();
      if (r.next() < 0.3) V.addWound('cut');
      return D[1];
    };

    // ---- the Bag's USE (spec 003, 10 and 12) ----
    function medK() { var s = sv(); return 1 + 0.1 * s.skills.medicine + (s.job === 'nurse' ? 0.2 : 0); }
    function heal(n) { var s = sv(); s.needs.health = Math.min(100, s.needs.health + n); }
    function treated() { V.used('medicine'); }
    function bleeding() { return sv().wounds.filter(function (w) { return w.k === 'cut' && !w.band; })[0]; }
    function dirty() { return sv().wounds.filter(function (w) { return w.k === 'cut' && !w.clean && !w.rolled; })[0]; }
    // a bite cleaned and bound inside the hour may not turn (Clean the bite, Medicine 5)
    function biteCheck(what) {
      var s = sv(); if (!s.lastBite || abs() - s.lastBite > 60 || !V.can('Clean the bite')) return;
      s.biteCare = s.biteCare || { at: s.lastBite };
      if (s.biteCare.at !== s.lastBite) s.biteCare = { at: s.lastBite };
      s.biteCare[what] = 1;
      if (s.biteCare.band && s.biteCare.clean && !s.biteCare.done) {
        s.biteCare.done = 1;
        if (s.inf && C.dice().next() < 0.5) { s.inf = null; }
        C.toast('You clean the bite and bind it tight. Now you wait.', 3000);
      }
    }
    V.useText = function (it) {
      var id = it.id, s = sv();
      if (id === 'cassette') return s.fx.play === 'cassette' ? 'STOP' : 'PLAY';
      if (id === 'pocketpixel') return s.fx.play === 'pocketpixel' ? 'STOP' : 'PLAY';
      if (id === 'cigarettes') return 'SMOKE';
      if (id === 'whiskey') return 'DRINK';
      if (id === 'pills') return 'TAKE';
      if (id === 'water' && dirty()) return 'CLEAN CUT';
      if (IT[id].kind === 'med' || id === 'rags' && V.can('Field care') && (bleeding() || s.wounds.some(function (w) { return w.k === 'arm' && !w.splint; }))) return 'USE';
      return null;
    };
    V.use = function (it) {
      var s = sv(), id = it.id, fx = s.fx, cut = bleeding();
      if (id === 'cassette' || id === 'pocketpixel') {
        if (fx.play === id) { fx.play = null; C.toast('You switch it off.'); return true; }
        if (id === 'cassette' && !C.has('mixtape')) { C.toast('You need a tape to play.'); return false; }
        if (!(it.charge > 0) && !C.has('batteriesAA')) { C.toast('No AA batteries.'); return false; }
        fx.play = id; C.toast(id === 'cassette' ? 'The tape hisses, then the music comes. You hear less around you.' : 'The little screen lights up.'); comfort(); return { min: 0 };
      }
      if (id === 'cigarettes') { if (!C.has('lighter')) { C.toast('You need a lighter.'); return false; } C.take(it); V.san(6); vice('cigarettes'); fx.cig = 10; comfort(); C.toast('You smoke one down. SAN +6. The tip glows.'); return { min: 5 }; }
      if (id === 'whiskey') { C.take(it); V.san(12); vice('whiskey'); fx.drunk = 120; comfort(); C.toast('It burns going down. SAN +12. You\'re drunk.'); C.note('drunk', 'The whiskey helps. My hands are clumsy, and I\'m loud.'); return { min: 5 }; }
      if (id === 'pills') { C.take(it); V.san(5); vice('pills'); comfort(); C.toast('You swallow a pill. The world goes soft.'); return { min: 0, sleep: 480 }; }
      if (id === 'water' && dirty()) { var d = dirty(); d.clean = 1; C.take(it); biteCheck('clean'); treated(); C.toast('You wash the cut out.'); return { min: 5 }; }
      if (id === 'bandage' || id === 'ragbandage' || id === 'rags' && V.can('Field care') && cut) {
        if (!cut) { C.toast(s.lastBite && abs() - s.lastBite <= 60 && V.can('Clean the bite') ? 'You bind the bite.' : 'Nothing is bleeding.'); if (s.lastBite && abs() - s.lastBite <= 60 && V.can('Clean the bite')) { C.take(it); biteCheck('band'); treated(); return { min: 5 }; } return false; }
        C.take(it); cut.band = 1; cut.left = Math.round(3 * 1440 * (id === 'bandage' ? 1 / medK() : 1.2)); heal(Math.round((id === 'bandage' ? 5 : 2) * medK()));
        biteCheck('band'); treated(); C.toast('You bind the cut. The bleeding stops.'); return { min: 5 };
      }
      if (id === 'alcohol') {
        var dc = dirty(), inf = s.wounds.filter(function (w) { return w.k === 'infected'; })[0];
        if (!dc && !(s.lastBite && abs() - s.lastBite <= 60)) { C.toast(inf ? 'Too late for that. It needs antibiotics.' : 'Nothing to clean.'); return false; }
        C.take(it); if (dc) dc.clean = 1; biteCheck('clean'); treated(); C.toast('It stings like fire. Clean.'); return { min: 5 };
      }
      if (id === 'painkillers' || id === 'willowTea') {
        if (s.needs.health >= 100 && !s.wounds.length) { C.toast('You\'re not hurt.'); return false; }
        C.take(it); fx.pain = id === 'painkillers' ? 1440 : 480; heal(Math.round((id === 'painkillers' ? 3 : 1) * medK())); treated(); C.toast('The ache backs off.'); return { min: 1 };
      }
      if (id === 'antibiotics') {
        var iw = s.wounds.filter(function (w) { return w.k === 'infected'; })[0];
        if (!iw && !(s.inf && s.inf.known)) { C.toast('No fever, no infection. Better save them.'); return false; }
        C.take(it); fx.abx = 1440; if (iw) iw.left = 2 * 1440; treated();
        C.toast(iw ? 'The antibiotics start to work.' : 'The fever eases. It\'s still in you.', 3000); return { min: 1 };
      }
      if (id === 'splint' || id === 'rags' && V.can('Field care')) {
        var arm = s.wounds.filter(function (w) { return w.k === 'arm' && !w.splint; })[0], ank = s.wounds.filter(function (w) { return w.k === 'ankle' && !w.splint; })[0];
        if (!arm && !ank) { C.toast('Nothing needs a splint.'); return false; }
        C.take(it); if (arm) { arm.splint = 1; arm.left = Math.round(7 * 1440 / medK()); } else { ank.splint = 1; ank.left = Math.round(ank.left / 2); }
        treated(); C.toast('You splint it tight.'); return { min: 10 };
      }
      if (id === 'firstaid') {
        if (!cut && !dirty() && s.needs.health >= 100) { C.toast('You\'re not hurt.'); return false; }
        C.take(it);
        if (cut) { cut.band = 1; cut.left = Math.round(3 * 1440 / medK()); }
        var dd = dirty(); if (dd) dd.clean = 1;
        fx.pain = 1440; heal(Math.round(8 * medK())); biteCheck('band'); biteCheck('clean'); treated();
        C.toast('You patch yourself up with the kit.'); return { min: 5 };
      }
      if (id === 'cure') { C.toast('Not yet. You don\'t know what it is.'); return false; }
      if (id === 'yarrow') { if (!cut) { C.toast('Nothing is bleeding.'); return false; } C.take(it); cut.band = 1; cut.left = Math.round(4 * 1440); treated(); C.toast('The poultice slows the bleeding.'); return { min: 5 }; }
      return false;
    };
    // after eating (spec 003, 10 and 15)
    V.ate = function (it) {
      var s = sv();
      if (it.id === 'chocolate') { V.san(3); comfort(); }
      if (it.id === 'soda') { V.san(1); comfort(); }
      if (it.id === 'spoiled') {
        if (C.trait('ironGut') || C.dice().next() >= 0.5) { V.used('outdoors'); return; }
        s.fx.sick = C.trait('weakStomach') ? 1440 : 720;
        C.toast('Your stomach turns. You\'re sick.', 3000); C.note('sick', 'That food was bad. I\'m sick. I\'m hungry and tired all the time.');
      }
    };
    V.status = function () {
      var s = sv(), out = [];
      s.wounds.forEach(function (w) { out.push({ cut: w.band ? 'Bound cut' : 'Bleeding cut', ankle: 'Sprained ankle', arm: w.splint ? 'Splinted arm' : 'Broken arm', infected: 'Infected wound' }[w.k]); });
      if (s.inf && s.inf.known) out.push('Infected');
      if (s.fx.sick > 0) out.push('Sick');
      if (s.fx.drunk > 0) out.push('Drunk');
      if (s.fx.groggy > 0) out.push('Groggy');
      VICES.forEach(function (v) { if (s.vice[v].hooked) out.push('Hooked: ' + { cigarettes: 'smokes', whiskey: 'drink', pills: 'pills' }[v]); });
      return out;
    };
    V.HEAL_NIGHT = HEAL_NIGHT;
    return V;
  }
  window.LAV = { make: make };
})();
