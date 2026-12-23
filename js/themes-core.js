/* ThemeForge Theme Registry & Normalizer */
(function (global) {
  const TF = (global.THEMEFORGE = global.THEMEFORGE || {});
  TF.themes = [];
  TF.themeMap = {};

  TF.categories = [
    { id: 'all', label: 'All Themes', icon: '✦' },
    { id: 'minimalist', label: 'Minimalist & Swiss', icon: '◻' },
    { id: 'dark', label: 'Dark & Obsidian', icon: '◐' },
    { id: 'glass', label: 'Glass & Aurora', icon: '◈' },
    { id: 'cyberpunk', label: 'Cyberpunk & Sci-Fi', icon: '⟁' },
    { id: 'brutalist', label: 'Neo-Brutalist', icon: '■' },
    { id: 'luxury', label: 'Luxury & Editorial', icon: '❖' },
    { id: 'retro', label: 'Retro & Vintage', icon: '▣' },
    { id: 'botanical', label: 'Botanical & Organic', icon: '✿' },
    { id: 'terminal', label: 'Terminal & Dev', icon: '›_' },
    { id: 'soft', label: 'Soft & Neumorphic', icon: '◉' },
    { id: 'playful', label: 'Playful & Pop', icon: '★' },
    { id: 'saas', label: 'Corporate & SaaS', icon: '▤' },
    { id: 'cosmic', label: 'Cosmic & Ethereal', icon: '✧' },
    { id: 'culinary', label: 'Warm & Culinary', icon: '☕' },
    { id: 'artistic', label: 'Artistic & Print', icon: '◩' },
    { id: 'regional', label: 'World & Atmospheric', icon: '◎' }
  ];

  function hexToRgb(hex) {
    if (!hex || typeof hex !== 'string') return [124, 92, 255];
    const clean = hex.replace('#', '');
    if (clean.length === 3) {
      return [
        parseInt(clean[0] + clean[0], 16),
        parseInt(clean[1] + clean[1], 16),
        parseInt(clean[2] + clean[2], 16)
      ];
    }
    if (clean.length >= 6) {
      return [
        parseInt(clean.slice(0, 2), 16),
        parseInt(clean.slice(2, 4), 16),
        parseInt(clean.slice(4, 6), 16)
      ];
    }
    return [124, 92, 255];
  }

  function luminance(hex) {
    const [r, g, b] = hexToRgb(hex).map((v) => {
      const s = v / 255;
      return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }

  function contrastRatio(hexA, hexB) {
    const l1 = luminance(hexA);
    const l2 = luminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function bestInk(bgHex) {
    const dark = '#0b0e14';
    const light = '#ffffff';
    return contrastRatio(bgHex, dark) >= contrastRatio(bgHex, light) ? dark : light;
  }

  function slugify(str) {
    return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  }

  /**
   * Compact registration helper for theme specs.
   * spec: [name, category, polarity, tagline, colors[9], fonts[3], style[radius,borderW,casing,tracking,layout,btn,card,texture,nav,motion,heroArt,density], domain, tags]
   */
  TF.registerThemes = function (rows) {
    rows.forEach((row) => {
      const [name, category, polarity, tagline, c, f, s, domain, tags] = row;
      const id = slugify(name);
      const theme = {
        id,
        name,
        category,
        polarity,
        tagline,
        colors: {
          bg: c[0],
          surface: c[1],
          surfaceAlt: c[2],
          ink: c[3],
          muted: c[4],
          primary: c[5],
          primaryInk: bestInk(c[5]),
          secondary: c[6],
          accent: c[7],
          border: c[8],
          success: polarity === 'dark' ? '#34d399' : '#15803d',
          warning: polarity === 'dark' ? '#fbbf24' : '#b45309',
          danger: polarity === 'dark' ? '#fb7185' : '#b91c1c'
        },
        fonts: {
          display: f[0],
          body: f[1],
          mono: f[2]
        },
        radius: s[0],
        borderW: s[1],
        casing: s[2],
        tracking: s[3],
        layout: s[4],
        btn: s[5],
        card: s[6],
        texture: s[7],
        nav: s[8],
        motion: s[9],
        heroArt: s[10],
        density: s[11] || 'balanced',
        domain: domain || 'saas',
        tags: tags ? tags.split(',').map((t) => t.trim()) : []
      };
      if (!TF.themeMap[id]) {
        TF.themes.push(theme);
        TF.themeMap[id] = theme;
      }
    });
  };
})(window);
