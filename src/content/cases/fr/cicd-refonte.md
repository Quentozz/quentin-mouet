---
order: 3
title: Refondre la CI/CD pour une vraie livraison continue
summary: "Le pipeline de déploiement prenait environ 20 minutes, beaucoup trop pour de la livraison continue. J'ai documenté l'existant puis proposé et appliqué une nouvelle structure, qui divise ce temps **par deux** sans rien changer pour les clients."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, rôle transverse
team: "Initiative personnelle au sein d'une équipe composée d'un CTPO, d'un développeur senior déjà en place, d'un développeur intermédiaire récemment arrivé et d'un développeur externe. Menée seul, validée par le CTPO."
duration: Quelques heures sur mes temps creux, réparties sur une semaine
stack: [CI/CD, GitHub Actions, Docker, pnpm]
problem: Un workflow unique et séquentiel, environ **20 minutes** de CI/CD, trop long pour livrer en continu.
decision: Pipeline restructuré en étapes parallèles, avec les packages partagés construits une seule fois.
result: Temps de CI/CD **divisé par deux** dès la première phase, sans aucun changement visible pour les clients.
constraints:
  - "Aucun changement côté clients : le déploiement devait rester identique de leur point de vue."
  - Un monorepo dont les packages internes dépendent les uns des autres et doivent être construits dans le bon ordre.
decisions:
  - choice: Documenter avant de réécrire
    detail: J'ai d'abord étudié tout ce que faisait la CI existante et je l'ai décrite par écrit. La proposition, retravaillée, a ensuite été relue et validée par le CTPO avant application.
  - choice: Isoler les dépendances avant de toucher au pipeline
    detail: "Les packages n'étaient pas partagés : chaque build les reconstruisait de son côté. J'ai donc remis à plat les dépendances entre packages pour rendre possible un ordonnancement propre de la CI/CD (voir les deux cas liés : l'architecture du monorepo et l'isolation de GraphQL)."
  - choice: Repenser le pipeline plutôt que le patcher
    detail: Un seul job faisait tout, étape après étape. J'ai séparé une préparation qui construit une seule fois les packages partagés et les transmet en artefacts, des builds exécutés **en parallèle** (images Docker, logiciel SaaS côté client, plugin Outlook), puis le déploiement.
results:
  - { value: "÷2", label: "temps de CI/CD, de ~20 min à ~10 min en moyenne" }
retro: "J'ai aussi proposé une seconde phase, pas encore mise en œuvre à ce moment-là, pour avancer par améliorations progressives et mesurées : calculer une **empreinte de chaque build** et comparer les différences avant de rebuilder et de redéployer, pour ne refaire que ce qui a changé. La première phase a déjà divisé le temps par deux."
related:
  - slug: monorepo-architecture
    note: "L'amont : la remise à plat des packages (utils, dépendances isolées) qui a rendu l'ordonnancement possible."
  - slug: graphql-migration
    note: "L'isolation de GraphQL dans un package dédié, autre condition d'un pipeline ordonnancé."
shot: schéma du pipeline avant / après
diagram: pipeline
---
