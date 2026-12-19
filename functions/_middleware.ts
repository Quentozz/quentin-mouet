// Cloudflare Pages middleware: serves the GeoMaster app site on its own subdomain only.
//
// The app pages are built under /geomaster/ (src/pages/geomaster/) in this same Pages project.
// - geomaster.quentin-mouet.dev/<path> serves /geomaster/<path> (the URL stays on the subdomain).
// - Everywhere else (quentin-mouet.dev, the production *.pages.dev address…), /geomaster/ is unknown:
//   it answers the portfolio's normal 404, like any other missing page.
// - Exception: branch/deployment previews (<branch>.quentin-mouet-site.pages.dev) and local
//   `wrangler pages dev` keep /geomaster/ reachable, so app pages can be checked before going live.

const APP_HOST = 'geomaster.quentin-mouet.dev';
const PREVIEW_HOST = /^[^.]+\.quentin-mouet-site\.pages\.dev$|^localhost$/;
const PREFIX = '/geomaster';
const STALE = /^\/(fr|en|geomaster)(\/|$)/;

// Root files shared by both hosts, served as is on the subdomain.
const SHARED = /^\/(_astro\/|favicon|apple-touch-icon\.png$|theme-init\.js$|app-ads\.txt$|robots\.txt$)/;

interface Context {
  request: Request;
  env: { ASSETS: { fetch: (request: Request) => Promise<Response> } };
  next: () => Promise<Response>;
}

export const onRequest = async ({ request, env, next }: Context): Promise<Response> => {
  const url = new URL(request.url);

  if (url.hostname !== APP_HOST) {
    const isAppPath = url.pathname === PREFIX || url.pathname.startsWith(`${PREFIX}/`);
    if (!isAppPath || PREVIEW_HOST.test(url.hostname)) return next();
    const notFound = await env.ASSETS.fetch(new Request(new URL('/404.html', url)));
    return new Response(notFound.body, { status: 404, headers: notFound.headers });
  }

  if (SHARED.test(url.pathname)) return next();

  // Before the app site existed, the subdomain served the portfolio, whose `/` permanently redirected to
  // /fr/: browsers that cached it land on /fr/ or /en/. Send those (and /geomaster/…) back to the app home.
  // 302, not 301, so this fallback is never cached itself.
  if (STALE.test(url.pathname)) return Response.redirect(`https://${APP_HOST}/`, 302);

  const assetURL = new URL(url);
  assetURL.pathname = PREFIX + url.pathname;
  const response = await env.ASSETS.fetch(new Request(assetURL, request));

  // Pages normalises paths with redirects (/foo -> /foo/): keep them on the subdomain, without the prefix.
  const location = response.headers.get('Location');
  if (location) {
    const to = new URL(location, assetURL);
    if (to.pathname === PREFIX || to.pathname.startsWith(`${PREFIX}/`)) {
      to.pathname = to.pathname.slice(PREFIX.length) || '/';
      to.host = APP_HOST;
      const headers = new Headers(response.headers);
      headers.set('Location', to.pathname + to.search);
      return new Response(response.body, { status: response.status, headers });
    }
  }
  return response;
};
