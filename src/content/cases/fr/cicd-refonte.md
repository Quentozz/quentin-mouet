---
order: 2
title: Refondre la CI/CD pour une vraie livraison continue
summary: "Le pipeline de déploiement prenait environ 20 minutes, beaucoup trop pour de la livraison continue. J'ai documenté l'existant puis proposé et appliqué une nouvelle structure, qui a ramené le temps d'environ 20 à environ 10 minutes sans rien changer pour les clients."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, rôle transverse
team: "Initiative personnelle sur mes temps creux, proposition relue et validée par le CTPO"
duration: Quelques heures réparties sur une semaine
stack: [CI/CD, GitHub Actions, Docker, pnpm]
problem: Un workflow unique et séquentiel, environ 20 minutes de CI/CD, trop long pour livrer en continu. Une base trop permissive et pas assez propre pour accueillir de nouveaux développeurs juniors et durer dans le temps.
decision: Pipeline restructuré en étapes parallèles, avec les packages partagés construits une seule fois.
result: Temps de CI/CD divisé par deux dès la première phase, sans aucun changement visible pour les clients.
constraints:
  - "Aucun changement côté clients : le déploiement devait rester identique de leur point de vue."
  - Un monorepo dont les packages internes dépendent les uns des autres et doivent être construits dans le bon ordre.
decisions:
  - choice: Documenter avant de réécrire
    detail: J'ai d'abord étudié tout ce que faisait la CI existante et je l'ai décrite par écrit. La proposition a ensuite été retravaillée, puis relue et validée par le CTPO avant que les changements soient appliqués.
  - choice: Isoler les dépendances avant de toucher au pipeline
    detail: "Les packages n'étaient pas partagés : chaque build les reconstruisait de son côté. J'ai isolé GraphQL, présent un peu partout dans le monorepo, et revu l'architecture des utilitaires et des packages partagés pour que chacun ait des dépendances claires. C'est ce qui a rendu possible un ordonnancement propre de la CI/CD."
  - choice: Repenser le pipeline plutôt que le patcher
    detail: Un seul job faisait tout, étape après étape (images Docker, build du logiciel SaaS côté client, plugin Outlook, déploiement). J'ai séparé une préparation qui construit une seule fois les packages partagés et les transmet en artefacts, des builds exécutés en parallèle (images Docker, logiciel SaaS côté client, plugin Outlook), puis le déploiement.
results:
  - { value: "÷2", label: "temps de CI/CD, de ~20 min à ~10 min en moyenne" }
  - { value: "0", label: "changement visible pour les clients" }
  - { value: "3", label: "builds en parallèle (images Docker, logiciel SaaS, plugin Outlook)" }
retro: "J'avais proposé une suite, pas encore mise en œuvre à ce moment-là pour avancer par améliorations progressives et mesurées : hasher les différents builds et comparer les différences avant de rebuilder et de redéployer, pour ne refaire que ce qui a changé. La première phase a déjà réduit le temps de moitié."
related:
  - slug: monorepo-architecture
    note: "L'amont : la remise à plat des packages (utils, dépendances isolées) qui a rendu l'ordonnancement possible."
  - slug: graphql-migration
    note: "L'isolation de GraphQL dans un package dédié, autre condition d'un pipeline ordonnancé."
shot: schéma du pipeline avant / après
diagram: pipeline
---
