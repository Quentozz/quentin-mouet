---
order: 12
title: "Runeterra Lore Codex : l'univers de League of Legends, en une carte"
hook: "Un univers immense, des histoires éparpillées : tout réuni sur une carte et un graphe de liens."
summary: "Application de fan, gratuite, pour explorer le lore de League of Legends : carte interactive de Runeterra, fiches régions et champions, graphe des relations entre personnages et frise chronologique, en français et en anglais. Nom provisoire."
kind: Projet personnel · prototype, projet de fan
category: [perso]
period: "Avril – mai 2026"
role: Conception produit, design et développement de bout en bout
team: Solo, avec l'IA comme équipe de développement
duration: "~8 h de développement, sur 6 jours"
stack: [Flutter, Dart, Riverpod, go_router, graphview, Claude Design]
problem: Le lore de League of Legends est immense, mais dispersé entre des sites, des wikis et des récits isolés. Il est difficile d'avoir une vue d'ensemble des régions et des liens entre les personnages, surtout sur téléphone.
decision: Rassembler l'essentiel sur trois entrées complémentaires, la géographie (une carte et ses régions), les personnages (fiches filtrables) et leurs relations (un graphe qui explique chaque lien), le tout utilisable hors ligne.
result: "Un prototype fonctionnel et abouti : 172 champions, 13 régions, 43 relations typées et une frise de 14 événements, en français et en anglais, avec une suite de 67 tests. Le projet est aujourd'hui en pause."
constraints:
  - "Contenu appartenant à Riot Games : une application de fan, gratuite, avec un avertissement de non-affiliation visible, sans redistribution d'assets Riot hors de l'application."
  - Aucune ressemblance voulue avec une application officielle, y compris dans le choix du nom, encore provisoire.
  - Une seule base de code pour Android, iOS et le web.
  - Deux langues à tenir en parallèle.
  - Un graphe de relations qui reste fluide sur mobile.
decisions:
  - choice: Un contenu qui respecte la propriété intellectuelle de Riot
    detail: "L'application est gratuite, l'avertissement de non-affiliation est affiché, les illustrations des champions sont servies par le réseau officiel de Riot plutôt que recopiées, et la police officielle, propriétaire, est remplacée par une police libre de droits. Le nom final évitera de laisser croire à un produit officiel."
  - choice: Trois portes d'entrée sur le même univers
    detail: Par le lieu, avec une carte de Runeterra et des fiches par région ; par le personnage, avec une liste filtrable par région, rôle ou type ; par les liens, avec un graphe où chaque relation (alliés, rivaux, famille, mentor…) est typée et expliquée. Un lecteur peut entrer par ce qui l'intrigue.
  - choice: Un graphe qui reste lisible et fluide
    detail: Les personnages se placent automatiquement selon leurs liens, le calcul se fait après l'affichage de l'écran pour ne pas le bloquer, et une version miniature accompagne chaque fiche.
  - choice: Tout embarquer pour fonctionner partout
    detail: Les textes, par langue, sont embarqués dans l'application. Pas de serveur à maintenir, pas de clé, un fonctionnement hors ligne, et une seule base pour mobile et navigateur.
    rejected: Un serveur et une API dédiés, plus lourds pour un projet de cette taille.
  - choice: Une refonte graphique ancrée dans l'univers
    detail: "Une fois le prototype fonctionnel, j'ai fait évoluer l'identité visuelle avec Claude Design : parmi les directions proposées, j'ai retenu le « grimoire arcanique », or sur nuit profonde, avec une typographie plus proche de celle de l'univers et une thématique plus ancrée dans Runeterra."
results:
  - { value: "172", label: "champions documentés" }
  - { value: "13", label: "régions de Runeterra" }
  - { value: "43", label: "relations entre personnages, typées" }
  - { value: "2", label: "langues, français et anglais" }
  - { value: "67", label: "tests automatisés" }
retro: |-
  Le prototype est fonctionnel et abouti : explorer un univers par la carte, les fiches et un graphe de liens, sur mobile comme sur le web.

  Il est pour le moment en pause : l'univers est complexe et très vaste, l'avancement demanderait beaucoup de temps et ce n'est pas une priorité actuelle. Je le reprendrai quand j'aurai plus de temps, en commençant par vérifier les droits de la carte et des emblèmes avant toute publication.
imagesLayout: desktop
images:
  - src: ../../../assets/cases/lol-lore/accueil-fr.webp
    alt: "Accueil de l'app : accès à la carte, aux régions, aux champions, aux relations et à la chronologie"
  - src: ../../../assets/cases/lol-lore/carte-fr.webp
    alt: "Carte interactive de Runeterra avec ses régions"
  - src: ../../../assets/cases/lol-lore/relations-fr.webp
    alt: "Graphe des relations entre champions, filtré sur la région Zaun : Jinx au centre, reliée à Ekko, Warwick et Vi (liens « compliqué ») et à Caitlyn (« ennemis »). Les liens sont colorés par type, avec la légende en haut."
  - src: ../../../assets/cases/lol-lore/relations-jinx-fr.webp
    alt: "Fiche de Jinx : section Relations avec le mini-graphe centré sur elle, relié à Warwick, Ekko, Vi et Caitlyn, avec la légende des types de liens."
shot: écrans de l'application — carte de Runeterra, fiche champion et graphe des relations
---
