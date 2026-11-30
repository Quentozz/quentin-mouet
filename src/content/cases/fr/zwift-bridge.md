---
order: 13
title: "ZwiftBridge : faire fonctionner mes commandes de vélo sur MyWhoosh"
hook: "Mon matériel ne marchait pas avec mon application : j'ai construit le pont moi-même."
summary: "Application Windows qui relie des commandes **Zwift Click v2** à un home-trainer connecté pour changer de vitesse virtuellement, en **alternative gratuite** aux solutions payantes. Code open source une fois terminé. Nom provisoire."
kind: Exploration · prototype
category: [perso]
period: "Avril 2026"
role: Cadrage, conception et développement
team: Seul, assisté par l'IA pour le développement
duration: "~4 h, du cadrage au premier build"
stack: [Flutter, Dart, Windows, Bluetooth Low Energy, FTMS, Riverpod, TCP]
problem: "Sur mon vélo, avec le home-trainer, j'ai des commandes Zwift Click v2 et une cassette Zwift Cog. MyWhoosh, l'application que j'utilise, **ne les reconnaît pas**. Les solutions qui existent sont payantes."
decision: Plutôt que d'acheter, construire un pont gratuit. L'application se connecte elle-même aux commandes et au home-trainer en Bluetooth, et gère les vitesses virtuelles, en s'appuyant sur les protocoles documentés par la communauté.
result: "Un prototype Windows : la lecture des boutons, le pilotage du home-trainer et le moteur de 24 vitesses compilent, et la liaison avec MyWhoosh est en cours de validation."
constraints:
  - "Des protocoles propriétaires (Zwift, MyWhoosh) : je ne m'appuie que sur ce que la communauté a documenté, avec les **sources créditées**, et je n'en contourne aucune protection."
  - Un matériel précis à faire fonctionner ensemble (commandes, cassette, home-trainer).
  - Le PC, le home-trainer et MyWhoosh doivent se retrouver sur le même réseau.
  - Un projet gratuit, qui sera open source (licence MIT) une fois terminé.
decisions:
  - choice: Cadrer avec l'IA avant de coder
    detail: Une note d'intention, une recherche approfondie des solutions existantes, un plan en cinq phases, puis le code. Le prototype est né en une session parce que **le cadrage a précédé l'écriture**.
  - choice: Construire plutôt qu'acheter
    detail: Des solutions payantes existent. J'ai préféré comprendre le problème et proposer une version gratuite, qui sera ouverte, utile à d'autres cyclistes ayant le même matériel.
  - choice: S'appuyer sur le travail de la communauté, et le dire
    detail: Les protocoles des commandes et du changement de vitesse virtuel ont été rétro-ingéniés et documentés par des projets ouverts (OpenBikeControl, zwiftplay, qdomyos-zwift). J'ai étudié ces travaux et implémenté le protocole à mon tour, **en citant mes sources** dans le dépôt.
  - choice: Faire de l'application le chef d'orchestre
    detail: Elle se connecte aux commandes et au home-trainer en Bluetooth, garde en mémoire la vitesse virtuelle (de 1 à 24) et ajuste la résistance du home-trainer, et reste ouverte à une liaison réseau avec MyWhoosh. Trois liaisons, un seul point de contrôle.
results:
  - { value: "24", label: "vitesses virtuelles" }
  - { value: "3", label: "liaisons : commandes, home-trainer, MyWhoosh (la 3e en cours de validation)" }
retro: |-
  Le prototype pose le cadre : l'application sait lire les commandes, piloter le home-trainer et gérer les vitesses. Le projet est actuellement en pause et reprendra prochainement.

  Il reste à faire : valider la liaison avec MyWhoosh, des essais complets avec le matériel, des réglages pour que les vitesses se ressentent aussi sur le plat, puis un installeur. Le code sera ouvert en open source une fois terminé et correctement testé.
shot: schéma — commandes Zwift Click, ZwiftBridge, home-trainer et MyWhoosh
diagram: zwift-bridge
---
