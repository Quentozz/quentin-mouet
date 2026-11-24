---
order: 7
title: Automatiser l'impression des préparations de commandes en entrepôt
summary: "En aidant à mettre en place le picking de l'entrepôt, j'ai vu les préparateurs perdre du temps à imprimer à la main chaque document sur la bonne imprimante. J'ai proposé d'automatiser cette étape et développé, sur mon temps libre, un outil discret qui imprime tout, dans l'ordre, dès le lancement du chariot."
kind: Mission pro · outil d'entrepôt
category: [pro]
period: juil. 2017 — nov. 2020
role: Développeur full-stack, puis chef de projet
team: "Solo, en complément du système de picking mis en place avec le développeur externe"
duration: "Environ une semaine de développement sur mon temps libre"
stack: [Electron, Node.js, MySQL, PDFtoPrinter, Windows]
problem: "Dans l'entrepôt d'une marque e-commerce de la société, plusieurs centaines de commandes partaient chaque jour (au moins deux préparateurs en permanence, trois en période de rush). Chacun imprimait lui-même tous les documents depuis l'interface, en choisissant à chaque fois la bonne imprimante : thermique pour les étiquettes d'expédition, papier pour les bons d'envoi et les factures. Un geste répété à chaque commande, source de lenteur et d'erreurs."
decision: "Un petit programme résident, installé sur chaque poste, qui surveille une table de documents en attente, télécharge les PDF et les envoie à la bonne imprimante selon des règles par type de document."
result: "L'impression ne demande plus aucun geste : le préparateur lance le scénario, récupère ses documents dans l'ordre et prépare ses cartons. Gain de temps important, plus aucune erreur humaine d'impression, et des retours très positifs des préparateurs. L'outil était toujours en place et fonctionnel à mon départ."
constraints:
  - "Plusieurs imprimantes par poste (thermiques pour les étiquettes, papier pour le reste), avec une imprimante cible différente selon le type de document."
  - "Un outil qui tourne en continu en arrière-plan, utilisable par des préparateurs sans connaissances techniques."
  - "Un poste qui peut perdre la connexion : l'outil doit réessayer seul et signaler les erreurs répétées."
  - "Des PDF produits par un autre système, à récupérer par adresse."
  - "Un déploiement en production, poste par poste, sans gêner les préparateurs : j'installais aux heures où personne ne travaillait."
decisions:
  - choice: Partir du geste répété des préparateurs
    detail: "En voyant les problèmes d'impression pendant la mise en place du picking, j'ai proposé d'automatiser cette étape plutôt que de la laisser à la charge des préparateurs. Le scénario PrestaShop prend les 6 prochaines commandes du chariot et génère tous les documents associés (bons d'envoi, bordereaux, factures…) : l'outil les imprime sans intervention."
  - choice: Une application Electron discrète plutôt qu'un script lancé à la main
    detail: "Aucune fenêtre visible : une icône dans la zone de notification, un menu « Relancer le programme » et des infobulles d'alerte. Le tout est packagé en exécutable Windows, prêt à installer sur chaque poste."
  - choice: Une file d'attente en base de données, vérifiée à intervalle réglable
    detail: "Chaque document porte un drapeau « téléchargé ». L'outil récupère les lignes non traitées, télécharge le PDF, passe le drapeau à 1 puis imprime. Un verrou empêche deux cycles de s'exécuter en même temps, ce qui évite les doublons."
  - choice: Des règles d'impression dans un fichier de configuration
    detail: "Le nom du fichier, testé par expression régulière, détermine l'imprimante cible. Les règles se modifient sans recompiler, et la liste des imprimantes du poste est écrite dans la configuration au démarrage."
  - choice: Une gestion d'erreur visible pour les utilisateurs
    detail: "Chaque étape est journalisée. En cas d'échec, l'outil réessaie au cycle suivant ; après trois erreurs consécutives, une alerte invite à contacter un administrateur."
  - choice: Prévenir les blocages de la file d'impression Windows
    detail: "Avec plusieurs centaines d'impressions par jour, la file d'impression Windows pouvait se bloquer et stopper les impressions. J'ai ajouté un script de purge (arrêt du service d'impression, suppression des travaux bloqués, redémarrage), lancé périodiquement sur chaque poste. Je l'ai ajusté au fil des tests et des appels des préparateurs en cas d'erreur."
results:
  - { value: "Plusieurs centaines", label: "de commandes par jour dans l'entrepôt" }
  - { value: "6", label: "commandes par chariot, leurs documents imprimés d'un coup" }
  - { value: "0", label: "erreur humaine d'impression après la mise en place" }
retro: "Un outil simple, installé par mes soins sur tous les postes de préparation, qui a rendu le travail quotidien plus fluide et fiabilisé la chaîne. Pistes d'évolution que j'aurais explorées avec plus de temps : un déclenchement à l'événement plutôt qu'une vérification régulière, des tests automatisés, et une configuration entièrement externalisée (accès à la base compris) pour faciliter les déploiements."
shot: schéma du flux d'impression, du scénario PrestaShop aux imprimantes de chaque poste
diagram: printing-flow
---
