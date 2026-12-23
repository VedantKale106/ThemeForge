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

  /**
   * High-entropy RNG & non-repeating shuffle-bag utilities.
   * Ensures every theme is shown once before any theme repeats.
   */
  function cryptoRandomInt(maxExclusive) {
    if (maxExclusive <= 1) return 0;
    try {
      const cryptoObj = global.crypto || global.msCrypto;
      if (cryptoObj && typeof cryptoObj.getRandomValues === 'function') {
        const limit = Math.floor(0xffffffff / maxExclusive) * maxExclusive;
        const buf = new Uint32Array(1);
        let r;
        do {
          cryptoObj.getRandomValues(buf);
          r = buf[0];
        } while (r >= limit);
        return r % maxExclusive;
      }
    } catch (_) {}
    return Math.floor(Math.random() * maxExclusive);
  }

  function shuffleArray(items) {
    const arr = items.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = cryptoRandomInt(i + 1);
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function readStorage(key) {
    try {
      if (global.localStorage) {
        const raw = global.localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
      }
    } catch (_) {}
    return null;
  }

  function writeStorage(key, value) {
    try {
      if (global.localStorage) {
        global.localStorage.setItem(key, JSON.stringify(value));
      }
    } catch (_) {}
  }

  /**
   * Returns a non-repeating random theme ID from a persistent Fisher-Yates deck.
   * Never repeats any theme until all registered themes have been drawn once.
   */
  function drawNextRandomThemeId(storageKey) {
    const key = storageKey || 'themeforge_random_deck_v1';
    const allIds = TF.themes.map((t) => t.id);
    if (!allIds.length) return null;
    const validSet = new Set(allIds);
    const saved = readStorage(key);

    let remaining = Array.isArray(saved && saved.remaining)
      ? [...new Set(saved.remaining.filter((id) => validSet.has(id)))]
      : [];
    const lastId = saved && typeof saved.lastId === 'string' ? saved.lastId : null;
    const seen = Array.isArray(saved && saved.seen)
      ? saved.seen.filter((id) => validSet.has(id))
      : [];

    // If new themes were added since the deck was saved, mix them into remaining
    if (remaining.length > 0 && seen.length > 0) {
      const known = new Set([...remaining, ...seen]);
      const newlyAdded = allIds.filter((id) => !known.has(id));
      if (newlyAdded.length) {
        remaining = shuffleArray([...remaining, ...newlyAdded]);
      }
    }

    if (!remaining.length) {
      remaining = shuffleArray(allIds);
      // Avoid repeating the immediately previous theme across a deck rollover
      if (remaining.length > 1 && lastId && remaining[0] === lastId) {
        const swapIdx = 1 + cryptoRandomInt(remaining.length - 1);
        [remaining[0], remaining[swapIdx]] = [remaining[swapIdx], remaining[0]];
      }
      writeStorage(key, { remaining: remaining.slice(1), seen: [remaining[0]], lastId: remaining[0] });
      return remaining[0];
    }

    const nextId = remaining.shift();
    writeStorage(key, { remaining, seen: [...seen, nextId], lastId: nextId });
    return nextId;
  }

  /**
   * Produces a full permutation of theme IDs where each ID appears exactly once.
   * Tracks previously surfaced top-page IDs so repeated shuffles show fresh themes first.
   */
  function buildFreshShuffleOrder(storageKey, batchSize) {
    const key = storageKey || 'themeforge_shuffle_cycle_v1';
    const size = Math.max(1, batchSize || 36);
    const allIds = TF.themes.map((t) => t.id);
    if (!allIds.length) return [];
    const validSet = new Set(allIds);
    const saved = readStorage(key);

    let unshown = Array.isArray(saved && saved.unshown)
      ? [...new Set(saved.unshown.filter((id) => validSet.has(id)))]
      : [];
    const prevBatch = Array.isArray(saved && saved.lastBatch)
      ? saved.lastBatch.filter((id) => validSet.has(id))
      : [];

    // Mix in any newly added themes not yet tracked
    if (unshown.length > 0 && saved && Array.isArray(saved.seen)) {
      const seenValid = saved.seen.filter((id) => validSet.has(id));
      const known = new Set([...unshown, ...seenValid]);
      const newlyAdded = allIds.filter((id) => !known.has(id));
      if (newlyAdded.length) {
        unshown = shuffleArray([...unshown, ...newlyAdded]);
      }
    } else if (!unshown.length) {
      unshown = shuffleArray(allIds);
      // Push themes from the immediately previous top batch to the back on rollover
      if (prevBatch.length && unshown.length > prevBatch.length) {
        const prevSet = new Set(prevBatch);
        const fresh = shuffleArray(unshown.filter((id) => !prevSet.has(id)));
        const recycled = shuffleArray(unshown.filter((id) => prevSet.has(id)));
        unshown = [...fresh, ...recycled];
      }
    }

    let chosenBatch;
    let nextUnshown;
    let nextSeen;
    const prevSeen = saved && Array.isArray(saved.seen)
      ? saved.seen.filter((id) => validSet.has(id))
      : [];

    if (unshown.length >= size) {
      chosenBatch = unshown.slice(0, size);
      nextUnshown = unshown.slice(size);
      nextSeen = [...new Set([...prevSeen, ...chosenBatch])];
      if (!nextUnshown.length) nextSeen = chosenBatch.slice();
    } else {
      // Top up partial final batch from a fresh cycle without duplicating themes already in chosenBatch or prevBatch
      const partial = unshown.slice();
      const partialSet = new Set(partial);
      const avoidSet = new Set([...partial, ...prevBatch]);
      const needed = Math.min(size, allIds.length) - partial.length;
      const freshCandidates = shuffleArray(allIds.filter((id) => !avoidSet.has(id)));
      const fallbackCandidates = shuffleArray(allIds.filter((id) => !partialSet.has(id) && avoidSet.has(id)));
      const topUpPool = [...freshCandidates, ...fallbackCandidates];
      const topUp = topUpPool.slice(0, needed);
      chosenBatch = [...partial, ...topUp];
      nextUnshown = topUpPool.slice(needed);
      nextSeen = topUp.slice();
    }

    const chosenSet = new Set(chosenBatch);
    const restPool = shuffleArray(allIds.filter((id) => !chosenSet.has(id)));
    const fullOrder = [...chosenBatch, ...restPool];

    writeStorage(key, {
      unshown: nextUnshown,
      seen: nextSeen,
      lastBatch: chosenBatch
    });

    return fullOrder;
  }

  TF.random = {
    cryptoRandomInt,
    shuffleArray,
    drawNextRandomThemeId,
    buildFreshShuffleOrder
  };

  /**
   * Smart Color-Aware & Multi-Token Search Engine
   * Matches theme names, categories, moods, fonts, styles, hex codes (with proximity),
   * and computed HSL color families across bg/surface/primary/secondary/accent slots.
   */
  function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b);
    let h = 0, s = 0;
    const l = (max + min) / 2;
    if (max !== min) {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h *= 60;
    }
    return [h, s * 100, l * 100];
  }

  function classifyHexColors(hex) {
    const [r, g, b] = hexToRgb(hex);
    const [h, s, l] = rgbToHsl(r, g, b);
    const labels = [];

    // Neutrals & low-saturation shades (do NOT emit 'dark'/'light' here — polarity handles that strictly)
    if (l <= 9) labels.push('black', 'pitch', 'obsidian', 'void');
    else if (l <= 19) {
      labels.push('black', 'charcoal', 'obsidian');
      if (s < 16) labels.push('grey', 'gray');
    } else if (l >= 93) {
      labels.push('white');
      if (s >= 12 && h >= 22 && h <= 58) labels.push('cream', 'ivory', 'linen', 'parchment', 'warm');
      else if (s >= 14 && h >= 185 && h <= 235) labels.push('ice', 'frost', 'cool');
    } else if (s < 14) {
      labels.push('grey', 'gray', 'neutral', 'slate', 'stone');
      if (l >= 68) labels.push('silver');
      else if (l <= 38) labels.push('charcoal', 'graphite');
    }

    // Chromatic families — require meaningful saturation so tinted whites/blacks don't pollute color searches
    if (s >= 20 && l > 10 && l < 94) {
      if (h >= 346 || h < 13) {
        if (l >= 70 && s >= 28) labels.push('pink', 'blush', 'rose');
        else if (l <= 32) labels.push('maroon', 'burgundy', 'wine', 'oxblood', 'red');
        else if (s >= 42) labels.push('red', 'crimson', 'scarlet', 'ruby', 'cherry');
        else labels.push('rose', 'terracotta', 'dusty');
      } else if (h >= 13 && h < 35) {
        if (l <= 32) labels.push('brown', 'espresso', 'chocolate', 'cocoa', 'mahogany', 'rust');
        else if (l >= 74 && s >= 28 && l < 90) labels.push('peach', 'apricot', 'coral');
        else if (l >= 80 && s < 28) labels.push('cream', 'beige', 'linen');
        else if (s < 42 && l < 62) labels.push('brown', 'tan', 'taupe', 'terracotta', 'copper', 'bronze', 'earthy');
        else if (l >= 56 && s >= 55) labels.push('orange', 'tangerine', 'coral');
        else labels.push('orange', 'copper', 'rust', 'amber', 'terracotta');
      } else if (h >= 35 && h < 60) {
        if (l <= 32) labels.push('brown', 'olive', 'espresso');
        else if (l >= 82) labels.push('cream', 'ivory', 'beige', 'sand', 'linen', 'parchment');
        else if (s < 42 && l >= 48) labels.push('beige', 'sand', 'tan', 'taupe', 'oat', 'ochre', 'khaki');
        else if (l < 62 && s >= 48) labels.push('gold', 'amber', 'mustard', 'ochre', 'brass', 'honey');
        else if (s >= 50) labels.push('yellow', 'lemon', 'sunny', 'butter', 'canary');
      } else if (h >= 60 && h < 92) {
        if (l <= 30) labels.push('olive', 'moss', 'forest', 'green');
        else if (s >= 52 && l >= 42 && l <= 84) labels.push('lime', 'chartreuse', 'acid', 'yellow', 'green');
        else if (s >= 22) labels.push('olive', 'moss', 'green', 'pistachio', 'matcha', 'sage');
      } else if (h >= 92 && h < 162) {
        if (l <= 28) labels.push('forest', 'pine', 'emerald', 'green');
        else if (l >= 74 && s >= 24 && l < 90) labels.push('mint', 'seafoam', 'sage', 'green');
        else if (s < 36) labels.push('sage', 'moss', 'eucalyptus', 'green');
        else if (h >= 134) labels.push('emerald', 'mint', 'jade', 'seafoam', 'green');
        else labels.push('green', 'emerald', 'botanical', 'clover');
      } else if (h >= 162 && h < 198) {
        if (l <= 26) labels.push('teal', 'ocean', 'cyan');
        else if (l >= 76 && l < 90 && s >= 26) labels.push('aqua', 'ice', 'glacier', 'cyan', 'mint');
        else if (s >= 55 && l >= 42) labels.push('cyan', 'aqua', 'turquoise', 'teal');
        else if (s >= 26) labels.push('teal', 'turquoise', 'aqua');
      } else if (h >= 198 && h < 248) {
        if (l <= 24 && s >= 28) labels.push('navy', 'midnight', 'blue');
        else if (l >= 76 && l < 90 && s >= 28) labels.push('sky', 'ice', 'powder', 'blue');
        else if (s < 34) labels.push('slate', 'steel', 'grey', 'gray');
        else if (h >= 216 && h < 236 && s >= 55) labels.push('cobalt', 'royal', 'sapphire', 'blue');
        else if (h >= 232 && s >= 45) labels.push('indigo', 'blue', 'royal');
        else labels.push('blue', 'sky', 'azure', 'cerulean', 'ocean');
      } else if (h >= 248 && h < 285) {
        if (l <= 24 && s >= 28) labels.push('indigo', 'purple', 'violet', 'midnight');
        else if (l >= 74 && l < 90 && s >= 28) labels.push('lavender', 'lilac', 'periwinkle', 'purple');
        else if (s < 34) labels.push('mauve', 'slate');
        else if (h < 262) labels.push('indigo', 'violet', 'purple');
        else labels.push('purple', 'violet', 'amethyst', 'grape');
      } else if (h >= 285 && h < 318) {
        if (l <= 26 && s >= 26) labels.push('plum', 'aubergine', 'purple');
        else if (l >= 74 && l < 90 && s >= 28) labels.push('lilac', 'lavender', 'pink');
        else labels.push('purple', 'magenta', 'fuchsia', 'orchid', 'pink', 'violet');
      } else if (h >= 318 && h < 346) {
        if (l <= 28 && s >= 28) labels.push('plum', 'berry', 'wine', 'burgundy');
        else if (l >= 72 && l < 90 && s >= 28) labels.push('pink', 'blush', 'rose', 'sakura');
        else if (s >= 58 && l >= 44) labels.push('pink', 'magenta', 'bubblegum', 'rose', 'hotpink');
        else labels.push('pink', 'rose', 'berry', 'magenta');
      }
    }

    // Tone/temperature descriptors — crisp thresholds so near-whites never trigger 'pastel'
    if (s >= 72 && l >= 42 && l <= 68) labels.push('neon', 'vibrant', 'bright', 'bold', 'vivid', 'colorful', 'colourful');
    if (s >= 32 && s <= 75 && l >= 68 && l <= 89) labels.push('pastel');
    if (s >= 24 && l > 12 && l < 90) {
      if (h < 68 || h >= 315) labels.push('warm');
      else if (h >= 150 && h <= 275) labels.push('cool');
    }

    return labels;
  }

  const SEARCH_ALIASES = {
    colour: '',
    color: '',
    colours: '',
    colors: '',
    theme: '',
    themes: '',
    style: '',
    styles: '',
    mode: '',
    ui: '',
    with: '',
    and: '',
    grey: 'gray',
    colourful: 'colorful',
    bw: 'monochrome',
    mono: 'monochrome',
    minimal: 'minimalist',
    brutal: 'brutalist',
    scifi: 'cyberpunk',
    cyber: 'cyberpunk',
    neumorphism: 'neumorphic',
    glassmorphism: 'glass',
    claymorphism: 'clay',
    vintage: 'retro',
    classic: 'retro',
    nature: 'botanical',
    organic: 'botanical',
    space: 'cosmic',
    galaxy: 'cosmic',
    food: 'culinary',
    coffee: 'culinary',
    cafe: 'culinary',
    dev: 'terminal',
    coding: 'terminal',
    cli: 'terminal',
    corporate: 'saas',
    business: 'saas',
    art: 'artistic',
    print: 'artistic',
    world: 'regional',
    travel: 'regional',
    fuchsia: 'magenta',
    lilac: 'lavender',
    scarlet: 'crimson',
    golden: 'gold',
    silvery: 'silver',
    aqua: 'cyan',
    turquoise: 'teal',
    blush: 'pink',
    peach: 'coral',
    violet: 'purple',
    plum: 'purple',
    ivory: 'cream',
    obsidian: 'black',
    charcoal: 'black',
    emerald: 'green',
    sage: 'green',
    cobalt: 'blue',
    navy: 'blue',
    azure: 'blue',
    maroon: 'burgundy',
    amber: 'gold'
  };

  // Words that describe a palette's *color* family strictly enough that we should rank HSL hits cleanly
  const COLOR_WORDS = new Set([
    'red', 'orange', 'yellow', 'green', 'blue', 'purple', 'pink', 'cyan', 'teal', 'aqua',
    'turquoise', 'indigo', 'violet', 'lavender', 'lilac', 'magenta', 'fuchsia', 'rose', 'blush',
    'coral', 'peach', 'apricot', 'amber', 'gold', 'brass', 'mustard', 'lemon', 'butter', 'honey',
    'lime', 'chartreuse', 'emerald', 'mint', 'seafoam', 'jade', 'sage', 'moss', 'olive', 'forest',
    'pine', 'pistachio', 'matcha', 'crimson', 'scarlet', 'ruby', 'cherry', 'burgundy', 'maroon',
    'wine', 'oxblood', 'plum', 'berry', 'brown', 'espresso', 'chocolate', 'cocoa', 'copper',
    'rust', 'terracotta', 'bronze', 'tan', 'taupe', 'ochre', 'beige', 'sand', 'cream', 'ivory',
    'linen', 'parchment', 'oat', 'black', 'white', 'gray', 'grey', 'silver', 'slate', 'charcoal',
    'obsidian', 'navy', 'cobalt', 'royal', 'sapphire', 'sky', 'ice', 'glacier', 'pastel', 'neon',
    'vibrant', 'bright', 'vivid', 'colorful', 'warm', 'cool', 'monochrome', 'earthy', 'neutral'
  ]);

  let searchIndexCache = null;

  function buildSearchIndex() {
    const catLabels = Object.fromEntries(TF.categories.map((c) => [c.id, c.label]));
    searchIndexCache = new Map();

    for (const t of TF.themes) {
      const isSerif = /serif|Garamond|Fraunces|Baskerville|Newsreader|Lora|Merriweather|Bodoni|Cinzel|Prata|Spectral|Crimson|Abril|Shrikhand|Playfair/i.test(t.fonts.display);
      const isPixel = /Press Start|Silkscreen|VT323/i.test(t.fonts.display);
      const isMonoFont = /Mono|Code|VT323|Silkscreen|Press Start|Special Elite/i.test(t.fonts.display);
      const fontKindTags = [isSerif ? 'serif' : 'sans', isPixel ? 'pixel 8bit' : '', isMonoFont ? 'monospace' : ''].join(' ');

      const textFields = [
        { str: t.name.toLowerCase(), weight: 10 },
        { str: (catLabels[t.category] || '').toLowerCase(), weight: 6 },
        { str: `${t.category} ${t.domain} ${t.polarity} ${fontKindTags}`.toLowerCase(), weight: 5 },
        { str: t.tags.join(' ').toLowerCase(), weight: 6 },
        { str: t.tagline.toLowerCase(), weight: 3 },
        { str: `${t.fonts.display} ${t.fonts.body} ${t.fonts.mono} ${t.layout} ${t.btn} ${t.card} ${t.texture} ${t.nav} ${t.motion} ${t.density}`.toLowerCase(), weight: 4 }
      ];

      // Build word list for boundary-safe matching
      const allWords = new Set();
      const wordWeight = new Map();
      for (const f of textFields) {
        const words = f.str.match(/[a-z0-9]+/g) || [];
        for (const w of words) {
          allWords.add(w);
          const prev = wordWeight.get(w) || 0;
          if (f.weight > prev) wordWeight.set(w, f.weight);
        }
      }

      // Compute weighted HSL color label map strictly from visual palette identity slots
      const colorSlots = [
        { hex: t.colors.primary, weight: 10 },
        { hex: t.colors.bg, weight: 8.5 },
        { hex: t.colors.secondary, weight: 6 },
        { hex: t.colors.accent, weight: 4.5 }
      ];

      const colorScores = new Map();
      // Tie 'dark'/'light' strictly to theme polarity
      colorScores.set(t.polarity, 9);
      const slotRgbs = [];
      let maxSat = 0;
      let warmCount = 0;
      let coolCount = 0;

      for (const slot of colorSlots) {
        if (!/^#[0-9a-f]{6}$/i.test(slot.hex)) continue;
        const [r, g, b] = hexToRgb(slot.hex);
        const [h, s] = rgbToHsl(r, g, b);
        if (s > maxSat) maxSat = s;
        if (s >= 26 && slot.weight >= 4.5) {
          if (h < 68 || h >= 315) warmCount++;
          else if (h >= 150 && h <= 275) coolCount++;
        }
        slotRgbs.push({ r, g, b, hex: slot.hex.toLowerCase(), weight: slot.weight });
        for (const lbl of classifyHexColors(slot.hex)) {
          const prev = colorScores.get(lbl) || 0;
          if (slot.weight > prev) colorScores.set(lbl, slot.weight);
          // Also add normalized alias so e.g. grey->gray matches seamlessly
          const alias = SEARCH_ALIASES[lbl];
          if (alias) {
            const pA = colorScores.get(alias) || 0;
            if (slot.weight * 0.85 > pA) colorScores.set(alias, slot.weight * 0.85);
          }
        }
      }

      if (maxSat <= 16) colorScores.set('monochrome', 10);
      else if (maxSat <= 24) colorScores.set('muted', 7);
      if (warmCount > coolCount && warmCount > 0) colorScores.set('warm', Math.max(colorScores.get('warm') || 0, 7));
      if (coolCount > warmCount && coolCount > 0) colorScores.set('cool', Math.max(colorScores.get('cool') || 0, 7));

      const rawText = textFields.map((f) => f.str).join(' ');
      searchIndexCache.set(t.id, { allWords, wordWeight, colorScores, slotRgbs, rawText });
    }
    return searchIndexCache;
  }

  function parseHexQuery(token) {
    const m = token.match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);
    if (!m) return null;
    let h = m[1].toLowerCase();
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return hexToRgb('#' + h);
  }

  /**
   * Filters and relevance-ranks themes for a user search query.
   * Returns an array of `{ theme, score }` sorted best-match first.
   */
  function searchThemes(query, candidateThemes) {
    const pool = candidateThemes || TF.themes;
    const raw = String(query || '').trim().toLowerCase();
    if (!raw) return pool.map((theme) => ({ theme, score: 0 }));

    if (!searchIndexCache || searchIndexCache.size !== TF.themes.length) {
      buildSearchIndex();
    }

    const rawTokens = raw.match(/#?[a-z0-9-]+/g) || [];
    // Drop pure filler words (like "color", "colour", "theme") only when real tokens exist
    const filteredTokens = rawTokens.filter((tok) => !(tok in SEARCH_ALIASES && SEARCH_ALIASES[tok] === ''));
    const tokens = filteredTokens.length ? filteredTokens : rawTokens;

    const results = [];

    for (const theme of pool) {
      const idx = searchIndexCache.get(theme.id);
      if (!idx) continue;

      let totalScore = 0;
      let matchedAll = true;

      for (const tok of tokens) {
        const hexRgb = parseHexQuery(tok);
        let tokScore = 0;

        // 1. Exact or close hex color proximity search
        if (hexRgb) {
          let bestDist = Infinity;
          let bestWeight = 0;
          for (const slot of idx.slotRgbs) {
            const dr = slot.r - hexRgb[0];
            const dg = slot.g - hexRgb[1];
            const db = slot.b - hexRgb[2];
            const dist = Math.sqrt(dr * dr + dg * dg + db * db);
            if (dist < bestDist) {
              bestDist = dist;
              bestWeight = slot.weight;
            }
          }
          if (bestDist <= 58) {
            tokScore = Math.max(tokScore, (1 - bestDist / 65) * 18 + bestWeight * 0.6);
          }
        }

        // Strict polarity enforcement for "dark" / "light" tokens
        if (tok === 'dark' || tok === 'light') {
          if (theme.polarity === tok) tokScore = Math.max(tokScore, 10);
          else {
            matchedAll = false;
            break;
          }
        }

        // 2. Normalized alias token (e.g. grey->gray, minimal->minimalist, colour->'')
        const normalized = (tok in SEARCH_ALIASES && SEARCH_ALIASES[tok]) ? SEARCH_ALIASES[tok] : tok;
        const isColorTok = COLOR_WORDS.has(tok) || COLOR_WORDS.has(normalized);

        // 3. Computed HSL color match (prioritizes primary & bg colors!)
        const directColorScore = idx.colorScores.get(tok) || 0;
        const aliasColorScore = idx.colorScores.get(normalized) || 0;
        if (directColorScore > 0) tokScore = Math.max(tokScore, directColorScore * 1.4);
        else if (aliasColorScore > 0) tokScore = Math.max(tokScore, aliasColorScore * 1.15);

        // 4. Word-boundary text match (avoids "red" matching "centered" or "Fredoka")
        if (idx.wordWeight.has(tok)) {
          tokScore += idx.wordWeight.get(tok);
        } else if (normalized !== tok && idx.wordWeight.has(normalized)) {
          tokScore += idx.wordWeight.get(normalized) * 0.85;
        } else if (!isColorTok && tok.length >= 2) {
          // Prefix match for partial typing on non-color words (e.g. "cyber", "play", "brut", "swiss", "serif")
          for (const [w, weight] of idx.wordWeight.entries()) {
            if (w.startsWith(tok)) {
              tokScore += weight * 0.7;
              break;
            }
          }
          // Substring fallback for multi-char queries like "win95", "2077", "90s", font substrings
          if (tokScore === 0 && tok.length >= 3 && idx.rawText.includes(tok)) {
            tokScore += 3;
          }
        } else if (isColorTok && tok.length >= 4) {
          // Allow prefix match for longer color words while typing (e.g. "purp", "turq", "laven")
          for (const [col, cScore] of idx.colorScores.entries()) {
            if (col.startsWith(tok)) {
              tokScore = Math.max(tokScore, cScore * 0.9);
              break;
            }
          }
          if (tokScore === 0) {
            for (const [w, weight] of idx.wordWeight.entries()) {
              if (w.startsWith(tok)) {
                tokScore += weight * 0.6;
                break;
              }
            }
          }
        }

        if (tokScore <= 0) {
          matchedAll = false;
          break;
        }
        totalScore += tokScore;
      }

      if (matchedAll && totalScore > 0) {
        // Bonus if full query phrase matches the theme name directly
        if (theme.name.toLowerCase().includes(raw)) totalScore += 15;
        results.push({ theme, score: totalScore });
      }
    }

    results.sort((a, b) => b.score - a.score);
    return results;
  }

  TF.search = {
    rgbToHsl,
    classifyHexColors,
    searchThemes
  };
})(window);
