// Captures screenshots of the personal projects for the case studies.
//   npm run screenshots [slug ...] [--lang=fr|en]   (no slug = all projects)
// Output: src/assets/cases/<slug>/<name>[-<lang>].webp, converted with sharp.
// Each project declares its `viewport` (default: phone 390x844 @2x) and, optionally, `langs`: the app is
// then captured once per language (Chromium `locale` + Accept-Language, so Flutter picks that language) and
// files get a -fr / -en suffix. --lang=xx restricts the run to one language. lol-lore (browser-first app)
// is shot in desktop view 1440x900 @1 (wide layout with side rail); the others are phone shots.
//
// The apps are NOT built here: point each *_WEB variable to a web build directory.
//   LOL_LORE_WEB    `flutter build web --release` in lol-lore (works as is, offline app)
//   GEOMASTER_WEB   `flutter build web` of a COPY of geo-game (never of the repo): the project has no
//                   web target, so in the copy run `flutter create . --platforms web`, bump firebase_*
//                   (`flutter pub upgrade --major-versions firebase_core firebase_auth cloud_firestore`),
//                   make firebase_options.dart return `android` by default, and comment out
//                   PurchaseListener.instance.start(container) in main.dart.
//   SIX_CORDES_WEB  `npx expo export -p web` of a COPY of six_chords with react-native-web, react-dom and
//                   @expo/metro-runtime installed, canvaskit.wasm in public/, and index.ts loading
//                   LoadSkiaWeb({ locateFile }) before importing App.
// Screens are Flutter/Skia canvases, so steps click on CSS-pixel coordinates.
// The Jardin case uses design mockups (not an app build), copied by hand.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = (slug) => path.join(process.env.SHOTS_OUT ?? path.join(root, 'src/assets/cases'), slug); // SHOTS_OUT: write elsewhere (e.g. to compare candidates)

const PHONE = { width: 390, height: 844, scale: 2, mobile: true };
const DESKTOP = { width: 1440, height: 900, scale: 1, mobile: false };

// Step kinds: { wait: ms } | { click: [x, y] } | { route: '/champions/Jinx' } (in-app navigation through the URL hash) | { relayout: [x, y, w, h] } (1px viewport nudges until that CSS-pixel area shows something other than the flat background: the graphview widgets only lay out after a resize in headless Chromium, and sometimes stay blank) | { shot: name, cropBottom: cssPx } | { viewport: [w, h] } (CSS px, e.g. taller so a widget at the bottom is not cut) | { hide: 'text prefix' } (hides a test control); any step may carry `lang: 'fr'|'en'` to run for that language only
const PROJECTS = {
  'lol-lore': {
    dir: process.env.LOL_LORE_WEB ?? '/mnt/c/Users/quent/Dev/Projets/lol-lore/build/web',
    viewport: DESKTOP,
    langs: ['fr', 'en'],
    // The Relations graph only lays out correctly when the page is the app's first route (reached through a
    // route change it stays blank in headless Chromium), so the run starts on it, then goes home for the rest.
    start: '#/relationships',
    // Relations graph filtered on the Zaun region (one connected cluster, Jinx is a hub of 4 links; unfiltered,
    // the 43-relation force layout is far too sparse to read). It only appears after viewport nudges, and the
    // layout is random: `retry` reloads and replays until it is not blank, but overlaps are still possible,
    // so check the image. FR only: in English the region filter stays blank and type filters give a sprawling
    // layout (app/graphview behaviour, not worked around); the champion page below works in both languages.
    retry: [
      { wait: 3000 }, { click: [982, 78], lang: 'fr' }, { wait: 3000 },
      { relayout: [190, 125, 1240, 760], lang: 'fr' }, { shot: 'relations', lang: 'fr' },
    ],
    steps: [
      // left rail: Accueil, Carte, Régions, Champions, Relations, Chronologie
      { click: [36, 30] }, { wait: 3000 }, { click: [1380, 28], lang: 'en' }, { wait: 800, lang: 'en' }, { click: [1323, 40], lang: 'en' }, { wait: 1500, lang: 'en' },
      { shot: 'accueil' },
      { click: [36, 74] }, { wait: 5000 }, { shot: 'carte' },
      { click: [36, 162] }, { wait: 3000 }, { click: [700, 300] }, { wait: 3500 }, { shot: 'fiche-champion' },
      // Jinx's own page: its mini relationship graph (centre + 4 linked champions, coloured by type)
      { viewport: [1440, 1100] }, { route: '/champions/Jinx' }, { wait: 4000 }, { relayout: [190, 650, 1240, 240] }, { shot: 'relations-jinx' },
    ],
  },
  geomaster: {
    langs: ['fr', 'en'],
    dir: process.env.GEOMASTER_WEB ?? '/mnt/c/Users/quent/tmp-shots/geo/build/web',
    steps: [
      // guest onboarding, then leave the first quiz to reach the home screen
      { click: [195, 789] }, { wait: 5000 }, { click: [195, 793] }, { wait: 5000 }, { click: [195, 793] }, { wait: 5000 },
      { click: [212, 791] }, { wait: 1500 }, { click: [31, 28] }, { wait: 1500 }, { click: [281, 467] }, { wait: 4000 },
      { shot: 'accueil' },
      { click: [100, 300] }, { wait: 4000 }, { click: [211, 707] }, { wait: 4000 }, { shot: 'quiz-drapeaux' },
      { click: [31, 28] }, { wait: 1500 }, { click: [281, 467] }, { wait: 4000 },
      { click: [146, 820] }, { wait: 4000 }, { click: [195, 516] }, { wait: 3500 }, { shot: 'atlas-fiche' },
    ],
  },
  'six-cordes': {
    dir: process.env.SIX_CORDES_WEB ?? '/home/quento/tmp-shots/dist',
    steps: [
      { wait: 2000 }, { click: [195, 500] }, { click: [195, 520] }, { click: [195, 540] }, { wait: 3000 },
      { hide: 'THÈME' }, { shot: 'scene-cave-a-riffs' },
      { click: [195, 795] }, { wait: 3000 }, { shot: 'duel-cave-a-riffs' },
      { click: [303, 15] }, { wait: 2500 }, { hide: 'THÈME' }, { shot: 'duel-feu-liquide' },
    ],
  },
};

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.otf': 'font/otf' };
const serve = (dir) =>
  new Promise((resolve) => {
    const srv = http.createServer((req, res) => {
      let p = path.join(dir, decodeURIComponent(req.url.split('?')[0]));
      if (p.endsWith('/')) p += 'index.html';
      fs.readFile(p, (err, data) => {
        if (err) { res.writeHead(404); res.end(); return; }
        res.writeHead(200, { 'content-type': TYPES[path.extname(p)] ?? 'application/octet-stream' });
        res.end(data);
      });
    }).listen(0, () => resolve(srv));
  });

