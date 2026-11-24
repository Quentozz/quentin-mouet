---
order: 5
title: "GeoMaster : apprendre la géographie en jouant"
hook: "7 modes de jeu, 250 pays, 5 langues : un atlas qui se joue."
summary: "Une application de jeux de géographie avec défis, badges et classement mondial, adossée à un atlas de 250 pays et territoires. Les jeux donnent envie de revenir, l'atlas donne de quoi apprendre."
kind: Projet personnel · version de test
category: [perso]
period: "Avril – oct. 2026"
role: Conception produit, design et développement de bout en bout
team: Solo, avec l'IA comme équipe de développement
duration: "~65 h de développement, sur 25 jours"
stack: [Flutter, Dart, Riverpod, Firebase, Natural Earth / GeoJSON, Python, Codemagic, Claude Design]
problem: Un quiz de géographie devient vite répétitif s'il se limite aux drapeaux et aux capitales, et une fiche pays est vite un pavé de texte. Il faut varier les façons de jouer et rendre l'apprentissage agréable.
decision: Deux produits en un. Des jeux courts, variés et paramétrables, qui donnent une raison de revenir chaque jour, et un atlas riche et visuel, nourri par les mêmes données, pour apprendre au-delà du jeu.
result: "Une version de test sur iPhone (TestFlight) et sur Android : 7 modes de jeu, classement mondial, 39 badges et un atlas de 250 pays et territoires en 5 langues. Un petit cercle familial et des curieux la testent et l'éprouvent, avec de bons retours. Elle reste en test, car la monétisation demande un statut professionnel pour être publiée."
constraints:
  - Un projet mené sur mon temps libre, par curiosité pour le sujet.
  - Des données de pays fiables, libres de droits et à jour.
  - Une application jouable sans compte et sans réseau.
  - Cinq langues dès la conception.
  - "Une monétisation légère (publicité Google, achat « sans pub ») qui ne dégrade pas l'atlas, aussi pour découvrir ce domaine que je n'avais jamais pratiqué."
decisions:
  - choice: Varier les jeux plutôt qu'en polir un seul
    detail: "Drapeaux, capitales, silhouettes de pays, tri par superficie ou population, pays à placer sur la carte, capitale à placer au kilomètre près, plus un mode mixte. Chacun se joue en entraînement tranquille ou en Rush, avec trois vies, dix secondes par question et un multiplicateur de série."
  - choice: Donner une raison de revenir
    detail: Un défi quotidien avec série, un événement hebdomadaire identique pour tous les joueurs sans serveur dédié, 39 badges, des titres et un classement mondial. Le joueur peut commencer tout de suite, anonymement, et créer un compte plus tard.
    rejected: Un écran de connexion obligatoire dès le lancement.
  - choice: Un atlas pour apprendre
    detail: Une fiche par pays avec capitale, monnaie, langues, population, économie, indice de développement, point culminant, religion majoritaire, année d'indépendance et fête nationale, accompagnée d'anecdotes. Elle s'appuie sur les mêmes données que les jeux, assemblées à partir de sources ouvertes.
  - choice: Une carte du monde dessinée sur mesure
    detail: "Les frontières sont tracées à partir de données géographiques ouvertes et simplifiées ensemble, pour que deux voisins partagent exactement la même ligne, sans trou ni chevauchement. La difficulté : un grand pays et un micro-territoire n'ont pas du tout le même degré de précision, il a fallu les modéliser avec soin pour que les deux restent lisibles. La carte se charge en deux niveaux de détail, léger au départ, précis à la demande."
    rejected: "Des cartes détaillées avec relief, ou une bibliothèque cartographique complète : plus lourdes, sans rien apporter au jeu."
  - choice: Un design pensé pour jouer
    detail: "Une refonte complète, « Pop » : couleurs franches, ombres pleines et typographie arrondie, conçue dans Claude Design avant d'être implémentée écran par écran. L'identité est plus ludique et plus lisible."
results:
  - { value: "7", label: "modes de jeu, en entraînement ou en Rush" }
  - { value: "250", label: "pays et territoires dans l'atlas" }
  - { value: "5", label: "langues" }
  - { value: "542", label: "tests automatisés" }
  - { value: "~65 h", label: "de développement réel sur 6 mois" }
retro: |-
  Le projet a pris forme en deux temps : une première version fin avril, puis une refonte complète à partir de fin août (nouveau design, défis, badges, comptes, classement).

  La suite : publier sur les stores, ce qui demande un statut professionnel à cause de la monétisation, sécuriser côté serveur les achats et les scores, et réaliser de vraies captures pour les stores.
images:
  - src: ../../../assets/cases/geomaster/accueil-fr.webp
    alt: "Accueil de GeoMaster : défi du jour, événement hebdomadaire et modes de jeu"
  - src: ../../../assets/cases/geomaster/quiz-drapeaux-fr.webp
    alt: "Question du quiz des drapeaux : quel est ce pays ?"
  - src: ../../../assets/cases/geomaster/atlas-fiche-fr.webp
    alt: "Fiche pays de l'atlas : carte, capitale, population, superficie, pays frontaliers"
shot: avant / après — de l'interface d'origine au design « Pop »
---
