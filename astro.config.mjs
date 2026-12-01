// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  // Production URL (canonical, hreflang, sitemap, robots.txt). Override with SITE_URL for previews/staging.
  site: process.env.SITE_URL || 'https://quentin-mouet.dev',
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } },
    }),
  ],
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: true,
    },
  },
  redirects: {
    '/': '/fr/',
  },
  security: {
    csp: {
      directives: [
        "default-src 'self'",
        "connect-src 'self' https://formspree.io",
        "form-action 'self' https://formspree.io",
        "img-src 'self' data:",
        "font-src 'self' data:",
        "base-uri 'self'",
        "object-src 'none'",
      ],
    },
  },
  vite: {
    server: {
      watch: {
        usePolling: true
      }
    }
  }
});
