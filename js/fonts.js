/* ThemeForge Font Registry & Dynamic Loader */
(function (global) {
  const TF = (global.THEMEFORGE = global.THEMEFORGE || {});

  const FONT_DEFS = {
    'Inter': { query: 'Inter:wght@300;400;500;600;700;800', fallback: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
    'Plus Jakarta Sans': { query: 'Plus+Jakarta+Sans:wght@400;500;600;700;800', fallback: "'Inter', system-ui, sans-serif" },
    'DM Sans': { query: 'DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700', fallback: "system-ui, sans-serif" },
    'Space Grotesk': { query: 'Space+Grotesk:wght@400;500;600;700', fallback: "'Inter', system-ui, sans-serif" },
    'Syne': { query: 'Syne:wght@500;600;700;800', fallback: "'Space Grotesk', sans-serif" },
    'Outfit': { query: 'Outfit:wght@300;400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Sora': { query: 'Sora:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Manrope': { query: 'Manrope:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Work Sans': { query: 'Work+Sans:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Instrument Sans': { query: 'Instrument+Sans:wght@400;500;600;700', fallback: "system-ui, sans-serif" },
    'IBM Plex Sans': { query: 'IBM+Plex+Sans:wght@400;500;600;700', fallback: "system-ui, sans-serif" },
    'Archivo': { query: 'Archivo:wght@400;500;600;700;800;900', fallback: "system-ui, sans-serif" },
    'Archivo Black': { query: 'Archivo+Black', fallback: "'Archivo', Impact, sans-serif" },
    'Bebas Neue': { query: 'Bebas+Neue', fallback: "Impact, 'Arial Narrow', sans-serif" },
    'Anton': { query: 'Anton', fallback: "Impact, sans-serif" },
    'Oswald': { query: 'Oswald:wght@400;500;600;700', fallback: "'Arial Narrow', sans-serif" },
    'Barlow Condensed': { query: 'Barlow+Condensed:wght@500;600;700;800', fallback: "'Arial Narrow', sans-serif" },
    'Unbounded': { query: 'Unbounded:wght@400;500;600;700;800', fallback: "'Space Grotesk', sans-serif" },
    'Bricolage Grotesque': { query: 'Bricolage+Grotesque:opsz,wght@12..96,400;12..96,600;12..96,700;12..96,800', fallback: "'Space Grotesk', sans-serif" },
    'Epilogue': { query: 'Epilogue:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Figtree': { query: 'Figtree:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Albert Sans': { query: 'Albert+Sans:wght@400;500;600;700;800', fallback: "system-ui, sans-serif" },
    'Lexend': { query: 'Lexend:wght@400;500;600;700', fallback: "system-ui, sans-serif" },
    'Nunito': { query: 'Nunito:wght@400;500;600;700;800;900', fallback: "ui-rounded, system-ui, sans-serif" },
    'Quicksand': { query: 'Quicksand:wght@400;500;600;700', fallback: "ui-rounded, system-ui, sans-serif" },
    'Fredoka': { query: 'Fredoka:wght@400;500;600;700', fallback: "ui-rounded, 'Nunito', sans-serif" },
    'Baloo 2': { query: 'Baloo+2:wght@500;600;700;800', fallback: "ui-rounded, sans-serif" },
    'Righteous': { query: 'Righteous', fallback: "'Outfit', sans-serif" },
    'Playfair Display': { query: 'Playfair+Display:ital,wght@0,500;0,600;0,700;0,800;1,500;1,700', fallback: "Georgia, 'Times New Roman', serif" },
    'Cormorant Garamond': { query: 'Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,500', fallback: "Georgia, serif" },
    'Fraunces': { query: 'Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700;9..144,800', fallback: "Georgia, serif" },
    'Instrument Serif': { query: 'Instrument+Serif:ital@0;1', fallback: "Georgia, serif" },
    'DM Serif Display': { query: 'DM+Serif+Display:ital@0;1', fallback: "Georgia, serif" },
    'Libre Baskerville': { query: 'Libre+Baskerville:ital,wght@0,400;0,700;1,400', fallback: "Georgia, serif" },
    'Newsreader': { query: 'Newsreader:opsz,wght@6..72,400;6..72,500;6..72,600;6..72,700', fallback: "Georgia, serif" },
    'Lora': { query: 'Lora:ital,wght@0,400;0,500;0,600;0,700;1,400', fallback: "Georgia, serif" },
    'Merriweather': { query: 'Merriweather:wght@400;700;900', fallback: "Georgia, serif" },
    'Bodoni Moda': { query: 'Bodoni+Moda:opsz,wght@6..96,500;6..96,600;6..96,700;6..96,800', fallback: "'Didot', Georgia, serif" },
    'Cinzel': { query: 'Cinzel:wght@500;600;700;800', fallback: "Georgia, serif" },
    'Prata': { query: 'Prata', fallback: "Georgia, serif" },
    'Spectral': { query: 'Spectral:wght@400;500;600;700', fallback: "Georgia, serif" },
    'Crimson Pro': { query: 'Crimson+Pro:wght@400;500;600;700', fallback: "Georgia, serif" },
    'Source Serif 4': { query: 'Source+Serif+4:opsz,wght@8..60,400;8..60,500;8..60,600;8..60,700', fallback: "Georgia, serif" },
    'Abril Fatface': { query: 'Abril+Fatface', fallback: "'Playfair Display', Georgia, serif" },
    'Bungee': { query: 'Bungee', fallback: "'Archivo Black', Impact, sans-serif" },
    'Shrikhand': { query: 'Shrikhand', fallback: "'Fraunces', serif" },
    'Rubik Mono One': { query: 'Rubik+Mono+One', fallback: "monospace" },
    'Zilla Slab': { query: 'Zilla+Slab:wght@400;500;600;700', fallback: "Rockwell, Georgia, serif" },
    'Arvo': { query: 'Arvo:wght@400;700', fallback: "Rockwell, Georgia, serif" },
    'Roboto Slab': { query: 'Roboto+Slab:wght@400;500;600;700;800', fallback: "Rockwell, Georgia, serif" },
    'Orbitron': { query: 'Orbitron:wght@500;600;700;800;900', fallback: "'Space Grotesk', sans-serif" },
    'Chakra Petch': { query: 'Chakra+Petch:wght@400;500;600;700', fallback: "'Space Grotesk', sans-serif" },
    'Rajdhani': { query: 'Rajdhani:wght@500;600;700', fallback: "sans-serif" },
    'Oxanium': { query: 'Oxanium:wght@400;500;600;700;800', fallback: "'Space Grotesk', sans-serif" },
    'Exo 2': { query: 'Exo+2:wght@400;500;600;700;800', fallback: "sans-serif" },
    'Press Start 2P': { query: 'Press+Start+2P', fallback: "'JetBrains Mono', monospace" },
    'Silkscreen': { query: 'Silkscreen:wght@400;700', fallback: "monospace" },
    'VT323': { query: 'VT323', fallback: "'Courier New', monospace" },
    'JetBrains Mono': { query: 'JetBrains+Mono:wght@400;500;600;700', fallback: "'SFMono-Regular', Consolas, monospace" },
    'Fira Code': { query: 'Fira+Code:wght@400;500;600;700', fallback: "'JetBrains Mono', monospace" },
    'IBM Plex Mono': { query: 'IBM+Plex+Mono:wght@400;500;600;700', fallback: "'Courier New', monospace" },
    'Space Mono': { query: 'Space+Mono:wght@400;700', fallback: "'Courier New', monospace" },
    'Source Code Pro': { query: 'Source+Code+Pro:wght@400;500;600;700', fallback: "monospace" },
    'Red Hat Mono': { query: 'Red+Hat+Mono:wght@400;500;600;700', fallback: "monospace" },
    'Special Elite': { query: 'Special+Elite', fallback: "'IBM Plex Mono', 'Courier New', monospace" },
    'Bangers': { query: 'Bangers', fallback: "'Archivo Black', Impact, sans-serif" },
    'Geist': { query: 'Inter:wght@400;500;600;700;800', fallback: "'Inter', system-ui, sans-serif" }
  };

  const loadedSet = new Set();

  function getFontStack(name) {
    if (!name) return "'Inter', system-ui, sans-serif";
    const def = FONT_DEFS[name];
    if (!def) return `'${name}', system-ui, sans-serif`;
    if (name === 'Geist') return `'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif`;
    return `'${name}', ${def.fallback}`;
  }

  function getGoogleFontsUrl(names) {
    const unique = [...new Set(names.filter(Boolean))];
    const queries = unique
      .map((n) => FONT_DEFS[n] && FONT_DEFS[n].query)
      .filter(Boolean);
    if (!queries.length) return '';
    return `https://fonts.googleapis.com/css2?${queries.map((q) => `family=${q}`).join('&')}&display=swap`;
  }

  function getGoogleFontsImport(names) {
    const url = getGoogleFontsUrl(names);
    return url ? `@import url('${url}');` : '';
  }

  function loadFonts(names) {
    if (typeof document === 'undefined') return;
    const toLoad = [...new Set(names.filter((n) => n && FONT_DEFS[n] && !loadedSet.has(n)))];
    if (!toLoad.length) return;
    // Chunk into batches of 10 to keep URL lengths tidy
    for (let i = 0; i < toLoad.length; i += 10) {
      const batch = toLoad.slice(i, i + 10);
      batch.forEach((n) => loadedSet.add(n));
      const url = getGoogleFontsUrl(batch);
      if (!url) continue;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      link.dataset.tfFonts = batch.join(',');
      document.head.appendChild(link);
    }
  }

  function loadThemeFonts(theme) {
    if (!theme || !theme.fonts) return;
    loadFonts([theme.fonts.display, theme.fonts.body, theme.fonts.mono]);
  }

  function markLoaded(names) {
    names.forEach((n) => loadedSet.add(n));
  }

  // Fallback category preview stack for gallery cards before lazy load completes
  function getPreviewStack(name, kind) {
    if (kind === 'mono') return "'JetBrains Mono', 'IBM Plex Mono', monospace";
    const def = FONT_DEFS[name];
    if (!def) return "'Inter', sans-serif";
    if (/serif|Garamond|Fraunces|Baskerville|Newsreader|Lora|Merriweather|Bodoni|Cinzel|Prata|Spectral|Crimson|Abril|Shrikhand/i.test(name)) {
      return `'${name}', 'Playfair Display', Georgia, serif`;
    }
    if (/Mono|Code|VT323|Silkscreen|Press Start/i.test(name)) {
      return `'${name}', 'JetBrains Mono', monospace`;
    }
    if (/Orbitron|Chakra|Rajdhani|Oxanium|Exo|Space Grotesk|Syne|Unbounded|Bungee|Archivo|Bebas|Anton|Oswald|Barlow/i.test(name)) {
      return `'${name}', 'Space Grotesk', sans-serif`;
    }
    return `'${name}', 'Inter', system-ui, sans-serif`;
  }

  TF.fonts = {
    FONT_DEFS,
    getFontStack,
    getPreviewStack,
    getGoogleFontsUrl,
    getGoogleFontsImport,
    loadFonts,
    loadThemeFonts,
    markLoaded
  };
})(window);
