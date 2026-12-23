/**
 * Renders the still previews shown in the Work section: one sharp WebP set per
 * embedded prototype (desktop 1440×900, mobile 390×844), so the home page never
 * has to run the prototypes themselves.
 *
 *   npm run build && npm start        (in one terminal)
 *   node scripts/build-previews.mjs   (in another; BASE_URL to override)
 *   node scripts/build-previews.mjs kav dolce   → only those prototypes
 *
 * Run it after changing a prototype or adding a project. Writes
 * public/work/previews/*.webp and src/content/previews.json.
 * Requires the `playwright` package (npx playwright install chromium).
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const sharp = require('sharp');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const base = process.env.BASE_URL ?? 'http://localhost:3000';
const only = process.argv.slice(2);
const outDir = path.join(root, 'public/work/previews');
const manifestFile = path.join(root, 'src/content/previews.json');
fs.mkdirSync(outDir, { recursive: true });

const KINDS = {
  desktop: { width: 1440, height: 900, widths: [800, 1440, 2160] },
  mobile: { width: 390, height: 844, widths: [390, 780] },
};

/* Prototypes whose opening moment needs another wait (ms) to look its best. */
const SETTLE = { 'country-desktop': 3300, 'classa-site-desktop': 3000 };

/* Every embed in projects.ts, with the frame kind it is shown in. */
const source = fs.readFileSync(path.join(root, 'src/content/projects.ts'), 'utf8');
const jobs = new Map();
for (const [, field, embed] of source.matchAll(/(?:(desktop|mobile|cover):\s*)?\{\s*embed:\s*'([^']+)'/g)) {
  const kind = field === 'desktop' || field === 'cover' ? 'desktop' : 'mobile';
  const slug = embed.match(/prototypes\/([^/]+)\//)[1];
  const at = new URL(embed, base).searchParams.get('at');
  if (only.length && !only.includes(slug)) continue;
  jobs.set(`${kind}:${embed}`, { kind, embed, id: [slug, at, kind].filter(Boolean).join('-') });
}

const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {};
const browser = await chromium.launch();

async function shoot([key, { kind, embed, id }]) {
  const k = KINDS[kind];
  const page = await browser.newPage({ viewport: { width: k.width, height: k.height }, deviceScaleFactor: 2 });
  // Framed, exactly as LiveFrame shows it (some prototypes behave differently on their own).
  await page.goto(`${base}/robots.txt`);
  await page.setContent(`<style>*{margin:0}iframe{display:block;border:0;width:100vw;height:100vh}</style><iframe src="${base + embed}"></iframe>`, { waitUntil: 'load' });
  await page.waitForTimeout(SETTLE[id] ?? 5000); // entrance animations settle
  const png = await page.screenshot({ type: 'png' });
  await page.close();
  let bytes = 0;
  for (const w of k.widths) {
    let out;
    // Busy textures step down in quality until they fit the budget for their size.
    for (let quality = 80; quality >= 60; quality -= 5) {
      out = await sharp(png).resize({ width: w }).webp({ quality, effort: 6, smartSubsample: true }).toBuffer();
      if (out.length <= w * (kind === 'desktop' ? 120 : 160)) break;
    }
    fs.writeFileSync(path.join(outDir, `${id}-${w}.webp`), out);
    bytes += out.length;
  }
  // The version makes the files safe to cache forever.
  manifest[key] = { id, v: crypto.createHash('sha1').update(png).digest('hex').slice(0, 8), widths: k.widths };
  console.log(`${id}  ${Math.round(bytes / 1024)}KB (all sizes)`);
}

const queue = [...jobs];
await Promise.all(
  Array.from({ length: 3 }, async () => {
    while (queue.length) await shoot(queue.shift());
  }),
);
await browser.close();
const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(manifestFile, `${JSON.stringify(sorted, null, 2)}\n`);
