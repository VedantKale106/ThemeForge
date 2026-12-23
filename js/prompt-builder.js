/* ThemeForge — AI-Ready DESIGN.md Generator & Token Exporter */
(function (global) {
  const TF = (global.THEMEFORGE = global.THEMEFORGE || {});

  const LAYOUT_SPECS = {
    'centered-saas': 'Centered monumental hero with generous whitespace, floating focal showcase below headline, balanced 3-column feature grid, crisp pricing/table bands.',
    'split-editorial': 'Asymmetric 2-column split hero (editorial headline left, framed visual specimen right), strong hairline section dividers, generous reading measure.',
    'bento-command': 'Modular Bento dashboard layout with asymmetric multi-span grid tiles (lead card spans 2 columns on desktop), crisp unified gap rhythm.',
    'sidebar-studio': 'App-shell workspace with persistent left navigation rail (~230px, collapsing on mobile), sticky topbar, dashboard-first content canvas.',
    'swiss-poster': 'Strict International Typographic Style: oversized left-aligned poster headline, visible column rhythm, numbered section indexes (01, 02, 03).',
    'broadsheet': 'Editorial newspaper broadsheet with double-rule horizontal dividers, multi-column lead copy, crisp rule-separated content blocks.',
    'terminal-split': 'Command-line inspired split layout with monospace prompt prefix (`$`), blinking cursor accent, structured technical data panels.',
    'retro-os': 'Classic desktop OS aesthetic with beveled application window chrome, titlebar indicators, scrolling ticker strip, tactile system dialogs.',
    'hud-deck': 'Tactical cockpit HUD with chamfered corners, angled hero panel accented by a crisp left signal bar, telemetry cards and status indicators.',
    'gallery-plinth': 'Ultra-spacious museum/gallery plinth cadence with expansive vertical padding, restrained minimal chrome, framed centerpiece visuals.',
    'zine-collage': 'Energetic indie zine rhythm with kinetic marquee strip, slightly offset/rotated badges, playful alternating card elevation.',
    'spotlight-band': 'Full-bleed primary color-blocked hero band creating dramatic contrast against alternating light/dark content sections below.'
  };

  const BTN_SPECS = {
    brutal: 'Thick solid ink border (2.5px), hard offset drop shadow (4px 4px 0 ink), uppercase bold text; lifts (-2px,-2px) on hover, depresses (3px,3px) on active.',
    pill: 'Full pill radius (999px), generous horizontal padding, smooth gradient fill on primary action, subtle lift and brightness increase on hover.',
    neon: 'Transparent/tinted wireframe with vivid primary border and outer+inner neon glow bloom; fills solid with stronger glow on hover.',
    chamfer: '45-degree chamfered corners via CSS clip-path polygon, monospace uppercase tracking, crisp mechanical hover lift.',
    bevel: 'Classic 3D beveled borders (light top/left, dark bottom/right) that invert on active press for nostalgic tactile feedback.',
    glass: 'Translucent frosted surface with backdrop-filter: blur(14px), crisp specular top border highlight, soft floating shadow.',
    editorial: 'Zero border-radius, minimal uppercase text with crisp bottom hairline rule; primary button uses solid inverted ink block.',
    soft: 'Borderless neumorphic extruded button using opposing dark/light soft shadows; flips to inset shadow when pressed.',
    stamped: 'Dashed ink border (2px) with monospace tracking for secondary actions; solid stamped border on primary CTA.',
    crisp: 'Clean modern rounded button with sharp contrast, subtle translateY(-2px) hover lift, and smooth color transition.'
  };

  const CARD_SPECS = {
    brutal: 'Thick ink borders (2.5px) with solid hard offset shadow (6px 6px 0 ink); expands shadow to 9px on hover.',
    glass: 'Translucent frosted glass surface (`backdrop-filter: blur(22px) saturate(145%)`), subtle specular 1px border, soft ambient drop shadow.',
    hud: 'Chamfered corner clip-path (16px), glowing accent edge stripe at top-right corner, subtle inner tint.',
    editorial: 'Transparent background with no shadow, separated purely by top 1.5px horizontal hairline rules and tight padding rhythm.',
    soft: 'Borderless soft-UI/neumorphic elevation using balanced opposing light & dark diffused outer shadows.',
    clay: 'Plump claymorphic 3D card with thick soft white border, outer tinted drop shadow, and inset bottom lip highlight.',
    window: 'Retro OS application window with solid colored titlebar strip, bevel edge borders, and system control glyphs (`_ □ ×`).',
    glow: 'Dark/deep card framed by subtle accent-tinted border that intensifies into an atmospheric glow halo on hover.',
    double: 'Refined 3px double-line decorative border with zero drop shadow for classic editorial prestige.',
    clean: 'Crisp surface plane with hairline 1px border, balanced padding, subtle hover lift and primary border highlight.'
  };

  const TEXTURE_SPECS = {
    grid: 'Subtle architectural CSS linear-gradient graph grid (38px × 38px) blended behind content.',
    dots: 'Fine repeating radial-gradient dot matrix (22px spacing) at low opacity.',
    blueprint: 'Dual-scale drafting blueprint grid (80px major, 16px minor) tinted with primary accent.',
    scanlines: 'Horizontal CRT scanline repeating-linear-gradient (4px pitch) at subtle contrast.',
    aurora: 'Multi-point large radial-gradient mesh blooms combining primary, secondary, and accent hues.',
    stripes: 'Subtle 45° diagonal repeating stripe motif for tactile print/industrial depth.',
    halftone: 'Pop-art / print-inspired radial halftone dot texture tinted with primary hue.',
    paper: 'Ultra-fine organic grain specks suggesting tactile cotton/washi paper stock.',
    spotlight: 'Dramatic top-centered radial spotlight gradient gently illuminating the hero zone.',
    carbon: 'Fine woven diagonal carbon-fiber micro-pattern for technical/motorsport texture.',
    arch: 'Wide vertical architectural hairline column guides (160px rhythm).',
    clean: 'Pure flat solid background with zero texture overlay for maximum clarity.'
  };

  const MOTION_SPECS = {
    elastic: 'Playful spring easing `cubic-bezier(0.34, 1.56, 0.64, 1)`, 320ms transitions, lively hover overshoot.',
    silk: 'Luxurious slow deceleration `cubic-bezier(0.16, 1, 0.3, 1)`, 460ms transitions, effortless glide.',
    snappy: 'Crisp product feel `cubic-bezier(0.2, 0.8, 0.2, 1)`, 170ms micro-interactions.',
    mechanical: 'Stepped retro timing `steps(4, end)`, 180ms crisp quantized state changes.',
    float: 'Gentle continuous ambient bobbing on focal visual elements (5s ease-in-out loop).',
    pulse: 'Subtle status indicator heartbeat pulse drawing attention to live markers.',
    kinetic: 'High-energy continuous marquee ticker motion (14s linear loop) and crisp shifts.',
    still: 'Minimal/zero-motion discipline prioritizing editorial stillness and instant feedback.'
  };

  function getLayoutMetrics(t) {
    return {
      sectionPy: t.density === 'spacious' ? '92px' : t.density === 'compact' ? '56px' : '76px',
      gap: t.density === 'spacious' ? '26px' : t.density === 'compact' ? '14px' : '20px',
      radiusSm: Math.max(0, Math.round(t.radius * 0.55)),
      radiusBtn: t.btn === 'pill' ? '999px' : `${Math.max(0, Math.round(t.radius * 0.7))}px`
    };
  }

  function buildCssTokens(t) {
    const fonts = TF.fonts;
    const disp = fonts ? fonts.getFontStack(t.fonts.display) : t.fonts.display;
    const body = fonts ? fonts.getFontStack(t.fonts.body) : t.fonts.body;
    const mono = fonts ? fonts.getFontStack(t.fonts.mono) : t.fonts.mono;
    const importLine = fonts ? fonts.getGoogleFontsImport([t.fonts.display, t.fonts.body, t.fonts.mono]) : '';
    const m = getLayoutMetrics(t);

    return `${importLine ? importLine + '\n\n' : ''}:root {
  /* Color Palette — ${t.name} (${t.polarity} mode) */
  --color-bg: ${t.colors.bg};
  --color-surface: ${t.colors.surface};
  --color-surface-alt: ${t.colors.surfaceAlt};
  --color-ink: ${t.colors.ink};
  --color-muted: ${t.colors.muted};
  --color-primary: ${t.colors.primary};
  --color-primary-ink: ${t.colors.primaryInk};
  --color-secondary: ${t.colors.secondary};
  --color-accent: ${t.colors.accent};
  --color-border: ${t.colors.border};
  --color-success: ${t.colors.success};
  --color-warning: ${t.colors.warning};
  --color-danger: ${t.colors.danger};

  /* Typography */
  --font-display: ${disp};
  --font-body: ${body};
  --font-mono: ${mono};
  --heading-tracking: ${t.tracking};
  --heading-transform: ${t.casing};

  /* Shape & Rhythm */
  --radius-card: ${t.radius}px;
  --radius-sm: ${m.radiusSm}px;
  --radius-btn: ${m.radiusBtn};
  --border-width: ${t.borderW}px;
  --section-py: ${m.sectionPy};
  --grid-gap: ${m.gap};
  --container-max: 1200px;
}`;
  }

  function buildTailwindBlock(t) {
    return `@theme {
  --color-background: ${t.colors.bg};
  --color-surface: ${t.colors.surface};
  --color-surface-alt: ${t.colors.surfaceAlt};
  --color-foreground: ${t.colors.ink};
  --color-muted: ${t.colors.muted};
  --color-primary: ${t.colors.primary};
  --color-secondary: ${t.colors.secondary};
  --color-accent: ${t.colors.accent};
  --color-border: ${t.colors.border};
  --font-display: "${t.fonts.display}", sans-serif;
  --font-sans: "${t.fonts.body}", sans-serif;
  --font-mono: "${t.fonts.mono}", monospace;
  --radius-card: ${t.radius}px;
}`;
  }

  function buildPrompt(t, opts) {
    const options = Object.assign(
      { includeTokens: true, includeTailwind: false, includeGuardrails: true, compact: false },
      opts || {}
    );
    const cat = (TF.categories.find((c) => c.id === t.category) || {}).label || t.category;
    const m = getLayoutMetrics(t);
    const fonts = TF.fonts;
    const fontsUrl = fonts ? fonts.getGoogleFontsUrl([t.fonts.display, t.fonts.body, t.fonts.mono]) : '';

    if (options.compact) {
      let short = `# DESIGN.md — ${t.name}

> ThemeForge Spec · ${cat} · ${t.polarity.toUpperCase()} mode
> Philosophy: ${t.tagline}

## Tokens
- **Colors:** bg \`${t.colors.bg}\`, surface \`${t.colors.surface}\`, surface-alt \`${t.colors.surfaceAlt}\`, ink \`${t.colors.ink}\`, muted \`${t.colors.muted}\`, primary \`${t.colors.primary}\` (ink \`${t.colors.primaryInk}\`), secondary \`${t.colors.secondary}\`, accent \`${t.colors.accent}\`, border \`${t.colors.border}\`, success \`${t.colors.success}\`, warning \`${t.colors.warning}\`, danger \`${t.colors.danger}\`.
- **Fonts:** Display \`${t.fonts.display}\` (tracking \`${t.tracking}\`, transform \`${t.casing}\`), Body \`${t.fonts.body}\`, Mono \`${t.fonts.mono}\`.
- **Shape & Style:** radius \`${t.radius}px\` (btn \`${m.radiusBtn}\`, sm \`${m.radiusSm}px\`), border \`${t.borderW}px\`, density \`${t.density}\`, layout \`${t.layout}\`, buttons \`${t.btn}\`, cards \`${t.card}\`, texture \`${t.texture}\`, nav \`${t.nav}\`, motion \`${t.motion}\`.

## Execution
First detect this project's existing stack and styling mechanism (Angular SCSS/CSS, React/Next.js CSS Modules/Tailwind/styled-components, Vue/Nuxt scoped styles, Svelte, Astro, server templates, plain HTML/CSS, etc.) and apply these tokens using the project's EXISTING styling system — do NOT add or swap frameworks or styling libraries.`;

      if (options.includeGuardrails) {
        short += `

## Hard Scope Lock (DO NOT VIOLATE)
- **Visual styling ONLY** (colors, typography, font loading, borders, radii, shadows, surface backgrounds, spacing tokens, decorative CSS motion).
- **DO NOT touch** business logic, API/HTTP calls, state/stores/hooks/signals/services, routes/guards, form bindings (\`name\`, \`id\`, \`formControlName\`, \`ngModel\`, \`v-model\`, \`register\`), validation, event handlers, props/inputs/outputs, auth/permissions, i18n keys, copy/text, images/logos, \`data-testid\`/\`aria-*\`/DOM hooks, tests, build configs, or \`package.json\`.
- Keep diffs minimal and strictly scoped to theming. Verify build passes and confirm zero functional changes.`;
      }
      return short;
    }

    const parts = [
      `# DESIGN.md — ${t.name}`,
      ``,
      `> **Apply this design specification to visually restyle the existing project using the _${t.name}_ theme.**`,
      `> This spec is **framework-agnostic** and designed to be followed strictly without changing any non-visual code.`,
      ``,
      `| Property | Value |`,
      `| :--- | :--- |`,
      `| **Theme Name** | ${t.name} (\`${t.id}\`) |`,
      `| **Category** | ${cat} |`,
      `| **Color Polarity** | \`${t.polarity}\` mode |`,
      `| **Design Direction** | ${t.tagline} |`,
      `| **Style Keywords** | ${t.tags.join(', ')} |`,
      `| **Layout Archetype** | \`${t.layout}\` |`,
      `| **Density** | \`${t.density}\` (section padding \`${m.sectionPy}\`, gap \`${m.gap}\`) |`,
      `| **Component Styles** | Nav: \`${t.nav}\` · Buttons: \`${t.btn}\` · Cards: \`${t.card}\` |`,
      `| **Surface & Motion** | Texture: \`${t.texture}\` · Motion: \`${t.motion}\` |`,
      ``,
      `---`,
      ``,
      `## 0. Tech-Stack Detection & Integration Rule (Read First)`,
      ``,
      `Before editing any file, inspect the repository to identify the existing frontend stack and styling layer, then map the tokens in this \`DESIGN.md\` **exclusively into the mechanism the project already uses**:`,
      ``,
      `- **Angular:** Global theme/tokens in \`src/styles.scss\` (or \`styles.css\`) and component-level stylesheets respecting existing \`ViewEncapsulation\` and existing UI library tokens (e.g., Angular Material / PrimeNG / custom CSS vars).`,
      `- **React / Next.js:** Existing global stylesheet (\`globals.css\` / \`index.css\`), CSS Modules, Tailwind config/\`@theme\`, or existing CSS-in-JS theme provider (styled-components / Emotion / MUI / Chakra).`,
      `- **Vue / Nuxt:** Global theme stylesheet plus existing \`<style scoped>\` / SCSS blocks or configured UI theme file.`,
      `- **Svelte / SvelteKit / Solid / Astro:** Existing global stylesheet and scoped component styles.`,
      `- **Server-rendered / Other (Django, Flask/Jinja, Rails, Laravel/Blade, ASP.NET/Blazor, PHP, plain HTML/CSS/JS):** Existing static stylesheets, template layout head for fonts, and native CSS custom properties.`,
      `- **Component / Utility Libraries (Tailwind, Bootstrap, Material, AntD, shadcn/ui, etc.):** Override theme variables/tokens using the library's existing theming API rather than fighting or replacing it.`,
      ``,
      `**Do NOT install new packages, introduce a new styling library, switch CSS methodologies, migrate frameworks, or restructure the project.**`
    ];

    if (options.includeGuardrails) {
      parts.push(
        ``,
        `---`,
        ``,
        `## 1. Strict Scope Lock — Non-Negotiable Rules`,
        ``,
        `This is a **pure visual theming task**. Treat every non-visual detail as frozen.`,
        ``,
        `### ✅ Allowed (ONLY These Changes)`,
        `- Add/update semantic theme tokens (colors, typography, radii, borders, shadows, spacing rhythm, surface backgrounds).`,
        `- Load the declared fonts through the project's existing entry point (e.g., \`index.html\`, root layout metadata/font loader, or global stylesheet \`@import\`).`,
        `- Update stylesheets, theme config files, or purely presentational style classes so UI elements visually match this spec.`,
        `- Add subtle CSS hover/focus/active states and decorative transitions respecting \`prefers-reduced-motion\`.`,
        ``,
        `### ⛔ Strictly Forbidden (DO NOT TOUCH)`,
        `- **Business Logic & Data:** Do NOT edit services, stores, reducers, context providers, hooks, signals, composables, observables, controllers, utilities, API/HTTP clients, endpoints, GraphQL queries, mocks, DTOs, schemas, or backend/database code.`,
        `- **Routing & Navigation:** Do NOT change route paths, router configs, route guards, redirects, lazy loading, or link \`href\`/\`routerLink\`/\`to\` destinations.`,
        `- **Component Contracts & Interactivity:** Do NOT rename, remove, or change component names, props, \`@Input\`/\`@Output\`, emits, callbacks, event listeners, lifecycle hooks, or conditional rendering logic.`,
        `- **Forms & Validation:** Do NOT modify form control bindings (\`name\`, \`id\`, \`formControlName\`, \`ngModel\`, \`register(...)\`, \`v-model\`, \`bind:value\`), validation rules, or submit handlers.`,
        `- **Copy, Content & Assets:** Do NOT rewrite text, headings, labels, placeholders, error messages, i18n/translation keys, images, icons (unless strictly recoloring via CSS), or brand logos.`,
        `- **Selectors, Accessibility & Tests:** Do NOT remove or rename \`data-testid\`, \`id\`, \`aria-*\`, \`role\`, \`tabIndex\`, template refs, or test files.`,
        `- **Dependencies & Config:** Do NOT edit \`package.json\`, lockfiles, \`angular.json\`, \`tsconfig.*\`, bundler configs, linter configs, CI workflows, or unrelated untouched files.`,
        `- **No Unrequested Refactors:** Do NOT reformat untouched files, reorganize folders, convert file types (e.g., JS → TS or CSS → SCSS), or "clean up" unrelated code.`,
        ``,
        `> **If matching a design detail would require changing logic, markup behavior, or a dependency, STOP and skip that detail — preserve existing behavior first, always.**`
      );
    }

    parts.push(
      ``,
      `---`,
      ``,
      `## 2. Color System`,
      ``,
      `| Token | Hex | Role |`,
      `| :--- | :--- | :--- |`,
      `| \`--color-bg\` | \`${t.colors.bg}\` | Global page background canvas |`,
      `| \`--color-surface\` | \`${t.colors.surface}\` | Cards, panels, nav, modals, drawers |`,
      `| \`--color-surface-alt\` | \`${t.colors.surfaceAlt}\` | Table headers, chips, hover planes, secondary bars |`,
      `| \`--color-ink\` | \`${t.colors.ink}\` | Primary headings and body text |`,
      `| \`--color-muted\` | \`${t.colors.muted}\` | Secondary copy, captions, metadata |`,
      `| \`--color-primary\` | \`${t.colors.primary}\` | Primary CTA, active indicators, brand accent |`,
      `| \`--color-primary-ink\` | \`${t.colors.primaryInk}\` | Text/icon color placed on \`--color-primary\` |`,
      `| \`--color-secondary\` | \`${t.colors.secondary}\` | Secondary actions, supporting highlights |`,
      `| \`--color-accent\` | \`${t.colors.accent}\` | Accent tags, visual markers, micro-highlights |`,
      `| \`--color-border\` | \`${t.colors.border}\` | Hairlines, dividers, input & card borders |`,
      `| \`--color-success\` | \`${t.colors.success}\` | Positive/operational semantic state |`,
      `| \`--color-warning\` | \`${t.colors.warning}\` | Caution/pending semantic state |`,
      `| \`--color-danger\` | \`${t.colors.danger}\` | Error/destructive semantic state |`,
      ``,
      `- Maintain WCAG AA contrast across all headings, body copy, labels, inputs, badges, and buttons.`,
      ``,
      `## 3. Typography`,
      ``,
      `| Role | Font Family | Guidance |`,
      `| :--- | :--- | :--- |`,
      `| **Display / Headings** | \`${t.fonts.display}\` | Weight \`700–800\`, letter-spacing \`${t.tracking}\`, text-transform \`${t.casing}\` |`,
      `| **Body / UI Text** | \`${t.fonts.body}\` | Base \`15px\`, line-height \`1.6\`, crisp readable measure |`,
      `| **Mono / Code / Metrics** | \`${t.fonts.mono}\` | Tabular numerals for metrics, badges, tables, and code |`,
      ``,
      `- **Responsive Type Scale:** H1 \`clamp(2.4rem, 5.2vw, 4.4rem)\`, H2 \`clamp(1.7rem, 3.2vw, 2.65rem)\`, H3 \`18px–22px\`, Eyebrow \`11px\` uppercase with \`0.1em\` tracking.`,
      fontsUrl ? `- **Google Fonts Source:** \`${fontsUrl}\` (always include reliable system fallbacks).` : `- Include reliable system fallback stacks for every declared font.`,
      ``,
      `## 4. Layout, Spacing & Elevation`,
      ``,
      `- **Layout Archetype (\`${t.layout}\`):** ${LAYOUT_SPECS[t.layout] || ''}`,
      `- **Apply carefully:** Adapt visual rhythm, spacing, and container styling without removing, hiding, or breaking existing sections, navigation items, or interactive flows.`,
      `- **Density (\`${t.density}\`):** Section vertical padding \`${m.sectionPy}\`, grid gap \`${m.gap}\`, container max-width \`1200px\`.`,
      `- **Shape & Border System:** Card/panel radius \`${t.radius}px\`, input/chip radius \`${m.radiusSm}px\`, button radius \`${m.radiusBtn}\`, border width \`${t.borderW}px\`.`,
      `- **Background Texture (\`${t.texture}\`):** ${TEXTURE_SPECS[t.texture] || ''}`,
      `- **Responsive Targets:** Verify \`390px\` (mobile), \`768px\` (tablet), and \`1440px\` (desktop) with zero horizontal overflow.`,
      ``,
      `## 5. Component Specifications`,
      ``,
      `- **Navigation (\`${t.nav}\`):** Style the existing header/sidebar to match the \`${t.nav}\` treatment while preserving every existing link, route, and menu trigger.`,
      `- **Buttons (\`${t.btn}\`):** ${BTN_SPECS[t.btn] || ''}`,
      `- **Cards & Containers (\`${t.card}\`):** ${CARD_SPECS[t.card] || ''}`,
      `- **Forms & Inputs:** Clear label contrast, \`${t.colors.surface}\`/\`${t.colors.bg}\` depth, \`${t.colors.border}\` borders, accessible focus ring using \`color-mix(in srgb, ${t.colors.primary} 22%, transparent)\`, and distinct error/disabled styling.`,
      `- **Tables & Lists:** Contained in themed surface card, uppercase monospace headers on \`--color-surface-alt\`, subtle row dividers, clear hover tint.`,
      `- **Badges, Tabs, Alerts & Modals:** Cohesive corner radius matching buttons, tinted semantic backgrounds, accessible focus states, crisp backdrop blur on overlays.`,
      `- **Preserve All States:** Explicitly style hover, focus-visible, active, disabled, loading, empty, and error states.`,
      ``,
      `## 6. Motion & Accessibility`,
      ``,
      `- **Animation Profile (\`${t.motion}\`):** ${MOTION_SPECS[t.motion] || ''}`,
      `- **Reduced Motion:** Always wrap decorative loops and transforms inside \`@media (prefers-reduced-motion: reduce)\`.`
    );

    if (options.includeTokens) {
      parts.push('', `## 7. Design Tokens (CSS Custom Properties)`, '', 'Map these tokens into the project\'s existing theme layer (no new libraries needed):', '', '```css', buildCssTokens(t), '```');
    }

    if (options.includeTailwind) {
      parts.push('', `## Optional: Tailwind v4 \`@theme\` Mapping`, '', 'Use **only** if the project already uses Tailwind v4:', '', '```css', buildTailwindBlock(t), '```');
    }

    if (options.includeGuardrails) {
      parts.push(
        ``,
        `---`,
        ``,
        `## 8. Mandatory Verification Checklist (Before Finishing)`,
        ``,
        `1. Confirm the diff touches **only** theme/style/font-loading files (or purely visual class/style bindings) — zero changes to logic, APIs, routes, forms, copy, dependencies, or tests.`,
        `2. Run the project's existing build/typecheck command (if present) and verify it succeeds cleanly with no new errors.`,
        `3. Confirm mobile (\`390px\`), tablet (\`768px\`), and desktop (\`1440px\`) layouts have zero overflow, clipped controls, or unreadable contrast.`,
        `4. Confirm interactive states (hover, focus-visible, active, disabled, modal/dropdown open, validation errors) remain fully functional.`,
        `5. Summarize: **(a)** detected tech stack & styling layer, **(b)** exact files modified, and **(c)** explicit confirmation that no functionality or non-visual code was changed.`
      );
    }

    return parts.join('\n');
  }

  function buildThemeJson(t) {
    return JSON.stringify(
      {
        name: t.name,
        id: t.id,
        category: t.category,
        polarity: t.polarity,
        tagline: t.tagline,
        colors: t.colors,
        fonts: t.fonts,
        designSystem: {
          radius: t.radius,
          borderWidth: t.borderW,
          headingTransform: t.casing,
          headingTracking: t.tracking,
          layout: t.layout,
          buttonStyle: t.btn,
          cardStyle: t.card,
          texture: t.texture,
          navStyle: t.nav,
          motion: t.motion,
          density: t.density,
          heroArt: t.heroArt
        },
        tags: t.tags
      },
      null,
      2
    );
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    // Fallback works over file:// and older browsers
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, text.length);
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  TF.promptBuilder = {
    buildPrompt,
    buildCssTokens,
    buildTailwindBlock,
    buildThemeJson,
    copyText,
    LAYOUT_SPECS,
    BTN_SPECS,
    CARD_SPECS,
    TEXTURE_SPECS,
    MOTION_SPECS
  };
})(window);
