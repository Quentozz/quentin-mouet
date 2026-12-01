export type Lang = 'fr' | 'en';

// First professional experience: the year count is computed at build time (refreshed on each deploy).
const CAREER_START_YEAR = 2016;
const YEARS = new Date().getFullYear() - CAREER_START_YEAR;

// Age: computed at build time from the birth date (08/11/1995), refreshed on each deploy.
const now = new Date();
const AGE = now.getFullYear() - 1995 - (now < new Date(now.getFullYear(), 10, 8) ? 1 : 0);

export interface Education {
  school: string;
  program: string;
  diploma: string;
  rncp: string;
  period: string;
  location: string;
  activities: { title: string; tasks: string[] }[];
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  contract: string;
  workMode: string;
  type: string;
  project: string;
  stack: string[];
  methods?: string[];
  tasks: string[];
}

export interface SiteContent {
  meta: { title: string; description: string; homeLabel: string };
  cvFiles: { one: string; two: string; more: string };
  nav: { cases: string; method: string; faq: string; resume: string; contact: string; cv: string; toDark: string; toLight: string };
  hero: {
    cardLabel: string;
    status: string;
    line1: string;
    line2: string;
    statement: string;
    cta: string;
    ctaCv: string;
    card: { name: string; role: string; age: string; exp: string; expValue: string; loc: string; locValue: string; locSub: string };
    stackGroups: { label: string; items: string[] }[];
  };
  cases: {
    eyebrow: string;
    title: string;
    intro: { lead: string; pro: { label: string; text: string }; perso: { label: string; text: string } };
    filterLabel: string;
    filters: { all: string; pro: string; perso: string };
    problem: string;
    read: string;
    more: string;
  };
  caseLabels: {
    back: string;
    role: string;
    team: string;
    duration: string;
    stack: string;
    problem: string;
    need: string;
    link: string;
    prev: string;
    next: string;
    constraints: string;
    decisions: string;
    rejected: string;
    results: string;
    retro: string;
    related: string;
    outroTitle: string;
    outroCta: string;
    moreTitle: string;
    moreCta: string;
  };
  method: { eyebrow: string; title: string; steps: { title: string; body: string }[]; quote: string[] };
  faq: { eyebrow: string; title: string; intro: string; items: { group: string; q: string; a: string; link?: { href: string; label: string } }[] };
  resume: { eyebrow: string; title: string; download: string; more: string; labels: { period: string; location: string; contract: string; mode: string }; items: Experience[]; education: { title: string; rncpLabel: string; items: Education[] } };
  contact: { title: string; body: string; name: string; message: string; send: string };
  footer: string;
}

