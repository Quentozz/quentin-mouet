---
order: 9
title: Passer de 4 rôles fixes à des rôles personnalisables
summary: "Le logiciel est passé de 4 rôles aux droits figés à des rôles créés par chaque client, selon ses besoins. Le modèle prévu au départ, de 70 à 80 permissions, a été ramené à **une soixantaine de permissions** plus lisibles, avec des profils par défaut pour démarrer."
kind: Mission pro · plateforme web
category: [pro]
period: oct. 2024 — avr. 2026
role: Ingénieur Produit Senior, front + back
team: "Une équipe réduite, dont deux nouveaux arrivants (moi compris) présents depuis un mois. Specs rédigées avant mon arrivée"
duration: "Plus d'une semaine, au fil de plusieurs itérations"
stack: [Node.js, GraphQL, Contrôle d'accès, Migrations]
problem: "Le logiciel ne proposait que **quatre rôles aux droits fixes** ; les clients voulaient définir les leurs. Les specs, écrites avant mon arrivée, prévoyaient **70 à 80 permissions** : un jeu complet de droits (création, lecture, modification, suppression) par thématique métier."
decision: "Livrer le modèle demandé, puis le simplifier : regrouper les droits d'un même objet en un seul droit de gestion, écarter ceux qui ne correspondaient pas au produit et définir des profils par défaut."
result: "Chaque client compose désormais ses propres rôles à partir d'**une soixantaine de permissions** plus lisibles, avec des profils par défaut pour couvrir l'existant. Le modèle reste perfectible."
constraints:
  - Des clients déjà en place, dont les droits existants devaient continuer à fonctionner.
  - Chaque règle à vérifier côté back et côté front.
  - De nombreuses **ruptures de compatibilité** possibles entre la nouvelle déclaration des droits et l'existant.
  - "Un contexte de reprise : une équipe réduite, arrivée depuis un mois, et un historique limité."
decisions:
  - choice: Des rôles créés à la volée plutôt que 4 rôles fixes
    detail: "Chaque client crée ses rôles et active les fonctionnalités voulues. Les droits sont portés par le rôle de l'utilisateur et vérifiés avant chaque action : par un middleware d'autorisation côté API (requêtes GraphQL comme routes REST), puis de nouveau dans l'interface pour adapter l'affichage."
  - choice: Signaler les risques avant de démarrer
    detail: "Avant le début du chantier, j'ai remonté mes réserves : des specs que nous n'avions pas écrites, un historique limité, une équipe réduite et un périmètre de plus de soixante-dix permissions. J'ai proposé d'**avancer progressivement** : créer d'abord des rôles avec bien moins de permissions, regrouper les droits d'un CRUD en un seul droit « manage », puis créer et éprouver des rôles prédéfinis, ce que les specs ne prévoyaient pas."
  - choice: Revenir à une soixantaine de permissions
    detail: "Les changements trop ambitieux ont été défaits pour alléger la complexité. Les droits d'un même objet (création, modification, suppression, export) ont été fusionnés en **un seul droit de gestion**, une quinzaine de droits prévus par les specs mais sans lien avec le produit n'ont pas été retenus, et des profils par défaut ont été redéfinis pour combler l'écart avec l'existant. Les rôles des utilisateurs actifs ont été migrés vers de nouveaux rôles créés sur ce nouveau modèle."
results:
  - { value: "~60", label: "permissions après simplification (70 à 80 prévues dans les specs), encore perfectibles" }
retro: "Le planning a glissé : une semaine était prévue pour la refonte complète, puis les clients ont demandé des ajustements et des effets de bord ont dû être corrigés avant de simplifier le modèle. Trois réflexes retenus : valider les specs et les risques avant de s'engager, les **chiffrer par écrit** pour qu'ils pèsent dans l'arbitrage, et **livrer par paliers** plutôt que d'un bloc."
shot: schéma du modèle de rôles avant / après
diagram: roles-model
---
