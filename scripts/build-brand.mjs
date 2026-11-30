/**
 * BEYOND — brand asset generator.
 *
 * Outlines the "BEYOND" logotype from Space Mono Bold, tracked wide as in the
 * final branding (so the logo never depends on a font being installed), then writes:
 *   - src/components/brand/logo-data.ts   (geometry consumed by React components)
 *   - public/brand/*.svg                   (full / light / mono / symbol variants)
 *   - src/app/icon.svg                     (favicon)
 *
 * Run with: npm run brand
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontFile = path.join(
  root,
  'node_modules/@fontsource/space-mono/files/space-mono-latin-700-normal.woff',
);

const buf = fs.readFileSync(fontFile);
const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));

/* ------------------------------------------------------------------ */
/* Symbol geometry (72 × 72 box) — traced from the final brand artwork:  */
/* white open frame · white arrowhead corner · Signal Lime shaft ·       */
/* Signal Lime square inside the frame · its lime echo outside (an L).   */
/* ------------------------------------------------------------------ */
const STROKE = 7.26;
const SYMBOL = {
  size: 72,
  stroke: STROKE,
  frame: 'M37.67 12.28H10.33V60.84H58.88V41.3',
  shaft: 'M32.65 37.95L65.02 5.58',
  head: 'M48.83 4.47H68.37V22.88',
  lime: { x: 16.74, y: 42.7, size: 11.72 },
  echo: 'M1.67 44.37V69.49H29.02',
  echoStroke: 3.35,
};

/* Favicon version: same drawing, a heavier echo for 16–32px legibility. */
const FAVICON = { ...SYMBOL, echoStroke: 4.6, echo: 'M2.3 44.37V68.86H29.02' };

/* ------------------------------------------------------------------ */
/* Logotype                                                             */
/* ------------------------------------------------------------------ */
const CAP_HEIGHT = 42;
const capUnits = font.tables.os2.sCapHeight; // 700 / 1000
const fontSize = (CAP_HEIGHT * font.unitsPerEm) / capUnits; // → 60
const TRACKING = 0.4 * fontSize; // the brand logotype is tracked wide

const round = (n) => Math.round(n * 100) / 100;
const pathToD = (p) =>
  p.commands
    .map((c) => {
      switch (c.type) {
        case 'M':
        case 'L':
          return `${c.type}${round(c.x)} ${round(c.y)}`;
        case 'Q':
          return `Q${round(c.x1)} ${round(c.y1)} ${round(c.x)} ${round(c.y)}`;
        case 'C':
          return `C${round(c.x1)} ${round(c.y1)} ${round(c.x2)} ${round(c.y2)} ${round(c.x)} ${round(c.y)}`;
        case 'Z':
          return 'Z';
        default:
          return '';
      }
    })
    .join('');

const word = 'BEYOND';
let cursor = 0;
let minX = Infinity;
let maxX = -Infinity;
let minY = Infinity;
let maxY = -Infinity;
const glyphs = [];
for (let i = 0; i < word.length; i++) {
  const ch = word[i];
  const glyph = font.charToGlyph(ch);
  if (i > 0) {
    cursor += font.getKerningValue(font.charToGlyph(word[i - 1]), glyph) * (fontSize / font.unitsPerEm);
  }
  // Baseline sits at y = CAP_HEIGHT so the cap top is ~y=0.
  const p = glyph.getPath(cursor, CAP_HEIGHT, fontSize);
  const bb = p.getBoundingBox();
  minX = Math.min(minX, bb.x1);
  maxX = Math.max(maxX, bb.x2);
  minY = Math.min(minY, bb.y1);
  maxY = Math.max(maxY, bb.y2);
  glyphs.push({ char: ch, d: pathToD(p), x: round(bb.x1), w: round(bb.x2 - bb.x1) });
  cursor += glyph.advanceWidth * (fontSize / font.unitsPerEm) + TRACKING;
}

// Normalise so the logotype ink starts at x = 0.
const shiftX = minX;
const shiftD = (d) =>
  d.replace(/([MLQCZ])([^MLQCZ]*)/g, (_, cmd, args) => {
    if (cmd === 'Z') return 'Z';
    const nums = args.trim().split(/\s+/).map(Number);
    const out = nums.map((n, idx) => (idx % 2 === 0 ? round(n - shiftX) : round(n)));
    return cmd + out.join(' ');
  });
