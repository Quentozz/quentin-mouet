---
order: 6
title: "Travailler avec l'IA sans perdre la main"
summary: "Comment j'utilise Claude Code au quotidien, de la maquette au bilan final, avec des garde-fous pour garder la maîtrise du code livré. Une méthode qui évolue au fil de mes constats."
kind: Pratique de travail
category: [pro, perso]
period: "En continu"
role: Ingénieur produit, utilisateur quotidien de Claude Code
team: Solo (pro et projets personnels)
duration: En continu
stack: [Claude Code, Claude Design, CLAUDE.md, graphify, Git]
problem: "Utilisée sans cadre, l'IA produit vite du code qu'on ne maîtrise plus : mal intégré à l'existant, peu vérifié, difficile à relire."
decision: Un cycle fixe maquette, plan relu, implémentation par phases, tests, bilan, avec des règles écrites, des outils pour économiser les tokens et l'IA tenue à distance de git.
result: "Un flux de travail où l'IA accélère l'exécution pendant que je garde les décisions, la relecture et l'historique git. Chaque projet capitalise : l'IA consigne les erreurs rencontrées pour mieux s'y repérer à la session suivante."
constraintsLabel: Ce que j'évite absolument
constraints:
  - Coder à partir d'une idée vague.
  - Tout faire générer d'un bloc.
  - Ne tester qu'à la fin.
  - Démarrer un projet sans CLAUDE.md dédié.
  - "Faire confiance à l'IA sur un sujet que je ne maîtrise pas. Pour un défi technique, je vérifie plusieurs fois, dans des sessions différentes, en remettant en question ses réponses et en lui demandant d'approfondir pour les éprouver. Pour un point que je ne connais pas, je fais aussi des recherches de mon côté, sans IA, pour en vérifier la véracité."
  - Laisser l'IA pousser du code (aucun push par l'IA).
  - "Lui laisser de la place à l'interprétation : je cadre le plus possible ce que je demande, avec un descriptif précis qui tient compte de la sécurité, de l'intégration à l'existant et des alternatives."
  - "Lui envoyer des secrets, des données personnelles ou du code client confidentiel."
decisions:
  - choice: Partir d'une maquette ou d'un POC
    detail: Je décris en détail le projet et l'idée graphique avec Claude Design, pour obtenir une maquette, ou un POC si je veux d'abord tester la faisabilité avant un développement plus profond.
  - choice: Planifier, relire, puis implémenter par phases
    detail: En mode plan, je décris le projet dans le détail, je relis le plan proposé et je le modifie au besoin. J'implémente ensuite phase par phase, en vérifiant chaque étape et en faisant des commits atomiques (fonctionnels, non bloquants, courts) pour un historique lisible et des PR faciles à relire.
  - choice: Tester à chaque phase, puis faire un bilan
    detail: Les tests concernés tournent à chaque phase. À la fin, je lance une phase de vérification de tout ce qui a été ajouté, puis je demande à l'IA un retour sur ce qui a été fait, ce qui reste à faire et si tout respecte les plans et la documentation du projet.
  - choice: Relire avec un regard neuf
    detail: Avant chaque commit, je lance une passe de relecture avec des instructions distinctes, dans un contexte neuf. L'IA est moins critique quand elle relit son propre travail dans la même conversation.
  - choice: Cadrer l'IA avec des CLAUDE.md qui apprennent
    detail: Un CLAUDE.md global fixe mes règles (formatage, lint, git) et chaque projet a le sien avec le savoir qui lui est propre. Je fais aussi noter à l'IA les erreurs qu'elle rencontre dans le projet, pour qu'elle s'améliore d'une session à l'autre.
  - choice: Imposer les règles, pas seulement les écrire
    detail: Une règle écrite dans un CLAUDE.md repose sur l'obéissance de l'IA. Pour les règles critiques, comme l'interdiction de pousser du code, je les fais appliquer par une permission et un hook dans la configuration globale.
  - choice: Fixer ce qui ne part jamais vers l'IA
    detail: Secrets, données personnelles et code client confidentiel ne lui sont pas envoyés. Je travaille sur des données fictives quand il faut illustrer, et l'accès aux fichiers sensibles est bloqué par la configuration.
  - choice: Outiller, et orchestrer plusieurs agents
    detail: J'utilise rtk pour réduire les tokens consommés par les commandes, des skills selon les projets, et graphify pour cartographier un gros projet et améliorer la recherche. Quand c'est pertinent et nécessaire, je lance des sous-agents, en gardant un agent qui orchestre les autres.
retro: |-
  Cette pratique n'est pas exhaustive et n'est pas figée : elle évolue au quotidien, au fil de mes constats.

  Je donne toujours à l'IA un descriptif clair en tenant compte de la sécurité, de l'intégration dans l'existant, des améliorations possibles et des alternatives.
shot: schéma du cycle de travail avec l'IA — de la maquette au bilan
diagram: ia-workflow
---
