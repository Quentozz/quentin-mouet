---
order: 7
title: Fiabiliser le contrat GraphQL entre front et back
summary: "Dans un monorepo, les déclarations GraphQL avaient grandi sans cadre commun, écrites à la main et dupliquées côté front et côté back. De ma propre initiative, j'ai isolé toute la couche GraphQL dans un **package partagé** dont les types et les hooks sont générés depuis le schéma, pour fiabiliser et sécuriser les échanges **sans changer le comportement** de l'existant."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, front + back
team: "Initiative personnelle au sein d'une équipe composée d'un CTPO, d'un développeur senior déjà en place, d'un développeur intermédiaire récemment arrivé et d'un développeur externe. Menée seul, validée par le CTPO."
duration: "Environ 10 h de travail de fond sur mes temps creux, réparties sur environ deux semaines"
stack: [React, TypeScript, GraphQL, Codegen, Monorepo]
problem: "Les échanges entre l'interface et le serveur étaient écrits à la main, recopiés à plusieurs endroits et parfois incohérents entre eux. L'ensemble avait grandi **sans cadre commun**."
decision: Un package GraphQL partagé, avec types et hooks générés depuis le schéma.
result: Des types garantis de bout en bout, des requêtes testables en amont grâce au schéma versionné, une **source de vérité unique** et une base cadrée pour les évolutions futures.
constraints:
  - "Un chantier mené sur mes temps creux, sans bloquer le travail de l'équipe."
  - "Livrer sans changer le comportement de l'existant : une refonte pour améliorer et sécuriser les échanges, **sans régression visible**."
decisions:
  - choice: Isoler GraphQL dans un package partagé
    detail: Opérations, schéma versionné et fabrique du client Apollo vivent dans un seul package, consommé par les applications du monorepo. Le schéma versionné permet aussi de tester les requêtes en amont. Chaque étape a été **validée par le CTPO**, et la méthode documentée pour l'équipe.
  - choice: Générer types et hooks depuis le schéma
    detail: La génération automatique produit des types et des hooks cohérents avec le schéma, à réutiliser tels quels dans les écrans.
results:
  - { value: "276", label: "fichiers d'opérations GraphQL centralisés dans le package" }
  - { value: "~2 000", label: "lignes de schéma versionné, source de vérité des types et des hooks générés" }
  - { value: "3", label: "applications et bibliothèques qui consomment le package" }
retro: "GraphQL était l'existant et la priorité n'était pas de tout remettre à plat : j'ai choisi de le cadrer plutôt que de le remplacer, pour apporter de la fiabilité **sans refonte**."
related:
  - slug: monorepo-architecture
    note: "Le chantier amont : la restructuration des packages (utils, dépendances isolées) sur laquelle l'isolation de GraphQL s'appuie."
  - slug: cicd-refonte
    note: "La suite logique : un pipeline plus sain, rendu possible par des packages aux dépendances claires."
shot: schéma d'architecture GraphQL avant / après
diagram: graphql-architecture
---
