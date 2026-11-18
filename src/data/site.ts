export type Lang = 'fr' | 'en';

export interface Experience {
  company: string;
  role: string;
  period: string;
  context: string;
}

export interface SiteContent {
  meta: { title: string; description: string; homeLabel: string };
  nav: { cases: string; method: string; faq: string; contact: string; toDark: string; toLight: string };
  hero: {
    status: string;
    line1: string;
    line2: string;
    statement: string;
    cta: string;
    ctaCases: string;
    cv: string;
    card: { exp: string; expValue: string; teams: string; teamsValue: string; stack: string };
    stack: string[];
  };
  cases: { eyebrow: string; title: string; problem: string; decision: string; result: string; read: string };
  caseLabels: {
    back: string;
    role: string;
    team: string;
    duration: string;
    stack: string;
    problem: string;
    constraints: string;
    decisions: string;
    rejected: string;
    results: string;
    retro: string;
    outroTitle: string;
    outroCta: string;
  };
  method: { eyebrow: string; title: string; steps: { title: string; body: string }[] };
  faq: { eyebrow: string; title: string; intro: string; items: { q: string; a: string }[] };
  resume: { eyebrow: string; title: string; download: string; items: Experience[] };
  contact: { title: string; body: string; name: string; message: string; send: string };
  footer: string;
}

