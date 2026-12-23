# Contributing to ThemeForge

Thanks for helping grow **ThemeForge**! Because the entire project uses pure HTML, CSS, and vanilla JavaScript with zero build step, contributing is fast and approachable.

---

## Ways to Contribute

1. **Add a new unique theme** (most popular!)
2. **Improve accessibility / contrast** on existing themes
3. **Add new visual building blocks** (layout architectures, button styles, card styles, SVG hero art, surface textures)
4. **Fix bugs or polish mobile responsiveness**
5. **Suggest ideas** using our [GitHub Issue Templates](.github/ISSUE_TEMPLATE/)

---

## Adding a New Theme

Themes live inside four category packs in `js/`:

- `js/themes-a.js` — `minimalist`, `dark`, `glass`, `cyberpunk`
- `js/themes-b.js` — `brutalist`, `luxury`, `retro`, `botanical`
- `js/themes-c.js` — `terminal`, `soft`, `playful`, `saas`
- `js/themes-d.js` — `cosmic`, `culinary`, `artistic`, `regional`

Each theme is a single compact tuple passed to `TF.registerThemes([...])`:

```js
[
  'My Theme Name',                  // Unique human-readable name (auto-slugified ID)
  'minimalist',                     // Category ID (see list below)
  'light',                          // Polarity: 'dark' | 'light'
  'One-line description of mood.',  // Concise design philosophy
  [
    '#f7f7f5', // bg
    '#ffffff', // surface
    '#ecece8', // surfaceAlt
    '#111111', // ink
    '#5e5e5a', // muted
    '#e1251b', // primary (primaryInk is auto-selected for best WCAG contrast!)
    '#111111', // secondary
    '#e1251b', // accent
    '#d4d4cf'  // border (6-digit hex or rgba(...))
  ],
  ['Archivo', 'Inter', 'IBM Plex Mono'], // [display, body, mono] from js/fonts.js
  [
    8,               // radius (px)
    1,               // borderWidth (px)
    'none',          // headingTransform: 'none' | 'uppercase'
    '-0.03em',       // headingTracking
    'swiss-poster',  // layout
    'editorial',     // button style
    'clean',         // card style
    'grid',          // surface texture
    'editorial',     // nav style
    'snappy',        // motion profile
    'grid',          // hero SVG art
    'balanced'       // density: 'spacious' | 'balanced' | 'compact'
  ],
  'studio',                        // Demo copy domain
  'swiss,grid,clean,modern,red'    // Comma-separated search keywords
]
```

### Allowed Values

- **Categories:** `minimalist`, `dark`, `glass`, `cyberpunk`, `brutalist`, `luxury`, `retro`, `botanical`, `terminal`, `soft`, `playful`, `saas`, `cosmic`, `culinary`, `artistic`, `regional`
- **Layouts (12):** `centered-saas`, `split-editorial`, `bento-command`, `sidebar-studio`, `swiss-poster`, `broadsheet`, `terminal-split`, `retro-os`, `hud-deck`, `gallery-plinth`, `zine-collage`, `spotlight-band`
- **Buttons (10):** `crisp`, `pill`, `brutal`, `neon`, `chamfer`, `glass`, `bevel`, `editorial`, `soft`, `stamped`
- **Cards (10):** `clean`, `glass`, `brutal`, `hud`, `glow`, `soft`, `clay`, `window`, `editorial`, `double`
- **Textures (12):** `clean`, `grid`, `dots`, `blueprint`, `scanlines`, `aurora`, `stripes`, `halftone`, `paper`, `spotlight`, `carbon`, `arch`
- **Navs (7):** `full`, `floating`, `brutal`, `glass`, `editorial`, `terminal`, `minimal`
- **Motions (8):** `snappy`, `silk`, `elastic`, `mechanical`, `float`, `pulse`, `kinetic`, `still`
- **Hero Arts (10):** `orbital`, `bauhaus`, `wave`, `grid`, `orb`, `layers`, `leaf`, `radar`, `window`, `crest`
- **Domains (12):** `saas`, `editorial`, `cyber`, `studio`, `finance`, `wellness`, `dev`, `culinary`, `retro`, `museum`, `gaming`, `travel`

### Using a New Google Font

If your theme uses a font not yet listed in `js/fonts.js`, add an entry to `FONT_DEFS` with its Google Fonts v2 `query` string and reliable `fallback` stack.

---

## Quality Guidelines

- **Keep it genuinely distinct** — don't submit a minor color tweak of an existing theme.
- **Check contrast** — ensure `ink` reads clearly against `bg` and `surface`.
- **Keep pure vanilla stack** — no frameworks, npm runtime dependencies, or build steps.
- **Respect `file://` compatibility** — use classic `<script>` tags rather than ES modules.

---

## Submitting a Pull Request

1. Fork this repository and create a branch:
   ```bash
   git checkout -b feat/add-my-theme
   ```
2. Make your changes and test locally by opening `index.html` and `demo.html?theme=<your-theme-id>`.
3. Run the automated validator:
   ```bash
   node scripts/validate.js
   ```
4. Commit with a clear message and open a Pull Request!

Thank you for contributing to ThemeForge!
