---
order: 11
title: Concevoir ce site pour être trouvé, lu et retenu
hook: "Si vous êtes ici, ce n'est pas un hasard : voici pourquoi."
summary: "Ce portfolio n'est pas une vitrine posée au hasard : chaque choix répond à un objectif de **visibilité** (référencement, rapidité, bilingue), de **crédibilité** (un profil qui permet de juger du sérieux et du travail) ou de **maintenabilité**. Voici lesquels, et ce que j'ai écarté."
kind: Projet personnel · ce site
category: [perso]
period: nov. 2026
role: Conception, design et développement
team: Projet personnel, seul, assisté par l'IA
duration: "~15 à 20 h, réparties sur environ deux semaines, à temps partiel"
stack: [Astro, TypeScript, Markdown, Cloudflare Pages, Claude Design]
link:
  url: https://github.com/Quentozz/quentin-mouet
  label: Code source sur GitHub
problemLabel: need
problem: Un portfolio doit être **trouvé par les recruteurs**, se charger vite et se lire en quelques secondes, en français comme en anglais. Il doit aussi présenter mes compétences et ma philosophie de travail, sans devenir un **chantier de maintenance** à chaque nouvelle étude de cas.
decision: Un site statique Astro, du HTML complet pour chaque page, une couche SEO centralisée et du JavaScript réduit au strict nécessaire.
result: Un site **100 % statique**, bilingue, où chaque page renvoie vers sa version dans l'autre langue, et dont tout le contenu est présent dans le HTML même quand l'affichage est progressif.
constraints:
  - "Visibilité d'abord : tout le contenu doit être lisible par un moteur de recherche, **sans exécuter de JavaScript**."
  - "Performance : une page légère, lisible tout de suite, y compris sur mobile."
  - "Deux langues (FR et EN) à tenir cohérentes sans doublonner la logique."
  - "Un seul développeur : ajouter une étude de cas ne doit demander que d'**écrire un fichier**."
  - "Aucun serveur applicatif à maintenir ni à payer."
decisions:
  - choice: Concevoir le visuel avant le code, dans l'univers de mon métier
    detail: "Le design a été conçu dans Claude Design avant d'être développé. J'ai retenu la direction « Produit / SaaS » parce qu'elle correspond à mon métier et à mes projets, et au positionnement que je veux porter : cartes, accent vert, section méthode sombre. Le thème clair est celui par défaut, la préférence de l'appareil étant volontairement ignorée, et le thème sombre reste un choix de l'utilisateur."
  - choice: Un site statique Astro, du HTML complet pour chaque page
    detail: Chaque page est générée au build et livrée telle quelle. Les moteurs de recherche et les aperçus de liens lisent le contenu immédiatement, et il n'y a **pas de framework d'interface** chargé côté navigateur. Le JavaScript se limite aux petits comportements utiles (thème, apparition au scroll, formulaire, affichage progressif).
  - choice: Une URL par langue, avec alternates réciproques
    detail: Chaque langue a ses propres URL préfixées (/fr/, /en/), avec un segment différent pour les études de cas (projets / work) mais un slug identique, ce qui permet de construire automatiquement les balises hreflang (soi-même, l'autre langue, x-default).
  - choice: Une couche SEO centralisée
    detail: Un seul layout gère titre, description, canonical, hreflang, Open Graph et les données structurées JSON-LD (Person, WebSite, puis Article et BreadcrumbList sur les études de cas). Le sitemap est généré par le build avec les langues.
  - choice: Tout dans le DOM, affichage progressif
    detail: "L'accueil adapte le nombre d'éléments affichés à la taille de l'écran et en révèle davantage à la demande. Tout reste dans le HTML, seul l'affichage est limité, donc **rien n'est perdu pour le référencement** ni sans JavaScript."
  - choice: Polices auto-hébergées et hébergement statique
    detail: Les polices viennent du paquet Fontsource, servies depuis le même domaine, et les couleurs sont des variables CSS qui alimentent aussi le thème sombre. L'hébergement est Cloudflare Pages, avec des en-têtes de sécurité et un cache long sur les fichiers générés.
    rejected: "Des polices chargées depuis un service tiers : cela ajoute une requête externe et partage des données avec ce service."
results:
  - { value: "100 %", label: "du contenu dans le HTML, même quand l'affichage est progressif" }
  - { value: "0", label: "framework d'interface chargé dans le navigateur" }
shot: schéma de l'architecture du site
diagram: site-architecture
---
