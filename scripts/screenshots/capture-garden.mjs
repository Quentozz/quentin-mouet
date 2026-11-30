// Captures REAL phone screenshots (390x844 @2x) of the Jardin Flutter app for the case study.
//   node scripts/screenshots/capture-garden.mjs        (GARDEN_WEB=<web build dir>, default below)
// Output: src/assets/cases/garden/reel-*.webp (sharp, quality 85). Mockups in the same folder are untouched.
//
// No real service is involved: the build is made from a COPY of the repo (never the source repo) with
// fictional, in-memory-seeded data. The app is local-first (Drift/SQLite is the source of truth), so no
// Supabase is needed to render it. To rebuild the copy (Node/Flutter on Windows, from WSL):
//   1. copy Jardin_app WITHOUT .git/.env/lib/core/constants/env.g.dart/android/ios/... to C:\Users\quent\tmp-shots\jardin
//   2. lib/core/constants/env.g.dart: stub `_Env` with dummy constants (supabaseUrl = http://127.0.0.1:54321, ...)
//      and a dummy .env (never the real one)
//   3. add scripts/screenshots/garden-demo/demo_seed.dart as lib/demo_seed.dart (fictional garden, rooms, plants,
//      fake weather, fake user "Camille") and garden-demo/notification_service.dart over
//      lib/features/notifications/notification_service.dart (no Firebase)
//   4. lib/main.dart: drop Firebase init and SecureLocalStorage, and run
//      `final db = await buildSeededDb(); runApp(ProviderScope(overrides: demoOverrides(db), child: const JardinApp()));`
//   5. lib/core/router/app_router.dart: `hasSession = true` and `isLoggedIn = true` (skip the auth guard)
//   6. `flutter pub get && flutter build web --release --no-wasm-dry-run`
// The screens are a Flutter canvas, so steps click on CSS-pixel coordinates. Fonts (Quicksand) and CanvasKit
// are fetched from public CDNs at runtime. The (unreachable) 127.0.0.1:54321 Supabase URL only produces ignored errors.
import { chromium } from 'playwright';
import sharp from 'sharp';
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const outDir = path.join(root, 'src/assets/cases/garden');
const dir = process.env.GARDEN_WEB ?? '/mnt/c/Users/quent/tmp-shots/jardin/build/web';
const VP = { width: 390, height: 844, scale: 2 };

// Step kinds: { wait: ms } | { click: [x, y] } | { type: text } | { key: name } | { shot: name }
const FAB = [195, 784]; // lower part of the central "+" (the upper part overflows the nav bar's hit area)
const FROM_HOME = [
  { wait: 3000 }, { shot: 'reel-accueil' },
  { click: [100, 700] }, { wait: 3500 }, { shot: 'reel-piece' },
  { click: [195, 555] }, { wait: 3500 }, { shot: 'reel-plante' },
];
const ADD_FLOW = [
  { click: FAB }, { wait: 2500 }, { click: [195, 104] }, { wait: 800 }, { type: 'monstera' }, { key: 'Enter' }, { wait: 3000 },
  { shot: 'reel-ajout-recherche' },
  { click: [195, 243] }, { wait: 2500 }, { click: [58, 224] }, { wait: 500 }, { click: [195, 316] }, { type: 'Petite monstera' },
  { wait: 1800 }, { shot: 'reel-ajout-confirmation' },
];

const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.wasm': 'application/wasm', '.json': 'application/json', '.png': 'image/png', '.ttf': 'font/ttf', '.otf': 'font/otf' };
const serve = () =>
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

if (!fs.existsSync(dir)) { console.error(`web build not found at ${dir}`); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });
const chromiumPath = process.env.CHROMIUM_PATH ?? (fs.existsSync('/usr/bin/chromium') ? '/usr/bin/chromium' : undefined);
const browser = await chromium.launch({ executablePath: chromiumPath, args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] });
const srv = await serve();

// Fresh context per flow: the seeded database is rebuilt at each app start.
for (const steps of [FROM_HOME, ADD_FLOW]) {
  const ctx = await browser.newContext({
    viewport: { width: VP.width, height: VP.height }, deviceScaleFactor: VP.scale, isMobile: true, hasTouch: true,
    locale: 'fr-FR', extraHTTPHeaders: { 'Accept-Language': 'fr-FR' },
  });
  const page = await ctx.newPage();
  await page.goto(`http://localhost:${srv.address().port}/`);
  await page.waitForTimeout(12000);
  for (const step of steps) {
    if (step.wait) await page.waitForTimeout(step.wait);
    else if (step.click) await page.mouse.click(...step.click);
    else if (step.type) await page.keyboard.type(step.type, { delay: 60 });
    else if (step.key) await page.keyboard.press(step.key);
    else if (step.shot) {
      const file = path.join(outDir, `${step.shot}.webp`);
      await sharp(await page.screenshot()).webp({ quality: 85 }).toFile(file);
      console.log(path.relative(root, file));
    }
  }
  await ctx.close();
}
srv.close();
await browser.close();
