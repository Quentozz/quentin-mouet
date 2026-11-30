---
order: 0
title: Rendre la facturation autonome avec un back-office de crédits
summary: "L'assistante de direction suivait la consommation de crédits dans un Excel et sollicitait le support chaque mois. J'ai défini son besoin avec elle, puis construit un back-office sur le design system de l'application : **dès le deuxième mois**, elle facturait en autonomie."
hook: "Un Excel, un export mensuel, un support sollicité : remplacés par un seul outil."
kind: Mission pro · outil interne
category: [pro]
period: sept. 2021 — août 2024
role: Ingénieur R&D, interface
team: "Initiative personnelle, validée par mon responsable et le CEO. Conçu avec l'assistante de direction, la partie serveur étant portée par le responsable technique back"
duration: "Moins d'un mois pour l'interface, sur mon temps libre"
stack: [JavaScript, Jinja, SCSS, Design system, Contrôle d'accès]
problem: "L'assistante de direction suivait la consommation de crédits (analyses de visioconférences, plus de 50 entreprises clientes) dans un **Excel tenu à la main**. Chaque mois, elle demandait un export au support ; les demandes ponctuelles n'avaient aucun processus, et sans le support elle était bloquée."
decision: "Un back-office dédié, réservé à l'administration interne et bâti sur le design system de l'application."
result: "Dès le deuxième mois, l'assistante de direction réalisait sa facturation **en toute autonomie**, sans Excel ni demande au support."
constraints:
  - "Un outil qui touche à la facturation : accès réservé à l'administration interne."
  - Un chantier mené sur mon temps libre, sans retarder les priorités de l'équipe.
  - Une partie serveur relevant du responsable technique back, en accord avec les responsabilités de chacun.
decisions:
  - choice: Partir du besoin réel de l'utilisatrice
    detail: "Avant de dessiner quoi que ce soit, j'ai défini les **spécifications avec l'assistante** pour comprendre ce dont elle avait vraiment besoin pour s'émanciper : plus d'Excel à tenir à jour, plus d'export mensuel, plus d'accès direct à la base."
  - choice: Un outil sécurisé et réservé à l'administration
    detail: "La consultation et la gestion passent par une interface protégée par un **rôle d'administration interne**, sans que personne n'ait à se connecter à la base. Le back-office couvre les sociétés clientes, leurs plans (période, prix du crédit, crédits initiaux), les achats facturés et les abonnements."
  - choice: Le même design system que l'application
    detail: "Après la refonte graphique de l'application, j'ai développé l'interface avec ses composants et sa charte, pour une prise en main immédiate et une cohérence avec le reste du produit."
  - choice: Livrer vite, puis boucler avec un retour utilisateur
    detail: "Le premier mois, l'assistante a testé l'outil et fait ses retours lors d'un point. Ils ne portaient que sur la partie serveur, prise en charge pour le mois suivant ; côté interface, rien n'a eu à changer. Le deuxième mois, tout était correct."
results:
  - { value: "< 1 mois", label: "pour livrer l'interface, sur du temps libre" }
  - { value: "2e mois", label: "facturation réalisée en pleine autonomie" }
  - { value: "0", label: "export mensuel à demander au support" }
retro: "L'outil a répondu au besoin dès la première version de l'interface, **sans aucun ajustement**. Il a surtout supprimé des sollicitations récurrentes, car chaque vérification mobilisait plusieurs collaborateurs. Ce cas confirme l'intérêt de **partir d'un constat de terrain**."
related:
  - slug: front-standards-web
    note: "Le design system, ses Web Components et le choix de s'appuyer sur les standards du web, sur lesquels ce back-office s'appuie."
shot: schéma avant / après du suivi des crédits et de la facturation
diagram: billing-backoffice
---