for (const g of glyphs) {
  g.d = shiftD(g.d);
  g.x = round(g.x - shiftX);
}
const LOGO_W = round(maxX - minX);
const LOGO_TOP = round(Math.min(0, minY)); // overshoot of round letters
const LOGO_BOTTOM = round(Math.max(CAP_HEIGHT, maxY));
const LOGO_H = round(LOGO_BOTTOM - LOGO_TOP);

/* ------------------------------------------------------------------ */
/* Lockup                                                               */
/* ------------------------------------------------------------------ */
const GAP = 24;
const textX = SYMBOL.size + GAP;
// Optical centre: the logotype is centred on the frame body (y 8.65…64.47).
const frameCenter = (8.65 + 64.47) / 2;
const textY = round(frameCenter - CAP_HEIGHT / 2);
const LOCKUP_W = round(textX + LOGO_W);
const LOCKUP_H = SYMBOL.size;

/* ------------------------------------------------------------------ */
/* Writers                                                              */
/* ------------------------------------------------------------------ */
const C = {
  ink: '#1A1A1A',
  graphite: '#242424',
  white: '#F5F6F8',
  lime: '#C7F34A',
  mint: '#B0ED88',
};

/* Wordmark: BEYOND followed by the Signal Lime square (as in the brand artwork). */
const SQUARE = round(CAP_HEIGHT * 0.55);
const SQUARE_GAP = round(CAP_HEIGHT * 0.6);
const WORDMARK_W = round(LOGO_W + SQUARE_GAP + SQUARE);
const SQUARE_Y = round((CAP_HEIGHT - SQUARE) / 2);

const symbolMarkup = (fg, lime, s = SYMBOL) =>
  [
    `<path d="${s.echo}" fill="none" stroke="${lime}" stroke-width="${s.echoStroke}" stroke-linecap="butt" stroke-linejoin="miter"/>`,
    `<path d="${s.shaft}" fill="none" stroke="${lime}" stroke-width="${s.stroke}" stroke-linecap="butt"/>`,
    `<g fill="none" stroke="${fg}" stroke-width="${s.stroke}" stroke-linejoin="miter">`,
    `<path d="${s.frame}" stroke-linecap="square"/>`,
    `<path d="${s.head}" stroke-linecap="square"/>`,
    `</g>`,
    `<rect x="${s.lime.x}" y="${s.lime.y}" width="${s.lime.size}" height="${s.lime.size}" fill="${lime}"/>`,
  ].join('');

const wordmarkMarkup = (fg, lime) =>
  `<g fill="${fg}">${glyphs.map((g) => `<path d="${g.d}"/>`).join('')}</g><rect x="${round(
    LOGO_W + SQUARE_GAP,
  )}" y="${SQUARE_Y}" width="${SQUARE}" height="${SQUARE}" fill="${lime}"/>`;

const logotypeMarkup = (fg) =>
  `<g fill="${fg}" transform="translate(${textX} ${textY})">${glyphs
    .map((g) => `<path d="${g.d}"/>`)
    .join('')}</g>`;

const svg = (w, h, body, title) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w * 2}" height="${h * 2}" role="img" aria-labelledby="t"><title id="t">${title}</title>${body}</svg>\n`;