const args = process.argv.slice(2);
const langArg = args.find((a) => a.startsWith('--lang='))?.slice(7);
const wanted = args.filter((a) => !a.startsWith('--'));
const slugs = wanted.length ? wanted : Object.keys(PROJECTS);
const chromiumPath = process.env.CHROMIUM_PATH ?? (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({ executablePath: chromiumPath, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });

const LOCALES = { fr: 'fr-FR', en: 'en-US' };

for (const slug of slugs) {
  const cfg = PROJECTS[slug];
  if (!cfg) { console.error(`unknown project: ${slug}`); continue; }
  if (!fs.existsSync(cfg.dir)) { console.error(`${slug}: web build not found at ${cfg.dir}, skipped`); continue; }
  const vp = cfg.viewport ?? PHONE;
  const langs = cfg.langs ? cfg.langs.filter((l) => !langArg || l === langArg) : [undefined];
  const srv = await serve(cfg.dir);
  fs.mkdirSync(out(slug), { recursive: true });
  for (const lang of langs) {
    const ctx = await browser.newContext({
      viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.scale, isMobile: vp.mobile, hasTouch: vp.mobile,
      ...(lang && { locale: LOCALES[lang], extraHTTPHeaders: { 'Accept-Language': LOCALES[lang] } }),
    });
    const page = await ctx.newPage();
    let cur = { width: vp.width, height: vp.height };
    const lit = async ([cx, cy, cw, ch]) => {
      const { data, info } = await sharp(await page.screenshot({ clip: { x: cx, y: cy, width: cw, height: ch } })).raw().toBuffer({ resolveWithObject: true });
      let n = 0;
      for (let i = 0; i < data.length; i += info.channels) if (data[i] + data[i + 1] + data[i + 2] > 150) n++;
      return n;
    };
    const run = async (steps) => {
      for (const step of steps) {
        if (step.lang && step.lang !== lang) continue;
        if (step.wait) await page.waitForTimeout(step.wait);
        else if (step.viewport) { cur = { width: step.viewport[0], height: step.viewport[1] }; await page.setViewportSize(cur); await page.waitForTimeout(1500); }
        else if (step.route) await page.evaluate((r) => { location.hash = r; }, step.route);
        else if (step.relayout) {
          // 8 nudges let the force layout converge; the area must then show something, else the caller retries
          for (let k = 1; k <= 8; k++) {
            await page.setViewportSize({ width: cur.width + (k % 2), height: cur.height });
            await page.waitForTimeout(2000);
          }
          if (await lit(step.relayout) < 400) return false;
        } else if (step.click) await page.mouse.click(...step.click);
        else if (step.hide) {
          await page.evaluate((prefix) => {
            for (const el of document.querySelectorAll('div')) {
              if (!el.children.length && el.textContent.startsWith(prefix)) el.parentElement.style.opacity = '0';
            }
          }, step.hide);
        } else if (step.shot) {
          let png = await page.screenshot();
          if (step.cropBottom) png = await sharp(png).extract({ left: 0, top: 0, width: vp.width * vp.scale, height: (vp.height - step.cropBottom) * vp.scale }).toBuffer();
          const file = path.join(out(slug), `${step.shot}${lang ? `-${lang}` : ''}.webp`);
          await sharp(png).webp({ quality: 85 }).toFile(file);
          console.log(`${slug}: ${path.relative(root, file)}`);
        }
      }
      return true;
    };
    // `retry`: steps that may end blank (graph layout); the page is reloaded and they are replayed, up to 5 times
    for (let attempt = 0; attempt < (cfg.retry ? 5 : 1); attempt++) {
      await page.goto(`http://localhost:${srv.address().port}/?run=${attempt}${cfg.start ?? ''}`);
      await page.waitForTimeout(12000); // engine + canvaskit startup
      if (!cfg.retry || await run(cfg.retry)) break;
      console.error(`${slug}${lang ? `-${lang}` : ''}: blank graph, retry ${attempt + 1}`);
    }
    await run(cfg.steps);
    await ctx.close();
  }
  srv.close();
}
await browser.close();
