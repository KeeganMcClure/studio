// Automatic checks for Life After (spec 001, 1: the studio's usual checks, plus part A's Done when).
// Runs the bundled build (dist/index.html) and checks:
//   1. at 320 x 480, 375 x 550 and 375 x 667: it loads with no errors and no blank screen, every button (D-pad, A, B,
//      L, R, Select, Start) is fully on screen and takes taps, 600 random presses throw no errors, and after a reload
//      whatever the game saved still loads with no errors
//   2. new worlds from 3 fixed seeds
//   3. part A: every template and Blank start a world, the builder's rules hold, the same seed and choices give the
//      same survivor, reopening puts you back, the save code round trip, a bad code, the screens by D-pad and by tap
//   4. every save in test-saves/ opens (older versions upgrade and land in the town)
//   6. part B (spec 002, Done when): the same seed makes the same town; 3 seeds give two sections of 15 to 20 places,
//      every place reachable on foot, joined by the road; every action costs its time; menus stop the clock; night is
//      dark but readable at every size, with the flashlight and neon; locks; the town's state survives a reload; and
//      a survivor plays 7 days of looting without breaking, by which time most of the houses section is looted
//   6b. the Bag (spec 002, 8 to 10): eating, equipping, wearing, reading, lights, piles, crafting, pages, D-pad and tap,
//      and the grid at every size with the biggest bag
//   6c. the Notebook (spec 002, 11): Start → Notebook, scrolling, the Recipes page, L/R and tap, the clock stopped
//   6d. the Map screen (spec 002, 2 and 12): seen places only, picking and marks, the road map, the trip question
//   6e. part C (spec 003, Done when; tools/check-c.js): one shambler easy, two a fight, four run; sneaking by day and the
//      flashlight at night; a gunshot's reach; a bite that turns; the death screen; the fight screen at every size and
//      SAN level (dist/fight-*.png); the tuning check, 20 bot runs per preset on 3 seeds (dist/bot-runs.txt)
//   6f. part D (spec 004, Done when; tools/check-d.js and check-d-bots.js): claim, board, a bed and a night's sleep;
//      the night's odds; attacks with their twists, settled in a line, and while you're away; crates and cooking; the
//      week mark; death and the best runs; a save made mid-attack; the hideout, attack and death screens at every
//      size (dist/hideout-*, attack-*, death-*, best-runs-*.png); the tuning check with a hideout (dist/bot-runs-d.txt)
//   5. the contact sheet: every survivor sprite in every frame and every portrait mood, in one image
//      (art-style.md, Animation: Keegan reviews the sheet), saved as dist/contact-sheet.png
// Still needs a person: playing it on the phone, text and typos, the look side by side with the mockups.
// Usage: node tools/build.js && node tools/check.js
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');
const url = 'file://' + path.join(__dirname, '..', 'dist', 'index.html');
const SIZES = [[320, 480], [375, 550], [375, 667]];
const BUTTONS = ['[data-pad=up]', '[data-pad=down]', '[data-pad=left]', '[data-pad=right]', '#bA', '#bB', '#bL', '#bR', '#bSel', '#bStart'];
const SEEDS = [1, 4242, 90210];
const KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'z', 'x', 'q', 'w', 'Enter', 'Backspace'];
const TEMPLATES = ['Rita', 'Dale', 'June', 'Ray', 'Denise', 'Hank', 'Tommy', 'Kayla', 'Earl', 'Luis', 'Marcy', 'Kevin'];

let failed = 0;
const report = (name, bad) => { console.log(`${bad.length ? 'FAIL' : 'ok  '} ${name}`); bad.forEach(p => console.log('     - ' + p)); failed += bad.length; };

