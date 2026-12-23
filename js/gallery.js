/* ThemeForge — Gallery Homepage Controller */
(function () {
  const TF = window.THEMEFORGE;
  const themes = TF.themes;
  const FAV_KEY = 'themeforge_favorites_v1';
  const STUDIO_KEY = 'themeforge_studio_mode_v1';
  const PAGE_SIZE = 36;

  // Mark eagerly loaded gallery fonts
  TF.fonts.markLoaded(['Inter', 'Space Grotesk', 'Playfair Display', 'JetBrains Mono']);

  // State
  let favorites = new Set(loadFavorites());
  let compareList = [];
  const themeIndexMap = new Map(themes.map((t, i) => [t.id, i]));
  let state = {
    category: 'all',
    search: '',
    polarity: 'all',
    layout: 'all',
    btn: 'all',
    card: 'all',
    sort: 'curated',
    favOnly: false,
    compact: false,
    limit: PAGE_SIZE,
    randomOrder: themes.map((_, i) => i)
  };
  let activePromptTheme = null;
  let activePreviewTheme = null;

  // DOM refs
  const $ = (sel) => document.querySelector(sel);
  const grid = $('#themesGrid');
  const categoryRail = $('#categoryRail');
  const searchInput = $('#searchInput');
  const favFilterBtn = $('#favFilterBtn');
  const favCountEl = $('#favCount');
  const visibleCountEl = $('#visibleCount');
  const totalFilteredEl = $('#totalFilteredCount');
  const clearFiltersBtn = $('#clearFiltersBtn');
  const loadMoreWrap = $('#loadMoreWrap');
  const loadMoreBtn = $('#loadMoreBtn');
  const showAllBtn = $('#showAllBtn');
  const compareTray = $('#compareTray');
  const compareChips = $('#compareChips');
  const openCompareBtn = $('#openCompareBtn');

  function loadFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (_) {
      return [];
    }
  }

  function saveFavorites() {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify([...favorites]));
    } catch (_) {}
    favCountEl.textContent = favorites.size;
  }

  function showToast(msg) {
    const wrap = $('#toastContainer');
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `<span class="check">✓</span><span>${escapeHtml(msg)}</span>`;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(8px)';
      el.style.transition = 'all 0.2s ease';
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  function escapeHtml(s) {
    return String(s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // Mini surface texture generator for gallery cards
  function getMiniPattern(t) {
    const ink = t.polarity === 'dark' ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.07)';
    switch (t.texture) {
      case 'grid':
        return [`linear-gradient(to right, ${ink} 1px, transparent 1px), linear-gradient(to bottom, ${ink} 1px, transparent 1px)`, '20px 20px'];
      case 'dots':
        return [`radial-gradient(${ink} 1px, transparent 1px)`, '12px 12px'];
      case 'blueprint':
        return [`linear-gradient(to right, ${t.colors.primary}30 1px, transparent 1px), linear-gradient(to bottom, ${t.colors.primary}30 1px, transparent 1px)`, '18px 18px'];
      case 'scanlines':
        return [`repeating-linear-gradient(to bottom, transparent 0 2px, ${ink} 2px 3px)`, '100% 3px'];
      case 'aurora':
        return [`radial-gradient(120px 90px at 15% 10%, ${t.colors.primary}55, transparent 70%), radial-gradient(110px 80px at 88% 18%, ${t.colors.secondary}45, transparent 70%), radial-gradient(100px 70px at 55% 92%, ${t.colors.accent}38, transparent 70%)`, '100% 100%'];
      case 'stripes':
        return [`repeating-linear-gradient(-45deg, transparent 0 8px, ${ink} 8px 16px)`, '22px 22px'];
      case 'halftone':
        return [`radial-gradient(${t.colors.primary}38 1.5px, transparent 1.5px)`, '9px 9px'];
      case 'spotlight':
        return [`radial-gradient(200px 100px at 50% -10%, ${t.colors.primary}44, transparent 72%)`, '100% 100%'];
      case 'carbon':
        return [`linear-gradient(45deg, ${ink} 25%, transparent 25%), linear-gradient(-45deg, ${ink} 25%, transparent 25%)`, '8px 8px'];
      case 'arch':
        return [`linear-gradient(to right, ${ink} 1px, transparent 1px)`, '48px 100%'];
      default:
        return ['none', 'auto'];
    }
  }

  // Computes inline CSS custom properties for faithful miniature site preview
  function getMiniStyle(t) {
    const [pat, patSize] = getMiniPattern(t);
    const rad = Math.min(t.radius, 16);
    const radBtn = t.btn === 'pill' ? 999 : Math.min(Math.round(rad * 0.7), 10);
    const bw = Math.max(t.borderW, t.card === 'brutal' ? 2 : t.borderW === 0 ? 0 : 1);
    let cardShadow = 'none';
    let btnShadow = 'none';
    let navShadow = 'none';
    let blur = 'none';
    if (t.card === 'brutal') {
      cardShadow = `3px 3px 0 ${t.colors.ink}`;
      navShadow = `2px 2px 0 ${t.colors.ink}`;
    } else if (t.card === 'glow' || t.btn === 'neon') {
      cardShadow = `0 0 14px ${t.colors.primary}40`;
    } else if (t.card === 'soft') {
      cardShadow = t.polarity === 'dark'
        ? `3px 3px 7px rgba(0,0,0,0.45), -3px -3px 7px rgba(255,255,255,0.05)`
        : `3px 3px 7px rgba(0,0,0,0.11), -3px -3px 7px rgba(255,255,255,0.85)`;
    } else if (t.card === 'clay') {
      cardShadow = `0 5px 10px ${t.colors.primary}26, inset 0 -2px 0 ${t.colors.primary}22`;
    } else if (t.card === 'glass') {
      blur = 'blur(8px)';
    }
    if (t.btn === 'brutal') btnShadow = `2px 2px 0 ${t.colors.ink}`;
    if (t.btn === 'neon') btnShadow = `0 0 8px ${t.colors.primary}99`;
    const dispFont = TF.fonts.getPreviewStack(t.fonts.display, 'display');
    const bodyFont = TF.fonts.getPreviewStack(t.fonts.body, 'body');
    const monoFont = TF.fonts.getPreviewStack(t.fonts.mono, 'mono');

    return [
      `--m-bg:${t.colors.bg}`,
      `--m-surface:${t.card === 'glass' ? t.colors.surface + 'bf' : t.colors.surface}`,
      `--m-surface-alt:${t.colors.surfaceAlt}`,
      `--m-ink:${t.colors.ink}`,
      `--m-muted:${t.colors.muted}`,
      `--m-primary:${t.colors.primary}`,
      `--m-primary-ink:${t.colors.primaryInk}`,
      `--m-secondary:${t.colors.secondary}`,
      `--m-accent:${t.colors.accent}`,
      `--m-border:${bw}px ${t.card === 'double' ? 'double' : 'solid'} ${t.colors.border}`,
      `--m-border-soft:1px solid ${t.colors.border}`,
      `--m-rad:${rad}px`,
      `--m-rad-sm:${Math.max(0, Math.round(rad * 0.55))}px`,
      `--m-rad-btn:${radBtn}px`,
      `--m-card-shadow:${cardShadow}`,
      `--m-btn-shadow:${btnShadow}`,
      `--m-nav-shadow:${navShadow}`,
      `--m-blur:${blur}`,
      `--m-pattern:${pat}`,
      `--m-pattern-size:${patSize}`,
      `--m-display-font:${dispFont}`,
      `--m-body-font:${bodyFont}`,
      `--m-mono-font:${monoFont}`,
      `--m-tracking:${t.tracking}`,
      `--m-casing:${t.casing}`,
      `--m-glow:${t.card === 'glow' || t.btn === 'neon' ? '0 0 6px ' + t.colors.primary : 'none'}`
    ].join(';');
  }

  function renderMiniStageHTML(t, includeOverlay) {
    const isCentered = t.layout === 'centered-saas' || t.layout === 'gallery-plinth';
    const isSidebar = t.layout === 'sidebar-studio';
    const barHeights = [35, 62, 48, 86, 68, 94, 58];
    const bars = barHeights.map((h) => `<i style="height:${h}%"></i>`).join('');
    const shortName = t.name.split(' ')[0];
    const domainTag = t.layout.replace('-', ' ').toUpperCase();

    const heroBlock = isCentered
      ? `<div class="mini-hero">
          <div>
            <span class="mini-kicker">${escapeHtml(domainTag)}</span>
            <div class="mini-title">${escapeHtml(t.name)}</div>
            <div class="mini-btn-row">
              <span class="mini-btn primary">Explore</span>
              <span class="mini-btn ghost">Docs</span>
            </div>
          </div>
        </div>`
      : `<div class="mini-hero">
          <div>
            <span class="mini-kicker">${escapeHtml(domainTag)}</span>
            <div class="mini-title">${escapeHtml(shortName)} UI</div>
            <p class="mini-sub">${escapeHtml(t.fonts.display)} · ${t.card}</p>
            <div class="mini-btn-row">
              <span class="mini-btn primary">Start</span>
              <span class="mini-btn ghost">Demo</span>
            </div>
          </div>
          <div class="mini-art">
            <div style="display:flex;justify-content:space-between;font-size:6px;opacity:0.65;font-family:var(--m-mono-font);">
              <span>${t.polarity.toUpperCase()}</span><span>${t.radius}PX</span>
            </div>
            <div class="mini-bars">${bars}</div>
          </div>
        </div>`;

    const stripBlock = `<div class="mini-strip">
      <div class="mini-chip-card"><strong>99.8%</strong><span>Uptime</span></div>
      <div class="mini-chip-card"><strong>${escapeHtml(t.btn)}</strong><span>Button</span></div>
      <div class="mini-chip-card"><strong>${escapeHtml(t.card)}</strong><span>Card</span></div>
    </div>`;

    const bodyContent = isSidebar
      ? `<div class="mini-body-wrap">
          <div class="mini-rail"><span></span><span></span><span></span><span></span><span></span></div>
          <div style="display:flex;flex-direction:column;justify-content:space-between;gap:5px;">${heroBlock}${stripBlock}</div>
        </div>`
      : `${heroBlock}${stripBlock}`;

    return `<div class="mini-stage ${isCentered ? 'layout-centered' : ''} ${isSidebar ? 'layout-sidebar' : ''}" style="${getMiniStyle(t)}" data-demo-click="${t.id}">
      <span class="polarity-badge">${t.polarity}</span>
      <button class="fav-float ${favorites.has(t.id) ? 'active' : ''}" type="button" data-fav="${t.id}" title="${favorites.has(t.id) ? 'Remove from favorites' : 'Save to favorites'}" aria-label="Favorite ${escapeHtml(t.name)}">
        <svg viewBox="0 0 24 24" fill="${favorites.has(t.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2.2"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/></svg>
      </button>
      <div class="mini-nav">
        <div class="mini-brand"><span class="mini-dot"></span><span>${escapeHtml(shortName)}</span></div>
        <div class="mini-links"><span>Work</span><span>UI</span><span>Data</span></div>
        <span class="mini-nav-cta">Try</span>
      </div>
      ${bodyContent}
      ${
        includeOverlay
          ? `<div class="stage-overlay">
              <button class="overlay-btn" type="button" data-preview="${t.id}">Quick Preview</button>
              <a class="overlay-btn" href="demo.html?theme=${encodeURIComponent(t.id)}">Open Demo ↗</a>
            </div>`
          : ''
      }
    </div>`;
  }

  function renderHeroDeck() {
    const picks = ['night-city-2077', 'liquid-aurora', 'sticker-pop']
      .map((id) => TF.themeMap[id])
      .filter(Boolean);
    const deck = $('#heroDeck');
    deck.innerHTML = picks
      .map((t) => `<div class="deck-card" data-open-demo="${t.id}" title="Preview ${escapeHtml(t.name)}">${renderMiniStageHTML(t, false)}</div>`)
      .join('');
    deck.querySelectorAll('.deck-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        if (e.target.closest('[data-fav]')) return;
        window.location.href = `demo.html?theme=${encodeURIComponent(card.dataset.openDemo)}`;
      });
    });
  }

  function renderCategories() {
    const counts = { all: themes.length };
    themes.forEach((t) => (counts[t.category] = (counts[t.category] || 0) + 1));
    categoryRail.innerHTML = TF.categories
      .map(
        (c) => `<button type="button" role="tab" aria-selected="${state.category === c.id}" class="cat-pill ${state.category === c.id ? 'active' : ''}" data-cat="${c.id}">
          <span>${c.icon}</span>
          <span>${escapeHtml(c.label)}</span>
          <span class="count">${counts[c.id] || 0}</span>
        </button>`
      )
      .join('');
  }

  function getFilteredThemes() {
    const q = state.search.trim();
    let list = themes.filter((t) => {
      if (state.favOnly && !favorites.has(t.id)) return false;
      if (state.category !== 'all' && t.category !== state.category) return false;
      if (state.polarity !== 'all' && t.polarity !== state.polarity) return false;
      if (state.layout !== 'all' && t.layout !== state.layout) return false;
      if (state.btn !== 'all' && t.btn !== state.btn) return false;
      if (state.card !== 'all' && t.card !== state.card) return false;
      return true;
    });

    if (q) {
      const scored = TF.search.searchThemes(q, list);
      list = scored.map((r) => r.theme);
    }

    if (state.sort === 'name-asc') list.sort((a, b) => a.name.localeCompare(b.name));
    else if (state.sort === 'name-desc') list.sort((a, b) => b.name.localeCompare(a.name));
    else if (state.sort === 'dark-first') list.sort((a, b) => (a.polarity === b.polarity ? 0 : a.polarity === 'dark' ? -1 : 1));
    else if (state.sort === 'light-first') list.sort((a, b) => (a.polarity === b.polarity ? 0 : a.polarity === 'light' ? -1 : 1));
    else if (state.sort === 'random') {
      const idxMap = new Map(state.randomOrder.map((v, i) => [themes[v].id, i]));
      list.sort((a, b) => (idxMap.get(a.id) || 0) - (idxMap.get(b.id) || 0));
    }
    return list;
  }

  function hasActiveFilters() {
    return (
      state.category !== 'all' ||
      state.search.trim() !== '' ||
      state.polarity !== 'all' ||
      state.layout !== 'all' ||
      state.btn !== 'all' ||
      state.card !== 'all' ||
      state.favOnly
    );
  }

  function renderGrid() {
    const filtered = getFilteredThemes();
    const visible = filtered.slice(0, state.limit);
    visibleCountEl.textContent = visible.length;
    totalFilteredEl.textContent = filtered.length;
    clearFiltersBtn.hidden = !hasActiveFilters();
    grid.classList.toggle('compact', state.compact);

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-state">
        <div style="font-size:38px;">${state.favOnly ? '♡' : '⌕'}</div>
        <h3>${state.favOnly ? 'No favorite themes yet' : 'No matching themes found'}</h3>
        <p>${state.favOnly ? 'Click the heart icon on any theme card to build your personal inspiration collection.' : 'Try clearing a filter or searching for another mood, font, or style.'}</p>
        <button type="button" class="pill-btn btn-primary-studio" id="emptyResetBtn">Reset All Filters</button>
      </div>`;
      const rb = $('#emptyResetBtn');
      if (rb) rb.addEventListener('click', resetFilters);
      loadMoreWrap.hidden = true;
      return;
    }

    const catLabelMap = Object.fromEntries(TF.categories.map((c) => [c.id, c.label]));
    grid.innerHTML = visible
      .map((t) => {
        const isComp = compareList.includes(t.id);
        return `<article class="theme-card ${isComp ? 'comparing' : ''}" data-theme-id="${t.id}">
          ${renderMiniStageHTML(t, true)}
          <div class="card-body">
            <div class="card-head">
              <div>
                <h3 class="card-title">${escapeHtml(t.name)}</h3>
                <div class="card-cat">${escapeHtml(catLabelMap[t.category] || t.category)}</div>
              </div>
              <div class="swatches" title="Palette: ${t.colors.bg}, ${t.colors.primary}, ${t.colors.secondary}, ${t.colors.accent}">
                <span class="swatch" style="background:${t.colors.bg}"></span>
                <span class="swatch" style="background:${t.colors.primary}"></span>
                <span class="swatch" style="background:${t.colors.secondary}"></span>
                <span class="swatch" style="background:${t.colors.accent}"></span>
              </div>
            </div>
            <p class="card-desc">${escapeHtml(t.tagline)}</p>
            <div class="card-specs">
              <span class="spec-tag">${escapeHtml(t.fonts.display)}</span>
              <span class="spec-tag">${escapeHtml(t.layout.split('-')[0])}</span>
              <span class="spec-tag">${escapeHtml(t.btn)} btn</span>
              <span class="spec-tag">${escapeHtml(t.card)} card</span>
            </div>
            <div class="card-actions">
              <a class="card-btn primary" href="demo.html?theme=${encodeURIComponent(t.id)}">Live Demo</a>
              <button class="card-btn" type="button" data-copy-prompt="${t.id}">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>
                <span>Copy Prompt</span>
              </button>
              <button class="card-btn icon-only" type="button" data-inspect-prompt="${t.id}" title="Inspect & customize AI prompt" aria-label="Inspect prompt for ${escapeHtml(t.name)}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m18 16 4-4-4-4"/><path d="m6 8-4 4 4 4"/><path d="m14.5 4-5 16"/></svg>
              </button>
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:11px;color:var(--tf-muted);padding-top:2px;">
              <button type="button" data-preview="${t.id}" style="border:0;background:none;padding:0;color:var(--tf-muted);font-size:11px;font-weight:500;">Responsive Preview</button>
              <button type="button" data-compare="${t.id}" style="border:0;background:none;padding:0;color:${isComp ? 'var(--tf-accent-2)' : 'var(--tf-muted)'};font-size:11px;font-weight:600;">${isComp ? '✓ Comparing' : '+ Compare'}</button>
            </div>
          </div>
        </article>`;
      })
      .join('');

    const remaining = filtered.length - visible.length;
    loadMoreWrap.hidden = remaining <= 0;
    if (remaining > 0) {
      loadMoreBtn.textContent = `Load More Themes (${remaining} remaining)`;
    }
  }

  function shuffleArray() {
    const orderedIds = TF.random.buildFreshShuffleOrder('themeforge_shuffle_cycle_v1', PAGE_SIZE);
    state.randomOrder = orderedIds.map((id) => themeIndexMap.get(id)).filter((i) => i !== undefined);
    state.sort = 'random';
    $('#sortSelect').value = 'random';
  }

  function resetFilters() {
    state.category = 'all';
    state.search = '';
    state.polarity = 'all';
    state.layout = 'all';
    state.btn = 'all';
    state.card = 'all';
    state.favOnly = false;
    state.limit = PAGE_SIZE;
    searchInput.value = '';
    $('#layoutFilter').value = 'all';
    $('#btnFilter').value = 'all';
    $('#cardFilter').value = 'all';
    favFilterBtn.classList.remove('active');
    document.querySelectorAll('.polarity-toggle button').forEach((b) => b.classList.toggle('active', b.dataset.polarity === 'all'));
    renderCategories();
    renderGrid();
  }

  function updateCompareTray() {
    compareTray.classList.toggle('show', compareList.length > 0);
    compareChips.innerHTML = compareList
      .map((id) => {
        const t = TF.themeMap[id];
        return `<span class="compare-chip"><span class="dot" style="background:${t.colors.primary}"></span>${escapeHtml(t.name)}</span>`;
      })
      .join('');
    openCompareBtn.disabled = compareList.length < 2;
    openCompareBtn.textContent = `Compare (${compareList.length}/2)`;
  }

  // Modal helpers
  function openModal(id) {
    document.getElementById(id).classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal(id) {
    document.getElementById(id).classList.remove('open');
    if (id === 'previewModal') $('#previewIframe').src = 'about:blank';
    if (id === 'compareModal') $('#compareGrid').innerHTML = '';
    document.body.style.overflow = '';
  }

  function openQuickPreview(themeId) {
    const t = TF.themeMap[themeId];
    if (!t) return;
    activePreviewTheme = t;
    $('#previewTitle').textContent = t.name;
    $('#previewSubtitle').textContent = `${t.tagline} · ${t.fonts.display} + ${t.fonts.body} · ${t.layout}`;
    $('#previewOpenFull').href = `demo.html?theme=${encodeURIComponent(t.id)}`;
    $('#previewFrameWrap').className = 'preview-frame-wrap';
    document.querySelectorAll('#previewModal .vp-switch button').forEach((b) => b.classList.toggle('active', b.dataset.vp === 'desktop'));
    $('#previewIframe').src = `demo.html?theme=${encodeURIComponent(t.id)}&embed=1`;
    openModal('previewModal');
  }

  function refreshPromptText() {
    if (!activePromptTheme) return;
    const prompt = TF.promptBuilder.buildPrompt(activePromptTheme, {
      includeTokens: $('#optTokens').checked,
      includeTailwind: $('#optTailwind').checked,
      includeGuardrails: $('#optGuardrails').checked,
      compact: $('#optCompact').checked
    });
    $('#promptPre').textContent = prompt;
  }

  function openPromptModal(themeId) {
    const t = TF.themeMap[themeId];
    if (!t) return;
    activePromptTheme = t;
    $('#promptTitle').textContent = `DESIGN.md — ${t.name}`;
    $('#promptSubtitle').textContent = `${t.category} · ${t.polarity} · ${t.fonts.display} + ${t.fonts.body} · works with any tech stack`;
    refreshPromptText();
    openModal('promptModal');
  }

  async function handleCopyPrompt(themeId, btnEl) {
    const t = TF.themeMap[themeId];
    if (!t) return;
    const text = TF.promptBuilder.buildPrompt(t);
    const ok = await TF.promptBuilder.copyText(text);
    if (btnEl) {
      const orig = btnEl.innerHTML;
      btnEl.classList.add('copied');
      btnEl.innerHTML = '<span>✓ Copied!</span>';
      setTimeout(() => {
        btnEl.classList.remove('copied');
        btnEl.innerHTML = orig;
      }, 1600);
    }
    showToast(ok ? `Copied DESIGN.md prompt for "${t.name}"` : 'Could not copy automatically — open prompt inspector.');
  }

  // Event delegation on gallery grid
  grid.addEventListener('click', (e) => {
    const favBtn = e.target.closest('[data-fav]');
    if (favBtn) {
      e.stopPropagation();
      const id = favBtn.dataset.fav;
      if (favorites.has(id)) favorites.delete(id);
      else favorites.add(id);
      saveFavorites();
      showToast(favorites.has(id) ? `Saved "${TF.themeMap[id].name}" to Favorites` : 'Removed from Favorites');
      renderGrid();
      return;
    }

    const copyBtn = e.target.closest('[data-copy-prompt]');
    if (copyBtn) {
      handleCopyPrompt(copyBtn.dataset.copyPrompt, copyBtn);
      return;
    }

    const inspectBtn = e.target.closest('[data-inspect-prompt]');
    if (inspectBtn) {
      openPromptModal(inspectBtn.dataset.inspectPrompt);
      return;
    }

    const prevBtn = e.target.closest('[data-preview]');
    if (prevBtn) {
      e.stopPropagation();
      openQuickPreview(prevBtn.dataset.preview);
      return;
    }

    const cmpBtn = e.target.closest('[data-compare]');
    if (cmpBtn) {
      const id = cmpBtn.dataset.compare;
      if (compareList.includes(id)) {
        compareList = compareList.filter((x) => x !== id);
      } else {
        if (compareList.length >= 2) compareList.shift();
        compareList.push(id);
      }
      updateCompareTray();
      renderGrid();
      return;
    }

    const stage = e.target.closest('[data-demo-click]');
    if (stage && !e.target.closest('a') && !e.target.closest('button')) {
      openQuickPreview(stage.dataset.demoClick);
    }
  });

  // Hover lazy font loader so hovered theme card snaps to its exact Google Font
  grid.addEventListener('mouseover', (e) => {
    const card = e.target.closest('[data-theme-id]');
    if (!card) return;
    const t = TF.themeMap[card.dataset.themeId];
    if (t) TF.fonts.loadThemeFonts(t);
  });

  // Category clicks
  categoryRail.addEventListener('click', (e) => {
    const pill = e.target.closest('[data-cat]');
    if (!pill) return;
    state.category = pill.dataset.cat;
    state.limit = PAGE_SIZE;
    renderCategories();
    renderGrid();
  });

  // Search & filters
  let searchTimer;
  searchInput.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.search = searchInput.value;
      state.limit = PAGE_SIZE;
      renderGrid();
    }, 100);
  });

  document.querySelectorAll('.polarity-toggle button').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.polarity = btn.dataset.polarity;
      state.limit = PAGE_SIZE;
      document.querySelectorAll('.polarity-toggle button').forEach((b) => b.classList.toggle('active', b === btn));
      renderGrid();
    });
  });

  $('#layoutFilter').addEventListener('change', (e) => { state.layout = e.target.value; state.limit = PAGE_SIZE; renderGrid(); });
  $('#btnFilter').addEventListener('change', (e) => { state.btn = e.target.value; state.limit = PAGE_SIZE; renderGrid(); });
  $('#cardFilter').addEventListener('change', (e) => { state.card = e.target.value; state.limit = PAGE_SIZE; renderGrid(); });
  $('#sortSelect').addEventListener('change', (e) => {
    if (e.target.value === 'random') shuffleArray();
    else state.sort = e.target.value;
    renderGrid();
  });

  favFilterBtn.addEventListener('click', () => {
    state.favOnly = !state.favOnly;
    favFilterBtn.classList.toggle('active', state.favOnly);
    state.limit = PAGE_SIZE;
    renderGrid();
  });

  clearFiltersBtn.addEventListener('click', resetFilters);
  $('#viewComfyBtn').addEventListener('click', () => {
    state.compact = false;
    $('#viewComfyBtn').classList.add('active');
    $('#viewCompactBtn').classList.remove('active');
    renderGrid();
  });
  $('#viewCompactBtn').addEventListener('click', () => {
    state.compact = true;
    $('#viewCompactBtn').classList.add('active');
    $('#viewComfyBtn').classList.remove('active');
    renderGrid();
  });

  loadMoreBtn.addEventListener('click', () => { state.limit += PAGE_SIZE; renderGrid(); });
  showAllBtn.addEventListener('click', () => { state.limit = themes.length; renderGrid(); });

  // Surprise / Random / Shuffle (non-repeating Fisher-Yates deck)
  function openRandomDemo() {
    const nextId = TF.random.drawNextRandomThemeId('themeforge_random_deck_v1');
    if (!nextId) return;
    window.location.href = `demo.html?theme=${encodeURIComponent(nextId)}`;
  }
  $('#surpriseBtn').addEventListener('click', openRandomDemo);
  $('#heroRandomBtn').addEventListener('click', openRandomDemo);
  $('#heroShuffleBtn').addEventListener('click', () => {
    shuffleArray();
    renderGrid();
    document.getElementById('gallery').scrollIntoView({ behavior: 'smooth' });
    showToast(`Shuffled all ${themes.length} themes (no repeats)!`);
  });

  // Studio Light/Dark canvas toggle
  function applyStudioMode(mode) {
    document.documentElement.setAttribute('data-studio', mode);
    $('#studioIconSun').style.display = mode === 'dark' ? 'block' : 'none';
    $('#studioIconMoon').style.display = mode === 'light' ? 'block' : 'none';
    try { localStorage.setItem(STUDIO_KEY, mode); } catch (_) {}
  }
  const savedStudio = (() => { try { return localStorage.getItem(STUDIO_KEY) || 'dark'; } catch (_) { return 'dark'; } })();
  applyStudioMode(savedStudio);
  $('#studioToggleBtn').addEventListener('click', () => {
    const cur = document.documentElement.getAttribute('data-studio');
    applyStudioMode(cur === 'dark' ? 'light' : 'dark');
  });

  // Compare modal
  $('#clearCompareBtn').addEventListener('click', () => { compareList = []; updateCompareTray(); renderGrid(); });
  openCompareBtn.addEventListener('click', () => {
    if (compareList.length < 2) return;
    $('#compareGrid').innerHTML = compareList
      .map((id) => {
        const t = TF.themeMap[id];
        return `<div class="compare-pane">
          <div class="compare-pane-head">
            <span>${escapeHtml(t.name)} <small style="opacity:0.6">(${escapeHtml(t.layout)})</small></span>
            <a href="demo.html?theme=${encodeURIComponent(t.id)}" style="color:var(--tf-accent-2);font-size:11.5px;">Open ↗</a>
          </div>
          <iframe src="demo.html?theme=${encodeURIComponent(t.id)}&embed=1" title="${escapeHtml(t.name)} preview"></iframe>
        </div>`;
      })
      .join('');
    openModal('compareModal');
  });

  // Preview modal viewport buttons
  document.querySelectorAll('#previewModal .vp-switch button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const vp = btn.dataset.vp;
      document.querySelectorAll('#previewModal .vp-switch button').forEach((b) => b.classList.toggle('active', b === btn));
      $('#previewFrameWrap').className = `preview-frame-wrap ${vp === 'desktop' ? '' : vp}`;
    });
  });
  $('#previewCopyBtn').addEventListener('click', () => {
    if (activePreviewTheme) handleCopyPrompt(activePreviewTheme.id, $('#previewCopyBtn'));
  });

  // Prompt modal options
  ['optTokens', 'optTailwind', 'optGuardrails', 'optCompact'].forEach((id) => {
    document.getElementById(id).addEventListener('change', refreshPromptText);
  });
  $('#copyModalPromptBtn').addEventListener('click', async () => {
    const ok = await TF.promptBuilder.copyText($('#promptPre').textContent);
    showToast(ok ? 'Copied full DESIGN.md prompt!' : 'Copy failed.');
  });
  const dlMdBtn = $('#downloadMdBtn');
  if (dlMdBtn) {
    dlMdBtn.addEventListener('click', () => {
      if (!activePromptTheme) return;
      const blob = new Blob([$('#promptPre').textContent], { type: 'text/markdown;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `${activePromptTheme.id}-DESIGN.md`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast(`Downloaded ${activePromptTheme.id}-DESIGN.md`);
    });
  }
  $('#copyCssBtn').addEventListener('click', async () => {
    if (!activePromptTheme) return;
    const ok = await TF.promptBuilder.copyText(TF.promptBuilder.buildCssTokens(activePromptTheme));
    showToast(ok ? 'Copied CSS custom properties!' : 'Copy failed.');
  });
  $('#downloadJsonBtn').addEventListener('click', () => {
    if (!activePromptTheme) return;
    const blob = new Blob([TF.promptBuilder.buildThemeJson(activePromptTheme)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `${activePromptTheme.id}-theme.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    showToast(`Downloaded ${activePromptTheme.id}-theme.json`);
  });

  // Close modals
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
  });
  document.querySelectorAll('.modal-backdrop').forEach((bd) => {
    bd.addEventListener('click', (e) => {
      if (e.target === bd) closeModal(bd.id);
    });
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement !== searchInput && !e.ctrlKey && !e.metaKey) {
      e.preventDefault();
      searchInput.focus();
    } else if (e.key === 'Escape') {
      document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
    }
  });

  // Initial stats & render
  $('#brandCountBadge').textContent = themes.length;
  $('#statThemes').textContent = themes.length;
  $('#statCategories').textContent = TF.categories.length - 1;
  saveFavorites();
  renderHeroDeck();
  renderCategories();
  renderGrid();
})();
