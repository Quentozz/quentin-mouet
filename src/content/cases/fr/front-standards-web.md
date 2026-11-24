---
order: 9
title: Un front sans framework, bâti sur les standards du web
summary: "Sur une plateforme SaaS sans framework front, le choix était de tout maîtriser : peu de dépendances, des standards natifs du navigateur et un design system soigné. En binôme avec un collègue front, j'ai construit des Web Components, du temps réel en SSE et une gestion moderne des dates, puis retiré jQuery au fil de la mission."
kind: Mission pro · plateforme SaaS
category: [pro]
period: sept. 2021 — août 2024
role: Ingénieur R&D, front
team: "Un responsable technique back, un autre développeur back, un UI/UX designer et deux développeurs front, dont moi, en binôme avec mon collègue référent"
duration: "Tout au long de la mission, en continu"
stack: [JavaScript (modules ES), Web Components, Shadow DOM, SSE, Temporal, SCSS]
problem: "Une plateforme SaaS exigeante (visioconférence, analyses, rapports) qui devait rester fiable dans la durée. S'appuyer sur de nombreuses bibliothèques open source expose à des risques bien réels : de très gros projets ont déjà été pris en défaut par des paquets modifiés ou retirés. Il fallait une interface riche et cohérente sur tous les navigateurs et tous les systèmes, sans cette dépendance."
decision: "Garder la maîtrise du code à 100 % : s'appuyer sur les standards natifs du navigateur plutôt que sur un framework, avec un design system atomique soigné."
result: "Une interface riche et cohérente, construite sur des standards stables, avec très peu de dépendances et des pages validées par le validateur W3C."
constraints:
  - Une plateforme en production, qui accueillait de nouvelles fonctionnalités en parallèle.
  - Une interface identique sur tous les navigateurs et tous les systèmes, jusqu'aux détails comme la barre de défilement.
  - Une équipe front de deux personnes, donc un code simple à partager et à relire.
decisions:
  - choice: Maîtriser le code de bout en bout
    detail: "Le choix était déjà posé à mon arrivée, et je l'ai fait mien : très peu de dépendances, embarquées dans le dépôt en version figée, pour ne jamais subir une bibliothèque modifiée ou retirée. Un code plus léger, plus sûr, que l'équipe comprend entièrement."
  - choice: "Des composants natifs : Web Components et Shadow DOM"
    detail: "Là où un framework propose des composants façon React ou Vue, nous avons utilisé les éléments personnalisés du navigateur, avec le Shadow DOM pour isoler leurs styles : une vingtaine de composants (graphiques, audio, champs) bâtis sur deux classes de base communes. J'ai notamment réalisé le widget de consommation de crédits, le sélecteur d'entreprise et une barre de défilement identique sur tous les navigateurs et tous les systèmes, un sujet plus délicat qu'il n'y paraît."
  - choice: Des champs de formulaire natifs
    detail: "Les champs de saisie sont des éléments personnalisés associés aux formulaires, l'équivalent natif des champs contrôlés d'un framework : ils se valident et s'envoient comme n'importe quel champ standard."
  - choice: Le temps réel et les dates avec les standards récents
    detail: "Les notifications arrivent par Server-Sent Events, avec un abonnement par canal, plutôt que par une bibliothèque de synchronisation. Les dates passent par l'API Temporal, via un polyfill, au lieu d'une bibliothèque de dates."
  - choice: Retirer jQuery au fil de l'eau
    detail: "Plutôt qu'une réécriture massive, jQuery a été remplacé progressivement par du JavaScript natif (modules ES, Promise…) chaque fois qu'une page évoluait, jusqu'à sa suppression complète."
  - choice: Valider les standards, pas seulement les afficher
    detail: "Toutes les pages sont validées sans erreur par le validateur W3C, pour s'assurer d'un HTML conforme, avec ESLint et stylelint pour la qualité du JavaScript et du CSS."
  - choice: Garder le cap plutôt que migrer vers un framework
    detail: "Un framework a été envisagé, mais tardivement : une fois les standards en place, il n'apportait plus rien de décisif."
    rejected: "Réécrire l'interface dans un framework (React, Vue ou Angular) : long, et peu rentable alors que de nouvelles fonctionnalités s'ajoutaient en parallèle."
results:
  - { value: "20", label: "composants personnalisés réutilisables (Web Components)" }
  - { value: "0", label: "framework front, et plus de jQuery en fin de mission" }
  - { value: "100 %", label: "des pages validées sans erreur par le validateur W3C" }
retro: "Ce choix de sobriété a bien tenu : l'interface a gardé sa cohérence en évoluant, sans dépendre de l'actualité des frameworks. Travailler en binôme avec un collègue référent a aussi renforcé la qualité du design system. J'en retiens que maîtriser les standards du web rend une équipe indépendante et facilite la reprise du code."
related:
  - slug: backoffice-credits
    note: "Le back-office de facturation a été construit sur ce design system, avec ses composants et sa charte."
shot: schéma des équivalents des frameworks et des standards natifs utilisés
diagram: web-standards
---
