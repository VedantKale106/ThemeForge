/* ThemeForge — Dedicated Interactive Demo Page Engine */
(function () {
  const TF = window.THEMEFORGE;
  const themes = TF.themes;
  const FAV_KEY = 'themeforge_favorites_v1';
  const params = new URLSearchParams(window.location.search);
  const isEmbed = params.get('embed') === '1';
  if (isEmbed) document.body.classList.add('in-frame');

  let currentId = params.get('theme') || themes[0].id;
  if (!TF.themeMap[currentId]) currentId = themes[0].id;
  let activeTheme = TF.themeMap[currentId];

  const $ = (sel) => document.querySelector(sel);

  function loadFavorites() {
    try { return new Set(JSON.parse(localStorage.getItem(FAV_KEY) || '[]')); }
    catch (_) { return new Set(); }
  }
  function saveFavorites(set) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify([...set])); } catch (_) {}
  }
  let favorites = loadFavorites();

  function toast(msg) {
    const w = $('#demoToastWrap');
    const el = document.createElement('div');
    el.className = 'tf-toast';
    el.textContent = msg;
    w.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transition = 'opacity 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2200);
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  // Domain-authentic content packs so themes feel like real bespoke websites
  const DOMAIN_COPY = {
    saas: {
      brand: 'Kestrel',
      eyebrow: 'PRODUCT PLATFORM · V4.2',
      title: 'Ship sharper interfaces <span class="hl">without friction</span>.',
      lead: 'A unified workspace for product engineering, live telemetry, and rapid visual iteration across every team.',
      cta: 'Start Free Trial',
      metrics: [['99.98%', 'Global Uptime'], ['4.2ms', 'Edge Latency'], ['18k+', 'Active Teams']],
      features: [
        ['Automated Workflows', 'Orchestrate deployments, approvals, and rollbacks with zero manual handoffs.'],
        ['Unified Observability', 'Correlate real-time traces, logs, and product metrics inside one calm canvas.'],
        ['Granular Governance', 'Fine-grained role controls and audit trails ready for enterprise compliance.'],
        ['Design Token Sync', 'Propagate brand colors, spacing, and typography updates directly to production.'],
        ['Instant Rollbacks', 'Restore any prior configuration snapshot safely in under a single second.'],
        ['Global Edge Cache', 'Serve low-latency dynamic views from 40+ distributed regional points.']
      ],
      rows: [
        ['Core Router', 'Elena V.', 'Live', 11, 96],
        ['Auth Gateway', 'Marcus T.', 'Live', 18, 92],
        ['Token Engine', 'Priya K.', 'Beta', 24, 78],
        ['Edge Billing', 'Noah S.', 'Review', 31, 64],
        ['Sync Daemon', 'Hana M.', 'Live', 9, 99]
      ]
    },
    editorial: {
      brand: 'Monolith Press',
      eyebrow: 'ISSUE NO. 142 · WINTER EDITION',
      title: 'Essays on design, <span class="hl">culture</span> &amp; quiet craft.',
      lead: 'Longform journalism, archival photography, and critical conversations published bi-weekly for thoughtful readers.',
      cta: 'Subscribe Now',
      metrics: [['142', 'Issues Printed'], ['84k', 'Subscribers'], ['1964', 'Est. Year']],
      features: [
        ['Featured Monograph', 'An intimate study of postwar Swiss typography and modern digital grids.'],
        ['Studio Conversations', 'In-depth dialogues with architects, editors, and independent bookmakers.'],
        ['Archival Index', 'Search six decades of essays, cover plates, and annotated reading notes.'],
        ['Print & Digital', 'Tactile heavy-stock print editions paired seamlessly with crisp web reading.'],
        ['Critique & Notes', 'Measured commentary on visual trends, books, exhibitions, and film.'],
        ['Curated Letters', 'A calm Sunday dispatch highlighting five worthwhile works each week.']
      ],
      rows: [
        ['Grid Systems III', 'C. Moreau', 'Live', 4, 91],
        ['Paper & Light', 'A. Lindqvist', 'Live', 6, 87],
        ['On Margins', 'S. Patel', 'Review', 8, 72],
        ['Nocturne Press', 'R. Alvarez', 'Live', 5, 94],
        ['Ink Specimen', 'T. Sato', 'Beta', 7, 81]
      ]
    },
    cyber: {
      brand: 'Vektor Ops',
      eyebrow: 'SYS // TELEMETRY ACTIVE',
      title: 'Command the <span class="hl">neural grid</span> in real time.',
      lead: 'High-contrast tactical interface built for mission telemetry, autonomous diagnostics, and rapid anomaly response.',
      cta: 'Engage Console',
      metrics: [['0.8ms', 'Tick Rate'], ['1024', 'Active Nodes'], ['100%', 'Link Lock']],
      features: [
        ['Telemetry Streams', 'Monitor live packet flow and thermal envelopes across distributed sectors.'],
        ['Anomaly Detection', 'Isolate rogue signatures automatically before cascading latency strikes.'],
        ['Hardened Channels', 'Zero-trust encrypted relays engineered for contested network environments.'],
        ['Vector Radar', 'Spatial diagnostics displaying orbital position and signal degradation.'],
        ['Automated Failover', 'Reroute critical payloads seamlessly through standby mesh backbones.'],
        ['Modular HUD', 'Compose custom diagnostic tiles tuned for high-stress operator focus.']
      ],
      rows: [
        ['Sector-09 Relay', 'K. Vance', 'Live', 2, 98],
        ['Neural Core', 'D. Sato', 'Live', 4, 95],
        ['Optic Array', 'R. Mercer', 'Warning', 19, 71],
        ['Mesh Bridge', 'Z. Novak', 'Live', 3, 93],
        ['Cryo Bus', 'L. Chen', 'Beta', 12, 82]
      ]
    },
    studio: {
      brand: 'Forma Collective',
      eyebrow: 'CREATIVE STUDIO · PORTFOLIO',
      title: 'Bold digital work with <span class="hl">unmistakable</span> voice.',
      lead: 'We craft expressive brand systems, interactive web flagships, and playful design languages that refuse to look generic.',
      cta: 'Start a Project',
      metrics: [['68+', 'Brands Launched'], ['14', 'Design Awards'], ['9 yrs', 'Crafting']],
      features: [
        ['Identity Systems', 'Bespoke typography, palettes, and visual rules built to scale effortlessly.'],
        ['Interactive Flagships', 'Story-driven web experiences powered by tactile motion and crisp pacing.'],
        ['Motion Direction', 'Signature easing curves, kinetic typography, and playful micro-feedback.'],
        ['Art Direction', 'Original illustration, editorial layouts, and unmistakable campaign visuals.'],
        ['Design Engineering', 'Production-ready HTML, CSS, and vanilla JavaScript crafted to the pixel.'],
        ['Rapid Prototyping', 'Interactive browser prototypes validated directly with real stakeholders.']
      ],
      rows: [
        ['Solstice Launch', 'M. Rossi', 'Live', 8, 97],
        ['Kinetic Type', 'J. Park', 'Beta', 14, 84],
        ['Studio Rebrand', 'A. Gomez', 'Live', 6, 92],
        ['Poster Series', 'K. Osei', 'Review', 11, 79],
        ['Audio Visual', 'N. Klein', 'Live', 9, 89]
      ]
    },
    finance: {
      brand: 'Alder Capital',
      eyebrow: 'PRIVATE TREASURY · GLOBAL',
      title: 'Precision stewardship for <span class="hl">modern capital</span>.',
      lead: 'Institutional-grade clarity for liquidity management, real-time yield analytics, and disciplined portfolio governance.',
      cta: 'Request Access',
      metrics: [['$4.8B', 'Assets Tracked'], ['99.99%', 'Ledger SLA'], ['32', 'Markets']],
      features: [
        ['Treasury Ledger', 'Reconcile multi-currency balances automatically across global institutions.'],
        ['Yield Forecasting', 'Model rate shifts, maturity ladders, and liquidity buffers instantaneously.'],
        ['Risk Guardrails', 'Automated threshold alerts protecting exposure limits around the clock.'],
        ['Audit-Ready Exports', 'Generate clean signed statements formatted for board and regulatory review.'],
        ['Role Hierarchies', 'Multi-signature approval flows built for CFO and controller teams.'],
        ['Executive Briefs', 'Distill portfolio variance into calm, scannable daily summaries.']
      ],
      rows: [
        ['USD Treasury', 'H. Morgan', 'Live', 5, 98],
        ['FX Settlement', 'L. Dupont', 'Live', 12, 91],
        ['Bond Ladder', 'V. Rao', 'Review', 15, 76],
        ['Risk Engine', 'S. Brooks', 'Live', 7, 94],
        ['Audit Vault', 'E. Weber', 'Live', 6, 99]
      ]
    },
    wellness: {
      brand: 'Solace Sanctuary',
      eyebrow: 'MINDFUL LIVING · WELLNESS',
      title: 'Room to breathe, <span class="hl">restore</span> &amp; slow down.',
      lead: 'Thoughtful rituals, serene digital experiences, and botanical calm designed to bring gentle balance back to every day.',
      cta: 'Begin Your Ritual',
      metrics: [['120k', 'Members'], ['4.9★', 'Rating'], ['36', 'Guided Flows']],
      features: [
        ['Daily Stillness', 'Short breathing and reflection practices tailored to your energy rhythm.'],
        ['Botanical Notes', 'Curated apothecary pairings drawn from seasonal herbs and warm oils.'],
        ['Sleep Soundscapes', 'Gentle acoustic atmospheres crafted for deep, uninterrupted rest.'],
        ['Habit Journaling', 'Calm check-ins that celebrate consistency without stressful streaks.'],
        ['Guided Workshops', 'Intimate live sessions led by somatic teachers and nutritionists.'],
        ['Quiet Interface', 'Soft contrast and unhurried motion protecting your visual comfort.']
      ],
      rows: [
        ['Morning Breath', 'A. Sato', 'Live', 3, 95],
        ['Tea Rituals', 'M. Bell', 'Live', 4, 89],
        ['Sleep Audio', 'C. Hayes', 'Live', 5, 97],
        ['Posture Guide', 'R. Singh', 'Beta', 9, 73],
        ['Herbal Index', 'T. Bloom', 'Live', 4, 86]
      ]
    },
    dev: {
      brand: 'ForgeDB',
      eyebrow: 'CLI · DEVELOPER PLATFORM',
      title: 'Build fast with <span class="hl">zero overhead</span>.',
      lead: 'Developer-first primitives with crisp monospace readability, predictable APIs, and lightning-fast local iteration.',
      cta: 'Read the Docs',
      metrics: [['1.4ms', 'Query p95'], ['48k', 'GitHub Stars'], ['MIT', 'License']],
      features: [
        ['Type-Safe Schema', 'Instant migrations and generated types keeping every layer synchronized.'],
        ['Edge Replication', 'Low-latency read replicas placed automatically close to your users.'],
        ['Branching Sandboxes', 'Spin up isolated preview databases in seconds for every pull request.'],
        ['Live Query Inspector', 'Profile slow plans visually with clear index suggestions and timings.'],
        ['Zero-Config CLI', 'Clean single-binary tooling that works offline and inside CI pipelines.'],
        ['Webhook Engine', 'Reliable signed event deliveries with automatic retries and replay logs.']
      ],
      rows: [
        ['query-engine', 'D. Kim', 'Live', 1, 99],
        ['schema-sync', 'O. Berg', 'Live', 3, 94],
        ['cli-runner', 'A. Shah', 'Live', 2, 92],
        ['edge-proxy', 'L. Cruz', 'Beta', 6, 81],
        ['trace-pipe', 'M. Wu', 'Review', 10, 74]
      ]
    },
    culinary: {
      brand: 'Hearth & Table',
      eyebrow: 'SEASONAL KITCHEN · ROASTERY',
      title: 'Small-batch craft, <span class="hl">warmly</span> served.',
      lead: 'Single-origin roasts, wood-fired menus, and tactile culinary stories celebrating makers, harvests, and shared tables.',
      cta: 'Reserve a Table',
      metrics: [['14', 'Origin Farms'], ['4.9★', 'Guest Love'], ['07:00', 'Fresh Bake']],
      features: [
        ['Seasonal Menus', 'Rotating small plates shaped daily by neighborhood farms and orchards.'],
        ['Single-Origin Brews', 'Lightly roasted beans profiled to highlight citrus, cocoa, and florals.'],
        ['Bakery Counter', 'Naturally leavened sourdough and golden laminated pastries every morning.'],
        ['Cellar Pairings', 'Low-intervention bottles curated to complement bold spice and smoke.'],
        ['Tasting Nights', 'Intimate communal dinners celebrating craft producers and guest chefs.'],
        ['Home Provisions', 'Pantry sauces, ground roasts, and olive oils bottled straight from our kitchen.']
      ],
      rows: [
        ['House Espresso', 'N. Conti', 'Live', 4, 98],
        ['Brioche Loaf', 'P. Moreau', 'Live', 3, 94],
        ['Saffron Broth', 'R. Mehta', 'Live', 6, 91],
        ['Reserve Merlot', 'C. Silva', 'Review', 5, 83],
        ['Matcha Whisk', 'K. Tanaka', 'Live', 4, 90]
      ]
    },
    retro: {
      brand: 'PixelDesk 95',
      eyebrow: 'SYSTEM v1.98 · ONLINE',
      title: 'Nostalgic charm meets <span class="hl">modern speed</span>.',
      lead: 'Tactile beveled controls, classic desktop windows, and playful throwback graphics engineered cleanly for today.',
      cta: 'Boot Desktop',
      metrics: [['640KB', 'Classic RAM'], ['60fps', 'CRT Smooth'], ['1995', 'Vibe Era']],
      features: [
        ['Classic Windowing', 'Crisp titlebars, tactile buttons, and nostalgic dialog aesthetics everywhere.'],
        ['Pixel Typography', 'Authentic monospace and arcade display fonts tuned for crisp readability.'],
        ['Beveled Controls', 'Raised and recessed 3D borders that respond cleanly to every press.'],
        ['Retro Colorways', 'Iconic teal desktops, phosphor greens, chrome Y2K blues, and cassette hues.'],
        ['Ticker Strips', 'Continuous marquee banners evoking classic BBS and arcade scoreboards.'],
        ['Zero Bloat', 'Pure lightweight HTML & CSS delivering instant retro nostalgia.']
      ],
      rows: [
        ['DESKTOP.EXE', 'SysOp', 'Live', 2, 96],
        ['THEME.DLL', 'Admin', 'Live', 4, 91],
        ['FONT_PACK.SYS', 'Guest', 'Beta', 9, 77],
        ['SOUND.DRV', 'DJ_88', 'Live', 5, 88],
        ['ARCHIVE.ZIP', 'Retro', 'Live', 6, 84]
      ]
    },
    museum: {
      brand: 'Kunsthalle',
      eyebrow: 'EXHIBITION · 2026 SEASON',
      title: 'Objects of form, <span class="hl">light</span> &amp; permanence.',
      lead: 'A digital exhibition catalog celebrating restraint, balanced proportions, archival photography, and timeless typography.',
      cta: 'View Catalog',
      metrics: [['340', 'Works On View'], ['12', 'Galleries'], ['Free', 'Audio Guide']],
      features: [
        ['Permanent Collection', 'Highlights spanning modernist sculpture, poster art, and industrial design.'],
        ['Curator Essays', 'Contextual research framing each work within its cultural moment.'],
        ['Spatial Plinths', 'Expansive negative space directing pure attention to the artifact itself.'],
        ['Timed Ticketing', 'Quiet, effortless visitor booking across desktop and mobile devices.'],
        ['Print Editions', 'Museum-grade posters and exhibition monographs shipped worldwide.'],
        ['Open Archive', 'High-resolution reference metadata indexed for scholars and students.']
      ],
      rows: [
        ['Pavilion North', 'Dr. Klein', 'Live', 4, 93],
        ['Bauhaus Room', 'M. Weber', 'Live', 5, 95],
        ['Paper Vault', 'S. Ito', 'Review', 7, 79],
        ['Sculpture Hall', 'L. Novak', 'Live', 3, 91],
        ['Light Study', 'E. Hart', 'Beta', 6, 85]
      ]
    },
    gaming: {
      brand: 'Arcade Nova',
      eyebrow: 'SEASON 08 · LIVE NOW',
      title: 'Press start on <span class="hl">next-level</span> play.',
      lead: 'Vibrant energy, crisp leaderboard telemetry, and electric visual punch tailored for indie studios and esports hubs.',
      cta: 'Play Demo',
      metrics: [['2.4M', 'Players'], ['120Hz', 'Ready'], ['S-Tier', 'Ranked']],
      features: [
        ['Live Tournaments', 'Automated brackets, instant match check-ins, and dynamic prize pools.'],
        ['Player Loadouts', 'Showcase cosmetic badges, rank emblems, and custom profile banners.'],
        ['Squad Telemetry', 'Real-time win rates, synergy metrics, and match replay highlights.'],
        ['Creator Drops', 'Limited-edition skins, community mods, and seasonal collectibles.'],
        ['Voice Lobbies', 'Low-latency party spaces with instant invite links and status rings.'],
        ['Cross-Play Ready', 'Responsive layouts tuned effortlessly for desktop, tablet, and phone.']
      ],
      rows: [
        ['Cyber Arena', 'Nova', 'Live', 8, 97],
        ['Neon Drift', 'Vex', 'Live', 11, 93],
        ['Boss Raid IV', 'Kira', 'Beta', 15, 82],
        ['Star Co-Op', 'Dex', 'Live', 9, 89],
        ['Loot Vault', 'Zoe', 'Live', 6, 94]
      ]
    },
    travel: {
      brand: 'Meridian Journal',
      eyebrow: 'FIELD GUIDES · GLOBAL',
      title: 'Curated escapes shaped by <span class="hl">atmosphere</span>.',
      lead: 'Slow travel guides, boutique stays, and regional color stories inspired by coastlines, deserts, and twilight cities.',
      cta: 'Explore Guides',
      metrics: [['48', 'Destinations'], ['210+', 'Boutique Stays'], ['4 Seasons', 'Curated']],
      features: [
        ['City Atmospheres', 'Neighborhood walks, quiet cafes, and architectural gems off the main route.'],
        ['Boutique Stays', 'Handpicked riads, cabins, and minimalist hotels rooted in local craft.'],
        ['Seasonal Maps', 'Plan around golden light, harvest festivals, and calm shoulder weeks.'],
        ['Visual Postcards', 'Typography and color palettes drawn directly from each destination.'],
        ['Field Notes', 'Honest practical tips on transit, packing, and unhurried pacing.'],
        ['Saved Itineraries', 'Bookmark favorite stops into clean offline-friendly travel plans.']
      ],
      rows: [
        ['Kyoto Walk', 'Y. Sato', 'Live', 4, 96],
        ['Lisbon Tram', 'M. Dias', 'Live', 5, 92],
        ['Fjord Cabin', 'E. Olsen', 'Live', 6, 89],
        ['Riad Guide', 'N. Farid', 'Beta', 8, 84],
        ['Aegean Loop', 'K. Pappas', 'Live', 5, 93]
      ]
    }
  };

  // 10 Unique Theme-Reactive Inline SVG Hero Centerpieces
  function renderHeroArt(kind, t) {
    const { primary, secondary, accent, ink, muted, bg, surfaceAlt } = t.colors;
    const svgs = {
      orbital: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="180" cy="110" r="88" stroke="${primary}" stroke-opacity="0.3" stroke-dasharray="5 5"/>
        <ellipse cx="180" cy="110" rx="138" ry="48" transform="rotate(-18 180 110)" stroke="${secondary}" stroke-width="2" stroke-opacity="0.7"/>
        <ellipse cx="180" cy="110" rx="122" ry="38" transform="rotate(24 180 110)" stroke="${accent}" stroke-width="1.5" stroke-opacity="0.75"/>
        <circle cx="180" cy="110" r="36" fill="${primary}" fill-opacity="0.22" stroke="${primary}" stroke-width="2.5"/>
        <circle cx="180" cy="110" r="14" fill="${primary}"/>
        <circle cx="294" cy="76" r="8" fill="${secondary}"/>
        <circle cx="78" cy="146" r="6" fill="${accent}"/>
        <circle cx="128" cy="40" r="5" fill="${ink}" fill-opacity="0.7"/>
      </svg>`,
      bauhaus: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="28" width="96" height="164" fill="${primary}"/>
        <circle cx="195" cy="92" r="64" fill="${secondary}"/>
        <polygon points="210,192 326,192 268,78" fill="${accent}"/>
        <rect x="130" y="148" width="110" height="22" fill="${ink}"/>
        <circle cx="82" cy="76" r="22" fill="${bg}"/>
      </svg>`,
      wave: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M0 140 C60 60, 120 210, 180 120 C240 30, 300 190, 360 95 L360 220 L0 220 Z" fill="${primary}" fill-opacity="0.25"/>
        <path d="M0 155 C70 90, 130 205, 190 125 C250 45, 310 170, 360 115" stroke="${primary}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M0 125 C65 180, 135 55, 195 130 C255 205, 315 70, 360 130" stroke="${secondary}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M0 95 C80 155, 140 40, 210 110 C280 180, 320 65, 360 80" stroke="${accent}" stroke-width="2" stroke-dasharray="6 5"/>
      </svg>`,
      grid: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        ${Array.from({ length: 6 }, (_, i) => `<rect x="${30 + i * 52}" y="${150 - [55, 92, 74, 122, 88, 108][i]}" width="34" height="${[55, 92, 74, 122, 88, 108][i]}" rx="4" fill="${i % 3 === 0 ? primary : i % 3 === 1 ? secondary : accent}" fill-opacity="0.88"/>`).join('')}
        <line x1="20" y1="158" x2="340" y2="158" stroke="${ink}" stroke-width="2" stroke-opacity="0.4"/>
        <path d="M47 92 L99 54 L151 78 L203 28 L255 62 L307 40" stroke="${ink}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="203" cy="28" r="6" fill="${primary}" stroke="${bg}" stroke-width="2"/>
      </svg>`,
      orb: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="tfOrbGrad" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stop-color="${secondary}"/>
            <stop offset="55%" stop-color="${primary}"/>
            <stop offset="100%" stop-color="${accent}"/>
          </radialGradient>
        </defs>
        <circle cx="180" cy="110" r="82" fill="url(#tfOrbGrad)" opacity="0.92"/>
        <circle cx="152" cy="84" r="24" fill="#ffffff" fill-opacity="0.22"/>
        <circle cx="255" cy="64" r="18" fill="${accent}" fill-opacity="0.45"/>
        <circle cx="96" cy="156" r="14" fill="${secondary}" fill-opacity="0.5"/>
      </svg>`,
      layers: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <polygon points="180,126 290,162 180,198 70,162" fill="${accent}" fill-opacity="0.55" stroke="${ink}" stroke-opacity="0.25"/>
        <polygon points="180,82 290,118 180,154 70,118" fill="${secondary}" fill-opacity="0.7" stroke="${ink}" stroke-opacity="0.25"/>
        <polygon points="180,34 290,70 180,106 70,70" fill="${primary}" fill-opacity="0.92" stroke="${bg}" stroke-width="2"/>
        <circle cx="180" cy="70" r="12" fill="${bg}" fill-opacity="0.8"/>
      </svg>`,
      leaf: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M180 192 C180 192 92 152 98 78 C104 28 180 28 180 28 C180 28 256 28 262 78 C268 152 180 192 180 192 Z" fill="${primary}" fill-opacity="0.24" stroke="${primary}" stroke-width="2.5"/>
        <path d="M180 192 L180 56" stroke="${primary}" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M180 132 L134 98 M180 112 L226 82 M180 156 L142 134 M180 144 L218 122" stroke="${secondary}" stroke-width="2" stroke-linecap="round"/>
        <circle cx="268" cy="54" r="14" fill="${accent}" fill-opacity="0.55"/>
        <circle cx="88" cy="148" r="10" fill="${secondary}" fill-opacity="0.55"/>
      </svg>`,
      radar: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="180" cy="110" r="88" stroke="${primary}" stroke-opacity="0.35" stroke-width="1.5"/>
        <circle cx="180" cy="110" r="58" stroke="${primary}" stroke-opacity="0.5" stroke-width="1.5"/>
        <circle cx="180" cy="110" r="28" stroke="${primary}" stroke-opacity="0.7" stroke-width="1.5"/>
        <line x1="78" y1="110" x2="282" y2="110" stroke="${primary}" stroke-opacity="0.3"/>
        <line x1="180" y1="14" x2="180" y2="206" stroke="${primary}" stroke-opacity="0.3"/>
        <path d="M180 110 L248 56 A88 88 0 0 1 268 110 Z" fill="${primary}" fill-opacity="0.28"/>
        <circle cx="232" cy="82" r="5" fill="${accent}"/>
        <circle cx="144" cy="138" r="4" fill="${secondary}"/>
        <circle cx="180" cy="110" r="5" fill="${primary}"/>
      </svg>`,
      window: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="40" y="24" width="218" height="148" fill="${surfaceAlt}" stroke="${ink}" stroke-width="2.5"/>
        <rect x="40" y="24" width="218" height="24" fill="${primary}"/>
        <rect x="120" y="64" width="200" height="132" fill="${bg}" stroke="${ink}" stroke-width="2.5"/>
        <rect x="120" y="64" width="200" height="24" fill="${secondary}"/>
        <rect x="142" y="106" width="84" height="12" fill="${ink}" fill-opacity="0.25"/>
        <rect x="142" y="128" width="152" height="10" fill="${muted}" fill-opacity="0.3"/>
        <rect x="142" y="152" width="66" height="24" fill="${accent}" stroke="${ink}" stroke-width="2"/>
      </svg>`,
      crest: `<svg viewBox="0 0 360 220" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="112" y="26" width="136" height="168" rx="68" stroke="${primary}" stroke-width="2"/>
        <rect x="124" y="38" width="112" height="144" rx="56" stroke="${secondary}" stroke-opacity="0.7" stroke-dasharray="4 4"/>
        <polygon points="180,62 216,110 180,158 144,110" fill="${primary}" fill-opacity="0.2" stroke="${primary}" stroke-width="2"/>
        <circle cx="180" cy="110" r="14" fill="${accent}"/>
        <line x1="70" y1="110" x2="108" y2="110" stroke="${primary}" stroke-width="1.5"/>
        <line x1="252" y1="110" x2="290" y2="110" stroke="${primary}" stroke-width="1.5"/>
      </svg>`
    };
    return svgs[kind] || svgs.orb;
  }

  let tableRows = [];
  let sortCol = 'name';
  let sortAsc = true;

  function renderTable() {
    const q = ($('#tableSearch').value || '').toLowerCase();
    const filtered = tableRows
      .filter((r) => !q || `${r.name} ${r.owner} ${r.status}`.toLowerCase().includes(q))
      .sort((a, b) => {
        const va = a[sortCol], vb = b[sortCol];
        if (typeof va === 'number') return sortAsc ? va - vb : vb - va;
        return sortAsc ? String(va).localeCompare(String(vb)) : String(vb).localeCompare(String(va));
      });
    $('#tableBody').innerHTML = filtered
      .map((r) => {
        const badgeCls = r.status === 'Live' ? 'success' : r.status === 'Beta' ? 'primary' : r.status === 'Warning' ? 'danger' : 'warning';
        return `<tr>
          <td><strong>${escapeHtml(r.name)}</strong></td>
          <td style="color:var(--t-muted);">${escapeHtml(r.owner)}</td>
          <td><span class="d-badge ${badgeCls}">${escapeHtml(r.status)}</span></td>
          <td style="font-family:var(--t-font-mono);">${r.latency}ms</td>
          <td>
            <div style="display:flex;align-items:center;gap:8px;min-width:110px;">
              <div class="d-progress-track" style="height:6px;flex:1;"><div class="d-progress-fill" style="width:${r.adoption}%;"></div></div>
              <span style="font-family:var(--t-font-mono);font-size:11.5px;">${r.adoption}%</span>
            </div>
          </td>
        </tr>`;
      })
      .join('');
  }

  function applyTheme(t) {
    activeTheme = t;
    document.title = `${t.name} — ThemeForge Live Demo`;
    TF.fonts.loadThemeFonts(t);

    const root = document.documentElement;
    const sectionPy = t.density === 'spacious' ? '92px' : t.density === 'compact' ? '56px' : '76px';
    const gap = t.density === 'spacious' ? '26px' : t.density === 'compact' ? '14px' : '20px';

    root.style.setProperty('--t-bg', t.colors.bg);
    root.style.setProperty('--t-surface', t.colors.surface);
    root.style.setProperty('--t-surface-alt', t.colors.surfaceAlt);
    root.style.setProperty('--t-ink', t.colors.ink);
    root.style.setProperty('--t-muted', t.colors.muted);
    root.style.setProperty('--t-primary', t.colors.primary);
    root.style.setProperty('--t-primary-ink', t.colors.primaryInk);
    root.style.setProperty('--t-secondary', t.colors.secondary);
    root.style.setProperty('--t-accent', t.colors.accent);
    root.style.setProperty('--t-border-color', t.colors.border);
    root.style.setProperty('--t-success', t.colors.success);
    root.style.setProperty('--t-warning', t.colors.warning);
    root.style.setProperty('--t-danger', t.colors.danger);
    root.style.setProperty('--t-font-display', TF.fonts.getFontStack(t.fonts.display));
    root.style.setProperty('--t-font-body', TF.fonts.getFontStack(t.fonts.body));
    root.style.setProperty('--t-font-mono', TF.fonts.getFontStack(t.fonts.mono));
    root.style.setProperty('--t-rad', `${t.radius}px`);
    root.style.setProperty('--t-rad-sm', `${Math.max(0, Math.round(t.radius * 0.55))}px`);
    root.style.setProperty('--t-rad-btn', t.btn === 'pill' ? '999px' : `${Math.max(0, Math.round(t.radius * 0.7))}px`);
    root.style.setProperty('--t-border-w', `${t.borderW}px`);
    root.style.setProperty('--t-section-py', sectionPy);
    root.style.setProperty('--t-gap', gap);
    root.style.setProperty('--t-tracking', t.tracking);
    root.style.setProperty('--t-casing', t.casing);
    root.style.setProperty('--t-blur', t.card === 'glass' ? 'blur(18px) saturate(145%)' : 'none');

    // Apply structural DNA attributes
    const shell = $('#siteShell');
    shell.setAttribute('data-layout', t.layout);
    shell.setAttribute('data-btn', t.btn);
    shell.setAttribute('data-card', t.card);
    shell.setAttribute('data-texture', t.texture);
    shell.setAttribute('data-nav', t.nav);
    shell.setAttribute('data-motion', t.motion);

    // Populate marquee
    const mqText = `✦ ${t.name.toUpperCase()}  •  ${t.layout.toUpperCase()}  •  ${t.fonts.display.toUpperCase()}  •  ${t.btn.toUpperCase()} BUTTONS  •  ${t.card.toUpperCase()} CARDS  •  ${t.polarity.toUpperCase()} MODE  `;
    $('#marqueeTrack').innerHTML = `<span>${escapeHtml(mqText.repeat(4))}</span><span>${escapeHtml(mqText.repeat(4))}</span>`;

    // Domain content
    const copy = DOMAIN_COPY[t.domain] || DOMAIN_COPY.saas;
    const initials = copy.brand.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase();
    $('#brandMark').textContent = initials;
    $('#brandName').textContent = copy.brand;
    $('#sideBrandMark').textContent = initials;
    $('#sideBrandName').textContent = copy.brand;
    $('#sideThemeName').textContent = t.name;
    $('#sideThemeMeta').textContent = `${t.layout} · ${t.polarity}`;
    $('#footerMark').textContent = initials;
    $('#footerBrand').textContent = copy.brand;
    $('#footerTagline').textContent = t.tagline;
    $('#heroBadge').textContent = `${t.name.toUpperCase()} · ${copy.eyebrow}`;
    $('#heroTitle').innerHTML = copy.title;
    $('#heroLead').textContent = `${copy.lead} ${t.tagline}`;
    $('#heroPrimaryCta').textContent = copy.cta;
    $('#navCtaBtn').textContent = copy.cta.split(' ')[0];
    $('#visualCaption').textContent = `${t.fonts.display.toUpperCase()}`;
    $('#visualMode').textContent = `${t.polarity.toUpperCase()}`;
    $('#cardStyleTag').textContent = `CARD: ${t.card.toUpperCase()}`;
    $('#btnStyleTag').textContent = `BTN: ${t.btn.toUpperCase()}`;
    $('#motionBadge').textContent = `Motion: ${t.motion}`;
    $('#featuresDesc').textContent = `Demonstrating ${t.name}'s ${t.layout} layout, ${t.card} containers, and ${t.texture} background texture.`;
    $('#faqUniqueAnswer').textContent = `${t.name} uses the "${t.layout}" architecture, "${t.btn}" button physics, "${t.card}" card surfaces, "${t.texture}" background texture, "${t.motion}" motion profile, and the ${t.fonts.display} / ${t.fonts.body} / ${t.fonts.mono} font trio.`;

    $('#heroMetrics').innerHTML = copy.metrics
      .map(([v, l]) => `<div class="d-hero-metric"><strong>${escapeHtml(v)}</strong><span>${escapeHtml(l)}</span></div>`)
      .join('');

    $('#heroSvgStage').innerHTML = renderHeroArt(t.heroArt, t);
    $('#visualStats').innerHTML = [
      [t.radius + 'px', 'RADIUS'],
      [t.borderW + 'px', 'BORDER'],
      [t.density.toUpperCase(), 'DENSITY']
    ]
      .map(([v, l]) => `<div class="d-mini-stat"><strong>${escapeHtml(v)}</strong><span>${escapeHtml(l)}</span></div>`)
      .join('');

    const icons = ['◈', '✦', '⟁', '◉', '▤', '◩'];
    $('#featuresGrid').innerHTML = copy.features
      .map(
        ([h, p], i) => `<article class="d-card">
          <div class="d-card-icon">${icons[i % icons.length]}</div>
          <h3>${escapeHtml(h)}</h3>
          <p>${escapeHtml(p)}</p>
        </article>`
      )
      .join('');

    // Table
    tableRows = copy.rows.map(([name, owner, status, latency, adoption]) => ({ name, owner, status, latency, adoption }));
    renderTable();

    // Swatches
    const swatchPairs = [
      ['Background', t.colors.bg],
      ['Surface', t.colors.surface],
      ['Surface Alt', t.colors.surfaceAlt],
      ['Ink / Text', t.colors.ink],
      ['Muted Text', t.colors.muted],
      ['Primary', t.colors.primary],
      ['Secondary', t.colors.secondary],
      ['Accent', t.colors.accent],
      ['Border', t.colors.border],
      ['Success', t.colors.success]
    ];
    $('#swatchGrid').innerHTML = swatchPairs
      .map(
        ([label, val]) => `<div class="d-swatch-card" data-copy-hex="${escapeHtml(val)}" title="Click to copy ${escapeHtml(val)}">
          <div class="d-swatch-chip" style="background:${val};"></div>
          <div class="d-swatch-info"><strong>${escapeHtml(label)}</strong><span>${escapeHtml(val)}</span></div>
        </div>`
      )
      .join('');

    // Type specimen
    $('#typeSpecimen').innerHTML = `
      <div class="d-type-row">
        <div class="d-type-meta">DISPLAY<br/>${escapeHtml(t.fonts.display)}</div>
        <div style="font-family:var(--t-font-display);font-size:clamp(2rem,4vw,3.1rem);font-weight:800;line-height:1.05;letter-spacing:var(--t-tracking);text-transform:var(--t-casing);">Sphinx of black quartz, judge my vow.</div>
      </div>
      <div class="d-type-row">
        <div class="d-type-meta">BODY<br/>${escapeHtml(t.fonts.body)}</div>
        <div style="font-family:var(--t-font-body);font-size:16px;line-height:1.65;max-width:650px;">${escapeHtml(t.tagline)} Every interactive control, table row, badge, and form input inherits clear contrast and comfortable reading rhythm.</div>
      </div>
      <div class="d-type-row">
        <div class="d-type-meta">MONOSPACE<br/>${escapeHtml(t.fonts.mono)}</div>
        <div style="font-family:var(--t-font-mono);font-size:13.5px;color:var(--t-primary);">--theme-id: "${escapeHtml(t.id)}"; --primary: ${escapeHtml(t.colors.primary)}; --radius: ${t.radius}px;</div>
      </div>
    `;

    $('#footerSpecs').innerHTML = [
      `Display: ${t.fonts.display}`,
      `Body: ${t.fonts.body}`,
      `Layout: ${t.layout}`,
      `Texture: ${t.texture}`
    ].map((x) => `<li>${escapeHtml(x)}</li>`).join('');
    $('#footerCopy').textContent = `© 2026 ${copy.brand} · Styled with "${t.name}"`;

    // Studio bar sync
    $('#barThemeName').textContent = t.name;
    $('#barDot').style.background = t.colors.primary;
    syncFavBtn();
    $('#drawerTitle').textContent = `AI Prompt — ${t.name}`;
    $('#drawerPre').textContent = TF.promptBuilder.buildPrompt(t);

    // Tab text
    setTab('overview');

    // Update URL without reload
    if (!isEmbed && window.history && window.history.replaceState) {
      const url = new URL(window.location.href);
      url.searchParams.set('theme', t.id);
      window.history.replaceState({}, '', url.toString());
    }
  }

  function setTab(key) {
    document.querySelectorAll('.d-tab').forEach((b) => b.classList.toggle('active', b.dataset.tab === key));
    const map = {
      overview: `Viewing "${activeTheme.name}" — a ${activeTheme.polarity} ${activeTheme.category} theme built around the "${activeTheme.layout}" architecture.`,
      tokens: `Palette uses primary ${activeTheme.colors.primary}, secondary ${activeTheme.colors.secondary}, accent ${activeTheme.colors.accent}, with ${activeTheme.radius}px radius and ${activeTheme.borderW}px borders.`,
      motion: `Active animation personality is "${activeTheme.motion}" paired with "${activeTheme.btn}" button feedback and "${activeTheme.card}" containers.`
    };
    $('#tabContent').textContent = map[key] || map.overview;
  }

  function syncFavBtn() {
    const on = favorites.has(activeTheme.id);
    const btn = $('#barFavBtn');
    btn.classList.toggle('fav-on', on);
    btn.textContent = on ? '♥' : '♡';
  }

  function stepTheme(delta) {
    const idx = themes.findIndex((x) => x.id === activeTheme.id);
    const next = themes[(idx + delta + themes.length) % themes.length];
    applyTheme(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function copyCurrentPrompt(btn) {
    const text = TF.promptBuilder.buildPrompt(activeTheme);
    const ok = await TF.promptBuilder.copyText(text);
    if (btn) {
      const orig = btn.textContent;
      btn.classList.add('copied');
      btn.textContent = '✓ Copied!';
      setTimeout(() => { btn.classList.remove('copied'); btn.textContent = orig; }, 1600);
    }
    toast(ok ? `Copied AI prompt for "${activeTheme.name}"!` : 'Unable to copy automatically.');
  }

  // Event bindings
  document.addEventListener('click', async (e) => {
    const ping = e.target.closest('[data-ping]');
    if (ping) { toast(ping.dataset.ping); return; }

    const hexCard = e.target.closest('[data-copy-hex]');
    if (hexCard) {
      const hex = hexCard.dataset.copyHex;
      await TF.promptBuilder.copyText(hex);
      toast(`Copied color ${hex}`);
      return;
    }

    const tab = e.target.closest('.d-tab');
    if (tab) { setTab(tab.dataset.tab); return; }

    const sw = e.target.closest('.d-switch');
    if (sw) {
      const next = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(next));
      if (sw.dataset.toggle === 'motion') {
        $('#siteShell').setAttribute('data-motion', next ? activeTheme.motion : 'still');
      }
      toast(`${sw.dataset.toggle === 'motion' ? 'Motion' : 'Accent glow'} ${next ? 'enabled' : 'disabled'}`);
      return;
    }

    const acc = e.target.closest('.d-acc-btn');
    if (acc) { acc.closest('.d-acc-item').classList.toggle('open'); return; }
  });

  // Table sort & filter
  $('#tableSearch').addEventListener('input', renderTable);
  document.querySelectorAll('#demoTable th[data-sort]').forEach((th) => {
    th.addEventListener('click', () => {
      const col = th.dataset.sort;
      if (sortCol === col) sortAsc = !sortAsc;
      else { sortCol = col; sortAsc = true; }
      renderTable();
    });
  });

  // Range meter
  $('#demoRange').addEventListener('input', (e) => {
    const v = e.target.value;
    $('#rangeLabel').textContent = `${v}%`;
    $('#progressFill').style.width = `${v}%`;
  });

  // Form submit
  $('#demoForm').addEventListener('submit', (e) => {
    e.preventDefault();
    toast(`Request sent for ${$('#fName').value.trim() || 'your project'}! (Demo only)`);
    e.target.reset();
  });

  // Demo dialog
  const openDialog = () => $('#demoDialogBackdrop').classList.add('open');
  const closeDialog = () => $('#demoDialogBackdrop').classList.remove('open');
  $('#openDialogBtn').addEventListener('click', openDialog);
  $('#navOpenModalBtn').addEventListener('click', openDialog);
  $('#closeDialogBtn').addEventListener('click', closeDialog);
  $('#cancelDialogBtn').addEventListener('click', closeDialog);
  $('#confirmDialogBtn').addEventListener('click', () => { copyCurrentPrompt(); closeDialog(); });
  $('#demoDialogBackdrop').addEventListener('click', (e) => { if (e.target.id === 'demoDialogBackdrop') closeDialog(); });

  // Copy buttons
  $('#heroCopyBtn').addEventListener('click', () => copyCurrentPrompt($('#heroCopyBtn')));
  $('#barCopyBtn').addEventListener('click', () => copyCurrentPrompt($('#barCopyBtn')));
  $('#tokensCopyCssBtn').addEventListener('click', async () => {
    await TF.promptBuilder.copyText(TF.promptBuilder.buildCssTokens(activeTheme));
    toast('Copied :root CSS custom properties!');
  });

  // Studio bar controls
  $('#prevThemeBtn').addEventListener('click', () => stepTheme(-1));
  $('#nextThemeBtn').addEventListener('click', () => stepTheme(1));
  $('#barFavBtn').addEventListener('click', () => {
    if (favorites.has(activeTheme.id)) favorites.delete(activeTheme.id);
    else favorites.add(activeTheme.id);
    saveFavorites(favorites);
    syncFavBtn();
    toast(favorites.has(activeTheme.id) ? `Saved "${activeTheme.name}" to Favorites` : 'Removed from Favorites');
  });

  // Responsive Viewport switcher
  document.querySelectorAll('#studioBar [data-vp]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vp = btn.dataset.vp;
      document.body.classList.remove('vp-tablet', 'vp-mobile');
      if (vp === 'tablet') document.body.classList.add('vp-tablet');
      if (vp === 'mobile') document.body.classList.add('vp-mobile');
      document.querySelectorAll('#studioBar [data-vp]').forEach((b) => b.classList.toggle('active', b === btn));
    });
  });

  // Drawer
  const openDrawer = () => $('#promptDrawerBackdrop').classList.add('open');
  const closeDrawer = () => $('#promptDrawerBackdrop').classList.remove('open');
  $('#barInspectBtn').addEventListener('click', openDrawer);
  $('#closeDrawerBtn').addEventListener('click', closeDrawer);
  $('#promptDrawerBackdrop').addEventListener('click', (e) => { if (e.target.id === 'promptDrawerBackdrop') closeDrawer(); });
  $('#drawerCopyPrompt').addEventListener('click', () => copyCurrentPrompt($('#drawerCopyPrompt')));
  $('#drawerCopyCss').addEventListener('click', async () => {
    await TF.promptBuilder.copyText(TF.promptBuilder.buildCssTokens(activeTheme));
    toast('Copied CSS variables!');
  });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName)) return;
    if (e.key === 'ArrowRight' && !isEmbed) stepTheme(1);
    else if (e.key === 'ArrowLeft' && !isEmbed) stepTheme(-1);
    else if (e.key === 'Escape') { closeDialog(); closeDrawer(); }
  });

  // Init
  applyTheme(activeTheme);
})();
