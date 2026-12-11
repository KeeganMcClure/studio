// Sarah's Sim: the hearts receiver for her private copy (spec 016, part D4). tools/build.js copies this file into dist-private/
// only, never the public dist/. On Cloudflare Pages (advanced mode) it answers POST /hearts by keeping her Coming soon hearts
// in the KV namespace bound as HEARTS: the latest under "latest", and a dated copy under "history:<time>". Every other path
// serves the game's own files. Every answer carries the noindex header, like the _headers file, so search engines skip the
// address either way. It keeps only card ids and times: nothing else from her save ever reaches it.
const NOINDEX = 'noindex, nofollow';
const ID = /^[a-z][a-z0-9-]{0,31}$/;
function withNoindex(res) {
  const out = new Response(res.body, res);
  out.headers.set('X-Robots-Tag', NOINDEX);
  return out;
}
function answer(status) { return new Response(null, { status, headers: { 'X-Robots-Tag': NOINDEX, 'Cache-Control': 'no-store' } }); }
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/hearts') {
      if (request.method !== 'POST') return answer(405);
      const text = await request.text();
      if (text.length > 2000) return answer(413);
      let body = null; try { body = JSON.parse(text); } catch (e) { return answer(400); }
      const hearts = body && Array.isArray(body.hearts) ? body.hearts.filter(id => typeof id === 'string' && ID.test(id)).slice(0, 40) : null;
      if (!hearts) return answer(400);
      const at = typeof body.at === 'string' ? body.at.slice(0, 40) : '';
      const got = new Date().toISOString();
      const line = JSON.stringify({ hearts, at, got });
      if (env && env.HEARTS) {
        await env.HEARTS.put('latest', line);
        await env.HEARTS.put('history:' + got, line);
      }
      return answer(env && env.HEARTS ? 204 : 503);
    }
    return withNoindex(await env.ASSETS.fetch(request));
  }
};
