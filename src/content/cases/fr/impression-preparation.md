---
order: 4
title: Automatiser l'impression des préparations de commandes en entrepôt
summary: "En aidant à mettre en place le picking de l'entrepôt, j'ai vu les préparateurs perdre du temps à imprimer à la main chaque document sur la bonne imprimante. J'ai proposé d'automatiser cette étape et développé, sur mon temps libre, un outil discret qui imprime tout, dans l'ordre, dès le lancement du chariot."
hook: "Un clic sur le chariot, et tous les documents sortent sur la bonne imprimante."
kind: Mission pro · outil d'entrepôt
category: [pro]
period: juil. 2017 — nov. 2020
role: Développeur full-stack, puis chef de projet
team: "Solo, en complément du système de picking mis en place avec le développeur externe"
duration: "Environ une semaine de développement sur mon temps libre"
stack: [Electron, Node.js, MySQL, PDFtoPrinter, Windows]
problem: "Dans l'entrepôt d'une marque e-commerce de la société, **plusieurs centaines de commandes par jour** étaient préparées par chariots de 6. Le préparateur imprimait lui-même chaque document en choisissant la bonne imprimante (thermique pour les étiquettes, papier pour les bons et factures) : un geste répété, source de lenteur et d'erreurs."
decision: "Un petit programme résident, installé sur chaque poste, qui surveille une table de documents en attente, télécharge les PDF et les envoie à la bonne imprimante selon des règles par type de document."
result: "L'impression ne demande plus **aucun geste** : le préparateur lance le scénario, récupère ses documents dans l'ordre et prépare ses cartons. **Gain de temps important** et des retours très positifs des préparateurs. L'outil était toujours en place et fonctionnel à mon départ."
constraints:
  - "Plusieurs imprimantes par poste (thermiques pour les étiquettes, papier pour le reste), avec une imprimante cible différente selon le type de document."
  - "Un outil qui tourne en continu en arrière-plan, utilisable par des préparateurs sans connaissances techniques."
  - "Un poste qui peut perdre la connexion : l'outil doit réessayer seul et signaler les erreurs répétées."
  - "Des PDF produits par un autre système, à récupérer par adresse."
  - "Un déploiement en production, poste par poste, sans gêner les préparateurs : j'installais aux heures où personne ne travaillait."
decisions:
  - choice: Partir du geste répété des préparateurs
    detail: "En voyant les problèmes d'impression pendant la mise en place du picking, j'ai proposé d'automatiser cette étape plutôt que de la laisser à la charge des préparateurs. Le scénario PrestaShop prend les 6 prochaines commandes du chariot et génère tous les documents associés (bons d'envoi, bordereaux, factures…) : l'outil les imprime sans intervention."
  - choice: Une application Electron discrète plutôt qu'un script lancé à la main
    detail: "Aucune fenêtre visible : une icône dans la zone de notification, un menu « Relancer le programme » et des infobulles d'alerte. Le tout est packagé en exécutable Windows, prêt à installer sur chaque poste."
  - choice: Une file de documents fiable, aux erreurs visibles
    detail: "Une liste de documents en attente, consultée à intervalle réglable. Chaque document est marqué “téléchargé” une fois récupéré ; un verrou évite qu'un document soit **imprimé deux fois**. Chaque étape est journalisée : en cas d'échec, l'outil réessaie au cycle suivant, et après trois erreurs consécutives une alerte invite à contacter un administrateur."
  - choice: Des règles d'impression modifiables
    detail: "Le nom du fichier détermine l'imprimante cible. Les règles se modifient sans réinstaller l'outil."
  - choice: Anticiper les blocages de la file d'impression Windows
    detail: "Avec plusieurs centaines d'impressions par jour, j'ai anticipé les blocages possibles de la file d'impression Windows : un script de purge (arrêt du service d'impression, suppression des travaux bloqués, redémarrage) tourne périodiquement sur chaque poste. Je l'ai affiné grâce aux tests et aux retours des préparateurs."
results:
  - { value: "Tous", label: "les postes de préparation équipés, outil toujours en service à mon départ" }
  - { value: "0", label: "erreur humaine d'impression après la mise en place" }
retro: "Un outil simple, installé par mes soins sur tous les postes de préparation, qui a rendu le travail quotidien plus fluide et fiabilisé la chaîne. Avec plus de temps, j'aurais exploré un déclenchement à l'événement plutôt qu'une vérification régulière, des tests automatisés et une configuration entièrement externalisée (accès à la base compris) pour faciliter les déploiements."
shot: schéma du flux d'impression, du scénario PrestaShop aux imprimantes de chaque poste
diagram: printing-flow
---