export const SITE: Record<Lang, SiteContent> = {
  fr: {
    meta: {
      title: 'Quentin Mouet — Ingénieur produit full-stack',
      description:
        "Ingénieur produit full-stack (React, TypeScript, Node.js, GraphQL), 8 ans sur des SaaS à forte complexité métier. Études de cas : problème, décisions, résultats. Basé à Chambéry, remote ou hybride.",
      homeLabel: 'Accueil',
    },
    nav: { cases: 'Études de cas', method: 'Méthode', faq: 'FAQ', contact: 'Me contacter', toDark: 'Passer en thème sombre', toLight: 'Passer en thème clair' },
    hero: {
      status: 'Ouvert aux opportunités',
      line1: 'Ingénieur produit.',
      line2: 'Du besoin à la prod.',
      statement:
        'Full-stack, 8 ans sur des SaaS à forte complexité métier. Je cadre, je décide, je livre, et je mesure l’effet.',
      cta: 'Discutons de votre produit →',
      ctaCases: 'Voir les études de cas',
      cv: 'CV ↓',
      card: { exp: 'Expérience', expValue: '8 ans', teams: 'Équipes produit', teamsValue: '4', stack: 'Stack' },
      stack: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'React Native'],
    },
    cases: {
      eyebrow: '// études de cas',
      title: 'Problème, décisions, résultats',
      problem: 'Problème',
      decision: 'Décision',
      result: 'Résultat',
      read: 'Lire l’étude de cas →',
    },
    caseLabels: {
      back: '← Toutes les études de cas',
      role: 'Rôle',
      team: 'Équipe',
      duration: 'Durée',
      stack: 'Stack',
      problem: 'Problème',
      constraints: 'Contraintes',
      decisions: 'Décisions',
      rejected: 'Écarté :',
      results: 'Résultats',
      retro: 'Retour d’expérience',
      outroTitle: 'Un problème similaire chez vous ?',
      outroCta: 'Discutons-en →',
    },
    method: {
      eyebrow: '// méthode',
      title: 'Comment je travaille',
      steps: [
        { title: 'Cadrer', body: 'Partir du problème utilisateur et de la contrainte métier, pas de la techno.' },
        { title: 'Décider', body: 'Comparer les options, documenter le choix et ce qu’on écarte.' },
        { title: 'Livrer', body: 'Petits incréments en production, revues de code, peer programming.' },
        { title: 'Mesurer', body: 'Observer l’effet réel pour l’utilisateur, puis itérer.' },
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'Pourquoi me recruter ?',
      intro: 'Les réponses directes aux questions des recruteurs et des équipes produit.',
      items: [
        {
          q: 'Qu’est-ce qu’un ingénieur produit, concrètement ?',
          a: 'Je participe à la conception fonctionnelle, je travaille avec le design et je réponds de l’effet du produit en production, pas seulement du ticket.',
        },
        {
          q: 'Pourquoi full-stack, à dominante front-end ?',
          a: 'La valeur se joue à l’interface mais s’obtient avec une architecture saine. Je traverse toute la pile sans passer le relais.',
        },
        {
          q: 'Comment je fais mes choix techniques ?',
          a: 'Je pars du besoin, je compare au moins deux options et je note le compromis accepté. Chaque étude de cas montre ce raisonnement.',
        },
        {
          q: 'Quel environnement me convient le mieux ?',
          a: 'Startups et scale-ups SaaS, produits à forte complexité métier, en remote ou hybride autour de Chambéry.',
        },
        { q: 'Quand suis-je disponible ?', a: '[à compléter : date de disponibilité, type de contrat]' },
      ],
    },
    resume: {
      eyebrow: '// parcours',
      title: 'Parcours',
      download: 'CV en PDF ↓',
      items: [
        { company: 'Alf', role: 'Ingénieur logiciel', period: '2024 — 2026', context: 'Startup SaaS · Remote · GraphQL, monorepo, CI/CD' },
        { company: 'ZTO Technology', role: 'Ingénieur R&D', period: '2021 — 2024', context: 'Scale-up SaaS · Grands comptes · facturation, dashboards, visioconférence' },
        { company: 'MB Development', role: 'Co-fondateur', period: '2021', context: 'Studio web & mobile' },
        { company: 'Clopinette', role: 'Développeur front-end / Chef de projet', period: '2017 — 2020', context: 'ERP et logiciel de caisse from scratch' },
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
        'Full-stack product engineer (React, TypeScript, Node.js, GraphQL), 8 years on SaaS products with deep domain complexity. Case studies: problem, decisions, results. Based in Chambéry, France, remote or hybrid.',
      homeLabel: 'Home',
    },
    nav: { cases: 'Case studies', method: 'Method', faq: 'FAQ', contact: 'Contact me', toDark: 'Switch to dark theme', toLight: 'Switch to light theme' },
    hero: {
      status: 'Open to opportunities',
      line1: 'Product engineer.',
      line2: 'From need to production.',
      statement:
        'Full-stack, 8 years on SaaS products with deep domain complexity. I frame, decide, ship, and measure the effect.',
      cta: 'Let’s talk about your product →',
      ctaCases: 'See the case studies',
      cv: 'Résumé ↓',
      card: { exp: 'Experience', expValue: '8 years', teams: 'Product teams', teamsValue: '4', stack: 'Stack' },
      stack: ['React', 'TypeScript', 'Node.js', 'GraphQL', 'React Native'],
    },
    cases: {
      eyebrow: '// case studies',
      title: 'Problem, decisions, results',
      problem: 'Problem',
      decision: 'Decision',
      result: 'Result',
      read: 'Read the case study →',
    },
    caseLabels: {
      back: '← All case studies',
      role: 'Role',
      team: 'Team',
      duration: 'Duration',
      stack: 'Stack',
      problem: 'Problem',
      constraints: 'Constraints',
      decisions: 'Decisions',
      rejected: 'Rejected:',
      results: 'Results',
      retro: 'Retrospective',
      outroTitle: 'A similar problem on your side?',
      outroCta: 'Let’s talk →',
    },
    method: {
      eyebrow: '// method',
      title: 'How I work',
      steps: [
        { title: 'Frame', body: 'Start from the user problem and the business constraint, not the technology.' },
        { title: 'Decide', body: 'Compare the options, document the choice and what was rejected.' },
        { title: 'Ship', body: 'Small increments in production, code reviews, peer programming.' },
        { title: 'Measure', body: 'Observe the real effect for the user, then iterate.' },
      ],
    },
    faq: {
      eyebrow: '// faq',
      title: 'Why hire me?',
      intro: 'Straight answers to the questions recruiters and product teams ask.',
      items: [
        {
          q: 'What is a product engineer, exactly?',
          a: 'I take part in functional design, work with design, and own the product’s effect in production, not just the ticket.',
        },
        {
          q: 'Why full-stack with a front-end bias?',
          a: 'Value is created at the interface but delivered through sound architecture. I cover the whole stack without handing off.',
        },
        {
          q: 'How do I make technical choices?',
          a: 'I start from the need, compare at least two options and write down the trade-off accepted. Every case study shows that reasoning.',
        },
        {
          q: 'What environment suits me best?',
          a: 'SaaS startups and scale-ups, products with deep domain complexity, remote or hybrid around Chambéry.',
        },
        { q: 'When am I available?', a: '[to fill in: availability date, contract type]' },
      ],
    },
    resume: {
      eyebrow: '// résumé',
      title: 'Résumé',
      download: 'PDF résumé ↓',
      items: [
        { company: 'Alf', role: 'Software engineer', period: '2024 — 2026', context: 'SaaS startup · Remote · GraphQL, monorepo, CI/CD' },
        { company: 'ZTO Technology', role: 'R&D engineer', period: '2021 — 2024', context: 'SaaS scale-up · Enterprise clients · billing, dashboards, video conferencing' },
        { company: 'MB Development', role: 'Co-founder', period: '2021', context: 'Web & mobile studio' },
        { company: 'Clopinette', role: 'Front-end developer / Project lead', period: '2017 — 2020', context: 'ERP and point-of-sale built from scratch' },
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
