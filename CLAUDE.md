# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node >= 22.12 required. No test or lint scripts are configured.

- `npm run dev` — dev server at `localhost:4321` (Astro daemonizes it; `astro dev stop` to stop)
- `npm run build` — static build to `dist/` (also generates the sitemap)
- `npm run preview` — serve the build locally

## Architecture

Static, bilingual (FR/EN) portfolio of a full-stack product engineer, built with Astro 7. Goal: visibility for recruiters, so SEO and case studies matter. Deployed to GitHub Pages (`.github/workflows/deploy.yml` on push to `main`); `site` in `astro.config.mjs` is still `https://Quentozz.github.io` and must change when a custom domain is set (also the Sitemap line in `public/robots.txt`).

- **Routing**: `prefixDefaultLocale: true`, `fr` default, `/` redirects to `/fr/`. Home is one dynamic page `src/pages/[lang]/index.astro` (`getStaticPaths` over fr/en). Case-study pages are `src/pages/fr/projets/[slug].astro` and `src/pages/en/work/[slug].astro` (different URL segment per language, see `CASES_PATH` in `src/data/site.ts`), both rendering `src/components/CaseDetail.astro`. The FR and EN versions of a case must share the same slug (used to build the `hreflang` alternate).
- **Case studies are a content collection** (`src/content.config.ts`): one Markdown file per language at `src/content/cases/<lang>/<slug>.md`, all data in the frontmatter (problem, constraints, decisions with rejected alternatives, results, stack…); the Markdown body is unused. Placeholders written `[à compléter]` / `[to fill in]` mark facts the owner still has to supply — never invent figures. The home list (`Cases.astro`) and the detail pages both read this collection; `order` sorts them.
- **Other copy** (nav, hero, method, FAQ, résumé, contact, case-page labels) lives in `src/data/site.ts` as `SITE: Record<Lang, SiteContent>`; components take a `lang` prop. Adding a field means updating `SiteContent` and both languages. The FAQ entries feed a `FAQPage` JSON-LD (entries starting with `[` are skipped).
- **SEO** is centralised in `src/layouts/Layout.astro`: per-page title/description, canonical, hreflang (self + other language + `x-default`), Open Graph/Twitter, and JSON-LD (`Person`, `WebSite`, plus per-page extras such as `Article` and `BreadcrumbList` from `CaseDetail.astro`). Sitemap via `@astrojs/sitemap` (i18n-aware). Not done yet: generated OG images.
- **Themes**: light is the default (OS preference is deliberately ignored); dark is opt-in via the toggle in `Nav.astro`, stored in `localStorage` (`theme`) and applied as `data-theme="dark"` on `<html>` by an inline script in `Layout.astro` (before paint). All colours are CSS variables in `src/styles/global.css` (`:root` and `:root[data-theme="dark"]`); never hardcode colours in components.
- **Styling**: design tokens and shared classes (`.card`, `.btn`, `.tag`, `.eyebrow`, `.h2`, `.container`) in `src/styles/global.css`; components add scoped styles. Fonts self-hosted via Fontsource (Inter Tight, Inter, JetBrains Mono). Scroll reveal: elements with `data-reveal` are shown by `src/scripts/reveal.ts`; `prefers-reduced-motion` disables it.
- **Contact form** (`Contact.astro`) posts to Formspree using `PUBLIC_FORMSPREE_FORM_ID` (see `.env.example`; in CI it comes from the repo variable of the same name).
- **CV PDF** is served from `public/assets/CV-Quentin-Mouet.pdf`.

## Design reference

The chosen direction is "B · Produit / SaaS" (green accent (#2d7044), cards, dark method section), designed on a private Claude Design canvas: https://claude.ai/artifact/XFssmu1xSsRorhLzr6VsQX (A and C are unused alternatives). `design_handoff_portfolio/` is the older prototype of the previous beige/green style and is no longer the visual spec.
