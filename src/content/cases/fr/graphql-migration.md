---
order: 1
title: Migrer une API vers GraphQL sans arrêter de livrer
summary: "[Résumé en deux phrases : contexte, enjeu, effet obtenu.]"
kind: Mission pro · Alf
period: 2024 — 2026
role: Ingénieur logiciel, front + back
team: "[à compléter]"
duration: "[à compléter]"
stack: [React, TypeScript, GraphQL, Monorepo]
problem: Un legacy difficile à faire évoluer et des appels de données non typés côté front.
decision: Migration incrémentale avec des hooks typés et un package GraphQL partagé.
result: "[à compléter : chiffre ou effet observé]"
constraints:
  - Pas de gel des livraisons produit.
  - Front et back à faire évoluer ensemble.
  - "[à compléter]"
decisions:
  - choice: Migration incrémentale, écran par écran
    detail: Chaque écran migré est livré indépendamment.
    rejected: Réécriture complète, trop risquée pour le rythme de livraison.
  - choice: Hooks typés générés depuis le schéma
    detail: Typage de bout en bout, du schéma au composant.
    rejected: Types écrits à la main, source d'écarts.
  - choice: Package GraphQL partagé en monorepo
    detail: Un seul endroit pour les requêtes et les types.
    rejected: "[à compléter]"
results:
  - { value: "[ ? ]", label: "métrique 1 — à compléter" }
  - { value: "[ ? ]", label: "métrique 2 — à compléter" }
  - { value: "[ ? ]", label: "métrique 3 — à compléter" }
retro: "[Ce que je ferais autrement. Un apprentissage honnête vaut mieux qu'un succès parfait.]"
shot: schéma avant / après — [à fournir]
---
