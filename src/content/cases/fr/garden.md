---
order: 4
title: "Jardin : ne plus tuer ses plantes"
hook: "Une photo, et l'app sait quand arroser, même quand il fait chaud sur le balcon."
summary: "Application mobile de rappels d'arrosage, née d'un problème personnel : je ne sais pas toujours entretenir mes plantes. Elle reconnaît l'espèce sur une photo, puis ajuste les rappels à la pièce, à la saison et à la météo."
kind: Projet personnel · version de test
category: [perso]
period: "Mai – oct. 2026"
role: Conception produit, design et développement de bout en bout
team: Solo, avec l'IA comme équipe de développement
duration: "~30 h de développement, sur 19 jours"
stack: [Flutter, Dart, Riverpod, Supabase, PostgreSQL, Deno / TypeScript, Firebase Cloud Messaging, Open-Meteo, PlantNet, Codemagic, GitHub Actions]
problemLabel: need
problem: Chaque espèce a ses besoins en eau, et ils changent avec la saison, la pièce et la météo. J'oublie, ou je ne connais pas la variété (plantes grasses, boutures). Un rappel à date fixe finit par noyer la plante ou la laisser sécher.
decision: Ne rien demander à l'utilisateur qu'il ne sache déjà. Une photo identifie la plante, une fréquence d'arrosage par défaut s'applique, puis les dates sont recalculées chaque nuit selon l'endroit où elle se trouve et le temps qu'il fait.
result: "Une version de test sur iPhone (TestFlight) : identification par photo, jardins et pièces, rappels recalculés selon la météo, notifications push. Un petit cercle familial teste et éprouve l'application en attendant sa publication."
constraints:
  - Un projet mené sur mon temps libre, aussi pour approfondir Flutter et Supabase.
  - Des plantes dont la variété et les conditions de culture sont souvent inconnues.
  - Des besoins différents entre plantes d'intérieur et d'extérieur.
  - Des services d'identification et de météo gratuits ou à quota limité, à utiliser avec soin.
decisions:
  - choice: Concevoir par les maquettes, écran après écran
    detail: Chaque écran est dessiné et validé dans Claude Design avant le code, avec une spécification et des scénarios de test à la clé. Le développement avance ensuite par lots, avec l'IA, que je relis et valide.
  - choice: Partir de la photo, pas d'une saisie
    detail: L'utilisateur n'a pas à deviner l'espèce de sa plante. Il prend une photo et l'app lui propose des correspondances. Il choisit la bonne, ou la corrige si aucune ne convient. Une fois reconnue, la plante reçoit une fréquence d'arrosage par défaut, elle aussi modifiable. Un premier service gratuit répond d'abord, un second prend le relais quand la confiance est trop faible, et les confirmations des utilisateurs affinent ensuite les suggestions.
    rejected: Saisir soi-même l'espèce et la fréquence, ce qui suppose de déjà connaître sa plante.
  - choice: Des rappels qui suivent le contexte
    detail: Chaque nuit, le serveur recalcule la prochaine date d'arrosage selon la saison, la pluie, la chaleur et l'évaporation, à l'endroit exact de la plante. Un jour de canicule, le rappel du balcon est avancé et l'app l'explique. Les plantes d'intérieur ne réagissent qu'aux fortes chaleurs.
    rejected: Une fréquence fixe identique pour toutes les plantes.
  - choice: Organiser les plantes comme on les vit
    detail: Plusieurs jardins, chacun découpé en pièces, intérieures ou extérieures, avec une vue en perspective de la pièce qui montre la réserve d'eau de chaque plante. L'organisation de la maison devient l'organisation de l'app.
  - choice: Une app fluide sans réseau, et des clés d'API à l'abri
    detail: "Les données vivent d'abord sur le téléphone et se synchronisent ensuite, de sorte que l'app reste utilisable au fond du jardin ou sur un balcon sans bon signal. L'identification et la météo ne sont appelées que depuis le serveur, jamais depuis l'app : les clés d'API ne sont pas embarquées dans l'application (où elles pourraient être extraites) et les quotas gratuits sont maîtrisés au même endroit."
    rejected: Appeler directement les services depuis l'application, avec des clés embarquées.
results:
  - { value: "~17", label: "écrans, du compte à l'historique d'arrosage" }
  - { value: "205", label: "tests automatisés (app et serveur)" }
  - { value: "~30 h", label: "de développement réel sur 5 mois" }
retro: |-
  Le projet a avancé par vagues : une première version en mai, une refonte du design en été, puis un gros sprint fin août pour poser les jardins, les pièces et les rappels météo.

  La suite : envoyer les rappels au meilleur moment de la journée, ouvrir une version web, publier sur les stores, et peut-être ouvrir le code en open source une fois la version de test bien éprouvée.
images:
  - src: ../../../assets/cases/garden/reel-accueil.webp
    alt: "Écran d'accueil de l'application Jardin : plantes à arroser aujourd'hui et bandeau météo adapté aux rappels"
  - src: ../../../assets/cases/garden/reel-piece.webp
    alt: "Vue d'une pièce en isométrique avec ses plantes et l'état de leur réserve d'eau, suivie de la liste des plantes"
  - src: ../../../assets/cases/garden/reel-plante.webp
    alt: "Fiche d'une plante : prochain arrosage, bouton « Arroser maintenant », espèce, fréquence et besoins en lumière"
shot: "captures de l'application — accueil, vue d'une pièce et fiche plante (données fictives)"
---
