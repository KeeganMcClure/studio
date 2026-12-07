// Sound files check (spec 013, part G): every file named in the music, cat and effects lists (assets/sound/sounds.json) is
// in assets/sound/sources.md, either with where it came from (then the file must be there) or as "placeholder, code" (then
// the game makes it in code and the file must not be there yet). Every .mp3 in the folders must be a listed name.
// Passes with every sound still a code placeholder.
// Usage: node tools/sound-check.js
const fs = require('fs');
const path = require('path');
const SOUND = path.join(__dirname, '..', '..', 'assets', 'sound');
const bad = [];
const list = JSON.parse(fs.readFileSync(path.join(SOUND, 'sounds.json'), 'utf8'));
const src = fs.readFileSync(path.join(SOUND, 'sources.md'), 'utf8');
const rows = {};
src.split('\n').forEach(l => { const m = l.match(/^\|\s*`([a-z]+\/[a-z0-9-]+\.mp3)`\s*\|\s*([^|]*)\|/); if (m) rows[m[1]] = m[2].trim(); });
let real = 0, all = 0;
['music', 'cats', 'fx'].forEach(kind => {
  (list[kind] || []).forEach(n => {
    const rel = `${kind}/${n}.mp3`, there = fs.existsSync(path.join(SOUND, rel)); all++;
    if (!(rel in rows)) { bad.push(`${rel} is in the list but not in sources.md`); return; }
    const placeholder = /^placeholder, code$/i.test(rows[rel]);
    if (there) { real++; if (placeholder || !rows[rel]) bad.push(`${rel} is there, so sources.md must say where it came from (not "placeholder, code")`); }
    else if (!placeholder) bad.push(`sources.md lists ${rel} (${rows[rel]}) but the file is missing`);
  });
  const dir = path.join(SOUND, kind);
  if (fs.existsSync(dir)) fs.readdirSync(dir).filter(f => !f.startsWith('.')).forEach(f => {
    if (!/\.mp3$/.test(f)) bad.push(`${kind}/${f} isn't an MP3`);
    else if ((list[kind] || []).indexOf(f.replace(/\.mp3$/, '')) < 0) bad.push(`${kind}/${f} isn't a name in sounds.json, so the game never plays it`);
  });
});
Object.keys(rows).forEach(rel => { const [kind, f] = rel.split('/'); if ((list[kind] || []).indexOf(f.replace(/\.mp3$/, '')) < 0) bad.push(`sources.md lists ${rel}, which isn't in sounds.json`); });
console.log(`${bad.length ? 'FAIL' : 'ok  '} sound files: ${real} of ${all} real, the rest made in code, all listed in sources.md`);
bad.forEach(b => console.log('     - ' + b));
process.exit(bad.length ? 1 : 0);
