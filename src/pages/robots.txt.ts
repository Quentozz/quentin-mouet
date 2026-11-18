import type { APIRoute } from 'astro';
import { INDEXABLE } from '../data/indexing';

export const GET: APIRoute = ({ site }) =>
  new Response(
    INDEXABLE
      ? `User-agent: *\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`
      : `User-agent: *\nDisallow: /\n`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
