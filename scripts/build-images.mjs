/**
 * Renders raster brand images with Playwright (Chromium):
 *   public/og.png                1200×630  Open Graph / social card
 *   src/app/apple-icon.png       180×180
 *   public/brand/icon-192.png    192×192   (web manifest)
 *   public/brand/icon-512.png    512×512   (web manifest)
 *   src/app/favicon.ico          16 + 32 + 48 px (PNG-in-ICO)
 *
 * Run after `npm run brand`:  node scripts/build-images.mjs
 * Requires the `playwright` package (npx playwright install chromium).
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');

const b64 = (p) => fs.readFileSync(path.join(root, p)).toString('base64');
const fonts = `
@font-face{font-family:GSans;src:url(data:font/woff2;base64,${b64('src/app/fonts/google-sans-hebrew-wght-normal.woff2')}) format('woff2');font-weight:400 700;unicode-range:U+0590-05FF,U+200C-2010,U+20AA,U+FB1D-FB4F}
@font-face{font-family:GSans;src:url(data:font/woff2;base64,${b64('src/app/fonts/google-sans-latin-wght-normal.woff2')}) format('woff2');font-weight:400 700;unicode-range:U+0000-00FF,U+2000-206F}
`;

const stacked = read('public/brand/beyond-logo-stacked-on-dark.svg');
const wordmark = read('public/brand/beyond-wordmark-on-dark.svg');
const favicon = read('src/app/icon.svg');

/* Open Graph card — the brand card language: charcoal surface with a soft glow,
   graph-paper grid, Signal Lime → mint frame, white diagonal slash. */
const ogHtml = `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
*{margin:0;box-sizing:border-box}
html,body{width:1200px;height:630px;overflow:hidden;background:#1A1A1A}
.card{position:absolute;inset:0;border-radius:34px;padding:7px;background:linear-gradient(90deg,#C7F34A,#B0ED88)}
.in{position:relative;width:100%;height:100%;border-radius:28px;overflow:hidden;background:radial-gradient(90% 120% at 46% 42%,#383838 0%,#242424 45%,#1A1A1A 100%);font-family:GSans,sans-serif;color:#F5F6F8}
.grid{position:absolute;inset:0;background-image:linear-gradient(to right,rgba(245,246,248,.05) 1px,transparent 1px),linear-gradient(to bottom,rgba(245,246,248,.05) 1px,transparent 1px);background-size:44px 44px;-webkit-mask-image:linear-gradient(90deg,#000 55%,transparent 92%)}
.slash{position:absolute;left:286px;top:-20px;width:15px;height:670px;background:#F5F6F8;transform:skewX(-19deg);transform-origin:0 100%}
.divider{position:absolute;left:246px;top:120px;width:2px;height:390px;background:#444445}
.stack{position:absolute;left:58px;top:50%;width:150px;transform:translateY(-50%)}
.stack svg,.wm svg{width:100%;height:auto;display:block}
.right{position:absolute;right:76px;top:0;bottom:0;width:720px;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;direction:rtl;text-align:right}
.wm{width:330px;margin-bottom:46px}
.he{font-weight:700;font-size:64px;line-height:1.08;letter-spacing:-.01em}
.he span{display:block;color:#CACACC;font-weight:500}
.link{margin-top:40px;display:inline-flex;align-items:center;gap:14px;font-size:22px;font-weight:700;letter-spacing:.14em;padding-bottom:10px;background:linear-gradient(90deg,#C7F34A,#B0ED88) no-repeat 0 100%/100% 3px;direction:ltr}
.link i{width:16px;height:16px;border-top:3px solid #C7F34A;border-right:3px solid #C7F34A;position:relative}
.link i::after{content:'';position:absolute;right:-3px;top:-3px;width:20px;height:3px;background:#C7F34A;transform-origin:100% 0;transform:rotate(-45deg)}
</style></head><body>
<div class="card"><div class="in">
<div class="grid"></div><div class="divider"></div><div class="slash"></div>
<div class="stack">${stacked}</div>
<div class="right"><div class="wm">${wordmark}</div>
<p class="he"><span>לא עוד אתר.</span>נוכחות דיגיטלית שעובדת.</p>
<p class="link">THINK WIDER. BUILD BEYOND. <i></i></p></div>
</div></div>
</body></html>`;

const iconHtml = (size) =>
  `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;background:transparent}svg{width:${size}px;height:${size}px;display:block}</style></head><body>${favicon}</body></html>`;

function toIco(pngs) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(pngs.length, 4);
  const entries = [];
  let offset = 6 + 16 * pngs.length;
  for (const { size, data } of pngs) {
    const e = Buffer.alloc(16);
    e.writeUInt8(size >= 256 ? 0 : size, 0);
    e.writeUInt8(size >= 256 ? 0 : size, 1);
    e.writeUInt8(0, 2);
    e.writeUInt8(0, 3);
    e.writeUInt16LE(1, 4);
    e.writeUInt16LE(32, 6);
    e.writeUInt32LE(data.length, 8);
    e.writeUInt32LE(offset, 12);
    offset += data.length;
    entries.push(e);
  }
  return Buffer.concat([header, ...entries, ...pngs.map((p) => p.data)]);
}

const browser = await chromium.launch();
const page = await browser.newPage();

await page.setViewportSize({ width: 1200, height: 630 });
const tmp = path.join(root, '.og-render.html');
fs.writeFileSync(tmp, ogHtml);
await page.goto(pathToFileURL(tmp).href, { waitUntil: 'load' });
fs.unlinkSync(tmp);
await page.evaluate(() => document.fonts.ready);
await require('sharp')(await page.screenshot()).png({ palette: true, quality: 92, effort: 10 }).toFile(path.join(root, 'public/og.png'));
console.log('  ✓ public/og.png');

const render = async (size) => {
  await page.setViewportSize({ width: size, height: size });
  await page.setContent(iconHtml(size), { waitUntil: 'load' });
  return page.screenshot({ omitBackground: true });
};

fs.writeFileSync(path.join(root, 'src/app/apple-icon.png'), await render(180));
fs.writeFileSync(path.join(root, 'public/brand/icon-192.png'), await render(192));
fs.writeFileSync(path.join(root, 'public/brand/icon-512.png'), await render(512));
console.log('  ✓ apple-icon.png, icon-192.png, icon-512.png');

const ico = toIco([
  { size: 16, data: await render(16) },
  { size: 32, data: await render(32) },
  { size: 48, data: await render(48) },
]);
fs.writeFileSync(path.join(root, 'src/app/favicon.ico'), ico);
console.log('  ✓ src/app/favicon.ico');

await browser.close();
