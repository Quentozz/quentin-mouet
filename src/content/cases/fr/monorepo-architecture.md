---
order: 0
title: Remettre à plat l'architecture d'un monorepo
summary: "Un monorepo construit au fil des passages successifs de développeurs, sans documentation ni logique d'ensemble. Personne ne s'en occupait : de ma propre initiative, j'ai proposé une philosophie d'organisation en couches réutilisables, mutualisé ce qui était déclaré en double, et posé les bases des chantiers GraphQL et CI/CD qui ont suivi."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, rôle transverse
team: "1 CTPO, 1 développeur senior déjà en place, 1 développeur intermédiaire récemment arrivé, 1 développeur externe, et moi en rôle transverse. Validé par le CTPO"
duration: "Au fil de l'eau, par itérations successives sur mon temps libre"
stack: [Monorepo, TypeScript, Conception atomique, i18n, Architecture]
problem: "Le projet avait beaucoup évolué avant mon arrivée : une bibliothèque de composants en TypeScript, une autre en JavaScript, une bibliothèque de vues, une de modèles de données, et une application qui embarquait encore ses propres composants. Les mêmes briques (traductions, constantes, hooks, fonctions utilitaires) étaient recopiées d'un package à l'autre et avaient fini par diverger. Rien n'était documenté, personne ne maîtrisait l'ensemble : chaque développeur avait laissé sa marque."
decision: "Une organisation en couches imbriquables (composants atomiques, composants fonctionnels, puis fonctionnalités propres à l'application), une base partagée pour tout ce qui était dupliqué, et une méthode documentée pour que l'équipe prenne le relais."
result: "Une base lisible, avec une source unique par sujet et une structure que l'équipe peut prolonger. Elle a rendu possibles la migration GraphQL, puis une CI/CD plus saine et plus rapide."
constraints:
  - Un produit en production, à faire évoluer sans changement visible pour les clients.
  - Un chantier mené sur mes temps creux, par itérations, sans bloquer le travail de l'équipe.
  - Une équipe qui devait pouvoir reprendre la nouvelle organisation sans dépendre de moi.
decisions:
  - choice: Cartographier avant de déplacer
    detail: "J'ai d'abord relevé ce qui existait en double entre les packages et là où les copies divergeaient. Par exemple, la fonction qui choisit la valeur à afficher selon la langue existait en deux versions au comportement différent, côté API et côté interface."
  - choice: Des couches réutilisables et imbriquables
    detail: "J'ai proposé une bibliothèque de composants organisée en conception atomique : des composants atomiques, qui servent des composants plus fonctionnels, eux-mêmes utilisés dans des fonctionnalités regroupant la logique propre à l'application. Une règle claire : aucun appel réseau dans la bibliothèque graphique, pour qu'elle reste réutilisable et découplée du métier."
  - choice: Montrer par l'exemple, puis laisser l'équipe prendre le relais
    detail: "Je n'ai pas tout mis en place moi-même. J'ai posé les débuts de la pile, avec des composants atomiques et des composants fonctionnels construits dessus, comme premiers exemples concrets à imiter. Avec la documentation et mes explications, les développeurs pouvaient ensuite prendre chacun une partie."
    rejected: Tout mettre en place moi-même, plutôt que de laisser l'équipe s'approprier la structure.
  - choice: Une base partagée comme source unique
    detail: "Constantes, fonctions utilitaires, hooks, traductions et types ont été regroupés dans un package partagé, consommé par six packages du monorepo. Une valeur ne se corrige plus qu'à un seul endroit, et chaque package a des dépendances claires, ce qui a ensuite permis d'isoler GraphQL puis d'ordonnancer la CI/CD."
  - choice: Faire valider, documenter et expliquer
    detail: "Chaque étape a été validée par le CTPO. J'ai documenté la nouvelle organisation et la façon de l'utiliser, et je l'ai expliquée aux développeurs pour que les habitudes changent durablement."
results:
  - { value: "6", label: "packages qui consomment la base partagée" }
  - { value: "1", label: "source unique pour les constantes, hooks, fonctions, traductions et types partagés" }
  - { value: "3", label: "chantiers liés : architecture, GraphQL, CI/CD" }
retro: "En remontant les doublons, j'ai trouvé la cause d'un bug que le PM n'arrivait pas à expliquer. Des utilisateurs signalaient régulièrement des morceaux d'interface dans une autre langue que la leur, sans moyen de le reproduire. Certains composants embarquaient leur propre instance de langue. En redéfinissant la traduction en une vraie instance partagée, il n'y avait plus deux instances qui vivaient de manière indépendante : j'ai corrigé le problème moi-même au passage.\n\nCe chantier était le moins visible des trois, mais c'est celui qui a rendu les deux autres possibles : on ne peut pas isoler GraphQL ni ordonner un pipeline quand chaque package embarque ses propres copies. Je retiens l'intérêt de commencer par la structure avant d'optimiser, et de transmettre une façon de faire plutôt que de tout faire soi-même."
related:
  - slug: graphql-migration
    note: "Une fois les dépendances isolées, la couche GraphQL, déclarée un peu partout, a pu être regroupée dans son propre package."
  - slug: cicd-refonte
    note: "Des packages aux dépendances claires ont permis d'ordonnancer puis de paralléliser la CI/CD."
shot: schéma de l'organisation en couches avant / après
diagram: monorepo-layers
---
