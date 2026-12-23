/* ThemeForge — AI-Ready Redesign Prompt Generator & Token Exporter */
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

  function buildCssTokens(t) {
    const fonts = TF.fonts;
    const disp = fonts ? fonts.getFontStack(t.fonts.display) : t.fonts.display;
    const body = fonts ? fonts.getFontStack(t.fonts.body) : t.fonts.body;
    const mono = fonts ? fonts.getFontStack(t.fonts.mono) : t.fonts.mono;
    const importLine = fonts ? fonts.getGoogleFontsImport([t.fonts.display, t.fonts.body, t.fonts.mono]) : '';
    const sectionPy = t.density === 'spacious' ? '92px' : t.density === 'compact' ? '56px' : '76px';
    const gap = t.density === 'spacious' ? '26px' : t.density === 'compact' ? '14px' : '20px';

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
  --radius-sm: ${Math.max(0, Math.round(t.radius * 0.55))}px;
  --radius-btn: ${t.btn === 'pill' ? '999px' : `${Math.max(0, Math.round(t.radius * 0.7))}px`};
  --border-width: ${t.borderW}px;
  --section-py: ${sectionPy};
  --grid-gap: ${gap};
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
    const sectionPy = t.density === 'spacious' ? '92px' : t.density === 'compact' ? '56px' : '76px';
    const gap = t.density === 'spacious' ? '26px' : t.density === 'compact' ? '14px' : '20px';

    if (options.compact) {
      let short = `Redesign the visual UI of my existing project using the "${t.name}" design theme (${cat}, ${t.polarity} mode).
Philosophy: ${t.tagline}

Palette: bg ${t.colors.bg}, surface ${t.colors.surface}, alt ${t.colors.surfaceAlt}, ink ${t.colors.ink}, muted ${t.colors.muted}, primary ${t.colors.primary} (ink ${t.colors.primaryInk}), secondary ${t.colors.secondary}, accent ${t.colors.accent}, border ${t.colors.border}.
Typography: Display "${t.fonts.display}" (tracking ${t.tracking}, transform ${t.casing}), Body "${t.fonts.body}", Mono "${t.fonts.mono}".
Shape & Style: Radius ${t.radius}px, Border ${t.borderW}px, Density ${t.density}, Layout "${t.layout}", Buttons "${t.btn}", Cards "${t.card}", Surface Texture "${t.texture}", Nav "${t.nav}", Motion "${t.motion}".`;
      if (options.includeGuardrails) {
        short += `\n\nStrict rule: Only transform visual styling, layout presentation, typography, spacing, and animations. DO NOT change, remove, or break any existing functionality, routes, API calls, state logic, form field names, event handlers, or accessibility attributes.`;
      }
      return short;
    }

    const parts = [
      `# UI Redesign Specification — "${t.name}" Theme`,
      ``,
      `Completely redesign the visual identity and UI styling of my existing project using the **${t.name}** theme from ThemeForge (**${cat}**, **${t.polarity.toUpperCase()} mode**).`,
      ``,
      `> **Design Direction:** ${t.tagline}`,
      `> **Style Keywords:** ${t.tags.join(', ')}`,
      ``,
      `## 1. Visual Color System`,
      `- **Background Canvas:** \`${t.colors.bg}\` (global page base)`,
      `- **Primary Surface:** \`${t.colors.surface}\` (cards, nav, panels, modals)`,
      `- **Alternate Surface:** \`${t.colors.surfaceAlt}\` (table headers, chips, hover planes, secondary bars)`,
      `- **Primary Text (Ink):** \`${t.colors.ink}\``,
      `- **Muted / Secondary Text:** \`${t.colors.muted}\``,
      `- **Primary Brand Action:** \`${t.colors.primary}\` (paired text color: \`${t.colors.primaryInk}\`)`,
      `- **Secondary Accent:** \`${t.colors.secondary}\``,
      `- **Highlight Accent:** \`${t.colors.accent}\``,
      `- **Border / Divider:** \`${t.colors.border}\``,
      `- **Semantic States:** Success \`${t.colors.success}\` | Warning \`${t.colors.warning}\` | Danger \`${t.colors.danger}\``,
      `- Maintain strong WCAG contrast across all headings, body text, form labels, and buttons.`,
      ``,
      `## 2. Typography System`,
      `- **Display / Headings:** \`${t.fonts.display}\` (weight 700–800, letter-spacing \`${t.tracking}\`, text-transform \`${t.casing}\`)`,
      `- **Body / UI Text:** \`${t.fonts.body}\` (base \`15px\`, line-height \`1.6\`, crisp readable measure)`,
      `- **Code / Badges / Metrics / Mono:** \`${t.fonts.mono}\``,
      `- **Responsive Type Scale:** H1 \`clamp(2.4rem, 5.2vw, 4.4rem)\`, H2 \`clamp(1.7rem, 3.2vw, 2.65rem)\`, H3 \`18px–22px\`, Eyebrow \`11px\` uppercase with \`0.1em\` tracking.`,
      ``,
      `## 3. Layout Architecture & Spacing`,
      `- **Layout Archetype:** \`${t.layout}\` — ${LAYOUT_SPECS[t.layout] || ''}`,
      `- **Density:** \`${t.density}\` (section vertical padding: \`${sectionPy}\`, grid gap: \`${gap}\`, container max-width: \`1200px\`).`,
      `- Fully responsive across desktop (1440px), tablet (768px), and mobile (390px) with clean single-column collapse and overflow protection.`,
      ``,
      `## 4. Surface Texture, Shape & Borders`,
      `- **Border Radius:** \`${t.radius}px\` cards/panels, \`${Math.max(0, Math.round(t.radius * 0.55))}px\` inputs/chips, \`${t.btn === 'pill' ? '999px' : `${Math.max(0, Math.round(t.radius * 0.7))}px`}\` buttons.`,
      `- **Border Weight:** \`${t.borderW}px\``,
      `- **Background Texture:** \`${t.texture}\` — ${TEXTURE_SPECS[t.texture] || ''}`,
      ``,
      `## 5. Component Design Recipes`,
      `- **Navigation (\`${t.nav}\`):** Sticky clean header aligned to the \`${t.nav}\` style (glass blur, editorial rule, brutalist border, floating pill, or full-bleed bar) with concise links and primary CTA.`,
      `- **Buttons (\`${t.btn}\`):** ${BTN_SPECS[t.btn] || ''}`,
      `- **Cards & Containers (\`${t.card}\`):** ${CARD_SPECS[t.card] || ''}`,
      `- **Forms & Inputs:** Clean labeled fields styled with surface/bg contrast, \`${t.colors.border}\` borders, clear focus rings using \`color-mix(in srgb, ${t.colors.primary} 22%, transparent)\`, and crisp validation feedback.`,
      `- **Data Tables:** Contained in themed surface card, uppercase monospace sortable headers on alternate surface, subtle row dividers, smooth hover tint.`,
      `- **Badges, Tabs & Modals:** Cohesive corner radius matching buttons, tinted semantic backgrounds, accessible focus states, crisp backdrop blur on dialogs.`,
      ``,
      `## 6. Motion & Micro-Interactions`,
      `- **Animation Profile:** \`${t.motion}\` — ${MOTION_SPECS[t.motion] || ''}`,
      `- Always respect \`@media (prefers-reduced-motion: reduce)\` by disabling decorative loops and shortening transitions.`
    ];

    if (options.includeTokens) {
      parts.push('', '## 7. Ready-to-Use CSS Custom Properties', '```css', buildCssTokens(t), '```');
    }

    if (options.includeTailwind) {
      parts.push('', '## Tailwind v4 `@theme` Mapping', '```css', buildTailwindBlock(t), '```');
    }

    if (options.includeGuardrails) {
      parts.push(
        '',
        '## Strict Implementation & Preservation Rules',
        '1. **Preserve ALL existing functionality:** Do NOT break, rename, delete, or alter business logic, routes, API endpoints, database queries, state management, event handlers, form field `name`/`id` bindings, or validation logic.',
        '2. **Refactor styles cleanly:** Introduce semantic CSS custom properties first, then migrate layout, typography, colors, components, and motion systematically across all pages/views.',
        '3. **Verify responsiveness & contrast:** Confirm mobile (390px), tablet (768px), and desktop (1440px) views have zero horizontal overflow, legible text contrast, and crisp interactive hover/focus/active states.',
        '4. **Load declared fonts cleanly:** Include the Google Fonts `<link>` or `@import` with reliable system fallback stacks.'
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
