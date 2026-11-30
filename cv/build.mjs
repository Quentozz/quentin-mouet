// Maquettes du CV, 1 page FR et EN : node cv/build.mjs
// Sortie : cv/out/cv-{fr|en}-{v2|v3}.{html,pdf,jpg}
// v2 : profil et formation dans la colonne principale, références à gauche
// v3 : profil et formation à gauche, références après les expériences
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { LONG } from './long.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, 'out');
mkdirSync(out, { recursive: true });
const qr = readFileSync(join(here, 'assets/qr.svg'), 'utf8').replace(/<\?xml.*?\?>/, '');

const YEARS = new Date().getFullYear() - 2016;
const AGE = (() => { const n = new Date(); return n.getFullYear() - 1995 - (n < new Date(n.getFullYear(), 10, 8) ? 1 : 0); })();

// ------------------------------------------------------------ contenu
const C = {
  fr: {
    lang: 'fr',
    role: 'Ingénieur produit full-stack',
    aim: 'Ingénieur logiciel · Développeur full-stack, voire tech lead',
    aim3: 'Ingénieur logiciel · Tech lead',
    phone: '',
    h: { profile: 'Profil', exp: 'Expériences', skills: 'Compétences', edu: 'Formation', lang: 'Langues', info: 'Informations', ref: 'Références' },
    profile: `${YEARS} ans sur des SaaS à forte complexité métier (ERP, IA, LegalTech). Je cadre, je décide, je livre et je mesure l’effet, seul ou en équipe, du besoin à la production.`,
    skills: [
      ['Front-end', ['React', 'TypeScript', 'Design systems', 'Web Components']],
      ['Back-end', ['Node.js', 'REST', 'GraphQL', 'Express', 'Python']],
      ['Données', ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase']],
      ['Mobile', ['Flutter', 'React Native']],
      ['Livraison', ['Git', 'GitHub Actions', 'Docker', 'Jest', 'Biome']],
      ['IA', ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama']],
      ['Méthode', ['Autonomie', 'Esprit d’équipe', 'Pair programming', 'Revue de code', 'Documentation']],
    ],
    langs: [['Français', 'langue maternelle'], ['Anglais', 'professionnel (B2)']],
    info: [
      ['Né le', `08/11/1995 (${AGE} ans)`],
      ['Nationalité', 'Française'],
      ['Permis', 'B, véhiculé'],
      ['Lieu', 'Chambéry (73)'],
      ['Mobilité', 'Remote ou hybride (Savoie, Haute-Savoie, Lyon, Genève)'],
      ['Disponibilité', 'Immédiate, CDI'],
    ],
    ref: { name: 'Jean-Guillaume Buret', l1: 'Ancien CTPO chez Alf', l2: 'Co-fondateur et ancien CTO de Najar.ai (ex Welii)', link: 'linkedin.com/in/jgburet', fake: '', more: 'Autres références sur demande.' },
    edu: { school: 'SUPINFO, campus de Caen', title: 'Expert en informatique et systèmes d’information, niveau 7 (Bac+5)', period: '2014 — 2019', extra: 'Formateur certifié (SCT). Président du BDE : 4 tournois e-sport de 100 participants.', extra3: 'Formateur certifié (SCT). Président du BDE.' },
    jobs: [
      {
        co: 'Alf', role: 'Ingénieur produit senior', period: 'oct. 2024 — avr. 2026', meta: 'Paris · distanciel · Éditeur SaaS LegalTech',
        bullets: [
          'Intégration de plusieurs **fournisseurs d’IA** (Mistral, Claude, ChatGPT, Grok) dans l’application, avec le contexte des données de l’utilisateur.',
          'Sécurité des comptes : **MFA** obligatoire selon le rôle, verrouillage, contribution à la refonte du SSO OpenID.',
          'Refonte des **rôles et permissions** : une soixantaine de permissions configurables.',
          'Packages partagés en monorepo : client GraphQL, types et hooks générés depuis le schéma.',
          'Refonte du CI/CD en étapes parallèles : temps de pipeline **divisé par deux**.',
          'Biome mis en place à l’initiative du CTPO, puis repris en main (amélioration, maintenance) ; comparatif Claude Code, Copilot, Codex.',
        ],
        tags: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'PostgreSQL', 'Docker'],
      },
      {
        co: 'ZTO', role: 'Ingénieur R&D', period: 'sept. 2021 — août 2024', meta: 'Colombelles · hybride · Éditeur SaaS d’IA, compétences relationnelles',
        bullets: [
          'Visioconférence **WebRTC** avec enregistrement, statistiques dynamiques en **d3.js**.',
          'Thème SCSS issu des maquettes Figma et **web components maison** ; interface en **6 langues**, 2FA.',
          'Back-office de facturation et de crédits ; participation au back-end Python.',
          'Modernisation du front et analyse d’usage (Smartlook, conforme RGPD).',
        ],
        tags: ['JavaScript ES6+', 'Web Components', 'SCSS', 'd3.js', 'Python'],
      },
      {
        co: 'MB Development', role: 'Co-fondateur', period: 'janv. — sept. 2021', meta: 'Caen · Société de développement',
        bullets: ['Modules PrestaShop, site de l’entreprise en Nuxt.js SSR (SEO), applications React Native.'],
        tags: ['Nuxt.js', 'React Native', 'PrestaShop'],
      },
      {
        co: 'Clopinette', role: 'Développeur full-stack, puis chef de projet', period: 'juil. 2017 — nov. 2020', meta: 'Caen · Éditeur de logiciel (ERP, caisse)',
        bullets: [
          '**ERP** développé de zéro : développeur principal du back-office (Vue.js, Electron) et de l’API Node.js.',
          'Outils métier : gestion des contrats **à la place d’Excel**, picking en entrepôt avec impression automatique.',
          'Chef de projet : encadrement de deux alternants, revues de code, mises en production.',
        ],
        tags: ['Vue.js', 'Node.js', 'Express', 'Electron'],
      },
      { co: 'IN Concept', role: 'Développeur full-stack', period: 'juil. 2016 — juin 2017', meta: 'Cairon · ERP pour grossistes en pièces automobiles · outil d’import / export, Ruby on Rails en TDD, Ember.js', bullets: [], tags: [] },
      { co: 'CREFOR Haute-Normandie', role: 'Stagiaire', period: 'sept. — oct. 2015', meta: 'Rouen · Carif-Oref · intranet sous Drupal 7', bullets: [], tags: [] },
    ],
    more: { title: 'Plus de détails', sub: 'Projets personnels et études de cas détaillées : problème, décisions, résultats.', url: 'quentin-mouet.dev' },
  },
  en: {
    lang: 'en',
    role: 'Full-stack product engineer',
    aim: 'Software engineer · Full-stack developer, even tech lead',
    aim3: 'Software engineer · Tech lead',
    phone: '',
    h: { profile: 'Profile', exp: 'Experience', skills: 'Skills', edu: 'Education', lang: 'Languages', info: 'Details', ref: 'References' },
    profile: `${YEARS} years on SaaS products with deep domain complexity (ERP, AI, LegalTech). I frame, decide, ship and measure the effect, on my own or in a team, from need to production.`,
    skills: [
      ['Front-end', ['React', 'TypeScript', 'Design systems', 'Web Components']],
      ['Back-end', ['Node.js', 'REST', 'GraphQL', 'Express', 'Python']],
      ['Data', ['PostgreSQL', 'MySQL', 'Supabase', 'Firebase']],
      ['Mobile', ['Flutter', 'React Native']],
      ['Delivery', ['Git', 'GitHub Actions', 'Docker', 'Jest', 'Biome']],
      ['AI', ['Claude Code', 'GitHub Copilot', 'Codex', 'Ollama']],
      ['Method', ['Autonomy', 'Team spirit', 'Pair programming', 'Code review', 'Documentation']],
    ],
    langs: [['French', 'native'], ['English', 'professional (B2)']],
    info: [
      ['Born', `8 Nov 1995 (${AGE})`],
      ['Nationality', 'French'],
      ['Licence', 'B, own car'],
      ['Based in', 'Chambéry, France'],
      ['Mobility', 'Remote or hybrid (Savoie, Haute-Savoie, Lyon, Geneva)'],
      ['Availability', 'Now, permanent contract'],
    ],
    ref: { name: 'Jean-Guillaume Buret', l1: 'Former CTPO at Alf', l2: 'Co-founder and former CTO of Najar.ai (formerly Welii)', link: 'linkedin.com/in/jgburet', fake: '', more: 'Other references on request.' },
    edu: { school: 'SUPINFO, Caen campus', title: 'Expert in IT and information systems, level 7 (Master’s equivalent)', period: '2014 — 2019', extra: 'SUPINFO Certified Trainer (SCT). President of the Student Union: 4 e-sport tournaments of 100 players.', extra3: 'SUPINFO Certified Trainer (SCT). President of the Student Union.' },
    jobs: [
      {
        co: 'Alf', role: 'Senior product engineer', period: 'Oct 2024 — Apr 2026', meta: 'Paris · remote · LegalTech SaaS vendor',
        bullets: [
          'Integrated several **AI providers** (Mistral, Claude, ChatGPT, Grok) into the app, with the context of the user’s data.',
          'Account security: **MFA** enforced per role, lock-out, contributed to the OpenID SSO rework.',
          'Overhauled **roles and permissions**: around sixty configurable permissions.',
          'Shared monorepo packages: GraphQL client, types and hooks generated from the schema.',
          'Rebuilt CI/CD into parallel stages: pipeline time **halved**.',
          'Biome introduced at the CTPO’s initiative, then taken over (improvement, maintenance); Claude Code, Copilot, Codex comparison.',
        ],
        tags: ['React', 'TypeScript', 'GraphQL', 'Node.js', 'PostgreSQL', 'Docker'],
      },
      {
        co: 'ZTO', role: 'R&D engineer', period: 'Sep 2021 — Aug 2024', meta: 'Colombelles · hybrid · AI SaaS vendor, interpersonal skills',
        bullets: [
          '**WebRTC** video conferencing with recording, dynamic statistics in **d3.js**.',
          'SCSS theme built from Figma mock-ups and **in-house web components**; interface in **6 languages**, 2FA.',
          'Billing and credits back-office; contributions to the Python back-end.',
          'Front-end modernisation and usage analytics (Smartlook, GDPR-compliant).',
        ],
        tags: ['JavaScript ES6+', 'Web Components', 'SCSS', 'd3.js', 'Python'],
      },
      {
        co: 'MB Development', role: 'Co-founder', period: 'Jan — Sep 2021', meta: 'Caen · Software development company',
        bullets: ['PrestaShop modules, company site in Nuxt.js SSR (SEO), React Native apps.'],
        tags: ['Nuxt.js', 'React Native', 'PrestaShop'],
      },
      {
        co: 'Clopinette', role: 'Full-stack developer, then project lead', period: 'Jul 2017 — Nov 2020', meta: 'Caen · Software vendor (ERP, point of sale)',
        bullets: [
          '**ERP** built from scratch: lead developer of the back office (Vue.js, Electron) and of the Node.js API.',
          'Business tools: contract management **replacing Excel**, warehouse picking with automatic printing.',
          'Project lead: led two apprentices, code reviews, production releases.',
        ],
        tags: ['Vue.js', 'Node.js', 'Express', 'Electron'],
      },
      { co: 'IN Concept', role: 'Full-stack developer', period: 'Jul 2016 — Jun 2017', meta: 'Cairon · ERP for car-parts wholesalers · import / export tool, Ruby on Rails with TDD, Ember.js', bullets: [], tags: [] },
      { co: 'CREFOR Haute-Normandie', role: 'Intern', period: 'Sep — Oct 2015', meta: 'Rouen · Regional employment body · intranet with Drupal 7', bullets: [], tags: [] },
    ],
    more: { title: 'More details', sub: 'Personal projects and detailed case studies: problem, decisions, results.', url: 'quentin-mouet.dev' },
  },
};

// ------------------------------------------------------------ rendu
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const fmt = (s, lang) => {
  let t = esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  if (lang === 'fr') t = t.replace(/ ([:;?!»])/g, '\u00A0$1').replace(/« /g, '«\u00A0').replace(/(\d) (\d{3})/g, '$1\u00A0$2').replace(/ €/g, '\u00A0€');
  return t;
};

const css = `
@font-face{font-family:'Inter Tight';font-weight:600;src:url('../../node_modules/@fontsource/inter-tight/files/inter-tight-latin-600-normal.woff2')}
@font-face{font-family:'Inter Tight';font-weight:700;src:url('../../node_modules/@fontsource/inter-tight/files/inter-tight-latin-700-normal.woff2')}
@font-face{font-family:'Inter';font-weight:400;src:url('../../node_modules/@fontsource/inter/files/inter-latin-400-normal.woff2')}
@font-face{font-family:'Inter';font-weight:500;src:url('../../node_modules/@fontsource/inter/files/inter-latin-500-normal.woff2')}
@font-face{font-family:'Inter';font-weight:600;src:url('../../node_modules/@fontsource/inter/files/inter-latin-600-normal.woff2')}
@font-face{font-family:'JetBrains Mono';font-weight:400;src:url('../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2')}
@font-face{font-family:'JetBrains Mono';font-weight:500;src:url('../../node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2')}
:root{--bg:#f5f7f3;--fg:#10201a;--muted:#4a5a50;--line:#dfe6de;--accent:#2d7044;--soft:#e8f1ea;--soft-ink:#24583a;--dark:#10201a;--dark-ink:#e6eee8;--dark-muted:#a3b3a8;--lime:#6cc58a}
@page{size:A4;margin:0}
*{box-sizing:border-box;margin:0;padding:0}
html,body{background:#cfd4ce}
body{font-family:'Inter',system-ui,sans-serif;color:var(--fg);font-size:8.1pt;line-height:1.36;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;background:var(--bg);margin:0 auto;display:flex;flex-direction:column;overflow:hidden}
@media print{html,body{background:none}}
.mono{font-family:'JetBrains Mono',ui-monospace,monospace}
header{display:flex;align-items:center;gap:6mm;padding:6mm 11mm 4mm 11mm;height:37mm}
header img{width:25mm;height:25mm;border-radius:50%;object-fit:cover;border:.3mm solid var(--line);background:var(--soft);flex:none}
header .id{flex:1}
header h1{font:700 27pt/1 'Inter Tight',sans-serif;letter-spacing:-.03em}
header .role{font:700 13.5pt/1.2 'Inter Tight',sans-serif;color:var(--accent);margin-top:2mm}
header .aim{font:600 9.6pt/1.3 'Inter Tight',sans-serif;color:var(--muted);margin-top:.8mm}
header .contact{font-size:7.1pt;line-height:1.85;text-align:right;color:var(--muted)}
.cols{flex:1;display:grid;grid-template-columns:60mm 1fr;min-height:0}
aside{background:var(--dark);color:var(--dark-ink);padding:5mm 6mm 5mm 11mm}
aside h2,main h2{font:500 6.8pt 'JetBrains Mono',monospace;letter-spacing:.14em;text-transform:uppercase}
aside h2{color:var(--lime);margin-bottom:1.8mm}
main h2{color:var(--accent);margin-bottom:2.4mm}
aside section{margin-bottom:3.8mm}
.sk{margin-bottom:1.1mm}.sk small{display:block;font:400 5.9pt 'JetBrains Mono',monospace;color:var(--dark-muted);text-transform:uppercase;letter-spacing:.1em;margin-bottom:.5mm}
.chips{display:flex;flex-wrap:wrap;gap:.9mm}
.chips span{font:400 6.5pt 'JetBrains Mono',monospace;background:#1e302a;color:var(--dark-ink);padding:.55mm 1.8mm;border-radius:2mm}
.kv{display:grid;grid-template-columns:17mm 1fr;gap:.5mm 1.5mm;font-size:7.6pt;margin-bottom:1.1mm;line-height:1.3}
.kv i{font:400 6.1pt 'JetBrains Mono',monospace;font-style:normal;color:var(--dark-muted);padding-top:.5mm}
.lg{display:grid;grid-template-columns:17mm 1fr;gap:0 1.5mm;font-size:7.8pt;margin-bottom:.8mm}.lg i{font:400 6.1pt 'JetBrains Mono',monospace;font-style:normal;color:var(--dark-muted);padding-top:.5mm}
.ref{border:.35mm dashed #3f5a4b;border-radius:2.5mm;padding:2.6mm 3mm}
.ref b{font:700 9.4pt 'Inter Tight',sans-serif;display:block;margin-bottom:.8mm}
.ref p{font-size:7.1pt;color:var(--dark-muted);line-height:1.35}
.ref .l{font:400 6.2pt 'JetBrains Mono',monospace;color:var(--lime);margin-top:1mm;word-break:break-all}
.ref .f{font:400 5.6pt 'JetBrains Mono',monospace;letter-spacing:.12em;color:var(--dark-muted);margin-top:1.3mm}
.refmore{font-size:7pt;color:var(--dark-muted);margin-top:1.6mm}
main{padding:5mm 11mm 0 8mm;display:flex;flex-direction:column}
.profile{font-size:8.7pt;line-height:1.45;margin-bottom:3.6mm}
.job{margin-bottom:2.5mm;break-inside:avoid}
.job .top{display:flex;justify-content:space-between;align-items:baseline;gap:3mm}
.job h3{font:700 10pt 'Inter Tight',sans-serif}.job h3 span{font-weight:600;color:var(--muted)}
.job .when{font:400 6.5pt 'JetBrains Mono',monospace;color:var(--accent);white-space:nowrap}
.job .meta{font-size:7.3pt;color:var(--muted);margin:.2mm 0 1mm}
.job ul{list-style:none}
.job li{position:relative;padding-left:3.3mm;margin-bottom:.55mm}
.job li::before{content:'';position:absolute;left:.3mm;top:1.45mm;width:1.2mm;height:1.2mm;border-radius:50%;background:var(--accent)}
.job .tags{display:flex;flex-wrap:wrap;gap:.9mm;margin-top:1.1mm}
.job .tags span{font:400 6.3pt 'JetBrains Mono',monospace;background:var(--soft);color:var(--soft-ink);padding:.5mm 1.8mm;border-radius:2mm}
.job.mini{margin-bottom:2.1mm}.job.mini h3{font-size:9.2pt}
.edu{margin-top:1.4mm;margin-bottom:4mm}
.edu b{font:700 9.6pt 'Inter Tight',sans-serif}
.edu p{font-size:7.5pt;color:var(--muted)}
.edu .y{font:400 6.5pt 'JetBrains Mono',monospace;color:var(--accent)}
.refm{margin-top:1.6mm;margin-bottom:3.6mm;border:.35mm dashed #9fb8a8;border-radius:3mm;padding:2.6mm 3.6mm;display:grid;grid-template-columns:auto 1fr;gap:0 5mm;align-items:center}
.refm b{font:700 9.6pt 'Inter Tight',sans-serif;display:block}
.refm p{font-size:7.4pt;color:var(--muted);line-height:1.35}
.refm .l{font:400 6.4pt 'JetBrains Mono',monospace;color:var(--accent);margin-top:.6mm}
.refm .f{font:400 5.6pt 'JetBrains Mono',monospace;letter-spacing:.12em;color:var(--muted);text-align:right}
.refm .r{text-align:right}
.sbedu b{font:700 9.2pt 'Inter Tight',sans-serif;display:block;line-height:1.25}
.sbedu p{font-size:7.3pt;color:var(--dark-muted);margin-top:.6mm;line-height:1.35}
.sbedu .y{font:400 6.2pt 'JetBrains Mono',monospace;color:var(--lime)}
.sbprofile{font-size:7.9pt;line-height:1.42;color:var(--dark-ink)}
.stk{margin-top:1.3mm;font:400 6.1pt/1.55 'JetBrains Mono',monospace;background:var(--soft);color:var(--soft-ink);padding:.8mm 2mm;border-radius:1.4mm}
.mth{font-size:6.9pt;color:var(--muted);margin-top:.9mm}.mth b{font-weight:600}
.hdr2{display:flex;align-items:baseline;justify-content:space-between;padding:7mm 11mm 3.5mm;height:17mm;border-bottom:.3mm solid var(--line)}
.hdr2 b{font:700 15pt 'Inter Tight',sans-serif;letter-spacing:-.02em}.hdr2 span{font:600 9.6pt 'Inter Tight',sans-serif;color:var(--accent);margin-left:3mm}.hdr2 i{font:400 6.8pt 'JetBrains Mono',monospace;font-style:normal;color:var(--muted)}
.steps div{margin-bottom:1.6mm}.steps b{font:600 7.9pt 'Inter Tight',sans-serif;display:block;color:var(--dark-ink)}.steps p{font-size:7.1pt;color:var(--dark-muted);line-height:1.35}
.acts{margin-top:1.4mm}.acts b{font:600 7.7pt 'Inter Tight',sans-serif;display:block}.acts p{font-size:7pt;color:var(--dark-muted);line-height:1.35;margin-bottom:1.2mm}
.tgt{display:flex;flex-wrap:wrap;gap:.9mm;margin-bottom:1.6mm}.tgt span{font:500 6.6pt 'JetBrains Mono',monospace;border:.3mm solid #3f5a4b;color:var(--dark-ink);padding:.5mm 1.8mm;border-radius:2mm}
.tn{font-size:7.1pt;color:var(--dark-muted);line-height:1.4}
.proj2{display:grid;grid-template-columns:1fr 1fr;gap:2mm 5mm;margin-bottom:1.2mm}
.proj2 b{font:700 8.8pt 'Inter Tight',sans-serif}.proj2 i{font:400 6.1pt 'JetBrains Mono',monospace;font-style:normal;background:var(--soft);color:var(--soft-ink);padding:.3mm 1.4mm;border-radius:1.2mm;margin-left:1.2mm;white-space:nowrap}.proj2 p{font-size:7.5pt;color:var(--muted);line-height:1.35}
.pnote{font-size:7.3pt;color:var(--muted);margin-bottom:2mm}
.more{margin-top:auto;margin-bottom:9mm;background:var(--soft);border-radius:4mm;padding:3.6mm 4.4mm;display:flex;gap:4mm;align-items:center}
.more .qr{width:19mm;height:19mm;background:#fff;border-radius:1.6mm;padding:1.3mm;flex:none}
.more .qr svg{width:100%;height:100%;display:block}
.more b{font:700 10pt 'Inter Tight',sans-serif;color:var(--soft-ink);display:block}
.more p{font-size:7.5pt;color:var(--muted);margin-top:.4mm}
.more .u{font:500 7.6pt 'JetBrains Mono',monospace;color:var(--soft-ink);margin-top:.9mm}
`;

const job = (j, lang) => {
  const mini = !j.bullets.length;
  return `<div class="job${mini ? ' mini' : ''}">
  <div class="top"><h3>${j.co} <span>— ${j.role}</span></h3><div class="when">${j.period}</div></div>
  <div class="meta">${fmt(j.meta, lang)}</div>
  ${mini ? '' : `<ul>${j.bullets.map((b) => `<li>${fmt(b, lang)}</li>`).join('')}</ul>`}
  ${j.tags.length ? `<div class="tags">${j.tags.map((t) => `<span>${t}</span>`).join('')}</div>` : ''}
</div>`;
};

function page(c, v) {
  const l = c.lang;
  const v3 = v === 'v3';
  return `<section class="page">
<header>
  <img src="../../public/portrait.webp" alt="">
  <div class="id"><h1>Quentin Mouet</h1><div class="role">${c.role}</div><div class="aim">${fmt(v3 ? c.aim3 : c.aim, l)}</div></div>
  <div class="contact mono"><div>› quentin.mouet@gmail.com</div><div>› ${c.phone}</div><div>› linkedin.com/in/quentin-mouet</div><div>› github.com/Quentozz</div><div>› quentin-mouet.dev</div></div>
</header>
<div class="cols">
<aside>
  ${v3 ? `<section><h2>${c.h.profile}</h2><p class="sbprofile">${fmt(c.profile, l)}</p></section>` : ''}
  <section><h2>${c.h.skills}</h2>${c.skills.map(([k, v]) => `<div class="sk"><small>${k}</small><div class="chips">${v.map((t) => `<span>${t}</span>`).join('')}</div></div>`).join('')}</section>
  <section><h2>${c.h.lang}</h2>${c.langs.map(([k, v]) => `<div class="lg"><i>${k}</i><span>${v}</span></div>`).join('')}</section>
  <section><h2>${c.h.info}</h2>${c.info.map(([k, v]) => `<div class="kv"><i>${k}</i><span>${fmt(v, l)}</span></div>`).join('')}</section>
  ${v3 ? `<section><h2>${c.h.edu}</h2><div class="sbedu"><b>${c.edu.school}</b><span class="y">${c.edu.period}</span><p>${fmt(c.edu.title, l)}</p><p>${fmt(c.edu.extra3, l)}</p></div></section>` : `<section><h2>${c.h.ref}</h2><div class="ref"><b>${c.ref.name}</b><p>${c.ref.l1}</p><p>${c.ref.l2}</p><div class="l">${c.ref.link}</div><div class="f">${c.ref.fake}</div></div><div class="refmore">${c.ref.more}</div></section>`}
</aside>
<main>
  ${v3 ? '' : `<h2>${c.h.profile}</h2><p class="profile">${fmt(c.profile, l)}</p>`}
  <h2>${c.h.exp}</h2>
  ${c.jobs.map((j) => job(j, l)).join('')}
  ${v3 ? `<h2 style="margin-top:2.4mm">${c.h.ref}</h2><div class="refm"><div><b>${c.ref.name}</b><p>${c.ref.l1}</p><p>${c.ref.l2}</p><div class="l">${c.ref.link}</div></div><div class="r"><p>${c.ref.more}</p><div class="f">${c.ref.fake}</div></div></div>` : `<h2 style="margin-top:2.4mm">${c.h.edu}</h2>
  <div class="edu"><b>${c.edu.school}</b> <span class="y">${c.edu.period}</span><p>${fmt(c.edu.title, l)}</p><p>${fmt(c.edu.extra, l)}</p></div>`}
  <div class="more"><div class="qr">${qr}</div><div><b>${c.more.title}</b><p>${fmt(c.more.sub, l)}</p><div class="u">${c.more.url}</div></div></div>
</main>
</div></section>`;
}

function pages2(c) {
  const l = c.lang, L = LONG[l];
  const sk = c.skills.map(([k, v]) => [k, L.extraSkills[k] || v]);
  const skills = `<section><h2>${L.h.skills}</h2>${sk.map(([k, v]) => `<div class="sk"><small>${k}</small><div class="chips">${v.map((t) => `<span>${t}</span>`).join('')}</div></div>`).join('')}</section>`;
  const lj = (j) => {
    const d = L.jobs[j.co];
    return `<div class="job">
  <div class="top"><h3>${j.co} <span>— ${j.role}</span></h3><div class="when">${j.period}</div></div>
  <div class="meta">${fmt(j.meta, l)}</div>
  <ul>${d.bullets.map((b) => `<li>${fmt(b, l)}</li>`).join('')}</ul>
  <div class="stk">${d.stack}</div>${d.methods ? `<div class="mth">${l === 'fr' ? 'Méthodes\u00A0:' : 'Methods:'} ${d.methods}</div>` : ''}
</div>`;
  };
  const J = (n) => c.jobs.find((j) => j.co === n);
  const side1 = `${`<section><h2>${c.h.profile}</h2><p class="sbprofile">${fmt(L.profileLong, l)}</p></section>`}${skills}
  <section><h2>${c.h.lang}</h2>${c.langs.map(([k, v]) => `<div class="lg"><i>${k}</i><span>${v}</span></div>`).join('')}</section>
  <section><h2>${c.h.info}</h2>${c.info.map(([k, v]) => `<div class="kv"><i>${k}</i><span>${fmt(v, l)}</span></div>`).join('')}</section>`;
  const side2 = `<section><h2>${L.h.edu}</h2><div class="sbedu"><b>${c.edu.school}</b><span class="y">${c.edu.period}</span><p>${fmt(c.edu.title, l)}</p></div><div class="acts">${L.eduActs.map(([t, d]) => `<b>${t}</b><p>${fmt(d, l)}</p>`).join('')}</div></section>
  <section><h2>${L.h.method}</h2><div class="steps">${L.method.map(([t, d]) => `<div><b>${t}</b><p>${fmt(d, l)}</p></div>`).join('')}</div></section>
  <section><h2>${L.h.target}</h2><div class="tgt">${L.target.map((t) => `<span>${t}</span>`).join('')}</div><p class="tn">${fmt(L.targetNote, l)}</p></section>`;
  const hdr = `<header>
  <img src="../../public/portrait.webp" alt="">
  <div class="id"><h1>Quentin Mouet</h1><div class="role">${c.role}</div><div class="aim">${fmt(c.aim3, l)}</div></div>
  <div class="contact mono"><div>› quentin.mouet@gmail.com</div><div>› ${c.phone}</div><div>› linkedin.com/in/quentin-mouet</div><div>› github.com/Quentozz</div><div>› quentin-mouet.dev</div></div>
</header>`;
  const p1 = `<section class="page">${hdr}<div class="cols"><aside>${side1}</aside><main><h2>${c.h.exp}</h2>${['Alf', 'ZTO', 'MB Development'].map((n) => lj(J(n))).join('')}</main></div></section>`;
  const p2 = `<section class="page"><div class="hdr2"><div><b>Quentin Mouet</b><span>${c.role}</span></div><i>quentin-mouet.dev</i></div><div class="cols"><aside style="padding-top:6mm">${side2}</aside><main><h2>${c.h.exp}</h2>${['Clopinette', 'IN Concept', 'CREFOR Haute-Normandie'].map((n) => lj(J(n))).join('')}
  <h2 style="margin-top:2.6mm">${L.h.proj}</h2><div class="proj2">${L.projects.map(([t, d, st]) => `<div><b>${t}</b><i>${st}</i><p>${fmt(d, l)}</p></div>`).join('')}</div><div class="pnote">${L.projectsNote}</div>
  <h2 style="margin-top:2mm">${c.h.ref}</h2><div class="refm"><div><b>${c.ref.name}</b><p>${c.ref.l1}</p><p>${c.ref.l2}</p><div class="l">${c.ref.link}</div></div><div class="r"><p>${c.ref.more}</p><div class="f">${c.ref.fake}</div></div></div>
  <div class="more"><div class="qr">${qr}</div><div><b>${c.more.title}</b><p>${fmt(c.more.sub, l)}</p><div class="u">${c.more.url}</div></div></div></main></div></section>`;
  return p1 + p2;
}
const doc2 = (c) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>CV Quentin Mouet ${c.lang.toUpperCase()} 2 pages</title><style>${css}.page{margin-bottom:8mm}@media print{.page{margin:0;break-after:page}}</style></head><body>${pages2(c)}</body></html>`;

const doc = (c, v) => `<!doctype html><html lang="${c.lang}"><head><meta charset="utf-8"><title>CV Quentin Mouet ${c.lang.toUpperCase()}</title><style>${css}</style></head><body>${page(c, v)}</body></html>`;

// ------------------------------------------------------------ build
const browser = await chromium.launch({ executablePath: '/usr/bin/chromium', args: ['--no-sandbox'] });
for (const lang of ['fr', 'en']) for (const v of ['v3']) {
  const name = `cv-${lang}-${v}`;
  const file = join(out, `${name}.html`);
  writeFileSync(file, doc(C[lang], v));
  const p = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + file);
  await p.evaluate(() => document.fonts.ready);
  const fit = await p.evaluate(() => {
    const main = document.querySelector('main'), aside = document.querySelector('aside');
    const more = document.querySelector('.more').getBoundingClientRect();
    const prev = more.top - main.querySelector('.more').previousElementSibling.getBoundingClientRect().bottom;
    return { mainOverflow: main.scrollHeight - main.clientHeight, asideOverflow: aside.scrollHeight - aside.clientHeight, gapAboveQR: Math.round(prev) };
  });
  await p.pdf({ path: join(out, `${name}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  await (await p.$('.page')).screenshot({ path: join(out, `${name}.jpg`), type: 'jpeg', quality: 90 });
  console.log(name, JSON.stringify(fit));
  await p.close();
}
for (const lang of ['fr', 'en']) {
  const name = `cv-${lang}-v3-2p`;
  const file = join(out, `${name}.html`);
  writeFileSync(file, doc2(C[lang]));
  const p = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
  await p.goto('file://' + file);
  await p.evaluate(() => document.fonts.ready);
  const fit = await p.evaluate(() => [...document.querySelectorAll('.page')].map((pg) => {
    const m = pg.querySelector('main'), a = pg.querySelector('aside');
    const kids = [...m.children].filter((e) => !e.classList.contains('more'));
    const gap = Math.round(((m.querySelector('.more') || { getBoundingClientRect: () => ({ top: m.getBoundingClientRect().bottom }) }).getBoundingClientRect().top) - kids[kids.length - 1].getBoundingClientRect().bottom);
    return { main: m.scrollHeight - m.clientHeight, aside: a.scrollHeight - a.clientHeight, gapBelowContent: gap };
  }));
  await p.pdf({ path: join(out, `${name}.pdf`), format: 'A4', printBackground: true, preferCSSPageSize: true });
  for (const [i, el] of (await p.$$('.page')).entries()) await el.screenshot({ path: join(out, `${name}-p${i + 1}.jpg`), type: 'jpeg', quality: 90 });
  console.log(name, JSON.stringify(fit));
  await p.close();
}
await browser.close();
