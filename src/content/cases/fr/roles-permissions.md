---
order: 3
title: Passer de 4 rôles fixes à des rôles personnalisables
summary: "Le logiciel est passé de 4 rôles aux droits figés à des rôles créés à la volée par chaque client. Arrivé depuis un mois, dans une équipe réduite, j'avais alerté sur les risques des specs avant de démarrer : le chantier a demandé plusieurs itérations, et le modèle a été ramené à une soixantaine de permissions plus lisibles."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, front + back
team: "1 développeur externe (auteur des specs), 1 développeur senior déjà en place mais absent longue durée pendant le chantier, et 2 nouveaux arrivants dont moi, présents depuis un mois"
duration: "Une semaine prévue pour la refonte complète, puis plusieurs itérations de correction"
stack: [Node.js, GraphQL, Contrôle d'accès, Migrations]
problem: "Quatre rôles aux droits fixes pour les utilisateurs finaux (l'administration restait réservée à notre équipe), à remplacer par des rôles créés à la volée. Les specs, rédigées avant mon arrivée par le développeur externe, prévoyaient 70 à 80 permissions : un CRUD complet (lecture, écriture, mise à jour, suppression) pour chaque thématique métier."
decision: "Livrer le modèle demandé, puis le simplifier : regrouper les droits d'un même objet en un seul droit de gestion, écarter ceux qui ne correspondaient pas au produit et définir des profils par défaut."
result: "Le calendrier prévu n'a pas été tenu : les clients ont demandé plusieurs ajustements et des effets de bord ont dû être corrigés. Le modèle a été ramené à une soixantaine de permissions, plus lisibles, et reste perfectible. L'épisode a confirmé l'intérêt de valider le périmètre avant de s'engager."
constraints:
  - Des clients déjà en place, dont les droits existants devaient continuer à fonctionner.
  - Chaque règle à vérifier côté back et côté front.
  - De nombreuses ruptures de compatibilité possibles entre la nouvelle déclaration des droits et l'existant.
  - "Un contexte de reprise : une équipe arrivée depuis un mois, un historique réduit et un développeur senior absent sur longue durée."
decisions:
  - choice: Des rôles créés à la volée plutôt que 4 rôles fixes
    detail: "Chaque client crée ses rôles et active les fonctionnalités voulues. Les droits sont portés par le rôle de l'utilisateur et vérifiés avant chaque action : par un middleware d'autorisation côté API (requêtes GraphQL comme routes REST), puis de nouveau dans l'interface pour adapter l'affichage."
  - choice: Signaler les risques avant de démarrer
    detail: "Avant le début du chantier, j'ai remonté mes réserves : des specs que nous n'avions pas écrites, un historique réduit, des absences prévues dans l'équipe et un périmètre de plus de soixante-dix permissions. J'ai proposé d'avancer progressivement : créer d'abord des rôles avec bien moins de permissions, regrouper les droits d'un CRUD en un seul droit « manage », puis créer et éprouver des rôles prédéfinis, ce que les specs ne prévoyaient pas. En l'absence de CTPO à l'époque, l'arbitrage a été rendu à un niveau supérieur et le périmètre complet a été maintenu."
  - choice: Revenir à une soixantaine de permissions
    detail: "Les changements trop ambitieux ont été défaits pour alléger la complexité. Les droits d'un même objet (création, modification, suppression, export) ont été fusionnés en un seul droit de gestion, une quinzaine de droits prévus par les specs mais sans lien avec le produit n'ont pas été retenus, et des profils par défaut ont été redéfinis pour combler l'écart avec l'existant."
results:
  - { value: "4 → 70-80", label: "de rôles fixes à des permissions prévues par les specs" }
  - { value: "~60", label: "permissions conservées après simplification, encore perfectibles" }
retro: "Je venais d'arriver, les specs avaient été écrites avant mon arrivée et le temps estimé ne me paraissait pas réaliste. J'ai remonté mes réserves avant de démarrer et proposé une approche progressive. Le choix a été arrêté à un autre niveau, dans une période où l'équipe était réduite : le planning a glissé, les clients ont demandé des ajustements et des effets de bord sont apparus, qu'il a fallu corriger puis simplifier. J'en retiens trois réflexes : valider les specs et les risques avant de s'engager, les chiffrer par écrit pour qu'ils pèsent dans l'arbitrage, et livrer par paliers plutôt que d'un bloc."
shot: schéma du modèle de rôles avant / après
diagram: roles-model
---
