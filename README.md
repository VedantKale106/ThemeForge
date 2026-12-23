# ThemeForge

500 unique UI themes with live interactive website demos and copy-ready, framework-agnostic `DESIGN.md` AI prompts. Built with plain HTML, CSS, and vanilla JavaScript.

[![License: MIT](https://img.shields.io/badge/License-MIT-7c5cff.svg)](LICENSE)
[![Themes](https://img.shields.io/badge/Themes-500-22d3ee.svg)](#-theme-categories)
[![Stack](https://img.shields.io/badge/Stack-HTML%20%7C%20CSS%20%7C%20JS-10b981.svg)](#-tech-stack)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-f472b6.svg)](CONTRIBUTING.md)


**Live Demo:** [Click Here](https://vedantkale106.github.io/ThemeForge/)
---

## About

I built **ThemeForge** so every theme has its own visual identity instead of just swapping colors on one template. Each theme combines a distinct palette, Google Font pairing, layout structure, button style, card treatment, background texture, nav pattern, motion curve, and SVG hero visual.

Browse the gallery, preview any theme as a full responsive website across desktop, tablet, and mobile, and copy a detailed prompt containing exact design tokens so you can restyle an existing project without breaking its functionality.

---

## Features

- **500 Unique Themes** across **16 categories** (209 dark / 291 light)
- **Non-Repeating Randomization** — crypto-seeded Fisher–Yates shuffle deck (`localStorage`-backed) ensures Surprise Me and Shuffle Gallery never show the same theme twice until the full catalog cycles through
- **Live Miniature Preview Gallery** — every card renders a real HTML/CSS micro-website styled with that theme's exact DNA
- **Powerful Search & Multi-Facet Filtering** — filter by category, polarity (dark/light), layout architecture, button style, card style, or keywords (`/` shortcut to focus search)
- **Full Dedicated Interactive Demo Page** (`demo.html?theme=<id>`) featuring:
  - Sticky themed navigation (and optional persistent sidebar or marquee ticker)
  - Hero section with custom theme-reactive SVG vector centerpiece
  - Buttons, badges, alerts, live tabs, toggle switches, and intensity slider
  - Real-time **sortable & filterable data table**
  - Validated form, accordion FAQ, modal dialog, and pricing tiers
  - Click-to-copy color swatches and live typography specimen
  - Floating **ThemeForge Dock** with Prev/Next navigation (`←` / `→`), Favorites, Viewport Switcher, and Prompt Drawer
- **Copy-Ready `DESIGN.md` AI Prompts**
  - Structured as a standalone `DESIGN.md` specification (with one-click **Download DESIGN.md**)
  - **Framework-agnostic** — detects and adapts to Angular, React/Next.js, Vue/Nuxt, Svelte, Astro, server templates, or plain HTML/CSS without adding new libraries
  - Exact hex tokens & WCAG-checked button contrast
  - Google Fonts imports, type scale, spacing, radii, and border weights
  - Component recipes & motion curves
  - Optional `:root` CSS block, Tailwind v4 `@theme` mapping, compact mode, and downloadable theme JSON
  - **Strict scope-lock guardrails** (DO / DO NOT matrix + mandatory verification checklist) so AI agents never alter routes, state, API calls, forms, copy, dependencies, or logic
- **Side-by-Side Comparison** — compare any two themes live in split dual iframes
- **Favorites** persisted in `localStorage` and **Dark/Light Studio Canvas** toggle
- **Works Offline & Over `file://`** — uses classic `<script>` tags with clipboard fallback and zero build tools

---

## Design System Matrix

| Dimension | Variations | Examples |
| --- | :---: | --- |
| **Layout Architectures** | 12 | `centered-saas`, `split-editorial`, `bento-command`, `sidebar-studio`, `swiss-poster`, `broadsheet`, `terminal-split`, `retro-os`, `hud-deck`, `gallery-plinth`, `zine-collage`, `spotlight-band` |
| **Button Styles** | 10 | `crisp`, `pill`, `brutal`, `neon`, `chamfer`, `glass`, `bevel`, `editorial`, `soft`, `stamped` |
| **Card Styles** | 10 | `clean`, `glass`, `brutal`, `hud`, `glow`, `soft`, `clay`, `window`, `editorial`, `double` |
| **Surface Textures** | 12 | `clean`, `grid`, `dots`, `blueprint`, `scanlines`, `aurora`, `stripes`, `halftone`, `paper`, `spotlight`, `carbon`, `arch` |
| **Navigation Styles** | 7 | `full`, `floating`, `brutal`, `glass`, `editorial`, `terminal`, `minimal` |
| **Motion Profiles** | 8 | `snappy`, `silk`, `elastic`, `mechanical`, `float`, `pulse`, `kinetic`, `still` |
| **Hero Vector Art** | 10 | `orbital`, `bauhaus`, `wave`, `grid`, `orb`, `layers`, `leaf`, `radar`, `window`, `crest` |

---

## Theme Categories

| Category | Count | Category | Count |
| --- | :---: | --- | :---: |
| Minimalist & Swiss | 32 | Terminal & Dev | 31 |
| Dark & Obsidian | 32 | Soft & Neumorphic | 31 |
| Glass & Aurora | 32 | Playful & Pop | 31 |
| Cyberpunk & Sci-Fi | 32 | Corporate & SaaS | 31 |
| Neo-Brutalist | 31 | Cosmic & Ethereal | 31 |
| Luxury & Editorial | 31 | Warm & Culinary | 31 |
| Retro & Vintage | 31 | Artistic & Print | 31 |
| Botanical & Organic | 31 | World & Atmospheric | 31 |

---

## Project Structure

```text
ThemeForge/
├── index.html                    # Searchable & filterable gallery homepage
├── demo.html                     # Dedicated interactive demo page (?theme=<id>)
├── css/
│   ├── gallery.css               # Gallery studio UI, filters, mini-cards, modals
│   ├── demo-base.css             # Core demo website component system
│   └── demo-styles.css           # 12 layouts, 10 buttons, 10 cards, 12 textures, motion
├── js/
│   ├── fonts.js                  # Google Fonts registry & dynamic lazy loader
│   ├── themes-core.js            # Registry, normalizer, contrast & non-repeating shuffle
│   ├── themes-a.js               # Pack A: Minimalist, Dark, Glass, Cyberpunk (55)
│   ├── themes-b.js               # Pack B: Brutalist, Luxury, Retro, Botanical (51)
│   ├── themes-c.js               # Pack C: Terminal, Soft, Playful, SaaS (48)
│   ├── themes-d.js               # Pack D: Cosmic, Culinary, Artistic, World (46)
│   ├── themes-e.js               # Pack E: Minimalist, Dark, Glass, Cyberpunk (+73)
│   ├── themes-f.js               # Pack F: Brutalist, Luxury, Retro, Botanical (+73)
│   ├── themes-g.js               # Pack G: Terminal, Soft, Playful, SaaS (+76)
│   ├── themes-h.js               # Pack H: Cosmic, Culinary, Artistic, World (+78)
│   ├── prompt-builder.js         # DESIGN.md generator, CSS/Tailwind/JSON exporter
│   ├── gallery.js                # Homepage state, filtering, modals, compare tray
│   └── demo.js                   # Demo page renderer, domain copy, SVG art, dock
├── scripts/
│   └── validate.js               # Zero-dependency theme & syntax validator
├── .github/
│   ├── workflows/
│   │   ├── deploy-pages.yml      # Auto-deploy to GitHub Pages
│   │   └── validate.yml          # CI validation on push & pull requests
│   ├── ISSUE_TEMPLATE/
│   │   ├── new-theme.yml         # Submit a new theme idea
│   │   └── bug_report.yml        # Report a bug
│   └── PULL_REQUEST_TEMPLATE.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── LICENSE
└── .nojekyll
```

---

## Quick Start

No installs, bundlers, or servers are required!

### Option 1 — Open Directly
Clone the repo and open `index.html` in any modern browser:

```bash
git clone https://github.com/<your-username>/ThemeForge.git
cd ThemeForge
```

### Option 2 — Local Static Server (Recommended)
```bash
# Python 3
python -m http.server 8080

# Or Node.js
npx serve .
```
Then visit `http://localhost:8080`.

### Run Validation Tests
Verify all themes, fonts, contrast ratios, prompt exports, JS syntax, and HTML links:

```bash
node scripts/validate.js
```

---

## Tech Stack

- **HTML5** — semantic, accessible markup
- **CSS3** — custom properties, Grid, Flexbox, `backdrop-filter`, `clip-path`, `color-mix()`, responsive media queries
- **Vanilla JavaScript (ES6+)** — zero runtime dependencies, zero build step
- **Google Fonts** — dynamically loaded per theme with curated fallback stacks

---

## Contributing

Contributions are warmly welcomed! Whether you want to submit a new theme, refine contrast ratios, craft a new layout architecture, or squash a bug:

1. Check [CONTRIBUTING.md](CONTRIBUTING.md) for the exact theme tuple format and allowed style enums.
2. Run `node scripts/validate.js` to verify zero errors.
3. Open a pull request using the PR checklist.

Prefer to suggest a theme without writing code? Open a **[New Theme Request](../../issues/new?template=new-theme.yml)** issue!

---

## License

Released under the [MIT License](LICENSE). Use the themes and prompts freely in personal and commercial projects.
