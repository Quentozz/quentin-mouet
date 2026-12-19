# quentin-mouet.dev

Portfolio bilingue (FR/EN) d'ingénieur produit full-stack : études de cas, parcours, méthode, FAQ, contact. Site statique Astro, hébergé sur Cloudflare Pages.

Site en ligne : [quentin-mouet.dev](https://quentin-mouet.dev)

## Démarrage

Node >= 22.12 requis.

| Commande | Action |
| :-- | :-- |
| `npm install` | Installe les dépendances |
| `npm run dev` | Serveur de dev sur `localhost:4321` |
| `npm run build` | Build statique dans `dist/` (génère aussi le sitemap) |
| `npm run preview` | Sert le build en local |
| `npm run og` | Régénère les images Open Graph (`public/og-{fr,en}.png`) |
| `npm run screenshots` | Captures des projets perso pour les études de cas |

## Variables d'environnement

Fichier `.env` local, non commité :

- `PUBLIC_FORMSPREE_FORM_ID` : formulaire de contact (requis au build).
- `ALLOW_INDEXING=true` : autorise l'indexation. Par défaut le site est en `noindex` et `robots.txt` en `Disallow: /`.
- `SITE_URL` : surcharge l'URL de production (`https://quentin-mouet.dev`).

## Déploiement

Cloudflare Pages est relié au dépôt GitHub (projet `quentin-mouet`) et construit chaque push : `master` = production, toute autre branche (ex. `develop`) = aperçu sur `<branche>.quentin-mouet-site.pages.dev`. On valide sur l'aperçu de `develop` avant de fusionner dans `master`. Les variables de build (`PUBLIC_FORMSPREE_FORM_ID`, `ALLOW_INDEXING` en production) sont réglées sur le projet Cloudflare.

## Structure

- `src/pages/` : accueil `[lang]/index.astro`, études de cas `fr/projets/` et `en/work/`, 404.
- `src/content/cases/<lang>/` : une étude de cas par fichier Markdown (tout est dans le frontmatter).
- `src/data/site.ts` : textes du site (FR/EN), liens, fichiers CV.
- `src/layouts/Layout.astro` : SEO centralisé (canonical, hreflang, Open Graph, JSON-LD).
- `cv/` : génération des CV PDF (`node cv/build.mjs`), servis depuis `public/assets/`.

Détails d'architecture et lignes éditoriales dans `CLAUDE.md`.
