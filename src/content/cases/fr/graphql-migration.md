---
order: 1
title: Fiabiliser les échanges front/back GraphQL d'un monorepo
summary: "Dans un monorepo, les déclarations GraphQL étaient écrites à la main et dupliquées côté front et côté back, sans cohérence. Personne ne s'en occupait : de ma propre initiative, j'ai isolé toute la couche GraphQL dans un package partagé dont les types et les hooks sont générés depuis le schéma."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, front + back
team: "1 CTPO, 1 développeur senior déjà en place, 1 développeur intermédiaire récemment arrivé, 1 développeur externe, et moi en rôle transverse. Validé par le CTPO"
duration: "Environ 10 h de travail de fond, réparties sur environ deux semaines"
stack: [React, TypeScript, GraphQL, Codegen, Monorepo]
problem: "Des déclarations GraphQL écrites à la main, dupliquées dans plusieurs fichiers, des champs de modèles jamais alimentés et des routes d'API appuyées sur des schémas incohérents. Le tout s'était construit au fil des passages successifs de développeurs : personne ne maîtrisait l'ensemble ni ne s'en souciait."
decision: Un package GraphQL partagé, avec types et hooks générés depuis le schéma.
result: Moins de bugs de typage, des données renvoyées au client mieux maîtrisées et mieux sécurisées, et une base cadrée pour les évolutions futures.
constraints:
  - "Une partie du back, développée dans une autre technologie par un intervenant externe, renvoyait des informations en vrac, mal typées côté GraphQL : il fallait faire cohabiter le nouveau cadre avec cet existant."
  - "Un chantier mené sur mes temps creux, sans bloquer le travail de l'équipe."
  - "Un GraphQL hérité à conserver : la priorité n'était pas de tout changer."
decisions:
  - choice: Isoler GraphQL dans un package partagé
    detail: Opérations, schéma versionné et fabrique du client Apollo vivent dans un seul package, consommé par les applications du monorepo. Le schéma versionné permet aussi de tester les requêtes en amont.
  - choice: Générer types et hooks depuis le schéma
    detail: La génération automatique produit des types et des hooks typés de bout en bout, à réutiliser tels quels dans les écrans.
  - choice: Faire valider, documenter et expliquer la méthode
    detail: "Chaque étape a été validée par le CTPO. J'ai ensuite documenté la nouvelle marche à suivre et l'ai expliquée aux développeurs, pour que le cadre soit adopté et non subi."
results:
  - { value: "~10 h", label: "d'analyse, de mise en place, de vérification et d'optimisation" }
  - { value: "276", label: "fichiers d'opérations GraphQL centralisés dans le package" }
  - { value: "~2 000", label: "lignes de schéma versionné, sur lesquelles repose la génération" }
  - { value: "3", label: "applications et bibliothèques qui consomment le package" }
retro: "Je n'aurais peut-être pas choisi GraphQL, qui n'était pas forcément le plus adapté à ce projet et à son historique. Mais c'était l'existant et la priorité n'était pas de tout remettre à plat : j'ai donc cadré ce qui existait plutôt que de le remplacer."
related:
  - slug: monorepo-architecture
    note: "Le chantier amont : la restructuration des packages (utils, dépendances isolées) sur laquelle l'isolation de GraphQL s'appuie."
  - slug: cicd-refonte
    note: "La suite logique : un pipeline plus sain, rendu possible par des packages aux dépendances claires."
shot: schéma d'architecture GraphQL avant / après
diagram: graphql-architecture
---
