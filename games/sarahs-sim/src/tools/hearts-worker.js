// The Coming soon hearts receiver (spec 016 part D4), copied by tools/build.js into dist-private/_worker.js only (never into the
// public dist/). Cloudflare Pages runs it in advanced mode: POST /hearts saves her hearts in the KV namespace bound as HEARTS,
// under `latest` and a dated history key; every other request is the game's own files, as normal (env.ASSETS).
// Body: { hearts: [<cardIds>], at: <ISO time> }, nothing else. Bad bodies get a 400 and change nothing.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/hearts') {
      if (request.method !== 'POST') return new Response('POST only', { status: 405 });
      let body;
      try { body = await request.json(); } catch (e) { return new Response('bad body', { status: 400 }); }
      const ids = Array.isArray(body && body.hearts) ? body.hearts.filter(id => typeof id === 'string' && /^[a-z0-9-]{1,32}$/.test(id)).slice(0, 50) : null;
      if (!ids) return new Response('bad body', { status: 400 });
      const at = typeof body.at === 'string' && !isNaN(Date.parse(body.at)) ? body.at : new Date().toISOString();
      const rec = JSON.stringify({ hearts: ids, at, got: new Date().toISOString() });
      if (env.HEARTS) { await env.HEARTS.put('latest', rec); await env.HEARTS.put('history:' + new Date().toISOString(), rec); }
      return new Response('ok', { status: env.HEARTS ? 200 : 503, headers: { 'X-Robots-Tag': 'noindex, nofollow' } });
    }
    // the game's files, still hidden from search: the same header as the _headers file (bible, Delivery), added here too in
    // case Pages skips _headers for a _worker.js
    const res = await env.ASSETS.fetch(request), out = new Response(res.body, res);
    out.headers.set('X-Robots-Tag', 'noindex, nofollow');
    return out;
  }
};