(async () => {
  const browser = await chromium.launch();
  async function fresh(o = {}) {
    const ctx = await browser.newContext({ viewport: { width: o.w || 375, height: o.h || 667 }, hasTouch: true });
    // parts A and B are checked without the dead (no zombies placed); part C's checks pass zeds: true
    if (!o.zeds) await ctx.addInitScript(() => { window.LA_PEACE = 1; });
    if (o.init) await ctx.addInitScript(o.init);
    const page = await ctx.newPage(), errors = [];
    page.on('pageerror', e => errors.push('page error: ' + e.message));
    // Google Fonts may be unreachable where the check runs; any other failed file is a problem
    page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) errors.push('console: ' + m.text()); });
    page.on('requestfailed', r => { if (!/fonts\.(googleapis|gstatic)\.com/.test(r.url())) errors.push('failed to load: ' + r.url()); });
    page.on('dialog', d => d.dismiss());
    await page.goto(url);
    await page.waitForFunction(() => window.LAG && document.getElementById('cv').width > 0, null, { timeout: 5000 }).catch(() => {});
    await page.waitForTimeout(400);
    return { ctx, page, errors };
  }
  const blankCanvas = page => page.evaluate(() => {
    const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    const seen = new Set(); for (let i = 0; i < d.length; i += 4 * 97) seen.add(d[i] + ',' + d[i + 1] + ',' + d[i + 2]);
    return seen.size < 8;
  });
  // tap the middle of a tappable spot the screen drew, picked by a function of its rect
  async function tapHit(page, pickFn) {
    const p = await page.evaluate(src => { const f = eval(src); const h = LAU.hits.filter(f)[0]; return h ? [h.x + h.w / 2, h.y + h.h / 2, LAU.W, LAU.H] : null; }, pickFn);
    if (!p) return false;
    const b = await page.locator('#cv').boundingBox();
    await page.touchscreen.tap(b.x + p[0] * b.width / p[2], b.y + p[1] * b.height / p[3]);
    await page.waitForTimeout(120);
    return true;
  }

  // 1. sizes
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h });
    const problems = [];
    if (await blankCanvas(page)) problems.push('screen is blank after loading');
    for (const sel of BUTTONS) {
      const box = await page.locator(sel).boundingBox();
      if (!box) { problems.push(`${sel} is missing`); continue; }
      if (box.x < 0 || box.y < 0 || box.x + box.width > w + 0.5 || box.y + box.height > h + 0.5) problems.push(`${sel} is cut off`);
      else await page.locator(sel).tap();
    }
    // start a world so the mashing reaches the town too
    await page.evaluate(() => LAG._t.make({ template: 'Ray', seed: 7 }));
    let seed = w * 7919 + h;
    const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
    for (let i = 0; i < 600; i++) {
      await page.keyboard.press(KEYS[Math.floor(rnd() * KEYS.length)]);
      if (i % 50 === 0) { await page.waitForTimeout(30); await page.evaluate(() => { const o = LAG._ovl; if (o && document.getElementById('ovl').classList.contains('on')) o.close(); }); }
    }
    const saved = await page.evaluate(() => Object.keys(localStorage).filter(k => k.startsWith('la.')));
    const canvasH = await page.evaluate(() => LAU.H);
    await page.reload();
    await page.waitForTimeout(800);
    for (let i = 0; i < 40; i++) await page.keyboard.press(KEYS[i % KEYS.length]);
    if (await blankCanvas(page)) problems.push('screen is blank after a reload');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `check-${w}x${h}.png`) });
    report(`${w} x ${h}, canvas 240 x ${canvasH}  (saves after mashing: ${saved.join(', ') || 'none'})`, [...problems, ...errors]);
    await ctx.close();
  }

  // 2. seeds
  {
    const { ctx, page, errors } = await fresh();
    for (const s of SEEDS) {
      const r = await page.evaluate(s => { try { return LAG._t.make({ template: 'random', seed: s }); } catch (e) { return { ok: false, why: String(e) }; } }, s);
      const bad = [];
      if (!r.ok) bad.push(r.why || 'the world did not start');
      else {
        const sv = r.run.surv;
        if (!sv.name || !sv.job) bad.push('no name or job');
        if (r.run.seed !== s) bad.push('seed ' + r.run.seed);
        if (['Spring', 'Summer', 'Fall', 'Winter'].indexOf(r.run.season) < 0) bad.push('season ' + r.run.season);
      }
      report(`seed ${s}`, [...bad, ...errors.splice(0)]);
    }
    await ctx.close();
  }

  // 3. part A (spec 001, Done when)
  {
    const bad = [];
    let { ctx, page, errors } = await fresh();
    // every template and Blank start a world
    for (const t of TEMPLATES) {
      const r = await page.evaluate(t => LAG._t.make({ template: t, seed: 11 }), t);
      if (!r.ok) bad.push(`${t} did not start: ${r.why}`);
      else {
        const sv = r.run.surv;
        if (sv.name !== t) bad.push(`${t} started as ${sv.name}`);
        const need = await page.evaluate(t => { const T = LAD.TEMPLATES.find(x => x.name === t); return { good: LAD.traitSum(T.good), bad: LAD.traitSum(T.bad) }; }, t);
        if (need.good !== need.bad) bad.push(`${t}'s traits aren't balanced (${need.good} good, ${need.bad} bad)`);
        if (!sv.bag || !sv.bag.items) bad.push(`${t} has no bag`);
      }
    }
    let r = await page.evaluate(() => LAG._t.make({ template: 'blank', seed: 3 }));
    if (r.ok || r.step !== 1) bad.push('Blank with no name was let through');
    r = await page.evaluate(() => LAG._t.make({ template: 'blank', seed: 3, name: 'Pat' }));
    if (r.ok || r.step !== 2) bad.push('Blank with no job was let through');
    r = await page.evaluate(() => LAG._t.make({ template: 'blank', seed: 3, name: 'Pat', job: 'nurse' }));
    if (!r.ok) bad.push('Blank with a name and job did not start: ' + r.why);
    // trait rules
    const rules = await page.evaluate(() => [
      LAD.traitProblem(['brave'], []), LAD.traitProblem(['lightSleeper'], ['heavySleeper', 'badKnee']),
      LAD.traitProblem(['ironGut', 'kind', 'greenThumb', 'brave'], ['badKnee', 'nearsighted', 'hothead']), LAD.traitProblem(['ironGut'], ['smoker'])]);
    if (!rules[0]) bad.push('good points above bad points were allowed');
    if (!rules[1]) bad.push('two opposite traits were allowed');
    if (!rules[2]) bad.push('4 good traits were allowed');
    if (rules[3]) bad.push('a balanced pick was refused: ' + rules[3]);
    r = await page.evaluate(() => LAG._t.make({ template: 'Ray', seed: 3, good: ['brave', 'calm'] }));
    if (r.ok) bad.push('a world started with good points above bad points');
    // skills: no skill above 3, an older survivor's job skill can be 4, free points capped
    const caps = await page.evaluate(() => [LAD.skillsOf('nurse', 0, { medicine: 3 }).medicine, LAD.skillsOf('nurse', 2, { medicine: 3 }).medicine, LAD.skillsOf('trucker', 0, { fixing: 3 }).fixing, LAD.skillsOf('trucker', 2, { fixing: 3 }).fixing, LAD.skillsOf('cop', 2, { melee: 3 }).melee]);
    if (caps.join() !== '3,4,3,4,3') bad.push('skill caps came out ' + caps.join());
    r = await page.evaluate(() => LAG._t.make({ template: 'Kevin', seed: 5, randomPoints: true }));
    const spent = r.ok ? Object.values(r.run.surv.free).reduce((a, b) => a + b, 0) : -1;
    if (spent !== 3) bad.push('Random points spent ' + spent + ' points');
    // every job's main skill: 3, or 2 for the split jobs; 5 points in all
    const jobs = await page.evaluate(() => LAD.JOBS.map(j => Object.values(j.skills).reduce((a, b) => a + b, 0)));
    if (jobs.some(n => n !== 5)) bad.push('a job does not give 5 skill points: ' + jobs.join());
    // the same seed and choices make the same survivor and world, Random rows included
    const a1 = await page.evaluate(() => LAG._t.make({ template: 'random', seed: 777, randomLooks: true, randomTraits: true }));
    const a2 = await page.evaluate(() => LAG._t.make({ template: 'random', seed: 777, randomLooks: true, randomTraits: true }));
    const strip = x => JSON.stringify({ s: x.run.surv, season: x.run.season, dice: x.run.dice });
    if (!a1.ok || !a2.ok || strip(a1) !== strip(a2)) bad.push('the same seed and choices made a different survivor or world');
    // the room: walk, close and reopen, same place and survivor
    await page.evaluate(() => LAG._t.make({ template: 'June', seed: 99 }));
    await page.keyboard.press('z'); await page.waitForTimeout(100);   // close the first note
    const start = await page.evaluate(() => ({ x: LAG._t.me().x, y: LAG._t.me().y }));
    for (const k of ['ArrowRight', 'ArrowRight', 'ArrowDown']) { await page.keyboard.down(k); await page.waitForTimeout(190); await page.keyboard.up(k); await page.waitForTimeout(120); }
    const before = await page.evaluate(() => ({ x: LAG._t.me().x, y: LAG._t.me().y, name: LAG._t.S().run.surv.name, scr: LAG._t.scr() }));
    if (before.scr !== 'map') bad.push('not in the town after Start: ' + before.scr);
    if (before.x === start.x && before.y === start.y) bad.push('the survivor did not walk');
    // Select's note, the Start menu, Party, the detail page, back
    await page.keyboard.press('Backspace'); await page.waitForTimeout(80);
    await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.menu()) !== 'menu') bad.push('Start did not open the menu');
    await page.keyboard.press('z'); await page.waitForTimeout(100);
    if (await page.evaluate(() => LAG._t.scr()) !== 'party') bad.push('Party did not open');
    await page.keyboard.press('z'); await page.waitForTimeout(100);
    if (await page.evaluate(() => LAG._t.scr()) !== 'detail') bad.push('A on the party card did not open the details');
    await page.keyboard.press('x'); await page.keyboard.press('x'); await page.waitForTimeout(100);
    if (await page.evaluate(() => LAG._t.scr()) !== 'map') bad.push('B did not come back to the town');
    await ctx.close();
    // reopen with the same storage: Continue drops you back exactly where you were
    ({ ctx, page, errors } = await fresh());
    await page.evaluate(() => LAG._t.make({ template: 'June', seed: 99 }));
    await page.keyboard.press('z');
    await page.keyboard.down('ArrowRight'); await page.waitForTimeout(190); await page.keyboard.up('ArrowRight'); await page.waitForTimeout(150);
    const pos1 = await page.evaluate(() => [LAG._t.me().x, LAG._t.me().y]);
    await page.reload(); await page.waitForTimeout(700);
    if (await page.evaluate(() => LAG._t.scr()) !== 'title') bad.push('reopening did not land on the title');
    const hasCont = await page.evaluate(() => LAG._t.S().run && LAG._t.S().run.surv.name);
    if (hasCont !== 'June') bad.push('the world was not there after reopening');
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('z'); await page.waitForTimeout(150);   // Continue
    const pos2 = await page.evaluate(() => [LAG._t.scr(), LAG._t.me().x, LAG._t.me().y]);
    if (pos2[0] !== 'map' || pos2[1] !== pos1[0] || pos2[2] !== pos1[1]) bad.push(`Continue did not drop you back where you were (${pos2.join()} vs ${pos1.join()})`);
    if (await page.evaluate(() => LAG._t.note())) bad.push('the first note showed again after reopening');
    // the save code: export, start a different world, import, the first world is back
    const code = await page.evaluate(() => LAG.exportCode());
    await page.evaluate(() => LAG._t.make({ template: 'Hank', seed: 5 }));
    const okCode = await page.evaluate(c => { const o = LAG.readCode(c); if (!o) return false; LAG.applyCode(o); return LAG._t.S().run.surv.name; }, code);
    if (okCode !== 'June') bad.push('importing the code did not bring the first world back: ' + okCode);
    if (await page.evaluate(() => LAG.readCode('LA1:not a code') || LAG.readCode('RL1:eyJ9') || LAG.readCode(''))) bad.push('a bad code was accepted');
    // Import through the screens: a bad code says so and changes nothing
    await page.evaluate(() => LAG._t.go('title'));
    await page.keyboard.press('ArrowUp'); await page.keyboard.press('z'); await page.waitForTimeout(150);
    const err = await page.evaluate(() => { const o = LAG._ovl; o.field.value = 'nonsense'; o.ok(); return document.querySelector('#ovl .err').textContent; });
    if (err !== "That code didn't work.") bad.push('a bad code did not say so: ' + err);
    if (await page.evaluate(() => LAG._t.S().run.surv.name) !== 'June') bad.push('a bad code changed the world');
    await page.evaluate(() => LAG._ovl.close());
    // the whole way through by D-pad: New world, Blank, a typed name, a job, Start
    await page.evaluate(() => { LAG._t.S().run = null; localStorage.clear(); location.reload(); });
    await page.waitForTimeout(800);
    const keys = async ks => { for (const k of ks) { await page.keyboard.press(k); await page.waitForTimeout(40); } };
    await keys(['z']);                                    // New world
    if (await page.evaluate(() => LAG._t.scr()) !== 'world') bad.push('New world did not open');
    await keys(['ArrowRight']);                           // Harsh
    await keys(['w']);                                    // to the builder
    await keys(['ArrowDown', 'z']);                       // Blank
    await keys(['z']); await page.waitForTimeout(80);     // type a name
    await page.keyboard.type('Wanda'); await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    await keys(['w', 'ArrowDown', 'ArrowDown', 'z']);     // Job: Mechanic
    await keys(['w', 'w', 'w', 'w']);                     // points, traits, want, looks
    await keys(['z']);                                    // Ready: Start
    if (!(await page.evaluate(() => LAG._t.ask()))) bad.push('Start did not ask first');
    if (await page.evaluate(() => LAG._t.ask() && LAG._t.ask().sel) !== 1) bad.push('the cursor did not start on Not yet');
    await keys(['ArrowUp', 'z']); await page.waitForTimeout(100);
    const made = await page.evaluate(() => { const r = LAG._t.S().run; return r && [r.surv.name, r.surv.job, r.preset, LAG._t.scr()].join(); });
    if (made !== 'Wanda,mechanic,harsh,map') bad.push('the D-pad world came out ' + made);
    // and by tap: Start menu rows, then the title's rows
    await keys(['z', 'Enter']);
    if (!(await tapHit(page, '(h)=>h.x>100&&h.y>60&&h.w<130'))) bad.push('no tappable rows in the Start menu');
    if (await page.evaluate(() => LAG._t.scr()) !== 'party') bad.push('tapping Party did not open it');
    await keys(['x']);
    await page.evaluate(() => LAG._t.go('title'));
    await page.waitForTimeout(80);
    await tapHit(page, '(h)=>h.x<20&&h.w<130&&h.h<30');
    if (await page.evaluate(() => LAG._t.scr() === 'title' && !LAG._t.ask())) bad.push('tapping New world did nothing');
    report('part A: templates, Blank, the builder rules, seeds, reopening, the save code, D-pad and tap', [...bad, ...errors]);
    await ctx.close();
  }

  // 4. test saves
  for (const f of fs.readdirSync(path.join(__dirname, '..', 'test-saves')).filter(f => f.endsWith('.json')).sort()) {
    const T = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'test-saves', f), 'utf8'));
    const { ctx, page, errors } = await fresh({ init: `(()=>{if(sessionStorage.getItem('loaded'))return;sessionStorage.setItem('loaded',1);localStorage.clear();const k=${JSON.stringify(T.keys)};for(const n in k)localStorage.setItem(n,k[n])})()` });
    await page.reload(); await page.waitForTimeout(600);
    const probs = [];
    const v = await page.evaluate(() => +localStorage.getItem('la.version'));
    if (v !== await page.evaluate(() => LAG.VERSION)) probs.push('version ' + v);
    if (T.keys['la.run']) {
      await page.evaluate(() => LAG._t.go('map')); await page.waitForTimeout(200);
      const got = await page.evaluate(() => ({ scr: LAG._t.scr(), name: LAG._t.S().run.surv.name, x: LAG._t.me().x, y: LAG._t.me().y, sec: LAG._t.S().run.town && LAG._t.S().run.town.sec, day: LAG._t.S().run.clock.day }));
      // a save from an older version upgrades: the town is built from its seed and the survivor wakes there (spec 002, Saves)
      // from version 4 on, the run carries over as it was (spec 004, Wiring: an old Part C save upgrades with no hideout)
      const exp = T.version >= 4 ? (T.expect || {}) : { name: T.expect && T.expect.name, scr: 'map', sec: 'houses', day: 1 };
      for (const k in exp) if (got[k] !== exp[k]) probs.push(`${k} is ${got[k]}, expected ${exp[k]}`);
      if (await blankCanvas(page)) probs.push('the town is blank');
    }
    report('test save: ' + f, [...probs, ...errors]);
    await ctx.close();
  }


  // 6. part B (spec 002, Done when)
  {
    const bad = [];
    let { ctx, page, errors } = await fresh();
    // the generator: same seed, same town; 3 seeds give 15 to 20 places a section, all reachable, joined by the road
    const gen = await page.evaluate(seeds => seeds.map(s => {
      const sig = T => JSON.stringify(['houses', 'strip'].map(k => { const S = T[k]; return [S.places.map(p => [p.name, p.door, p.inside.W, p.inside.H]), S.spots.map(x => [x.kind, x.x, x.y, x.items]), S.props.map(p => [p.k, p.x, p.y])]; }));
      const a = LAT.make(s, 'standard'), b = LAT.make(s, 'standard'), out = { seed: s, same: sig(a) === sig(b), secs: {} };
      ['houses', 'strip'].forEach(k => {
        const S = a[k], R = LAT.reach(S), kinds = {};
        S.places.forEach(p => kinds[p.kind] = (kinds[p.kind] || 0) + 1);
        const guns = S.spots.filter(x => ['gunCounter', 'pawnCase'].indexOf(x.kind) < 0).reduce((n, x) => n + x.items.filter(i => LAI.ITEMS[i.id].gun).length, 0);
        out.secs[k] = { places: S.places.length, kinds, reach: R, meals: S.meals, exits: S.exits.map(e => e.to), guns, brands: S.places.map(p => p.name) };
      });
      ['gentle', 'harsh'].forEach(pr => { const T = LAT.make(s, pr); out[pr] = [T.houses.meals, T.strip.meals]; });
      return out;
    }), SEEDS);
    for (const r of gen) {
      if (!r.same) bad.push(`seed ${r.seed}: the same seed made a different town`);
      for (const k of ['houses', 'strip']) {
        const x = r.secs[k];
        if (x.places < 15 || x.places > 20) bad.push(`seed ${r.seed} ${k}: ${x.places} places`);
        if (x.reach.badPlaces.length) bad.push(`seed ${r.seed} ${k}: can't reach ${x.reach.badPlaces.join(', ')}`);
        if (x.reach.badSpots.length) bad.push(`seed ${r.seed} ${k}: can't reach ${x.reach.badSpots.slice(0, 5).join(', ')}`);
        if (x.meals < 25 || x.meals > 35) bad.push(`seed ${r.seed} ${k}: ${x.meals} meals of food on Standard`);
        if (x.guns > 1) bad.push(`seed ${r.seed} ${k}: ${x.guns} guns lying around (at most 1)`);
        if (x.exits[0] !== (k === 'houses' ? 'strip' : 'houses')) bad.push(`seed ${r.seed} ${k}: the road doesn't join the sections`);
      }
      if ((r.secs.houses.kinds.home || 0) < 10) bad.push(`seed ${r.seed}: only ${r.secs.houses.kinds.home} homes`);
      if (!r.secs.houses.kinds.school || !r.secs.houses.kinds.church || !r.secs.houses.kinds.shed) bad.push(`seed ${r.seed}: the houses are missing the school, church or park shed`);
      if (!r.secs.strip.kinds.gas || !r.secs.strip.kinds.barn) bad.push(`seed ${r.seed}: the strip has no Star Fuel or Bargain Barn`);
      if (r.gentle[0] <= r.secs.houses.meals || r.harsh[0] >= r.secs.houses.meals) bad.push(`seed ${r.seed}: food doesn't follow the preset (${r.gentle[0]}, ${r.secs.houses.meals}, ${r.harsh[0]})`);
      console.log(`     seed ${r.seed}: houses ${r.secs.houses.places} places (${r.secs.houses.kinds.home} homes, ${r.secs.houses.meals} meals), strip ${r.secs.strip.places} places (${r.secs.strip.meals} meals)`);
    }
    // the clock: each action costs its time (spec 002, 3); menus stop it
    const clk = await page.evaluate(() => {
      const t = LAG._t, A = t.act, out = {};
      t.make({ template: 'Ray', seed: 4242 }); A.closeNote();
      const S = () => t.S().run, m = () => S().clock.day * 1440 + S().clock.min;
      // a step
      let m0 = m(), me = t.me(), pl = t.here(), ins = pl.inside;
      const dirs = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] };
      for (const d in dirs) { const nx = me.x + dirs[d][0], ny = me.y + dirs[d][1]; if (LAT.passIn(ins, nx, ny) && !ins.spotAt[ny * ins.W + nx]) { out.dir = d; break; } }
      // a search
      const si = pl.spots.find(i => !t.sec().spots[i].lock || t.sec().spots[i].lock < 0), sp = t.sec().spots[si];
      const adj = [[0, 1], [0, -1], [1, 0], [-1, 0]].map(d => [sp.x + d[0], sp.y + d[1], d]).find(c => LAT.passIn(ins, c[0], c[1]) && !ins.spotAt[c[1] * ins.W + c[0]] && !(c[0] >= sp.x && c[0] < sp.x + sp.w && c[1] >= sp.y && c[1] < sp.y + sp.h));
      A.at(t.S().run.town.inside, adj[0], adj[1], 0); A.face(adj[2][1] === 1 ? 'up' : adj[2][1] === -1 ? 'down' : adj[2][0] === 1 ? 'left' : 'right');
      m0 = m(); A.a(); out.search = m() - m0; out.loot = !!t.loot() || 'empty';
      m0 = m(); A.a(); out.searchAgain = m() - m0; A.takeAll();
      // travel
      A.leave(); m0 = m(); A.travel('strip', false); out.walk = m() - m0; out.sec = S().town.sec;
      m0 = m(); A.travel('houses', false); out.walkBack = m() - m0;
      return out;
    });
    if (clk.search !== 10) bad.push('searching took ' + clk.search + ' minutes, not 10');
    if (clk.searchAgain !== 0) bad.push('looking in a searched spot again cost ' + clk.searchAgain + ' minutes');
    if (clk.walk !== 180 || clk.walkBack !== 180 || clk.sec !== 'strip') bad.push(`the walk between sections took ${clk.walk} / ${clk.walkBack} minutes (${clk.sec})`);
    // a real step on the D-pad costs a minute; Start menu, party and the loot list stop the clock
    await page.keyboard.press('z'); await page.waitForTimeout(80);
    const c0 = await page.evaluate(() => LAG._t.S().run.clock.min);
    const free = await page.evaluate(() => { const t = LAG._t, me = t.me(), S = t.sec(); return ['up', 'down', 'left', 'right'].find(d => { const v = StudioMove.DIRS[d]; return LAT.passOut(S, me.x + v[0], me.y + v[1]) && !S.doorAt[(me.y + v[1]) * 60 + me.x + v[0]]; }); });
    const keyOf = { up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' };
    await page.keyboard.down(keyOf[free]); await page.waitForTimeout(150); await page.keyboard.up(keyOf[free]); await page.waitForTimeout(250);
    const c1 = await page.evaluate(() => LAG._t.S().run.clock.min);
    if (c1 - c0 !== 1) bad.push('a step cost ' + (c1 - c0) + ' minutes, not 1');
    await page.keyboard.press('Enter'); await page.waitForTimeout(600); await page.keyboard.press('z'); await page.waitForTimeout(600); await page.keyboard.press('x'); await page.waitForTimeout(100);
    await page.keyboard.press('q'); await page.keyboard.press('w'); await page.waitForTimeout(400);
    if (await page.evaluate(() => LAG._t.S().run.clock.min) !== c1) bad.push('opening menus moved the clock');
    // time cuts: Steady Hands halves a search, the store clerk halves it in stores
    const cuts = await page.evaluate(() => {
      const t = LAG._t, A = t.act, out = {};
      const trySearch = (o, kind) => {
        t.make(o); A.closeNote();
        const S = t.sec(), T = t.town(), secId = kind === 'home' ? 'houses' : 'strip';
        if (secId === 'strip') A.travel('strip', false);
        const Sx = t.sec(), pi = Sx.places.findIndex(p => p.kind === kind && p.lock < 0), p = Sx.places[pi];
        A.enter(pi);
        const si = p.spots.find(i => Sx.spots[i].lock < 0), sp = Sx.spots[si], ins = p.inside;
        const c = [[0, 1, 'up'], [0, -1, 'down'], [1, 0, 'left'], [-1, 0, 'right']].map(d => [sp.x + d[0], sp.y + d[1], d[2]]).find(q => LAT.passIn(ins, q[0], q[1]) && !ins.spotAt[q[1] * ins.W + q[0]]);
        A.at(pi, c[0], c[1], 0); A.face(c[2]);
        const m0 = t.S().run.clock.min; A.a(); return t.S().run.clock.min - m0;
      };
      out.steady = trySearch({ template: 'Dale', seed: 4242 }, 'home');
      out.clerkStore = trySearch({ template: 'Kevin', seed: 4242 }, 'gas');
      out.clerkHome = trySearch({ template: 'Kevin', seed: 4242 }, 'home');
      return out;
    });
    if (cuts.steady !== 5) bad.push('Steady Hands searched in ' + cuts.steady + ' minutes, not 5');
    if (cuts.clerkStore !== 5 || cuts.clerkHome !== 10) bad.push(`the clerk searched a store in ${cuts.clerkStore} and a home in ${cuts.clerkHome} minutes`);
    // locks: key, pick, force and kick each cost their time and open the lock (spec 002, 7)
    const locks = await page.evaluate(() => {
      const t = LAG._t, A = t.act, out = [];
      const one = (o, choose) => {
        t.make(o); A.closeNote(); A.leave();
        const S = t.sec(), li = S.locks.findIndex(L => L.what === 'door' && L.place >= 0);
        if (li < 0) return 'no lock';
        A.lockMenu(li); const q = t.ask(); const c = q.choices.find(x => choose.test(x.label));
        if (!c) return 'no choice like ' + choose + ' in ' + q.choices.map(x => x.label).join(' / ');
        const m0 = t.S().run.clock.min; c.run();
        return { min: t.S().run.clock.min - m0, state: t.S().run.town.locks[S.locks[li].id] || 'shut', label: c.label };
      };
      out.push(one({ template: 'Luis', seed: 90210 }, /^Force/));
      out.push(one({ template: 'Rita', seed: 90210 }, /^Kick/));
      out.push(one({ template: 'Dale', seed: 90210 }, /^Pick/));
      return out;
    });
    const [force, kick, pick] = locks;
    if (typeof force === 'string' || force.min !== 5 || force.state !== 'broken') bad.push('forcing a lock: ' + JSON.stringify(force));
    if (typeof kick === 'string' || kick.min !== 10 || kick.state !== 'broken') bad.push('kicking a door: ' + JSON.stringify(kick));
    if (typeof pick === 'string' || pick.min !== 10) bad.push('picking a lock with Steady Hands: ' + JSON.stringify(pick));
    // the town's state survives a reload: a searched spot stays searched, seen tiles stay seen, you're where you were
    await page.evaluate(() => { const t = LAG._t, A = t.act; t.make({ template: 'June', seed: 1 }); A.closeNote(); A.leave(); });
    const st1 = await page.evaluate(() => { const t = LAG._t; return { x: t.me().x, y: t.me().y, seen: t.seenTile('houses', t.me().x, t.me().y), spots: Object.keys(t.S().run.town.spots).length }; });
    await page.reload(); await page.waitForTimeout(700);
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('z'); await page.waitForTimeout(200);
    const st2 = await page.evaluate(() => { const t = LAG._t; return { scr: t.scr(), x: t.me().x, y: t.me().y, seen: t.seenTile('houses', t.me().x, t.me().y), spots: Object.keys(t.S().run.town.spots).length }; });
    if (st2.scr !== 'map' || st2.x !== st1.x || st2.y !== st1.y || !st2.seen || st2.spots !== st1.spots) bad.push('the town did not come back after a reload: ' + JSON.stringify([st1, st2]));
    // 7 days of looting (spec 002, Done when): walk to each place, open it, search every spot, take what fits; wait out the dark
    const week = await page.evaluate(() => {
      const t = LAG._t, A = t.act, out = { searched: 0, places: 0 };
      t.make({ template: 'Luis', seed: 4242 }); A.closeNote();
      const run = () => t.S().run, S = t.sec();
      const bfs = (W, H, pass, sx, sy, goal) => {
        const seen = new Int32Array(W * H).fill(-1), q = [[sx, sy]]; seen[sy * W + sx] = 0;
        while (q.length) { const [x, y] = q.shift(); if (goal(x, y)) return { x, y, d: seen[y * W + x] }; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const nx = x + dx, ny = y + dy; if (nx < 0 || ny < 0 || nx >= W || ny >= H || seen[ny * W + nx] >= 0 || !pass(nx, ny)) continue; seen[ny * W + nx] = seen[y * W + x] + 1; q.push([nx, ny]); } }
        return null;
      };
      const unlock = li => { for (let k = 0; k < 4 && !run().town.locks[S.locks[li].id]; k++) { A.lockMenu(li); const q = t.ask(); (q.choices.find(c => /^Use/.test(c.label)) || q.choices.find(c => /^Pick/.test(c.label) && k < 2) || q.choices.find(c => /^Force|^Kick/.test(c.label)) || q.choices[0]).run(); } };
      // this week checks looting, not staying alive (part C's bot runs check that): needs are topped up as it goes
      const fed = () => { const n = run().surv.needs; n.hunger = n.sleep = n.health = n.san = 100; run().surv.wounds = []; run().surv.inf = null; };
      const night = () => { fed(); if (t.darkness() > 0.5) { const c = run().clock; const to = c.min < 360 ? 360 - c.min : 1440 - c.min + 360; t.pass(to); } };
      // leave the wake house first, then go round the places nearest first
      const first = t.S().run.town.inside;
      const todo = S.places.map((p, i) => i);
      let guard = 0;
      while (run().clock.day < 8 && todo.length && guard++ < 200) {
        night();
        const tw = run().town;
        if (tw.inside < 0) {
          const doorTiles = {}; todo.forEach(i => { const d = S.places[i].door; doorTiles[(d.y + 1) * 60 + d.x] = i; });
          const hit = bfs(60, 60, (x, y) => LAT.passOut(S, x, y) && !S.doorAt[y * 60 + x], tw.x, tw.y, (x, y) => doorTiles[y * 60 + x] != null);
          if (!hit) break;
          const pi = doorTiles[hit.y * 60 + hit.x]; A.at(-1, hit.x, hit.y, hit.d);
          const p = S.places[pi]; if (p.lock >= 0) unlock(p.lock);
          t.pass(1); A.enter(pi);
        }
        const pi = run().town.inside, p = S.places[pi], ins = p.inside; out.places++;
        todo.splice(todo.indexOf(pi), 1);
        for (const si of p.spots) {
          const sp = S.spots[si];
          const pass = (x, y) => LAT.passIn(ins, x, y) && !(ins.doorAt[y * ins.W + x] && ins.doors[ins.doorAt[y * ins.W + x] - 1].lock >= 0 && !run().town.locks[S.locks[ins.doors[ins.doorAt[y * ins.W + x] - 1].lock].id]);
          const adj = (x, y) => [[0, 1, 'up'], [0, -1, 'down'], [1, 0, 'left'], [-1, 0, 'right']].find(d => { const ax = x - d[0], ay = y - d[1]; return ax >= sp.x && ax < sp.x + sp.w && ay >= sp.y && ay < sp.y + sp.h; });
          let hit = bfs(ins.W, ins.H, pass, run().town.x, run().town.y, (x, y) => !!adj(x, y));
          if (!hit) { // behind a locked inside door: open it, then try again
            ins.doors.forEach(d => { if (d.lock >= 0) unlock(d.lock); });
            hit = bfs(ins.W, ins.H, pass, run().town.x, run().town.y, (x, y) => !!adj(x, y));
          }
          if (!hit) continue;
          A.at(pi, hit.x, hit.y, hit.d); A.face(adj(hit.x, hit.y)[2]);
          for (let k = 0; k < 4; k++) { A.a(); if (t.ask()) { const q = t.ask(); (q.choices.find(c => /^Pick/.test(c.label)) || q.choices.find(c => /^Force/.test(c.label)) || q.choices[q.choices.length - 1]).run(); continue; } break; }
          if (run().town.spots[sp.id]) out.searched++;
          A.takeAll();
          night();
        }
        const ex = bfs(ins.W, ins.H, (x, y) => LAT.passIn(ins, x, y), run().town.x, run().town.y, (x, y) => x === ins.exit.x && y === ins.exit.y - 1);
        A.at(pi, ins.exit.x, ins.exit.y - 1, ex ? ex.d : 0); A.leave();
      }
      const looted = S.places.filter(p => run().town.marks[p.id] === 'looted').length;
      out.looted = looted; out.total = S.places.length; out.day = run().clock.day; out.clock = t.clockText(run().clock.min);
      out.bag = t.used() + '/' + t.cap(); out.hunger = Math.round(run().surv.needs.hunger); out.notes = run().surv.notes.map(n => n.id).join(',');
      return out;
    });
    console.log(`     a week of looting: ${week.looted} of ${week.total} houses places looted by day ${week.day} ${week.clock} (${week.searched} spots searched, bag ${week.bag}, notes: ${week.notes})`);
    if (week.looted < week.total * 0.6) bad.push(`only ${week.looted} of ${week.total} places looted after a week`);
    if (week.day < 2) bad.push('the week ended on day ' + week.day);
    report('part B: the generator, the clock, menus, locks, reloads and a week of looting', [...bad, ...errors]);
    await ctx.close();
  }

  // 6b. the Bag (spec 002, 8 to 10): L opens it and stops the clock; eating, equipping, wearing, reading, the lights,
  //     dropping into piles and picking them back up, crafting on the Recipes page, the grid at every size, by D-pad and tap
  {
    const bad = [];
    let { ctx, page, errors } = await fresh();
    const r = await page.evaluate(() => {
      const t = LAG._t, A = t.act, out = [], run = () => t.S().run, m = () => run().clock.day * 1440 + run().clock.min;
      const B = t.bag(), R = B.rules, items = () => run().surv.bag.items, find = id => items().find(i => i.id === id);
      t.make({ template: 'Tommy', seed: 4242 }); A.closeNote();
      // the line cook: knife in hand, a can opener and 2 cans of beans
      if (!find('knife') || !find('knife').hand) out.push('the job\'s weapon is not in hand at the start');
      // eat a can with the can opener: 10 minutes, Hunger +40
      run().surv.needs.hunger = 30; let m0 = m(); R.eat(find('beans'));
      if (m() - m0 !== 10) out.push('eating a can with the opener took ' + (m() - m0) + ' min');
      if (Math.round(run().surv.needs.hunger) !== 70) out.push('beans gave hunger ' + run().surv.needs.hunger);
      if (find('beans').n !== 1) out.push('eating did not use up a can');
      // without the opener a knife opens it in 20; with neither you can't
      const op = find('canopener'); items().splice(items().indexOf(op), 1);
      m0 = m(); R.eat(find('beans')); if (m() - m0 !== 20) out.push('a can opened with the knife took ' + (m() - m0) + ' min');
      t.give({ id: 'ravioli', n: 1 }); const kn = find('knife'); items().splice(items().indexOf(kn), 1);
      m0 = m(); if (R.eat(find('ravioli')) || m() !== m0) out.push('ate a can with no opener and no knife');
      // equip: one weapon in hand at a time
      t.give({ id: 'bat', n: 1 }); t.give({ id: 'pipe', n: 1 }); R.equip(find('bat')); R.equip(find('pipe'));
      if (find('bat').hand || !find('pipe').hand) out.push('equipping did not move the weapon in hand');
      // a duffel bag: wearing it swaps the old bag into your slots and makes every step 2 minutes
      run().surv.bag.items = items().filter(i => i.id !== 'ravioli');
      t.give({ id: 'fannypack', n: 1 }); t.give({ id: 'duffel', n: 1 });
      const worn0 = run().surv.bag.worn; R.wear(find('duffel'));
      if (run().surv.bag.worn !== 'duffel' || (worn0 && !find(worn0))) out.push('swapping bags failed (' + worn0 + ' -> ' + run().surv.bag.worn + ')');
      const me = t.me(); A.at(run().town.inside, me.x, me.y, 0); m0 = m(); A.at(run().town.inside, me.x, me.y, 1);
      if (m() - m0 !== 2) out.push('a step in a duffel bag took ' + (m() - m0) + ' min');
      // reading a how-to magazine: 30 minutes, a new recipe; reading it again teaches nothing and costs nothing
      run().surv.recipes = ['torch']; t.give({ id: 'magFixer', n: 1 }); m0 = m(); R.read(find('magFixer'));
      if (m() - m0 !== 30 || run().surv.recipes.indexOf('nailBat') < 0) out.push('reading took ' + (m() - m0) + ' min and taught ' + run().surv.recipes.join(','));
      m0 = m(); R.read(find('magFixer')); if (m() !== m0) out.push('reading a known magazine cost time');
      // crafting a torch: rags + scrap wood + a lighter, 15 minutes; the parts are used up, the lighter kept
      t.give({ id: 'rags', n: 2 }); t.give({ id: 'wood', n: 1 });
      const RP = B.recipes, torch = LAI.RECIPES.find(x => x.id === 'torch');
      if (RP.ready(torch)) out.push('the torch was ready without a lighter');
      t.give({ id: 'lighter', n: 1 });
      if (!RP.ready(torch)) out.push('the torch was not ready with every part: ' + RP.missing(torch));
      m0 = m(); RP.make(torch);
      if (m() - m0 !== 15) out.push('a small craft took ' + (m() - m0) + ' min');
      if (!find('torch') || find('wood') || find('rags').n !== 1 || !find('lighter')) out.push('crafting the torch took the wrong parts');
      // the torch lights, shows more around you at night, and burns out after 2 hours
      R.light(find('torch')); if (!run().town.torch) out.push('the torch did not light');
      t.pass(121); if (run().town.torch || find('torch')) out.push('the torch did not burn out after 2 hours');
      // the nail bat: the bat goes, the nail bat comes in its place (and in hand if the bat was)
      R.equip(find('bat')); t.give({ id: 'hammer', n: 1 }); t.give({ id: 'nails', n: 6 }); RP.make(LAI.RECIPES.find(x => x.id === 'nailBat'));
      if (find('bat') || !find('nailbat') || !find('nailbat').hand || !find('hammer') || t.C.count('nails') !== 2) out.push('the nail bat recipe went wrong');
      // a weapon fix puts back 30% of the full wear (spec 003, 5): 40 → 70
      find('nailbat').w = 40; t.give({ id: 'ducttape', n: 1 }); run().surv.recipes.push('weaponFix'); RP.make(LAI.RECIPES.find(x => x.id === 'weaponFix'));
      if (find('nailbat').w !== 70 || find('ducttape')) out.push('the weapon fix left wear at ' + find('nailbat').w);
      // the flashlight turns on in the bag and off again
      t.give({ id: 'flashlight', n: 1, charge: 480 }); R.light(find('flashlight')); const on = run().town.flash; R.light(find('flashlight'));
      if (!on || run().town.flash) out.push('the bag did not turn the flashlight on and off');
      // dropping leaves a pile on this tile; it stays after you walk away, and A picks it back up
      const x0 = t.me().x, y0 = t.me().y, ins = run().town.inside; R.drop(find('pipe'));
      if (find('pipe') || !t.pileAt(x0, y0)) out.push('dropping did not leave a pile');
      return { out, ins, x0, y0 };
    });
    bad.push(...r.out);
    // the pile survives a reload; walk off it, face it, and A opens it
    await page.reload(); await page.waitForTimeout(600); await page.evaluate(() => LAG._t.go('map')); await page.waitForTimeout(200);
    const pile = await page.evaluate(o => {
      const t = LAG._t, A = t.act, run = () => t.S().run, out = [];
      if (!t.pileAt(o.x0, o.y0)) out.push('the pile was gone after a reload');
      const p = t.here(), ins = p.inside, D = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] }, back = { right: 'left', left: 'right', down: 'up', up: 'down' };
      const d = Object.keys(D).find(k => LAT.passIn(ins, o.x0 + D[k][0], o.y0 + D[k][1]) && !ins.spotAt[(o.y0 + D[k][1]) * ins.W + o.x0 + D[k][0]]);
      A.at(o.ins, o.x0 + D[d][0], o.y0 + D[d][1], 1); A.face(back[d]); A.a();
      if (!t.loot()) out.push('A next to the pile did not open it'); else { A.takeAll(); }
      if (!run().surv.bag.items.find(i => i.id === 'pipe') || t.pileAt(o.x0, o.y0)) out.push('picking the pile back up failed');
      return out;
    }, r);
    bad.push(...pile);
    // L opens the bag and stops the clock; the D-pad moves the cursor, A opens the card, B closes it; R/L flip pages
    await page.evaluate(() => { LAU.toast('', 1); });
    const c0 = await page.evaluate(() => LAG._t.S().run.clock.min);
    await page.keyboard.press('q'); await page.waitForTimeout(150);
    if (await page.evaluate(() => LAG._t.scr()) !== 'bag') bad.push('L did not open the bag');
    await page.keyboard.press('ArrowRight'); await page.keyboard.press('z'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.bag().st.focus) !== 'card') bad.push('A on an item did not open its actions');
    await page.keyboard.press('x'); await page.keyboard.press('q'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.bag().st.page) !== 'recipes') bad.push('L in the bag did not flip to Recipes');
    await page.keyboard.press('w'); await page.waitForTimeout(500);
    if (await page.evaluate(() => LAG._t.bag().st.page) !== 'bag') bad.push('R on Recipes did not flip back to the bag');
    if (await page.evaluate(() => LAG._t.S().run.clock.min) !== c0) bad.push('the bag moved the clock');
    await page.keyboard.press('x'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.scr()) !== 'map') bad.push('B did not close the bag');
    // by tap: tap a square, tap it again for its card, tap DROP
    await page.evaluate(() => LAG._t.go('bag', 'bag')); await page.waitForTimeout(120);
    const n0 = await page.evaluate(() => LAG._t.S().run.surv.bag.items.length);
    await tapHit(page, '(h => h.w >= 20 && h.w <= 70 && h.h >= 20 && h.h <= 32 && h.y > 40 && h.y < 80 && h.x < 20)'); await tapHit(page, '(h => h.w >= 20 && h.w <= 70 && h.h >= 20 && h.h <= 32 && h.y > 40 && h.y < 80 && h.x < 20)');
    if (await page.evaluate(() => LAG._t.bag().st.focus) !== 'card') bad.push('tapping a square twice did not open its card');
    await tapHit(page, '((h, i, a) => h.h === 15 && h.y > 150 && h.x === Math.max(...a.filter(q => q.h === 15 && q.y > 150).map(q => q.x)))');
    if (await page.evaluate(() => LAG._t.S().run.surv.bag.items.length) !== n0 - 1) bad.push('tapping DROP did not drop the item');
    report('the Bag: eat, equip, wear, read, lights, piles, crafting, L/R pages, D-pad and tap', [...bad, ...errors]);
    await ctx.close();
  }
  // the Bag at every size: the biggest bag (Strong Back pockets and a hiking pack, 16 squares) still leaves room for the card
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h });
    const probs = [];
    const fit = await page.evaluate(() => {
      const t = LAG._t; t.make({ template: 'Hank', seed: 1 }); t.act.closeNote();
      const b = t.S().run.surv.bag; b.worn = 'hikingpack';
      ['beans', 'soda', 'water', 'fireaxe', 'shovel', 'ducttape', 'rags', 'firstaid', 'bat', 'radio', 'lighter'].forEach(id => t.give({ id, n: 1 }));
      t.go('bag', 'bag'); const G = t.bag().lay();
      return { pockets: b.pockets, cells: G.L.cells.length, s: G.s, cardTop: G.py + G.ph + 6, H: LAU.H, lost: G.L.first.filter(f => f < 0).length };
    });
    await page.waitForTimeout(200);
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `bag-${w}x${h}.png`) });
    if (fit.H - 16 - fit.cardTop < 60) probs.push(`only ${fit.H - 16 - fit.cardTop} px left for the item card`);
    if (fit.lost) probs.push(fit.lost + ' items had no square');
    for (const k of ['up', 'down', 'left', 'right']) for (let i = 0; i < 20; i++) await page.keyboard.press({ up: 'ArrowUp', down: 'ArrowDown', left: 'ArrowLeft', right: 'ArrowRight' }[k]);
    await page.evaluate(() => LAG._t.bag().st.page = 'recipes'); await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `recipes-${w}x${h}.png`) });
    report(`${w} x ${h}: the Bag with ${fit.cells} squares at ${fit.s} px (dist/bag-${w}x${h}.png, recipes-${w}x${h}.png)`, [...probs, ...errors]);
    await ctx.close();
  }

  // 6c. the Notebook (spec 002, 11): Start → Notebook, Notes with the day and time, scrolling, the shared Recipes page,
  //     L/R pages, the clock stopped, at every size
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h });
    const bad = [];
    await page.evaluate(() => {
      const t = LAG._t; t.make({ template: 'Rita', seed: 90210 }); t.act.closeNote();
      const n = t.S().run.surv.notes;
      for (let i = 0; i < 12; i++) n.push({ id: 'test' + i, day: 1 + (i >> 2), min: 480 + i * 37, sec: 'houses', text: 'Test note ' + (i + 1) + ': the long way round the back of the church, past the shed and the swings.' });
      LAU.toast('', 1);
    });
    const c0 = await page.evaluate(() => LAG._t.S().run.clock.min);
    // Start, then the Notebook row (the second row)
    await page.keyboard.press('Enter'); await page.waitForTimeout(80);
    const rows = await page.evaluate(() => { const t = LAG._t; return t.menu(); });
    if (rows !== 'menu') bad.push('Start did not open the menu');
    await page.keyboard.press('ArrowDown'); await page.keyboard.press('z'); await page.waitForTimeout(120);
    if (await page.evaluate(() => LAG._t.scr()) !== 'notebook') bad.push('Start → Notebook did not open the notebook');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `notebook-${w}x${h}.png`) });
    // the newest note shows first; Up scrolls back to older ones and stops at the first; Down comes back
    const max = await page.evaluate(() => LAG._t.book().maxOff());
    if (max < 1) bad.push('13 notes all fit on one page at ' + LAU.H + ' px, so scrolling was not checked');
    for (let i = 0; i < max + 5; i++) await page.keyboard.press('ArrowUp');
    if (await page.evaluate(() => LAG._t.book().st.off) !== max) bad.push('Up did not scroll to the oldest note');
    for (let i = 0; i < max + 5; i++) await page.keyboard.press('ArrowDown');
    if (await page.evaluate(() => LAG._t.book().st.off) !== 0) bad.push('Down did not come back to the newest note');
    // R to Recipes (the same page as the Bag's), L back
    await page.keyboard.press('w'); await page.waitForTimeout(450);
    if (await page.evaluate(() => LAG._t.book().st.page) !== 'recipes') bad.push('R did not flip to Recipes');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `notebook-recipes-${w}x${h}.png`) });
    await page.keyboard.press('q'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.book().st.page) !== 'notes') bad.push('L did not flip back to Notes');
    // by tap: the RECIPES tab
    await tapHit(page, '(h => h.y === 0 && h.h === 21 && h.x > 100 && h.x < 200)');
    if (await page.evaluate(() => LAG._t.book().st.page) !== 'recipes') bad.push('tapping the RECIPES tab did not flip the page');
    if (await page.evaluate(() => LAG._t.S().run.clock.min) !== c0) bad.push('the notebook moved the clock');
    await page.keyboard.press('x'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.scr()) !== 'map') bad.push('B did not close the notebook');
    report(`${w} x ${h}: the Notebook, Notes and Recipes (dist/notebook-${w}x${h}.png, notebook-recipes-${w}x${h}.png)`, [...bad, ...errors]);
    await ctx.close();
  }

  // 6d. the Map screen (spec 002, 2 and 12): R opens it and stops the clock; only places you've seen; the D-pad picks a
  //     place and A changes its mark, which survives a reload; tap; L/R pages; the road map shows the strip only once
  //     you know it, and your bike; walking off the edge opens the road map with the trip question
  {
    const bad = [];
    let { ctx, page, errors } = await fresh();
    await page.evaluate(() => { const t = LAG._t, A = t.act; t.make({ template: 'Rita', seed: 1 }); A.closeNote(); A.leave(); LAU.toast('', 1); });
    const c0 = await page.evaluate(() => LAG._t.S().run.clock.min);
    await page.keyboard.press('w'); await page.waitForTimeout(150);
    if (await page.evaluate(() => LAG._t.scr()) !== 'mapscr') bad.push('R did not open the map');
    const m = await page.evaluate(() => {
      const t = LAG._t, M = t.maps(), run = t.S().run, out = {};
      out.listed = M.places().length; out.seen = t.sec().places.filter(p => run.town.seenPlaces[p.id]).length; out.all = t.sec().places.length;
      out.hidden = M.places().some(p => !run.town.seenPlaces[p.id]);
      // the strip isn't known yet for a nurse who hasn't been there or found a road map
      out.strip = run.town.roads.strip;
      return out;
    });
    if (m.listed !== m.seen || m.hidden) bad.push(`the map listed ${m.listed} places but ${m.seen} have been seen`);
    if (m.listed >= m.all) bad.push('every place showed on day 1, before you saw them');
    if (m.strip) bad.push('the nurse knew the highway strip on day 1');
    // the D-pad moves the pick; A cycles the mark: none, looted, promising, danger, none
    const sel0 = await page.evaluate(() => LAG._t.maps().st.sel);
    for (const k of ['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp', 'ArrowRight']) await page.keyboard.press(k);
    const sel1 = await page.evaluate(() => LAG._t.maps().st.sel);
    if (sel0 === sel1 && m.listed > 1) bad.push('the D-pad did not move the pick');
    const marks = [];
    for (let i = 0; i < 4; i++) { await page.keyboard.press('z'); await page.waitForTimeout(30); marks.push(await page.evaluate(() => { const M = LAG._t.maps(), p = M.places()[M.st.sel]; return LAG._t.S().run.town.marks[p.id] || 'none'; })); }
    if (marks.join(',') !== ['looted', 'promising', 'dangerous', 'none'].join(',') && marks.join(',') !== ['promising', 'dangerous', 'none', 'looted'].join(',') && marks.join(',') !== ['dangerous', 'none', 'looted', 'promising'].join(',') && marks.join(',') !== ['none', 'looted', 'promising', 'dangerous'].join(',')) bad.push('A cycled the marks as ' + marks.join(', '));
    await page.keyboard.press('z'); await page.waitForTimeout(30);
    const kept = await page.evaluate(() => { const M = LAG._t.maps(), p = M.places()[M.st.sel]; return [p.id, LAG._t.S().run.town.marks[p.id] || 'none']; });
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', 'mapscreen-375x667.png') });
    // by tap: a place, then the same place again changes its mark
    const tm0 = await page.evaluate(() => JSON.stringify(LAG._t.S().run.town.marks));
    await tapHit(page, '(h => h.y > 50 && h.y < 220 && h.w >= 8 && h.w < 100 && h.h >= 8 && h.h < 60)'); await tapHit(page, '(h => h.y > 50 && h.y < 220 && h.w >= 8 && h.w < 100 && h.h >= 8 && h.h < 60)');
    if (await page.evaluate(() => JSON.stringify(LAG._t.S().run.town.marks)) === tm0) bad.push('tapping a place twice did not change its mark');
    // R to the road map, L back; the clock never moved
    await page.keyboard.press('w'); await page.waitForTimeout(450);
    if (await page.evaluate(() => LAG._t.maps().st.page) !== 'road') bad.push('R did not flip to the road map');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', 'roadmap-375x667.png') });
    await page.keyboard.press('q'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.maps().st.page) !== 'section') bad.push('L did not flip back to This section');
    if (await page.evaluate(() => LAG._t.S().run.clock.min) !== c0) bad.push('the map moved the clock');
    await page.keyboard.press('x'); await page.waitForTimeout(80);
    if (await page.evaluate(() => LAG._t.scr()) !== 'map') bad.push('B did not close the map');
    // a hand-set mark survives a reload
    await page.reload(); await page.waitForTimeout(600);
    if (await page.evaluate(k => LAG._t.S().run.town.marks[k[0]] || 'none', kept) !== kept[1]) bad.push('a mark set by hand was lost after a reload');
    await page.evaluate(() => LAG._t.go('map')); await page.waitForTimeout(150);
    // walking off the edge: the road map opens behind the question; Not yet costs nothing; Walk goes to the strip in 3 hours
    const trip = await page.evaluate(() => {
      const t = LAG._t, A = t.act, S = t.sec(), ex = S.exits[0], out = {}, m = () => t.S().run.clock.day * 1440 + t.S().run.clock.min;
      A.at(-1, ex.x, ex.y0, 0); let m0 = m(); t.edge(ex.x + 1, ex.y0);
      out.scr = t.scr(); out.page = t.maps().st.page; out.ask = !!t.ask();
      const no = t.ask().choices.find(c => c.no); no.run(); out.back = t.scr(); out.noCost = m() - m0;
      t.edge(ex.x + 1, ex.y0); m0 = m(); t.ask().choices[0].run(); out.walk = m() - m0; out.sec = t.S().run.town.sec; out.after = t.scr();
      out.knows = t.S().run.town.roads.strip;
      return out;
    });
    if (trip.scr !== 'mapscr' || trip.page !== 'road' || !trip.ask) bad.push('walking off the edge did not open the road map with the question');
    if (trip.back !== 'map' || trip.noCost) bad.push('Not yet did not go back to the map for free');
    if (trip.walk !== 180 || trip.sec !== 'strip' || trip.after !== 'map') bad.push(`the walk took ${trip.walk} min to ${trip.sec}`);
    if (!trip.knows) bad.push('the strip was still unknown after walking there');
    report('the Map screen: R, seen places only, picking, marks, tap, L/R pages, the road map and the trip question', [...bad, ...errors]);
    await ctx.close();
  }
  // the Map screen at every size, with a bike parked and a few marks: screenshots for the look check
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h });
    const probs = [];
    await page.evaluate(() => {
      const t = LAG._t, A = t.act; t.make({ template: 'Hank', seed: 4242 }); A.closeNote(); A.leave();
      const S = t.sec(), run = t.S().run;
      for (let y = 0; y < 60; y += 4) for (let x = 0; x < 60; x += 4) A.at(-1, x, y, 0);
      A.at(-1, 20, S.highway, 0);
      S.places.slice(0, 6).forEach((p, i) => run.town.marks[p.id] = ['looted', 'promising', 'dangerous'][i % 3]);
      run.town.bike = { sec: 'houses', taken: true, x: 24, y: S.highway - 1 };
      t.go('mapscr', 'section'); LAU.toast('', 1);
    });
    await page.waitForTimeout(200);
    if (await blankCanvas(page)) probs.push('the map is blank');
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `mapscreen-${w}x${h}.png`) });
    await page.evaluate(() => { LAG._t.maps().st.page = 'road'; }); await page.waitForTimeout(150);
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `roadmap-${w}x${h}.png`) });
    report(`${w} x ${h}: the Map screen and the road map (dist/mapscreen-${w}x${h}.png, roadmap-${w}x${h}.png)`, [...probs, ...errors]);
    await ctx.close();
  }

  // 6e. part C (spec 003, Done when): fights, sneaking, a gunshot, a bite, death, the fight screen at every size and
  //     SAN level, and the tuning check's bot runs (tools/check-c.js)
  await require('./check-c.js')({ browser, fresh, report, SIZES, TEMPLATES, dist: path.join(__dirname, '..', 'dist') });

  // 6f. part D (spec 004, Done when): claiming, builds, sleep, the odds, attacks and their twists, settled and away
  //     attacks, crates, the week mark, death and best runs, a save made mid-attack, the screens against mockups 11 to 13
  //     (tools/check-d.js); and the tuning check's bot runs with the hideout plan (tools/check-d-bots.js)
  await require('./check-d.js')({ browser, fresh, report, SIZES, dist: path.join(__dirname, '..', 'dist') });
  if (fs.existsSync(path.join(__dirname, 'check-d-bots.js'))) await require('./check-d-bots.js')({ browser, fresh, report, TEMPLATES, dist: path.join(__dirname, '..', 'dist') });

  // 7. day and night at every size, side by side: screenshots for the look check, and a readability check
  for (const [w, h] of SIZES) {
    const { ctx, page, errors } = await fresh({ w, h });
    const probs = [];
    const lum = () => page.evaluate(() => { const c = document.getElementById('cv'), d = c.getContext('2d').getImageData(0, 60, c.width, c.height - 60).data; let n = 0, s = 0, hi = 0; for (let i = 0; i < d.length; i += 16) { const l = (d[i] * 3 + d[i + 1] * 6 + d[i + 2]) / 10; s += l; n++; if (l > 90) hi++; } return { mean: s / n, lit: hi / n }; });
    // an ordinary street in the houses: Route 9, away from the strip's neon
    await page.evaluate(() => { const t = LAG._t, A = t.act; t.make({ template: 'Ray', seed: 4242 }); A.closeNote(); A.leave(); const S = t.sec(); A.at(-1, 30, S.highway, 0); A.face('right'); t.S().run.clock.min = 11 * 60; });
    await page.waitForTimeout(300);
    const day = await lum();
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `town-day-${w}x${h}.png`) });
    await page.evaluate(() => { const t = LAG._t; t.S().run.clock.min = 23 * 60; });
    await page.waitForTimeout(300);
    const night = await lum();
    await page.evaluate(() => LAG._t.act.toggleLight()); await page.waitForTimeout(300);
    const lit = await lum();
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `town-night-${w}x${h}.png`) });
    // and the strip's neon at night, for the look check
    await page.evaluate(() => { const t = LAG._t, A = t.act; A.travel('strip', false); const S = t.sec(), g = S.places.find(p => p.kind === 'gas'); A.at(-1, g.door.x + 6, g.door.y + 5, 0); A.face('down'); t.S().run.clock.min = 23 * 60; });
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(__dirname, '..', 'dist', `town-neon-${w}x${h}.png`) });
    if (!(night.mean < day.mean * 0.6)) probs.push(`night isn't dark (${night.mean.toFixed(0)} vs ${day.mean.toFixed(0)} by day)`);
    if (!(night.mean > 8)) probs.push(`night is too dark to read (${night.mean.toFixed(1)})`);
    if (!(lit.mean > night.mean)) probs.push('the flashlight lit nothing');
    report(`${w} x ${h}: day ${day.mean.toFixed(0)}, night ${night.mean.toFixed(0)}, flashlight ${lit.mean.toFixed(0)} (dist/town-day-, town-night-${w}x${h}.png)`, [...probs, ...errors]);
    await ctx.close();
  }

  // 8. the whole of both sections, for the review (dist/town-houses.png, dist/town-strip.png)
  {
    const { ctx, page, errors } = await fresh();
    const urls = await page.evaluate(() => { const T = LAT.make(4242, 'standard'); return ['houses', 'strip'].map(k => { const S = T[k], c = LA.townGround(S), g = c.getContext('2d');
      S.props.slice().sort((a, b) => a.y - b.y).forEach(q => { if (LA.townFlat[q.k]) return; if (q.k === 'canopy') LA.townCanopy(g, q, q.x * 16, q.y * 16, 1, false); else LA.townProp(g, S, q, q.x * 16, q.y * 16 + 16, 0, { season: 'Fall' }); });
      return c.toDataURL('image/png'); }); });
    ['houses', 'strip'].forEach((k, i) => fs.writeFileSync(path.join(__dirname, '..', 'dist', `town-${k}.png`), Buffer.from(urls[i].split(',')[1], 'base64')));
    report('town maps: dist/town-houses.png, dist/town-strip.png (seed 4242)', errors);
    await ctx.close();
  }

  // 5. the contact sheet
  {
    const { ctx, page, errors } = await fresh();
    const png = await page.evaluate(() => {
      const faces = ['down', 'right', 'up', 'left'], moods = ['ok', 'scared', 'hurt', 'tired'];
      const rows = LAD.TEMPLATES.length, cw = 12 * 20 + 4 * 68 + 20, c = document.createElement('canvas');
      c.width = cw; c.height = rows * 70 + 10;
      const g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.fillStyle = '#2a3234'; g.fillRect(0, 0, c.width, c.height);
      LAD.TEMPLATES.forEach((t, i) => {
        const d = LA.dress(t.looks, LAD.job(t.job).outfit), y = 6 + i * 70;
        faces.forEach((f, fi) => [0, 1, 2].forEach(st => {
          let s = LA.person(Object.assign({ face: f === 'left' ? 'right' : f, step: st }, d));
          const x = 6 + (fi * 3 + st) * 20;
          if (f === 'left') { g.save(); g.translate(x + 18, y + 20); g.scale(-1, 1); g.drawImage(s, 0, 0); g.restore(); } else g.drawImage(s, x, y + 20);
        }));
        moods.forEach((m, mi) => g.drawImage(LA.portrait(Object.assign({ mood: m }, d)), 12 * 20 + 14 + mi * 68, y));
      });
      return c.toDataURL('image/png');
    });
    fs.writeFileSync(path.join(__dirname, '..', 'dist', 'contact-sheet.png'), Buffer.from(png.split(',')[1], 'base64'));
    report('contact sheet: dist/contact-sheet.png (12 templates, 4 facings x 3 walk frames, 4 portrait moods)', errors);
    await ctx.close();
  }

  await browser.close();
  console.log(failed ? `\n${failed} problem(s)` : '\nall checks passed');
  process.exit(failed ? 1 : 0);
})();
