---
order: 1
title: Remettre à plat l'architecture d'un monorepo
summary: "Un monorepo façonné par des développeurs successifs, sans documentation ni logique d'ensemble. De ma propre initiative, j'ai proposé une organisation en couches réutilisables, mutualisé ce qui était déclaré en double, et posé les bases des chantiers GraphQL et CI/CD qui ont suivi."
hook: "Des utilisateurs voyaient parfois l'interface dans la mauvaise langue, sans qu'on sache pourquoi. En remettant le code à plat, j'ai trouvé la cause."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, rôle transverse
team: "Initiative personnelle au sein d'une équipe composée d'un CTPO, d'un développeur senior déjà en place, d'un développeur intermédiaire récemment arrivé et d'un développeur externe. Menée seul, validée par le CTPO."
duration: "Au fil de l'eau, par itérations successives sur mes temps creux"
stack: [Monorepo, TypeScript, Conception atomique, i18n, Architecture]
problem: "Plusieurs bibliothèques avaient grandi en parallèle avant mon arrivée. Les mêmes briques (traductions, constantes, utilitaires) étaient **recopiées** d'un package à l'autre et avaient fini par diverger. Rien n'était documenté."
decision: "Une organisation en couches imbriquables (composants atomiques, composants fonctionnels, puis fonctionnalités propres à l'application), une base partagée pour tout ce qui était dupliqué, et une méthode documentée pour que l'équipe prenne le relais."
result: "Une base lisible, avec **une source unique** par sujet et une structure que l'équipe peut prolonger. Elle a rendu possibles la migration GraphQL, puis une CI/CD plus saine et plus rapide."
constraints:
  - Un produit en production, à faire évoluer sans changement visible pour les clients.
  - Un chantier mené sur mes temps creux, par itérations, sans bloquer le travail de l'équipe.
  - Une équipe qui devait pouvoir reprendre la nouvelle organisation sans dépendre de moi.
decisions:
  - choice: Cartographier avant de déplacer
    detail: "J'ai d'abord relevé ce qui existait en double entre les packages et là où les copies divergeaient. Par exemple, la fonction qui choisit la valeur à afficher selon la langue existait en **deux versions au comportement différent**, côté API et côté interface."
  - choice: Des couches réutilisables et imbriquables
    detail: "J'ai proposé une bibliothèque de composants organisée en conception atomique : des composants atomiques, qui servent des composants plus fonctionnels, eux-mêmes utilisés dans des fonctionnalités regroupant la logique propre à l'application. Une règle claire : **aucun appel réseau** dans la bibliothèque de composants, pour qu'elle reste réutilisable et indépendante du métier."
  - choice: "Transmettre : exemples, documentation, validation"
    detail: "Je n'ai pas tout mis en place moi-même. J'ai posé les débuts de la pile, avec des composants atomiques et des composants fonctionnels construits dessus, comme premiers exemples concrets à imiter. J'ai documenté la nouvelle organisation et la façon de l'utiliser, et je l'ai expliquée aux développeurs pour que les habitudes changent durablement, chaque étape étant validée par le CTPO."
  - choice: Une base partagée comme source unique
    detail: "Constantes, fonctions utilitaires, hooks, traductions et types ont été regroupés dans un package partagé, consommé par six packages du monorepo. Une valeur ne se corrige plus qu'à **un seul endroit**, et chaque package a des dépendances claires, ce qui a ensuite permis d'isoler GraphQL puis d'ordonnancer la CI/CD."
results:
  - { value: "6", label: "packages qui consomment la base partagée" }
  - { value: "1", label: "bug corrigé : l'interface s'affichait parfois dans la mauvaise langue, car certains composants embarquaient leur propre instance de langue ; une instance partagée l'a résolu" }
retro: "Ce chantier était le moins visible des trois, mais c'est celui qui a rendu les deux autres possibles : on ne peut pas isoler GraphQL ni ordonner un pipeline quand chaque package embarque ses propres copies. Ce que cela m'a appris : **commencer par la structure** avant d'optimiser, et transmettre une façon de faire plutôt que de tout faire soi-même."
related:
  - slug: graphql-migration
    note: "Une fois les dépendances isolées, la couche GraphQL, déclarée un peu partout, a pu être regroupée dans son propre package."
  - slug: cicd-refonte
    note: "Des packages aux dépendances claires ont permis d'ordonnancer puis de paralléliser la CI/CD."
shot: schéma de l'organisation en couches avant / après
diagram: monorepo-layers
---
