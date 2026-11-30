---
order: 14
title: "SIX/CORDES : valider l'ambiance d'un jeu avant de le construire"
hook: "Un idle game de légendes de la guitare : un POC pour valider d'abord la faisabilité et le rendu."
summary: "**Preuve de concept** d'un jeu idle sur le monde de la guitare rock et metal. Deux écrans, la scène et le duel contre un boss, reproduisent une maquette Claude Design pour vérifier que le rendu est fidèle et fluide sur mobile. Projet en pause. Nom provisoire."
kind: Exploration · POC, en pause
category: [perso]
period: "Septembre 2026"
role: Conception du concept, design et développement du POC
team: Seul, assisté par l'IA pour le développement
duration: "~4 h de prototypage, en une soirée"
stack: [React Native, Expo, TypeScript, Skia, Reanimated, Claude Design]
problem: "Un jeu idle vit de son ambiance. Avant de construire l'économie, les objets et la progression, il fallait savoir si l'univers imaginé, un rock plein de caractère, pouvait être rendu fidèlement et de façon **fluide sur un téléphone**."
decision: Réduire le projet à l'essentiel de ce qu'il faut valider. Deux écrans représentatifs, reproduits à partir de la maquette, avec des animations vectorielles et deux thèmes interchangeables, plutôt qu'un jeu complet.
result: "Les deux écrans tournent sur un émulateur Android Studio : un tick passif, un combo à chaque tape sur les six cordes, un duel animé contre un boss et deux thèmes échangeables à chaud. **Le rendu est validé**, le projet attend sa direction artistique."
constraints:
  - Rester fidèle à la maquette, jusqu'aux couleurs, aux typographies et aux animations.
  - "Pas d'illustrations dédiées pour l'instant : personnages et décors sont dessinés en code."
  - Des personnages inspirés des légendes de la guitare, sans ressembler à de vrais musiciens.
  - Un périmètre volontairement réduit à deux écrans sur cinq.
decisions:
  - choice: Un POC pour valider l'ambiance, pas la mécanique
    detail: Le brief demandait un premier test des technologies pour valider ou non le visuel et sa faisabilité. J'ai donc isolé deux écrans qui **concentrent le risque**, la boucle de jeu et le combat, et laissé le reste de côté. L'économie du jeu n'est donc pas développée à ce stade, car sur ce type de projet la faisabilité et le rendu passent en premier.
  - choice: La maquette comme référence unique
    detail: Couleurs, animations et formules de la boucle sont reprises directement de la maquette Claude Design. Un thème ne change que les surfaces, les accents et le traitement typographique, jamais la grille ni les couleurs de rareté.
  - choice: Des animations vectorielles et fluides
    detail: "Halo, chiffres flottants, personnage qui bat la mesure : tout est dessiné et animé en vectoriel, sans image, et tourne sans solliciter l'interface. Le rendu reste net et léger."
  - choice: Des légendes inspirées, pas des portraits
    detail: Les boss sont des archétypes (un virtuose du tapping, un guitariste psychédélique) avec des noms de fantaisie. Ils évoquent un style sans reproduire une personne ni un instrument réel.
    rejected: Utiliser les noms de vrais guitaristes, comme le brief les citait au départ. Ces noms ne peuvent pas être utilisés pour des raisons de droits, d'où des personnages inspirés de ces légendes sans leur ressembler. Ces noms ne peuvent pas être utilisés pour des raisons de droits, d'où des personnages inspirés de ces légendes sans leur ressembler.
  - choice: Mettre en pause en connaissance de cause
    detail: Le POC a répondu à sa question technique. La suite dépend d'une direction artistique et d'illustrations dédiées, que je préfère trouver avant d'investir davantage dans le jeu.
results:
  - { value: "2", label: "écrans jouables sur 5 prévus" }
  - { value: "2", label: "thèmes échangeables à chaud" }
retro: |-
  Le POC a **rempli son rôle** : la pile technique tient le rendu de la maquette, avec des animations fluides. Un jeu centré sur des légendes de la guitare dépend avant tout de ses illustrations, d'où la pause en attendant une direction artistique.

  À la reprise : sauvegarde, progression hors ligne, équipement et raretés, vrai combat.
images:
  - src: ../../../assets/cases/six-cordes/duel-cave-a-riffs.webp
    alt: "Écran Duel, thème Cave à Riffs : boss, jauges d'audience, riff à suivre"
  - src: ../../../assets/cases/six-cordes/duel-feu-liquide.webp
    alt: "Écran Duel, thème Feu Liquide : même écran avec une autre identité visuelle"
  - src: ../../../assets/cases/six-cordes/scene-cave-a-riffs.webp
    alt: "Écran Scène, thème Cave à Riffs : notes par seconde, combo et cordes à gratter"
shot: la maquette Claude Design et le POC sur Android — scène et duel, thèmes Cave à Riffs et Feu Liquide
---