export const SITE: Record<Lang, SiteContent> = {
  fr: {
    meta: {
      title: 'Quentin Mouet — Ingénieur produit full-stack',
      description:
        `Ingénieur produit full-stack (React, TypeScript, Node.js), ${YEARS} ans sur des SaaS à forte complexité métier. Études de cas. Chambéry, remote ou hybride.`,
      homeLabel: 'Accueil',
    },
    cvFiles: { one: 'CV, 1 page', two: 'CV détaillé, 2 pages', more: 'Autres versions du CV' },
    nav: { cases: 'Études de cas', method: 'Méthodologie', faq: 'FAQ', resume: 'Parcours', contact: 'Me contacter', cv: 'CV ↓', toDark: 'Passer en thème sombre', toLight: 'Passer en thème clair' },
    hero: {
      cardLabel: 'Profil',
      status: 'Disponible dès maintenant',
      line1: 'Ingénieur produit.',
      line2: 'Du besoin à la production.',
      statement: `Profil **full-stack** (React, TypeScript, Node.js), ${YEARS} ans sur des **SaaS** à forte complexité métier (ERP, IA, LegalTech). Du besoin à la mise en production, j’accompagne chaque sujet jusqu’à son effet réel, seul ou en équipe.`,
      cta: 'Prenons contact →',
      ctaCv: 'Télécharger le CV ↓',
      card: { name: 'Quentin Mouet', role: 'Ingénieur produit full-stack', age: `${AGE} ans`, exp: 'Expérience', expValue: `${YEARS} ans`, loc: 'Basé à', locValue: 'Chambéry', locSub: 'Remote ou hybride' },
      stackGroups: [
        { label: 'Front-end', items: ['React', 'TypeScript', 'Design systems'] },
        { label: 'Back-end', items: ['Node.js', 'API REST', 'GraphQL', 'Express', 'Python'] },
        { label: 'Données', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'] },
        { label: 'Mobile', items: ['Flutter', 'React Native', 'Google Play Console', 'Apple Developer'] },
        { label: 'Livraison', items: ['Git (workflows avancés)', 'GitHub Actions', 'Docker', 'Jest', 'Biome'] },
        { label: 'IA', items: ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama'] },
        { label: 'Méthode & soft skills', items: ['Autonomie', 'Esprit d’équipe', 'Pair programming', 'Revue de code', 'Documentation'] },
      ],
    },
    cases: {
      eyebrow: '// études de cas',
      title: 'Des projets, du besoin au résultat',
      intro: {
        lead: 'Deux types de projets.',
        pro: { label: 'Pro', text: 'Missions en entreprise, avec des contraintes réelles : du code existant, souvent du legacy, et une équipe.' },
        perso: {
          label: 'Perso',
          text: 'Des projets que je conçois et construis seul, d’un besoin ou d’une curiosité personnelle jusqu’au produit fini.',
        },
      },
      filterLabel: 'Filtrer les études de cas',
      filters: { all: 'Tout', pro: 'Pro', perso: 'Perso' },
      problem: 'Problème',
      read: 'Lire l’étude de cas →',
      more: 'Voir plus d’études de cas',
    },
    caseLabels: {
      back: '← Toutes les études de cas',
      role: 'Rôle',
      team: 'Équipe',
      duration: 'Temps de travail',
      stack: 'Stack',
      problem: 'Problème',
      need: 'Besoin',
      link: 'Voir le projet',
      prev: 'Image précédente',
      next: 'Image suivante',
      constraints: 'Contraintes',
      decisions: 'Décisions',
      rejected: 'Écarté :',
      results: 'Résultats',
      retro: 'Rétrospective',
      related: 'Pour aller plus loin',
      outroTitle: 'Un problème similaire chez vous ?',
      outroCta: 'Discutons-en →',
      moreTitle: 'Envie d’en lire d’autres ?',
      moreCta: 'Voir les autres études de cas →',
    },
    method: {
      eyebrow: '// méthodologie',
      title: 'Comment je travaille',
      steps: [
        { title: 'Cadrer', body: 'Partir du **problème utilisateur** et de la contrainte métier, sans ignorer l’existant (technos, legacy) ni les compétences de l’équipe.' },
        { title: 'Décider et documenter', body: 'Comparer les options, noter le choix retenu et **ce qui est écarté**, documenter avant de changer l’existant.' },
        { title: 'Livrer', body: '**Petits incréments** en production, tests et CI automatisés, commits atomiques pour des PR lisibles. Cette discipline vaut aussi quand j’utilise l’IA.' },
        { title: 'Mesurer et itérer', body: 'Mesurer ce qui est mesurable, valider en recette et vérifier que **le besoin est bien couvert**, puis itérer.' },
        { title: 'Transmettre', body: 'Faire monter l’équipe en compétence : pair programming, revues, documentation, standards communs.' },
      ],
      quote: [
        'L’IA propose des réponses.',
        'L’*humain* apporte le chemin.',
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'Questions fréquentes',
      intro: 'Ce qu’il faut savoir sur mon parcours, ma façon de travailler et mes outils.',
      items: [
        {
          group: 'Profil',
          q: 'Qu’est-ce qu’un ingénieur produit, concrètement ?',
          a: 'Je participe à la conception fonctionnelle, je travaille avec le design et je **réponds de l’effet du produit en production**, pas seulement du ticket.',
        },
        {
          group: 'Profil',
          q: 'Quelles langues parlées, et à quel niveau ?',
          a: 'Français : langue maternelle. Anglais : **niveau professionnel, équivalent B2** (je n’ai pas passé de test comme le TOEIC). Je lis et comprends l’anglais sans difficulté, mon travail technique se fait en anglais, et je communique sans problème à l’oral, avec un peu moins d’aisance qu’à l’écrit faute de pratique quotidienne.',
        },
        {
          group: 'Compétences',
          q: 'Quelles technologies et quels types de projets ?',
          a: '**React et TypeScript** côté front, **Node.js** côté back (GraphQL ou REST) : ce sont mes technologies récentes, pas des limites. Je m’adapte volontiers à Vue.js, que j’ai déjà pratiqué, à Angular ou à NestJS. Je pratique aussi le mobile (React Native, Flutter) et la livraison : CI/CD avec GitHub Actions, Docker, Git et tests avec Jest. Surtout des logiciels SaaS à forte complexité métier (ERP, IA, LegalTech), mais aussi des sites vitrines, comme celui-ci pensé pour le référencement, et des applications mobiles.',
        },
        {
          group: 'Compétences',
          q: 'Pourquoi un profil full-stack à dominante front-end ?',
          a: 'La valeur se joue à l’interface mais s’obtient avec une architecture saine. Je traverse toute la pile sans passer le relais.',
        },
        {
          group: 'Compétences',
          q: 'Quelle place pour l’IA dans le travail ?',
          a: 'Je pratique l’IA au quotidien, sans me limiter à un outil : en entreprise, j’ai testé et comparé Claude Code, GitHub Copilot et Codex, puis documenté des recommandations d’usage. J’ai aussi expérimenté Ollama en instance locale pour faire tourner mes propres agents.\n\nJe ne lui fais **jamais confiance à 100 %** et je confronte ses propositions dès qu’elles sortent de mes connaissances. L’IA ne pousse jamais rien : un CLAUDE.md global, complété par un fichier par projet, fixe mes règles. Le détail de ma méthode est dans l’étude de cas.',
          link: { href: '/fr/projets/ia-workflow/', label: 'Lire l’étude de cas →' },
        },
        {
          group: 'Façon de travailler',
          q: 'Comment travaillez-vous, seul et en équipe ?',
          a: 'Consciencieux, curieux et motivé, je m’implique vraiment dans les projets que je porte. Je sais cadrer et mener un sujet de bout en bout seul, mais je travaille aussi en équipe : pair programming, revues de code, documentation et standards communs (Biome, CI), pour que l’équipe avance sans dépendre d’une seule personne.\n\nJe travaille depuis très jeune, dans différents secteurs et à travers divers jobs étudiants, ce qui m’a transmis une vraie culture du travail.',
        },
        {
          group: 'Façon de travailler',
          q: 'Comment sont faits les choix techniques ?',
          a: 'Je pars du besoin et je réfléchis aux alternatives : aucun choix ne se fait au hasard. Je note le compromis accepté. Les études de cas montrent les décisions et, quand il y en a, les alternatives écartées.',
        },
        {
          group: 'Carrière',
          q: 'Quel parcours en bref ?',
          a: `${YEARS} ans de développement, presque tous chez des éditeurs de logiciel. J’ai débuté en 2016 comme développeur full-stack sur un ERP, puis j’ai été développeur et chef de projet chez Clopinette (2017–2020), co-fondé une société de développement (2021), été ingénieur R&D sur un SaaS d’IA chez ZTO (2021–2024), puis ingénieur produit senior sur une plateforme SaaS LegalTech (2024–2026).`,
          link: { href: '/fr/#cv', label: 'Voir le parcours détaillé →' },
        },
        {
          group: 'Carrière',
          q: 'Quel poste visé ?',
          a: 'Je vise un poste d’**ingénieur produit**, d’ingénieur logiciel, de développeur full-stack, voire de tech lead, où je participe aux décisions et à la réflexion sur le besoin produit, du début à la fin, tout en continuant à développer.\n\nLieux recherchés : en présentiel ou hybride en Savoie et Haute-Savoie, en hybride autour de Lyon, en Suisse (Genève et zone frontalière), ou en remote partout en France.',
        },
        {
          group: 'Carrière',
          q: 'Quelle disponibilité et quel type de contrat ?',
          a: 'Je suis **disponible dès maintenant**, en contrat salarié.',
        },
      ],
    },
    resume: {
      eyebrow: '// parcours',
      title: 'Parcours professionnel',
      download: 'CV en PDF ↓',
      more: 'Voir plus d’expériences',
      education: {
        title: 'Parcours académique',
        rncpLabel: 'Fiche RNCP ↗',
        items: [
          {
            school: 'SUPINFO, The International Institute of Information Technology',
            program: 'Informatique',
            diploma: 'Expert en informatique et systèmes d’information, certification professionnelle de niveau 7 (Bac+5)',
            rncp: 'https://www.francecompetences.fr/recherche/rncp/40573',
            period: '2014 — 2019',
            location: 'Campus de Caen (14)',
            activities: [
              {
                title: 'Formateur certifié (SCT, SUPINFO Certified Trainer)',
                tasks: [
                  'Animation de cours et transmission de compétences techniques auprès d’étudiants.',
                  'Accompagnement pédagogique et vulgarisation de concepts complexes.',
                ],
              },
              {
                title: 'Président du Bureau des Étudiants (BDE), auparavant membre du bureau',
                tasks: [
                  'Gestion événementielle : organisation et pilotage de **4 tournois e-sport** ouverts au grand public (100 participants et 1 000 € de cashprize par édition).',
                  'Animation de la vie étudiante : conception et coordination d’événements d’intégration et de cohésion tout au long de l’année.',
                  'Leadership et gestion : coordination d’une équipe, gestion des budgets, recherche de sponsors et communication.',
                ],
              },
            ],
          },
        ],
      },
      labels: { period: 'Période', location: 'Localisation', contract: 'Contrat', mode: 'Format' },
      items: [
        {
          company: 'Alf',
          role: 'Ingénieur produit senior',
          period: 'oct. 2024 — avr. 2026',
          location: 'Paris (75)',
          contract: 'CDI',
          workMode: 'Distanciel',
          type: 'Éditeur de logiciel SaaS, LegalTech (opérations juridiques)',
          project: 'Plateforme SaaS d’automatisation du juridique (contrats, contentieux, conformité), en monorepo',
          stack: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Ant Design', 'PostgreSQL', 'Jest', 'Biome', 'GitHub Actions', 'Docker', 'Claude Code'],
          methods: ['Agile', 'Lean', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Intégration de plusieurs **fournisseurs d’IA** (Mistral, Claude, ChatGPT, Grok) : les utilisateurs se servent de leur outil d’IA directement dans l’application, avec le contexte de leurs données.',
            'Sécurité des comptes : authentification multifacteur (**MFA**, obligatoire selon le rôle), protection contre les tentatives de connexion répétées et verrouillage de comptes, invalidation des sessions, vérification des invitations ; retrait de l’email / mot de passe quand une autre méthode de connexion existe ; contribution à la refonte de la connexion SSO (OpenID).',
            'Refonte du modèle de **rôles et permissions** (ACL) : rôles créés à la volée, une soixantaine de permissions configurables, regroupées par thématique métier.',
            'Refonte du CI/CD en étapes parallèles : temps de pipeline **divisé par deux**.',
            'Outillage qualité : Biome mis en place à l’initiative du CTPO (règles personnalisées), puis reprise de son amélioration, de ses mises à jour et de sa maintenance (Biome a remplacé ESLint et Prettier) ; Jest sur plusieurs packages ; configuration et Dockerfiles étoffés.',
            'Front : parcours d’onboarding des utilisateurs (étapes et suivi de complétion), réorganisation du dashboard par fonctionnalités, montée vers Ant Design 6, enrichissement de la bibliothèque de composants.',
            'Packages partagés entre toutes les instances de la plateforme : client GraphQL, types et hooks générés depuis le schéma, utilitaires et composants communs.',
            'Test et comparaison de Claude Code, GitHub Copilot et Codex, rédaction de recommandations et de bonnes pratiques d’usage.',
          ],
        },
        {
          company: 'Zero to One Technology (ZTO)',
          role: 'Ingénieur R&D',
          period: 'sept. 2021 — août 2024',
          location: 'Colombelles (14)',
          contract: 'CDI',
          workMode: 'Hybride',
          type: 'Éditeur de logiciel SaaS, IA pour le développement des compétences relationnelles',
          project: 'Plateforme SaaS de formation et d’analyse de conversations, pour grands comptes',
          stack: ['JavaScript (ES6+)', 'Web Components', 'SCSS', 'Jinja', 'd3.js', 'WebRTC', 'Shepherd.js', 'Temporal', 'Smartlook', 'Figma', 'ESLint', 'stylelint', 'Prettier', 'Python', 'PostgreSQL', 'SQLAlchemy'],
          methods: ['Agile', 'Daily', 'Scrum', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Visioconférence en **WebRTC** (réunions avec chat, enregistrement des réunions) et notifications en temps réel (SSE).',
            'Statistiques dynamiques : rapports de groupe et graphiques (histogrammes, camemberts, courbes) en **d3.js**.',
            'Thème SCSS construit à partir des maquettes Figma (variables, classes génériques, composants, stylelint et Prettier), documentation dynamique du thème (showroom de composants) et **web components maison** (champs, sélecteurs, audio, graphiques).',
            'Gestion des crédits (pages dédiées, composant de sélection en curseur) et back-office de facturation.',
            'Fonctionnalités d’interface et d’administration : authentification à deux facteurs (2FA), parcours guidés (Shepherd.js), glisser-déposer, administration des entreprises et des utilisateurs formés, interface traduite en **6 langues**, compatibilité navigateurs.',
            'Modernisation et fiabilisation du front : ESLint, stylelint, minification des sources, remplacement de jQuery par du JavaScript moderne natif (ES6+), adoption de l’API Temporal pour les dates, via polyfill.',
            'Mise en place de Smartlook (analyse des funnels, cartes de chaleur, métriques d’usage, parcours utilisateurs), également utilisé pour le support ; données anonymisées et conformes au RGPD.',
            'Définition des fonctionnalités et des pages avec l’UI/UX designer, mise en place d’une procédure de test de préproduction, participation au back (Python) pour les nouvelles fonctionnalités et la correction de bugs.',
          ],
        },
        {
          company: 'MB Development',
          role: 'Co-fondateur',
          period: 'janv. 2021 — sept. 2021',
          location: 'Caen (14)',
          contract: 'Indépendant',
          workMode: 'Hybride',
          type: 'SARL de programmation informatique (dissoute)',
          project: 'Prestations de service (e-commerce, web, mobile) et site de l’entreprise',
          stack: ['Nuxt.js (SSR)', 'Vue.js', 'Headless / Jamstack', 'React Native', 'Expo', 'PrestaShop', 'PHP'],
          methods: ['Daily', 'Kanban', 'Revue de code'],
          tasks: [
            'Développement de modules PrestaShop (e-commerce) pour des clients.',
            'Analyse de besoin et analyse technique, rédaction de cahiers des charges.',
            'Développement, déploiement et maintenance du site de l’entreprise : **Nuxt.js en SSR** pour l’optimisation SEO, en architecture headless et Jamstack.',
            'Développement d’applications mobiles internes et pour un client en React Native.',
          ],
        },
        {
          company: 'Clopinette',
          role: 'Développeur full-stack, puis chef de projet',
          period: 'juil. 2017 — nov. 2020',
          location: 'Caen (14)',
          contract: 'Alternance, puis CDI',
          workMode: 'Présentiel',
          type: 'Éditeur de logiciel, filiale de l’enseigne Clopinette (clients : ses boutiques, puis ses franchisés)',
          project: 'Développement d’un ERP de gestion et d’un logiciel de caisse, de zéro',
          stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'Vue.js', 'Vuex', 'Electron', 'Fomantic UI'],
          methods: ['Daily', 'Agile', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Développement d’un **ERP** interne de zéro, dès le démarrage : **développeur principal** du back-office (Vue.js en application de bureau avec Electron), définition des interfaces et des fonctionnalités, avec une forte participation à l’API.',
            'Outils métier sur mesure : logiciel de gestion des contrats pour le service comptabilité (renouvellements, résiliations, alertes à échéance, **à la place d’un suivi sous Excel**) et nouvelle méthode de picking en entrepôt, avec impression automatique des documents de préparation de commandes vers la bonne imprimante (Electron, Node.js).',
            'Écrans de gestion : composant de tableau commun (recherche, pagination, export), formulaires et fenêtres modales pour les produits, clients, fournisseurs, boutiques et entrepôts, fiche produit avec déclinaisons et prix calculés avec les taxes, lecture de codes-barres, interface en deux langues.',
            'API Node.js (Express, Sequelize, MySQL) : produits, déclinaisons, codes-barres, clients, commandes fournisseurs, import de données.',
            'Logiciel de caisse : développement, puis suivi une fois passé chef de projet.',
            'Rédaction de procédures et de documentation : procédure Git d’équipe (tickets, branches, commits, merge requests) et documentation utilisateur du back-office de 14 pages.',
            'Évolution vers **chef de projet** à l’arrivée des alternants : encadrement de deux alternants, revue de code, mises en production (phase de test) de l’ERP, de la caisse, puis du picking.',
          ],
        },
        {
          company: 'IN Concept',
          role: 'Développeur full-stack',
          period: 'juil. 2016 — juin 2017',
          location: 'Cairon (14)',
          contract: 'Alternance',
          workMode: 'Présentiel',
          type: 'Éditeur de logiciel, ERP pour grossistes en pièces automobiles',
          project: 'Outil d’import / export intégré à l’ERP Formule 1',
          stack: ['Ruby on Rails', 'Ember.js', 'YAML', 'TDD', 'Balsamiq'],
          methods: ['Daily', 'Agile', 'Scrum', 'Kanban', 'Revue de code'],
          tasks: [
            'Analyse technique et fonctionnelle d’un outil d’import / export de produits et de commandes, intégré à l’ERP en place, pour échanger avec les fournisseurs et les plateformes.',
            'Maquettes en wireframes (Balsamiq) validées par le chef de projet et le responsable.',
            'Back-end en Ruby on Rails, développé en **TDD** : tests écrits avant le code.',
            'Import configurable (formats CSV, Excel et XML, séparateur et format réglables, correspondance des colonnes définie avant l’import), avec traitement en arrière-plan : intégration de ce qui est valide, puis retour des **erreurs ligne par ligne** pour les corriger sans perdre l’import global.',
            'Front-end : toutes les vues et pages en Ember.js.',
          ],
        },
        {
          company: 'CREFOR Haute-Normandie (aujourd’hui Carif-Oref de Normandie)',
          role: 'Stagiaire',
          period: 'sept. 2015 — oct. 2015',
          location: 'Rouen et périphérie (76)',
          contract: 'Stage',
          workMode: 'Présentiel',
          type: 'Organisme régional de l’emploi et de la formation (Carif-Oref)',
          project: 'Création d’un site intranet',
          stack: ['Drupal 7'],
          tasks: [
            'Réalisation du site sous Drupal 7 et tâches de maintenance informatique.',
          ],
        },
      ],
    },
    contact: {
      title: 'Un poste, un projet, une question ?',
      body: 'Écrivez-moi : l’email est le moyen le plus rapide de me joindre.',
      name: 'Nom',
      message: 'Message',
      send: 'Envoyer',
    },
    footer: 'Conçu et développé à Chambéry',
  },
  en: {
    meta: {
      title: 'Quentin Mouet — Full-stack product engineer',
      description:
        `Full-stack product engineer (React, TypeScript, Node.js), ${YEARS} years on SaaS with deep domain complexity. Case studies. Chambéry, remote or hybrid.`,
      homeLabel: 'Home',
    },
    cvFiles: { one: 'CV, 1 page', two: 'Detailed CV, 2 pages', more: 'Other CV versions' },
    nav: { cases: 'Case studies', method: 'Methodology', faq: 'FAQ', resume: 'Experience', contact: 'Contact me', cv: 'CV ↓', toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
    hero: {
      cardLabel: 'Profile',
      status: 'Available now',
      line1: 'Product engineer.',
      line2: 'From need to production.',
      statement: `**Full-stack** profile (React, TypeScript, Node.js), ${YEARS} years on **SaaS** products with deep domain complexity (ERP, AI, LegalTech). From need to production, I see each topic through to its real effect, on my own or in a team.`,
      cta: 'Get in touch →',
      ctaCv: 'Download the CV ↓',
      card: { name: 'Quentin Mouet', role: 'Full-stack product engineer', age: `${AGE} years old`, exp: 'Experience', expValue: `${YEARS} years`, loc: 'Based in', locValue: 'Chambéry', locSub: 'Remote or hybrid' },
      stackGroups: [
        { label: 'Front-end', items: ['React', 'TypeScript', 'Design systems'] },
        { label: 'Back-end', items: ['Node.js', 'REST APIs', 'GraphQL', 'Express', 'Python'] },
        { label: 'Data', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'] },
        { label: 'Mobile', items: ['Flutter', 'React Native', 'Google Play Console', 'Apple Developer'] },
        { label: 'Delivery', items: ['Git (advanced workflows)', 'GitHub Actions', 'Docker', 'Jest', 'Biome'] },
        { label: 'AI', items: ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama'] },
        { label: 'Method & soft skills', items: ['Autonomy', 'Team spirit', 'Pair programming', 'Code review', 'Documentation'] },
      ],
    },
    cases: {
      eyebrow: '// case studies',
      title: 'Projects, from need to outcome',
      intro: {
        lead: 'Two kinds of projects.',
        pro: { label: 'Professional', text: 'Company missions, with real constraints: an existing codebase, often legacy, and a team.' },
        perso: {
          label: 'Personal',
          text: 'Projects I design and build on my own, from a personal need or curiosity to a finished product.',
        },
      },
      filterLabel: 'Filter case studies',
      filters: { all: 'All', pro: 'Professional', perso: 'Personal' },
      problem: 'Problem',
      read: 'Read the case study →',
      more: 'Show more case studies',
    },
    caseLabels: {
      back: '← All case studies',
      role: 'Role',
      team: 'Team',
      duration: 'Working time',
      stack: 'Stack',
      problem: 'Problem',
      need: 'Need',
      link: 'View project',
      prev: 'Previous image',
      next: 'Next image',
      constraints: 'Constraints',
      decisions: 'Decisions',
      rejected: 'Rejected:',
      results: 'Results',
      retro: 'Retrospective',
      related: 'Going further',
      outroTitle: 'A similar problem on your side?',
      outroCta: 'Let’s talk →',
      moreTitle: 'Want to read more?',
      moreCta: 'See the other case studies →',
    },
    method: {
      eyebrow: '// methodology',
      title: 'How I work',
      steps: [
        { title: 'Frame', body: 'Start from the **user problem** and the business constraint, without ignoring the existing stack, legacy code and the team’s skills.' },
        { title: 'Decide and document', body: 'Compare the options, record the choice made and **what was set aside**, document before changing existing code.' },
        { title: 'Ship', body: '**Small increments** in production, automated tests and CI, atomic commits for readable PRs. The same discipline applies when I use AI.' },
        { title: 'Measure and iterate', body: 'Measure what can be measured, validate through acceptance testing and check that **the need is really covered**, then iterate.' },
        { title: 'Share knowledge', body: 'Help the team grow: pair programming, reviews, documentation, shared standards.' },
      ],
      quote: [
        'AI offers answers.',
        '*Humans* bring the path.',
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'Frequently asked questions',
      intro: 'What to know about my background, the way I work and my tools.',
      items: [
        {
          group: 'Profile',
          q: 'What is a product engineer, exactly?',
          a: 'I take part in functional design, work with design, and **own the product’s effect in production**, not just the ticket.',
        },
        {
          group: 'Profile',
          q: 'Which languages, and at what level?',
          a: 'French: native. English: **professional level, roughly B2** (I have not taken a test such as TOEIC). I read and understand English with no difficulty, my technical work is done in English, and I speak comfortably, with slightly less ease than in writing as I practise it less day to day.',
        },
        {
          group: 'Skills',
          q: 'Which technologies and what kinds of projects?',
          a: '**React and TypeScript** on the front end, **Node.js** on the back end (GraphQL or REST): my recent focus, not a limit. I adapt readily to Vue.js, which I have already used, Angular or NestJS. I also work on mobile (React Native, Flutter) and delivery: CI/CD with GitHub Actions, Docker, Git and testing with Jest. Mostly SaaS software with deep domain complexity (ERP, AI, LegalTech), but also showcase sites, like this one built for search ranking, and mobile apps.',
        },
        {
          group: 'Skills',
          q: 'Why a full-stack profile with a front-end focus?',
          a: 'Value is created at the interface but delivered through sound architecture. I cover the whole stack without handing off.',
        },
        {
          group: 'Skills',
          q: 'What role does AI play in the work?',
          a: 'I use AI daily and I am not tied to a single tool: in a company setting, I tested and compared Claude Code, GitHub Copilot and Codex, then documented recommendations for using them. I have also experimented with Ollama as a local instance to run my own agents.\n\nI **never trust it 100%** and I cross-check its proposals whenever they go beyond what I know. The AI never pushes anything: a global CLAUDE.md, completed by one file per project, sets my rules. The detail of my method is in the case study.',
          link: { href: '/en/work/ia-workflow/', label: 'Read the case study →' },
        },
        {
          group: 'Way of working',
          q: 'How do you work, on your own and in a team?',
          a: 'Conscientious, curious and motivated, I get truly involved in the projects I lead. I can frame and drive a topic end to end on my own, but I also work in a team: pair programming, code reviews, documentation and shared standards (Biome, CI), so the team moves forward without depending on one person.\n\nI have worked since a very young age, in different sectors and through various student jobs, which gave me a real work ethic.',
        },
        {
          group: 'Way of working',
          q: 'How are technical choices made?',
          a: 'I start from the need and think through the alternatives: no choice is made at random. I write down the trade-off accepted. The case studies show the decisions and, where there are any, the alternatives set aside.',
        },
        {
          group: 'Career',
          q: 'What is the background, in short?',
          a: `${YEARS} years of development, almost all at software vendors. I started in 2016 as a full-stack developer on an ERP, then was a developer and project lead at Clopinette (2017–2020), co-founded a development company (2021), worked as an R&D engineer on an AI SaaS at ZTO (2021–2024), then as a senior product engineer on a LegalTech SaaS platform (2024–2026).`,
          link: { href: '/en/#cv', label: 'See the detailed experience →' },
        },
        {
          group: 'Career',
          q: 'Which role is targeted?',
          a: 'I am aiming for a role as **product engineer**, software engineer, full-stack developer or even tech lead, where I take part in decisions and in thinking about the product need, from start to finish, while still writing code.\n\nPreferred locations: on site or hybrid in Savoie and Haute-Savoie, hybrid around Lyon, in Switzerland (Geneva and the border area), or remote anywhere in France.',
        },
        {
          group: 'Career',
          q: 'Availability and contract type?',
          a: 'I am **available now**, on an employment contract.',
        },
      ],
    },
    resume: {
      eyebrow: '// experience',
      title: 'Professional experience',
      download: 'CV (PDF) ↓',
      more: 'Show more experience',
      education: {
        title: 'Education',
        rncpLabel: 'RNCP record ↗',
        items: [
          {
            school: 'SUPINFO, The International Institute of Information Technology',
            program: 'Computer Science',
            diploma: 'Expert in IT and information systems, professional certification at level 7 (Bac+5, master’s level)',
            rncp: 'https://www.francecompetences.fr/recherche/rncp/40573',
            period: '2014 — 2019',
            location: 'Caen campus (14)',
            activities: [
              {
                title: 'Certified Trainer (SCT, SUPINFO Certified Trainer)',
                tasks: [
                  'Led classes and passed on technical skills to students.',
                  'Supported students’ learning and explained complex concepts in simple terms.',
                ],
              },
              {
                title: 'President of the Student Union (BDE), previously a board member',
                tasks: [
                  'Event management: organised and ran **4 e-sport tournaments** open to the public (100 participants and a €1,000 prize pool per edition).',
                  'Student life: designed and coordinated welcome and team-building events throughout the year.',
                  'Leadership and management: led a team, managed budgets, found sponsors and handled communication.',
                ],
              },
            ],
          },
        ],
      },
      labels: { period: 'Period', location: 'Location', contract: 'Contract', mode: 'Format' },
      items: [
        {
          company: 'Alf',
          role: 'Senior product engineer',
          period: 'Oct 2024 — Apr 2026',
          location: 'Paris (75)',
          contract: 'Permanent contract',
          workMode: 'Remote',
          type: 'SaaS software vendor, LegalTech (legal operations)',
          project: 'SaaS platform automating legal work (contracts, litigation, compliance), in a monorepo',
          stack: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Ant Design', 'PostgreSQL', 'Jest', 'Biome', 'GitHub Actions', 'Docker', 'Claude Code'],
          methods: ['Agile', 'Lean', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Integrated several **AI providers** (Mistral, Claude, ChatGPT, Grok): users work with their own AI tool directly in the application, with the context of their data.',
            'Account security: multi-factor authentication (**MFA**, enforced per role), protection against repeated login attempts and account locking, session invalidation, invitation verification; removed email / password where another sign-in method exists; contributed to the rework of the SSO (OpenID) login.',
            'Overhauled the **roles and permissions** model (ACL): roles created on the fly, around sixty configurable permissions grouped by business theme.',
            'Overhauled CI/CD into parallel stages, **halving** pipeline time.',
            'Quality tooling: introduced Biome at the CTPO’s initiative (custom rules), then took over its improvement, upgrades and maintenance (Biome replaced ESLint and Prettier); Jest across several packages; extended configuration and Dockerfiles.',
            'Front-end: built a user onboarding flow (steps and completion tracking), reorganised the dashboard by feature, upgraded to Ant Design 6, extended the component library.',
            'Built packages shared across all platform instances: GraphQL client, types and hooks generated from the schema, common utilities and components.',
            'Tested and compared Claude Code, GitHub Copilot and Codex, and wrote recommendations and best practices for using them.',
          ],
        },
        {
          company: 'Zero to One Technology (ZTO)',
          role: 'R&D engineer',
          period: 'Sep 2021 — Aug 2024',
          location: 'Colombelles (14)',
          contract: 'Permanent contract',
          workMode: 'Hybrid',
          type: 'SaaS software vendor, AI for developing interpersonal skills',
          project: 'SaaS platform for training and conversation analysis, for enterprise clients',
          stack: ['JavaScript (ES6+)', 'Web Components', 'SCSS', 'Jinja', 'd3.js', 'WebRTC', 'Shepherd.js', 'Temporal', 'Smartlook', 'Figma', 'ESLint', 'stylelint', 'Prettier', 'Python', 'PostgreSQL', 'SQLAlchemy'],
          methods: ['Agile', 'Daily', 'Scrum', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Built **WebRTC** video conferencing (meetings with chat, meeting recording) and real-time notifications (SSE).',
            'Built dynamic statistics: group reports and charts (histograms, pie charts, curves) with **d3.js**.',
            'Built an SCSS theme from the Figma mock-ups (variables, generic classes, components, stylelint and Prettier), with dynamic theme documentation (component showroom) and **in-house web components** (inputs, selects, audio, charts).',
            'Developed credits management (dedicated pages, slider selection component) and the billing back-office.',
            'Delivered interface and administration features: two-factor authentication (2FA), guided tours (Shepherd.js), drag and drop, administration of companies and trained users, interface translated into **6 languages**, browser compatibility.',
            'Modernised and hardened the front-end: ESLint, stylelint, source minification, replaced jQuery with native modern JavaScript (ES6+), adopted the Temporal API for dates through a polyfill.',
            'Introduced Smartlook (funnel analysis, heatmaps, usage metrics, user journeys), also used for support; data anonymised and GDPR-compliant.',
            'Defined features and pages with the UI/UX designer, set up a pre-production test procedure, and worked on the back-end (Python) for new features and bug fixing.',
          ],
        },
        {
          company: 'MB Development',
          role: 'Co-founder',
          period: 'Jan 2021 — Sep 2021',
          location: 'Caen (14)',
          contract: 'Self-employed',
          workMode: 'Hybrid',
          type: 'IT programming company (SARL, now dissolved)',
          project: 'Service work (e-commerce, web, mobile) and the company website',
          stack: ['Nuxt.js (SSR)', 'Vue.js', 'Headless / Jamstack', 'React Native', 'Expo', 'PrestaShop', 'PHP'],
          methods: ['Daily', 'Kanban', 'Code review'],
          tasks: [
            'Developed PrestaShop modules (e-commerce) for clients.',
            'Analysed needs and technical requirements, and wrote specifications.',
            'Developed, deployed and maintained the company website: **Nuxt.js with SSR** for SEO, using a headless and Jamstack architecture.',
            'Developed internal mobile apps, and one for a client, in React Native.',
          ],
        },
        {
          company: 'Clopinette',
          role: 'Full-stack developer, then project lead',
          period: 'Jul 2017 — Nov 2020',
          location: 'Caen (14)',
          contract: 'Apprenticeship, then permanent',
          workMode: 'On-site',
          type: 'Software vendor, subsidiary of the Clopinette retail brand (clients: its stores, then its franchisees)',
          project: 'Development of a management ERP and point-of-sale software, from scratch',
          stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'Vue.js', 'Vuex', 'Electron', 'Fomantic UI'],
          methods: ['Daily', 'Agile', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Built an in-house **ERP** from scratch, from day one: **lead developer** of the back office (Vue.js as a desktop app with Electron), defined interfaces and features, with heavy involvement in the API.',
            'Built custom business tools: contract management software for the accounting team (renewals, terminations, due-date alerts, **replacing an Excel-based follow-up**) and a new warehouse picking method, with automatic printing of order-preparation documents to the right printer (Electron, Node.js).',
            'Built the management screens: shared table component (search, pagination, export), forms and modals for products, customers, suppliers, shops and warehouses, product form with variations and prices computed with taxes, barcode scanning, two-language interface.',
            'Built the Node.js API (Express, Sequelize, MySQL): products, variations, barcodes, customers, supplier orders, data import.',
            'Point-of-sale software: built, then oversaw once I became project lead.',
            'Wrote procedures and documentation: a team Git procedure (tickets, branches, commits, merge requests) and a 14-page user guide for the back office.',
            'Moved up to **project lead** when the apprentices joined: led two apprentices, ran code review, handled the test-phase production releases of the ERP, the point-of-sale, then picking.',
          ],
        },
        {
          company: 'IN Concept',
          role: 'Full-stack developer',
          period: 'Jul 2016 — Jun 2017',
          location: 'Cairon (14)',
          contract: 'Apprenticeship',
          workMode: 'On-site',
          type: 'Software vendor, ERP for automotive parts wholesalers',
          project: 'Import / export tool integrated into the Formule 1 ERP',
          stack: ['Ruby on Rails', 'Ember.js', 'YAML', 'TDD', 'Balsamiq'],
          methods: ['Daily', 'Agile', 'Scrum', 'Kanban', 'Code review'],
          tasks: [
            'Analysed the technical and functional side of an import / export tool for products and orders, integrated into the existing ERP, to exchange data with suppliers and platforms.',
            'Designed wireframe mock-ups (Balsamiq), validated by the project lead and the manager.',
            'Built the back-end in Ruby on Rails with **TDD**: tests written before the code.',
            'Built a configurable import (CSV, Excel and XML formats, adjustable separator and format, column mapping defined before the import), with background processing: valid data is integrated, then **line-by-line errors** are returned so they can be fixed without losing the overall import.',
            'Built the front-end in Ember.js: all views and pages.',
          ],
        },
        {
          company: 'CREFOR Haute-Normandie (now Carif-Oref de Normandie)',
          role: 'Intern',
          period: 'Sep 2015 — Oct 2015',
          location: 'Rouen and surroundings (76)',
          contract: 'Internship',
          workMode: 'On-site',
          type: 'Regional employment and training body (Carif-Oref)',
          project: 'Building an intranet website',
          stack: ['Drupal 7'],
          tasks: [
            'Built the site with Drupal 7, alongside IT maintenance tasks.',
          ],
        },
      ],
    },
    contact: {
      title: 'A role, a project, a question?',
      body: 'Write to me: email is the fastest way to reach me.',
      name: 'Name',
      message: 'Message',
      send: 'Send',
    },
    footer: 'Designed and built in Chambéry',
  },
};

export const SOCIAL = {
  github: 'https://github.com/Quentozz',
  linkedin: 'https://www.linkedin.com/in/quentin-mouet/',
  email: 'quentin.mouet@gmail.com',
};

// CV PDFs served from public/assets: one page by default, a detailed two-page version, per language.
export const CV_FILES: Record<Lang, { one: string; two: string }> = {
  fr: { one: '/assets/CV-Quentin-Mouet-FR.pdf', two: '/assets/CV-Quentin-Mouet-FR-2p.pdf' },
  en: { one: '/assets/CV-Quentin-Mouet-EN.pdf', two: '/assets/CV-Quentin-Mouet-EN-2p.pdf' },
};

export const CASES_PATH: Record<Lang, string> = { fr: 'projets', en: 'work' };
