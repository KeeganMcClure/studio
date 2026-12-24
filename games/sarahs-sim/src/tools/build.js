// Bundles Sarah's Sim into one HTML file: dist/index.html (studio-bible/launcher.md: each game is one page).
// index.html lists the parts as <script src="..."> lines; each one is inlined in that order. Shared parts come from the
// studio's engine/ folder (../../../engine/ from here), and engine/shell.css is inlined too.
//
// Private data (bible, Overview, Private data): the repo keeps only private.example.js, a placeholder with the same shape.
// dist/ is always built from the placeholder, so nothing private can reach the repo or the public site. When Keegan puts
// the real file at src/private.js (git ignores it), a second copy is built from it into dist-private/ (also ignored).
//
// PixelLab art (spec 012, part B): every approved entry in assets/pixellab/art.json is packed into the page, each picture and
// its part map as a data URL, in one script ahead of the game's parts: window.SS_ART = { list, png }. Unlisted or unapproved
// files are left out. The build prints the art's size beside the bundle's.
// Each build is stamped with a build id, its date and time (window.SS_BUILD): on open, a save from another build is copied
// first (save.js, SS.copyBeforeUpdate; January safety, Job 5).
// The private build (January safety, Job 4): `node tools/build.js --private` stops with an error when src/private.js is
// missing, never quietly building the private copy from the placeholder. dist-private/index.html starts with a comment
// holding a short fingerprint of private.js (a hash of the file, not its contents), printed at the end of the build too.
// Usage: node tools/build.js [--private]
const fs = require('fs');
const crypto = require('crypto');
const path = require('path');
const root = path.join(__dirname, '..');
const ART = path.join(root, '..', 'assets', 'pixellab');
const { artFiles, readList } = require('./art-files.js');
const SOUND = path.join(root, '..', 'assets', 'sound');
const ICON = path.join(root, '..', 'assets', 'apple-touch-icon.png');

// Sound (spec 013): every file in assets/sound/music, cats and fx under a listed name is copied to dist/sound/ (the launcher
// ships it beside the page) and named in window.SS_SOUND.files, so the game plays it in place of its code-made sound. The
// files are not packed into the page: songs are 2 to 3 MB each and load in the background after the title (part B, Loading).
function soundPack() {
  const list = JSON.parse(fs.readFileSync(path.join(SOUND, 'sounds.json'), 'utf8'));
  const files = {}; let bytes = 0;
  ['music', 'cats', 'fx'].forEach(kind => (list[kind] || []).forEach(n => {
    const rel = kind + '/' + n + '.mp3', p = path.join(SOUND, rel);
    if (fs.existsSync(p)) { files[rel] = 1; bytes += fs.statSync(p).size; }
  }));
  return { list: { music: list.music, cats: list.cats, fx: list.fx }, files, bytes };
}
function copySound(dir, snd) {
  const out = path.join(root, dir, 'sound');
  fs.rmSync(out, { recursive: true, force: true });
  Object.keys(snd.files).forEach(rel => { fs.mkdirSync(path.dirname(path.join(out, rel)), { recursive: true }); fs.copyFileSync(path.join(SOUND, rel), path.join(out, rel)); });
}

// the art pack: { list: approved entries, png: { "id.view": dataURL, "id.view.parts": dataURL } } and its size in bytes
function artPack() {
  const file = path.join(ART, 'art.json');
  const all = readList(file) || {};   // under the game's ids (tools/art-files.js, ALIAS)
  const list = {}, png = {}; let bytes = 0;
  // code-refs/ and references/ hold design pictures PixelLab was given, never game art
  const folders = fs.existsSync(ART) ? fs.readdirSync(ART).filter(f => f !== 'code-refs' && f !== 'references' && fs.statSync(path.join(ART, f)).isDirectory()) : [];
  const find = name => { for (const f of folders) { const p = path.join(ART, f, name); if (fs.existsSync(p)) return p; } return null; };
  Object.keys(all).forEach(id => {
    const e = all[id]; if (!e || !e.approved) return;
    list[id] = e;
    // every picture the entry stands for, with its part map (tools/art-files.js: borrowed files, bodies, sizes, frames)
    artFiles(id, e).forEach(x => [[x.key, x.file], [x.key + '.parts', x.parts]].forEach(([k, name]) => {
      const p = find(name); if (!p) return;
      const b = fs.readFileSync(p); bytes += b.length;
      png[k] = 'data:image/png;base64,' + b.toString('base64');
    }));
  });
  return { list, png, bytes, count: Object.keys(list).length };
}

