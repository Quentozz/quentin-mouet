---
order: 2
title: "Travailler avec l'IA sans perdre la main"
summary: "Comment j'utilise Claude Code au quotidien, de la maquette au bilan, avec des **garde-fous** pour **garder la maîtrise** du code livré. Une méthode qui évolue au fil de mes constats."
kind: Pratique de travail
category: [pro, perso]
period: "En continu"
role: Ingénieur produit, utilisateur quotidien de Claude Code
team: Seul, assisté par l'IA
duration: En continu
stack: [Claude Code, Claude Design, CLAUDE.md, graphify, Git]
problem: "Utilisée sans cadre, l'IA produit vite du code qu'on ne maîtrise plus : mal intégré, peu vérifié, difficile à relire."
decision: "Un cycle fixe (maquette, plan relu, phases, tests, bilan), des règles écrites et imposées, des outils pour économiser les tokens et l'IA tenue à distance de git."
result: "L'IA accélère l'exécution pendant que **je garde les décisions**, la relecture et l'historique git. Chaque projet capitalise : l'IA consigne ses erreurs pour mieux s'y repérer à la session suivante."
constraintsLabel: Ce que j'évite absolument
constraints:
  - "Coder à partir d'une idée vague."
  - "Tout faire générer d'un bloc."
  - "Ne tester qu'à la fin."
  - "Démarrer un projet sans CLAUDE.md dédié."
  - "Faire confiance à l'IA sur un sujet que je ne maîtrise pas : je vérifie dans plusieurs sessions, en remettant ses réponses en question, et je cherche aussi de mon côté, sans IA."
  - "Laisser l'IA pousser du code."
  - "Lui laisser de la place à l'interprétation : je cadre précisément (sécurité, existant, alternatives)."
  - "Lui envoyer des secrets, des données personnelles ou du code client confidentiel."
decisions:
  - choice: "Partir d'une maquette ou d'un POC"
    detail: "Je décris le projet et l'idée graphique avec Claude Design pour obtenir une maquette, ou un POC si je veux d'abord tester la faisabilité."
  - choice: "Planifier, relire, puis implémenter par phases"
    detail: "En mode plan, je relis et corrige le plan. J'implémente ensuite phase par phase, avec des commits atomiques (voir mon flux de travail en équipe) pour un historique lisible."
  - choice: "Tester à chaque phase, puis faire un bilan"
    detail: "Les tests concernés tournent à chaque phase. À la fin, je vérifie tout ce qui a été ajouté et je demande à l'IA ce qui reste à faire et si tout respecte plans et documentation."
  - choice: "Relire avec un regard neuf"
    detail: "Avant chaque commit, relecture avec des instructions distinctes dans un **contexte neuf** : l'IA est moins critique envers son propre travail dans la même conversation."
  - choice: "Cadrer l'IA avec des CLAUDE.md qui apprennent"
    detail: "Un CLAUDE.md global fixe mes règles (formatage, lint, git), chaque projet a le sien. L'IA y note les erreurs rencontrées pour s'améliorer d'une session à l'autre."
  - choice: "Imposer les règles, pas seulement les écrire"
    detail: "Une règle écrite repose sur l'obéissance de l'IA. Les règles critiques, comme l'interdiction de pousser du code, sont imposées par **une permission et un hook**."
  - choice: "Fixer ce qui ne part jamais vers l'IA"
    detail: "Secrets, données personnelles et code client confidentiel ne lui sont pas envoyés ; je travaille sur des **données fictives** et l'accès aux fichiers sensibles est bloqué."
  - choice: "Outiller, et orchestrer plusieurs agents"
    detail: "rtk réduit les tokens (unités de texte facturées et limitées) consommés par les commandes ; les skills sont des consignes réutilisables selon les projets ; graphify cartographie un gros projet pour améliorer la recherche. Si nécessaire, un agent orchestre des sous-agents."
related:
  - slug: team-workflow
    note: "Le flux d'équipe dans lequel s'inscrivent ces pratiques : commits atomiques, revue par un pair, règles outillées."
retro: "Cette pratique n'est pas figée : elle évolue au quotidien, au fil de mes constats."
shot: schéma du cycle de travail avec l'IA — de la maquette au bilan
diagram: ia-workflow
---
