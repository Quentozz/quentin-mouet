// Generates the Open Graph images (1200x630): public/og-fr.png and public/og-en.png.
//   npm run og
// Same tokens as the site (light theme, green accent); fonts come from the Fontsource packages.
import { chromium } from 'playwright';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const font = (pkg, file) => pathToFileURL(path.join(root, 'node_modules/@fontsource', pkg, 'files', file)).href;
const portrait = pathToFileURL(path.join(root, 'public/portrait.webp')).href;

const COPY = {
  fr: { role: 'Ingénieur produit full-stack', tagline: 'Du besoin à la mise en production, jusqu’à l’effet réel.', tags: 'React · TypeScript · Node.js', where: 'Chambéry · remote ou hybride' },
  en: { role: 'Full-stack product engineer', tagline: 'From need to production, through to real effect.', tags: 'React · TypeScript · Node.js', where: 'Chambéry · remote or hybrid' },
};

const html = (c) => `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Inter Tight';font-weight:700;src:url(${font('inter-tight', 'inter-tight-latin-700-normal.woff2')})}
@font-face{font-family:'Inter Tight';font-weight:500;src:url(${font('inter-tight', 'inter-tight-latin-500-normal.woff2')})}
@font-face{font-family:'JetBrains Mono';font-weight:500;src:url(${font('jetbrains-mono', 'jetbrains-mono-latin-500-normal.woff2')})}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:630px;background:#f5f7f3;color:#10201a;font-family:'Inter Tight',sans-serif;display:flex;align-items:center;padding:0 84px;gap:72px;position:relative;overflow:hidden}
body::before{content:'';position:absolute;left:0;top:0;bottom:0;width:14px;background:#2d7044}
.text{flex:1}
.mono{font:500 24px 'JetBrains Mono',monospace;color:#2d7044;letter-spacing:.02em}
h1{font-size:84px;font-weight:700;line-height:1;letter-spacing:-.03em;margin:22px 0 14px}
.role{font-size:40px;font-weight:500;color:#2d7044}
.tag{font-size:30px;line-height:1.3;color:#4a5a50;margin-top:34px;max-width:620px}
.foot{font:500 22px 'JetBrains Mono',monospace;color:#5a6a5f;margin-top:40px}
img{width:300px;height:300px;border-radius:32px;object-fit:cover;border:3px solid #cdd6cc;box-shadow:0 12px 40px rgb(16 32 26 / 12%)}
.url{position:absolute;right:84px;bottom:44px;font:500 22px 'JetBrains Mono',monospace;color:#2d7044}
</style></head><body>
<div class="text"><div class="mono">quentin-mouet.dev</div><h1>Quentin Mouet</h1><div class="role">${c.role}</div><div class="tag">${c.tagline}</div><div class="foot">${c.tags}<br>${c.where}</div></div>
<img src="${portrait}" alt="">
</body></html>`;

const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH || undefined });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
for (const [lang, c] of Object.entries(COPY)) {
  // setContent runs on about:blank, which cannot load file:// fonts/images: go through a temp file instead
  const tmp = path.join(os.tmpdir(), `og-${lang}.html`);
  fs.writeFileSync(tmp, html(c));
  await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: path.join(root, `public/og-${lang}.png`) });
  console.log(`public/og-${lang}.png`);
}
await browser.close();
