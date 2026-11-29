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
  nav: { cases: string; method: string; faq: string; resume: string; contact: string; cv: string; toDark: string; toLight: string };
  hero: {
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
        `Ingénieur produit full-stack (React, TypeScript, Node.js, GraphQL), ${YEARS} ans sur des SaaS à forte complexité métier. Études de cas : problème, décisions, résultats. Basé à Chambéry, remote ou hybride.`,
      homeLabel: 'Accueil',
    },
    nav: { cases: 'Études de cas', method: 'Méthodologie', faq: 'FAQ', resume: 'Parcours', contact: 'Me contacter', cv: 'CV ↓', toDark: 'Passer en thème sombre', toLight: 'Passer en thème clair' },
    hero: {
      status: 'Ouvert aux opportunités',
      line1: 'Ingénieur produit.',
      line2: 'Du besoin à la production.',
      statement: `Full-stack, ${YEARS} ans sur des SaaS à forte complexité métier. Autonome sur un sujet, à l’aise en équipe : on cadre, on décide, on livre, et on mesure l’effet ensemble.`,
      cta: 'Discutons de votre produit →',
      ctaCv: 'Télécharger le CV ↓',
      card: { name: 'Quentin Mouet', role: 'Ingénieur produit / logiciel full-stack – tech lead', age: `${AGE} ans`, exp: 'Expérience', expValue: `${YEARS} ans`, loc: 'Basé à', locValue: 'Chambéry', locSub: 'Remote ou hybride' },
      stackGroups: [
        { label: 'Front-end', items: ['React', 'TypeScript', 'Composants sur mesure & design systems'] },
        { label: 'Back-end', items: ['Node.js', 'GraphQL', 'Express', 'Python'] },
        { label: 'Données', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'] },
        { label: 'Mobile', items: ['Flutter', 'React Native', 'Google Play Console', 'Apple Developer'] },
        { label: 'Delivery', items: ['Git avancé', 'GitHub Actions', 'Docker', 'Jest', 'Biome'] },
        { label: 'IA', items: ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama'] },
        { label: 'Méthode & soft skills', items: ['Autonomie', 'Travail en équipe', 'Pair programming', 'Revue de code', 'Documentation'] },
      ],
    },
    cases: {
      eyebrow: '// études de cas',
      title: 'Quelques exemples concrets',
      intro: {
        lead: 'Deux univers :',
        pro: { label: 'Pro', text: 'des missions en entreprise, avec des contraintes réelles : du code existant, souvent du legacy, et une équipe.' },
        perso: {
          label: 'Perso',
          text: 'des projets que je conçois et construis seul, d’un besoin ou d’une curiosité personnelle jusqu’au produit fini.',
        },
      },
      filterLabel: 'Filtrer les études de cas',
      filters: { all: 'Tout', pro: 'Pro', perso: 'Perso' },
      problem: 'Problème',
      read: 'Lire l’étude de cas →',
      more: 'Voir plus d’études de cas',
    },
    caseLabels: {
      back: '← Toutes les études de cas',
      role: 'Rôle',
      team: 'Équipe',
      duration: 'Durée',
      stack: 'Stack',
      problem: 'Problème',
      need: 'Besoin',
      link: 'Projet',
      prev: 'Image précédente',
      next: 'Image suivante',
      constraints: 'Contraintes',
      decisions: 'Décisions',
      rejected: 'Écarté :',
      results: 'Résultats',
      retro: 'Retour d’expérience',
      related: 'Pour aller plus loin',
      outroTitle: 'Un problème similaire chez vous ?',
      outroCta: 'Discutons-en →',
      moreTitle: 'Envie d’en lire d’autres ?',
      moreCta: 'Voir les autres études de cas →',
    },
    method: {
      eyebrow: '// méthodologie',
      title: 'Quel fonctionnement ?',
      steps: [
        { title: 'Cadrer', body: 'Partir du problème utilisateur et de la contrainte métier, sans ignorer l’existant (technos, legacy) ni les compétences de l’équipe.' },
        { title: 'Décider et documenter', body: 'Comparer les options, écrire le choix et ce qu’on écarte, documenter avant de réécrire.' },
        { title: 'Livrer', body: 'Petits incréments en production, tests et CI automatisés. Commits atomiques, fonctionnels et non bloquants, pour des PR lisibles, y compris avec l’IA.' },
        { title: 'Mesurer et itérer', body: 'Mesurer ce qui est mesurable, vérifier la QA et s’assurer d’avoir bien répondu au client, puis itérer.' },
        { title: 'Transmettre', body: 'Faire monter l’équipe en compétence : pair programming, revues, documentation, standards communs.' },
      ],
      quote: [
        'Il est important de conserver de bonnes pratiques de développement, même avec l’IA.',
        'L’IA nous apporte souvent de bonnes réponses, mais l’*humain* apporte le chemin à ces réponses.',
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'À propos de moi',
      intro: 'Ce qu’il faut savoir sur mon parcours, ma façon de travailler et mes outils.',
      items: [
        {
          group: 'Profil',
          q: 'Qu’est-ce qu’un ingénieur produit, concrètement ?',
          a: 'Je participe à la conception fonctionnelle, je travaille avec le design et je réponds de l’effet du produit en production, pas seulement du ticket.',
        },
        {
          group: 'Profil',
          q: 'Quel est mon rapport au travail ?',
          a: 'J’aime travailler, et ça se voit dans ma façon de faire : je suis consciencieux, curieux et motivé. Le cadre et le rythme que le travail donne me conviennent, et me fixer des objectifs puis les atteindre compte beaucoup pour moi.\n\nJe travaille depuis très jeune, dans différents secteurs et à travers divers jobs étudiants pendant mes études, ce qui m’a transmis une vraie culture du travail.',
        },
        {
          group: 'Profil',
          q: 'Quelles langues est-ce que je parle ?',
          a: 'Français : langue maternelle. Anglais : niveau professionnel, équivalent B2 (je n’ai pas passé de test comme le TOEIC). Je lis et comprends l’anglais sans difficulté, mon travail technique se fait en anglais, et je communique sans problème à l’oral, avec un peu moins d’aisance qu’à l’écrit faute de pratique quotidienne.',
        },
        {
          group: 'Compétences',
          q: 'Quelles sont mes technologies principales ?',
          a: 'React et TypeScript côté front, Node.js (NestJS) et GraphQL côté back. Je pratique aussi le mobile (React Native, Flutter) et la livraison : CI/CD avec GitHub Actions, Docker, Git et tests avec Jest.',
        },
        {
          group: 'Compétences',
          q: 'Pourquoi full-stack, à dominante front-end ?',
          a: 'La valeur se joue à l’interface mais s’obtient avec une architecture saine. Je traverse toute la pile sans passer le relais.',
        },
        {
          group: 'Compétences',
          q: 'Sur quels types de projets est-ce que je travaille ?',
          a: 'Surtout des logiciels SaaS à forte complexité métier (ERP, IA, LegalTech), mais aussi des sites vitrines, comme celui-ci pensé pour le référencement, et des applications mobiles. Le périmètre change, la démarche reste la même : partir du besoin, décider, livrer.',
        },
        {
          group: 'Façon de travailler',
          q: 'Comment je fais mes choix techniques ?',
          a: 'Je pars du besoin, je compare au moins deux options et je note le compromis accepté. Chaque étude de cas montre ce raisonnement.',
        },
        {
          group: 'Façon de travailler',
          q: 'Autonomie ou travail en équipe ?',
          a: 'Les deux. Je sais cadrer et mener un sujet de bout en bout seul, mes projets personnels et la documentation de mes décisions en témoignent. Je sais aussi travailler en équipe, faire monter les collaborateurs en compétence et les encadrer : pair programming, revues de code, documentation et standards communs (Biome, CI) pour que l’équipe avance sans dépendre d’une seule personne.',
        },
        {
          group: 'Façon de travailler',
          q: 'Comment j’utilise l’IA dans mon travail ?',
          a: 'Je pratique l’IA au quotidien et je ne me limite pas à un outil : en entreprise, j’ai testé et comparé Claude Code, GitHub Copilot et Codex, puis documenté des recommandations et des bonnes pratiques d’usage. J’ai aussi expérimenté Ollama en instance locale pour faire tourner mes propres agents.\n\nMon outil principal est Claude Code, du début à la fin d’un projet. Je pars d’une maquette ou d’un POC, je décris le projet en mode plan, je relis et corrige le plan, puis j’implémente phase par phase : des commits atomiques (fonctionnels, non bloquants, courts) pour des PR faciles à relire, les tests concernés à chaque phase, une vérification globale et un bilan demandé à l’IA à la fin.\n\nUn CLAUDE.md global fixe mes règles (formatage, lint, git : l’IA ne pousse jamais rien) et chaque projet a le sien.\n\nJe ne lui fais jamais confiance à 100 % et je confronte ses propositions dès qu’elles sortent de mes connaissances.',
          link: { href: '/fr/projets/ia-workflow/', label: 'Lire l’étude de cas →' },
        },
        {
          group: 'Carrière',
          q: 'Quel est mon parcours en bref ?',
          a: `${YEARS} ans de développement, presque tous chez des éditeurs de logiciel. J’ai débuté en 2016 comme développeur full-stack sur un ERP, puis été développeur et chef de projet chez Clopinette (2017-2020), brièvement co-fondateur d’une société de développement (2021), ingénieur R&D sur un SaaS d’IA chez ZTO (2021-2024), puis ingénieur produit senior sur une plateforme SaaS LegalTech (2024-2026).`,
          link: { href: '/fr/#cv', label: 'Voir le parcours détaillé →' },
        },
        {
          group: 'Carrière',
          q: 'Quel poste est-ce que je recherche ?',
          a: 'Un poste d’ingénieur produit, d’ingénieur logiciel, de tech lead ou de développeur full-stack, où je participe aux décisions et à la réflexion sur le besoin produit, du début à la fin, tout en continuant à développer.\n\nEn présentiel ou hybride en Savoie et Haute-Savoie, en hybride autour de Lyon, en Suisse (Genève et zone frontalière), ou en remote partout en France.',
        },
        {
          group: 'Carrière',
          q: 'Quand suis-je disponible ?',
          a: 'Je suis disponible dès maintenant. Je cherche un contrat salarié et je prévois de me lancer ensuite en freelance.',
        },
      ],
    },
    resume: {
      eyebrow: '// parcours',
      title: 'Parcours professionnel',
      download: 'CV en PDF ↓',
      more: 'Voir plus d’expériences',
      education: {
        title: 'Parcours académique',
        rncpLabel: 'Fiche RNCP ↗',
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
                  'Gestion événementielle : organisation et pilotage de 4 tournois e-sport ouverts au grand public (100 participants et 1 000 € de cashprize par édition).',
                  'Animation de la vie étudiante : conception et coordination d’événements d’intégration et de cohésion tout au long de l’année.',
                  'Leadership et gestion : coordination d’une équipe, gestion des budgets, recherche de sponsors et communication.',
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
          role: 'Ingénieur Produit Senior',
          period: 'oct. 2024 — avr. 2026',
          location: 'Paris (75)',
          contract: 'CDI',
          workMode: 'Distanciel',
          type: 'Éditeur de logiciel SaaS, LegalTech (opérations juridiques)',
          project: 'Plateforme SaaS d’automatisation du juridique (contrats, contentieux, conformité), en monorepo',
          stack: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Apollo Client', 'Ant Design', 'PostgreSQL', 'Jest', 'Biome', 'GitHub Actions', 'Intégration continue', 'Docker', 'Claude Code', 'GitHub Copilot', 'Codex'],
          methods: ['Agile', 'Lean', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Authentification renforcée : mise en place du MFA (avec obligation par rôle), protection contre les tentatives de connexion répétées et verrouillage de comptes, invalidation des sessions, vérification des invitations.',
            'Authentification : retrait de l’email / mot de passe quand une autre méthode de connexion existe ; contribution à la refonte de la connexion OpenID (SSO).',
            'Refonte du modèle de rôles et permissions (ACL) : rôles créés à la volée, plus de 80 fonctionnalités personnalisables, regroupées par thématique métier.',
            'Parcours d’onboarding des utilisateurs : étapes et suivi de complétion.',
            'Packages partagés entre toutes les instances de la plateforme : client GraphQL avec typage et hooks générés depuis le schéma, utilitaires et composants communs.',
            'Référence qualité du projet : règles Biome personnalisées, maintenance et mises à jour de Biome (après avoir géré ESLint et Prettier), à l’initiative de l’équipe.',
            'Tests et livraison : mise en place de Jest sur plusieurs packages, configuration et Dockerfiles étoffés, refonte du CI/CD en étapes parallèles pour diviser par deux le temps de pipeline.',
            'Front : réorganisation du dashboard par fonctionnalités, montée vers Ant Design 6, enrichissement de la bibliothèque de composants.',
            'Intégrations IA dans la plateforme.',
            'Outils IA pour le développement : test et comparaison de Claude Code, GitHub Copilot et Codex, puis rédaction de documentations de recommandations et de bonnes pratiques d’usage.',
            'En équipe : refonte d’OpenID, modèle d’entités, création de plateforme, gestion des documents.',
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
          stack: ['JavaScript (ES6+)', 'Web Components', 'SCSS', 'Jinja', 'd3.js', 'WebRTC', 'Shepherd.js', 'Temporal', 'Smartlook', 'Figma', 'ESLint', 'stylelint', 'Python', 'PostgreSQL', 'SQLAlchemy'],
          methods: ['Agile', 'Daily meeting', 'Scrum', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Gestion des crédits : pages dédiées et composant de sélection (curseur de crédits).',
            'Back-office de facturation.',
            'Statistiques dynamiques : rapports de groupe et graphiques (histogrammes, camemberts, courbes) en d3.js.',
            'Visioconférence en WebRTC : réunions avec chat, enregistrement à distance ou en présentiel.',
            'Thème SCSS construit à partir des maquettes Figma : variables, classes génériques et composants, avec stylelint et prettier.',
            'Documentation dynamique du thème (showroom des composants) et web components maison : champs, sélecteurs, audio, graphiques.',
            'Authentification à deux facteurs.',
            'Parcours guidés (Shepherd.js), glisser-déposer, notifications en temps réel (SSE).',
            'Mise en place de Smartlook pour l’analyse des funnels, les cartes de chaleur, les métriques d’usage et les parcours utilisateurs, également utilisé pour le support ; données anonymisées et conformes au RGPD.',
            'Compatibilité navigateurs, administration des entreprises et des utilisateurs formés, interface traduite en 6 langues.',
            'Qualité du front : ESLint, stylelint, minification des sources.',
            'Suppression de jQuery au profit du JavaScript moderne natif (ES6+), et adoption de l’API Temporal pour les dates, via polyfill.',
            'Définition des fonctionnalités et des pages avec l’UI/UX designer ; mise en place d’une procédure de test de préproduction.',
            'Participation au back (Python) pour les nouvelles fonctionnalités et correction de bugs.',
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
          methods: ['Daily meeting', 'Kanban', 'Revue de code'],
          tasks: [
            'Prestation de service pour des clients : développement de modules PrestaShop (e-commerce).',
            'Analyse de besoin et analyse technique, rédaction de cahiers des charges.',
            'Développement, déploiement et maintenance du site de l’entreprise : Nuxt.js en SSR pour l’optimisation SEO, en architecture headless et Jamstack.',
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
          type: 'Éditeur de logiciel, filiale de l’enseigne Clopinette (clients : ses boutiques, puis ses franchisés)',
          project: 'Développement d’un ERP de gestion et d’un logiciel de caisse, from scratch',
          stack: ['Node.js', 'Express', 'Sequelize', 'MySQL', 'Vue.js', 'Vuex', 'Electron', 'Fomantic UI'],
          methods: ['Daily meeting', 'Agile', 'Kanban', 'Revue de code', 'Pair programming'],
          tasks: [
            'Développement d’un ERP interne from scratch, dès le démarrage : développeur principal du back-office (Vue.js en application de bureau avec Electron), définition des interfaces et des fonctionnalités, avec une forte participation à l’API.',
            'Écrans de gestion : composant de tableau commun (recherche, pagination, export), formulaires et fenêtres modales pour les produits, clients, fournisseurs, boutiques et entrepôts, fiche produit avec déclinaisons et prix calculés avec les taxes, lecture de codes-barres, interface en deux langues.',
            'API Node.js (Express, Sequelize, MySQL) : produits, déclinaisons, codes-barres, clients, commandes fournisseurs, import de données.',
            'Logiciel de caisse : développement et suivi, une fois passé chef de projet.',
            'Logiciel de gestion des contrats pour le service comptabilité : renouvellements, résiliations et alertes à échéance, à la place d’un suivi sous Excel.',
            'Nouvelle méthode de picking en entrepôt : outil d’impression automatique des documents de préparation de commandes (Electron, Node.js), routés vers la bonne imprimante.',
            'Rédaction de procédures et de documentation : procédure Git d’équipe (tickets, branches, commits, merge requests) et documentation utilisateur du back-office de 14 pages.',
            'Passage chef de projet à l’arrivée des alternants : encadrement de deux alternants, revue de code, mises en production (phase de test) de l’ERP et de la caisse, puis du picking.',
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
          methods: ['Daily meeting', 'Agile', 'Scrum', 'Kanban', 'Revue de code'],
          tasks: [
            'Analyse technique et fonctionnelle d’un outil d’import / export de produits et de commandes, intégré à l’ERP en place, pour échanger avec les fournisseurs et les plateformes.',
            'Maquettes en wireframes (Balsamiq), validées par le chef de projet et le responsable.',
            'Back-end en Ruby on Rails, développé en TDD : tests écrits avant le code.',
            'Import configurable : formats CSV, Excel et XML, séparateur et format réglables, correspondance des colonnes définie avant l’import.',
            'Traitement en arrière-plan : intégration de ce qui est valide, puis retour des erreurs ligne par ligne pour les corriger sans perdre l’import global.',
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
            'Maintenance informatique.',
            'Création d’un site intranet.',
          ],
        },
      ],
    },
    contact: {
      title: 'Parlons de votre produit',
      body: 'Un poste à pourvoir, un projet à cadrer ou l’envie d’échanger : l’email est le plus rapide.',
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
        `Full-stack product engineer (React, TypeScript, Node.js, GraphQL), ${YEARS} years on SaaS products with deep domain complexity. Case studies: problem, decisions, results. Based in Chambéry, France, remote or hybrid.`,
      homeLabel: 'Home',
    },
    nav: { cases: 'Case studies', method: 'Methodology', faq: 'FAQ', resume: 'Experience', contact: 'Contact me', cv: 'Résumé ↓', toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
    hero: {
      status: 'Open to opportunities',
      line1: 'Product engineer.',
      line2: 'From need to production.',
      statement: `Full-stack, ${YEARS} years on SaaS products with deep domain complexity. Autonomous on my own, at ease in a team: we frame, decide, ship, and measure the effect together.`,
      cta: 'Let’s talk about your product →',
      ctaCv: 'Download the résumé ↓',
      card: { name: 'Quentin Mouet', role: 'Product / full-stack software engineer – tech lead', age: `${AGE} years old`, exp: 'Experience', expValue: `${YEARS} years`, loc: 'Based in', locValue: 'Chambéry', locSub: 'Remote or hybrid' },
      stackGroups: [
        { label: 'Front-end', items: ['React', 'TypeScript', 'Custom components & design systems'] },
        { label: 'Back-end', items: ['Node.js', 'GraphQL', 'Express', 'Python'] },
        { label: 'Data', items: ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase'] },
        { label: 'Mobile', items: ['Flutter', 'React Native', 'Google Play Console', 'Apple Developer'] },
        { label: 'Delivery', items: ['Advanced Git', 'GitHub Actions', 'Docker', 'Jest', 'Biome'] },
        { label: 'AI', items: ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama'] },
        { label: 'Method & soft skills', items: ['Autonomy', 'Teamwork', 'Pair programming', 'Code review', 'Documentation'] },
      ],
    },
    cases: {
      eyebrow: '// case studies',
      title: 'A few concrete examples',
      intro: {
        lead: 'Two worlds:',
        pro: { label: 'Professional', text: 'missions in companies, under real constraints: an existing codebase, often legacy, and a team.' },
        perso: {
          label: 'Personal',
          text: 'projects I design and build on my own, from a personal need or curiosity to a finished product.',
        },
      },
      filterLabel: 'Filter case studies',
      filters: { all: 'All', pro: 'Professional', perso: 'Personal' },
      problem: 'Problem',
      read: 'Read the case study →',
      more: 'Show more case studies',
    },
    caseLabels: {
      back: '← All case studies',
      role: 'Role',
      team: 'Team',
      duration: 'Duration',
      stack: 'Stack',
      problem: 'Problem',
      need: 'Need',
      link: 'Project',
      prev: 'Previous image',
      next: 'Next image',
      constraints: 'Constraints',
      decisions: 'Decisions',
      rejected: 'Rejected:',
      results: 'Results',
      retro: 'Retrospective',
      related: 'Going further',
      outroTitle: 'A similar problem on your side?',
      outroCta: 'Let’s talk →',
      moreTitle: 'Want to read more?',
      moreCta: 'See the other case studies →',
    },
    method: {
      eyebrow: '// methodology',
      title: 'What’s it like to work with me?',
      steps: [
        { title: 'Frame', body: 'Start from the user problem and the business constraint, without ignoring the existing stack, legacy code and the team’s skills.' },
        { title: 'Decide and document', body: 'Compare the options, write down the choice and what was rejected, document before rewriting.' },
        { title: 'Ship', body: 'Small increments in production, automated tests and CI. Atomic, functional, non-blocking commits for readable PRs, with AI too.' },
        { title: 'Measure and iterate', body: 'Measure what can be measured, check QA and make sure the customer’s need was really met, then iterate.' },
        { title: 'Pass on', body: 'Help the team grow: pair programming, reviews, documentation, shared standards.' },
      ],
      quote: [
        'It is important to keep good development practices, even with AI.',
        'AI often gives us good answers, but *humans* bring the path to those answers.',
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'About me',
      intro: 'What to know about my background, the way I work and my tools.',
      items: [
        {
          group: 'Profile',
          q: 'What is a product engineer, exactly?',
          a: 'I take part in functional design, work with design, and own the product’s effect in production, not just the ticket.',
        },
        {
          group: 'Profile',
          q: 'What is my relationship with work?',
          a: 'I like to work, and it shows in the way I do it: I am conscientious, curious and motivated. I value the structure and rhythm that work brings, and setting goals and meeting them matters a lot to me.\n\nI have worked since a very young age, in different sectors and through various student jobs during my studies, which gave me a real work ethic.',
        },
        {
          group: 'Profile',
          q: 'Which languages do I speak?',
          a: 'French: native. English: professional level, roughly B2 (I have not taken a test such as TOEIC). I read and understand English with no difficulty, my technical work is done in English, and I get by comfortably when speaking, with slightly less ease than in writing as I practise it less day to day.',
        },
        {
          group: 'Skills',
          q: 'What are my main technologies?',
          a: 'React and TypeScript on the front end, Node.js (NestJS) and GraphQL on the back end. I also work on mobile (React Native, Flutter) and delivery: CI/CD with GitHub Actions, Docker, Git and testing with Jest.',
        },
        {
          group: 'Skills',
          q: 'Why full-stack with a front-end bias?',
          a: 'Value is created at the interface but delivered through sound architecture. I cover the whole stack without handing off.',
        },
        {
          group: 'Skills',
          q: 'What kinds of projects do I work on?',
          a: 'Mostly SaaS software with deep domain complexity (ERP, AI, LegalTech), but also showcase sites, like this one built for search ranking, and mobile apps. The scope changes, the approach stays the same: start from the need, decide, deliver.',
        },
        {
          group: 'Way of working',
          q: 'How do I make technical choices?',
          a: 'I start from the need, compare at least two options and write down the trade-off accepted. Every case study shows that reasoning.',
        },
        {
          group: 'Way of working',
          q: 'Autonomy or teamwork?',
          a: 'Both. I can frame and drive a topic end to end on my own, as my personal projects and the documentation of my decisions show. I also work well in a team, helping colleagues grow their skills and mentoring them: pair programming, code reviews, documentation and shared standards (Biome, CI) so the team moves forward without depending on one person.',
        },
        {
          group: 'Way of working',
          q: 'How do I use AI in my work?',
          a: 'I use AI daily and I am not tied to a single tool: in a company setting, I tested and compared Claude Code, GitHub Copilot and Codex, then documented recommendations and best practices for using them. I have also experimented with Ollama as a local instance to run my own agents.\n\nMy main tool is Claude Code, from start to finish of a project. I start from a mockup or a POC, describe the project in plan mode, review and correct the plan, then implement phase by phase: atomic commits (functional, non-blocking, short) for easy-to-review PRs, the relevant tests at each phase, an overall verification and a debrief requested from the AI at the end.\n\nA global CLAUDE.md sets my rules (formatting, lint, git: the AI never pushes anything) and each project has its own.\n\nI never trust it 100% and I cross-check its proposals whenever they go beyond what I know.',
          link: { href: '/en/work/ia-workflow/', label: 'Read the case study →' },
        },
        {
          group: 'Career',
          q: 'What is my background, in short?',
          a: `${YEARS} years of development, almost all at software vendors. I started in 2016 as a full-stack developer on an ERP, then was a developer and project lead at Clopinette (2017-2020), briefly co-founded a development company (2021), worked as an R&D engineer on an AI SaaS at ZTO (2021-2024), then as a senior product engineer on a LegalTech SaaS platform (2024-2026).`,
          link: { href: '/en/#cv', label: 'See the detailed experience →' },
        },
        {
          group: 'Career',
          q: 'What role am I looking for?',
          a: 'A role as product engineer, software engineer, tech lead or full-stack developer, where I take part in decisions and in thinking about the product need, from start to finish, while still writing code.\n\nOn site or hybrid in Savoie and Haute-Savoie, hybrid around Lyon, in Switzerland (Geneva and the border area), or remote anywhere in France.',
        },
        {
          group: 'Career',
          q: 'When am I available?',
          a: 'I am available now. I am looking for an employee contract and plan to go freelance afterwards.',
        },
      ],
    },
    resume: {
      eyebrow: '// experience',
      title: 'Professional experience',
      download: 'PDF résumé ↓',
      more: 'Show more experience',
      education: {
        title: 'Education',
        rncpLabel: 'RNCP record ↗',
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
                  'Pedagogical support and explaining complex concepts in simple terms.',
                ],
              },
              {
                title: 'President of the Student Union (BDE), previously a board member',
                tasks: [
                  'Event management: organised and ran 4 e-sport tournaments open to the public (100 participants and a €1,000 prize pool per edition).',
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
          role: 'Senior Product Engineer',
          period: 'Oct 2024 — Apr 2026',
          location: 'Paris (75)',
          contract: 'Permanent',
          workMode: 'Remote',
          type: 'SaaS software vendor, LegalTech (legal operations)',
          project: 'SaaS platform automating legal work (contracts, litigation, compliance), in a monorepo',
          stack: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'Apollo Client', 'Ant Design', 'PostgreSQL', 'Jest', 'Biome', 'GitHub Actions', 'Continuous integration', 'Docker', 'Claude Code', 'GitHub Copilot', 'Codex'],
          methods: ['Agile', 'Lean', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Stronger authentication: MFA (with per-role enforcement), protection against repeated login attempts and account locking, session invalidation, invitation verification.',
            'Authentication: removal of email / password when another sign-in method exists; contributed to the rework of OpenID sign-in (SSO).',
            'Rework of the roles and permissions model (ACL): roles created on the fly, 80+ customisable features grouped by business theme.',
            'User onboarding flow: steps and completion tracking.',
            'Packages shared across all platform instances: a GraphQL client with types and hooks generated from the schema, plus common utilities and components.',
            'Project quality reference: custom Biome rules, Biome maintenance and version upgrades (after owning ESLint and Prettier), adopted on the team’s initiative.',
            'Testing and delivery: Jest set up across several packages, extended configuration and Dockerfiles, CI/CD overhaul into parallel stages that halves pipeline time.',
            'Front-end: dashboard reorganised by feature, upgrade to Ant Design 6, extended component library.',
            'AI integrations in the platform.',
            'AI tools for development: tested and compared Claude Code, GitHub Copilot and Codex, then wrote documentation of recommendations and best practices for using them.',
            'As a team: OpenID rework, entity model, platform creation, document handling.',
          ],
        },
        {
          company: 'Zero to One Technology (ZTO)',
          role: 'R&D engineer',
          period: 'Sep 2021 — Aug 2024',
          location: 'Colombelles (14)',
          contract: 'Permanent',
          workMode: 'Hybrid',
          type: 'SaaS software vendor, AI for developing interpersonal skills',
          project: 'SaaS platform for training and conversation analysis, for enterprise clients',
          stack: ['JavaScript (ES6+)', 'Web Components', 'SCSS', 'Jinja', 'd3.js', 'WebRTC', 'Shepherd.js', 'Temporal', 'Smartlook', 'Figma', 'ESLint', 'stylelint', 'Python', 'PostgreSQL', 'SQLAlchemy'],
          methods: ['Agile', 'Daily meeting', 'Scrum', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Credits management: dedicated pages and a selection component (credits slider).',
            'Billing back-office.',
            'Dynamic statistics: group reports and charts (histograms, pie charts, curves) built with d3.js.',
            'WebRTC video conferencing: meetings with chat, remote or in-person recording.',
            'SCSS theme built from the Figma mock-ups: variables, generic classes and components, with stylelint and prettier.',
            'Dynamic theme documentation (component showroom) and in-house web components: inputs, selects, audio, charts.',
            'Two-factor authentication.',
            'Guided tours (Shepherd.js), drag and drop, real-time notifications (SSE).',
            'Smartlook set up for funnel analysis, heatmaps, usage metrics and user journeys, also used for support; data anonymised and GDPR-compliant.',
            'Browser compatibility, administration of companies and trained users, interface translated into 6 languages.',
            'Front-end quality: ESLint, stylelint, source minification.',
            'Removal of jQuery in favour of native modern JavaScript (ES6+), and adoption of the Temporal API for dates, through a polyfill.',
            'Feature and page definition with the UI/UX designer; pre-production test procedure.',
            'Back-end work (Python) on new features and bug fixing.',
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
          methods: ['Daily meeting', 'Kanban', 'Code review'],
          tasks: [
            'Service work for clients: development of PrestaShop modules (e-commerce).',
            'Needs analysis and technical analysis, writing of specifications.',
            'Development, deployment and maintenance of the company website: Nuxt.js with SSR for SEO, using a headless and Jamstack architecture.',
            'Development of internal mobile apps and one for a client in React Native.',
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
          methods: ['Daily meeting', 'Agile', 'Kanban', 'Code review', 'Pair programming'],
          tasks: [
            'Development of an in-house ERP from scratch, from day one: lead developer of the back office (Vue.js as a desktop app with Electron), definition of interfaces and features, with heavy involvement in the API.',
            'Management screens: shared table component (search, pagination, export), forms and modals for products, customers, suppliers, shops and warehouses, product form with variations and prices computed with taxes, barcode scanning, two-language interface.',
            'Node.js API (Express, Sequelize, MySQL): products, variations, barcodes, customers, supplier orders, data import.',
            'Point-of-sale software: development and follow-up, once I became project lead.',
            'Contract management software for the accounting team: renewals, terminations and due-date alerts, replacing an Excel-based follow-up.',
            'New warehouse picking method: a tool that automatically prints order-preparation documents (Electron, Node.js), routed to the right printer.',
            'Writing procedures and documentation: a team Git procedure (tickets, branches, commits, merge requests) and a 14-page user guide for the back office.',
            'Moved to project lead when the apprentices joined: led two apprentices, code review, test-phase production releases of the ERP and the point-of-sale, then of picking.',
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
          methods: ['Daily meeting', 'Agile', 'Scrum', 'Kanban', 'Code review'],
          tasks: [
            'Technical and functional analysis of an import / export tool for products and orders, integrated into the existing ERP, to exchange data with suppliers and platforms.',
            'Wireframe mock-ups (Balsamiq), validated by the project lead and the manager.',
            'Back-end in Ruby on Rails, built with TDD: tests written before the code.',
            'Configurable import: CSV, Excel and XML formats, adjustable separator and format, column mapping defined before the import.',
            'Background processing: valid data is integrated, then line-by-line errors are returned so they can be fixed without losing the overall import.',
            'Front-end: all views and pages in Ember.js.',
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
            'IT maintenance.',
            'Building an intranet website.',
          ],
        },
      ],
    },
    contact: {
      title: 'Let’s talk about your product',
      body: 'An open role, a project to scope, or just a chat: email is the fastest way to reach me.',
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

export const CASES_PATH: Record<Lang, string> = { fr: 'projets', en: 'work' };
