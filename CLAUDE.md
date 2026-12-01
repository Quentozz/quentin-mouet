# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Node >= 22.12 required. No test or lint scripts are configured.

- `npm run dev` — dev server at `localhost:4321` (Astro daemonizes it; `astro dev stop` to stop)
- `npm run build` — static build to `dist/` (also generates the sitemap)
- `npm run preview` — serve the build locally
- `npm run deploy` — build and upload `dist/` to Cloudflare Pages (needs `wrangler login` once, and `PUBLIC_FORMSPREE_FORM_ID` in `.env` at build time)

## Architecture

Static, bilingual (FR/EN) portfolio of a full-stack product engineer, built with Astro 7. Goal: visibility for recruiters, so SEO and case studies matter. Hosted on Cloudflare Pages at `https://quentin-mouet.dev` (no GitHub Pages/Actions). Production URL = `site` in `astro.config.mjs` (default `https://quentin-mouet.dev`, overridable with the `SITE_URL` env var); `src/pages/robots.txt.ts` builds `robots.txt` from it. Deploy with `npm run deploy` (Wrangler direct upload of `dist/` to the Pages project `quentin-mouet`; the script passes no `--branch`, so Wrangler uses the current git branch: `master` = production, any other branch such as `develop` = preview) or via Cloudflare's Git integration (build `npm run build`, output `dist`). `.node-version` pins Node 22 for the Cloudflare build; `public/_headers` sets security headers and long-lived caching for `/_astro/*`.

- **Routing**: `prefixDefaultLocale: true`, `fr` default, `/` redirects to `/fr/`. Home is one dynamic page `src/pages/[lang]/index.astro` (`getStaticPaths` over fr/en). Case-study pages are `src/pages/fr/projets/[slug].astro` and `src/pages/en/work/[slug].astro` (different URL segment per language, see `CASES_PATH` in `src/data/site.ts`), both rendering `src/components/CaseDetail.astro`. The FR and EN versions of a case must share the same slug (used to build the `hreflang` alternate).
- **Case studies are a content collection** (`src/content.config.ts`): one Markdown file per language at `src/content/cases/<lang>/<slug>.md`, all data in the frontmatter (problem, constraints, decisions, each with an optional rejected alternative, results, stack…); the Markdown body is unused. Placeholders written `[à compléter]` / `[to fill in]` mark facts the owner still has to supply — never invent figures. The home list (`Cases.astro`) and the detail pages both read this collection; `order` sorts them.
- **Case-study editorial philosophy** (read before writing or editing any case):
  - Purpose: present the owner's work, rigour, working philosophy and good practices, and sell them to future recruiters. Slight embellishment and flattering wording are fine, nothing false. Cases are "small" studies that make his vision, skills and qualities concrete, readable by non-technical and technical recruiters alike, not exhaustive technical write-ups.
  - Tone: product thinking and the path taken over implementation; don't foreground mistakes or dead ends. Keep and flag IP points (Riot fan content; Zwift/MyWhoosh protocols: "studied and implemented from the community's work").
  - The structure is not fixed: it serves to highlight qualities and choices. Never fill a field just to fill it; optional fields stay optional.
  - `rejected`: only a real, valid alternative that was weighed then set aside. Never the status quo, the opposite of the decision, a straw man, an invented option or a repeat of the text. When in doubt, omit.
  - Never invent figures; `[à compléter]` / `[to fill in]` only for facts the owner must supply, not to pad a structure.
  - `duration` = estimated real working time, `period` = calendar span. For Alf: period is the mission's, durations approximate ("a few hours spread over a week").
  - Alf (professional) cases: always "CTPO" (never "CTO"); stay vague about the external back-end developer (no ".NET"); don't name internal packages, describe the philosophy (UI library, data library…); never reuse internal URLs, hosts or identifiers; work done in free time/on own initiative, validated by the CTPO.
- **Other copy** (nav, hero, method, FAQ, résumé, contact, case-page labels) lives in `src/data/site.ts` as `SITE: Record<Lang, SiteContent>`; components take a `lang` prop. Adding a field means updating `SiteContent` and both languages. The FAQ entries feed a `FAQPage` JSON-LD (entries starting with `[` are skipped).
- **Indexing switch**: the site is NOT indexable by default. `src/data/indexing.ts` exports `INDEXABLE` (true only when `ALLOW_INDEXING=true` at build time); when false, `Layout.astro` adds `<meta name="robots" content="noindex, nofollow">` and `robots.txt.ts` serves `Disallow: /`. Launching = build/deploy with `ALLOW_INDEXING=true`, then submit the sitemap in Search Console. (Non-HTML files such as the CV PDF are not covered by the meta tag.)
- **SEO** is centralised in `src/layouts/Layout.astro`: per-page title/description, canonical, hreflang (self + other language + `x-default`), Open Graph/Twitter, and JSON-LD (`Person`, `WebSite`, plus per-page extras such as `Article` and `BreadcrumbList` from `CaseDetail.astro`). Sitemap via `@astrojs/sitemap` (i18n-aware). OG images `public/og-{fr,en}.png` (1200×630) are generated by `npm run og` (`scripts/og-image.mjs`); the 404 page is always `noindex`.
- **Themes**: light is the default (OS preference is deliberately ignored); dark is opt-in via the toggle in `Nav.astro`, stored in `localStorage` (`theme`) and applied as `data-theme="dark"` on `<html>` by an inline script in `Layout.astro` (before paint). All colours are CSS variables in `src/styles/global.css` (`:root` and `:root[data-theme="dark"]`); never hardcode colours in components.
- **Styling**: design tokens and shared classes (`.card`, `.btn`, `.tag`, `.eyebrow`, `.h2`, `.container`) in `src/styles/global.css`; components add scoped styles. Fonts self-hosted via Fontsource (Inter Tight, Inter, JetBrains Mono). Scroll reveal: elements with `data-reveal` are shown by `src/scripts/reveal.ts`; `prefers-reduced-motion` disables it.
- **Contact form** (`Contact.astro`) posts to Formspree using `PUBLIC_FORMSPREE_FORM_ID` (inlined at build time, so it must be in the local `.env` when running `npm run deploy`, or set as a build variable in Cloudflare). There is no `.env.example` on purpose: only the uncommitted local `.env` is used. Variables read by the build: `PUBLIC_FORMSPREE_FORM_ID` (required for the form), `ALLOW_INDEXING` (leave unset until launch) and `SITE_URL` (optional override).
- **CV PDFs** are served from `public/assets/CV-Quentin-Mouet-{FR,EN}.pdf` (1 page, default) and `…-{FR,EN}-2p.pdf` (detailed), paths in `CV_FILES` (`src/data/site.ts`). The download button is `src/components/CvDownload.astro` (1-page download + dropdown for the 2-page version, language-aware), used in `Hero`, `Resume` and the mobile menu of `Nav`. The CVs are generated by `node cv/build.mjs` (content in `cv/build.mjs` and `cv/long.mjs`, copy from `cv/out/cv-{fr,en}-v3[-2p].pdf`); keep them aligned with the site copy.

## Design reference

The site's design (product / SaaS style: green accent #2d7044, cards, dark method section, light and dark themes, desktop, mobile and case-study pages) was mocked up on a Claude Design canvas before development: https://claude.ai/artifact/68k9ChN2tvc9E4LQGokLtF