function bundle(privateFile, art, snd) {
  let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  const parts = [];
  const pack = JSON.stringify({ list: art.list, png: art.png });
  html = html.replace('<script src=', `<script>/* the build id (January safety, Job 5) */\nwindow.SS_BUILD = ${JSON.stringify(BUILD_ID)};\n</script>\n<script>/* PixelLab art (spec 012) */\nwindow.SS_ART = ${pack};\n</script>\n<script>/* sound files (spec 013) */\nwindow.SS_SOUND = ${JSON.stringify({ list: snd.list, files: snd.files })};\n</script>\n<script src=`);
  html = html.replace(/<script src="([^"]+)"><\/script>/g, (_, src) => {
    const file = src === 'private.example.js' ? privateFile : path.join(root, src);
    if (!fs.existsSync(file)) throw new Error('Missing part: ' + src);
    parts.push(src);
    const code = fs.readFileSync(file, 'utf8').replace(/<\/script/gi, '<\\/script');
    return `<script>/* ${src} */\n${code}\n</script>`;
  });
  html = html.replace(/<link rel="stylesheet" href="([^":]+)">/g, (_, href) => {
    const file = path.join(root, href);
    if (!fs.existsSync(file)) throw new Error('Missing part: ' + href);
    parts.push(href);
    return `<style>/* ${href} */\n${fs.readFileSync(file, 'utf8').replace(/<\/style/gi, '<\\/style')}\n</style>`;
  });
  return { html, parts };
}

// the build id: the date and time of this build, like 20261211-2359 (UTC)
const BUILD_ID = new Date().toISOString().replace(/[-:]/g, '').replace('T', '-').slice(0, 13);
const art = artPack();
const snd = soundPack();
function write(dir, privateFile, stamp) {
  let { html, parts } = bundle(privateFile, art, snd);
  if (stamp) html = html.replace(/^(<!DOCTYPE html>\n?)?/i, m => m + `<!-- private.js fingerprint ${stamp} -->\n`);   // after the doctype, so the page stays in standards mode
  copySound(dir, snd);
  fs.mkdirSync(path.join(root, dir), { recursive: true });
  fs.copyFileSync(ICON, path.join(root, dir, 'apple-touch-icon.png'));   // the Home Screen icon (index.html names it)
  fs.writeFileSync(path.join(root, dir, 'index.html'), html);
  const kb = html.length / 1024, artKb = Object.values(art.png).reduce((n, s) => n + s.length, 0) / 1024;
  console.log(`Built ${dir}/index.html from ${parts.length} parts (${kb.toFixed(1)} KB; PixelLab art ${art.count} entries, ${artKb.toFixed(1)} KB packed from ${(art.bytes / 1024).toFixed(1)} KB of PNGs, ${(kb ? artKb / kb * 100 : 0).toFixed(1)}% of the file)`);
  const n = Object.keys(snd.files).length, all = snd.list.music.length + snd.list.cats.length + snd.list.fx.length;
  console.log(`Sound: ${n} of ${all} files are real (${(snd.bytes / 1024).toFixed(1)} KB, shipped beside the page in ${dir}/sound/); the rest are made in code`);
  if (html.length > 10 * 1024 * 1024) console.log('NOTE: the game file is over 10 MB: tell Keegan (spec 012, part B)');
}

const real = path.join(root, 'private.js');
if (process.argv.includes('--private') && !fs.existsSync(real)) {   // before anything is written
  console.error('No private.js: copy it in from Keegan\'s safe copy first.');
  process.exit(1);
}
write('dist', path.join(root, 'private.example.js'));
if (fs.existsSync(real)) {
  const print = crypto.createHash('sha256').update(fs.readFileSync(real)).digest('hex').slice(0, 12);
  write('dist-private', real, print);
  console.log('Private build: private.js fingerprint ' + print);
  // the Coming soon hearts receiver (spec 016 part D4): in the private build only, never in the public dist/
  fs.copyFileSync(path.join(__dirname, 'hearts-worker.js'), path.join(root, 'dist-private', '_worker.js'));
  fs.writeFileSync(path.join(root, 'dist-private', '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow\n');   // hidden from search (bible, Delivery)
}
fs.rmSync(path.join(root, 'dist', '_worker.js'), { force: true });
console.log('Build id ' + BUILD_ID);
