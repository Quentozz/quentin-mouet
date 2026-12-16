// Cloudflare Pages middleware: serves the GeoMaster app site on its own subdomain.
//
// The app pages are built under /geomaster/ (src/pages/geomaster/) in this same Pages project.
// - geomaster.quentin-mouet.dev/<path> serves /geomaster/<path> (the URL stays on the subdomain).
// - quentin-mouet.dev/geomaster/<path> redirects (301) to the subdomain, so each page has one address.
// Any other host (e.g. *.pages.dev previews) is untouched: there, /geomaster/ is reachable as is.

const APP_HOST = 'geomaster.quentin-mouet.dev';
const MAIN_HOST = 'quentin-mouet.dev';
const PREFIX = '/geomaster';

// Root files shared by both hosts, served as is on the subdomain.
const SHARED = /^\/(_astro\/|favicon|apple-touch-icon\.png$|theme-init\.js$|app-ads\.txt$|robots\.txt$)/;

interface Context {
  request: Request;
  env: { ASSETS: { fetch: (request: Request) => Promise<Response> } };
  next: () => Promise<Response>;
}

export const onRequest = async ({ request, env, next }: Context): Promise<Response> => {
  const url = new URL(request.url);

  if (url.hostname === MAIN_HOST && (url.pathname === PREFIX || url.pathname.startsWith(`${PREFIX}/`))) {
    const target = new URL(url.pathname.slice(PREFIX.length) || '/', `https://${APP_HOST}`);
    target.search = url.search;
    return Response.redirect(target.toString(), 301);
  }

  if (url.hostname !== APP_HOST || SHARED.test(url.pathname)) return next();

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
