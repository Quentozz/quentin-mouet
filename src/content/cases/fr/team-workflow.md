---
order: 10
title: Mon flux de travail en équipe, des tickets à la production
summary: "Un flux simple que je pose ou adopte dans chaque équipe : des tickets qui ne se ferment qu'une fois validés en production, des branches courtes, des commits atomiques et une revue par un pair. Il vise un historique lisible, un code toujours livrable et un savoir partagé."
kind: Pratique de travail
category: [pro, perso]
period: 2017 — 2026
role: Développeur full-stack, ingénieur R&D, ingénieur produit
team: "Posé avec une première équipe, puis enrichi au fil de mes missions et adapté aux standards de chaque équipe"
duration: "Une pratique constante, affinée de mission en mission"
stack: [Git, GitHub, GitLab, Jira, CI/CD, Conventional Commits]
problem: "Quand plusieurs développeurs travaillent sur les mêmes dépôts sans règles communes, les commits deviennent fourre-tout, les branches vivent trop longtemps, les relectures sont pénibles et du code incomplet peut bloquer les autres. Le ticket, lui, ne dit plus vraiment où en est le travail."
decision: "Un flux court et outillé : des états de ticket précis, une branche par ticket, des commits atomiques conservés tels quels, une pull request relue par un pair, et des règles appliquées par les outils plutôt que par la bonne volonté."
result: "Un flux lisible que j'applique dans toutes mes équipes, avec plus ou moins de règles selon l'organisation. Chaque changement est petit, relu, traçable jusqu'à son ticket et facile à isoler en cas de problème."
constraints:
  - "Un flux assez simple pour être compris à la lecture et appliqué par toute l'équipe, des juniors aux seniors."
  - "Les standards déjà en place dans chaque entreprise : je m'y adapte et j'y apporte mes pratiques plutôt que de tout réécrire."
  - "La branche partagée et la production doivent toujours rester fonctionnelles."
decisions:
  - choice: "Des tickets qui ne se ferment qu'une fois validés en production"
    detail: "Un ticket est « en cours » tant qu'il y a de la recherche, de l'analyse ou du développement, puis « en review », « en recette » et enfin « résolu » une fois poussé en production, testé et validé côté prod. S'il est commencé puis bloqué (dépendance, bug inexpliqué), il passe en « bloqué » ou « invalide » avec la cause et l'état d'avancement de la recherche, pour que n'importe qui puisse reprendre."
  - choice: "Une branche par ticket, courte, depuis la branche partagée"
    detail: "Une branche de développement partagée sert de point central, par exemple pour une version de staging ; la branche principale reste la production, et chaque release porte un tag de version. Ma branche porte l'identifiant du ticket (feat/PROJ-123-courte-description) et je la resynchronise souvent par rebase. Si une branche dure trop longtemps, c'est le signe que le ticket doit être redécoupé."
  - choice: "Des commits atomiques, nommés avec un standard"
    detail: "Chaque commit est fonctionnel, court et fait une seule chose, pour être relu et compris facilement. Son titre décrit ce qu'il fait, jamais un « fix » ou un « update » générique, avec un préfixe de type (Conventional Commits : feat, fix, refactor, docs…) qui permet aussi de générer le changelog. L'identifiant du ticket figure dans le titre de la PR et dans les commits, pour retrouver le contexte."
  - choice: "Conserver l'historique : rebase, puis fusion sans squash"
    detail: "Je rebase la branche sur la branche cible puis je fusionne en gardant chaque commit : l'historique reste une ligne droite, qui raconte le cheminement. Chaque commit passe les contrôles (lint, format, compilation), donc un git bisect fonctionne et retrouve le commit fautif en quelques étapes. Une fois fusionnée, la branche est supprimée, en ligne comme en local."
    rejected: "Le squash merge, qui écrase la branche en un seul commit : l'historique est plus court, mais le git bisect devient bien moins précis et le cheminement disparaît. Je m'y plie quand c'est la règle de l'équipe, sans le préférer."
  - choice: "Une review par un pair, après une première passe de l'IA"
    detail: "Les PR sont petites, décrites (contexte, comment tester) et d'abord relues par l'IA pour écarter les problèmes évidents. Un pair valide ensuite, car la review sert aussi à partager le savoir, contrôler le résultat et confronter les approches : plusieurs façons de faire sont possibles, et en discuter fait progresser tout le monde. Des commits simples rendent cette relecture rapide."
  - choice: "Des règles appliquées par les outils, pas seulement écrites"
    detail: "Le minimum : une CI obligatoire (tests, lint, compilation, format), des branches protégées (pas de push direct, pas de force push), au moins une approbation, des responsables par zone du code et des hooks sur les commits. À adapter à chaque entreprise, mais c'est ce qui rend les bonnes pratiques réelles. En cas de retour arrière, la décision dépend de la situation : un revert si rien n'a été poussé derrière, sinon repartir du dernier tag et rejouer les PR utiles."
related:
  - slug: cicd-refonte
    note: "La refonte d'une chaîne CI/CD, qui automatise les contrôles sur lesquels ce flux s'appuie."
  - slug: ia-workflow
    note: "Comment j'intègre l'IA dans ce flux : première relecture, commits atomiques et règles imposées."
retro: "Ce flux n'est pas un dogme : je l'applique avec plus ou moins de règles selon l'organisation, et je m'adapte aux standards déjà en place. Posé avec une première équipe, il s'est enrichi au fil de mes missions, notamment avec le standard de commits et l'outillage des branches protégées. Ce que j'en retiens : un historique propre et des PR petites font gagner du temps à toute l'équipe, bien plus qu'elles n'en coûtent à l'auteur."
shot: schéma du trajet d'un ticket, de la branche à la production
diagram: git-workflow
---
