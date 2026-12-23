/* ThemeForge — Zero-dependency automated validator
 * Usage: node scripts/validate.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const VALID_LAYOUTS = new Set([
  'centered-saas', 'split-editorial', 'bento-command', 'sidebar-studio',
  'swiss-poster', 'broadsheet', 'terminal-split', 'retro-os',
  'hud-deck', 'gallery-plinth', 'zine-collage', 'spotlight-band'
]);
const VALID_BTNS = new Set([
  'crisp', 'pill', 'brutal', 'neon', 'chamfer', 'glass', 'bevel', 'editorial', 'soft', 'stamped'
]);
const VALID_CARDS = new Set([
  'clean', 'glass', 'brutal', 'hud', 'glow', 'soft', 'clay', 'window', 'editorial', 'double'
]);
const VALID_TEXTURES = new Set([
  'clean', 'grid', 'dots', 'blueprint', 'scanlines', 'aurora',
  'stripes', 'halftone', 'paper', 'spotlight', 'carbon', 'arch'
]);
const VALID_NAVS = new Set([
  'full', 'floating', 'brutal', 'glass', 'editorial', 'terminal', 'minimal'
]);
const VALID_MOTIONS = new Set([
  'snappy', 'silk', 'elastic', 'mechanical', 'float', 'pulse', 'kinetic', 'still'
]);
const VALID_ARTS = new Set([
  'orbital', 'bauhaus', 'wave', 'grid', 'orb', 'layers', 'leaf', 'radar', 'window', 'crest'
]);
const VALID_DOMAINS = new Set([
  'saas', 'editorial', 'cyber', 'studio', 'finance', 'wellness',
  'dev', 'culinary', 'retro', 'museum', 'gaming', 'travel'
]);

const errors = [];
const ctx = { window: { THEMEFORGE: {} }, navigator: {}, document: undefined };
ctx.window.window = ctx.window;
vm.createContext(ctx);

const dataFiles = [
  'js/fonts.js',
  'js/themes-core.js',
  'js/themes-a.js',
  'js/themes-b.js',
  'js/themes-c.js',
  'js/themes-d.js',
  'js/themes-e.js',
  'js/themes-f.js',
  'js/themes-g.js',
  'js/themes-h.js',
  'js/prompt-builder.js'
];

let rawRegisteredCount = 0;
for (const f of dataFiles) {
  vm.runInContext(read(f), ctx, { filename: f });
  if (f === 'js/themes-core.js') {
    const origRegister = ctx.window.THEMEFORGE.registerThemes;
    const rawSeen = new Set();
    ctx.window.THEMEFORGE.registerThemes = function (rows) {
      rawRegisteredCount += rows.length;
      for (const row of rows) {
        const id = String(row[0]).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
        if (rawSeen.has(id)) errors.push(`Duplicate raw theme id before dedupe: ${id} (${row[0]})`);
        rawSeen.add(id);
      }
      return origRegister.call(this, rows);
    };
  }
}

for (const f of ['js/gallery.js', 'js/demo.js']) {
  new vm.Script(read(f), { filename: f });
}

const TF = ctx.window.THEMEFORGE;
const validCats = new Set(TF.categories.map((c) => c.id).filter((id) => id !== 'all'));
const seenIds = new Set();

function rgb(h) {
  const c = h.replace('#', '');
  return [parseInt(c.slice(0, 2), 16), parseInt(c.slice(2, 4), 16), parseInt(c.slice(4, 6), 16)];
}
function lum(h) {
  const [r, g, b] = rgb(h).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function contrast(a, b) {
  const l1 = lum(a), l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

for (const t of TF.themes) {
  if (seenIds.has(t.id)) errors.push(`Duplicate theme id: ${t.id}`);
  seenIds.add(t.id);

  if (!validCats.has(t.category)) errors.push(`[${t.id}] Invalid category: ${t.category}`);
  if (t.polarity !== 'dark' && t.polarity !== 'light') errors.push(`[${t.id}] Invalid polarity: ${t.polarity}`);
  if (!VALID_LAYOUTS.has(t.layout)) errors.push(`[${t.id}] Invalid layout: ${t.layout}`);
  if (!VALID_BTNS.has(t.btn)) errors.push(`[${t.id}] Invalid btn: ${t.btn}`);
  if (!VALID_CARDS.has(t.card)) errors.push(`[${t.id}] Invalid card: ${t.card}`);
  if (!VALID_TEXTURES.has(t.texture)) errors.push(`[${t.id}] Invalid texture: ${t.texture}`);
  if (!VALID_NAVS.has(t.nav)) errors.push(`[${t.id}] Invalid nav: ${t.nav}`);
  if (!VALID_MOTIONS.has(t.motion)) errors.push(`[${t.id}] Invalid motion: ${t.motion}`);
  if (!VALID_ARTS.has(t.heroArt)) errors.push(`[${t.id}] Invalid heroArt: ${t.heroArt}`);
  if (!VALID_DOMAINS.has(t.domain)) errors.push(`[${t.id}] Invalid domain: ${t.domain}`);

  for (const fk of [t.fonts.display, t.fonts.body, t.fonts.mono]) {
    if (!TF.fonts.FONT_DEFS[fk]) errors.push(`[${t.id}] Unknown font: ${fk}`);
  }

  for (const ck of ['bg', 'surface', 'surfaceAlt', 'ink', 'muted', 'primary', 'primaryInk', 'secondary', 'accent']) {
    if (!/^#[0-9a-f]{6}$/i.test(t.colors[ck])) {
      errors.push(`[${t.id}] Color "${ck}" must be a 6-digit hex (got ${t.colors[ck]})`);
    }
  }

  if (contrast(t.colors.primary, t.colors.primaryInk) < 4.0) {
    errors.push(`[${t.id}] Primary button contrast below 4.0:1`);
  }

  const prompt = TF.promptBuilder.buildPrompt(t);
  if (
    !prompt ||
    prompt.length < 1500 ||
    !prompt.includes(`# DESIGN.md — ${t.name}`) ||
    !prompt.includes('Angular') ||
    !prompt.includes('React') ||
    !prompt.includes('Strictly Forbidden')
  ) {
    errors.push(`[${t.id}] Generated DESIGN.md prompt is unexpectedly short or missing strict/stack-agnostic sections`);
  }
  const compact = TF.promptBuilder.buildPrompt(t, { compact: true });
  if (!compact.includes(`# DESIGN.md — ${t.name}`) || !compact.includes('Hard Scope Lock')) {
    errors.push(`[${t.id}] Compact DESIGN.md prompt is malformed`);
  }
  const css = TF.promptBuilder.buildCssTokens(t);
  if (!css.includes('--color-primary')) errors.push(`[${t.id}] CSS token export missing --color-primary`);
  JSON.parse(TF.promptBuilder.buildThemeJson(t));
}

// Verify HTML local asset references
for (const page of ['index.html', 'demo.html']) {
  const html = read(page);
  for (const m of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
    const u = m[1];
    if (/^(https?:|#|mailto:)/.test(u) || u.includes('?')) continue;
    if (!fs.existsSync(path.join(ROOT, u))) {
      errors.push(`[${page}] Missing local asset: ${u}`);
    }
  }
}

console.log(`Validated ${TF.themes.length} themes across ${validCats.size} categories.`);
if (errors.length) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  errors.forEach((e) => console.error(' - ' + e));
  process.exit(1);
}
console.log('ALL CHECKS PASSED!');
