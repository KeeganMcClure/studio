// Service worker: keeps the launcher and every game on the phone for offline play.
// The build fills in BUILD and ASSETS; a new build has a new BUILD, so the phone
// downloads it in the background and the shelf reloads once it is ready.
// Pages themselves are fetched fresh whenever there's signal (see fetch below).
var BUILD = '__BUILD__';
var ASSETS = __ASSETS__;
var CACHE = 'studio-' + BUILD;
var FONTS = 'studio-fonts';
var FONT_CSS = 'https://fonts.googleapis.com/css2?family=Press+Start+2P&family=VT323&display=swap';

// Fetch the font files up front too, so the first visit already works offline. Best effort.
function keepFonts() {
  return caches.open(FONTS).then(function (c) {
    return c.match(FONT_CSS, { ignoreVary: true }).then(function (hit) {
      if (hit) return;
      return fetch(FONT_CSS).then(function (res) {
        if (!res.ok) return;
        return res.clone().text().then(function (css) {
          var files = (css.match(/url\((https:[^)]+)\)/g) || []).map(function (m) { return m.slice(4, -1); });
          return Promise.all(files.map(function (u) {
            return fetch(u).then(function (r) { if (r.ok) return c.put(u, r); });
          })).then(function () { return c.put(FONT_CSS, res); });
        });
      });
    });
  }).catch(function () {});
}

function oldCaches() {
  return caches.keys().then(function (names) {
    return names.filter(function (n) { return n.indexOf('studio-') === 0 && n !== CACHE && n !== FONTS; });
  });
}

function keepAll() {
  return caches.open(CACHE).then(function (c) {
    // cache: 'reload' skips the browser's own cache so a new build never stores old files
    return c.addAll(ASSETS.map(function (u) { return new Request(u, { cache: 'reload' }); }));
  });
}

self.addEventListener('install', function (e) {
  // Phones cap the storage a site gets. If the new build won't fit beside the old one,
  // drop the old copy and try once more, so an update can never get stuck for good.
  e.waitUntil(keepAll().catch(function () {
    return oldCaches().then(function (old) {
      return Promise.all(old.map(function (n) { return caches.delete(n); }));
    }).then(keepAll);
  }).then(keepFonts).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(oldCaches().then(function (old) {
    return Promise.all(old.map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin === location.origin && (req.mode === 'navigate' || /games\.json$/.test(url.pathname))) {
    // Pages (the shelf and each game) and the game list: newest from the site when there's signal,
    // so a new build shows on the next open even before the full offline copy has updated.
    // no-cache asks the site whether the file changed, so an unchanged page costs almost nothing.
    // No signal, or no answer within a few seconds: the copy on the phone.
    e.respondWith(caches.open(CACHE).then(function (c) {
      var fresh = fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (res) {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        // a page that moved (say, a missing slash): send the browser on, like the site would
        if (res.redirected) return Response.redirect(res.url, 302);
        c.put(req, res.clone()).catch(function () {});
        return res;
      });
      fresh.catch(function () {});
      var late = new Promise(function (_, no) { setTimeout(function () { no(new Error('slow')); }, 4000); });
      return Promise.race([fresh, late]).catch(function () {
        return c.match(req, { ignoreSearch: true }).then(function (hit) {
          if (hit) return hit;
          return caches.match(req, { ignoreSearch: true }).then(function (any) { return any || fresh; });
        });
      });
    }));
  } else if (url.origin === location.origin) {
    // Other files from this build come from the phone; anything else is fetched and kept.
    e.respondWith(caches.open(CACHE).then(function (c) {
      return c.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok) c.put(req, res.clone()); return res; });
      });
    }));
  } else if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    // Google Fonts: keep the first copy for good, across builds.
    e.respondWith(caches.open(FONTS).then(function (c) {
      return c.match(req.url, { ignoreVary: true }).then(function (hit) {
        return hit || fetch(req).then(function (res) { if (res.ok || res.type === 'opaque') c.put(req.url, res.clone()); return res; });
      });
    }));
  }
});
