---
order: 8
title: Rendre la facturation autonome avec un back-office de crédits
summary: "Un constat simple : l'assistante de direction n'avait aucune visibilité sur la consommation de crédits et vérifiait tout dans un Excel, au prix de demandes mensuelles au support. De ma propre initiative, j'ai défini son besoin avec elle puis construit, sur le design system de l'application, un back-office qui lui a rendu son autonomie dès le deuxième mois."
kind: Mission pro · outil interne
category: [pro]
period: sept. 2021 — août 2024
role: Ingénieur R&D, interface
team: "Initiative personnelle, validée par mon responsable et le CEO. Conçu avec l'assistante de direction, la partie serveur étant portée par le responsable technique back"
duration: "Moins d'un mois pour l'interface, en quelques semaines sur mon temps libre"
stack: [JavaScript, Jinja, SCSS, Design system, Contrôle d'accès]
problem: "Les crédits servent aux analyses des visioconférences du logiciel. L'assistante de direction les suivait dans un Excel tenu à la main, sans voir la consommation réelle. Pour vérifier que les crédits vendus étaient exacts, elle demandait chaque mois un export au support, qui interrogeait directement la base de données. Les demandes ponctuelles (annulation d'un enregistrement, ajout de crédits) n'avaient pas de processus défini, et en l'absence du support elle était bloquée ou devait solliciter l'équipe de développement."
decision: "Un back-office dédié, réservé à l'administration interne, défini avec l'assistante à partir de ses besoins réels et bâti sur le design system de l'application."
result: "Dès le deuxième mois, l'assistante de direction réalisait sa facturation en toute autonomie, sans Excel ni demande au support."
constraints:
  - "Un outil qui touche à la facturation : accès réservé à l'administration interne."
  - Un chantier mené sur mon temps libre, sans retarder les priorités de l'équipe.
  - Une partie serveur relevant du responsable technique back, en accord avec les responsabilités de chacun.
decisions:
  - choice: Partir du besoin réel de l'utilisatrice
    detail: "Avant de dessiner quoi que ce soit, j'ai défini les spécifications avec l'assistante pour comprendre ce dont elle avait vraiment besoin pour s'émanciper : plus d'Excel à tenir à jour, plus d'export mensuel, plus d'accès direct à la base."
  - choice: Un outil sécurisé et réservé à l'administration
    detail: "La consultation et la gestion passent par une interface protégée par un rôle d'administration interne, sans que personne n'ait à se connecter à la base. Le back-office couvre les sociétés clientes, leurs plans (période, prix du crédit, crédits initiaux), les achats facturés et les abonnements."
  - choice: Le même design system que l'application
    detail: "Après la refonte graphique de l'application, j'ai développé l'interface avec ses composants et sa charte, pour une prise en main immédiate et une cohérence avec le reste du produit."
  - choice: Boucler avec un retour utilisateur
    detail: "Le premier mois, l'assistante a testé l'outil et fait ses retours lors d'un point. Ils ne portaient que sur la partie serveur, prise en charge pour le mois suivant ; côté interface, rien n'a eu à changer. Le deuxième mois, tout était correct."
results:
  - { value: "< 1 mois", label: "pour livrer l'interface, sur du temps libre" }
  - { value: "2e mois", label: "facturation réalisée en pleine autonomie" }
  - { value: "+50", label: "entreprises clientes de la plateforme" }
  - { value: "~100", label: "utilisateurs actifs par jour sur la plateforme" }
retro: "Tout a bien fonctionné : l'outil a répondu au besoin dès la première version de l'interface, sans aucun ajustement à y apporter. Il a surtout supprimé des sollicitations récurrentes, car chaque vérification mobilisait plusieurs collaborateurs. J'en retiens l'intérêt de partir d'un constat de terrain, de définir le besoin avec la personne concernée, puis de livrer vite et de recueillir les retours après un mois d'usage."
related:
  - slug: front-standards-web
    note: "Le design system, ses Web Components et le choix de s'appuyer sur les standards du web, sur lesquels ce back-office s'appuie."
shot: schéma avant / après du suivi des crédits et de la facturation
diagram: billing-backoffice
---
