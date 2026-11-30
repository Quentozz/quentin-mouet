---
order: 10
title: Mon flux de travail en équipe, des tickets à la production
summary: "Un flux simple que je pose ou adopte dans chaque équipe : tickets fermés seulement une fois validés en production, branches courtes, **commits atomiques**, **revue par un pair**. Objectif : un historique lisible, un code toujours livrable, un savoir partagé."
kind: Pratique de travail
category: [pro, perso]
period: 2017–2026
role: Développeur full-stack, ingénieur R&D, ingénieur produit
team: "Posé avec une première équipe, puis enrichi au fil de mes missions et adapté aux standards de chaque équipe"
duration: "Une pratique constante, affinée de mission en mission"
stack: [Git, GitHub, GitLab, Jira, CI/CD, Conventional Commits]
problem: "Sans règles communes, les commits deviennent fourre-tout, les branches s'éternisent, les relectures sont pénibles et du code incomplet peut bloquer les autres. Le ticket ne dit plus où en est le travail."
decision: "Des états de ticket précis, une branche par ticket, des commits atomiques conservés tels quels, une PR relue par un pair, et des règles appliquées par les outils plutôt que par la bonne volonté."
result: "Un flux lisible que j'applique dans toutes mes équipes, avec plus ou moins de règles selon l'organisation. Chaque changement est petit, relu, **traçable jusqu'à son ticket** et facile à isoler en cas de problème."
constraints:
  - "Assez simple pour être compris à la lecture, des juniors aux seniors."
  - "Les standards déjà en place dans chaque entreprise : je m'y adapte et j'y apporte mes pratiques."
  - "La branche partagée et la production restent toujours fonctionnelles."
decisions:
  - choice: "Des tickets qui ne se ferment qu'une fois validés en production"
    detail: "Un ticket est « en cours » pendant la recherche, l'analyse et le développement, puis « en review », « en recette », et « résolu » une fois testé et validé en production. S'il est bloqué, il passe en « bloqué » ou « invalide » avec la cause et l'état de la recherche, pour que n'importe qui puisse reprendre."
  - choice: "Une branche par ticket, courte, depuis la branche partagée"
    detail: "Une branche de développement partagée sert de point central ; la branche principale reste la production, chaque release porte un tag. Ma branche porte l'identifiant du ticket (feat/PROJ-123-description) et je la resynchronise par rebase. Une branche qui dure trop est le signe que le ticket doit être redécoupé."
  - choice: "Des commits atomiques, nommés avec un standard"
    detail: "Chaque commit est fonctionnel, non bloquant et court, et ne fait qu'une chose. Son titre dit ce qu'il fait, jamais un « fix » générique, avec un préfixe Conventional Commits (feat, fix, refactor…) qui permet aussi de générer le changelog. L'identifiant du ticket figure dans la PR et les commits."
  - choice: "Conserver l'historique : rebase, puis fusion sans squash"
    detail: "Je rebase puis je fusionne en gardant chaque commit : **l'historique reste une ligne droite** qui raconte le cheminement. Chaque commit passe les contrôles, donc un git bisect retrouve vite le commit fautif. Une fois fusionnée, la branche est supprimée."
    rejected: "Le squash merge : historique plus court, mais git bisect moins précis et cheminement perdu. Je m'y plie quand c'est la règle de l'équipe."
  - choice: "Une review par un pair, après une première passe de l'IA"
    detail: "Les PR sont petites, décrites (contexte, comment tester) et d'abord relues par l'IA pour écarter l'évident. Un pair valide ensuite : la review sert aussi à **partager le savoir** et à confronter les approches. Des commits simples la rendent rapide."
  - choice: "Des règles appliquées par les outils, pas seulement écrites"
    detail: "Le minimum : **CI obligatoire** (tests, lint, compilation, format), branches protégées sans push direct ni force push, au moins une approbation, responsables par zone de code, hooks de commit. À adapter à chaque entreprise."
related:
  - slug: cicd-refonte
    note: "La refonte d'une chaîne CI/CD, qui automatise les contrôles sur lesquels ce flux s'appuie."
  - slug: ia-workflow
    note: "Comment j'intègre l'IA dans ce flux : première relecture, commits atomiques et règles imposées."
retro: "Ce flux n'est pas un dogme : je l'applique avec plus ou moins de règles selon l'organisation. Posé avec une première équipe, il s'est enrichi au fil de mes missions. Un **historique propre** et des **PR petites** font gagner du temps à toute l'équipe, bien plus qu'elles n'en coûtent à l'auteur."
shot: schéma du trajet d'un ticket, de la branche à la production
diagram: git-workflow
---