const out = (rel, content) => {
  const file = path.join(root, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log('  ✓', rel);
};

console.log('BEYOND brand assets');

// Full lockups
out(
  'public/brand/beyond-logo-on-dark.svg',
  svg(LOCKUP_W, LOCKUP_H, symbolMarkup(C.white, C.lime) + logotypeMarkup(C.white), 'BEYOND'),
);
out(
  'public/brand/beyond-logo-on-light.svg',
  svg(LOCKUP_W, LOCKUP_H, symbolMarkup(C.ink, C.lime) + logotypeMarkup(C.ink), 'BEYOND'),
);
// Monochrome lockups (lime square takes the foreground colour)
out(
  'public/brand/beyond-logo-mono-ink.svg',
  svg(LOCKUP_W, LOCKUP_H, symbolMarkup(C.ink, C.ink) + logotypeMarkup(C.ink), 'BEYOND'),
);
out(
  'public/brand/beyond-logo-mono-white.svg',
  svg(LOCKUP_W, LOCKUP_H, symbolMarkup('#FFFFFF', '#FFFFFF') + logotypeMarkup('#FFFFFF'), 'BEYOND'),
);
// Symbol only
out('public/brand/beyond-symbol-on-dark.svg', svg(72, 72, symbolMarkup(C.white, C.lime), 'BEYOND'));
out('public/brand/beyond-symbol-on-light.svg', svg(72, 72, symbolMarkup(C.ink, C.lime), 'BEYOND'));
out('public/brand/beyond-symbol-mono.svg', svg(72, 72, symbolMarkup(C.ink, C.ink), 'BEYOND'));

// Favicon: symbol on a charcoal tile so it reads on light and dark tabs.
const fav = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 72 72"><rect width="72" height="72" rx="14" fill="${C.ink}"/><g transform="translate(10.5 10.5) scale(0.708)">${symbolMarkup(
  C.white,
  C.lime,
  FAVICON,
)}</g></svg>\n`;
// Wordmark (BEYOND ■)
const WM_H = CAP_HEIGHT;
out(
  'public/brand/beyond-wordmark-on-dark.svg',
  svg(WORDMARK_W, WM_H, wordmarkMarkup(C.white, C.lime), 'BEYOND'),
);
out(
  'public/brand/beyond-wordmark-on-light.svg',
  svg(WORDMARK_W, WM_H, wordmarkMarkup(C.ink, C.lime), 'BEYOND'),
);
// Stacked lockup (symbol over a small logotype), as on the brand card
const ST_SCALE = 0.241;
const ST_W = round(Math.max(72, LOGO_W * ST_SCALE));
const ST_TEXT_Y = 72 + 14;
const ST_H = round(ST_TEXT_Y + CAP_HEIGHT * ST_SCALE);
const stacked = (fg, lime) =>
  `<g transform="translate(${round((ST_W - 72) / 2)} 0)">${symbolMarkup(fg, lime)}</g><g fill="${fg}" transform="translate(${round(
    (ST_W - LOGO_W * ST_SCALE) / 2,
  )} ${ST_TEXT_Y}) scale(${ST_SCALE})">${glyphs.map((g) => `<path d="${g.d}"/>`).join('')}</g>`;
out('public/brand/beyond-logo-stacked-on-dark.svg', svg(ST_W, ST_H, stacked(C.white, C.lime), 'BEYOND'));
out('public/brand/beyond-logo-stacked-on-light.svg', svg(ST_W, ST_H, stacked(C.ink, C.lime), 'BEYOND'));

out('src/app/icon.svg', fav);
out('public/brand/beyond-favicon.svg', fav);

// Geometry for React components
const ts = `/* Auto-generated by scripts/build-brand.mjs — do not edit by hand. */

/** Symbol geometry on a 72 × 72 ink box. */
export const SYMBOL = ${JSON.stringify(SYMBOL, null, 2)} as const;

/** Logotype glyph outlines (Space Mono Bold, tracked 0.4em), cap top at y≈0, baseline at y=${CAP_HEIGHT}. */
export const LOGOTYPE = {
  width: ${LOGO_W},
  top: ${LOGO_TOP},
  height: ${LOGO_H},
  capHeight: ${CAP_HEIGHT},
  /** The Signal Lime square that closes the wordmark (BEYOND ■). */
  square: { x: ${round(LOGO_W + SQUARE_GAP)}, y: ${SQUARE_Y}, size: ${SQUARE} },
  wordmarkWidth: ${WORDMARK_W},
  glyphs: ${JSON.stringify(glyphs, null, 2)},
} as const;

/** Horizontal lockup metrics. */
export const LOCKUP = {
  width: ${LOCKUP_W},
  height: ${LOCKUP_H},
  textX: ${textX},
  textY: ${textY},
} as const;
`;
out('src/components/brand/logo-data.ts', ts);
console.log(`  lockup ${LOCKUP_W}×${LOCKUP_H}, logotype ${LOGO_W}×${LOGO_H}`);
